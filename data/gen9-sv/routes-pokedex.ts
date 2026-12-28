import { RouteGuideArea } from '@/lib/types';

export function getSvRouteAreas(gameId: string): RouteGuideArea[] {
  const isViolet = gameId === 'violet';

  return [
    {
      id: 'sv-area-south-east',
      name: 'Paldea Sul & Leste (Mesagoza, Cortondo, Artazon & Levincia)',
      regionGroup: 'Paldea Sul & Leste',
      unlockedAfter: 'Início do Treasure Hunt',
      description:
        'Inclui Poco Path, South Province (Areas 1–5), East Province (Areas 1–3) e os dois primeiros ginásios (Katy e Brassius) mais Klawf e Mela.',
      catchAdvice: isViolet
        ? 'Capture Pawmi, Nacli, Tinkatink (ruínas) e Charcadet em South/East Province — em Zapapico troque Sinistea Chips pela Malicious Armor para Ceruledge!'
        : 'Capture Pawmi, Nacli, Tinkatink (ruínas) e Charcadet em South/East Province — em Zapapico troque Bronzor Fragments pela Auspicious Armor para Armarouge!',
      encounters: [
        {
          pokemonId: 935,
          name: isViolet ? 'Charcadet → Ceruledge' : 'Charcadet → Armarouge',
          types: isViolet ? ['Fire', 'Ghost'] : ['Fire', 'Psychic'],
          location: 'South / East Province (Perto de cidades) + Zapapico',
          method: 'Grama Alta',
          levelRange: 'Nv. 14–25',
          rate: 'Incomum (aumenta com Meal Power Fogo)',
          beginnerTip: isViolet
            ? 'Exclusivo de Violet! Junte 10 Sinistea Chips e troque pela Malicious Armor em Zapapico para evoluir Charcadet.'
            : 'Exclusivo de Scarlet! Junte 10 Bronzor Fragments e troque pela Auspicious Armor em Zapapico para evoluir Charcadet.',
          priority: 'essencial',
        },
        {
          pokemonId: 957,
          name: 'Tinkatink',
          types: ['Fairy', 'Steel'],
          location: 'Ruínas de South / East Province',
          method: 'Grama Alta',
          levelRange: 'Nv. 12–22',
          rate: 'Comum nas ruínas',
          beginnerTip: 'Tinkaton (Fada/Aço) tem 9 resistências e 2 imunidades — brilha contra Mela, Eri, Hassel e a Área Zero!',
          priority: 'essencial',
        },
        {
          pokemonId: 932,
          name: 'Nacli',
          types: ['Rock'],
          location: 'South Province / Stony Cliff',
          method: 'Grama Alta',
          levelRange: 'Nv. 10–18',
          rate: 'Comum',
          beginnerTip: 'Garganacl (Purifying Salt + Salt Cure) derrete qualquer Pokémon Titã e Raids de 5★!',
          priority: 'essencial',
        },
        isViolet
          ? {
              pokemonId: 371,
              name: 'Bagon',
              types: ['Dragon'],
              location: 'South Province (Area Six) / Alfornada Cavern',
              method: 'Grama Alta',
              levelRange: 'Nv. 25–42',
              rate: 'Exclusivo Violet',
              beginnerTip: 'Exclusivo de Pokémon Violet! Evolui para Salamence no Nv. 50.',
              priority: 'recomendado',
            }
          : {
              pokemonId: 246,
              name: 'Larvitar',
              types: ['Rock', 'Ground'],
              location: 'South Province (Area Three / Five) & Cavernas',
              method: 'Grama Alta',
              levelRange: 'Nv. 16–30',
              rate: 'Exclusivo Scarlet',
              beginnerTip: 'Exclusivo de Pokémon Scarlet! Evolui para Tyranitar no Nv. 55.',
              priority: 'recomendado',
            },
      ],
    },
    {
      id: 'sv-area-west-north',
      name: 'Paldea Oeste & Norte (Cascarrafa, Medali, Montenevera & Glaseado)',
      regionGroup: 'Paldea Oeste & Norte',
      unlockedAfter: 'Surf / High Jump (Titãs 2–3)',
      description:
        'Inclui Asado Desert (Great Tusk/Iron Treads), Porto Marinada, Casseroya Lake (Dondozo & Tatsugiri), Glaseado Mountain e North Province.',
      catchAdvice:
        'Capture Mankey cedo para evoluir em Annihilape (use Rage Fist 20x!) e Frigibax em Glaseado Mountain antes da Elite Four!',
      encounters: [
        {
          pokemonId: 979,
          name: 'Annihilape (Primeape Nv. 35+)',
          types: ['Fighting', 'Ghost'],
          location: 'South / West Province (use Rage Fist 20x com Primeape)',
          method: 'Grama Alta',
          levelRange: 'Nv. 35+',
          rate: 'Evolução Paldea',
          beginnerTip: 'Um dos Pokémon mais fortes da história e Tera Raids: use Rage Fist 20 vezes e suba 1 nível para evoluir Primeape!',
          priority: 'essencial',
        },
        {
          pokemonId: 996,
          name: 'Frigibax',
          types: ['Dragon', 'Ice'],
          location: 'Glaseado Mountain / Dalizapa Passage',
          method: 'Grama Alta',
          levelRange: 'Nv. 35–42',
          rate: 'Incomum',
          beginnerTip: 'Pseudo-lendário de Paldea (Baxcalibur Nv. 54)! Excelente contra Rika, Hassel e Área Zero.',
          priority: 'essencial',
        },
        isViolet
          ? {
              pokemonId: 885,
              name: 'Dreepy',
              types: ['Dragon', 'Ghost'],
              location: 'West / South Province (perto de rios)',
              method: 'Grama Alta',
              levelRange: 'Nv. 25–42',
              rate: 'Exclusivo Violet',
              beginnerTip: 'Exclusivo de Pokémon Violet! Dragapult é extremamente rápido na Liga.',
              priority: 'recomendado',
            }
          : {
              pokemonId: 633,
              name: 'Deino',
              types: ['Dark', 'Dragon'],
              location: 'Dalizapa Passage / Cavernas do Norte',
              method: 'Caverna / Subsolo',
              levelRange: 'Nv. 35–42',
              rate: 'Exclusivo Scarlet',
              beginnerTip: 'Exclusivo de Pokémon Scarlet! Hydreigon brilha contra Ryme e Tulip.',
              priority: 'recomendado',
            },
        {
          pokemonId: 999,
          name: 'Gimmighoul (Gholdengo)',
          types: ['Ghost'],
          location: 'Torres de observação de Paldea (forma Baú)',
          method: 'Estático / Lendário',
          levelRange: 'Nv. 10–50',
          rate: 'Estático em torres',
          beginnerTip: 'Reúna 999 Gimmighoul Coins (derrotando baús nas torres e pegando moedas errantes) e suba 1 nível para evoluir para Gholdengo!',
          priority: 'raro',
        },
      ],
    },
    {
      id: 'sv-area-areazero',
      name: 'Área Zero (Paradox do Passado / Futuro & 2º Koraidon/Miraidon)',
      regionGroup: 'Área Zero',
      unlockedAfter: 'Concluir 3 Rotas Principais',
      description:
        'A Grande Cratera de Paldea com 4 Research Stations, uma caverna escondida perto da Station 3 (Roaring Moon / Iron Valiant) e os lendários exclusivos.',
      catchAdvice: isViolet
        ? 'Em Violet capture todos os 7 Paradox do Futuro: Iron Treads, Iron Bundle, Iron Hands, Iron Jugulis, Iron Moth, Iron Thorns e Iron Valiant (caverna secreta perto da Station 3)!'
        : 'Em Scarlet capture todos os 7 Paradox do Passado: Great Tusk, Scream Tail, Brute Bonnet, Flutter Mane, Slither Wing, Sandy Shocks e Roaring Moon (caverna secreta perto da Station 3)!',
      encounters: isViolet
        ? [
            { pokemonId: 992, name: 'Iron Hands', types: ['Fighting', 'Electric'], location: 'Área Zero (Pesquisa 1–4)', method: 'Grama Alta', levelRange: 'Nv. 55–59', rate: 'Exclusivo Violet', beginnerTip: 'Rei absoluto das Tera Raids solo (Belly Drum + Drain Punch)!', priority: 'essencial' },
            { pokemonId: 991, name: 'Iron Bundle', types: ['Ice', 'Water'], location: 'Área Zero (Área gelada / Inferior)', method: 'Grama Alta', levelRange: 'Nv. 55–59', rate: 'Exclusivo Violet', beginnerTip: 'Exclusivo de Violet com Freeze-Dry + Hydro Pump velocíssimo.', priority: 'essencial' },
            { pokemonId: 1006, name: 'Iron Valiant', types: ['Fairy', 'Fighting'], location: 'Caverna secreta à esquerda antes da Station 3', method: 'Caverna / Subsolo', levelRange: 'Nv. 56–60', rate: 'Exclusivo Violet (Raro)', beginnerTip: 'Procure a fenda oculta nas pedras logo depois do portal da Station 3 para achar Iron Valiant!', priority: 'raro' },
            { pokemonId: 1008, name: 'Miraidon (2º)', types: ['Electric', 'Dragon'], location: 'Zero Lab (Rampa traseira — Pós-Créditos)', method: 'Estático / Lendário', levelRange: 'Nv. 72', rate: '1x (Exclusivo Violet)', beginnerTip: 'Após os créditos, volte ao fundo da cratera atrás do laboratório para capturar o 2º Miraidon.', priority: 'lendario' },
          ]
        : [
            { pokemonId: 987, name: 'Flutter Mane', types: ['Ghost', 'Fairy'], location: 'Área Zero (Cavernas inferiores — Noite)', method: 'Caverna / Subsolo', levelRange: 'Nv. 56–60', rate: 'Exclusivo Scarlet', beginnerTip: 'Um dos atacantes especiais mais dominantes da geração! Aparece facilmente à noite nas camadas baixas.', priority: 'essencial' },
            { pokemonId: 984, name: 'Great Tusk', types: ['Ground', 'Fighting'], location: 'Área Zero (Platô inferior) & Asado Desert (ex-Titã)', method: 'Grama Alta', levelRange: 'Nv. 45–59', rate: 'Exclusivo Scarlet', beginnerTip: 'Além da Área Zero, o ex-Titã fica estático no Asado Desert!', priority: 'essencial' },
            { pokemonId: 1005, name: 'Roaring Moon', types: ['Dragon', 'Dark'], location: 'Caverna secreta à esquerda antes da Station 3', method: 'Caverna / Subsolo', levelRange: 'Nv. 56–60', rate: 'Exclusivo Scarlet (Raro)', beginnerTip: 'Entre na fenda oculta atrás das pedras saindo da Station 3 para caçar Roaring Moon!', priority: 'raro' },
            { pokemonId: 1007, name: 'Koraidon (2º)', types: ['Fighting', 'Dragon'], location: 'Zero Lab (Rampa traseira — Pós-Créditos)', method: 'Estático / Lendário', levelRange: 'Nv. 72', rate: '1x (Exclusivo Scarlet)', beginnerTip: 'Após os créditos, volte ao fundo da cratera atrás do laboratório para capturar o 2º Koraidon.', priority: 'lendario' },
          ],
    },
    {
      id: 'sv-area-ruin',
      name: 'Tesouros da Ruína (32 Estacas & 4 Santuários de Paldea)',
      regionGroup: 'Tesouros da Ruína',
      unlockedAfter: 'Climb & Glide (5 Titãs)',
      description:
        'Quatro lendários Noturnos selados em santuários coloridos por toda Paldea após arrancar 8 estacas da cor correspondente cada.',
      catchAdvice:
        'Conclua as aulas de História da professora Raifort para marcar a localização exata dos 4 santuários no mapa!',
      encounters: [
        { pokemonId: 1001, name: 'Wo-Chien', types: ['Dark', 'Grass'], location: 'Grasswither Shrine (8 estacas roxas · Sudeste)', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: 'Fração fraca a Inseto (4x), Fogo e Voador. Cuidado com Ruination que corta HP pela metade!', priority: 'lendario' },
        { pokemonId: 1002, name: 'Chien-Pao', types: ['Dark', 'Ice'], location: 'Icerend Shrine (8 estacas amarelas · Oeste)', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: 'Atacante físico rapidíssimo com Sword of Ruin!', priority: 'lendario' },
        { pokemonId: 1003, name: 'Ting-Lu', types: ['Dark', 'Ground'], location: 'Groundblight Shrine (8 estacas verdes · Noroeste)', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: 'Defesa absurda — leve Pokébolas Timer/Dusk e golpe de status.', priority: 'lendario' },
        { pokemonId: 1004, name: 'Chi-Yu', types: ['Dark', 'Fire'], location: 'Firescourge Shrine (8 estacas azuis · Nordeste)', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: 'Beads of Ruin reduz Sp. Def de todos em campo; resistente a Especial!', priority: 'lendario' },
      ],
    },
    {
      id: 'sv-area-dlc',
      name: 'Kitakami (Teal Mask) & Blueberry Terarium (Indigo Disk + Pecharunt)',
      regionGroup: 'DLC Kitakami & Blueberry',
      unlockedAfter: 'Início Treasure Hunt / Pós-Área Zero',
      description:
        'Expansões que trazem Kitakami (Ogerpon, Loyal Three, Bloodmoon Ursaluna) e o Terarium da Blueberry Academy (todos os iniciais + Terapagos + Paradox Lendários + Pecharunt).',
      catchAdvice: isViolet
        ? 'No Indigo Disk (200 na Blueberry Dex), Perrin entrega a busca de Iron Boulder e Iron Crown na Área Zero!'
        : 'No Indigo Disk (200 na Blueberry Dex), Perrin entrega a busca de Gouging Fire e Raging Bolt na Área Zero!',
      encounters: [
        { pokemonId: 1017, name: 'Ogerpon', types: ['Grass'], location: 'Oni Mountain / Dreaded Den (The Teal Mask)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x (Garantido)', beginnerTip: 'Troca de tipo secundário e Tera Type conforme a máscara equipada (Planta, Fogo, Água ou Pedra)!', priority: 'lendario' },
        { pokemonId: 1024, name: 'Terapagos', types: ['Normal'], location: 'Underdepths de Paldea (The Indigo Disk)', method: 'Estático / Lendário', levelRange: 'Nv. 85', rate: '1x (Garantido)', beginnerTip: 'Captura 100% garantida no final do Indigo Disk; ativa a Stellar Terastallization!', priority: 'lendario' },
        isViolet
          ? { pokemonId: 1022, name: 'Iron Boulder & Iron Crown', types: ['Rock', 'Psychic'], location: 'Área Zero (Missão da Perrin — 200 Blueberry Dex)', method: 'Estático / Lendário', levelRange: 'Nv. 75', rate: '1x (Exclusivo Violet)', beginnerTip: 'Exclusivos de Pokémon Violet na missão fotográfica da Perrin!', priority: 'lendario' }
          : { pokemonId: 1020, name: 'Gouging Fire & Raging Bolt', types: ['Fire', 'Dragon'], location: 'Área Zero (Missão da Perrin — 200 Blueberry Dex)', method: 'Estático / Lendário', levelRange: 'Nv. 75', rate: '1x (Exclusivo Scarlet)', beginnerTip: 'Exclusivos de Pokémon Scarlet na missão fotográfica da Perrin!', priority: 'lendario' },
        { pokemonId: 1025, name: 'Pecharunt', types: ['Poison', 'Ghost'], location: 'Loyalty Plaza (Epílogo Mochi Mayhem)', method: 'Estático / Lendário', levelRange: 'Nv. 88', rate: '1x (Epílogo)', beginnerTip: 'Resgate a Mythical Pecha Berry pelo Mystery Gift e conclua Mochi Mayhem para capturá-lo!', priority: 'lendario' },
      ],
    },
  ];
}
