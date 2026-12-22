export interface DpVersionPair {
  id: string;
  category:
    | 'Mascote & Fóssil'
    | 'Exclusivos de Sinnoh'
    | 'Exclusivos Pós-Game (National Dex)'
    | 'Diferenças vs Platinum';
  diamond: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
  pearl: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
}

export const DP_VERSION_DIFFERENCES: DpVersionPair[] = [
  {
    id: 'dp-mascot',
    category: 'Mascote & Fóssil',
    diamond: {
      pokemonId: 483,
      label: 'Dialga (Nv. 47 — Spear Pillar)',
      detail: 'Mascote Aço/Dragão encontrado no topo do Mt. Coronet usando o Adamant Orb.',
    },
    pearl: {
      pokemonId: 484,
      label: 'Palkia (Nv. 47 — Spear Pillar)',
      detail: 'Mascote Água/Dragão encontrado no topo do Mt. Coronet usando o Lustrous Orb.',
    },
  },
  {
    id: 'dp-fossil',
    category: 'Mascote & Fóssil',
    diamond: {
      pokemonId: 408,
      label: 'Skull Fossil → Cranidos / Rampardos',
      detail: 'Escavado no Underground (fixo em Diamond, não depende do Trainer ID).',
    },
    pearl: {
      pokemonId: 410,
      label: 'Armor Fossil → Shieldon / Bastiodon',
      detail: 'Escavado no Underground (fixo em Pearl, não depende do Trainer ID).',
    },
  },
  {
    id: 'dp-murkrow-misdreavus',
    category: 'Exclusivos de Sinnoh',
    diamond: {
      pokemonId: 198,
      label: 'Murkrow / Honchkrow',
      detail: 'Eterna Forest e Lost Tower (à noite). Evolui com Dusk Stone.',
    },
    pearl: {
      pokemonId: 200,
      label: 'Misdreavus / Mismagius',
      detail: 'Eterna Forest e Lost Tower (à noite). Evolui com Dusk Stone.',
    },
  },
  {
    id: 'dp-stunky-glameow',
    category: 'Exclusivos de Sinnoh',
    diamond: {
      pokemonId: 434,
      label: 'Stunky / Skuntank',
      detail: 'Rotas 206, 214 e 221 (evolui no Nv. 34).',
    },
    pearl: {
      pokemonId: 431,
      label: 'Glameow / Purugly',
      detail: 'Rotas 218 e 222 (evolui no Nv. 38).',
    },
  },
  {
    id: 'dp-scyther-pinsir',
    category: 'Exclusivos Pós-Game (National Dex)',
    diamond: {
      pokemonId: 123,
      label: 'Scyther / Scizor',
      detail: 'Rota 229 (pós-game com National Dex).',
    },
    pearl: {
      pokemonId: 127,
      label: 'Pinsir',
      detail: 'Rota 229 (pós-game com National Dex).',
    },
  },
  {
    id: 'dp-seel-slowpoke',
    category: 'Exclusivos Pós-Game (National Dex)',
    diamond: {
      pokemonId: 86,
      label: 'Seel / Dewgong',
      detail: 'Rotas 226 e 230 (Surf no pós-game).',
    },
    pearl: {
      pokemonId: 79,
      label: 'Slowpoke / Slowbro / Slowking',
      detail: 'Rota 205 Norte (Poké Radar no pós-game).',
    },
  },
  {
    id: 'dp-larvitar-houndour',
    category: 'Exclusivos Pós-Game (National Dex)',
    diamond: {
      pokemonId: 246,
      label: 'Larvitar / Pupitar / Tyranitar',
      detail: 'Rota 207 (Poké Radar).',
    },
    pearl: {
      pokemonId: 228,
      label: 'Houndour / Houndoom',
      detail: 'Rotas 214 e 215 (Poké Radar).',
    },
  },
  {
    id: 'dp-aron-spheal',
    category: 'Exclusivos Pós-Game (National Dex)',
    diamond: {
      pokemonId: 304,
      label: 'Aron / Lairon / Aggron',
      detail: 'Fuego Ironworks (Poké Radar).',
    },
    pearl: {
      pokemonId: 363,
      label: 'Spheal / Sealeo / Walrein',
      detail: 'Rotas 226 e 230 (Surf no pós-game).',
    },
  },
  {
    id: 'dp-kecleon-bagon',
    category: 'Exclusivos Pós-Game (National Dex)',
    diamond: {
      pokemonId: 352,
      label: 'Kecleon & Poochyena/Mightyena',
      detail: 'Rota 210 Norte (Kecleon) e Rotas 214/215 (Poochyena) com Poké Radar.',
    },
    pearl: {
      pokemonId: 371,
      label: 'Bagon/Salamence & Stantler',
      detail: 'Rota 210 Norte (Bagon) e Rota 207 (Stantler) com Poké Radar.',
    },
  },
  {
    id: 'dp-vs-platinum-gym',
    category: 'Diferenças vs Platinum',
    diamond: {
      pokemonId: 429,
      label: 'Ordem original: Maylene (3ª) → Wake (4ª) → Fantina (5ª)',
      detail: 'Em D/P você precisa vencer Maylene e Crasher Wake antes de desafiar Fantina em Hearthome (Nv. 36–42).',
    },
    pearl: {
      pokemonId: 448,
      label: 'Sinnoh Dex original de 151 espécies',
      detail: 'Flint tem apenas 2 Pokémon de Fogo (Rapidash e Infernape); Cynthia usa Gastrodon (Nv. 60) e Garchomp Nv. 66.',
    },
  },
  {
    id: 'dp-vs-platinum-postgame',
    category: 'Diferenças vs Platinum',
    diamond: {
      pokemonId: 487,
      label: 'Sem Distortion World · Giratina em Turnback Cave',
      detail: 'Giratina (Altered Forme), Heatran e Regigigas aparecem todos no Nv. 70 no pós-game; Rotom e Eevee só após a National Dex.',
    },
    pearl: {
      pokemonId: 479,
      label: 'Battle Tower & Ovo de Happiny',
      detail: 'Hearthome oferece Ovo de Happiny (no lugar de Togepi em Eterna); pós-game tem apenas a Battle Tower.',
    },
  },
];
