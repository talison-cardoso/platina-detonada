import { RouteGuideArea } from '@/lib/types';

export function getBdspRouteAreas(gameId: string): RouteGuideArea[] {
  const isSp = gameId === 'shiningpearl';

  return [
    {
      id: 'bdsp-area-early',
      name: 'Sinnoh Inicial & Eterna Forest (Rotas 201–205)',
      regionGroup: 'Sinnoh Inicial',
      unlockedAfter: 'Início da jornada',
      description:
        'Inclui Lago Verity, Oreburgh Gate/Mine, Valley Windworks (Drifloon às sextas-feiras) e Eterna Forest — onde o Grand Underground já é liberado em Eterna City.',
      catchAdvice: isSp
        ? 'Capture Starly, Shinx, Budew e fique de olho em Misdreavus (noite na Eterna Forest) e Shieldon/Glameow logo depois!'
        : 'Capture Starly, Shinx, Budew e busque Murkrow (noite na Eterna Forest) além do Skull Fossil (Cranidos) no Underground!',
      encounters: [
        {
          pokemonId: 396,
          name: 'Starly',
          types: ['Normal', 'Flying'],
          location: 'Rotas 201–204 & Lake Verity',
          method: 'Grama Alta',
          levelRange: 'Nv. 2–5',
          rate: 'Comum (30%–50%)',
          beginnerTip: 'Staraptor aprende Close Combat ao evoluir no Nv. 34 — excelente contra Byron, Candice e Cynthia!',
          priority: 'essencial',
        },
        {
          pokemonId: 403,
          name: 'Shinx',
          types: ['Electric'],
          location: 'Rotas 202, 203 e 204',
          method: 'Grama Alta',
          levelRange: 'Nv. 3–5',
          rate: 'Comum (25%)',
          beginnerTip: 'Luxray com habilidade Intimidate é útil durante toda a campanha de Sinnoh.',
          priority: 'recomendado',
        },
        {
          pokemonId: 443,
          name: 'Gible',
          types: ['Dragon', 'Ground'],
          location: 'Wayward Cave (Entrada secreta sob a Cycling Road) & Underground',
          method: 'Caverna / Subsolo',
          levelRange: 'Nv. 15–20',
          rate: '15%',
          beginnerTip: 'Em BDSP NÃO precisa mais de Strength para pegar Gible na sala secreta da Wayward Cave após 2 insígnias (ou nos Hideaways pós-Surf)!',
          priority: 'essencial',
        },
        isSp
          ? {
              pokemonId: 200,
              name: 'Misdreavus',
              types: ['Ghost'],
              location: 'Eterna Forest (Noite) & Lost Tower',
              method: 'Grama Alta',
              levelRange: 'Nv. 10–13',
              rate: 'Exclusivo SP (Noite)',
              beginnerTip: 'Exclusivo de Shining Pearl! Evolua para Mismagius com Dusk Stone.',
              priority: 'essencial',
            }
          : {
              pokemonId: 198,
              name: 'Murkrow',
              types: ['Dark', 'Flying'],
              location: 'Eterna Forest (Noite) & Lost Tower',
              method: 'Grama Alta',
              levelRange: 'Nv. 10–13',
              rate: 'Exclusivo BD (Noite)',
              beginnerTip: 'Exclusivo de Brilliant Diamond! Evolua para Honchkrow com Dusk Stone.',
              priority: 'essencial',
            },
      ],
    },
    {
      id: 'bdsp-area-underground',
      name: 'Grand Underground (Hideaways, Fósseis & Exclusivos)',
      regionGroup: 'Grand Underground',
      unlockedAfter: 'Explorer Kit (Eterna City)',
      description:
        'A grande novidade de BDSP: 18 tipos de Hideaways subterrâneos cheios de espécies ausentes na Sinnoh Dex comum (Houndoom, Togepi, Ralts, Swinub, Elekid/Magby, Cranidos/Shieldon).',
      catchAdvice: isSp
        ? 'No subsolo você encontra Magby (Flame Body + Magmarizer), Armor Fossil (Shieldon), Slowpoke, Lotad e Bagon (pós-National Dex)!'
        : 'No subsolo você encontra Elekid (Electirizer), Skull Fossil (Cranidos), Scyther, Growlithe e Larvitar (pós-National Dex)!',
      encounters: [
        isSp
          ? {
              pokemonId: 410,
              name: 'Shieldon',
              types: ['Rock', 'Steel'],
              location: 'Grand Underground (Armor Fossil → Oreburgh Museum)',
              method: 'Presente / Fóssil',
              levelRange: 'Nv. 20',
              rate: 'Exclusivo SP',
              beginnerTip: 'Exclusivo de Shining Pearl! Cave o Armor Fossil no minijogo e reviva em Oreburgh City.',
              priority: 'essencial',
            }
          : {
              pokemonId: 408,
              name: 'Cranidos',
              types: ['Rock'],
              location: 'Grand Underground (Skull Fossil → Oreburgh Museum)',
              method: 'Presente / Fóssil',
              levelRange: 'Nv. 20',
              rate: 'Exclusivo BD',
              beginnerTip: 'Exclusivo de Brilliant Diamond! Cave o Skull Fossil no minijogo e reviva em Oreburgh City.',
              priority: 'essencial',
            },
        isSp
          ? {
              pokemonId: 431,
              name: 'Glameow',
              types: ['Normal'],
              location: 'Rotas 218 e 222 & Hideaways',
              method: 'Grama Alta',
              levelRange: 'Nv. 28–41',
              rate: 'Exclusivo SP',
              beginnerTip: 'Exclusivo de Shining Pearl! Evolui para Purugly no Nv. 38.',
              priority: 'recomendado',
            }
          : {
              pokemonId: 434,
              name: 'Stunky',
              types: ['Poison', 'Dark'],
              location: 'Rotas 206, 214 e 221 & Hideaways',
              method: 'Grama Alta',
              levelRange: 'Nv. 15–30',
              rate: 'Exclusivo BD',
              beginnerTip: 'Exclusivo de Brilliant Diamond! Skuntank tem apenas fraqueza a Terra.',
              priority: 'recomendado',
            },
        {
          pokemonId: 228,
          name: 'Houndour',
          types: ['Dark', 'Fire'],
          location: 'Grand Underground (Spacious/Volcanic Cave)',
          method: 'Caverna / Subsolo',
          levelRange: 'Nv. 16–30',
          rate: 'Comum',
          beginnerTip: 'Resolve a escassez de tipos Fogo em Sinnoh logo após o 2º ginásio!',
          priority: 'essencial',
        },
        {
          pokemonId: 175,
          name: 'Togepi',
          types: ['Fairy'],
          location: 'Grand Underground (Fountainspring Cave)',
          method: 'Caverna / Subsolo',
          levelRange: 'Nv. 16–25',
          rate: 'Incomum (5%–10%)',
          beginnerTip: 'Em BDSP Togekiss é Fada/Voador — imunidade dupla a Dragão e Terra ajuda muito contra o Garchomp de Cynthia!',
          priority: 'essencial',
        },
      ],
    },
    {
      id: 'bdsp-area-sinnoh-legend',
      name: 'Lendários de Sinnoh (Dialga/Palkia, Trio do Lago, Heatran & Giratina)',
      regionGroup: 'Lendários de Sinnoh',
      unlockedAfter: 'Spear Pillar / National Dex',
      description:
        'Inclui o lendário de capa no Spear Pillar, Uxie/Mesprit/Azelf, Cresselia, Heatran na Stark Mountain, Giratina na Turnback Cave e Regigigas.',
      catchAdvice:
        'Leve sempre Quick Balls, Timer Balls e um Pokémon de False Swipe/Sono (Breloom ou Gallade)!',
      encounters: [
        isSp
          ? {
              pokemonId: 484,
              name: 'Palkia',
              types: ['Water', 'Dragon'],
              location: 'Spear Pillar (Mt. Coronet)',
              method: 'Estático / Lendário',
              levelRange: 'Nv. 47',
              rate: '1x (Exclusivo SP)',
              beginnerTip: 'Exclusivo de Shining Pearl! Único Dragão/Água de Sinnoh com apenas Fada e Dragão de fraqueza.',
              priority: 'lendario',
            }
          : {
              pokemonId: 483,
              name: 'Dialga',
              types: ['Steel', 'Dragon'],
              location: 'Spear Pillar (Mt. Coronet)',
              method: 'Estático / Lendário',
              levelRange: 'Nv. 47',
              rate: '1x (Exclusivo BD)',
              beginnerTip: 'Exclusivo de Brilliant Diamond! Aço/Dragão com ótimo Roar of Time e resistências excelentes para a Liga.',
              priority: 'lendario',
            },
        {
          pokemonId: 485,
          name: 'Heatran',
          types: ['Fire', 'Steel'],
          location: 'Stark Mountain (Pós-National Dex)',
          method: 'Estático / Lendário',
          levelRange: 'Nv. 70',
          rate: '1x',
          beginnerTip: 'Após escoltar Buck na montanha e devolver a Magma Stone, retorne para enfrentá-lo no Nv. 70.',
          priority: 'lendario',
        },
        {
          pokemonId: 487,
          name: 'Giratina',
          types: ['Ghost', 'Dragon'],
          location: 'Turnback Cave (Spring Path — Rota 214)',
          method: 'Estático / Lendário',
          levelRange: 'Nv. 70',
          rate: '1x',
          beginnerTip: 'Encontre 3 quartos de pilar em menos de 30 salas para acessar Giratina!',
          priority: 'lendario',
        },
      ],
    },
    {
      id: 'bdsp-area-ramanas',
      name: 'Ramanas Park (Lendários Clássicos de Kanto, Johto & Hoenn)',
      regionGroup: 'Ramanas Park',
      unlockedAfter: 'National Dex (Rota 221)',
      description:
        'Substitui o antigo Pal Park: cave Mysterious Shards S/L no Grand Underground para comprar Slates e invocar 12+ lendários clássicos.',
      catchAdvice: isSp
        ? 'Em Shining Pearl você libera Articuno, Zapdos, Moltres e Lugia além dos 3 Regis, Eon Duo, Hoenn Trio e Mewtwo!'
        : 'Em Brilliant Diamond você libera Raikou, Entei, Suicune e Ho-Oh além dos 3 Regis, Eon Duo, Hoenn Trio e Mewtwo!',
      encounters: [
        isSp
          ? {
              pokemonId: 249,
              name: 'Lugia',
              types: ['Psychic', 'Flying'],
              location: 'Ramanas Park (Squall Slate)',
              method: 'Estático / Lendário',
              levelRange: 'Nv. 70',
              rate: '1x (Exclusivo SP)',
              beginnerTip: 'Liberado após capturar Articuno, Zapdos e Moltres (Kanto Slate) no Ramanas Park!',
              priority: 'lendario',
            }
          : {
              pokemonId: 250,
              name: 'Ho-Oh',
              types: ['Fire', 'Flying'],
              location: 'Ramanas Park (Rainbow Slate)',
              method: 'Estático / Lendário',
              levelRange: 'Nv. 70',
              rate: '1x (Exclusivo BD)',
              beginnerTip: 'Liberado após capturar Raikou, Entei e Suicune (Johto Slate) no Ramanas Park!',
              priority: 'lendario',
            },
        {
          pokemonId: 384,
          name: 'Rayquaza',
          types: ['Dragon', 'Flying'],
          location: 'Ramanas Park (Stratospheric Slate)',
          method: 'Estático / Lendário',
          levelRange: 'Nv. 70',
          rate: '1x',
          beginnerTip: 'Disponível junto de Kyogre e Groudon após capturar Latios, Latias e os 3 Regis!',
          priority: 'lendario',
        },
        {
          pokemonId: 150,
          name: 'Mewtwo',
          types: ['Psychic'],
          location: 'Ramanas Park (Genome Slate)',
          method: 'Estático / Lendário',
          levelRange: 'Nv. 70',
          rate: '1x',
          beginnerTip: 'Último desafio solo antes de enfrentar Shadow Giratina pela Griseous Orb!',
          priority: 'lendario',
        },
      ],
    },
  ];
}
