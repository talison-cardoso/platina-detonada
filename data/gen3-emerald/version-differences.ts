export interface EmeraldVersionPair {
  id: string;
  category:
    | 'Lendários & História'
    | 'Ginásios & Liga'
    | 'Mecânicas & Quebra-Cabeças'
    | 'Pokémon Ausentes (Só via Troca R/S)';
  emerald: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
  rubysapphire: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
}

export const EMERALD_RS_DIFFERENCES: EmeraldVersionPair[] = [
  {
    id: 'em-rayquaza-both',
    category: 'Lendários & História',
    emerald: {
      pokemonId: 384,
      label: 'Groudon, Kyogre & Rayquaza no mesmo save',
      detail:
        'Ambas as equipes (Magma e Aqua) têm esconderijos ativos; Rayquaza (Nv. 70) é capturável antes da Liga no Sky Pillar, e Groudon/Kyogre (Nv. 70) aparecem no pós-game.',
    },
    rubysapphire: {
      pokemonId: 383,
      label: 'Apenas 1 mascote de capa + Rayquaza pós-Liga',
      detail:
        'Ruby foca só em Team Magma/Groudon (Nv. 45) e Sapphire só em Team Aqua/Kyogre (Nv. 45); Sky Pillar só abre depois da Elite Four.',
    },
  },
  {
    id: 'em-lati-choice',
    category: 'Lendários & História',
    emerald: {
      pokemonId: 380,
      label: 'Você escolhe Latias ou Latios na TV',
      detail:
        'Após vencer a Liga, escolha "RED" para encontrar Latias ou "BLUE" para encontrar Latios vagando por Hoenn (Nv. 40).',
    },
    rubysapphire: {
      pokemonId: 381,
      label: 'Fixo por versão (Latios em Ruby / Latias em Sapphire)',
      detail:
        'Sem opção de escolha na TV da mãe: Ruby libera apenas Latios e Sapphire apenas Latias sem Eon Ticket.',
    },
  },
  {
    id: 'em-both-fossils',
    category: 'Lendários & História',
    emerald: {
      pokemonId: 345,
      label: 'Os 2 Fósseis (Root & Claw) + Ditto',
      detail:
        'Pegue o primeiro fóssil na Mirage Tower e o segundo no pós-game dentro do Desert Underpass (Fallarbor), onde também há Ditto selvagem.',
    },
    rubysapphire: {
      pokemonId: 347,
      label: 'Apenas 1 Fóssil por save (e sem Ditto)',
      detail:
        'Na Rota 111 você escolhe definitivamente entre Root Fossil (Lileep) ou Claw Fossil (Anorith); o outro se afunda para sempre.',
    },
  },
  {
    id: 'em-juan-wallace-steven',
    category: 'Ginásios & Liga',
    emerald: {
      pokemonId: 350,
      label: '8º Líder Juan · Campeão Wallace · Superchefe Steven',
      detail:
        'Juan assume o Ginásio de Sootopolis, Wallace vira o Campeão da Liga de Hoenn (com Milotic Nv. 58) e Steven vira o chefe secreto em Meteor Falls (Nv. 75–78).',
    },
    rubysapphire: {
      pokemonId: 376,
      label: '8º Líder Wallace · Campeão Steven',
      detail:
        'Wallace lidera o Ginásio de Sootopolis com uma equipe mais fraca, enquanto Steven Stone é o Campeão da Liga (Nv. 55–58).',
    },
  },
  {
    id: 'em-gym-rematches',
    category: 'Ginásios & Liga',
    emerald: {
      pokemonId: 289,
      label: 'Revanches dos Líderes & Match Call',
      detail:
        'O PokéNav inclui o Match Call permitindo enfrentar novamente os 8 Líderes em batalhas em dupla com times mais fortes após a Liga.',
    },
    rubysapphire: {
      pokemonId: 277,
      label: 'Sem revanches dos Líderes de Ginásio',
      detail:
        'Em Ruby e Sapphire apenas treinadores comuns de rota permitem revanche via Trainer’s Eyes.',
    },
  },
  {
    id: 'em-frontier-safari',
    category: 'Mecânicas & Quebra-Cabeças',
    emerald: {
      pokemonId: 185,
      label: 'Battle Frontier (7 Símbolos) + Safari Zone Johto',
      detail:
        'A antiga Battle Tower é substituída por um parque com 7 arenas, Sudowoodo, Artisan Cave e duas áreas inéditas com Pokémon de Johto na Safari Zone.',
    },
    rubysapphire: {
      pokemonId: 202,
      label: 'Apenas Battle Tower simples',
      detail:
        'Não há Battle Frontier, Battle Tents nem as áreas pós-game de Johto na Safari Zone.',
    },
  },
  {
    id: 'em-regi-puzzles',
    category: 'Mecânicas & Quebra-Cabeças',
    emerald: {
      pokemonId: 379,
      label: 'Puzzles dos Regis alterados no Emerald',
      detail:
        'Sealed Chamber usa Wailord em 1º e Relicanth por último. Regirock pede 2 esquerda + 2 baixo + Rock Smash; Regice pede 1 volta colado na parede; Registeel pede Flash no centro.',
    },
    rubysapphire: {
      pokemonId: 377,
      label: 'Puzzles originais de Ruby & Sapphire',
      detail:
        'Relicanth vai em 1º e Wailord por último; Regirock usa 2 direita + 2 baixo + Strength; Regice exige esperar 2 minutos parado; Registeel usa Fly no centro.',
    },
  },
  {
    id: 'em-missing-surskit',
    category: 'Pokémon Ausentes (Só via Troca R/S)',
    emerald: {
      pokemonId: 283,
      label: 'Surskit / Masquerain ausentes na natureza',
      detail:
        'Apesar de presentes na Pokédex de Hoenn (#032–#033), foram removidos das rotas de Emerald e exigem troca com Ruby/Sapphire.',
    },
    rubysapphire: {
      pokemonId: 284,
      label: 'Surskit selvagem nas Rotas 102, 111, 114, 117 e 120',
      detail: 'Encontrado raramente (1%) na grama alta e na água em Ruby e Sapphire.',
    },
  },
  {
    id: 'em-missing-meditite-roselia',
    category: 'Pokémon Ausentes (Só via Troca R/S)',
    emerald: {
      pokemonId: 307,
      label: 'Meditite/Medicham e Roselia ausentes na natureza',
      detail:
        'Não aparecem selvagens em Emerald (só via troca de Ruby/Sapphire). O conjunto do RetroAchievements (#668) não exige os Pokémon que pedem troca externa.',
    },
    rubysapphire: {
      pokemonId: 315,
      label: 'Meditite (Mt. Pyre) e Roselia (Rota 117) comuns',
      detail: 'Ambos são capturas comuns durante a campanha em Ruby e Sapphire.',
    },
  },
  {
    id: 'em-missing-zangoose-lunatone',
    category: 'Pokémon Ausentes (Só via Troca R/S)',
    emerald: {
      pokemonId: 335,
      label: 'Zangoose e Lunatone ausentes (Seviper e Solrock presentes)',
      detail:
        'Emerald manteve Seviper (Rota 114) e Solrock (Meteor Falls), deixando Zangoose e Lunatone exclusivos de troca.',
    },
    rubysapphire: {
      pokemonId: 337,
      label: 'Zangoose exclusivo de Ruby · Lunatone exclusivo de Sapphire',
      detail: 'Cada versão original trazia uma metade das duplas rivais de Hoenn.',
    },
  },
];
