import { RouteGuideArea } from '@/lib/types';

export function getSwshRouteAreas(gameId: string): RouteGuideArea[] {
  const isShield = gameId === 'shield';

  return [
    {
      id: 'swsh-area-early',
      name: 'Galar Sul & Rotas 1–5 (Wedgehurst, Motostoke & Hulbury)',
      regionGroup: 'Início de Galar',
      unlockedAfter: 'Início da jornada',
      description:
        'Região inicial de Postwick até Turffield, Hulbury e Motostoke, incluindo os primeiros trechos da Wild Area e Galar Mine.',
      catchAdvice: isShield
        ? 'Capture Lotad (Rota 2) para enfrentar Nessa/Gordie, Rookidee (Rota 1) e Yamper ou Chewtle na Rota 2!'
        : 'Capture Seedot (Rota 2), Rookidee (Rota 1), Chewtle (Rota 2) e Farfetch’d de Galar na Rota 5!',
      encounters: [
        {
          pokemonId: 821,
          name: 'Rookidee',
          types: ['Flying'],
          location: 'Rotas 1, 2 e 3',
          method: 'Grama Alta',
          levelRange: 'Nv. 3–14',
          rate: 'Comum (30%)',
          beginnerTip: 'Evolui para Corviknight (Voador/Aço) no Nv. 38 — um dos melhores tanques de toda a campanha!',
          priority: 'essencial',
        },
        isShield
          ? {
              pokemonId: 270,
              name: 'Lotad',
              types: ['Water', 'Grass'],
              location: 'Rota 2 / Rolling Fields (Chuva)',
              method: 'Grama Alta',
              levelRange: 'Nv. 5–13',
              rate: 'Exclusivo Shield (20%)',
              beginnerTip: 'Exclusivo de Pokémon Shield! Evolui para Lombre (Nv. 14) e Ludicolo (Water Stone).',
              priority: 'essencial',
            }
          : {
              pokemonId: 273,
              name: 'Seedot',
              types: ['Grass'],
              location: 'Rota 2 / Rolling Fields',
              method: 'Grama Alta',
              levelRange: 'Nv. 5–13',
              rate: 'Exclusivo Sword (20%)',
              beginnerTip: 'Exclusivo de Pokémon Sword! Evolui para Nuzleaf (Nv. 14) e Shiftry (Leaf Stone).',
              priority: 'essencial',
            },
        {
          pokemonId: 848,
          name: 'Toxel',
          types: ['Electric', 'Poison'],
          location: 'Rota 5 (Day Care — presente) & Bridge Field',
          method: 'Presente / Fóssil',
          levelRange: 'Nv. 1',
          rate: '1x Presente',
          beginnerTip: 'Converse com a funcionária no Pokémon Nursery da Rota 5 para ganhar um Toxel grátis — Toxtricity (Nv. 30) é incrível!',
          priority: 'essencial',
        },
        isShield
          ? {
              pokemonId: 453,
              name: 'Croagunk',
              types: ['Poison', 'Fighting'],
              location: 'Galar Mine No. 2 / Motostoke Riverbank',
              method: 'Caverna / Subsolo',
              levelRange: 'Nv. 20–24',
              rate: 'Exclusivo Shield (15%)',
              beginnerTip: 'Exclusivo de Shield! Toxicroak (Nv. 37) ajuda muito contra Fada e Pedra.',
              priority: 'recomendado',
            }
          : {
              pokemonId: 83,
              name: "Farfetch'd (Galar)",
              types: ['Fighting'],
              location: 'Rota 5 / Giant’s Mirror',
              method: 'Grama Alta',
              levelRange: 'Nv. 19–21',
              rate: 'Exclusivo Sword (5%–10%)',
              beginnerTip: 'Exclusivo de Sword! Segurando Leek e acertando 3 críticos na mesma luta evolui para Sirfetch’d (#865)!',
              priority: 'essencial',
            },
      ],
    },
    {
      id: 'swsh-area-mid',
      name: 'Glimwood Tangle, Rota 6–8 & Wild Area Norte',
      regionGroup: 'Galar Central',
      unlockedAfter: '3º Ginásio (Kabu)',
      description:
        'Inclui a floresta mística de Glimwood Tangle, os fósseis da Rota 6, Circhester e a metade norte da Wild Area (Hammerlocke Hills a Lake of Outrage).',
      catchAdvice:
        'Garanta os exclusivos de versão aqui: Ponyta de Galar, Eiscue e Appletun (Shield) ou Flapple, Stonjourner e Darumaka de Galar (Sword)!',
      encounters: [
        isShield
          ? {
              pokemonId: 77,
              name: 'Ponyta (Galar)',
              types: ['Psychic'],
              location: 'Glimwood Tangle',
              method: 'Grama Alta',
              levelRange: 'Nv. 34–36',
              rate: 'Exclusivo Shield (10%)',
              beginnerTip: 'Exclusivo principal de Pokémon Shield! Evolui no Nv. 40 para Rapidash de Galar (Psíquico/Fada).',
              priority: 'essencial',
            }
          : {
              pokemonId: 554,
              name: 'Darumaka (Galar)',
              types: ['Ice'],
              location: 'Rotas 8 e 10',
              method: 'Grama Alta',
              levelRange: 'Nv. 39–45',
              rate: 'Exclusivo Sword (10%)',
              beginnerTip: 'Exclusivo de Pokémon Sword! Evolui com Ice Stone para Darmanitan de Galar com poder absurdo.',
              priority: 'essencial',
            },
        {
          pokemonId: 840,
          name: 'Applin',
          types: ['Grass', 'Dragon'],
          location: 'Rota 5 / Dusty Bowl / Axew’s Eye',
          method: 'Grama Alta',
          levelRange: 'Nv. 18–30',
          rate: '10%',
          beginnerTip: isShield
            ? 'Entregue um Applin ao garoto em Hammerlocke para ganhar a Sweet Apple e evoluí-lo para Appletun (exclusivo de Shield)!'
            : 'Entregue um Applin ao garoto em Hammerlocke para ganhar a Tart Apple e evoluí-lo para Flapple (exclusivo de Sword)!',
          priority: 'essencial',
        },
        isShield
          ? {
              pokemonId: 875,
              name: 'Eiscue',
              types: ['Ice'],
              location: 'Rota 10 / Lake of Outrage (Nevasca)',
              method: 'Grama Alta',
              levelRange: 'Nv. 44–56',
              rate: 'Exclusivo Shield (2%–5%)',
              beginnerTip: 'Exclusivo principal de Pokémon Shield! Sua habilidade Ice Face bloqueia 1 ataque físico inteiro.',
              priority: 'raro',
            }
          : {
              pokemonId: 874,
              name: 'Stonjourner',
              types: ['Rock'],
              location: 'Rota 10 / Lake of Outrage (Sol)',
              method: 'Grama Alta',
              levelRange: 'Nv. 44–56',
              rate: 'Exclusivo Sword (2%–5%)',
              beginnerTip: 'Exclusivo principal de Pokémon Sword! Muito útil contra o GMax Charizard de Leon.',
              priority: 'raro',
            },
        {
          pokemonId: 882,
          name: 'Dracovish',
          types: ['Water', 'Dragon'],
          location: 'Rota 6 (Cara Liss — Fossilized Fish + Drake)',
          method: 'Presente / Fóssil',
          levelRange: 'Nv. 10',
          rate: 'Fóssil',
          beginnerTip: 'Combine Fossilized Fish + Fossilized Drake com Cara Liss na Rota 6 (ou nos Digging Duo) para criar Dracovish — Fishious Rend derrete qualquer chefe!',
          priority: 'essencial',
        },
        {
          pokemonId: 885,
          name: 'Dreepy',
          types: ['Dragon', 'Ghost'],
          location: 'Lake of Outrage (Nublado / Neblina)',
          method: 'Grama Alta',
          levelRange: 'Nv. 50–52',
          rate: '2%',
          beginnerTip: 'Exige upgrade da Bike sobre a água (Rota 9)! Evolui para Drakloak (Nv. 50) e Dragapult (Nv. 60).',
          priority: 'raro',
        },
      ],
    },
    {
      id: 'swsh-area-legend-main',
      name: 'Lendários de Galar (Eternatus, Zacian / Zamazenta & Type: Null)',
      regionGroup: 'Lendários de Galar',
      unlockedAfter: 'Energy Plant & Pós-Jogo',
      description:
        'Lendários centrais da história de Galar e pós-jogo em Wyndon e Hammerlocke.',
      catchAdvice:
        'Após os créditos, vá até a Battle Tower e receba um Type: Null Nv. 50 gratuitamente com a atendente à esquerda antes de partir para o Tower Summit!',
      encounters: [
        {
          pokemonId: 890,
          name: 'Eternatus',
          types: ['Poison', 'Dragon'],
          location: 'Hammerlocke Energy Plant',
          method: 'Estático / Lendário',
          levelRange: 'Nv. 60',
          rate: '1x (Garantido)',
          beginnerTip: 'Captura automática garantida ao derrotar Eternamax Eternatus durante o clímax da Liga.',
          priority: 'lendario',
        },
        isShield
          ? {
              pokemonId: 889,
              name: 'Zamazenta',
              types: ['Fighting'],
              location: 'Hammerlocke Tower Summit (Pós-Jogo)',
              method: 'Estático / Lendário',
              levelRange: 'Nv. 70',
              rate: '1x (Exclusivo Shield)',
              beginnerTip: 'Exclusivo de Pokémon Shield! Capture após derrotar Sordward e Shielbert nos estádios.',
              priority: 'lendario',
            }
          : {
              pokemonId: 888,
              name: 'Zacian',
              types: ['Fairy'],
              location: 'Hammerlocke Tower Summit (Pós-Jogo)',
              method: 'Estático / Lendário',
              levelRange: 'Nv. 70',
              rate: '1x (Exclusivo Sword)',
              beginnerTip: 'Exclusivo de Pokémon Sword! Ganha tipo Fada/Aço e +1 Ataque automático com a Rusted Sword.',
              priority: 'lendario',
            },
        {
          pokemonId: 772,
          name: 'Type: Null',
          types: ['Normal'],
          location: 'Battle Tower (Wyndon — Pós-Jogo)',
          method: 'Presente / Fóssil',
          levelRange: 'Nv. 50',
          rate: '1x Presente',
          beginnerTip: 'Receba grátis com todas as Memory Drives e evolua para Silvally por amizade!',
          priority: 'lendario',
        },
      ],
    },
    {
      id: 'swsh-area-armor',
      name: 'The Isle of Armor (Dojo, Kubfu / Urshifu & Alolan Digletts)',
      regionGroup: 'DLC Isle of Armor',
      unlockedAfter: 'Acesso à Wild Area (Wedgehurst Station)',
      description:
        'Ilha tropical com 15 zonas conectadas, Max Soup no Master Dojo, Tower of Darkness/Waters e 150 Alolan Digletts escondidos.',
      catchAdvice:
        'Você recebe um Bulbasaur ou Squirtle com fator Gigantamax logo no 2º desafio do dojo e um Porygon grátis após vencer a Tower!',
      encounters: [
        {
          pokemonId: 891,
          name: 'Kubfu',
          types: ['Fighting'],
          location: 'Master Dojo (Presente de Mustard)',
          method: 'Presente / Fóssil',
          levelRange: 'Nv. 10',
          rate: '1x',
          beginnerTip: 'Treine Kubfu até Nv. 70 para vencer facilmente uma das duas Towers solo!',
          priority: 'lendario',
        },
        {
          pokemonId: 892,
          name: 'Urshifu',
          types: ['Fighting', 'Dark'],
          location: 'Tower of Darkness / Tower of Waters',
          method: 'Estático / Lendário',
          levelRange: 'Nv. 70+',
          rate: 'Evolução única',
          beginnerTip: 'Single Strike (Tower of Darkness) é Lutador/Noturno; Rapid Strike (Tower of Waters) é Lutador/Água!',
          priority: 'lendario',
        },
      ],
    },
    {
      id: 'swsh-area-tundra',
      name: 'The Crown Tundra (Calyrex, Regis, Aves de Galar & Max Lair)',
      regionGroup: 'DLC Crown Tundra',
      unlockedAfter: 'Acesso à Wild Area (Wedgehurst Station)',
      description:
        'Expansão congelante focada em exploração lendária: Calyrex, Glastrier/Spectrier, novos Regis, Aves de Galar, Keldeo secreto e Dynamax Adventures.',
      catchAdvice:
        'A primeira entrada nas Dynamax Adventures garante Pokémon de Nv. 65 (inclusive Suicune) usáveis imediatamente caso você esteja travado na história!',
      encounters: [
        {
          pokemonId: 898,
          name: 'Calyrex',
          types: ['Psychic', 'Grass'],
          location: 'Crown Shrine (montado no cavalo escolhido)',
          method: 'Estático / Lendário',
          levelRange: 'Nv. 80',
          rate: '1x',
          beginnerTip: isShield
            ? 'Old Cemetery planta Shaderoot Carrot para Spectrier (Fantasma). Use Reins of Unity para separá-los e registrar os dois!'
            : 'Snowslide Slope planta Iceroot Carrot para Glastrier (Gelo). Use Reins of Unity para separá-los e registrar os dois!',
          priority: 'lendario',
        },
        isShield
          ? {
              pokemonId: 894,
              name: 'Regieleki',
              types: ['Electric'],
              location: 'Split-Decision Ruins (Three-Point Pass)',
              method: 'Estático / Lendário',
              levelRange: 'Nv. 70',
              rate: '1x Escolha',
              beginnerTip: 'Destaque de velocidade absoluta (200 Base Speed)! Pise o padrão elétrico de piso no templo para invocá-lo.',
              priority: 'lendario',
            }
          : {
              pokemonId: 895,
              name: 'Regidrago',
              types: ['Dragon'],
              location: 'Split-Decision Ruins (Three-Point Pass)',
              method: 'Estático / Lendário',
              levelRange: 'Nv. 70',
              rate: '1x Escolha',
              beginnerTip: 'Ataques Dragon Energy esmagam adversários com HP alto! Pise o padrão de dragão no templo para invocá-lo.',
              priority: 'lendario',
            },
        {
          pokemonId: 486,
          name: 'Regigigas',
          types: ['Normal'],
          location: 'Giant’s Bed (Raid Den especial)',
          method: 'Estático / Lendário',
          levelRange: 'Nv. 100',
          rate: '1x',
          beginnerTip: 'Leve Regirock, Regice, Registeel, Regieleki e Regidrago na equipe para ativar a Raid Den especial no alto de Giant’s Bed!',
          priority: 'lendario',
        },
        {
          pokemonId: 647,
          name: 'Keldeo',
          types: ['Water', 'Fighting'],
          location: 'Ballimere Lake (ilha da árvore seca)',
          method: 'Estático / Lendário',
          levelRange: 'Nv. 65',
          rate: '1x Secreto',
          beginnerTip: 'Após capturar Cobalion, Terrakion e Virizion (pegadas na Tundra), coloque os 3 na equipe e cozinhe um Curry na ilha pequena de Ballimere Lake!',
          priority: 'lendario',
        },
      ],
    },
  ];
}
