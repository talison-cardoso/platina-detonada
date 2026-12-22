export interface B2w2VersionPair {
  id: string;
  category:
    | 'Mascotes & Fusão'
    | 'Cidades, Chaves & Pós-Game'
    | 'Exclusivos de B2W2'
    | 'Lendários Exclusivos';
  black2: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
  white2: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
}

export const B2W2_VERSION_DIFFERENCES: B2w2VersionPair[] = [
  {
    id: 'b2w2-mascots',
    category: 'Mascotes & Fusão',
    black2: {
      pokemonId: 644,
      label: 'Zekrom (Nv. 70 · Dragonspiral Tower)',
      detail: 'N salva você com Zekrom no Giant Chasm e Ghetsis o funde com Kyurem (Black Kyurem). Capture Zekrom no pós-game.',
    },
    white2: {
      pokemonId: 643,
      label: 'Reshiram (Nv. 70 · Dragonspiral Tower)',
      detail: 'N salva você com Reshiram no Giant Chasm e Ghetsis o funde com Kyurem (White Kyurem). Capture Reshiram no pós-game.',
    },
  },
  {
    id: 'b2w2-tower-tree',
    category: 'Cidades, Chaves & Pós-Game',
    black2: {
      label: 'Black City & Black Tower (Benga)',
      detail: 'Torre de 10 áreas sem itens da mochila. Derrotar Benga na Área 10 rende Gible Shiny (Nv. 1) na casa de Alder.',
    },
    white2: {
      label: 'White Forest & White Treehollow (Benga)',
      detail: 'Árvore de 10 áreas sem itens da mochila. Derrotar Benga na Área 10 rende Dratini Shiny (Nv. 1) na casa de Alder.',
    },
  },
  {
    id: 'b2w2-keys',
    category: 'Cidades, Chaves & Pós-Game',
    black2: {
      label: 'Challenge Mode Key & Iron Key',
      detail: 'Após vencer Iris, libera o Challenge Mode (níveis maiores e times extras nos ginásios/Liga) e a Iron Key (Registeel).',
    },
    white2: {
      label: 'Easy Mode Key & Iceberg Key',
      detail: 'Após vencer Iris, libera o Easy Mode (níveis menores) e a Iceberg Key (Regice). Todas as keys podem ser compartilhadas via Unova Link.',
    },
  },
  {
    id: 'b2w2-latios-latias',
    category: 'Lendários Exclusivos',
    black2: {
      pokemonId: 381,
      label: 'Latios (Nv. 68 · Dreamyard)',
      detail: 'Dragão/Psíquico rápido. Persiga-o pelo Dreamyard no pós-game e colete Soul Dew após a batalha.',
    },
    white2: {
      pokemonId: 380,
      label: 'Latias (Nv. 68 · Dreamyard)',
      detail: 'Dragão/Psíquico defensivo. Persiga-a pelo Dreamyard no pós-game e colete Soul Dew após a batalha.',
    },
  },
  {
    id: 'b2w2-regis',
    category: 'Lendários Exclusivos',
    black2: {
      pokemonId: 379,
      label: 'Registeel (Nv. 65 · Underground Ruins)',
      detail: 'Acessível usando a Iron Key (pós-Regirock). Exige Regice via Unova Link para acordar Regigigas.',
    },
    white2: {
      pokemonId: 378,
      label: 'Regice (Nv. 65 · Underground Ruins)',
      detail: 'Acessível usando a Iceberg Key (pós-Regirock). Exige Registeel via Unova Link para acordar Regigigas.',
    },
  },
  {
    id: 'b2w2-magby-elekid',
    category: 'Exclusivos de B2W2',
    black2: {
      pokemonId: 240,
      label: 'Magby / Magmar / Magmortar',
      detail: 'Virbank Complex. Ótima opção de Fogo desde o início (antes do 2º Ginásio).',
    },
    white2: {
      pokemonId: 239,
      label: 'Elekid / Electabuzz / Electivire',
      detail: 'Virbank Complex. Excelente opção Elétrica desde o início (antes do 2º Ginásio).',
    },
  },
  {
    id: 'b2w2-buneary-skitty',
    category: 'Exclusivos de B2W2',
    black2: {
      pokemonId: 427,
      label: 'Buneary / Lopunny',
      detail: 'Castelia Park (jardim acessível pelo Castelia Sewers).',
    },
    white2: {
      pokemonId: 300,
      label: 'Skitty / Delcatty',
      detail: 'Castelia Park (jardim acessível pelo Castelia Sewers).',
    },
  },
  {
    id: 'b2w2-spoink-numel',
    category: 'Exclusivos de B2W2',
    black2: {
      pokemonId: 325,
      label: 'Spoink / Grumpig',
      detail: 'Reversal Mountain (área externa vulcânica e cavernas).',
    },
    white2: {
      pokemonId: 322,
      label: 'Numel / Camerupt',
      detail: 'Reversal Mountain (área externa vulcânica e cavernas).',
    },
  },
  {
    id: 'b2w2-heracross-pinsir',
    category: 'Exclusivos de B2W2',
    black2: {
      pokemonId: 214,
      label: 'Heracross',
      detail: 'Rota 12 e Lostlorn Forest. Excelente Lutador/Inseto físico.',
    },
    white2: {
      pokemonId: 127,
      label: 'Pinsir',
      detail: 'Rota 12 e Lostlorn Forest. Inseto ofensivo clássico.',
    },
  },
  {
    id: 'b2w2-vullaby-rufflet',
    category: 'Exclusivos de B2W2',
    black2: {
      pokemonId: 629,
      label: 'Vullaby / Mandibuzz',
      detail: 'Rota 23 e Mandibuzz estático na Rota 4 às quintas-feiras.',
    },
    white2: {
      pokemonId: 627,
      label: 'Rufflet / Braviary',
      detail: 'Rota 23 e Braviary estático na Rota 4 às segundas-feiras.',
    },
  },
  {
    id: 'b2w2-gothita-solosis',
    category: 'Exclusivos de B2W2',
    black2: {
      pokemonId: 574,
      label: 'Gothita / Gothorita / Gothitelle',
      detail: 'Strange House e Rota 9.',
    },
    white2: {
      pokemonId: 577,
      label: 'Solosis / Duosion / Reuniclus',
      detail: 'Strange House e Rota 9.',
    },
  },
  {
    id: 'b2w2-shiny-dragon',
    category: 'Exclusivos de B2W2',
    black2: {
      pokemonId: 443,
      label: 'Gible Shiny (Nv. 1)',
      detail: 'Presente de Benga na casa de Alder em Floccesy Town após vencer a Área 10 da Black Tower.',
    },
    white2: {
      pokemonId: 147,
      label: 'Dratini Shiny (Nv. 1)',
      detail: 'Presente de Benga na casa de Alder em Floccesy Town após vencer a Área 10 da White Treehollow.',
    },
  },
];
