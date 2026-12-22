export interface CrystalVersionDiff {
  id: string;
  category:
    | 'História & Exclusividades'
    | 'Recursos de Crystal'
    | 'Ausentes em Crystal (exigem troca de Gold/Silver)';
  crystal: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
  gs: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
}

export const CRYSTAL_GS_DIFFERENCES: CrystalVersionDiff[] = [
  {
    id: 'cry-suicune-story',
    category: 'História & Exclusividades',
    crystal: {
      pokemonId: 245,
      label: 'Suicune estático (Nv. 40 na Tin Tower)',
      detail: 'Enredo expandido com Eusine, Clear Bell após a Radio Tower e captura fixa de Suicune.',
    },
    gs: {
      pokemonId: 245,
      label: 'Suicune errante por Johto',
      detail: 'Em Gold & Silver, Suicune foge pelas rotas exatamente como Raikou e Entei.',
    },
  },
  {
    id: 'cry-lugia-hooh',
    category: 'História & Exclusividades',
    crystal: {
      pokemonId: 250,
      label: 'Ho-Oh (Nv. 60) exige os 3 Cães · Lugia (Nv. 60)',
      detail: 'Rainbow Wing só é entregue após capturar Raikou, Entei e Suicune; Silver Wing vem em Pewter.',
    },
    gs: {
      pokemonId: 249,
      label: 'Asa principal na Radio Tower (Nv. 40)',
      detail: 'Gold captura Ho-Oh (Nv. 40) em Johto; Silver captura Lugia (Nv. 40) em Johto.',
    },
  },
  {
    id: 'cry-kris-animations',
    category: 'Recursos de Crystal',
    crystal: {
      label: 'Protagonista feminina (Kris) + sprites animados',
      detail: 'Primeiro jogo Pokémon com escolha de personagem feminina, animações de entrada e placas de rota.',
    },
    gs: {
      label: 'Apenas Ethan (Gold) + sprites estáticos',
      detail: 'Sem animação inicial dos Pokémon em batalha nem escolha de gênero.',
    },
  },
  {
    id: 'cry-odd-egg',
    category: 'Recursos de Crystal',
    crystal: {
      pokemonId: 172,
      label: 'Odd Egg (Rota 34) com 14% Shiny',
      detail: 'O velho da Creche dá um ovo aleatório de bebê Pokémon (Pichu, Cleffa, Igglybuff, Tyrogue, Smoochum, Elekid ou Magby) com Dizzy Punch.',
    },
    gs: {
      label: 'Sem Odd Egg',
      detail: 'Bebês Pokémon só podem ser obtidos cruzando adultos no Day Care.',
    },
  },
  {
    id: 'cry-battle-tower',
    category: 'Recursos de Crystal',
    crystal: {
      label: 'Battle Tower, Move Tutor e Buena’s Password',
      detail: 'Estreia da Battle Tower (Rota 40), tutor de Flamethrower/Ice Beam/Thunderbolt fora do Game Corner e Blue Card.',
    },
    gs: {
      label: 'Sem Battle Tower, Move Tutor ou Buena',
      detail: 'Pós-game focado apenas em Kanto, lendários e Red.',
    },
  },
  {
    id: 'cry-dratini-extremespeed',
    category: 'Recursos de Crystal',
    crystal: {
      pokemonId: 147,
      label: 'Dratini com ExtremeSpeed (Dragon Shrine)',
      detail: 'Acerte o quiz do Mestre após vencer Clair na primeira tentativa para ganhar um Dratini especial.',
    },
    gs: {
      label: 'Sem Dratini de presente',
      detail: 'Dratini precisa ser pescado no Dragon’s Den ou comprado no Game Corner.',
    },
  },
  {
    id: 'cry-absent-mareep',
    category: 'Ausentes em Crystal (exigem troca de Gold/Silver)',
    crystal: {
      pokemonId: 179,
      label: 'Mareep / Flaaffy / Ampharos ausentes',
      detail: 'Não existem na natureza em Crystal — troque de Gold/Silver ou use Raikou, Jolteon ou Electabuzz.',
    },
    gs: {
      pokemonId: 179,
      label: 'Mareep comum na Rota 32',
      detail: 'Disponível bem no início da campanha em Gold e Silver.',
    },
  },
  {
    id: 'cry-absent-girafarig-remoraid',
    category: 'Ausentes em Crystal (exigem troca de Gold/Silver)',
    crystal: {
      pokemonId: 203,
      label: 'Girafarig & Remoraid / Octillery ausentes',
      detail: 'Essas linhas também foram removidas da natureza em Crystal.',
    },
    gs: {
      pokemonId: 203,
      label: 'Presentes em Gold e Silver',
      detail: 'Girafarig na Rota 43 e Remoraid pescando na Rota 44.',
    },
  },
  {
    id: 'cry-absent-vulpix-mankey',
    category: 'Ausentes em Crystal (exigem troca de Gold/Silver)',
    crystal: {
      pokemonId: 37,
      label: 'Vulpix / Ninetales & Mankey / Primeape ausentes',
      detail: 'Por outro lado, Crystal reúne Growlithe, Meowth, Spinarak, Ledyba, Teddiursa, Phanpy, Gligar, Delibird, Skarmory e Mantine no mesmo jogo!',
    },
    gs: {
      pokemonId: 56,
      label: 'Divididos entre Gold e Silver',
      detail: 'Mankey/Growlithe são exclusivos de Gold; Vulpix/Meowth de Silver.',
    },
  },
];
