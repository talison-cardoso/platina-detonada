import { GOLD_BUILTIN_ACHIEVEMENTS } from '@/data/gen2-gs/achievements-gold';
import { SILVER_BUILTIN_ACHIEVEMENTS } from '@/data/gen2-gs/achievements-silver';
import { BuiltinAchievement } from '@/lib/types';

export { GOLD_BUILTIN_ACHIEVEMENTS, SILVER_BUILTIN_ACHIEVEMENTS };

export const GS_BEGINNER_TYPE_TIPS = [
  {
    topic: 'Divisão Físico × Especial por TIPO (Gen 2)',
    summary: 'Em Gold & Silver (GBC), todo golpe de um mesmo tipo usa o mesmo atributo (Ataque ou Special Attack).',
    bullets: [
      'Tipos Físicos: Normal, Lutador, Voador, Veneno, Terra, Pedra, Inseto, Fantasma e Aço.',
      'Tipos Especiais: Fogo, Água, Elétrico, Planta, Gelo, Psíquico, Dragão e Noturno (Dark).',
      'Por isso, os socos elementais (Ice/Thunder/Fire Punch) vendidos em Goldenrod são fortíssimos em Alakazam e Kadabra!',
    ],
  },
  {
    topic: 'Novidades da 2ª Geração (Tipos Aço e Noturno)',
    summary: 'Gold & Silver estrearam Dark e Steel para equilibrar o domínio Psíquico de Kanto.',
    bullets: [
      'Noturno (Dark) é imune a Psíquico e super eficaz contra Fantasma e Psíquico — perfeito contra Morty, Will e Sabrina.',
      'Aço (Steel) resiste a quase tudo, mas cai rápido para Fogo, Lutador e Terra (use contra o Steelix de Jasmine!).',
    ],
  },
  {
    topic: 'Pedras Evolutivas e Bill’s Grandpa',
    summary: 'No Gold/Silver original, pedras elementais (Fire, Water, Thunder, Leaf) são muito raras!',
    bullets: [
      'Visite o avô do Bill na casa ao norte da Rota 25 (Cerulean Cape, Kanto) e mostre os Pokémon pedidos para ganhar 1 de cada pedra.',
      'Em Johto, você consegue Sun Stone no Bug-Catching Contest e Moon Stone em Ruins of Alph / Mt. Moon.',
    ],
  },
  {
    topic: 'Duelo Final contra Red (Mt. Silver)',
    summary: 'Em Gold & Silver, Red tem níveis altíssimos (Nv. 73–81), mesmo com a sua equipe saindo da Liga perto do Nv. 45–55.',
    bullets: [
      'Time do Red: Pikachu (Nv. 81), Espeon (Nv. 73), Snorlax (Nv. 75), Venusaur (Nv. 77), Charizard (Nv. 77) e Blastoise (Nv. 77).',
      'Leve um Pokémon de Terra forte contra Pikachu, Lutador contra Snorlax e ataques de Água/Gelo/Elétrico para o trio inicial.',
    ],
  },
];

export function getGsBuiltinAchievements(
  gameId: string,
  raGameId?: number
): BuiltinAchievement[] {
  if (raGameId === 722 || gameId === 'silver') {
    return SILVER_BUILTIN_ACHIEVEMENTS;
  }
  return GOLD_BUILTIN_ACHIEVEMENTS;
}
