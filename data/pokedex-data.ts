import {
  isBlackWhite2Game,
  isBlackWhiteGame,
  isCrystalGame,
  isDiamondPearlGame,
  isEmeraldGame,
  isGoldSilverGame,
  isHgssGame,
  isPlatinumGame,
  isRbyGame,
  isRubySapphireGame,
  isXyGame,
  isOrasGame,
  isSunMoonGame,
  isUltraSunMoonGame,
  isLetsGoGame,
  isSwordShieldGame,
  isBdspGame,
  isLegendsArceusGame,
  isScarletVioletGame,
  isLegendsZaGame,
} from '@/data/games';
import { UNOVA_POKEDEX_FAMILIES } from '@/data/gen5-bw/unova-pokedex';
import { B2W2_POKEDEX_FAMILIES } from '@/data/gen5-b2w2/b2w2-pokedex';
import { KALOS_POKEDEX_FAMILIES } from '@/data/gen6-xy/kalos-pokedex';
import { ORAS_HOENN_POKEDEX_FAMILIES } from '@/data/gen6-oras/hoenn-pokedex';
import { ALOLA_POKEDEX_FAMILIES } from '@/data/gen7-sm/alola-pokedex';
import { USUM_ALOLA_POKEDEX_FAMILIES } from '@/data/gen7-usum/alola-pokedex';
import { LETS_GO_POKEDEX_FAMILIES } from '@/data/gen7-lgpe/kanto-pokedex';
import { GALAR_POKEDEX_FAMILIES } from '@/data/gen8-swsh/galar-pokedex';
import { BDSP_POKEDEX_FAMILIES } from '@/data/gen8-bdsp/sinnoh-pokedex';
import { HISUI_POKEDEX_FAMILIES } from '@/data/gen8-pla/hisui-pokedex';
import { PALDEA_POKEDEX_FAMILIES } from '@/data/gen9-sv/paldea-pokedex';
import { LUMIOSE_POKEDEX_FAMILIES } from '@/data/gen9-za/lumiose-pokedex';
import { PokemonType } from '@/lib/pokemon-types';

export type DexEra =
  | 'kanto'
  | 'sevii'
  | 'johto'
  | 'hoenn'
  | 'sinnoh'
  | 'unova'
  | 'kalos-central'
  | 'kalos-coastal'
  | 'kalos-mountain'
  | 'alola-melemele'
  | 'alola-akala'
  | 'alola-ulaula'
  | 'alola-poni'
  | 'galar'
  | 'nacional'
  | 'hisui'
  | 'paldea'
  | 'lumiose';

export interface PokedexNode {
  pokemonId: number;
  name: string;
  types: PokemonType[];
  era: DexEra;
  evolvesFrom?: number;
  evolutionMethod?: string;
  onlyGen?: 3 | 4;
  exclusiveNote?: {
    red?: string;
    blue?: string;
    yellow?: string;
    firered?: string;
    leafgreen?: string;
    heartgold?: string;
    soulsilver?: string;
    gold?: string;
    silver?: string;
    crystal?: string;
    ruby?: string;
    sapphire?: string;
    emerald?: string;
    diamond?: string;
    pearl?: string;
    platinum?: string;
    black?: string;
    white?: string;
    black2?: string;
    white2?: string;
    x?: string;
    y?: string;
    omegaruby?: string;
    alphasapphire?: string;
    sun?: string;
    moon?: string;
    ultrasun?: string;
    ultramoon?: string;
    letsgopikachu?: string;
    letsgoeevee?: string;
    sword?: string;
    shield?: string;
    brilliantdiamond?: string;
    shiningpearl?: string;
    scarlet?: string;
    violet?: string;
  };
}

export interface PokedexFamily {
  familyId: string;
  title: string;
  primaryEra: DexEra;
  nodes: PokedexNode[];
}

export const ALL_POKEDEX_FAMILIES: PokedexFamily[] = [
  {
    familyId: 'fam-001',
    title: 'Bulbasaur',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 1, name: 'Bulbasaur', types: ['Grass', 'Poison'], era: 'kanto' },
      { pokemonId: 2, name: 'Ivysaur', types: ['Grass', 'Poison'], era: 'kanto', evolvesFrom: 1, evolutionMethod: 'Nv. 16' },
      { pokemonId: 3, name: 'Venusaur', types: ['Grass', 'Poison'], era: 'kanto', evolvesFrom: 2, evolutionMethod: 'Nv. 32' },
    ],
  },
  {
    familyId: 'fam-004',
    title: 'Charmander',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 4, name: 'Charmander', types: ['Fire'], era: 'kanto' },
      { pokemonId: 5, name: 'Charmeleon', types: ['Fire'], era: 'kanto', evolvesFrom: 4, evolutionMethod: 'Nv. 16' },
      { pokemonId: 6, name: 'Charizard', types: ['Fire', 'Flying'], era: 'kanto', evolvesFrom: 5, evolutionMethod: 'Nv. 36' },
    ],
  },
  {
    familyId: 'fam-007',
    title: 'Squirtle',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 7, name: 'Squirtle', types: ['Water'], era: 'kanto' },
      { pokemonId: 8, name: 'Wartortle', types: ['Water'], era: 'kanto', evolvesFrom: 7, evolutionMethod: 'Nv. 16' },
      { pokemonId: 9, name: 'Blastoise', types: ['Water'], era: 'kanto', evolvesFrom: 8, evolutionMethod: 'Nv. 36' },
    ],
  },
  {
    familyId: 'fam-010',
    title: 'Caterpie',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 10, name: 'Caterpie', types: ['Bug'], era: 'kanto', exclusiveNote: { soulsilver: 'Exclusivo HeartGold (troca)' } },
      { pokemonId: 11, name: 'Metapod', types: ['Bug'], era: 'kanto', evolvesFrom: 10, evolutionMethod: 'Nv. 7', exclusiveNote: { soulsilver: 'Exclusivo HeartGold' } },
      { pokemonId: 12, name: 'Butterfree', types: ['Bug', 'Flying'], era: 'kanto', evolvesFrom: 11, evolutionMethod: 'Nv. 10', exclusiveNote: { soulsilver: 'Exclusivo HeartGold' } },
    ],
  },
  {
    familyId: 'fam-013',
    title: 'Weedle',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 13, name: 'Weedle', types: ['Bug', 'Poison'], era: 'kanto', exclusiveNote: { yellow: 'Ausente em Yellow (troca R/B)', heartgold: 'Exclusivo SoulSilver (troca)' } },
      { pokemonId: 14, name: 'Kakuna', types: ['Bug', 'Poison'], era: 'kanto', evolvesFrom: 13, evolutionMethod: 'Nv. 7', exclusiveNote: { yellow: 'Ausente em Yellow (troca R/B)', heartgold: 'Exclusivo SoulSilver' } },
      { pokemonId: 15, name: 'Beedrill', types: ['Bug', 'Poison'], era: 'kanto', evolvesFrom: 14, evolutionMethod: 'Nv. 10', exclusiveNote: { yellow: 'Ausente em Yellow (troca R/B)', heartgold: 'Exclusivo SoulSilver' } },
    ],
  },
  {
    familyId: 'fam-016',
    title: 'Pidgey',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 16, name: 'Pidgey', types: ['Normal', 'Flying'], era: 'kanto' },
      { pokemonId: 17, name: 'Pidgeotto', types: ['Normal', 'Flying'], era: 'kanto', evolvesFrom: 16, evolutionMethod: 'Nv. 18' },
      { pokemonId: 18, name: 'Pidgeot', types: ['Normal', 'Flying'], era: 'kanto', evolvesFrom: 17, evolutionMethod: 'Nv. 36' },
    ],
  },
  {
    familyId: 'fam-019',
    title: 'Rattata',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 19, name: 'Rattata', types: ['Normal'], era: 'kanto' },
      { pokemonId: 20, name: 'Raticate', types: ['Normal'], era: 'kanto', evolvesFrom: 19, evolutionMethod: 'Nv. 20' },
    ],
  },
  {
    familyId: 'fam-021',
    title: 'Spearow',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 21, name: 'Spearow', types: ['Normal', 'Flying'], era: 'kanto' },
      { pokemonId: 22, name: 'Fearow', types: ['Normal', 'Flying'], era: 'kanto', evolvesFrom: 21, evolutionMethod: 'Nv. 20' },
    ],
  },
  {
    familyId: 'fam-023',
    title: 'Ekans',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 23, name: 'Ekans', types: ['Poison'], era: 'kanto', exclusiveNote: { blue: 'Exclusivo Red (troca)', yellow: 'Ausente em Yellow (troca R/B)', leafgreen: 'Exclusivo FireRed (troca)', heartgold: 'Game Corner Goldenrod', soulsilver: 'Selvagem Kanto' } },
      { pokemonId: 24, name: 'Arbok', types: ['Poison'], era: 'kanto', evolvesFrom: 23, evolutionMethod: 'Nv. 22', exclusiveNote: { blue: 'Exclusivo Red', yellow: 'Ausente em Yellow (troca R/B)', leafgreen: 'Exclusivo FireRed' } },
    ],
  },
  {
    familyId: 'fam-025',
    title: 'Pichu & Pikachu',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 172, name: 'Pichu', types: ['Electric'], era: 'sevii' },
      { pokemonId: 25, name: 'Pikachu', types: ['Electric'], era: 'kanto', evolvesFrom: 172, evolutionMethod: 'Amizade' },
      { pokemonId: 26, name: 'Raichu', types: ['Electric'], era: 'kanto', evolvesFrom: 25, evolutionMethod: 'Thunder Stone', exclusiveNote: { yellow: 'Inicial recusa Thunder Stone (só troca)' } },
    ],
  },
  {
    familyId: 'fam-027',
    title: 'Sandshrew',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 27, name: 'Sandshrew', types: ['Ground'], era: 'kanto', exclusiveNote: { red: 'Exclusivo Blue/Yellow (troca)', firered: 'Exclusivo LeafGreen (troca)' } },
      { pokemonId: 28, name: 'Sandslash', types: ['Ground'], era: 'kanto', evolvesFrom: 27, evolutionMethod: 'Nv. 22', exclusiveNote: { red: 'Exclusivo Blue/Yellow', firered: 'Exclusivo LeafGreen' } },
    ],
  },
  {
    familyId: 'fam-029',
    title: 'Nidoran♀',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 29, name: 'Nidoran♀', types: ['Poison'], era: 'kanto' },
      { pokemonId: 30, name: 'Nidorina', types: ['Poison'], era: 'kanto', evolvesFrom: 29, evolutionMethod: 'Nv. 16' },
      { pokemonId: 31, name: 'Nidoqueen', types: ['Poison', 'Ground'], era: 'kanto', evolvesFrom: 30, evolutionMethod: 'Moon Stone' },
    ],
  },
  {
    familyId: 'fam-032',
    title: 'Nidoran♂',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 32, name: 'Nidoran♂', types: ['Poison'], era: 'kanto' },
      { pokemonId: 33, name: 'Nidorino', types: ['Poison'], era: 'kanto', evolvesFrom: 32, evolutionMethod: 'Nv. 16' },
      { pokemonId: 34, name: 'Nidoking', types: ['Poison', 'Ground'], era: 'kanto', evolvesFrom: 33, evolutionMethod: 'Moon Stone' },
    ],
  },
  {
    familyId: 'fam-035',
    title: 'Cleffa & Clefairy',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 173, name: 'Cleffa', types: ['Normal'], era: 'sevii' },
      { pokemonId: 35, name: 'Clefairy', types: ['Normal'], era: 'kanto', evolvesFrom: 173, evolutionMethod: 'Amizade' },
      { pokemonId: 36, name: 'Clefable', types: ['Normal'], era: 'kanto', evolvesFrom: 35, evolutionMethod: 'Moon Stone' },
    ],
  },
  {
    familyId: 'fam-037',
    title: 'Vulpix',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 37, name: 'Vulpix', types: ['Fire'], era: 'kanto', exclusiveNote: { red: 'Exclusivo Blue (troca) / Yellow Game Corner', firered: 'Exclusivo LeafGreen (troca)', heartgold: 'Exclusivo SoulSilver (troca)' } },
      { pokemonId: 38, name: 'Ninetales', types: ['Fire'], era: 'kanto', evolvesFrom: 37, evolutionMethod: 'Fire Stone', exclusiveNote: { red: 'Exclusivo Blue/Yellow', firered: 'Exclusivo LeafGreen', heartgold: 'Exclusivo SoulSilver' } },
    ],
  },
  {
    familyId: 'fam-039',
    title: 'Igglybuff & Jigglypuff',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 174, name: 'Igglybuff', types: ['Normal'], era: 'sevii' },
      { pokemonId: 39, name: 'Jigglypuff', types: ['Normal'], era: 'kanto', evolvesFrom: 174, evolutionMethod: 'Amizade' },
      { pokemonId: 40, name: 'Wigglytuff', types: ['Normal'], era: 'kanto', evolvesFrom: 39, evolutionMethod: 'Moon Stone' },
    ],
  },
  {
    familyId: 'fam-041',
    title: 'Zubat',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 41, name: 'Zubat', types: ['Poison', 'Flying'], era: 'kanto' },
      { pokemonId: 42, name: 'Golbat', types: ['Poison', 'Flying'], era: 'kanto', evolvesFrom: 41, evolutionMethod: 'Nv. 22' },
      { pokemonId: 169, name: 'Crobat', types: ['Poison', 'Flying'], era: 'sevii', evolvesFrom: 42, evolutionMethod: 'Amizade' },
    ],
  },
  {
    familyId: 'fam-043',
    title: 'Oddish',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 43, name: 'Oddish', types: ['Grass', 'Poison'], era: 'kanto', exclusiveNote: { blue: 'Exclusivo Red/Yellow (troca)', leafgreen: 'Exclusivo FireRed (troca)' } },
      { pokemonId: 44, name: 'Gloom', types: ['Grass', 'Poison'], era: 'kanto', evolvesFrom: 43, evolutionMethod: 'Nv. 21', exclusiveNote: { blue: 'Exclusivo Red/Yellow', leafgreen: 'Exclusivo FireRed' } },
      { pokemonId: 45, name: 'Vileplume', types: ['Grass', 'Poison'], era: 'kanto', evolvesFrom: 44, evolutionMethod: 'Leaf Stone', exclusiveNote: { blue: 'Exclusivo Red/Yellow', leafgreen: 'Exclusivo FireRed' } },
      { pokemonId: 182, name: 'Bellossom', types: ['Grass'], era: 'sevii', evolvesFrom: 44, evolutionMethod: 'Sun Stone' },
    ],
  },
  {
    familyId: 'fam-046',
    title: 'Paras',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 46, name: 'Paras', types: ['Bug', 'Grass'], era: 'kanto' },
      { pokemonId: 47, name: 'Parasect', types: ['Bug', 'Grass'], era: 'kanto', evolvesFrom: 46, evolutionMethod: 'Nv. 24' },
    ],
  },
  {
    familyId: 'fam-048',
    title: 'Venonat',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 48, name: 'Venonat', types: ['Bug', 'Poison'], era: 'kanto' },
      { pokemonId: 49, name: 'Venomoth', types: ['Bug', 'Poison'], era: 'kanto', evolvesFrom: 48, evolutionMethod: 'Nv. 31' },
    ],
  },
  {
    familyId: 'fam-050',
    title: 'Diglett',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 50, name: 'Diglett', types: ['Ground'], era: 'kanto' },
      { pokemonId: 51, name: 'Dugtrio', types: ['Ground'], era: 'kanto', evolvesFrom: 50, evolutionMethod: 'Nv. 26' },
    ],
  },
  {
    familyId: 'fam-052',
    title: 'Meowth',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 52, name: 'Meowth', types: ['Normal'], era: 'kanto', exclusiveNote: { red: 'Exclusivo Blue (troca)', yellow: 'Ausente em Yellow (troca)', heartgold: 'Exclusivo SoulSilver (troca)' } },
      { pokemonId: 53, name: 'Persian', types: ['Normal'], era: 'kanto', evolvesFrom: 52, evolutionMethod: 'Nv. 28', exclusiveNote: { red: 'Exclusivo Blue', yellow: 'Ausente em Yellow (troca)', heartgold: 'Exclusivo SoulSilver' } },
    ],
  },
  {
    familyId: 'fam-054',
    title: 'Psyduck',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 54, name: 'Psyduck', types: ['Water'], era: 'kanto', exclusiveNote: { leafgreen: 'Exclusivo FireRed (troca)' } },
      { pokemonId: 55, name: 'Golduck', types: ['Water'], era: 'kanto', evolvesFrom: 54, evolutionMethod: 'Nv. 33', exclusiveNote: { leafgreen: 'Exclusivo FireRed' } },
    ],
  },
  {
    familyId: 'fam-056',
    title: 'Mankey',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 56, name: 'Mankey', types: ['Fighting'], era: 'kanto', exclusiveNote: { blue: 'Exclusivo Red/Yellow (troca)', soulsilver: 'Exclusivo HeartGold (troca)' } },
      { pokemonId: 57, name: 'Primeape', types: ['Fighting'], era: 'kanto', evolvesFrom: 56, evolutionMethod: 'Nv. 28', exclusiveNote: { blue: 'Exclusivo Red/Yellow', soulsilver: 'Exclusivo HeartGold' } },
    ],
  },
  {
    familyId: 'fam-058',
    title: 'Growlithe',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 58, name: 'Growlithe', types: ['Fire'], era: 'kanto', exclusiveNote: { blue: 'Exclusivo Red/Yellow (troca)', leafgreen: 'Exclusivo FireRed (troca)', soulsilver: 'Exclusivo HeartGold (troca)' } },
      { pokemonId: 59, name: 'Arcanine', types: ['Fire'], era: 'kanto', evolvesFrom: 58, evolutionMethod: 'Fire Stone', exclusiveNote: { blue: 'Exclusivo Red/Yellow', leafgreen: 'Exclusivo FireRed', soulsilver: 'Exclusivo HeartGold' } },
    ],
  },
  {
    familyId: 'fam-060',
    title: 'Poliwag',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 60, name: 'Poliwag', types: ['Water'], era: 'kanto' },
      { pokemonId: 61, name: 'Poliwhirl', types: ['Water'], era: 'kanto', evolvesFrom: 60, evolutionMethod: 'Nv. 25' },
      { pokemonId: 62, name: 'Poliwrath', types: ['Water', 'Fighting'], era: 'kanto', evolvesFrom: 61, evolutionMethod: 'Water Stone' },
      { pokemonId: 186, name: 'Politoed', types: ['Water'], era: 'sevii', evolvesFrom: 61, evolutionMethod: "Troca (King's Rock)" },
    ],
  },
  {
    familyId: 'fam-063',
    title: 'Abra',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 63, name: 'Abra', types: ['Psychic'], era: 'kanto' },
      { pokemonId: 64, name: 'Kadabra', types: ['Psychic'], era: 'kanto', evolvesFrom: 63, evolutionMethod: 'Nv. 16' },
      { pokemonId: 65, name: 'Alakazam', types: ['Psychic'], era: 'kanto', evolvesFrom: 64, evolutionMethod: 'Troca' },
    ],
  },
  {
    familyId: 'fam-066',
    title: 'Machop',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 66, name: 'Machop', types: ['Fighting'], era: 'kanto' },
      { pokemonId: 67, name: 'Machoke', types: ['Fighting'], era: 'kanto', evolvesFrom: 66, evolutionMethod: 'Nv. 28' },
      { pokemonId: 68, name: 'Machamp', types: ['Fighting'], era: 'kanto', evolvesFrom: 67, evolutionMethod: 'Troca' },
    ],
  },
  {
    familyId: 'fam-069',
    title: 'Bellsprout',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 69, name: 'Bellsprout', types: ['Grass', 'Poison'], era: 'kanto', exclusiveNote: { red: 'Exclusivo Blue/Yellow (troca)', firered: 'Exclusivo LeafGreen (troca)' } },
      { pokemonId: 70, name: 'Weepinbell', types: ['Grass', 'Poison'], era: 'kanto', evolvesFrom: 69, evolutionMethod: 'Nv. 21', exclusiveNote: { red: 'Exclusivo Blue/Yellow', firered: 'Exclusivo LeafGreen' } },
      { pokemonId: 71, name: 'Victreebel', types: ['Grass', 'Poison'], era: 'kanto', evolvesFrom: 70, evolutionMethod: 'Leaf Stone', exclusiveNote: { red: 'Exclusivo Blue/Yellow', firered: 'Exclusivo LeafGreen' } },
    ],
  },
  {
    familyId: 'fam-072',
    title: 'Tentacool',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 72, name: 'Tentacool', types: ['Water', 'Poison'], era: 'kanto' },
      { pokemonId: 73, name: 'Tentacruel', types: ['Water', 'Poison'], era: 'kanto', evolvesFrom: 72, evolutionMethod: 'Nv. 30' },
    ],
  },
  {
    familyId: 'fam-074',
    title: 'Geodude',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 74, name: 'Geodude', types: ['Rock', 'Ground'], era: 'kanto' },
      { pokemonId: 75, name: 'Graveler', types: ['Rock', 'Ground'], era: 'kanto', evolvesFrom: 74, evolutionMethod: 'Nv. 25' },
      { pokemonId: 76, name: 'Golem', types: ['Rock', 'Ground'], era: 'kanto', evolvesFrom: 75, evolutionMethod: 'Troca' },
    ],
  },
  {
    familyId: 'fam-077',
    title: 'Ponyta',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 77, name: 'Ponyta', types: ['Fire'], era: 'kanto' },
      { pokemonId: 78, name: 'Rapidash', types: ['Fire'], era: 'kanto', evolvesFrom: 77, evolutionMethod: 'Nv. 40' },
    ],
  },
  {
    familyId: 'fam-079',
    title: 'Slowpoke',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 79, name: 'Slowpoke', types: ['Water', 'Psychic'], era: 'kanto', exclusiveNote: { firered: 'Exclusivo LeafGreen (troca)' } },
      { pokemonId: 80, name: 'Slowbro', types: ['Water', 'Psychic'], era: 'kanto', evolvesFrom: 79, evolutionMethod: 'Nv. 37', exclusiveNote: { firered: 'Exclusivo LeafGreen' } },
      { pokemonId: 199, name: 'Slowking', types: ['Water', 'Psychic'], era: 'sevii', evolvesFrom: 79, evolutionMethod: "Troca (King's Rock)" },
    ],
  },
  {
    familyId: 'fam-081',
    title: 'Magnemite',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 81, name: 'Magnemite', types: ['Electric', 'Steel'], era: 'kanto' },
      { pokemonId: 82, name: 'Magneton', types: ['Electric', 'Steel'], era: 'kanto', evolvesFrom: 81, evolutionMethod: 'Nv. 30' },
      { pokemonId: 462, name: 'Magnezone', types: ['Electric', 'Steel'], era: 'johto', evolvesFrom: 82, evolutionMethod: 'Troca (Mt. Coronet DPPt)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-083',
    title: "Farfetch'd",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 83, name: "Farfetch'd", types: ['Normal', 'Flying'], era: 'kanto' },
    ],
  },
  {
    familyId: 'fam-084',
    title: 'Doduo',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 84, name: 'Doduo', types: ['Normal', 'Flying'], era: 'kanto' },
      { pokemonId: 85, name: 'Dodrio', types: ['Normal', 'Flying'], era: 'kanto', evolvesFrom: 84, evolutionMethod: 'Nv. 31' },
    ],
  },
  {
    familyId: 'fam-086',
    title: 'Seel',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 86, name: 'Seel', types: ['Water'], era: 'kanto' },
      { pokemonId: 87, name: 'Dewgong', types: ['Water', 'Ice'], era: 'kanto', evolvesFrom: 86, evolutionMethod: 'Nv. 34' },
    ],
  },
  {
    familyId: 'fam-088',
    title: 'Grimer',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 88, name: 'Grimer', types: ['Poison'], era: 'kanto' },
      { pokemonId: 89, name: 'Muk', types: ['Poison'], era: 'kanto', evolvesFrom: 88, evolutionMethod: 'Nv. 38' },
    ],
  },
  {
    familyId: 'fam-090',
    title: 'Shellder',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 90, name: 'Shellder', types: ['Water'], era: 'kanto', exclusiveNote: { leafgreen: 'Exclusivo FireRed (troca)' } },
      { pokemonId: 91, name: 'Cloyster', types: ['Water', 'Ice'], era: 'kanto', evolvesFrom: 90, evolutionMethod: 'Water Stone', exclusiveNote: { leafgreen: 'Exclusivo FireRed' } },
    ],
  },
  {
    familyId: 'fam-092',
    title: 'Gastly',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 92, name: 'Gastly', types: ['Ghost', 'Poison'], era: 'kanto' },
      { pokemonId: 93, name: 'Haunter', types: ['Ghost', 'Poison'], era: 'kanto', evolvesFrom: 92, evolutionMethod: 'Nv. 25' },
      { pokemonId: 94, name: 'Gengar', types: ['Ghost', 'Poison'], era: 'kanto', evolvesFrom: 93, evolutionMethod: 'Troca' },
    ],
  },
  {
    familyId: 'fam-095',
    title: 'Onix',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 95, name: 'Onix', types: ['Rock', 'Ground'], era: 'kanto' },
      { pokemonId: 208, name: 'Steelix', types: ['Steel', 'Ground'], era: 'sevii', evolvesFrom: 95, evolutionMethod: 'Troca (Metal Coat)' },
    ],
  },
  {
    familyId: 'fam-096',
    title: 'Drowzee',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 96, name: 'Drowzee', types: ['Psychic'], era: 'kanto' },
      { pokemonId: 97, name: 'Hypno', types: ['Psychic'], era: 'kanto', evolvesFrom: 96, evolutionMethod: 'Nv. 26' },
    ],
  },
  {
    familyId: 'fam-098',
    title: 'Krabby',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 98, name: 'Krabby', types: ['Water'], era: 'kanto' },
      { pokemonId: 99, name: 'Kingler', types: ['Water'], era: 'kanto', evolvesFrom: 98, evolutionMethod: 'Nv. 28' },
    ],
  },
  {
    familyId: 'fam-100',
    title: 'Voltorb',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 100, name: 'Voltorb', types: ['Electric'], era: 'kanto' },
      { pokemonId: 101, name: 'Electrode', types: ['Electric'], era: 'kanto', evolvesFrom: 100, evolutionMethod: 'Nv. 30' },
    ],
  },
  {
    familyId: 'fam-102',
    title: 'Exeggcute',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 102, name: 'Exeggcute', types: ['Grass', 'Psychic'], era: 'kanto' },
      { pokemonId: 103, name: 'Exeggutor', types: ['Grass', 'Psychic'], era: 'kanto', evolvesFrom: 102, evolutionMethod: 'Leaf Stone' },
    ],
  },
  {
    familyId: 'fam-104',
    title: 'Cubone',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 104, name: 'Cubone', types: ['Ground'], era: 'kanto' },
      { pokemonId: 105, name: 'Marowak', types: ['Ground'], era: 'kanto', evolvesFrom: 104, evolutionMethod: 'Nv. 28' },
    ],
  },
  {
    familyId: 'fam-106',
    title: 'Tyrogue & Hitmons',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 236, name: 'Tyrogue', types: ['Fighting'], era: 'sevii' },
      { pokemonId: 106, name: 'Hitmonlee', types: ['Fighting'], era: 'kanto', evolvesFrom: 236, evolutionMethod: 'Nv. 20 (Atq > Def)' },
      { pokemonId: 107, name: 'Hitmonchan', types: ['Fighting'], era: 'kanto', evolvesFrom: 236, evolutionMethod: 'Nv. 20 (Def > Atq)' },
      { pokemonId: 237, name: 'Hitmontop', types: ['Fighting'], era: 'sevii', evolvesFrom: 236, evolutionMethod: 'Nv. 20 (Atq = Def)' },
    ],
  },
  {
    familyId: 'fam-108',
    title: 'Lickitung',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 108, name: 'Lickitung', types: ['Normal'], era: 'kanto' },
      { pokemonId: 463, name: 'Lickilicky', types: ['Normal'], era: 'johto', evolvesFrom: 108, evolutionMethod: 'Subir nível (Rollout)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-109',
    title: 'Koffing',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 109, name: 'Koffing', types: ['Poison'], era: 'kanto', exclusiveNote: { yellow: 'Ausente em Yellow (troca R/B)' } },
      { pokemonId: 110, name: 'Weezing', types: ['Poison'], era: 'kanto', evolvesFrom: 109, evolutionMethod: 'Nv. 35', exclusiveNote: { yellow: 'Ausente em Yellow (troca R/B)' } },
    ],
  },
  {
    familyId: 'fam-111',
    title: 'Rhyhorn',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 111, name: 'Rhyhorn', types: ['Ground', 'Rock'], era: 'kanto' },
      { pokemonId: 112, name: 'Rhydon', types: ['Ground', 'Rock'], era: 'kanto', evolvesFrom: 111, evolutionMethod: 'Nv. 42' },
      { pokemonId: 464, name: 'Rhyperior', types: ['Ground', 'Rock'], era: 'johto', evolvesFrom: 112, evolutionMethod: 'Troca (Protector)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-113',
    title: 'Chansey',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 440, name: 'Happiny', types: ['Normal'], era: 'johto', onlyGen: 4 },
      { pokemonId: 113, name: 'Chansey', types: ['Normal'], era: 'kanto', evolvesFrom: 440, evolutionMethod: 'Oval Stone (Dia)' },
      { pokemonId: 242, name: 'Blissey', types: ['Normal'], era: 'sevii', evolvesFrom: 113, evolutionMethod: 'Amizade' },
    ],
  },
  {
    familyId: 'fam-114',
    title: 'Tangela',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 114, name: 'Tangela', types: ['Grass'], era: 'kanto' },
      { pokemonId: 465, name: 'Tangrowth', types: ['Grass'], era: 'johto', evolvesFrom: 114, evolutionMethod: 'Subir nível (AncientPower)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-115',
    title: 'Kangaskhan',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 115, name: 'Kangaskhan', types: ['Normal'], era: 'kanto' },
    ],
  },
  {
    familyId: 'fam-116',
    title: 'Horsea',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 116, name: 'Horsea', types: ['Water'], era: 'kanto' },
      { pokemonId: 117, name: 'Seadra', types: ['Water'], era: 'kanto', evolvesFrom: 116, evolutionMethod: 'Nv. 32' },
      { pokemonId: 230, name: 'Kingdra', types: ['Water', 'Dragon'], era: 'sevii', evolvesFrom: 117, evolutionMethod: 'Troca (Dragon Scale)' },
    ],
  },
  {
    familyId: 'fam-118',
    title: 'Goldeen',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 118, name: 'Goldeen', types: ['Water'], era: 'kanto' },
      { pokemonId: 119, name: 'Seaking', types: ['Water'], era: 'kanto', evolvesFrom: 118, evolutionMethod: 'Nv. 33' },
    ],
  },
  {
    familyId: 'fam-120',
    title: 'Staryu',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 120, name: 'Staryu', types: ['Water'], era: 'kanto', exclusiveNote: { firered: 'Exclusivo LeafGreen (troca)' } },
      { pokemonId: 121, name: 'Starmie', types: ['Water', 'Psychic'], era: 'kanto', evolvesFrom: 120, evolutionMethod: 'Water Stone', exclusiveNote: { firered: 'Exclusivo LeafGreen' } },
    ],
  },
  {
    familyId: 'fam-122',
    title: 'Mr. Mime',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 439, name: 'Mime Jr.', types: ['Psychic'], era: 'johto', onlyGen: 4 },
      { pokemonId: 122, name: 'Mr. Mime', types: ['Psychic'], era: 'kanto', evolvesFrom: 439, evolutionMethod: 'Subir nível (Mimic)' },
    ],
  },
  {
    familyId: 'fam-123',
    title: 'Scyther',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 123, name: 'Scyther', types: ['Bug', 'Flying'], era: 'kanto', exclusiveNote: { blue: 'Exclusivo Red/Yellow (troca)', leafgreen: 'Exclusivo FireRed (troca)' } },
      { pokemonId: 212, name: 'Scizor', types: ['Bug', 'Steel'], era: 'sevii', evolvesFrom: 123, evolutionMethod: 'Troca (Metal Coat)' },
    ],
  },
  {
    familyId: 'fam-124',
    title: 'Jynx',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 238, name: 'Smoochum', types: ['Ice', 'Psychic'], era: 'sevii' },
      { pokemonId: 124, name: 'Jynx', types: ['Ice', 'Psychic'], era: 'kanto', evolvesFrom: 238, evolutionMethod: 'Nv. 30', exclusiveNote: { yellow: 'Ausente em Yellow (troca R/B)' } },
    ],
  },
  {
    familyId: 'fam-125',
    title: 'Electabuzz',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 239, name: 'Elekid', types: ['Electric'], era: 'sevii', exclusiveNote: { leafgreen: 'Exclusivo FireRed' } },
      { pokemonId: 125, name: 'Electabuzz', types: ['Electric'], era: 'kanto', evolvesFrom: 239, evolutionMethod: 'Nv. 30', exclusiveNote: { blue: 'Exclusivo Red (troca)', yellow: 'Ausente em Yellow (troca)', leafgreen: 'Exclusivo FireRed (troca)' } },
      { pokemonId: 466, name: 'Electivire', types: ['Electric'], era: 'johto', evolvesFrom: 125, evolutionMethod: 'Troca (Electirizer)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-126',
    title: 'Magmar',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 240, name: 'Magby', types: ['Fire'], era: 'sevii', exclusiveNote: { firered: 'Exclusivo LeafGreen' } },
      { pokemonId: 126, name: 'Magmar', types: ['Fire'], era: 'kanto', evolvesFrom: 240, evolutionMethod: 'Nv. 30', exclusiveNote: { red: 'Exclusivo Blue (troca)', yellow: 'Ausente em Yellow (troca)', firered: 'Exclusivo LeafGreen (troca)' } },
      { pokemonId: 467, name: 'Magmortar', types: ['Fire'], era: 'johto', evolvesFrom: 126, evolutionMethod: 'Troca (Magmarizer)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-127',
    title: 'Pinsir',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 127, name: 'Pinsir', types: ['Bug'], era: 'kanto', exclusiveNote: { red: 'Exclusivo Blue/Yellow (troca)', firered: 'Exclusivo LeafGreen (troca)' } },
    ],
  },
  {
    familyId: 'fam-128',
    title: 'Tauros',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 128, name: 'Tauros', types: ['Normal'], era: 'kanto' },
    ],
  },
  {
    familyId: 'fam-129',
    title: 'Magikarp',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 129, name: 'Magikarp', types: ['Water'], era: 'kanto' },
      { pokemonId: 130, name: 'Gyarados', types: ['Water', 'Flying'], era: 'kanto', evolvesFrom: 129, evolutionMethod: 'Nv. 20' },
    ],
  },
  {
    familyId: 'fam-131',
    title: 'Lapras',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 131, name: 'Lapras', types: ['Water', 'Ice'], era: 'kanto' },
    ],
  },
  {
    familyId: 'fam-132',
    title: 'Ditto',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 132, name: 'Ditto', types: ['Normal'], era: 'kanto' },
    ],
  },
  {
    familyId: 'fam-133',
    title: 'Eevee & Evoluções',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 133, name: 'Eevee', types: ['Normal'], era: 'kanto' },
      { pokemonId: 134, name: 'Vaporeon', types: ['Water'], era: 'kanto', evolvesFrom: 133, evolutionMethod: 'Water Stone' },
      { pokemonId: 135, name: 'Jolteon', types: ['Electric'], era: 'kanto', evolvesFrom: 133, evolutionMethod: 'Thunder Stone' },
      { pokemonId: 136, name: 'Flareon', types: ['Fire'], era: 'kanto', evolvesFrom: 133, evolutionMethod: 'Fire Stone' },
      { pokemonId: 196, name: 'Espeon', types: ['Psychic'], era: 'sevii', evolvesFrom: 133, evolutionMethod: 'Amizade (Dia)' },
      { pokemonId: 197, name: 'Umbreon', types: ['Dark'], era: 'sevii', evolvesFrom: 133, evolutionMethod: 'Amizade (Noite)' },
    ],
  },
  {
    familyId: 'fam-137',
    title: 'Porygon',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 137, name: 'Porygon', types: ['Normal'], era: 'kanto' },
      { pokemonId: 233, name: 'Porygon2', types: ['Normal'], era: 'sevii', evolvesFrom: 137, evolutionMethod: 'Troca (Up-Grade)' },
      { pokemonId: 474, name: 'Porygon-Z', types: ['Normal'], era: 'johto', evolvesFrom: 233, evolutionMethod: 'Troca (Dubious Disc)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-138',
    title: 'Omanyte',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 138, name: 'Omanyte', types: ['Rock', 'Water'], era: 'kanto', exclusiveNote: { soulsilver: 'Exclusivo HeartGold (Helix)' } },
      { pokemonId: 139, name: 'Omastar', types: ['Rock', 'Water'], era: 'kanto', evolvesFrom: 138, evolutionMethod: 'Nv. 40' },
    ],
  },
  {
    familyId: 'fam-140',
    title: 'Kabuto',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 140, name: 'Kabuto', types: ['Rock', 'Water'], era: 'kanto', exclusiveNote: { heartgold: 'Exclusivo SoulSilver (Dome)' } },
      { pokemonId: 141, name: 'Kabutops', types: ['Rock', 'Water'], era: 'kanto', evolvesFrom: 140, evolutionMethod: 'Nv. 40' },
    ],
  },
  {
    familyId: 'fam-142',
    title: 'Aerodactyl',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 142, name: 'Aerodactyl', types: ['Rock', 'Flying'], era: 'kanto' },
    ],
  },
  {
    familyId: 'fam-143',
    title: 'Snorlax',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 446, name: 'Munchlax', types: ['Normal'], era: 'johto', onlyGen: 4 },
      { pokemonId: 143, name: 'Snorlax', types: ['Normal'], era: 'kanto', evolvesFrom: 446, evolutionMethod: 'Amizade' },
    ],
  },
  {
    familyId: 'fam-144',
    title: 'Articuno',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 144, name: 'Articuno', types: ['Ice', 'Flying'], era: 'kanto' },
    ],
  },
  {
    familyId: 'fam-145',
    title: 'Zapdos',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 145, name: 'Zapdos', types: ['Electric', 'Flying'], era: 'kanto' },
    ],
  },
  {
    familyId: 'fam-146',
    title: 'Moltres',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 146, name: 'Moltres', types: ['Fire', 'Flying'], era: 'kanto' },
    ],
  },
  {
    familyId: 'fam-150',
    title: 'Mewtwo',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 150, name: 'Mewtwo', types: ['Psychic'], era: 'kanto' },
    ],
  },
  {
    familyId: 'fam-151',
    title: 'Mew',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 151, name: 'Mew', types: ['Psychic'], era: 'kanto' },
    ],
  },
  {
    familyId: 'fam-147',
    title: 'Dratini',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 147, name: 'Dratini', types: ['Dragon'], era: 'kanto' },
      { pokemonId: 148, name: 'Dragonair', types: ['Dragon'], era: 'kanto', evolvesFrom: 147, evolutionMethod: 'Nv. 30' },
      { pokemonId: 149, name: 'Dragonite', types: ['Dragon', 'Flying'], era: 'kanto', evolvesFrom: 148, evolutionMethod: 'Nv. 55' },
    ],
  },
  // Johto & Sevii Families
  {
    familyId: 'fam-152',
    title: 'Chikorita',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 152, name: 'Chikorita', types: ['Grass'], era: 'johto', onlyGen: 4 },
      { pokemonId: 153, name: 'Bayleef', types: ['Grass'], era: 'johto', evolvesFrom: 152, evolutionMethod: 'Nv. 16', onlyGen: 4 },
      { pokemonId: 154, name: 'Meganium', types: ['Grass'], era: 'johto', evolvesFrom: 153, evolutionMethod: 'Nv. 32', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-155',
    title: 'Cyndaquil',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 155, name: 'Cyndaquil', types: ['Fire'], era: 'johto', onlyGen: 4 },
      { pokemonId: 156, name: 'Quilava', types: ['Fire'], era: 'johto', evolvesFrom: 155, evolutionMethod: 'Nv. 14', onlyGen: 4 },
      { pokemonId: 157, name: 'Typhlosion', types: ['Fire'], era: 'johto', evolvesFrom: 156, evolutionMethod: 'Nv. 36', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-158',
    title: 'Totodile',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 158, name: 'Totodile', types: ['Water'], era: 'johto', onlyGen: 4 },
      { pokemonId: 159, name: 'Croconaw', types: ['Water'], era: 'johto', evolvesFrom: 158, evolutionMethod: 'Nv. 18', onlyGen: 4 },
      { pokemonId: 160, name: 'Feraligatr', types: ['Water'], era: 'johto', evolvesFrom: 159, evolutionMethod: 'Nv. 30', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-161',
    title: 'Sentret',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 161, name: 'Sentret', types: ['Normal'], era: 'sevii' },
      { pokemonId: 162, name: 'Furret', types: ['Normal'], era: 'sevii', evolvesFrom: 161, evolutionMethod: 'Nv. 15' },
    ],
  },
  {
    familyId: 'fam-163',
    title: 'Hoothoot',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 163, name: 'Hoothoot', types: ['Normal', 'Flying'], era: 'johto', onlyGen: 4 },
      { pokemonId: 164, name: 'Noctowl', types: ['Normal', 'Flying'], era: 'johto', evolvesFrom: 163, evolutionMethod: 'Nv. 20', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-165',
    title: 'Ledyba',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 165, name: 'Ledyba', types: ['Bug', 'Flying'], era: 'sevii', exclusiveNote: { heartgold: 'Exclusivo SoulSilver (troca)' } },
      { pokemonId: 166, name: 'Ledian', types: ['Bug', 'Flying'], era: 'sevii', evolvesFrom: 165, evolutionMethod: 'Nv. 18', exclusiveNote: { heartgold: 'Exclusivo SoulSilver' } },
    ],
  },
  {
    familyId: 'fam-167',
    title: 'Spinarak',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 167, name: 'Spinarak', types: ['Bug', 'Poison'], era: 'sevii', exclusiveNote: { soulsilver: 'Exclusivo HeartGold (troca)' } },
      { pokemonId: 168, name: 'Ariados', types: ['Bug', 'Poison'], era: 'sevii', evolvesFrom: 167, evolutionMethod: 'Nv. 22', exclusiveNote: { soulsilver: 'Exclusivo HeartGold' } },
    ],
  },
  {
    familyId: 'fam-170',
    title: 'Chinchou',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 170, name: 'Chinchou', types: ['Water', 'Electric'], era: 'johto', onlyGen: 4 },
      { pokemonId: 171, name: 'Lanturn', types: ['Water', 'Electric'], era: 'johto', evolvesFrom: 170, evolutionMethod: 'Nv. 27', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-175',
    title: 'Togepi',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 175, name: 'Togepi', types: ['Normal'], era: 'sevii' },
      { pokemonId: 176, name: 'Togetic', types: ['Normal', 'Flying'], era: 'sevii', evolvesFrom: 175, evolutionMethod: 'Amizade' },
      { pokemonId: 468, name: 'Togekiss', types: ['Normal', 'Flying'], era: 'johto', evolvesFrom: 176, evolutionMethod: 'Shiny Stone', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-177',
    title: 'Natu',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 177, name: 'Natu', types: ['Psychic', 'Flying'], era: 'sevii' },
      { pokemonId: 178, name: 'Xatu', types: ['Psychic', 'Flying'], era: 'sevii', evolvesFrom: 177, evolutionMethod: 'Nv. 25' },
    ],
  },
  {
    familyId: 'fam-179',
    title: 'Mareep',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 179, name: 'Mareep', types: ['Electric'], era: 'johto', onlyGen: 4 },
      { pokemonId: 180, name: 'Flaaffy', types: ['Electric'], era: 'johto', evolvesFrom: 179, evolutionMethod: 'Nv. 15', onlyGen: 4 },
      { pokemonId: 181, name: 'Ampharos', types: ['Electric'], era: 'johto', evolvesFrom: 180, evolutionMethod: 'Nv. 30', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-183',
    title: 'Marill',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 298, name: 'Azurill', types: ['Normal'], era: 'johto', onlyGen: 4 },
      { pokemonId: 183, name: 'Marill', types: ['Water'], era: 'sevii', evolvesFrom: 298, evolutionMethod: 'Amizade', exclusiveNote: { firered: 'Exclusivo LeafGreen' } },
      { pokemonId: 184, name: 'Azumarill', types: ['Water'], era: 'sevii', evolvesFrom: 183, evolutionMethod: 'Nv. 18' },
    ],
  },
  {
    familyId: 'fam-185',
    title: 'Sudowoodo',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 438, name: 'Bonsly', types: ['Rock'], era: 'johto', onlyGen: 4 },
      { pokemonId: 185, name: 'Sudowoodo', types: ['Rock'], era: 'johto', evolvesFrom: 438, evolutionMethod: 'Subir nível (Mimic)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-187',
    title: 'Hoppip',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 187, name: 'Hoppip', types: ['Grass', 'Flying'], era: 'sevii' },
      { pokemonId: 188, name: 'Skiploom', types: ['Grass', 'Flying'], era: 'sevii', evolvesFrom: 187, evolutionMethod: 'Nv. 18' },
      { pokemonId: 189, name: 'Jumpluff', types: ['Grass', 'Flying'], era: 'sevii', evolvesFrom: 188, evolutionMethod: 'Nv. 27' },
    ],
  },
  {
    familyId: 'fam-190',
    title: 'Aipom',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 190, name: 'Aipom', types: ['Normal'], era: 'johto', onlyGen: 4 },
      { pokemonId: 424, name: 'Ambipom', types: ['Normal'], era: 'johto', evolvesFrom: 190, evolutionMethod: 'Subir nível (Double Hit)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-191',
    title: 'Sunkern',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 191, name: 'Sunkern', types: ['Grass'], era: 'johto', onlyGen: 4 },
      { pokemonId: 192, name: 'Sunflora', types: ['Grass'], era: 'johto', evolvesFrom: 191, evolutionMethod: 'Sun Stone', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-193',
    title: 'Yanma',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 193, name: 'Yanma', types: ['Bug', 'Flying'], era: 'sevii' },
      { pokemonId: 469, name: 'Yanmega', types: ['Bug', 'Flying'], era: 'johto', evolvesFrom: 193, evolutionMethod: 'Subir nível (AncientPower)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-194',
    title: 'Wooper',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 194, name: 'Wooper', types: ['Water', 'Ground'], era: 'sevii', exclusiveNote: { leafgreen: 'Exclusivo FireRed' } },
      { pokemonId: 195, name: 'Quagsire', types: ['Water', 'Ground'], era: 'sevii', evolvesFrom: 194, evolutionMethod: 'Nv. 20' },
    ],
  },
  {
    familyId: 'fam-198',
    title: 'Murkrow',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 198, name: 'Murkrow', types: ['Dark', 'Flying'], era: 'sevii', exclusiveNote: { leafgreen: 'Exclusivo FireRed' } },
      { pokemonId: 430, name: 'Honchkrow', types: ['Dark', 'Flying'], era: 'johto', evolvesFrom: 198, evolutionMethod: 'Dusk Stone', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-200',
    title: 'Misdreavus',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 200, name: 'Misdreavus', types: ['Ghost'], era: 'sevii', exclusiveNote: { firered: 'Exclusivo LeafGreen' } },
      { pokemonId: 429, name: 'Mismagius', types: ['Ghost'], era: 'johto', evolvesFrom: 200, evolutionMethod: 'Dusk Stone', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-201',
    title: 'Unown',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 201, name: 'Unown', types: ['Psychic'], era: 'sevii' },
    ],
  },
  {
    familyId: 'fam-202',
    title: 'Wobbuffet',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 360, name: 'Wynaut', types: ['Psychic'], era: 'johto', onlyGen: 4 },
      { pokemonId: 202, name: 'Wobbuffet', types: ['Psychic'], era: 'sevii', evolvesFrom: 360, evolutionMethod: 'Nv. 15' },
    ],
  },
  {
    familyId: 'fam-203',
    title: 'Girafarig',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 203, name: 'Girafarig', types: ['Normal', 'Psychic'], era: 'johto', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-204',
    title: 'Pineco',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 204, name: 'Pineco', types: ['Bug'], era: 'johto', onlyGen: 4 },
      { pokemonId: 205, name: 'Forretress', types: ['Bug', 'Steel'], era: 'johto', evolvesFrom: 204, evolutionMethod: 'Nv. 31', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-206',
    title: 'Dunsparce',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 206, name: 'Dunsparce', types: ['Normal'], era: 'sevii' },
    ],
  },
  {
    familyId: 'fam-207',
    title: 'Gligar',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 207, name: 'Gligar', types: ['Ground', 'Flying'], era: 'johto', onlyGen: 4, exclusiveNote: { soulsilver: 'Exclusivo HeartGold (troca)' } },
      { pokemonId: 472, name: 'Gliscor', types: ['Ground', 'Flying'], era: 'johto', evolvesFrom: 207, evolutionMethod: 'Subir nível (Razor Fang, Noite)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-209',
    title: 'Snubbull',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 209, name: 'Snubbull', types: ['Normal'], era: 'johto', onlyGen: 4 },
      { pokemonId: 210, name: 'Granbull', types: ['Normal'], era: 'johto', evolvesFrom: 209, evolutionMethod: 'Nv. 23', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-211',
    title: 'Qwilfish',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 211, name: 'Qwilfish', types: ['Water', 'Poison'], era: 'sevii', exclusiveNote: { leafgreen: 'Exclusivo FireRed' } },
    ],
  },
  {
    familyId: 'fam-213',
    title: 'Shuckle',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 213, name: 'Shuckle', types: ['Bug', 'Rock'], era: 'johto', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-214',
    title: 'Heracross',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 214, name: 'Heracross', types: ['Bug', 'Fighting'], era: 'sevii' },
    ],
  },
  {
    familyId: 'fam-215',
    title: 'Sneasel',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 215, name: 'Sneasel', types: ['Dark', 'Ice'], era: 'sevii', exclusiveNote: { firered: 'Exclusivo LeafGreen' } },
      { pokemonId: 461, name: 'Weavile', types: ['Dark', 'Ice'], era: 'johto', evolvesFrom: 215, evolutionMethod: 'Subir nível (Razor Claw, Noite)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-216',
    title: 'Teddiursa',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 216, name: 'Teddiursa', types: ['Normal'], era: 'johto', onlyGen: 4, exclusiveNote: { heartgold: 'Exclusivo SoulSilver (troca)' } },
      { pokemonId: 217, name: 'Ursaring', types: ['Normal'], era: 'johto', evolvesFrom: 216, evolutionMethod: 'Nv. 30', onlyGen: 4, exclusiveNote: { heartgold: 'Exclusivo SoulSilver' } },
    ],
  },
  {
    familyId: 'fam-218',
    title: 'Slugma',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 218, name: 'Slugma', types: ['Fire'], era: 'sevii' },
      { pokemonId: 219, name: 'Magcargo', types: ['Fire', 'Rock'], era: 'sevii', evolvesFrom: 218, evolutionMethod: 'Nv. 38' },
    ],
  },
  {
    familyId: 'fam-220',
    title: 'Swinub',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 220, name: 'Swinub', types: ['Ice', 'Ground'], era: 'sevii' },
      { pokemonId: 221, name: 'Piloswine', types: ['Ice', 'Ground'], era: 'sevii', evolvesFrom: 220, evolutionMethod: 'Nv. 33' },
      { pokemonId: 473, name: 'Mamoswine', types: ['Ice', 'Ground'], era: 'johto', evolvesFrom: 221, evolutionMethod: 'Subir nível (AncientPower)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-222',
    title: 'Corsola',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 222, name: 'Corsola', types: ['Water', 'Rock'], era: 'sevii' },
    ],
  },
  {
    familyId: 'fam-223',
    title: 'Remoraid',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 223, name: 'Remoraid', types: ['Water'], era: 'sevii', exclusiveNote: { firered: 'Exclusivo LeafGreen' } },
      { pokemonId: 224, name: 'Octillery', types: ['Water'], era: 'sevii', evolvesFrom: 223, evolutionMethod: 'Nv. 25' },
    ],
  },
  {
    familyId: 'fam-225',
    title: 'Delibird',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 225, name: 'Delibird', types: ['Ice', 'Flying'], era: 'sevii', exclusiveNote: { leafgreen: 'Exclusivo FireRed', heartgold: 'Exclusivo SoulSilver' } },
    ],
  },
  {
    familyId: 'fam-226',
    title: 'Mantine',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 458, name: 'Mantyke', types: ['Water', 'Flying'], era: 'johto', onlyGen: 4 },
      { pokemonId: 226, name: 'Mantine', types: ['Water', 'Flying'], era: 'sevii', evolvesFrom: 458, evolutionMethod: 'Subir nível (Remoraid na equipe)', exclusiveNote: { firered: 'Exclusivo LeafGreen', soulsilver: 'Exclusivo HeartGold' } },
    ],
  },
  {
    familyId: 'fam-227',
    title: 'Skarmory',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 227, name: 'Skarmory', types: ['Steel', 'Flying'], era: 'sevii', exclusiveNote: { leafgreen: 'Exclusivo FireRed', heartgold: 'Exclusivo SoulSilver' } },
    ],
  },
  {
    familyId: 'fam-228',
    title: 'Houndour',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 228, name: 'Houndour', types: ['Dark', 'Fire'], era: 'johto', onlyGen: 4 },
      { pokemonId: 229, name: 'Houndoom', types: ['Dark', 'Fire'], era: 'johto', evolvesFrom: 228, evolutionMethod: 'Nv. 24', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-231',
    title: 'Phanpy',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 231, name: 'Phanpy', types: ['Ground'], era: 'sevii', exclusiveNote: { soulsilver: 'Exclusivo HeartGold (troca)' } },
      { pokemonId: 232, name: 'Donphan', types: ['Ground'], era: 'sevii', evolvesFrom: 231, evolutionMethod: 'Nv. 25', exclusiveNote: { soulsilver: 'Exclusivo HeartGold' } },
    ],
  },
  {
    familyId: 'fam-234',
    title: 'Stantler',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 234, name: 'Stantler', types: ['Normal'], era: 'johto', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-235',
    title: 'Smeargle',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 235, name: 'Smeargle', types: ['Normal'], era: 'johto', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-241',
    title: 'Miltank',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 241, name: 'Miltank', types: ['Normal'], era: 'johto', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-243',
    title: 'Raikou',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 243, name: 'Raikou', types: ['Electric'], era: 'sevii' },
    ],
  },
  {
    familyId: 'fam-244',
    title: 'Entei',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 244, name: 'Entei', types: ['Fire'], era: 'sevii' },
    ],
  },
  {
    familyId: 'fam-245',
    title: 'Suicune',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 245, name: 'Suicune', types: ['Water'], era: 'sevii' },
    ],
  },
  {
    familyId: 'fam-246',
    title: 'Larvitar',
    primaryEra: 'sevii',
    nodes: [
      { pokemonId: 246, name: 'Larvitar', types: ['Rock', 'Ground'], era: 'sevii' },
      { pokemonId: 247, name: 'Pupitar', types: ['Rock', 'Ground'], era: 'sevii', evolvesFrom: 246, evolutionMethod: 'Nv. 30' },
      { pokemonId: 248, name: 'Tyranitar', types: ['Rock', 'Dark'], era: 'sevii', evolvesFrom: 247, evolutionMethod: 'Nv. 55' },
    ],
  },
  {
    familyId: 'fam-249',
    title: 'Lugia',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 249, name: 'Lugia', types: ['Psychic', 'Flying'], era: 'johto', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-250',
    title: 'Ho-Oh',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 250, name: 'Ho-Oh', types: ['Fire', 'Flying'], era: 'johto', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-251',
    title: 'Celebi',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 251, name: 'Celebi', types: ['Psychic', 'Grass'], era: 'johto', onlyGen: 4 },
    ],
  },
  // HGSS Hoenn Swarm / Fossil / Post-game Extras
  {
    familyId: 'fam-302',
    title: 'Sableye',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 302, name: 'Sableye', types: ['Dark', 'Ghost'], era: 'hoenn', onlyGen: 4, exclusiveNote: { soulsilver: 'Exclusivo HeartGold', ruby: 'Exclusivo Sapphire (troca)' } },
    ],
  },
  {
    familyId: 'fam-303',
    title: 'Mawile',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 303, name: 'Mawile', types: ['Steel'], era: 'hoenn', onlyGen: 4, exclusiveNote: { heartgold: 'Exclusivo SoulSilver', sapphire: 'Exclusivo Ruby (troca)' } },
    ],
  },
  {
    familyId: 'fam-316',
    title: 'Gulpin',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 316, name: 'Gulpin', types: ['Poison'], era: 'hoenn', onlyGen: 4, exclusiveNote: { heartgold: 'Exclusivo SoulSilver' } },
      { pokemonId: 317, name: 'Swalot', types: ['Poison'], era: 'hoenn', evolvesFrom: 316, evolutionMethod: 'Nv. 26', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-343',
    title: 'Baltoy',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 343, name: 'Baltoy', types: ['Ground', 'Psychic'], era: 'hoenn', onlyGen: 4, exclusiveNote: { soulsilver: 'Exclusivo HeartGold' } },
      { pokemonId: 344, name: 'Claydol', types: ['Ground', 'Psychic'], era: 'hoenn', evolvesFrom: 343, evolutionMethod: 'Nv. 36', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-345',
    title: 'Lileep',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 345, name: 'Lileep', types: ['Rock', 'Grass'], era: 'hoenn', onlyGen: 4, exclusiveNote: { heartgold: 'Exclusivo SoulSilver' } },
      { pokemonId: 346, name: 'Cradily', types: ['Rock', 'Grass'], era: 'hoenn', evolvesFrom: 345, evolutionMethod: 'Nv. 40', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-347',
    title: 'Anorith',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 347, name: 'Anorith', types: ['Rock', 'Bug'], era: 'hoenn', onlyGen: 4, exclusiveNote: { soulsilver: 'Exclusivo HeartGold' } },
      { pokemonId: 348, name: 'Armaldo', types: ['Rock', 'Bug'], era: 'hoenn', evolvesFrom: 347, evolutionMethod: 'Nv. 40', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-380',
    title: 'Latias',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 380, name: 'Latias', types: ['Dragon', 'Psychic'], era: 'hoenn', onlyGen: 4, exclusiveNote: { heartgold: 'Exclusivo SoulSilver', ruby: 'Exclusivo Sapphire (sem Eon Ticket)' } },
    ],
  },
  {
    familyId: 'fam-381',
    title: 'Latios',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 381, name: 'Latios', types: ['Dragon', 'Psychic'], era: 'hoenn', onlyGen: 4, exclusiveNote: { soulsilver: 'Exclusivo HeartGold', sapphire: 'Exclusivo Ruby (sem Eon Ticket)' } },
    ],
  },
  {
    familyId: 'fam-382',
    title: 'Kyogre',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 382, name: 'Kyogre', types: ['Water'], era: 'hoenn', onlyGen: 4, exclusiveNote: { heartgold: 'Exclusivo SoulSilver', ruby: 'Exclusivo Sapphire (troca)' } },
    ],
  },
  {
    familyId: 'fam-383',
    title: 'Groudon',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 383, name: 'Groudon', types: ['Ground'], era: 'hoenn', onlyGen: 4, exclusiveNote: { soulsilver: 'Exclusivo HeartGold', sapphire: 'Exclusivo Ruby (troca)' } },
    ],
  },
  {
    familyId: 'fam-384',
    title: 'Rayquaza',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 384, name: 'Rayquaza', types: ['Dragon', 'Flying'], era: 'hoenn', onlyGen: 4 },
    ],
  },
  // HGSS Hoenn & Sinnoh (Presentes de Steven, Safari Zone, Hoenn/Sinnoh Sound)
  {
    familyId: 'fam-252',
    title: 'Treecko',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 252, name: 'Treecko', types: ['Grass'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 253, name: 'Grovyle', types: ['Grass'], era: 'hoenn', evolvesFrom: 252, evolutionMethod: 'Nv. 16', onlyGen: 4 },
      { pokemonId: 254, name: 'Sceptile', types: ['Grass'], era: 'hoenn', evolvesFrom: 253, evolutionMethod: 'Nv. 36', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-255',
    title: 'Torchic',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 255, name: 'Torchic', types: ['Fire'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 256, name: 'Combusken', types: ['Fire', 'Fighting'], era: 'hoenn', evolvesFrom: 255, evolutionMethod: 'Nv. 16', onlyGen: 4 },
      { pokemonId: 257, name: 'Blaziken', types: ['Fire', 'Fighting'], era: 'hoenn', evolvesFrom: 256, evolutionMethod: 'Nv. 36', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-258',
    title: 'Mudkip',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 258, name: 'Mudkip', types: ['Water'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 259, name: 'Marshtomp', types: ['Water', 'Ground'], era: 'hoenn', evolvesFrom: 258, evolutionMethod: 'Nv. 16', onlyGen: 4 },
      { pokemonId: 260, name: 'Swampert', types: ['Water', 'Ground'], era: 'hoenn', evolvesFrom: 259, evolutionMethod: 'Nv. 36', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-261',
    title: 'Poochyena',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 261, name: 'Poochyena', types: ['Dark'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 262, name: 'Mightyena', types: ['Dark'], era: 'hoenn', evolvesFrom: 261, evolutionMethod: 'Nv. 18', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-263',
    title: 'Zigzagoon',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 263, name: 'Zigzagoon', types: ['Normal'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 264, name: 'Linoone', types: ['Normal'], era: 'hoenn', evolvesFrom: 263, evolutionMethod: 'Nv. 20', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-265',
    title: 'Wurmple',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 265, name: 'Wurmple', types: ['Bug'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 266, name: 'Silcoon', types: ['Bug'], era: 'hoenn', evolvesFrom: 265, evolutionMethod: 'Nv. 7 (Personalidade)', onlyGen: 4 },
      { pokemonId: 267, name: 'Beautifly', types: ['Bug', 'Flying'], era: 'hoenn', evolvesFrom: 266, evolutionMethod: 'Nv. 10', onlyGen: 4 },
      { pokemonId: 268, name: 'Cascoon', types: ['Bug'], era: 'hoenn', evolvesFrom: 265, evolutionMethod: 'Nv. 7 (Personalidade)', onlyGen: 4 },
      { pokemonId: 269, name: 'Dustox', types: ['Bug', 'Poison'], era: 'hoenn', evolvesFrom: 268, evolutionMethod: 'Nv. 10', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-270',
    title: 'Lotad',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 270, name: 'Lotad', types: ['Water', 'Grass'], era: 'hoenn', onlyGen: 4, exclusiveNote: { ruby: 'Exclusivo Sapphire (troca)' } },
      { pokemonId: 271, name: 'Lombre', types: ['Water', 'Grass'], era: 'hoenn', evolvesFrom: 270, evolutionMethod: 'Nv. 14', onlyGen: 4, exclusiveNote: { ruby: 'Exclusivo Sapphire (troca)' } },
      { pokemonId: 272, name: 'Ludicolo', types: ['Water', 'Grass'], era: 'hoenn', evolvesFrom: 271, evolutionMethod: 'Water Stone', onlyGen: 4, exclusiveNote: { ruby: 'Exclusivo Sapphire (troca)' } },
    ],
  },
  {
    familyId: 'fam-273',
    title: 'Seedot',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 273, name: 'Seedot', types: ['Grass'], era: 'hoenn', onlyGen: 4, exclusiveNote: { sapphire: 'Exclusivo Ruby (troca)' } },
      { pokemonId: 274, name: 'Nuzleaf', types: ['Grass', 'Dark'], era: 'hoenn', evolvesFrom: 273, evolutionMethod: 'Nv. 14', onlyGen: 4, exclusiveNote: { sapphire: 'Exclusivo Ruby (troca)' } },
      { pokemonId: 275, name: 'Shiftry', types: ['Grass', 'Dark'], era: 'hoenn', evolvesFrom: 274, evolutionMethod: 'Leaf Stone', onlyGen: 4, exclusiveNote: { sapphire: 'Exclusivo Ruby (troca)' } },
    ],
  },
  {
    familyId: 'fam-276',
    title: 'Taillow',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 276, name: 'Taillow', types: ['Normal', 'Flying'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 277, name: 'Swellow', types: ['Normal', 'Flying'], era: 'hoenn', evolvesFrom: 276, evolutionMethod: 'Nv. 22', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-278',
    title: 'Wingull',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 278, name: 'Wingull', types: ['Water', 'Flying'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 279, name: 'Pelipper', types: ['Water', 'Flying'], era: 'hoenn', evolvesFrom: 278, evolutionMethod: 'Nv. 25', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-280',
    title: 'Ralts',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 280, name: 'Ralts', types: ['Psychic'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 281, name: 'Kirlia', types: ['Psychic'], era: 'hoenn', evolvesFrom: 280, evolutionMethod: 'Nv. 20', onlyGen: 4 },
      { pokemonId: 282, name: 'Gardevoir', types: ['Psychic'], era: 'hoenn', evolvesFrom: 281, evolutionMethod: 'Nv. 30', onlyGen: 4 },
      { pokemonId: 475, name: 'Gallade', types: ['Psychic', 'Fighting'], era: 'hoenn', evolvesFrom: 281, evolutionMethod: 'Dawn Stone (Macho)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-283',
    title: 'Surskit',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 283, name: 'Surskit', types: ['Bug', 'Water'], era: 'hoenn', onlyGen: 4, exclusiveNote: { emerald: 'Troca (Ruby/Sapphire)' } },
      { pokemonId: 284, name: 'Masquerain', types: ['Bug', 'Flying'], era: 'hoenn', evolvesFrom: 283, evolutionMethod: 'Nv. 22', onlyGen: 4, exclusiveNote: { emerald: 'Troca (Ruby/Sapphire)' } },
    ],
  },
  {
    familyId: 'fam-285',
    title: 'Shroomish',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 285, name: 'Shroomish', types: ['Grass'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 286, name: 'Breloom', types: ['Grass', 'Fighting'], era: 'hoenn', evolvesFrom: 285, evolutionMethod: 'Nv. 23', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-287',
    title: 'Slakoth',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 287, name: 'Slakoth', types: ['Normal'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 288, name: 'Vigoroth', types: ['Normal'], era: 'hoenn', evolvesFrom: 287, evolutionMethod: 'Nv. 18', onlyGen: 4 },
      { pokemonId: 289, name: 'Slaking', types: ['Normal'], era: 'hoenn', evolvesFrom: 288, evolutionMethod: 'Nv. 36', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-290',
    title: 'Nincada',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 290, name: 'Nincada', types: ['Bug', 'Ground'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 291, name: 'Ninjask', types: ['Bug', 'Flying'], era: 'hoenn', evolvesFrom: 290, evolutionMethod: 'Nv. 20', onlyGen: 4 },
      { pokemonId: 292, name: 'Shedinja', types: ['Bug', 'Ghost'], era: 'hoenn', evolvesFrom: 290, evolutionMethod: 'Nv. 20 (vaga no time)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-293',
    title: 'Whismur',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 293, name: 'Whismur', types: ['Normal'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 294, name: 'Loudred', types: ['Normal'], era: 'hoenn', evolvesFrom: 293, evolutionMethod: 'Nv. 20', onlyGen: 4 },
      { pokemonId: 295, name: 'Exploud', types: ['Normal'], era: 'hoenn', evolvesFrom: 294, evolutionMethod: 'Nv. 40', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-296',
    title: 'Makuhita',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 296, name: 'Makuhita', types: ['Fighting'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 297, name: 'Hariyama', types: ['Fighting'], era: 'hoenn', evolvesFrom: 296, evolutionMethod: 'Nv. 24', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-307',
    title: 'Meditite',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 307, name: 'Meditite', types: ['Fighting', 'Psychic'], era: 'hoenn', onlyGen: 4, exclusiveNote: { emerald: 'Troca (Ruby/Sapphire)' } },
      { pokemonId: 308, name: 'Medicham', types: ['Fighting', 'Psychic'], era: 'hoenn', evolvesFrom: 307, evolutionMethod: 'Nv. 37', onlyGen: 4, exclusiveNote: { emerald: 'Troca (Ruby/Sapphire)' } },
    ],
  },
  {
    familyId: 'fam-299',
    title: 'Nosepass',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 299, name: 'Nosepass', types: ['Rock'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 476, name: 'Probopass', types: ['Rock', 'Steel'], era: 'hoenn', evolvesFrom: 299, evolutionMethod: 'Mt. Coronet (DPPt)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-300',
    title: 'Skitty',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 300, name: 'Skitty', types: ['Normal'], era: 'hoenn', onlyGen: 3 },
      { pokemonId: 301, name: 'Delcatty', types: ['Normal'], era: 'hoenn', evolvesFrom: 300, evolutionMethod: 'Moon Stone', onlyGen: 3 },
    ],
  },
  {
    familyId: 'fam-304',
    title: 'Aron',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 304, name: 'Aron', types: ['Steel', 'Rock'], era: 'hoenn', onlyGen: 3 },
      { pokemonId: 305, name: 'Lairon', types: ['Steel', 'Rock'], era: 'hoenn', evolvesFrom: 304, evolutionMethod: 'Nv. 32', onlyGen: 3 },
      { pokemonId: 306, name: 'Aggron', types: ['Steel', 'Rock'], era: 'hoenn', evolvesFrom: 305, evolutionMethod: 'Nv. 42', onlyGen: 3 },
    ],
  },
  {
    familyId: 'fam-309',
    title: 'Electrike',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 309, name: 'Electrike', types: ['Electric'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 310, name: 'Manectric', types: ['Electric'], era: 'hoenn', evolvesFrom: 309, evolutionMethod: 'Nv. 26', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-311',
    title: 'Plusle',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 311, name: 'Plusle', types: ['Electric'], era: 'hoenn', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-312',
    title: 'Minun',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 312, name: 'Minun', types: ['Electric'], era: 'hoenn', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-313',
    title: 'Volbeat',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 313, name: 'Volbeat', types: ['Bug'], era: 'hoenn', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-314',
    title: 'Illumise',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 314, name: 'Illumise', types: ['Bug'], era: 'hoenn', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-315',
    title: 'Budew & Roselia',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 406, name: 'Budew', types: ['Grass', 'Poison'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 315, name: 'Roselia', types: ['Grass', 'Poison'], era: 'hoenn', evolvesFrom: 406, evolutionMethod: 'Felicidade (Dia)', onlyGen: 4, exclusiveNote: { emerald: 'Troca (Ruby/Sapphire)' } },
      { pokemonId: 407, name: 'Roserade', types: ['Grass', 'Poison'], era: 'hoenn', evolvesFrom: 315, evolutionMethod: 'Shiny Stone', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-318',
    title: 'Carvanha',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 318, name: 'Carvanha', types: ['Water', 'Dark'], era: 'hoenn', onlyGen: 3 },
      { pokemonId: 319, name: 'Sharpedo', types: ['Water', 'Dark'], era: 'hoenn', evolvesFrom: 318, evolutionMethod: 'Nv. 30', onlyGen: 3 },
    ],
  },
  {
    familyId: 'fam-320',
    title: 'Wailmer',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 320, name: 'Wailmer', types: ['Water'], era: 'hoenn', onlyGen: 3 },
      { pokemonId: 321, name: 'Wailord', types: ['Water'], era: 'hoenn', evolvesFrom: 320, evolutionMethod: 'Nv. 40', onlyGen: 3 },
    ],
  },
  {
    familyId: 'fam-322',
    title: 'Numel',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 322, name: 'Numel', types: ['Fire', 'Ground'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 323, name: 'Camerupt', types: ['Fire', 'Ground'], era: 'hoenn', evolvesFrom: 322, evolutionMethod: 'Nv. 33', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-324',
    title: 'Torkoal',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 324, name: 'Torkoal', types: ['Fire'], era: 'hoenn', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-325',
    title: 'Spoink',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 325, name: 'Spoink', types: ['Psychic'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 326, name: 'Grumpig', types: ['Psychic'], era: 'hoenn', evolvesFrom: 325, evolutionMethod: 'Nv. 32', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-327',
    title: 'Spinda',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 327, name: 'Spinda', types: ['Normal'], era: 'hoenn', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-328',
    title: 'Trapinch',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 328, name: 'Trapinch', types: ['Ground'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 329, name: 'Vibrava', types: ['Ground', 'Dragon'], era: 'hoenn', evolvesFrom: 328, evolutionMethod: 'Nv. 35', onlyGen: 4 },
      { pokemonId: 330, name: 'Flygon', types: ['Ground', 'Dragon'], era: 'hoenn', evolvesFrom: 329, evolutionMethod: 'Nv. 45', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-331',
    title: 'Cacnea',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 331, name: 'Cacnea', types: ['Grass'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 332, name: 'Cacturne', types: ['Grass', 'Dark'], era: 'hoenn', evolvesFrom: 331, evolutionMethod: 'Nv. 32', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-333',
    title: 'Swablu',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 333, name: 'Swablu', types: ['Normal', 'Flying'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 334, name: 'Altaria', types: ['Dragon', 'Flying'], era: 'hoenn', evolvesFrom: 333, evolutionMethod: 'Nv. 35', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-335',
    title: 'Zangoose',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 335, name: 'Zangoose', types: ['Normal'], era: 'hoenn', onlyGen: 4, exclusiveNote: { emerald: 'Troca (Pokémon Ruby)', sapphire: 'Exclusivo Ruby (troca)' } },
    ],
  },
  {
    familyId: 'fam-336',
    title: 'Seviper',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 336, name: 'Seviper', types: ['Poison'], era: 'hoenn', onlyGen: 4, exclusiveNote: { ruby: 'Exclusivo Sapphire (troca)' } },
    ],
  },
  {
    familyId: 'fam-337',
    title: 'Lunatone',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 337, name: 'Lunatone', types: ['Rock', 'Psychic'], era: 'hoenn', onlyGen: 4, exclusiveNote: { emerald: 'Troca (Pokémon Sapphire)', ruby: 'Exclusivo Sapphire (troca)' } },
    ],
  },
  {
    familyId: 'fam-338',
    title: 'Solrock',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 338, name: 'Solrock', types: ['Rock', 'Psychic'], era: 'hoenn', onlyGen: 4, exclusiveNote: { sapphire: 'Exclusivo Ruby (troca)' } },
    ],
  },
  {
    familyId: 'fam-339',
    title: 'Barboach',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 339, name: 'Barboach', types: ['Water', 'Ground'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 340, name: 'Whiscash', types: ['Water', 'Ground'], era: 'hoenn', evolvesFrom: 339, evolutionMethod: 'Nv. 30', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-341',
    title: 'Corphish',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 341, name: 'Corphish', types: ['Water'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 342, name: 'Crawdaunt', types: ['Water', 'Dark'], era: 'hoenn', evolvesFrom: 341, evolutionMethod: 'Nv. 30', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-349',
    title: 'Feebas',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 349, name: 'Feebas', types: ['Water'], era: 'hoenn', onlyGen: 3 },
      { pokemonId: 350, name: 'Milotic', types: ['Water'], era: 'hoenn', evolvesFrom: 349, evolutionMethod: 'Beleza máx. (Pokéblock)', onlyGen: 3 },
    ],
  },
  {
    familyId: 'fam-351',
    title: 'Castform',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 351, name: 'Castform', types: ['Normal'], era: 'hoenn', onlyGen: 3 },
    ],
  },
  {
    familyId: 'fam-352',
    title: 'Kecleon',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 352, name: 'Kecleon', types: ['Normal'], era: 'hoenn', onlyGen: 3 },
    ],
  },
  {
    familyId: 'fam-353',
    title: 'Shuppet',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 353, name: 'Shuppet', types: ['Ghost'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 354, name: 'Banette', types: ['Ghost'], era: 'hoenn', evolvesFrom: 353, evolutionMethod: 'Nv. 37', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-355',
    title: 'Duskull',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 355, name: 'Duskull', types: ['Ghost'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 356, name: 'Dusclops', types: ['Ghost'], era: 'hoenn', evolvesFrom: 355, evolutionMethod: 'Nv. 37', onlyGen: 4 },
      { pokemonId: 477, name: 'Dusknoir', types: ['Ghost'], era: 'hoenn', evolvesFrom: 356, evolutionMethod: 'Troca (Reaper Cloth)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-357',
    title: 'Tropius',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 357, name: 'Tropius', types: ['Grass', 'Flying'], era: 'hoenn', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-433',
    title: 'Chingling & Chimecho',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 433, name: 'Chingling', types: ['Psychic'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 358, name: 'Chimecho', types: ['Psychic'], era: 'hoenn', evolvesFrom: 433, evolutionMethod: 'Felicidade (Noite)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-359',
    title: 'Absol',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 359, name: 'Absol', types: ['Dark'], era: 'hoenn', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-361',
    title: 'Snorunt',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 361, name: 'Snorunt', types: ['Ice'], era: 'hoenn', onlyGen: 3 },
      { pokemonId: 362, name: 'Glalie', types: ['Ice'], era: 'hoenn', evolvesFrom: 361, evolutionMethod: 'Nv. 42', onlyGen: 3 },
    ],
  },
  {
    familyId: 'fam-363',
    title: 'Spheal',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 363, name: 'Spheal', types: ['Ice', 'Water'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 364, name: 'Sealeo', types: ['Ice', 'Water'], era: 'hoenn', evolvesFrom: 363, evolutionMethod: 'Nv. 32', onlyGen: 4 },
      { pokemonId: 365, name: 'Walrein', types: ['Ice', 'Water'], era: 'hoenn', evolvesFrom: 364, evolutionMethod: 'Nv. 44', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-366',
    title: 'Clamperl',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 366, name: 'Clamperl', types: ['Water'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 367, name: 'Huntail', types: ['Water'], era: 'hoenn', evolvesFrom: 366, evolutionMethod: 'Troca (DeepSeaTooth)', onlyGen: 4 },
      { pokemonId: 368, name: 'Gorebyss', types: ['Water'], era: 'hoenn', evolvesFrom: 366, evolutionMethod: 'Troca (DeepSeaScale)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-369',
    title: 'Relicanth',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 369, name: 'Relicanth', types: ['Water', 'Rock'], era: 'hoenn', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-370',
    title: 'Luvdisc',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 370, name: 'Luvdisc', types: ['Water'], era: 'hoenn', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-371',
    title: 'Bagon',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 371, name: 'Bagon', types: ['Dragon'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 372, name: 'Shelgon', types: ['Dragon'], era: 'hoenn', evolvesFrom: 371, evolutionMethod: 'Nv. 30', onlyGen: 4 },
      { pokemonId: 373, name: 'Salamence', types: ['Dragon', 'Flying'], era: 'hoenn', evolvesFrom: 372, evolutionMethod: 'Nv. 50', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-374',
    title: 'Beldum',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 374, name: 'Beldum', types: ['Steel', 'Psychic'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 375, name: 'Metang', types: ['Steel', 'Psychic'], era: 'hoenn', evolvesFrom: 374, evolutionMethod: 'Nv. 20', onlyGen: 4 },
      { pokemonId: 376, name: 'Metagross', types: ['Steel', 'Psychic'], era: 'hoenn', evolvesFrom: 375, evolutionMethod: 'Nv. 45', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-377',
    title: 'Regirock',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 377, name: 'Regirock', types: ['Rock'], era: 'hoenn', onlyGen: 3 },
    ],
  },
  {
    familyId: 'fam-378',
    title: 'Regice',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 378, name: 'Regice', types: ['Ice'], era: 'hoenn', onlyGen: 3 },
    ],
  },
  {
    familyId: 'fam-379',
    title: 'Registeel',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 379, name: 'Registeel', types: ['Steel'], era: 'hoenn', onlyGen: 3 },
    ],
  },
  {
    familyId: 'fam-385',
    title: 'Jirachi',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 385, name: 'Jirachi', types: ['Steel', 'Psychic'], era: 'hoenn', onlyGen: 3, exclusiveNote: { emerald: 'Evento / Mítico', ruby: 'Evento / Mítico', sapphire: 'Evento / Mítico' } },
    ],
  },
  {
    familyId: 'fam-386',
    title: 'Deoxys',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 386, name: 'Deoxys', types: ['Psychic'], era: 'hoenn', onlyGen: 3, exclusiveNote: { emerald: 'Evento (Birth Island)', ruby: 'Evento / Troca FRLG·E', sapphire: 'Evento / Troca FRLG·E' } },
    ],
  },
  {
    familyId: 'fam-396',
    title: 'Starly',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 396, name: 'Starly', types: ['Normal', 'Flying'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 397, name: 'Staravia', types: ['Normal', 'Flying'], era: 'hoenn', evolvesFrom: 396, evolutionMethod: 'Nv. 14', onlyGen: 4 },
      { pokemonId: 398, name: 'Staraptor', types: ['Normal', 'Flying'], era: 'hoenn', evolvesFrom: 397, evolutionMethod: 'Nv. 34', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-399',
    title: 'Bidoof',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 399, name: 'Bidoof', types: ['Normal'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 400, name: 'Bibarel', types: ['Normal', 'Water'], era: 'hoenn', evolvesFrom: 399, evolutionMethod: 'Nv. 15', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-401',
    title: 'Kricketot',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 401, name: 'Kricketot', types: ['Bug'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 402, name: 'Kricketune', types: ['Bug'], era: 'hoenn', evolvesFrom: 401, evolutionMethod: 'Nv. 10', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-403',
    title: 'Shinx',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 403, name: 'Shinx', types: ['Electric'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 404, name: 'Luxio', types: ['Electric'], era: 'hoenn', evolvesFrom: 403, evolutionMethod: 'Nv. 15', onlyGen: 4 },
      { pokemonId: 405, name: 'Luxray', types: ['Electric'], era: 'hoenn', evolvesFrom: 404, evolutionMethod: 'Nv. 30', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-412',
    title: 'Burmy',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 412, name: 'Burmy', types: ['Bug'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 413, name: 'Wormadam', types: ['Bug', 'Grass'], era: 'hoenn', evolvesFrom: 412, evolutionMethod: 'Nv. 20 (Fêmea)', onlyGen: 4 },
      { pokemonId: 414, name: 'Mothim', types: ['Bug', 'Flying'], era: 'hoenn', evolvesFrom: 412, evolutionMethod: 'Nv. 20 (Macho)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-415',
    title: 'Combee',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 415, name: 'Combee', types: ['Bug', 'Flying'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 416, name: 'Vespiquen', types: ['Bug', 'Flying'], era: 'hoenn', evolvesFrom: 415, evolutionMethod: 'Nv. 21 (Fêmea)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-417',
    title: 'Pachirisu',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 417, name: 'Pachirisu', types: ['Electric'], era: 'hoenn', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-418',
    title: 'Buizel',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 418, name: 'Buizel', types: ['Water'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 419, name: 'Floatzel', types: ['Water'], era: 'hoenn', evolvesFrom: 418, evolutionMethod: 'Nv. 26', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-420',
    title: 'Cherubi',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 420, name: 'Cherubi', types: ['Grass'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 421, name: 'Cherrim', types: ['Grass'], era: 'hoenn', evolvesFrom: 420, evolutionMethod: 'Nv. 25', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-427',
    title: 'Buneary',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 427, name: 'Buneary', types: ['Normal'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 428, name: 'Lopunny', types: ['Normal'], era: 'hoenn', evolvesFrom: 427, evolutionMethod: 'Felicidade', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-436',
    title: 'Bronzor',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 436, name: 'Bronzor', types: ['Steel', 'Psychic'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 437, name: 'Bronzong', types: ['Steel', 'Psychic'], era: 'hoenn', evolvesFrom: 436, evolutionMethod: 'Nv. 33', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-441',
    title: 'Chatot',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 441, name: 'Chatot', types: ['Normal', 'Flying'], era: 'hoenn', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-443',
    title: 'Gible',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 443, name: 'Gible', types: ['Dragon', 'Ground'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 444, name: 'Gabite', types: ['Dragon', 'Ground'], era: 'hoenn', evolvesFrom: 443, evolutionMethod: 'Nv. 24', onlyGen: 4 },
      { pokemonId: 445, name: 'Garchomp', types: ['Dragon', 'Ground'], era: 'hoenn', evolvesFrom: 444, evolutionMethod: 'Nv. 48', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-447',
    title: 'Riolu',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 447, name: 'Riolu', types: ['Fighting'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 448, name: 'Lucario', types: ['Fighting', 'Steel'], era: 'hoenn', evolvesFrom: 447, evolutionMethod: 'Felicidade (Dia)', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-449',
    title: 'Hippopotas',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 449, name: 'Hippopotas', types: ['Ground'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 450, name: 'Hippowdon', types: ['Ground'], era: 'hoenn', evolvesFrom: 449, evolutionMethod: 'Nv. 34', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-451',
    title: 'Skorupi',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 451, name: 'Skorupi', types: ['Poison', 'Bug'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 452, name: 'Drapion', types: ['Poison', 'Dark'], era: 'hoenn', evolvesFrom: 451, evolutionMethod: 'Nv. 40', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-453',
    title: 'Croagunk',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 453, name: 'Croagunk', types: ['Poison', 'Fighting'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 454, name: 'Toxicroak', types: ['Poison', 'Fighting'], era: 'hoenn', evolvesFrom: 453, evolutionMethod: 'Nv. 37', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-455',
    title: 'Carnivine',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 455, name: 'Carnivine', types: ['Grass'], era: 'hoenn', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-459',
    title: 'Snover',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 459, name: 'Snover', types: ['Grass', 'Ice'], era: 'hoenn', onlyGen: 4 },
      { pokemonId: 460, name: 'Abomasnow', types: ['Grass', 'Ice'], era: 'hoenn', evolvesFrom: 459, evolutionMethod: 'Nv. 40', onlyGen: 4 },
    ],
  },
];

// 202 Hoenn Regional Dex + Emerald Post-Game Safari Zone Johto / Battle Frontier / Birch Gift
const EMERALD_POKEDEX_IDS = new Set<number>([
  // Kanto in Hoenn Dex + Battle Frontier / Underpass
  25, 26, 27, 28, 37, 38, 39, 40, 41, 42, 43, 44, 45, 52, 53, 54, 55, 63, 64,
  65, 66, 67, 68, 72, 73, 74, 75, 76, 81, 82, 84, 85, 88, 89, 100, 101, 109,
  110, 111, 112, 116, 117, 118, 119, 120, 121, 127, 129, 130, 132,
  // Johto in Hoenn Dex + Post-Game Safari Zone / Birch Gift / Battle Frontier
  152, 153, 154, 155, 156, 157, 158, 159, 160, 163, 164, 165, 166, 167, 168,
  169, 170, 171, 172, 174, 177, 178, 179, 180, 181, 182, 183, 184, 185, 190,
  191, 192, 194, 195, 202, 203, 204, 205, 207, 209, 210, 213, 214, 216, 217,
  218, 219, 222, 223, 224, 227, 228, 229, 230, 231, 232, 234, 235, 241,
  // All Hoenn Gen 3 (#252..#386)
  ...Array.from({ length: 135 }, (_, idx) => 252 + idx),
]);

// Hoenn Regional Dex (#001..#202) in Ruby & Sapphire
const RUBY_SAPPHIRE_POKEDEX_IDS = new Set<number>([
  // Kanto in Hoenn Regional Dex (45)
  25, 26, 27, 28, 37, 38, 39, 40, 41, 42, 43, 44, 45, 54, 55, 63, 64, 65, 66,
  67, 68, 72, 73, 74, 75, 76, 81, 82, 84, 85, 88, 89, 100, 101, 109, 110, 111,
  112, 116, 117, 118, 119, 120, 121, 127, 129, 130,
  // Johto in Hoenn Regional Dex (22)
  169, 170, 171, 172, 174, 177, 178, 182, 183, 184, 202, 203, 214, 218, 219,
  222, 227, 230, 231, 232,
  // All Hoenn Gen 3 (#252..#386, including #298 Azurill & #360 Wynaut = 135)
  ...Array.from({ length: 135 }, (_, idx) => 252 + idx),
]);

// Exact 210 Pokémon in the Pokémon Platinum Sinnoh Regional Pokédex (#001–#210)
const PLATINUM_POKEDEX_IDS = new Set<number>([
  387, 388, 389, 390, 391, 392, 393, 394, 395, 396, 397, 398, 399, 400, 401,
  402, 403, 404, 405, 63, 64, 65, 129, 130, 406, 407, 315, 41, 42, 169, 74, 75,
  76, 95, 208, 408, 409, 410, 411, 66, 67, 68, 54, 55, 412, 413, 414, 265, 266,
  267, 268, 269, 415, 416, 417, 418, 419, 420, 421, 422, 423, 214, 190, 424,
  425, 426, 427, 428, 92, 93, 94, 200, 429, 198, 430, 431, 432, 118, 119, 339,
  340, 433, 358, 434, 435, 307, 308, 436, 437, 77, 78, 438, 185, 439, 122, 440,
  113, 242, 173, 35, 36, 441, 172, 25, 26, 163, 164, 442, 443, 444, 445, 446,
  143, 201, 447, 448, 194, 195, 278, 279, 203, 449, 450, 298, 183, 184, 451,
  452, 453, 454, 455, 223, 224, 456, 457, 72, 73, 349, 350, 458, 226, 459, 460,
  215, 461, 480, 481, 482, 483, 484, 490, 479, 207, 472, 299, 476, 280, 281,
  282, 475, 108, 463, 133, 134, 135, 136, 196, 197, 470, 471, 333, 334, 175,
  176, 468, 228, 229, 81, 82, 462, 114, 465, 193, 469, 357, 111, 112, 464, 355,
  356, 477, 137, 233, 474, 123, 212, 239, 125, 466, 240, 126, 467, 220, 221,
  473, 361, 362, 478, 359, 487,
]);

// Exact 151 Pokémon in the original Diamond & Pearl Sinnoh Regional Pokédex (#001–#151)
const DP_POKEDEX_IDS = new Set<number>(Array.from(PLATINUM_POKEDEX_IDS).slice(0, 151));

const PLATINUM_EXTRA_NODES_BY_FAMILY: Record<string, PokedexNode[]> = {
  'fam-133': [
    {
      pokemonId: 470,
      name: 'Leafeon',
      types: ['Grass'],
      era: 'sinnoh',
      evolvesFrom: 133,
      evolutionMethod: 'Pedra Musgo (Eterna Forest)',
      onlyGen: 4,
    },
    {
      pokemonId: 471,
      name: 'Glaceon',
      types: ['Ice'],
      era: 'sinnoh',
      evolvesFrom: 133,
      evolutionMethod: 'Pedra Gelo (Rota 217)',
      onlyGen: 4,
    },
  ],
  'fam-361': [
    {
      pokemonId: 478,
      name: 'Froslass',
      types: ['Ice', 'Ghost'],
      era: 'sinnoh',
      evolvesFrom: 361,
      evolutionMethod: 'Dawn Stone (Fêmea)',
      onlyGen: 4,
    },
  ],
};

const SINNOH_EXCLUSIVE_FAMILIES: PokedexFamily[] = [
  {
    familyId: 'fam-387',
    title: 'Turtwig (Inicial)',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 387, name: 'Turtwig', types: ['Grass'], era: 'sinnoh', onlyGen: 4 },
      { pokemonId: 388, name: 'Grotle', types: ['Grass'], era: 'sinnoh', evolvesFrom: 387, evolutionMethod: 'Nv. 18', onlyGen: 4 },
      { pokemonId: 389, name: 'Torterra', types: ['Grass', 'Ground'], era: 'sinnoh', evolvesFrom: 388, evolutionMethod: 'Nv. 32', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-390',
    title: 'Chimchar (Inicial)',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 390, name: 'Chimchar', types: ['Fire'], era: 'sinnoh', onlyGen: 4 },
      { pokemonId: 391, name: 'Monferno', types: ['Fire', 'Fighting'], era: 'sinnoh', evolvesFrom: 390, evolutionMethod: 'Nv. 14', onlyGen: 4 },
      { pokemonId: 392, name: 'Infernape', types: ['Fire', 'Fighting'], era: 'sinnoh', evolvesFrom: 391, evolutionMethod: 'Nv. 36', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-393',
    title: 'Piplup (Inicial)',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 393, name: 'Piplup', types: ['Water'], era: 'sinnoh', onlyGen: 4 },
      { pokemonId: 394, name: 'Prinplup', types: ['Water'], era: 'sinnoh', evolvesFrom: 393, evolutionMethod: 'Nv. 16', onlyGen: 4 },
      { pokemonId: 395, name: 'Empoleon', types: ['Water', 'Steel'], era: 'sinnoh', evolvesFrom: 394, evolutionMethod: 'Nv. 36', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-408',
    title: 'Cranidos (Fóssil)',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 408, name: 'Cranidos', types: ['Rock'], era: 'sinnoh', onlyGen: 4, exclusiveNote: { platinum: 'ID ímpar (Underground)' } },
      { pokemonId: 409, name: 'Rampardos', types: ['Rock'], era: 'sinnoh', evolvesFrom: 408, evolutionMethod: 'Nv. 30', onlyGen: 4, exclusiveNote: { platinum: 'ID ímpar' } },
    ],
  },
  {
    familyId: 'fam-410',
    title: 'Shieldon (Fóssil)',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 410, name: 'Shieldon', types: ['Rock', 'Steel'], era: 'sinnoh', onlyGen: 4, exclusiveNote: { platinum: 'ID par (Underground)' } },
      { pokemonId: 411, name: 'Bastiodon', types: ['Rock', 'Steel'], era: 'sinnoh', evolvesFrom: 410, evolutionMethod: 'Nv. 30', onlyGen: 4, exclusiveNote: { platinum: 'ID par' } },
    ],
  },
  {
    familyId: 'fam-422',
    title: 'Shellos',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 422, name: 'Shellos', types: ['Water'], era: 'sinnoh', onlyGen: 4 },
      { pokemonId: 423, name: 'Gastrodon', types: ['Water', 'Ground'], era: 'sinnoh', evolvesFrom: 422, evolutionMethod: 'Nv. 30', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-425',
    title: 'Drifloon',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 425, name: 'Drifloon', types: ['Ghost', 'Flying'], era: 'sinnoh', onlyGen: 4 },
      { pokemonId: 426, name: 'Drifblim', types: ['Ghost', 'Flying'], era: 'sinnoh', evolvesFrom: 425, evolutionMethod: 'Nv. 28', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-431',
    title: 'Glameow',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 431, name: 'Glameow', types: ['Normal'], era: 'sinnoh', onlyGen: 4, exclusiveNote: { platinum: 'Só troca (Pearl)' } },
      { pokemonId: 432, name: 'Purugly', types: ['Normal'], era: 'sinnoh', evolvesFrom: 431, evolutionMethod: 'Nv. 38', onlyGen: 4, exclusiveNote: { platinum: 'Só troca (Pearl)' } },
    ],
  },
  {
    familyId: 'fam-434',
    title: 'Stunky',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 434, name: 'Stunky', types: ['Poison', 'Dark'], era: 'sinnoh', onlyGen: 4, exclusiveNote: { platinum: 'Só troca (Diamond)' } },
      { pokemonId: 435, name: 'Skuntank', types: ['Poison', 'Dark'], era: 'sinnoh', evolvesFrom: 434, evolutionMethod: 'Nv. 34', onlyGen: 4, exclusiveNote: { platinum: 'Só troca (Diamond)' } },
    ],
  },
  {
    familyId: 'fam-442',
    title: 'Spiritomb',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 442, name: 'Spiritomb', types: ['Ghost', 'Dark'], era: 'sinnoh', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-456',
    title: 'Finneon',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 456, name: 'Finneon', types: ['Water'], era: 'sinnoh', onlyGen: 4 },
      { pokemonId: 457, name: 'Lumineon', types: ['Water'], era: 'sinnoh', evolvesFrom: 456, evolutionMethod: 'Nv. 31', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-479',
    title: 'Rotom',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 479, name: 'Rotom', types: ['Electric', 'Ghost'], era: 'sinnoh', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-480',
    title: 'Uxie',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 480, name: 'Uxie', types: ['Psychic'], era: 'sinnoh', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-481',
    title: 'Mesprit',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 481, name: 'Mesprit', types: ['Psychic'], era: 'sinnoh', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-482',
    title: 'Azelf',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 482, name: 'Azelf', types: ['Psychic'], era: 'sinnoh', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-483',
    title: 'Dialga',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 483, name: 'Dialga', types: ['Steel', 'Dragon'], era: 'sinnoh', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-484',
    title: 'Palkia',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 484, name: 'Palkia', types: ['Water', 'Dragon'], era: 'sinnoh', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-487',
    title: 'Giratina',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 487, name: 'Giratina', types: ['Ghost', 'Dragon'], era: 'sinnoh', onlyGen: 4 },
    ],
  },
  {
    familyId: 'fam-490',
    title: 'Manaphy',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 490, name: 'Manaphy', types: ['Water'], era: 'sinnoh', onlyGen: 4, exclusiveNote: { platinum: 'Evento / Livro Celestic' } },
    ],
  },
];

function stripMissingPreEvolutions(families: PokedexFamily[]): PokedexFamily[] {
  return families.map((family) => {
    const presentIds = new Set(family.nodes.map((n) => n.pokemonId));
    return {
      ...family,
      nodes: family.nodes.map((node) =>
        node.evolvesFrom && !presentIds.has(node.evolvesFrom)
          ? { ...node, evolvesFrom: undefined, evolutionMethod: undefined }
          : node
      ),
    };
  });
}

export function getPokedexFamiliesForGame(gameId: string): PokedexFamily[] {
  if (isRbyGame(gameId)) {
    const filtered = ALL_POKEDEX_FAMILIES.map((family) => {
      const filteredNodes = family.nodes.filter(
        (node) => node.pokemonId <= 151
      );
      return {
        ...family,
        nodes: filteredNodes,
      };
    }).filter((family) => family.nodes.length > 0);
    return stripMissingPreEvolutions(filtered);
  }

  if (isGoldSilverGame(gameId)) {
    const GS_GOLD_EXCLUSIVES = new Set([56, 57, 58, 59, 167, 168, 207, 216, 217, 226]);
    const GS_SILVER_EXCLUSIVES = new Set([37, 38, 52, 53, 165, 166, 225, 227, 231, 232]);
    const GS_UNOBTAINABLE = new Set([138, 139, 140, 141, 144, 145, 146, 150, 151, 251]);
    const filtered = ALL_POKEDEX_FAMILIES.map((family) => {
      const filteredNodes = family.nodes
        .filter((node) => node.pokemonId <= 251)
        .map((node) => {
          if (GS_GOLD_EXCLUSIVES.has(node.pokemonId)) {
            return {
              ...node,
              exclusiveNote: {
                ...node.exclusiveNote,
                gold: 'Exclusivo Gold',
                silver: 'Só troca (Gold)',
              },
            };
          }
          if (GS_SILVER_EXCLUSIVES.has(node.pokemonId)) {
            return {
              ...node,
              exclusiveNote: {
                ...node.exclusiveNote,
                gold: 'Só troca (Silver)',
                silver: 'Exclusivo Silver',
              },
            };
          }
          if (GS_UNOBTAINABLE.has(node.pokemonId)) {
            return {
              ...node,
              exclusiveNote: {
                ...node.exclusiveNote,
                gold: 'Troca R/B/Y ou evento',
                silver: 'Troca R/B/Y ou evento',
              },
            };
          }
          return node;
        });
      return {
        ...family,
        nodes: filteredNodes,
      };
    }).filter((family) => family.nodes.length > 0);
    return stripMissingPreEvolutions(filtered);
  }

  if (isCrystalGame(gameId)) {
    // Ausentes selvagens em Crystal (exigem troca de Gold/Silver ou R/B/Y/evento)
    const CRYSTAL_NEED_GS = new Set([
      37, 38, 56, 57, 179, 180, 181, 203, 223, 224,
    ]);
    const CRYSTAL_UNOBTAINABLE = new Set([
      138, 139, 140, 141, 144, 145, 146, 150, 151, 251,
    ]);
    const filtered = ALL_POKEDEX_FAMILIES.map((family) => {
      const filteredNodes = family.nodes
        .filter((node) => node.pokemonId <= 251)
        .map((node) => {
          if (CRYSTAL_NEED_GS.has(node.pokemonId)) {
            return {
              ...node,
              exclusiveNote: {
                ...node.exclusiveNote,
                crystal: 'Só troca (Gold/Silver)',
              },
            };
          }
          if (CRYSTAL_UNOBTAINABLE.has(node.pokemonId)) {
            return {
              ...node,
              exclusiveNote: {
                ...node.exclusiveNote,
                crystal: 'Troca R/B/Y ou evento',
              },
            };
          }
          return node;
        });
      return {
        ...family,
        nodes: filteredNodes,
      };
    }).filter((family) => family.nodes.length > 0);
    return stripMissingPreEvolutions(filtered);
  }

  if (isHgssGame(gameId)) {
    return ALL_POKEDEX_FAMILIES;
  }

  if (isEmeraldGame(gameId)) {
    const filtered = ALL_POKEDEX_FAMILIES.map((family) => {
      const filteredNodes = family.nodes.filter(
        (node) => node.pokemonId <= 386 && EMERALD_POKEDEX_IDS.has(node.pokemonId)
      );
      return {
        ...family,
        nodes: filteredNodes,
      };
    }).filter((family) => family.nodes.length > 0);
    return stripMissingPreEvolutions(filtered);
  }

  if (isRubySapphireGame(gameId)) {
    const filtered = ALL_POKEDEX_FAMILIES.map((family) => {
      const filteredNodes = family.nodes.filter(
        (node) =>
          node.pokemonId <= 386 && RUBY_SAPPHIRE_POKEDEX_IDS.has(node.pokemonId)
      );
      return {
        ...family,
        nodes: filteredNodes,
      };
    }).filter((family) => family.nodes.length > 0);
    return stripMissingPreEvolutions(filtered);
  }

  if (isDiamondPearlGame(gameId)) {
    const baseFamilies = ALL_POKEDEX_FAMILIES.map((family) => {
      const mergedNodes = family.nodes.filter((node) =>
        DP_POKEDEX_IDS.has(node.pokemonId)
      );
      if (mergedNodes.length === 0) return null;
      const markedNodes: PokedexNode[] = mergedNodes.map((node) => {
        if (node.pokemonId === 198 || node.pokemonId === 430) {
          return {
            ...node,
            exclusiveNote: {
              ...node.exclusiveNote,
              diamond: 'Exclusivo Diamond',
              pearl: 'Só troca (Diamond)',
            },
          };
        }
        if (node.pokemonId === 200 || node.pokemonId === 429) {
          return {
            ...node,
            exclusiveNote: {
              ...node.exclusiveNote,
              diamond: 'Só troca (Pearl)',
              pearl: 'Exclusivo Pearl',
            },
          };
        }
        return node;
      });
      return {
        ...family,
        nodes: markedNodes,
      };
    }).filter((fam): fam is PokedexFamily => fam !== null);

    const sinnohMarked = SINNOH_EXCLUSIVE_FAMILIES.map((family) => ({
      ...family,
      nodes: family.nodes
        .filter((node) => DP_POKEDEX_IDS.has(node.pokemonId))
        .map((node) => {
          if (node.pokemonId === 408 || node.pokemonId === 409) {
            return {
              ...node,
              exclusiveNote: {
                ...node.exclusiveNote,
                diamond: 'Exclusivo Diamond (Skull Fossil)',
                pearl: 'Só troca (Diamond)',
              },
            };
          }
          if (node.pokemonId === 410 || node.pokemonId === 411) {
            return {
              ...node,
              exclusiveNote: {
                ...node.exclusiveNote,
                diamond: 'Só troca (Pearl)',
                pearl: 'Exclusivo Pearl (Armor Fossil)',
              },
            };
          }
          if (node.pokemonId === 434 || node.pokemonId === 435) {
            return {
              ...node,
              exclusiveNote: {
                ...node.exclusiveNote,
                diamond: 'Exclusivo Diamond',
                pearl: 'Só troca (Diamond)',
              },
            };
          }
          if (node.pokemonId === 431 || node.pokemonId === 432) {
            return {
              ...node,
              exclusiveNote: {
                ...node.exclusiveNote,
                diamond: 'Só troca (Pearl)',
                pearl: 'Exclusivo Pearl',
              },
            };
          }
          if (node.pokemonId === 483) {
            return {
              ...node,
              exclusiveNote: {
                ...node.exclusiveNote,
                diamond: 'Mascote Spear Pillar',
                pearl: 'Livro Celestic / Troca',
              },
            };
          }
          if (node.pokemonId === 484) {
            return {
              ...node,
              exclusiveNote: {
                ...node.exclusiveNote,
                diamond: 'Livro Celestic / Troca',
                pearl: 'Mascote Spear Pillar',
              },
            };
          }
          if (node.pokemonId === 490) {
            return {
              ...node,
              exclusiveNote: {
                ...node.exclusiveNote,
                diamond: 'Evento / Livro Mansion',
                pearl: 'Evento / Livro Mansion',
              },
            };
          }
          return node;
        }),
    })).filter((fam) => fam.nodes.length > 0);

    return stripMissingPreEvolutions([
      ...sinnohMarked.slice(0, 3),
      ...baseFamilies,
      ...sinnohMarked.slice(3),
    ]);
  }

  if (isPlatinumGame(gameId)) {
    const baseFamilies = ALL_POKEDEX_FAMILIES.map((family) => {
      const extras = PLATINUM_EXTRA_NODES_BY_FAMILY[family.familyId] ?? [];
      const mergedNodes = [...family.nodes, ...extras].filter((node) =>
        PLATINUM_POKEDEX_IDS.has(node.pokemonId)
      );
      if (mergedNodes.length === 0) return null;
      const markedNodes: PokedexNode[] = mergedNodes.map((node) => {
        if (node.pokemonId === 198 || node.pokemonId === 430) {
          return {
            ...node,
            exclusiveNote: {
              ...node.exclusiveNote,
              platinum: 'Só troca (Diamond/HGSS)',
            },
          };
        }
        if (node.pokemonId === 200 || node.pokemonId === 429) {
          return {
            ...node,
            exclusiveNote: {
              ...node.exclusiveNote,
              platinum: 'Só troca (Pearl/HGSS)',
            },
          };
        }
        return node;
      });
      return {
        ...family,
        nodes: markedNodes,
      };
    }).filter((fam): fam is PokedexFamily => fam !== null);

    return stripMissingPreEvolutions([
      ...SINNOH_EXCLUSIVE_FAMILIES.slice(0, 3),
      ...baseFamilies,
      ...SINNOH_EXCLUSIVE_FAMILIES.slice(3),
    ]);
  }

  if (isBlackWhiteGame(gameId)) {
    return UNOVA_POKEDEX_FAMILIES;
  }

  if (isBlackWhite2Game(gameId)) {
    return B2W2_POKEDEX_FAMILIES;
  }

  if (isXyGame(gameId)) {
    return KALOS_POKEDEX_FAMILIES;
  }

  if (isOrasGame(gameId)) {
    return ORAS_HOENN_POKEDEX_FAMILIES;
  }

  if (isSunMoonGame(gameId)) {
    return ALOLA_POKEDEX_FAMILIES;
  }

  if (isUltraSunMoonGame(gameId)) {
    return USUM_ALOLA_POKEDEX_FAMILIES;
  }

  if (isLetsGoGame(gameId)) {
    return LETS_GO_POKEDEX_FAMILIES;
  }

  if (isSwordShieldGame(gameId)) {
    return GALAR_POKEDEX_FAMILIES;
  }

  if (isBdspGame(gameId)) {
    return BDSP_POKEDEX_FAMILIES;
  }

  if (isLegendsArceusGame(gameId)) {
    return HISUI_POKEDEX_FAMILIES;
  }

  if (isScarletVioletGame(gameId)) {
    return PALDEA_POKEDEX_FAMILIES;
  }

  if (isLegendsZaGame(gameId)) {
    return LUMIOSE_POKEDEX_FAMILIES;
  }

  const maxGen = 3;
  return ALL_POKEDEX_FAMILIES.map((family) => {
    const filteredNodes = family.nodes.filter(
      (node) => !node.onlyGen || node.onlyGen <= maxGen
    );
    return {
      ...family,
      nodes: filteredNodes,
    };
  }).filter((family) => family.nodes.length > 0);
}

export function getPokedexNodesForGame(gameId: string): PokedexNode[] {
  return getPokedexFamiliesForGame(gameId).flatMap((fam) => fam.nodes);
}

export function getNodeExclusivityNote(
  node: PokedexNode,
  gameId: string
): string | null {
  if (!node.exclusiveNote) return null;
  if (gameId === 'red') return node.exclusiveNote.red ?? null;
  if (gameId === 'blue') return node.exclusiveNote.blue ?? null;
  if (gameId === 'yellow') return node.exclusiveNote.yellow ?? null;
  if (gameId === 'firered') return node.exclusiveNote.firered ?? null;
  if (gameId === 'leafgreen') return node.exclusiveNote.leafgreen ?? null;
  if (gameId === 'gold') return node.exclusiveNote.gold ?? null;
  if (gameId === 'silver') return node.exclusiveNote.silver ?? null;
  if (gameId === 'crystal') return node.exclusiveNote.crystal ?? null;
  if (gameId === 'heartgold') return node.exclusiveNote.heartgold ?? null;
  if (gameId === 'soulsilver') return node.exclusiveNote.soulsilver ?? null;
  if (gameId === 'ruby') return node.exclusiveNote.ruby ?? null;
  if (gameId === 'sapphire') return node.exclusiveNote.sapphire ?? null;
  if (gameId === 'emerald') return node.exclusiveNote.emerald ?? null;
  if (gameId === 'diamond') return node.exclusiveNote.diamond ?? null;
  if (gameId === 'pearl') return node.exclusiveNote.pearl ?? null;
  if (gameId === 'platinum') return node.exclusiveNote.platinum ?? null;
  if (gameId === 'black') return node.exclusiveNote.black ?? null;
  if (gameId === 'white') return node.exclusiveNote.white ?? null;
  if (gameId === 'black2') return node.exclusiveNote.black2 ?? null;
  if (gameId === 'white2') return node.exclusiveNote.white2 ?? null;
  if (gameId === 'x') return node.exclusiveNote.x ?? null;
  if (gameId === 'y') return node.exclusiveNote.y ?? null;
  if (gameId === 'omegaruby') return node.exclusiveNote.omegaruby ?? null;
  if (gameId === 'alphasapphire') return node.exclusiveNote.alphasapphire ?? null;
  if (gameId === 'sun') return node.exclusiveNote.sun ?? null;
  if (gameId === 'moon') return node.exclusiveNote.moon ?? null;
  if (gameId === 'ultrasun') return node.exclusiveNote.ultrasun ?? null;
  if (gameId === 'ultramoon') return node.exclusiveNote.ultramoon ?? null;
  if (gameId === 'letsgopikachu') return node.exclusiveNote.letsgopikachu ?? null;
  if (gameId === 'letsgoeevee') return node.exclusiveNote.letsgoeevee ?? null;
  if (gameId === 'sword') return node.exclusiveNote.sword ?? null;
  if (gameId === 'shield') return node.exclusiveNote.shield ?? null;
  if (gameId === 'brilliantdiamond') return node.exclusiveNote.brilliantdiamond ?? null;
  if (gameId === 'shiningpearl') return node.exclusiveNote.shiningpearl ?? null;
  if (gameId === 'scarlet') return node.exclusiveNote.scarlet ?? null;
  if (gameId === 'violet') return node.exclusiveNote.violet ?? null;
  return null;
}
