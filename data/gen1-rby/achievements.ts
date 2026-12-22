import { isBlueGame, isYellowGame } from '@/data/gen1-rby/helpers';
import { RED_BUILTIN_ACHIEVEMENTS } from '@/data/gen1-rby/achievements-red';
import { BLUE_BUILTIN_ACHIEVEMENTS } from '@/data/gen1-rby/achievements-blue';
import { YELLOW_BUILTIN_ACHIEVEMENTS } from '@/data/gen1-rby/achievements-yellow';
import { BuiltinAchievement } from '@/lib/types';

export {
  RED_BUILTIN_ACHIEVEMENTS,
  BLUE_BUILTIN_ACHIEVEMENTS,
  YELLOW_BUILTIN_ACHIEVEMENTS,
};

export const RBY_BEGINNER_TYPE_TIPS = [
  {
    topic: 'Mecânicas da 1ª Geração (Red / Blue / Yellow)',
    summary:
      'Entenda o que é diferente no Game Boy original em relação a FireRed/LeafGreen para evitar erros clássicos.',
    bullets: [
      'Não existem os tipos Dark nem Steel na Gen 1: Magnemite e Magneton são Elétrico puro (sem fraqueza a Fogo/Lutador extra e sem resistência extra); Bite é Normal!',
      'Não existe divisão Físico/Especial por golpe: TODO golpe de Fogo, Água, Planta, Elétrico, Gelo, Psíquico e Dragão usa o único atributo Special!',
      'Não existem Abilities (nada de Levitate em Gastly/Weezing — golpes Terra acertam Gastly/Haunter/Gengar!), nem Held Items, nem Running Shoes, nem Breeding.',
      'Na Gen 1, a chance de acerto crítico depende da Speed base (Slash de Persian/Charizard/Sandslash quase sempre dá crítico!). Psíquico é imune a Fantasma por bug do código original.',
    ],
  },
  {
    topic: 'Diferenças de Yellow vs. Red & Blue',
    summary:
      'Em Pokémon Yellow você recebe todos os 3 iniciais clássicos e enfrenta equipes inspiradas no anime.',
    bullets: [
      'Você começa obrigatoriamente com Pikachu (recusa Thunderstone). Pegue Bulbasaur em Cerulean (amizade ≥ 147), Charmander na Rota 24 e Squirtle em Vermilion (após Lt. Surge).',
      'Nidoran♂ e Nidoran♀ aprendem Double Kick já no Nv. 12 em Yellow (vs. Nv. 43 em Red/Blue) — junto de Mankey na Rota 22, facilitam muito Brock!',
      'O Eevee do Rival evolui conforme suas 2 batalhas opcionais iniciais: Venceu Lab + Rota 22 = Jolteon; venceu 1 = Flareon; perdeu/pulou as duas = Vaporeon.',
      'Não existem selvagens em Yellow: Weedle/Kakuna/Beedrill, Ekans/Arbok, Raichu (evolução bloqueada), Meowth/Persian, Koffing/Weezing, Jynx, Electabuzz e Magmar.',
    ],
  },
  {
    topic: 'RetroAchievements de Gen 1 & Perdíveis',
    summary:
      'Red (93 conquistas), Blue (90 conquistas) e Yellow (76 conquistas) possuem listas e desafios completamente distintos.',
    bullets: [
      'Pokémon Red (#724): desafios de Ginásio exigem Battle Style = SET, zero itens em batalha e nível máximo igual ao ás do líder; inclui "My Heart Will Go On" (S.S. Anne) e "Hostage Situation" (Silph Co.).',
      'Pokémon Blue (#586): desafios de Ginásio exigem usar apenas 1 tipo específico (Brock Normal, Misty Bug, Surge Fire, Erika Electric, Koga Grass, Sabrina Ghost, Blaine Fighting, Giovanni Psychic) e limpar cada ginásio de uma vez!',
      'Pokémon Yellow (#723): conquistas de derrotar Jessie & James usando APENAS o Pikachu (Mt. Moon, Hideout, Tower e Silph), 18 humores/amizades do Pikachu e 11 reações especiais no mapa!',
      'Nunca use glitches (Mew glitch / MissingNo.) se quiser manter o set elegível — e salve antes dos 2 Snorlax, das 3 Aves e do Mewtwo.',
    ],
  },
];

export function getRbyBuiltinAchievements(
  gameId: string,
  raGameId?: number
): BuiltinAchievement[] {
  if (raGameId === 723 || isYellowGame(gameId)) {
    return YELLOW_BUILTIN_ACHIEVEMENTS;
  }
  if (raGameId === 586 || isBlueGame(gameId)) {
    return BLUE_BUILTIN_ACHIEVEMENTS;
  }
  return RED_BUILTIN_ACHIEVEMENTS;
}

export function getRbyBeginnerTypeTips(gameId: string) {
  if (gameId === 'yellow') {
    return RBY_BEGINNER_TYPE_TIPS;
  }
  if (gameId === 'blue') {
    return [
      RBY_BEGINNER_TYPE_TIPS[0],
      {
        topic: 'Exclusivos & Trocas de Pokémon Blue',
        summary:
          'Saiba quais espécies existem em Blue e como completar os 124 Pokémon nativos sem cabo link.',
        bullets: [
          'Exclusivos de Blue: Sandshrew/Sandslash, Vulpix/Ninetales, Meowth/Persian, Bellsprout/Weepinbell/Victreebel, Magmar (Pokémon Mansion) e Pinsir.',
          'Trocas internas obrigatórias (9 no total): Mr. Mime (Rota 2), Nidoran♀ (Rota 5), Farfetch’d (Vermilion), Nidorina (Rota 11), Jynx (Cerulean), Lickitung (Rota 18), Electrode/Tangela/Seel (Cinnabar).',
          'Atenção aos desafios mono-tipo de Blue: deixe Lt. Surge (Fire) ou Erika (Electric) para depois caso queira usar Vulpix/Jolteon/Zapdos!',
        ],
      },
      RBY_BEGINNER_TYPE_TIPS[2],
    ];
  }
  return [
    RBY_BEGINNER_TYPE_TIPS[0],
    {
      topic: 'Exclusivos & Trocas de Pokémon Red',
      summary:
        'Saiba quais espécies existem em Red e como completar os 124 Pokémon nativos sem cabo link.',
      bullets: [
        'Exclusivos de Red: Ekans/Arbok, Oddish/Gloom/Vileplume, Mankey/Primeape, Growlithe/Arcanine, Scyther e Electabuzz (Power Plant).',
        'Trocas internas obrigatórias (9 no total): Mr. Mime (Rota 2), Nidoran♀ (Rota 5), Farfetch’d (Vermilion), Nidorina (Rota 11), Jynx (Cerulean), Lickitung (Rota 18), Electrode/Tangela/Seel (Cinnabar).',
        'Atenção: "Parting Gift" (5 Poké Balls grátis do Prof. Oak) some se você comprar Poké Balls antes de falar com ele após pegar a Pokédex!',
      ],
    },
    RBY_BEGINNER_TYPE_TIPS[2],
  ];
}
