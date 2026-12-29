import {
  isBdspGame,
  isBlackWhite2Game,
  isBlackWhiteGame,
  isCrystalGame,
  isDiamondPearlGame,
  isEmeraldGame,
  isGoldSilverGame,
  isHgssGame,
  isLegendsArceusGame,
  isLegendsZaGame,
  isLetsGoGame,
  isOrasGame,
  isPlatinumGame,
  isRedBlueGame,
  isRubySapphireGame,
  isScarletVioletGame,
  isSunMoonGame,
  isSwordShieldGame,
  isUltraSunMoonGame,
  isXyGame,
  isYellowGame,
} from '@/data/games';
import { StarterOption } from './types';

export const FRLG_STARTER_OPTIONS: StarterOption[] = [
  {
    id: 'bulbasaur',
    pokemonId: 1,
    name: 'Bulbasaur',
    type: 'Planta / Veneno',
    hintLead: 'Mais fácil no início (vence Brock e Misty).',
    previewPrefix: 'Libera ',
    previewSuffix: ' no pós-game.',
    spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
    preview: {
      id: 244,
      name: 'Entei',
      subtitle: 'Tipo: Fogo · Lendário Errante',
      tip: 'Aparece nos gramados de Kanto após vencer a Liga e concluir as Ilhas Sevii. Reserve a Master Ball para o Turno 1!',
    },
  },
  {
    id: 'squirtle',
    pokemonId: 7,
    name: 'Squirtle',
    type: 'Água',
    hintLead: 'Equilibrado e aprende Ice Beam para a Liga.',
    previewPrefix: 'Libera ',
    previewSuffix: ' no pós-game.',
    spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
    preview: {
      id: 243,
      name: 'Raikou',
      subtitle: 'Tipo: Elétrico · Lendário Errante',
      tip: 'Aparece nos gramados de Kanto após vencer a Liga e concluir as Ilhas Sevii. Reserve a Master Ball para o Turno 1!',
    },
  },
  {
    id: 'charmander',
    pokemonId: 4,
    name: 'Charmander',
    type: 'Fogo',
    hintLead: 'Exige Mankey na Rota 22 contra Brock.',
    previewPrefix: 'Libera ',
    previewSuffix: ' no pós-game.',
    spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
    preview: {
      id: 245,
      name: 'Suicune',
      subtitle: 'Tipo: Água · Lendário Errante',
      tip: 'Aparece nos gramados de Kanto após vencer a Liga e concluir as Ilhas Sevii. Não usa Roar, mas foge rápido!',
    },
  },
];

export const HGSS_STARTER_OPTIONS: StarterOption[] = [
  {
    id: 'cyndaquil',
    pokemonId: 155,
    name: 'Cyndaquil',
    type: 'Fogo',
    hintLead: 'Mais recomendado para iniciantes em Johto.',
    previewPrefix: 'O Rival escolhe ',
    previewSuffix: ' na jornada.',
    spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
    preview: {
      id: 158,
      name: 'Totodile',
      subtitle: 'Tipo: Água · Inicial do Rival',
      tip: 'Cyndaquil vence Bugsy, Jasmine e Pryce com facilidade. Capture um Mareep na Rota 32 para conter o Feraligatr do Rival.',
    },
  },
  {
    id: 'totodile',
    pokemonId: 158,
    name: 'Totodile',
    type: 'Água',
    hintLead: 'Muito forte e aprende Bite/Ice Fang cedo.',
    previewPrefix: 'O Rival escolhe ',
    previewSuffix: ' na jornada.',
    spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
    preview: {
      id: 152,
      name: 'Chikorita',
      subtitle: 'Tipo: Planta · Inicial do Rival',
      tip: 'Feraligatr aprende golpes Noturnos e de Gelo para resolver Morty, Clair e os dragões do Lance sem depender de TMs raros.',
    },
  },
  {
    id: 'chikorita',
    pokemonId: 152,
    name: 'Chikorita',
    type: 'Planta',
    hintLead: 'Início desafiador; pede Geodude/Onix cedo.',
    previewPrefix: 'O Rival escolhe ',
    previewSuffix: ' na jornada.',
    spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
    preview: {
      id: 155,
      name: 'Cyndaquil',
      subtitle: 'Tipo: Fogo · Inicial do Rival',
      tip: 'Chikorita brilha como suporte com Reflect/Light Screen. Troque Bellsprout por Onix em Violet para vencer Falkner e Bugsy.',
    },
  },
];

export const EMERALD_STARTER_OPTIONS: StarterOption[] = [
  {
    id: 'mudkip',
    pokemonId: 258,
    name: 'Mudkip',
    type: 'Água',
    hintLead: 'Melhor escolha geral de Hoenn (vence Roxanne, Wattson e Flannery).',
    previewPrefix: 'O Rival usa ',
    previewSuffix: ' (Treecko → Grovyle).',
    spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
    preview: {
      id: 252,
      name: 'Treecko',
      subtitle: 'Tipo: Planta · Inicial do Rival',
      tip: 'Swampert (Água/Terra) tem apenas fraqueza a Planta e aprende Mud Shot + Surf + Ice Beam para dominar praticamente toda Hoenn.',
    },
  },
  {
    id: 'torchic',
    pokemonId: 255,
    name: 'Torchic',
    type: 'Fogo',
    hintLead: 'Forte com Double Kick cedo e Blaziken na Liga.',
    previewPrefix: 'O Rival usa ',
    previewSuffix: ' (Mudkip → Marshtomp).',
    spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
    preview: {
      id: 258,
      name: 'Mudkip',
      subtitle: 'Tipo: Água · Inicial do Rival',
      tip: 'Torchic ganha tipo Lutador ao evoluir para Combusken (Nv. 16), vencendo Roxanne, Norman, Sidney e Glacia. Leve Lotad ou Shroomish contra o Rival.',
    },
  },
  {
    id: 'treecko',
    pokemonId: 252,
    name: 'Treecko',
    type: 'Planta',
    hintLead: 'Rápido e decisivo contra Juan, Campeão Wallace e Roxanne.',
    previewPrefix: 'O Rival usa ',
    previewSuffix: ' (Torchic → Combusken).',
    spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
    preview: {
      id: 255,
      name: 'Torchic',
      subtitle: 'Tipo: Fogo · Inicial do Rival',
      tip: 'Sceptile destrói Wallace e Juan com Leaf Blade, além de ter boa cobertura com Brick Break e Crunch.',
    },
  },
];

export const BW_STARTER_OPTIONS: StarterOption[] = [
  {
    id: 'oshawott',
    pokemonId: 501,
    name: 'Oshawott',
    type: 'Água',
    hintLead: 'Mais versátil para a campanha (aprende Surf, Waterfall e golpes de Gelo).',
    previewPrefix: 'No Dreamyard você ganha ',
    previewSuffix: ' (Pansear para vencer Cilan).',
    spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
    preview: {
      id: 513,
      name: 'Pansear',
      subtitle: 'Tipo: Fogo · Presente do Dreamyard',
      tip: 'Samurott segura muito bem Clay e os Dragões com Ice Beam. Cheren escolhe Snivy e Bianca escolhe Tepig.',
    },
  },
  {
    id: 'tepig',
    pokemonId: 498,
    name: 'Tepig',
    type: 'Fogo',
    hintLead: 'Vira Fogo/Lutador no Nv. 17 — destrói Lenora, Burgh e Brycen.',
    previewPrefix: 'No Dreamyard você ganha ',
    previewSuffix: ' (Pansage para vencer Cress).',
    spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
    preview: {
      id: 511,
      name: 'Pansage',
      subtitle: 'Tipo: Planta · Presente do Dreamyard',
      tip: 'Emboar tem excelente cobertura ofensiva em Unova. Cheren escolhe Oshawott e Bianca escolhe Snivy.',
    },
  },
  {
    id: 'snivy',
    pokemonId: 495,
    name: 'Snivy',
    type: 'Planta',
    hintLead: 'Muito rápido e resistente — brilha contra Clay (Palpitoad/Krokorok).',
    previewPrefix: 'No Dreamyard você ganha ',
    previewSuffix: ' (Panpour para vencer Chili).',
    spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
    preview: {
      id: 515,
      name: 'Panpour',
      subtitle: 'Tipo: Água · Presente do Dreamyard',
      tip: 'Serperior se beneficia muito de Leech Seed e Coil. Cheren escolhe Tepig e Bianca escolhe Oshawott.',
    },
  },
];

export const XY_STARTER_OPTIONS: StarterOption[] = [
  {
    id: 'froakie',
    pokemonId: 656,
    name: 'Froakie',
    type: 'Água',
    hintLead: 'Mais rápido e versátil; vira Água/Noturno (Greninja) no Nv. 36.',
    previewPrefix: 'Libera ',
    previewSuffix: ' como ave errante no pós-game.',
    spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
    preview: {
      id: 146,
      name: 'Moltres',
      subtitle: 'Tipo: Fogo / Voador · Lendário Errante',
      tip: 'Aparece após o Hall of Fame nos gramados de Kalos e depois no Sea Spirit’s Den (Azure Bay).',
    },
  },
  {
    id: 'fennekin',
    pokemonId: 653,
    name: 'Fennekin',
    type: 'Fogo',
    hintLead: 'Ótimo contra Viola e Wulfric; vira Fogo/Psíquico (Delphox).',
    previewPrefix: 'Libera ',
    previewSuffix: ' como ave errante no pós-game.',
    spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
    preview: {
      id: 145,
      name: 'Zapdos',
      subtitle: 'Tipo: Elétrico / Voador · Lendário Errante',
      tip: 'Aparece após o Hall of Fame nos gramados de Kalos e depois no Sea Spirit’s Den (Azure Bay).',
    },
  },
  {
    id: 'chespin',
    pokemonId: 650,
    name: 'Chespin',
    type: 'Planta',
    hintLead: 'Resistente e físico; vira Planta/Lutador (Chesnaught) e vence Grant.',
    previewPrefix: 'Libera ',
    previewSuffix: ' como ave errante no pós-game.',
    spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
    preview: {
      id: 144,
      name: 'Articuno',
      subtitle: 'Tipo: Gelo / Voador · Lendário Errante',
      tip: 'Aparece após o Hall of Fame nos gramados de Kalos e depois no Sea Spirit’s Den (Azure Bay).',
    },
  },
];

export function getOrasStarterOptions(gameId: string): StarterOption[] {
  const isAs = gameId === 'alphasapphire';
  const mascot = isAs
    ? { id: 382, name: 'Primal Kyogre', subtitle: 'Tipo: Água · Forma Primal com Blue Orb' }
    : { id: 383, name: 'Primal Groudon', subtitle: 'Tipo: Terra / Fogo · Forma Primal com Red Orb' };
  const tip = isAs
    ? 'Em Alpha Sapphire você enfrenta Team Aqua, captura Latias na história e acompanha seu progresso em Objetivos & Marcos.'
    : 'Em Omega Ruby você enfrenta Team Magma, captura Latios na história e acompanha seu progresso em Objetivos & Marcos.';
  return [
    {
      id: 'mudkip',
      pokemonId: 258,
      name: 'Mudkip',
      type: 'Água',
      hintLead: 'Excelente contra Roxanne, Wattson e Flannery; ganha Mega Swampert (Água/Terra)!',
      previewPrefix: 'Mascote da versão: ',
      previewSuffix: ' na Cave of Origin.',
      spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
      preview: { id: mascot.id, name: mascot.name, subtitle: mascot.subtitle, tip },
    },
    {
      id: 'torchic',
      pokemonId: 255,
      name: 'Torchic',
      type: 'Fogo',
      hintLead: 'Muito rápido e forte; Mega Blaziken (Fogo/Lutador) varre Norman, Sidney e Glacia.',
      previewPrefix: 'Mascote da versão: ',
      previewSuffix: ' na Cave of Origin.',
      spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
      preview: { id: mascot.id, name: mascot.name, subtitle: mascot.subtitle, tip },
    },
    {
      id: 'treecko',
      pokemonId: 252,
      name: 'Treecko',
      type: 'Planta',
      hintLead: 'Brilha contra Roxanne e Wallace; Mega Sceptile ganha o tipo Planta/Dragão!',
      previewPrefix: 'Mascote da versão: ',
      previewSuffix: ' na Cave of Origin.',
      spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
      preview: { id: mascot.id, name: mascot.name, subtitle: mascot.subtitle, tip },
    },
  ];
}

export function getAlolaStarterOptions(gameId: string): StarterOption[] {
  const isMoon = gameId === 'moon' || gameId === 'ultramoon';
  const isUltra = gameId === 'ultrasun' || gameId === 'ultramoon';
  const mascot = isUltra
    ? isMoon
      ? { id: 800, name: 'Dawn Wings Necrozma', subtitle: 'Tipo: Psíquico / Fantasma · Ultra Moon' }
      : { id: 800, name: 'Dusk Mane Necrozma', subtitle: 'Tipo: Psíquico / Aço · Ultra Sun' }
    : isMoon
    ? { id: 792, name: 'Lunala', subtitle: 'Tipo: Psíquico / Fantasma · Horário invertido' }
    : { id: 791, name: 'Solgaleo', subtitle: 'Tipo: Psíquico / Aço · Alola' };
  const tip = isMoon
    ? 'Lembre-se: nesta versão o relógio do jogo é invertido em 12 horas em relação ao console!'
    : 'Horário normal alinhado ao relógio do console.';
  return [
    {
      id: 'rowlet',
      pokemonId: 722,
      name: 'Rowlet',
      type: 'Planta',
      hintLead: 'Ótimo contra Lana e Olivia; evolui para Decidueye (Planta/Fantasma).',
      previewPrefix: 'Mascote da versão: ',
      previewSuffix: ' em Alola.',
      spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
      preview: { id: mascot.id, name: mascot.name, subtitle: mascot.subtitle, tip },
    },
    {
      id: 'litten',
      pokemonId: 725,
      name: 'Litten',
      type: 'Fogo',
      hintLead: 'Atropela Mallow e vira Incineroar (Fogo/Noturno), excelente suporte.',
      previewPrefix: 'Mascote da versão: ',
      previewSuffix: ' em Alola.',
      spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
      preview: { id: mascot.id, name: mascot.name, subtitle: mascot.subtitle, tip },
    },
    {
      id: 'popplio',
      pokemonId: 728,
      name: 'Popplio',
      type: 'Água',
      hintLead: 'Primarina (Água/Fada) domina Hala, Kiawe e os Dragões de Poni!',
      previewPrefix: 'Mascote da versão: ',
      previewSuffix: ' em Alola.',
      spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
      preview: { id: mascot.id, name: mascot.name, subtitle: mascot.subtitle, tip },
    },
  ];
}

export const PLATINUM_STARTER_OPTIONS: StarterOption[] = [
  {
    id: 'chimchar',
    pokemonId: 390,
    name: 'Chimchar',
    type: 'Fogo',
    hintLead: 'Melhor inicial de Sinnoh (vence Roark, Gardenia, Byron e Candice).',
    previewPrefix: 'Barry escolhe ',
    previewSuffix: ' (Piplup → Empoleon).',
    spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
    preview: {
      id: 393,
      name: 'Piplup',
      subtitle: 'Tipo: Água · Inicial do Rival',
      tip: 'Infernape (Fogo/Lutador) é rápido e versátil durante toda Sinnoh. Tenha um Elétrico (Luxray/Rotom) ou Planta contra o Empoleon de Barry.',
    },
  },
  {
    id: 'piplup',
    pokemonId: 393,
    name: 'Piplup',
    type: 'Água',
    hintLead: 'Equilibrado e vira Água/Aço com 11 resistências.',
    previewPrefix: 'Barry escolhe ',
    previewSuffix: ' (Turtwig → Torterra).',
    spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
    preview: {
      id: 387,
      name: 'Turtwig',
      subtitle: 'Tipo: Planta · Inicial do Rival',
      tip: 'Empoleon aprende Ice Beam, Flash Cannon e Surf — ótimo para a Liga. Capture Starly cedo para conter o Torterra de Barry.',
    },
  },
  {
    id: 'turtwig',
    pokemonId: 387,
    name: 'Turtwig',
    type: 'Planta',
    hintLead: 'Tanque físico que aprende Earthquake ao evoluir (Nv. 32).',
    previewPrefix: 'Barry escolhe ',
    previewSuffix: ' (Chimchar → Infernape).',
    spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
    preview: {
      id: 390,
      name: 'Chimchar',
      subtitle: 'Tipo: Fogo · Inicial do Rival',
      tip: 'Torterra (Planta/Terra) esmaga Roark, Crasher Wake e Volkner! Combine com Floatzel ou Gyarados contra Candice e o Infernape de Barry.',
    },
  },
];

export function getRsStarterOptions(gameId: string): StarterOption[] {
  const isSapphire = gameId === 'sapphire';
  return [
    {
      id: 'mudkip',
      pokemonId: 258,
      name: 'Mudkip',
      type: 'Água',
      hintLead: isSapphire
        ? 'Melhor escolha geral de Hoenn (vence Roxanne, Wattson e Flannery).'
        : 'Melhor escolha geral em Ruby (vence Roxanne, Wattson, Flannery e Team Magma!).',
      previewPrefix: 'O Rival usa ',
      previewSuffix: ' (Treecko → Grovyle).',
      spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
      preview: {
        id: 252,
        name: 'Treecko',
        subtitle: 'Tipo: Planta · Inicial do Rival',
        tip: isSapphire
          ? 'Swampert (Água/Terra) tem apenas fraqueza a Planta e atropela os primeiros ginásios e grande parte da Liga.'
          : 'Swampert (Água/Terra) atropela Maxie/Team Magma, Roxanne, Wattson, Flannery e ajuda contra o Metagross de Steven!',
      },
    },
    {
      id: 'torchic',
      pokemonId: 255,
      name: 'Torchic',
      type: 'Fogo',
      hintLead: 'Forte com Double Kick cedo e Blaziken decisivo contra Steven.',
      previewPrefix: 'O Rival usa ',
      previewSuffix: ' (Mudkip → Marshtomp).',
      spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
      preview: {
        id: 258,
        name: 'Mudkip',
        subtitle: 'Tipo: Água · Inicial do Rival',
        tip: 'Blaziken (Fogo/Lutador) brilha contra Norman, Sidney, Glacia e o time de Aço do Campeão Steven Stone.',
      },
    },
    {
      id: 'treecko',
      pokemonId: 252,
      name: 'Treecko',
      type: 'Planta',
      hintLead: 'Rápido e decisivo contra Roxanne, Tate & Liza e o 8º Líder Wallace.',
      previewPrefix: 'O Rival usa ',
      previewSuffix: ' (Torchic → Combusken).',
      spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
      preview: {
        id: 255,
        name: 'Torchic',
        subtitle: 'Tipo: Fogo · Inicial do Rival',
        tip: isSapphire
          ? 'Sceptile aprende Leaf Blade (Nv. 29) e derruba Wallace, Kyogre e os Pokémon de Pedra/Água do Campeão Steven.'
          : 'Sceptile aprende Leaf Blade (Nv. 29) e derruba Wallace (8º Líder) além de ajudar contra Groudon e Claydol de Steven.',
      },
    },
  ];
}

export const RBY_STARTER_OPTIONS: StarterOption[] = [
  {
    id: 'bulbasaur',
    pokemonId: 1,
    name: 'Bulbasaur',
    type: 'Planta / Veneno',
    hintLead: 'Melhor escolha inicial da Gen 1 (vence Brock e Misty fácil).',
    previewPrefix: 'O Rival escolhe ',
    previewSuffix: ' e você acha Pikachu selvagem em Viridian Forest.',
    spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
    preview: {
      id: 4,
      name: 'Charmander',
      subtitle: 'Tipo: Fogo · Inicial do Rival',
      tip: 'Em Red e Blue não há Ilhas Sevii. Bulbasaur resolve Brock e Misty e aprende Sleep Powder para capturar as Aves Lendárias e Mewtwo!',
    },
  },
  {
    id: 'squirtle',
    pokemonId: 7,
    name: 'Squirtle',
    type: 'Água',
    hintLead: 'Sólido do início ao fim; Ice Beam resolve Dragões da Liga.',
    previewPrefix: 'O Rival escolhe ',
    previewSuffix: ' na jornada.',
    spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
    preview: {
      id: 1,
      name: 'Bulbasaur',
      subtitle: 'Tipo: Planta / Veneno · Inicial do Rival',
      tip: 'Squirtle derrota Brock rapidamente e aprende Surf + Ice Beam. Combine com Abra/Kadabra (Rotas 24–25) ou Jolteon para dominar Kanto.',
    },
  },
  {
    id: 'charmander',
    pokemonId: 4,
    name: 'Charmander',
    type: 'Fogo',
    hintLead: 'Mais difícil em Brock (não há Metal Claw na Gen 1!).',
    previewPrefix: 'O Rival escolhe ',
    previewSuffix: ' na jornada.',
    spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
    preview: {
      id: 7,
      name: 'Squirtle',
      subtitle: 'Tipo: Água · Inicial do Rival',
      tip: 'Em Red/Blue não existe Metal Claw nem Mankey na Rota 22: use Ember contra o Special baixo de Brock ou evolua Caterpie → Butterfree (Confusion Nv. 12).',
    },
  },
];

export const YELLOW_STARTER_OPTIONS: StarterOption[] = [
  {
    id: 'pikachu',
    pokemonId: 25,
    name: 'Pikachu',
    type: 'Elétrico',
    hintLead: 'Inicial obrigatório em Pokémon Yellow (recusa Thunderstone!).',
    previewPrefix: 'Você recebe ',
    previewSuffix: ', Charmander e Squirtle ao longo da jornada!',
    spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
    preview: {
      id: 1,
      name: 'Bulbasaur, Charmander & Squirtle',
      subtitle: 'Presentes canônicos de Pokémon Yellow',
      tip: 'Bulbasaur em Cerulean (com amizade do Pikachu), Charmander na Rota 24 e Squirtle com Officer Jenny em Vermilion após vencer Lt. Surge! O Eevee do Rival evolui conforme suas 2 primeiras lutas.',
    },
  },
];

export function getLetsGoStarterOptions(gameId: string): StarterOption[] {
  const isEevee = gameId === 'letsgoeevee';
  if (isEevee) {
    return [
      {
        id: 'eevee',
        pokemonId: 133,
        name: 'Eevee (Parceiro)',
        type: 'Normal',
        hintLead:
          'Parceiro fixo em Let’s Go, Eevee! com status elevados e 9 golpes exclusivos de vários tipos.',
        previewPrefix: 'Exclusivos principais: ',
        previewSuffix: ' + Ekans, Koffing e Pinsir.',
        spriteFrameClass: 'border-orange-200/80 bg-orange-50/75',
        preview: {
          id: 37,
          name: 'Bellsprout, Vulpix & Meowth',
          subtitle: 'Exclusivos de Let’s Go, Eevee! · 153 na Dex',
          tip: 'Seu Eevee não evolui, aprende golpes exclusivos (Bouncy Bubble, Buzzy Buzz, Sizzly Slide, Glitzy Glow, Baddy Bad, Sappy Seed, Freezy Frost, Sparkly Swirl e Veevee Volley) e você pode capturar Bulbasaur, Charmander e Squirtle/presentes em Kanto!',
        },
      },
    ];
  }
  return [
    {
      id: 'pikachu',
      pokemonId: 25,
      name: 'Pikachu (Parceiro)',
      type: 'Elétrico',
      hintLead:
        'Parceiro fixo em Let’s Go, Pikachu! com status elevados e golpes exclusivos como Zippy Zap e Splishy Splash.',
      previewPrefix: 'Exclusivos principais: ',
      previewSuffix: ' + Mankey, Grimer e Scyther.',
      spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
      preview: {
        id: 58,
        name: 'Oddish, Sandshrew & Growlithe',
        subtitle: 'Exclusivos de Let’s Go, Pikachu! · 153 na Dex',
        tip: 'Seu Pikachu não evolui, aprende golpes exclusivos (Zippy Zap, Splishy Splash, Floaty Fall e Pika Papow) e você ganha Arcanine montável em Vermilion além de Bulbasaur, Charmander e Squirtle em Kanto!',
      },
    },
  ];
}

export function getGalarStarterOptions(gameId: string): StarterOption[] {
  const isShield = gameId === 'shield';
  return [
    {
      id: 'scorbunny',
      pokemonId: 813,
      name: 'Scorbunny',
      type: 'Fogo',
      hintLead: 'Excelente começo em Galar: vence Milo (1º) e Melony (6º em Shield) com folga.',
      previewPrefix: 'Hop escolhe ',
      previewSuffix: ' (Grookey) e Leon fica com Sobble.',
      spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
      preview: {
        id: 810,
        name: 'Grookey',
        subtitle: 'Tipo: Planta · Time de Hop',
        tip: isShield
          ? 'Cinderace com Pyro Ball domina Milo e Melony (Gelo) em Shield!'
          : 'Cinderace aprende Pyro Ball e High Jump Kick, excelente na Copa dos Campeões!',
      },
    },
    {
      id: 'sobble',
      pokemonId: 816,
      name: 'Sobble',
      type: 'Água',
      hintLead: 'Especialista veloz que resolve Kabu (Fogo) e Gordie (Pedra em Sword).',
      previewPrefix: 'Hop escolhe ',
      previewSuffix: ' (Scorbunny) e Leon fica com Grookey.',
      spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
      preview: {
        id: 813,
        name: 'Scorbunny',
        subtitle: 'Tipo: Fogo · Time de Hop',
        tip: isShield
          ? 'Inteleon derruba Kabu e pode usar Shadow Ball/Ice Beam na reta final em Shield.'
          : 'Inteleon derruba Kabu e Gordie (6º Ginásio exclusivo de Sword) rapidamente!',
      },
    },
    {
      id: 'grookey',
      pokemonId: 810,
      name: 'Grookey',
      type: 'Planta',
      hintLead: 'Físico poderoso que varre Nessa (Água) em Hulbury e Gordie em Sword.',
      previewPrefix: 'Hop escolhe ',
      previewSuffix: ' (Sobble) e Leon fica com Scorbunny.',
      spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
      preview: {
        id: 816,
        name: 'Sobble',
        subtitle: 'Tipo: Água · Time de Hop',
        tip: 'Rillaboom aprende Drum Beating e é peça fortíssima contra Nessa, Raihan e nas Dynamax Adventures!',
      },
    },
  ];
}

export function getBdspStarterOptions(gameId: string): StarterOption[] {
  const isSp = gameId === 'shiningpearl';
  return [
    {
      id: 'chimchar',
      pokemonId: 390,
      name: 'Chimchar',
      type: 'Fogo',
      hintLead: 'Melhor escolha em Sinnoh pela escassez de tipos Fogo na Sinnoh Dex (151).',
      previewPrefix: 'Barry escolhe ',
      previewSuffix: ' (Piplup → Empoleon).',
      spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
      preview: {
        id: 393,
        name: 'Piplup',
        subtitle: 'Tipo: Água · Inicial de Barry',
        tip: isSp
          ? 'Infernape (Fogo/Lutador) derrota Roark, Gardenia, Maylene (em parte), Byron e Candice. Em Shining Pearl há Shieldon, Misdreavus, Glameow e Palkia!'
          : 'Infernape (Fogo/Lutador) derrota Roark, Gardenia, Byron e Candice. Em Brilliant Diamond há Cranidos, Murkrow, Stunky e Dialga!',
      },
    },
    {
      id: 'turtwig',
      pokemonId: 387,
      name: 'Turtwig',
      type: 'Planta',
      hintLead: 'Muito resistente; Torterra ganha tipo Terra e Earthquake no Nv. 32.',
      previewPrefix: 'Barry escolhe ',
      previewSuffix: ' (Chimchar → Infernape).',
      spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
      preview: {
        id: 390,
        name: 'Chimchar',
        subtitle: 'Tipo: Fogo · Inicial de Barry',
        tip: 'Torterra resolve Roark, Crasher Wake e Volkner, além de ajudar no Grand Underground!',
      },
    },
    {
      id: 'piplup',
      pokemonId: 393,
      name: 'Piplup',
      type: 'Água',
      hintLead: 'Evolui para Empoleon (Água/Aço) com ótimas resistências na Elite Four.',
      previewPrefix: 'Barry escolhe ',
      previewSuffix: ' (Turtwig → Torterra).',
      spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
      preview: {
        id: 387,
        name: 'Turtwig',
        subtitle: 'Tipo: Planta · Inicial de Barry',
        tip: 'Empoleon aprende Ice Beam e Flash Cannon, ótimo contra Bertha e o Garchomp de Cynthia!',
      },
    },
  ];
}

export const PLA_STARTER_OPTIONS: StarterOption[] = [
  {
    id: 'rowlet',
    pokemonId: 722,
    name: 'Rowlet',
    type: 'Planta / Voador',
    hintLead: 'Vira Decidueye de Hisui (Planta/Lutador) com Triple Arrows para Noble e Alpha Pokémon.',
    previewPrefix: 'Outros 2 iniciais ',
    previewSuffix: ' podem ser pegos com Laventon no pós-jogo!',
    spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
    preview: {
      id: 493,
      name: 'Iniciais completos em Hisui',
      subtitle: 'Rowlet · Cyndaquil · Oshawott (242 na Pokédex)',
      tip: 'No pós-jogo o Prof. Laventon entrega os 2 iniciais restantes e todos também aparecem em Space-Time Distortions — nenhum registro é perdível!',
    },
  },
  {
    id: 'cyndaquil',
    pokemonId: 155,
    name: 'Cyndaquil',
    type: 'Fogo',
    hintLead: 'Vira Typhlosion de Hisui (Fogo/Fantasma) com Infernal Parade e ótimo Special Attack.',
    previewPrefix: 'Outros 2 iniciais ',
    previewSuffix: ' podem ser pegos com Laventon no pós-jogo!',
    spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
    preview: {
      id: 493,
      name: 'Iniciais completos em Hisui',
      subtitle: 'Rowlet · Cyndaquil · Oshawott (242 na Pokédex)',
      tip: 'Typhlosion de Hisui é ótimo contra Kleavor, Lilligant e Avalugg. No pós-jogo você ganha Rowlet e Oshawott gratuitamente com Laventon.',
    },
  },
  {
    id: 'oshawott',
    pokemonId: 501,
    name: 'Oshawott',
    type: 'Água',
    hintLead: 'Vira Samurott de Hisui (Água/Noturno) com Ceaseless Edge para lutas difíceis.',
    previewPrefix: 'Outros 2 iniciais ',
    previewSuffix: ' podem ser pegos com Laventon no pós-jogo!',
    spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
    preview: {
      id: 493,
      name: 'Iniciais completos em Hisui',
      subtitle: 'Rowlet · Cyndaquil · Oshawott (242 na Pokédex)',
      tip: 'Samurott de Hisui ajuda muito contra Arcanine de Hisui e batalhas do pós-jogo em Temple of Sinnoh!',
    },
  },
];

export function getSvStarterOptions(gameId: string): StarterOption[] {
  const isViolet = gameId === 'violet';
  return [
    {
      id: 'fuecoco',
      pokemonId: 909,
      name: 'Fuecoco',
      type: 'Fogo',
      hintLead: 'Melhor inicial de Paldea: domina Katy, Brassius, Grusha e brilha com Torch Song.',
      previewPrefix: 'Nemona escolhe ',
      previewSuffix: ' (Sprigatito) e Clavell fica com Quaxly.',
      spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
      preview: {
        id: 906,
        name: 'Sprigatito',
        subtitle: 'Tipo: Planta · Time de Nemona',
        tip: isViolet
          ? 'Skeledirge (Fogo/Fantasma) facilita quase todos os ginásios e raids. Em Violet você monta em Miraidon e captura Ceruledge, Eiscue e os Paradox do Futuro!'
          : 'Skeledirge (Fogo/Fantasma) facilita quase todos os ginásios e raids. Em Scarlet você monta em Koraidon e captura Armarouge, Stonjourner e os Paradox do Passado!',
      },
    },
    {
      id: 'sprigatito',
      pokemonId: 906,
      name: 'Sprigatito',
      type: 'Planta',
      hintLead: 'Muito veloz; Meowscarada (Planta/Noturno) tem Flower Trick com crítico garantido.',
      previewPrefix: 'Nemona escolhe ',
      previewSuffix: ' (Quaxly) e Clavell fica com Fuecoco.',
      spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
      preview: {
        id: 912,
        name: 'Quaxly',
        subtitle: 'Tipo: Água · Time de Nemona',
        tip: 'Meowscarada derruba Klawf, Kofu, Great Tusk/Iron Treads e Tulip com grande velocidade!',
      },
    },
    {
      id: 'quaxly',
      pokemonId: 912,
      name: 'Quaxly',
      type: 'Água',
      hintLead: 'Quaquaval (Água/Lutador) acumula velocidade com Aqua Step e vence bases da Team Star.',
      previewPrefix: 'Nemona escolhe ',
      previewSuffix: ' (Fuecoco) e Clavell fica com Sprigatito.',
      spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
      preview: {
        id: 909,
        name: 'Fuecoco',
        subtitle: 'Tipo: Fogo · Time de Nemona',
        tip: 'Quaquaval cobre Giacomo (Noturno), Mela (Fogo), Titã Klawf e a maioria das lutas da Liga!',
      },
    },
  ];
}

export const ZA_STARTER_OPTIONS: StarterOption[] = [
  {
    id: 'totodile',
    pokemonId: 158,
    name: 'Totodile',
    type: 'Água',
    hintLead: 'Forte e direto: Feraligatr tem acesso a Mega Evolução e ótimo dano físico em Lumiose.',
    previewPrefix: 'Urbain/Taunie escolhem ',
    previewSuffix: ' (Chikorita e Tepig) no confronto da Prism Tower.',
    spriteFrameClass: 'border-sky-200/80 bg-sky-50/75',
    preview: {
      id: 718,
      name: 'Team MZ & Z-A Royale',
      subtitle: 'Chikorita · Tepig · Totodile (232 na Dex)',
      tip: 'Totodile garante ótimo desempenho contra Camerupt Rogue Mega, inimigos de Fogo/Terra e no clímax do Z-A Royale!',
    },
  },
  {
    id: 'tepig',
    pokemonId: 498,
    name: 'Tepig',
    type: 'Fogo',
    hintLead: 'Emboar (Fogo/Lutador) facilita várias Rogue Megas iniciais como Beedrill, Victreebel e Froslass.',
    previewPrefix: 'Urbain/Taunie escolhem ',
    previewSuffix: ' (Chikorita e Totodile) no confronto da Prism Tower.',
    spriteFrameClass: 'border-amber-200/80 bg-amber-50/75',
    preview: {
      id: 718,
      name: 'Team MZ & Z-A Royale',
      subtitle: 'Chikorita · Tepig · Totodile (232 na Dex)',
      tip: 'Tepig traz cobertura dupla de Fogo e Lutador muito útil contra Tyranitar, Mawile e oponentes do Z-A Royale.',
    },
  },
  {
    id: 'chikorita',
    pokemonId: 152,
    name: 'Chikorita',
    type: 'Planta',
    hintLead: 'Meganium ganha fôlego extra contra Rogue Slowbro, Starmie e Barbaracle nas Wild Zones.',
    previewPrefix: 'Urbain/Taunie escolhem ',
    previewSuffix: ' (Tepig e Totodile) no confronto da Prism Tower.',
    spriteFrameClass: 'border-emerald-200/80 bg-emerald-50/75',
    preview: {
      id: 718,
      name: 'Team MZ & Z-A Royale',
      subtitle: 'Chikorita · Tepig · Totodile (232 na Dex)',
      tip: 'Combine Chikorita com Fletchling ou Mareep cedo nas Wild Zones 1–2 para equilibrar toda a campanha!',
    },
  },
];

export function getStarterOptionsForGame(gameId: string): StarterOption[] {
  return isHgssGame(gameId) || isGoldSilverGame(gameId) || isCrystalGame(gameId)
    ? HGSS_STARTER_OPTIONS
    : isRubySapphireGame(gameId)
    ? getRsStarterOptions(gameId)
    : isEmeraldGame(gameId)
    ? EMERALD_STARTER_OPTIONS
    : isDiamondPearlGame(gameId) || isPlatinumGame(gameId)
    ? PLATINUM_STARTER_OPTIONS
    : isBlackWhiteGame(gameId) || isBlackWhite2Game(gameId)
    ? BW_STARTER_OPTIONS
    : isXyGame(gameId)
    ? XY_STARTER_OPTIONS
    : isOrasGame(gameId)
    ? getOrasStarterOptions(gameId)
    : isSunMoonGame(gameId) || isUltraSunMoonGame(gameId)
    ? getAlolaStarterOptions(gameId)
    : isLetsGoGame(gameId)
    ? getLetsGoStarterOptions(gameId)
    : isSwordShieldGame(gameId)
    ? getGalarStarterOptions(gameId)
    : isBdspGame(gameId)
    ? getBdspStarterOptions(gameId)
    : isLegendsArceusGame(gameId)
    ? PLA_STARTER_OPTIONS
    : isScarletVioletGame(gameId)
    ? getSvStarterOptions(gameId)
    : isLegendsZaGame(gameId)
    ? ZA_STARTER_OPTIONS
    : isYellowGame(gameId)
    ? YELLOW_STARTER_OPTIONS
    : isRedBlueGame(gameId)
    ? RBY_STARTER_OPTIONS
    : FRLG_STARTER_OPTIONS;
}
