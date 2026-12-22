import { RouteEncounter } from '@/lib/types';

function adaptEncounterForSoulSilver(enc: RouteEncounter): RouteEncounter {
  switch (enc.pokemonId) {
    case 10: // Caterpie -> Weedle
      return {
        ...enc,
        pokemonId: 13,
        name: 'Weedle',
        types: ['Bug', 'Poison'],
        beginnerTip:
          'Exclusivo selvagem de SoulSilver! Substitui Caterpie nas Rotas 30, 31 e Viridian Forest.',
      };
    case 56: // Mankey -> Meowth
      return {
        ...enc,
        pokemonId: 52,
        name: 'Meowth',
        types: ['Normal'],
        location: 'Rotas 5, 7 & 8 (SoulSilver)',
        beginnerTip:
          'Exclusivo de SoulSilver! Substitui Mankey; ótimo com Technician e Pickup no início.',
      };
    case 58: // Growlithe -> Vulpix
      return {
        ...enc,
        pokemonId: 37,
        name: 'Vulpix',
        types: ['Fire'],
        beginnerTip:
          'Exclusivo de SoulSilver! Substitui Growlithe nas Rotas 36, 37, 7 e 8. Use Fire Stone após aprender Flamethrower.',
      };
    case 138: // Omanyte -> Kabuto (Helix Fossil -> Dome Fossil)
      return {
        ...enc,
        pokemonId: 140,
        name: 'Kabuto',
        types: ['Rock', 'Water'],
        location: 'Ruins of Alph (Rock Smash — Dome Fossil)',
        beginnerTip:
          'Exclusivo de SoulSilver via Dome Fossil nas pedras das Ruins of Alph (HeartGold pega Helix/Omanyte). Reviva no Museu de Pewter!',
      };
    case 167: // Spinarak -> Ledyba
      return {
        ...enc,
        pokemonId: 165,
        name: 'Ledyba',
        types: ['Bug', 'Flying'],
        location: 'Rota 30 & Rota 31 (Manhã/Dia)',
        beginnerTip:
          'Exclusivo de SoulSilver (manhã/dia)! Substitui Spinarak nas primeiras rotas de Johto.',
      };
    case 207: // Gligar -> Teddiursa
      return {
        ...enc,
        pokemonId: 216,
        name: 'Teddiursa',
        types: ['Normal'],
        location: 'Dark Cave / Rota 45 (SoulSilver)',
        beginnerTip:
          'Exclusivo de SoulSilver! Evolui para Ursaring no Nv. 30 com altíssimo Ataque físico.',
      };
    case 226: // Mantine -> Skarmory
      return {
        ...enc,
        pokemonId: 227,
        name: 'Skarmory',
        types: ['Steel', 'Flying'],
        location: 'Rota 45 (SoulSilver)',
        method: 'Grama Alta',
        beginnerTip:
          'Exclusivo de SoulSilver! Substitui Mantine — defesa física incrível com Aço/Voador.',
      };
    case 231: // Phanpy -> Delibird
      return {
        ...enc,
        pokemonId: 225,
        name: 'Delibird',
        types: ['Ice', 'Flying'],
        location: 'Ice Path (SoulSilver)',
        beginnerTip:
          'Exclusivo de SoulSilver na Ice Path! Substitui Phanpy/Donphan de HeartGold.',
      };
    case 249: // Lugia (SS main story)
      return {
        ...enc,
        levelRange: 'Nv. 45 (SoulSilver)',
        beginnerTip:
          'Mascote principal de SoulSilver! Enfrentado antes da Liga no subsolo das Whirl Islands com a Tidal Bell.',
      };
    case 250: // Ho-Oh (SS post-game)
      return {
        ...enc,
        levelRange: 'Nv. 70 (Pós-Game SS)',
        beginnerTip:
          'Em SoulSilver, Ho-Oh aparece no Nv. 70 no topo da Bell Tower após pegar a Rainbow Wing em Pewter City.',
      };
    case 302: // Sableye -> Mawile
      return {
        ...enc,
        pokemonId: 303,
        name: 'Mawile',
        types: ['Steel'],
        location: 'Rota 9 (Swarm — SoulSilver)',
        method: 'Rádio (Swarm / Som)',
        beginnerTip:
          'Exclusivo de SoulSilver via Swarm diário na Rota 9 (Rádio do Prof. Oak após National Dex). Substitui Sableye.',
      };
    case 343: // Baltoy -> Gulpin
      return {
        ...enc,
        pokemonId: 316,
        name: 'Gulpin',
        types: ['Poison'],
        location: 'Rota 3 (Swarm — SoulSilver)',
        method: 'Rádio (Swarm / Som)',
        beginnerTip:
          'Exclusivo de SoulSilver via Swarm diário na Rota 3 após a National Dex (substitui Baltoy de HeartGold).',
      };
    case 347: // Anorith -> Lileep (Claw Fossil -> Root Fossil)
      return {
        ...enc,
        pokemonId: 345,
        name: 'Lileep',
        types: ['Rock', 'Grass'],
        location: 'Cliff Cave (Rock Smash — Root Fossil)',
        beginnerTip:
          'Exclusivo de SoulSilver via Root Fossil nas pedras da Cliff Cave (HeartGold pega Claw/Anorith). Reviva no Museu de Pewter!',
      };
    case 381: // Latios -> Latias
      return {
        ...enc,
        pokemonId: 380,
        name: 'Latias',
        types: ['Dragon', 'Psychic'],
        location: 'Kanto (Errante — SoulSilver)',
        beginnerTip:
          'Exclusivo de SoulSilver após devolver a boneca da Copycat e falar com Steven em Vermilion!',
      };
    case 383: // Groudon -> Kyogre
      return {
        ...enc,
        pokemonId: 382,
        name: 'Kyogre',
        types: ['Water'],
        location: 'Embedded Tower (Rota 47 — SoulSilver)',
        beginnerTip:
          'Exclusivo de SoulSilver com a Blue Orb (Mr. Pokémon)! Traga Groudon para liberar Rayquaza.',
      };
    default:
      return enc;
  }
}

function adaptEncounterForSapphire(enc: RouteEncounter): RouteEncounter {
  switch (enc.pokemonId) {
    case 273: // Seedot -> Lotad
      return {
        ...enc,
        pokemonId: 270,
        name: 'Lotad',
        types: ['Water', 'Grass'],
        location: enc.location.includes('102')
          ? 'Rotas 102 & 114 (Exclusivo Sapphire)'
          : 'Rotas 102 & 114 (Exclusivo Sapphire)',
        rate: enc.location.includes('102') ? '20%' : enc.rate,
        priority: 'essencial',
        beginnerTip:
          'Exclusivo de Sapphire (em Ruby vem Seedot)! Água/Planta muito útil contra Roxanne, Flannery, Tate & Liza e Wallace (evolui para Ludicolo com Water Stone).',
      };
    case 303: // Mawile -> Sableye
      return {
        ...enc,
        pokemonId: 302,
        name: 'Sableye',
        types: ['Dark', 'Ghost'],
        location: 'Granite Cave (B1F/B2F — Exclusivo Sapphire)',
        beginnerTip:
          'Exclusivo de Sapphire! Sem fraquezas na 3ª geração e imune aos ataques Lutadores de Brawly e Normais do Slaking de Norman!',
      };
    case 311: // Plusle -> Minun
      return {
        ...enc,
        pokemonId: 312,
        name: 'Minun',
        types: ['Electric'],
        rate: '18% (Sapphire) / 2% (Ruby)',
        beginnerTip:
          'Mais comum em Sapphire na Rota 110 (enquanto Plusle é mais comum em Ruby).',
      };
    case 335: // Zangoose -> Seviper
      return {
        ...enc,
        pokemonId: 336,
        name: 'Seviper',
        types: ['Poison'],
        location: 'Rota 114 (Exclusivo Sapphire)',
        beginnerTip:
          'Exclusivo de Sapphire na Rota 114 (substitui Zangoose). Possui Crunch e ótimo ataque misto.',
      };
    case 338: // Solrock -> Lunatone
      return {
        ...enc,
        pokemonId: 337,
        name: 'Lunatone',
        types: ['Rock', 'Psychic'],
        location: 'Meteor Falls (Exclusivo Sapphire)',
        beginnerTip:
          'Exclusivo de Sapphire em Meteor Falls (substitui Solrock), focado em Ataque Especial.',
      };
    case 355: // Duskull -> Shuppet
      return {
        ...enc,
        pokemonId: 353,
        name: 'Shuppet',
        types: ['Ghost'],
        rate: '80% (Sapphire) / 10% (Ruby)',
        beginnerTip:
          'Muito comum dentro de Mt. Pyre em Sapphire (enquanto Duskull predomina em Ruby).',
      };
    case 383: // Groudon -> Kyogre
      return {
        ...enc,
        pokemonId: 382,
        name: 'Kyogre',
        types: ['Water'],
        location: 'Cave of Origin (Sootopolis — Exclusivo Sapphire)',
        beginnerTip:
          'Mascote exclusivo de Sapphire (Nv. 45)! Salve antes de enfrentá-lo e capture com Net/Ultra Balls sem gastar a Master Ball (vale conquista!).',
      };
    case 381: // Latios -> Latias
      return {
        ...enc,
        pokemonId: 380,
        name: 'Latias',
        types: ['Dragon', 'Psychic'],
        location: 'Hoenn (Errante — Exclusivo Sapphire)',
        beginnerTip:
          'Exclusivo errante de Sapphire (Nv. 40) após vencer a Liga e assistir à TV em casa!',
      };
    default:
      return enc;
  }
}

function adaptEncounterForBlue(enc: RouteEncounter): RouteEncounter {
  switch (enc.pokemonId) {
    case 23: // Ekans -> Sandshrew
      return {
        ...enc,
        pokemonId: 27,
        name: 'Sandshrew',
        types: ['Ground'],
        location: enc.location.replace('Exclusivo Red', 'Exclusivo Blue'),
        beginnerTip:
          'Exclusivo de Blue! Substitui Ekans nas Rotas 4, 8, 9, 10, 11 e 23 (Sandslash na Rota 23 / Cerulean Cave).',
      };
    case 29: // Nidoran F is 5% Red -> 40% Blue
      return {
        ...enc,
        rate: '40% (Blue) / 5% (Red)',
        priority: 'essencial',
        beginnerTip:
          'Comum em Blue na Rota 22 (40%)! Evolui para Nidoqueen com Moon Stone.',
      };
    case 32: // Nidoran M is 40% Red -> 5% Blue
      return {
        ...enc,
        rate: '5% (Blue) / 40% (Red)',
        priority: 'recomendado',
        beginnerTip:
          'Em Blue é mais raro na Rota 22 (5%), mas também aparece na Safari Zone.',
      };
    case 43: // Oddish -> Bellsprout
      return {
        ...enc,
        pokemonId: 69,
        name: 'Bellsprout',
        types: ['Grass', 'Poison'],
        location: enc.location.replace('Exclusivo Red', 'Exclusivo Blue'),
        beginnerTip:
          'Exclusivo de Blue! Substitui Oddish nas Rotas 5, 6, 7, 12–15, 24 e 25; ótimo contra Misty.',
      };
    case 56: // Mankey -> Meowth
      return {
        ...enc,
        pokemonId: 52,
        name: 'Meowth',
        types: ['Normal'],
        location: 'Rotas 5, 6, 7 & 8 (Exclusivo Blue)',
        beginnerTip:
          'Exclusivo de Blue na 1ª Geração! Aprende Pay Day no Nv. 17 — ajuda na conquista "Lunch Money" ($2.000+ em uma batalha)!',
      };
    case 58: // Growlithe -> Vulpix
      return {
        ...enc,
        pokemonId: 37,
        name: 'Vulpix',
        types: ['Fire'],
        location: enc.location.replace('Exclusivo Red', 'Exclusivo Blue'),
        beginnerTip:
          'Exclusivo de Blue! Substitui Growlithe nas Rotas 7, 8 e Pokémon Mansion. Espere Flamethrower (Nv. 35) antes da Fire Stone.',
      };
    case 123: // Scyther -> Pinsir
      return {
        ...enc,
        pokemonId: 127,
        name: 'Pinsir',
        types: ['Bug'],
        location: 'Safari Zone & Game Corner (2.500 fichas — Exclusivo Blue)',
        beginnerTip:
          'Exclusivo de Blue! Substitui Scyther na Safari Zone e no cassino de Celadon (2.500 fichas).',
      };
    case 125: // Electabuzz -> Magmar
      return {
        ...enc,
        pokemonId: 126,
        name: 'Magmar',
        types: ['Fire'],
        location: 'Pokémon Mansion B1F (Cinnabar — Exclusivo Blue)',
        rate: '4–10%',
        beginnerTip:
          'Exclusivo de Blue! Na Gen 1 original Magmar aparece no subsolo da Pokémon Mansion em Cinnabar Island.',
      };
    case 137: // Porygon in Blue
      return {
        ...enc,
        levelRange: 'Nv. 18 (Blue)',
        rate: '9.999 fichas',
        beginnerTip:
          'Em Blue também custa 9.999 fichas no Game Corner de Celadon (vale conquista "Gambling Really Does Pay Off!").',
      };
    case 147: // Dratini in Blue Game Corner
      return {
        ...enc,
        rate: '4.600 fichas / 15% Pesca',
        beginnerTip:
          'Em Blue custa 4.600 fichas no cassino (ou pesque com Super Rod na Safari Zone).',
      };
    default:
      return enc;
  }
}

export function adaptEncounterForGame(
  enc: RouteEncounter,
  gameId: string
): RouteEncounter {
  if (gameId === 'blue') {
    return adaptEncounterForBlue(enc);
  }
  if (gameId === 'soulsilver') {
    return adaptEncounterForSoulSilver(enc);
  }
  if (gameId === 'sapphire') {
    return adaptEncounterForSapphire(enc);
  }
  if (gameId !== 'leafgreen') {
    return enc;
  }

  switch (enc.pokemonId) {
    case 23: // Ekans -> Sandshrew
      return {
        ...enc,
        pokemonId: 27,
        name: 'Sandshrew',
        types: ['Ground'],
        beginnerTip:
          'Exclusivo de LeafGreen! Substitui Ekans nessas rotas e ajuda bastante contra golpes Elétricos.',
      };
    case 43: // Oddish -> Bellsprout
      return {
        ...enc,
        pokemonId: 69,
        name: 'Bellsprout',
        types: ['Grass', 'Poison'],
        beginnerTip:
          'Exclusivo de LeafGreen! Excelente contra Misty se você não escolheu Bulbasaur.',
      };
    case 54: // Psyduck -> Slowpoke
      return {
        ...enc,
        pokemonId: 79,
        name: 'Slowpoke',
        types: ['Water', 'Psychic'],
        beginnerTip:
          'Exclusivo de LeafGreen! Substitui Psyduck na água da Safari Zone, Seafoam Islands e rotas.',
      };
    case 58: // Growlithe -> Vulpix
      return {
        ...enc,
        pokemonId: 37,
        name: 'Vulpix',
        types: ['Fire'],
        beginnerTip:
          'Exclusivo de LeafGreen! Cuidado porque pode usar Roar. Evolua com Fire Stone após aprender Flamethrower (Nv. 29).',
      };
    case 90: // Shellder -> Staryu
      return {
        ...enc,
        pokemonId: 120,
        name: 'Staryu',
        types: ['Water'],
        beginnerTip:
          'Exclusivo de LeafGreen! Com Water Stone vira Starmie — um dos melhores Pokémon de Kanto!',
      };
    case 123: // Scyther -> Pinsir
      return {
        ...enc,
        pokemonId: 127,
        name: 'Pinsir',
        types: ['Bug'],
        location:
          enc.method === 'Game Corner'
            ? 'Celadon Game Corner'
            : 'Safari Zone (Centro / Área 2)',
        rate: enc.method === 'Game Corner' ? '2.500 fichas' : enc.rate,
        beginnerTip:
          'Exclusivo de LeafGreen! No cassino de Celadon custa apenas 2.500 fichas (menos da metade do Scyther em FireRed).',
      };
    case 125: // Electabuzz -> Magmar
      return {
        ...enc,
        pokemonId: 126,
        name: 'Magmar',
        types: ['Fire'],
        location: 'Mt. Ember (Ilha 1)',
        beginnerTip:
          'Exclusivo de LeafGreen! Em LeafGreen não há Electabuzz na Power Plant; Magmar aparece no Mt. Ember após Blaine.',
      };
    case 126: // Magmar note in Cap. 09/10
      return {
        ...enc,
        location: 'Mt. Ember (Ilha 1 — Exclusivo LeafGreen)',
        beginnerTip:
          'Exclusivo de LeafGreen! Capture no Mt. Ember ao viajar com Bill pelas Ilhas 1–3.',
      };
    case 137: // Porygon Game Corner cheaper in LG
      return {
        ...enc,
        rate: '6.500 fichas',
        beginnerTip:
          'Em LeafGreen, Porygon custa 6.500 fichas no Game Corner de Celadon (bem mais barato que em FireRed).',
      };
    case 194: // Wooper -> Marill
      return {
        ...enc,
        pokemonId: 183,
        name: 'Marill',
        types: ['Water'],
        location: 'Icefall Cave (Ilha 4) / Ruin Valley (Ilha 6)',
        beginnerTip:
          'Exclusivo de LeafGreen no pós-game! Substitui Wooper nas Ilhas Sevii.',
      };
    case 198: // Murkrow -> Misdreavus
      return {
        ...enc,
        pokemonId: 200,
        name: 'Misdreavus',
        types: ['Ghost'],
        location: 'Lost Cave (Ilha 5)',
        beginnerTip:
          'Exclusivo de LeafGreen! Substitui Murkrow nas salas da Lost Cave na Ilha 5.',
      };
    case 211: // Qwilfish -> Remoraid
      return {
        ...enc,
        pokemonId: 223,
        name: 'Remoraid',
        types: ['Water'],
        location: 'Pesca com Super Rod (Ilhas Sevii)',
        beginnerTip:
          'Exclusivo de LeafGreen no pós-game! Evolui para Octillery no Nv. 25.',
      };
    case 225: // Delibird -> Sneasel
      return {
        ...enc,
        pokemonId: 215,
        name: 'Sneasel',
        types: ['Dark', 'Ice'],
        location: 'Icefall Cave (Ilha 4)',
        beginnerTip:
          'Exclusivo de LeafGreen! Substitui Delibird nas salas geladas da Icefall Cave.',
      };
    case 227: // Skarmory -> Mantine
      return {
        ...enc,
        pokemonId: 226,
        name: 'Mantine',
        types: ['Water', 'Flying'],
        location: 'Tanoby Ruins (Surf — Ilha 7)',
        beginnerTip:
          'Exclusivo de LeafGreen! Substitui Skarmory nas águas ao sul da Ilha 7.',
      };
    case 29: // Nidoran F is 1% in FireRed -> 14% in LeafGreen
      return {
        ...enc,
        pokemonId: 29,
        name: 'Nidoran♀',
        types: ['Poison'],
        rate: '14%',
        priority: 'recomendado',
        beginnerTip:
          'Em LeafGreen, Nidoran♀ é comum na Rota 3 (14%, Nv. 6–7), enquanto Nidoran♂ tem apenas 1%. Evolui para Nidoqueen com Moon Stone.',
      };
    case 32: // Nidoran M is 14% in FireRed -> 1% in LeafGreen
      return {
        ...enc,
        pokemonId: 32,
        name: 'Nidoran♂',
        types: ['Poison'],
        rate: '1%',
        priority: 'raro',
        beginnerTip:
          'Em LeafGreen, Nidoran♂ é bem raro na Rota 3 (apenas 1%, Nv. 6–7)! Alternativas mais fáceis: Safari Zone ou trocar Nidoran♀ por ele na passagem subterrânea da Rota 5.',
      };
    default:
      return enc;
  }
}

export function adaptBeginnerTextForGame(text: string, gameId: string): string {
  if (gameId === 'blue') {
    return text
      .replaceAll('Ekans (Red) ou Sandshrew (Blue)', 'Sandshrew (Blue)')
      .replaceAll('Oddish (Red) ou Bellsprout (Blue)', 'Bellsprout (Blue)')
      .replaceAll('Mankey (Red) ou Meowth (Blue)', 'Meowth (Blue)')
      .replaceAll('Growlithe (Red) ou Vulpix (Blue)', 'Vulpix (Blue)')
      .replaceAll('Electabuzz (Red) / Magmar (Blue)', 'Magmar (Blue)')
      .replaceAll('Scyther (Red) ou Pinsir (Blue)', 'Pinsir (Blue)')
      .replaceAll('Exclusivo de Red', 'Exclusivo de Blue')
      .replaceAll('em Red', 'em Blue');
  }
  if (gameId === 'sapphire') {
    return text
      .replaceAll('Seedot em Ruby', 'Lotad em Sapphire')
      .replaceAll('Seedot/Lotad', 'Lotad')
      .replaceAll('Team Magma (Ruby)', 'Team Aqua (Sapphire)')
      .replaceAll('Maxie (Ruby)', 'Archie (Sapphire)')
      .replaceAll('Courtney (Ruby)', 'Shelly (Sapphire)')
      .replaceAll('Tabitha/Matt', 'Matt')
      .replaceAll('Magma Hideout (Ruby)', 'Aqua Hideout (Sapphire)')
      .replaceAll('Magma/Aqua Hideout', 'Aqua Hideout')
      .replaceAll('Red Orb (Ruby)', 'Blue Orb (Sapphire)')
      .replaceAll('Groudon (Ruby)', 'Kyogre (Sapphire)')
      .replaceAll('Latios (Ruby)', 'Latias (Sapphire)')
      .replaceAll('Exclusivo de Ruby', 'Exclusivo de Sapphire')
      .replaceAll('em Ruby', 'em Sapphire');
  }
  if (gameId === 'soulsilver') {
    return text
      .replaceAll('Exclusivo de HeartGold', 'Exclusivo de SoulSilver')
      .replaceAll('em HeartGold', 'em SoulSilver');
  }
  if (gameId !== 'leafgreen') return text;
  if (text === 'Explore a Power Plant e capture Magnemite, Magneton e Electabuzz') {
    return 'Explore a Power Plant e capture Magnemite e Magneton';
  }
  if (
    text ===
    'Use Surf ao lado do Centro Pokémon da Rota 10 e capture Magnemite/Magneton (e Electabuzz em FireRed; em LeafGreen o exclusivo equivalente é Magmar no Mt. Ember).'
  ) {
    return 'Use Surf ao lado do Centro Pokémon da Rota 10 e capture Magnemite e Magneton (em LeafGreen não há Electabuzz aqui; o exclusivo equivalente é Magmar no Mt. Ember).';
  }
  return text
    .replaceAll(
      'Capture Elekid/Electabuzz (FireRed exclusivo!) e Zapdos.',
      'Capture Pikachu/Magneton e Zapdos (Electabuzz é exclusivo de FireRed; em LeafGreen seu exclusivo equivalente é Magmar no Mt. Ember).'
    )
    .replaceAll(
      'Na grama alta da Rota 3 (logo após Pewter), capture Jigglypuff (Sing) e Nidoran♂ (14% em FireRed). Nidoran♀ tem apenas 1% aqui — se não vier rápido, pegue via troca na Rota 5 ou na Safari Zone.',
      'Na grama alta da Rota 3 (logo após Pewter), capture Jigglypuff (Sing) e Nidoran♀ (14% em LeafGreen). Nidoran♂ tem apenas 1% aqui — se não vier rápido, pegue via troca na Rota 5 ou na Safari Zone.'
    )
    .replaceAll(
      'Capture Jigglypuff e Nidoran♂ (ou Nidoran♀) na Rota 3',
      'Capture Jigglypuff e Nidoran♀ (ou Nidoran♂) na Rota 3'
    )
    .replaceAll(
      'um Nidoran♂ para a passagem da Rota 5 e um Nidorino para a guarita da Rota 11',
      'uma Nidoran♀ para a passagem da Rota 5 e uma Nidorina para a guarita da Rota 11'
    )
    .replaceAll(
      'Troque Nidoran♂ por Nidoran♀ na guarita da Rota 5',
      'Troque Nidoran♀ por Nidoran♂ na guarita da Rota 5'
    )
    .replaceAll(
      'Troque Nidorino por Nidorina na guarita da Rota 11',
      'Troque Nidorina por Nidorino na guarita da Rota 11'
    )
    .replaceAll(
      'Suba ao 2º andar da guarita no fim da Rota 11 para trocar um Nidorino (evoluído de Nidoran♂ no Nv. 16) por uma Nidorina ("Young King for a Young Queen").',
      'Suba ao 2º andar da guarita no fim da Rota 11 para trocar uma Nidorina (evoluída de Nidoran♀ no Nv. 16) por um Nidorino ("Young King for a Young Queen").'
    )
    .replaceAll('trocar Nidorino por Nidorina', 'trocar Nidorina por Nidorino')
    .replaceAll('Ekans', 'Sandshrew')
    .replaceAll('Oddish', 'Bellsprout')
    .replaceAll('Growlithe', 'Vulpix')
    .replaceAll('Psyduck', 'Slowpoke')
    .replaceAll('Shellder', 'Staryu')
    .replaceAll('Scyther', 'Pinsir')
    .replaceAll('Electabuzz', 'Magmar')
    .replaceAll('Wooper', 'Marill')
    .replaceAll('Murkrow', 'Misdreavus')
    .replaceAll('Qwilfish', 'Remoraid')
    .replaceAll('Delibird', 'Sneasel')
    .replaceAll('Skarmory', 'Mantine')
    .replaceAll('Exclusivo de FireRed', 'Exclusivo de LeafGreen')
    .replaceAll('em FireRed', 'em LeafGreen');
}
