export interface RubySapphireVersionPair {
  id: string;
  category:
    | 'Lendários & Equipe Vilã'
    | 'Exclusivos Selvagens'
    | 'Conquistas & Diferenças para Emerald';
  ruby: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
  sapphire: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
}

export const RS_VERSION_DIFFERENCES: RubySapphireVersionPair[] = [
  {
    id: 'rs-mascot',
    category: 'Lendários & Equipe Vilã',
    ruby: {
      pokemonId: 383,
      label: 'Groudon (Nv. 45) & Team Magma',
      detail:
        'Você enfrenta Maxie, Tabitha e Courtney no Mt. Chimney, Magma Hideout (Lilycove) e Seafloor Cavern. Você recebe a Red Orb e enfrenta Groudon na Cave of Origin.',
    },
    sapphire: {
      pokemonId: 382,
      label: 'Kyogre (Nv. 45) & Team Aqua',
      detail:
        'Você enfrenta Archie, Matt e Shelly no Mt. Chimney, Aqua Hideout (Lilycove) e Seafloor Cavern. Você recebe a Blue Orb e enfrenta Kyogre na Cave of Origin.',
    },
  },
  {
    id: 'rs-eon-roamer',
    category: 'Lendários & Equipe Vilã',
    ruby: {
      pokemonId: 381,
      label: 'Latios errante por Hoenn (Nv. 40)',
      detail:
        'Após vencer a Liga, Latios passa a vagar pelas rotas de grama e água. Latias só aparece via evento Eon Ticket na Southern Island.',
    },
    sapphire: {
      pokemonId: 380,
      label: 'Latias errante por Hoenn (Nv. 40)',
      detail:
        'Após vencer a Liga, Latias passa a vagar pelas rotas de grama e água. Latios só aparece via evento Eon Ticket na Southern Island.',
    },
  },
  {
    id: 'rs-seedot-lotad',
    category: 'Exclusivos Selvagens',
    ruby: {
      pokemonId: 273,
      label: 'Seedot → Nuzleaf → Shiftry',
      detail:
        'Aparece nas Rotas 102, 117 e 120 (Nuzleaf na Rota 114). Planta/Noturno; evolui para Shiftry com Leaf Stone.',
    },
    sapphire: {
      pokemonId: 270,
      label: 'Lotad → Lombre → Ludicolo',
      detail:
        'Aparece nas Rotas 102 e 114 (Lombre na Rota 114). Água/Planta; evolui para Ludicolo com Water Stone.',
    },
  },
  {
    id: 'rs-mawile-sableye',
    category: 'Exclusivos Selvagens',
    ruby: {
      pokemonId: 303,
      label: 'Mawile (Granite Cave / Victory Road)',
      detail:
        'Tipo Aço puro com Intimidate. Em Ruby substitui Sableye nas cavernas de Dewford, Sky Pillar e Victory Road.',
    },
    sapphire: {
      pokemonId: 302,
      label: 'Sableye (Granite Cave / Sky Pillar)',
      detail:
        'Tipo Noturno/Fantasma sem fraquezas na 3ª geração! Excelente contra Brawly, Norman e Tate & Liza.',
    },
  },
  {
    id: 'rs-zangoose-seviper',
    category: 'Exclusivos Selvagens',
    ruby: {
      pokemonId: 335,
      label: 'Zangoose (Rota 114)',
      detail:
        'Atacante Normal muito rápido com Swords Dance e Crush Claw. Capturável na grama alta da Rota 114 (entre Fallarbor e Meteor Falls).',
    },
    sapphire: {
      pokemonId: 336,
      label: 'Seviper (Rota 114)',
      detail:
        'Tipo Veneno misto que substitui Zangoose na Rota 114 com Crunch e Haze.',
    },
  },
  {
    id: 'rs-solrock-lunatone',
    category: 'Exclusivos Selvagens',
    ruby: {
      pokemonId: 338,
      label: 'Solrock (Meteor Falls)',
      detail:
        'Pedra/Psíquico com Levitate e foco em Ataque físico (Rock Slide / Earthquake).',
    },
    sapphire: {
      pokemonId: 337,
      label: 'Lunatone (Meteor Falls)',
      detail:
        'Pedra/Psíquico com Levitate e foco em Ataque Especial (Psychic / Ice Beam).',
    },
  },
  {
    id: 'rs-ra-exclusives-run',
    category: 'Conquistas & Diferenças para Emerald',
    ruby: {
      pokemonId: 275,
      label: 'Epic Sweep & 177 Pokédex (RA #790)',
      detail:
        'No RetroAchievements de Ruby há conquista para 177 Pokémon capturáveis, todas as TMs, Azurill mudando de gênero, Absol com Baton Pass e vencer a Liga com 6 exclusivos de Ruby.',
    },
    sapphire: {
      pokemonId: 272,
      label: 'Exclusive Excellence, Contests & Secret Base (RA #791)',
      detail:
        'No RetroAchievements de Sapphire há conquista para vencer a Liga com 6 exclusivos de Sapphire, todas as 5 categorias de Master Rank Contest, Ribbon Master (25 faixas) e móveis/bonecos da Secret Base.',
    },
  },
  {
    id: 'rs-vs-emerald-gym-league',
    category: 'Conquistas & Diferenças para Emerald',
    ruby: {
      pokemonId: 350,
      label: '8º Líder Wallace · Campeão Steven Stone',
      detail:
        'Diferente de Emerald: não existe Juan; Wallace é o 8º líder em Sootopolis (Milotic Nv. 43) e Steven é o Campeão da Liga (Metagross Nv. 58). Surskit, Meditite e Roselia são selvagens normalmente.',
    },
    sapphire: {
      pokemonId: 376,
      label: 'Sky Pillar Pós-Liga · Apenas Battle Tower · Regis Originais',
      detail:
        'Sem Battle Frontier nem Desert Underpass (você escolhe apenas 1 fóssil na Rota 111). Nos Regis: Relicanth em 1º e Wailord em último; Regice exige ficar 2 minutos imóvel; Registeel pede Fly no centro.',
    },
  },
];
