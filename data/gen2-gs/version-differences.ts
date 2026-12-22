export interface GsVersionPair {
  id: string;
  category:
    | 'Mascotes & Asas'
    | 'Exclusivos de Johto'
    | 'Exclusivos de Kanto'
    | 'Diferenças vs HeartGold / SoulSilver';
  gold: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
  silver: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
}

export const GS_VERSION_DIFFERENCES: GsVersionPair[] = [
  {
    id: 'gs-mascots',
    category: 'Mascotes & Asas',
    gold: {
      pokemonId: 250,
      label: 'Ho-Oh (Nv. 40 em Johto) · Lugia (Nv. 70 em Kanto)',
      detail: 'Receba a Rainbow Wing do Diretor da Radio Tower (Johto). Em Pewter City (Kanto), pegue a Silver Wing para capturar Lugia.',
    },
    silver: {
      pokemonId: 249,
      label: 'Lugia (Nv. 40 em Johto) · Ho-Oh (Nv. 70 em Kanto)',
      detail: 'Receba a Silver Wing do Diretor da Radio Tower (Johto). Em Pewter City (Kanto), pegue a Rainbow Wing para capturar Ho-Oh.',
    },
  },
  {
    id: 'gs-spinarak-ledyba',
    category: 'Exclusivos de Johto',
    gold: {
      pokemonId: 167,
      label: 'Spinarak / Ariados',
      detail: 'Rotas 2, 30, 31, 37 e National Park (noite) ou Headbutt.',
    },
    silver: {
      pokemonId: 165,
      label: 'Ledyba / Ledian',
      detail: 'Rotas 2, 30, 31, 37 e National Park (manhã) ou Headbutt.',
    },
  },
  {
    id: 'gs-teddiursa-phanpy',
    category: 'Exclusivos de Johto',
    gold: {
      pokemonId: 216,
      label: 'Teddiursa / Ursaring',
      detail: 'Dark Cave (manhã) e Rota 45; Ursaring em Mt. Silver e Victory Road.',
    },
    silver: {
      pokemonId: 231,
      label: 'Phanpy / Donphan',
      detail: 'Rota 46 (manhã) e Rota 45; Donphan em Mt. Silver e Victory Road.',
    },
  },
  {
    id: 'gs-gligar-delibird',
    category: 'Exclusivos de Johto',
    gold: {
      pokemonId: 207,
      label: 'Gligar',
      detail: 'Exclusivo da Rota 45 (excelente tipo Terra/Voador da Gen 2).',
    },
    silver: {
      pokemonId: 225,
      label: 'Delibird',
      detail: 'Exclusivo da Ice Path (caverna entre Mahogany e Blackthorn).',
    },
  },
  {
    id: 'gs-mantine-skarmory',
    category: 'Exclusivos de Johto',
    gold: {
      pokemonId: 226,
      label: 'Mantine',
      detail: 'Surf na Rota 41 (mar entre Olivine e Cianwood).',
    },
    silver: {
      pokemonId: 227,
      label: 'Skarmory',
      detail: 'Rota 45 (tanque Aço/Voador icônico de Johto).',
    },
  },
  {
    id: 'gs-mankey-meowth',
    category: 'Exclusivos de Kanto',
    gold: {
      pokemonId: 56,
      label: 'Mankey / Primeape',
      detail: 'Rota 9 (Kanto) e Rota 42 (Johto).',
    },
    silver: {
      pokemonId: 52,
      label: 'Meowth / Persian',
      detail: 'Rotas 5, 6, 7, 8 e 38/39 (Kanto e Johto).',
    },
  },
  {
    id: 'gs-growlithe-vulpix',
    category: 'Exclusivos de Kanto',
    gold: {
      pokemonId: 58,
      label: 'Growlithe / Arcanine',
      detail: 'Rotas 7, 8, 36 e 37. Requer Fire Stone (Bill’s Grandpa).',
    },
    silver: {
      pokemonId: 37,
      label: 'Vulpix / Ninetales',
      detail: 'Rotas 7, 8, 36 e 37. Requer Fire Stone (Bill’s Grandpa).',
    },
  },
  {
    id: 'gs-no-modern-features',
    category: 'Diferenças vs HeartGold / SoulSilver',
    gold: {
      label: 'Clássico GBC (251 Pokémon · Sem Running Shoes)',
      detail: 'Sem Habilidades, sem Pokéathlon, sem Battle Frontier e com divisão Físico/Especial por TIPO.',
    },
    silver: {
      label: 'Clássico GBC (Time Capsule com Red/Blue/Yellow)',
      detail: 'Permite trocar com a 1ª Geração via Time Capsule; Pedras Evolutivas raras (principalmente pelo Grandpa do Bill em Cerulean Cape).',
    },
  },
];
