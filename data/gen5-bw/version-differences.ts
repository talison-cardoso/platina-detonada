export interface BwVersionPair {
  id: string;
  category:
    | 'Mascotes & Dragões'
    | 'Cidades & Ginásios'
    | 'Exclusivos de Unova'
    | 'Lendários Errantes';
  black: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
  white: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
}

export const BW_VERSION_DIFFERENCES: BwVersionPair[] = [
  {
    id: 'bw-mascots',
    category: 'Mascotes & Dragões',
    black: {
      pokemonId: 643,
      label: 'Reshiram (Nv. 50 no Castelo de N)',
      detail: 'Dragão/Fogo com a habilidade Turboblaze. N usa Zekrom (Nv. 52) na batalha final contra você.',
    },
    white: {
      pokemonId: 644,
      label: 'Zekrom (Nv. 50 no Castelo de N)',
      detail: 'Dragão/Elétrico com a habilidade Teravolt. N usa Reshiram (Nv. 52) na batalha final contra você.',
    },
  },
  {
    id: 'bw-city-forest',
    category: 'Cidades & Ginásios',
    black: {
      label: 'Black City (Leste de Unova)',
      detail: 'Metrópole moderna com lojas de pedras evolutivas/itens raros e treinadores diários para batalhas e dinheiro.',
    },
    white: {
      label: 'White Forest (Leste de Unova)',
      detail: 'Reserva natural onde surgem Pokémon selvagens de gerações anteriores (Kanto a Sinnoh) conforme os moradores presentes.',
    },
  },
  {
    id: 'bw-gym8',
    category: 'Cidades & Ginásios',
    black: {
      label: 'Opelucid City futurista · Líder Drayden',
      detail: 'Estilo tecnológico moderno. Drayden lidera o 8º Ginásio (Dragão) com Fraxure, Druddigon e Haxorus.',
    },
    white: {
      label: 'Opelucid City tradicional · Líder Iris',
      detail: 'Estilo rústico e histórico. Iris lidera o 8º Ginásio (Dragão) com a mesma equipe: Fraxure, Druddigon e Haxorus.',
    },
  },
  {
    id: 'bw-cottonee-petilil',
    category: 'Exclusivos de Unova',
    black: {
      pokemonId: 546,
      label: 'Cottonee / Whimsicott',
      detail: 'Pinwheel Forest, Lostlorn Forest e Abundant Shrine. (Em Nacrene City há troca interna de Cottonee ↔ Petilil.)',
    },
    white: {
      pokemonId: 548,
      label: 'Petilil / Lilligant',
      detail: 'Pinwheel Forest, Lostlorn Forest e Abundant Shrine. (Em Nacrene City há troca interna de Petilil ↔ Cottonee.)',
    },
  },
  {
    id: 'bw-gothita-solosis',
    category: 'Exclusivos de Unova',
    black: {
      pokemonId: 574,
      label: 'Gothita / Gothorita / Gothitelle',
      detail: 'Rotas 5, 9 e 16. Especialista Psíquica com boa defesa especial.',
    },
    white: {
      pokemonId: 577,
      label: 'Solosis / Duosion / Reuniclus',
      detail: 'Rotas 5, 9 e 16. Excelente atacante especial Psíquico com Magic Guard.',
    },
  },
  {
    id: 'bw-vullaby-rufflet',
    category: 'Exclusivos de Unova',
    black: {
      pokemonId: 629,
      label: 'Vullaby / Mandibuzz',
      detail: 'Rotas 10, 11 e Victory Road (Noturno/Voador defensivo).',
    },
    white: {
      pokemonId: 627,
      label: 'Rufflet / Braviary',
      detail: 'Rotas 10, 11 e Victory Road (Normal/Voador ofensivo).',
    },
  },
  {
    id: 'bw-roaming-genie',
    category: 'Lendários Errantes',
    black: {
      pokemonId: 641,
      label: 'Tornadus (Nv. 40 · errante)',
      detail: 'Voador puro. Aparece após o evento na Rota 7 no pós-game durante tempestades. Necessário junto de Thundurus para liberar Landorus.',
    },
    white: {
      pokemonId: 642,
      label: 'Thundurus (Nv. 40 · errante)',
      detail: 'Elétrico/Voador. Aparece após o evento na Rota 7 no pós-game durante tempestades. Necessário junto de Tornadus para liberar Landorus.',
    },
  },
];
