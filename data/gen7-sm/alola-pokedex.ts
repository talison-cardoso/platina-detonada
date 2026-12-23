import { PokedexFamily } from '@/data/pokedex-data';

export const ALOLA_POKEDEX_FAMILIES: PokedexFamily[] = [
  {
    familyId: "sm-fam-722",
    title: "Rowlet",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 722, name: "Rowlet", types: ['Grass', 'Flying'], era: "alola-melemele" },
      { pokemonId: 723, name: "Dartrix", types: ['Grass', 'Flying'], era: "alola-melemele", evolvesFrom: 722 },
      { pokemonId: 724, name: "Decidueye", types: ['Grass', 'Ghost'], era: "alola-melemele", evolvesFrom: 723 },
    ],
  },
  {
    familyId: "sm-fam-725",
    title: "Litten",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 725, name: "Litten", types: ['Fire'], era: "alola-melemele" },
      { pokemonId: 726, name: "Torracat", types: ['Fire'], era: "alola-melemele", evolvesFrom: 725 },
      { pokemonId: 727, name: "Incineroar", types: ['Fire', 'Dark'], era: "alola-melemele", evolvesFrom: 726 },
    ],
  },
  {
    familyId: "sm-fam-728",
    title: "Popplio",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 728, name: "Popplio", types: ['Water'], era: "alola-melemele" },
      { pokemonId: 729, name: "Brionne", types: ['Water'], era: "alola-melemele", evolvesFrom: 728 },
      { pokemonId: 730, name: "Primarina", types: ['Water', 'Fairy'], era: "alola-melemele", evolvesFrom: 729 },
    ],
  },
  {
    familyId: "sm-fam-731",
    title: "Pikipek",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 731, name: "Pikipek", types: ['Normal', 'Flying'], era: "alola-melemele" },
      { pokemonId: 732, name: "Trumbeak", types: ['Normal', 'Flying'], era: "alola-melemele", evolvesFrom: 731 },
      { pokemonId: 733, name: "Toucannon", types: ['Normal', 'Flying'], era: "alola-melemele", evolvesFrom: 732 },
    ],
  },
  {
    familyId: "sm-fam-734",
    title: "Yungoos",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 734, name: "Yungoos", types: ['Normal'], era: "alola-melemele" },
      { pokemonId: 735, name: "Gumshoos", types: ['Normal'], era: "alola-melemele", evolvesFrom: 734 },
    ],
  },
  {
    familyId: "sm-fam-19",
    title: "Rattata",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 19, name: "Rattata", types: ['Normal'], era: "alola-melemele" },
      { pokemonId: 20, name: "Raticate", types: ['Normal'], era: "alola-melemele", evolvesFrom: 19 },
    ],
  },
  {
    familyId: "sm-fam-10",
    title: "Caterpie",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 10, name: "Caterpie", types: ['Bug'], era: "alola-melemele" },
      { pokemonId: 11, name: "Metapod", types: ['Bug'], era: "alola-melemele", evolvesFrom: 10 },
      { pokemonId: 12, name: "Butterfree", types: ['Bug', 'Flying'], era: "alola-melemele", evolvesFrom: 11 },
    ],
  },
  {
    familyId: "sm-fam-165",
    title: "Ledyba",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 165, name: "Ledyba", types: ['Bug', 'Flying'], era: "alola-melemele" },
      { pokemonId: 166, name: "Ledian", types: ['Bug', 'Flying'], era: "alola-melemele", evolvesFrom: 165 },
    ],
  },
  {
    familyId: "sm-fam-167",
    title: "Spinarak",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 167, name: "Spinarak", types: ['Bug', 'Poison'], era: "alola-melemele" },
      { pokemonId: 168, name: "Ariados", types: ['Bug', 'Poison'], era: "alola-melemele", evolvesFrom: 167 },
    ],
  },
  {
    familyId: "sm-fam-172",
    title: "Pichu",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 172, name: "Pichu", types: ['Electric'], era: "alola-melemele" },
      { pokemonId: 25, name: "Pikachu", types: ['Electric'], era: "alola-melemele", evolvesFrom: 172 },
      { pokemonId: 26, name: "Raichu", types: ['Electric'], era: "alola-melemele", evolvesFrom: 25 },
    ],
  },
  {
    familyId: "sm-fam-736",
    title: "Grubbin",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 736, name: "Grubbin", types: ['Bug'], era: "alola-melemele" },
      { pokemonId: 737, name: "Charjabug", types: ['Bug', 'Electric'], era: "alola-melemele", evolvesFrom: 736 },
      { pokemonId: 738, name: "Vikavolt", types: ['Bug', 'Electric'], era: "alola-melemele", evolvesFrom: 737 },
    ],
  },
  {
    familyId: "sm-fam-438",
    title: "Bonsly",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 438, name: "Bonsly", types: ['Rock'], era: "alola-melemele" },
      { pokemonId: 185, name: "Sudowoodo", types: ['Rock'], era: "alola-melemele", evolvesFrom: 438 },
    ],
  },
  {
    familyId: "sm-fam-440",
    title: "Happiny",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 440, name: "Happiny", types: ['Normal'], era: "alola-melemele" },
      { pokemonId: 113, name: "Chansey", types: ['Normal'], era: "alola-melemele", evolvesFrom: 440 },
      { pokemonId: 242, name: "Blissey", types: ['Normal'], era: "alola-melemele", evolvesFrom: 113 },
    ],
  },
  {
    familyId: "sm-fam-446",
    title: "Munchlax",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 446, name: "Munchlax", types: ['Normal'], era: "alola-melemele" },
      { pokemonId: 143, name: "Snorlax", types: ['Normal'], era: "alola-melemele", evolvesFrom: 446 },
    ],
  },
  {
    familyId: "sm-fam-79",
    title: "Slowpoke",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 79, name: "Slowpoke", types: ['Water', 'Psychic'], era: "alola-melemele" },
      { pokemonId: 80, name: "Slowbro", types: ['Water', 'Psychic'], era: "alola-melemele", evolvesFrom: 79 },
      { pokemonId: 199, name: "Slowking", types: ['Water', 'Psychic'], era: "alola-melemele", evolvesFrom: 79 },
    ],
  },
  {
    familyId: "sm-fam-278",
    title: "Wingull",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 278, name: "Wingull", types: ['Water', 'Flying'], era: "alola-melemele" },
      { pokemonId: 279, name: "Pelipper", types: ['Water', 'Flying'], era: "alola-melemele", evolvesFrom: 278 },
    ],
  },
  {
    familyId: "sm-fam-63",
    title: "Abra",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 63, name: "Abra", types: ['Psychic'], era: "alola-melemele" },
      { pokemonId: 64, name: "Kadabra", types: ['Psychic'], era: "alola-melemele", evolvesFrom: 63 },
      { pokemonId: 65, name: "Alakazam", types: ['Psychic'], era: "alola-melemele", evolvesFrom: 64 },
    ],
  },
  {
    familyId: "sm-fam-52",
    title: "Meowth",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 52, name: "Meowth", types: ['Normal'], era: "alola-melemele" },
      { pokemonId: 53, name: "Persian", types: ['Normal'], era: "alola-melemele", evolvesFrom: 52 },
    ],
  },
  {
    familyId: "sm-fam-81",
    title: "Magnemite",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 81, name: "Magnemite", types: ['Electric', 'Steel'], era: "alola-melemele" },
      { pokemonId: 82, name: "Magneton", types: ['Electric', 'Steel'], era: "alola-melemele", evolvesFrom: 81 },
      { pokemonId: 462, name: "Magnezone", types: ['Electric', 'Steel'], era: "alola-melemele", evolvesFrom: 82 },
    ],
  },
  {
    familyId: "sm-fam-88",
    title: "Grimer",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 88, name: "Grimer", types: ['Poison'], era: "alola-melemele" },
      { pokemonId: 89, name: "Muk", types: ['Poison'], era: "alola-melemele", evolvesFrom: 88 },
    ],
  },
  {
    familyId: "sm-fam-58",
    title: "Growlithe",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 58, name: "Growlithe", types: ['Fire'], era: "alola-melemele" },
      { pokemonId: 59, name: "Arcanine", types: ['Fire'], era: "alola-melemele", evolvesFrom: 58 },
    ],
  },
  {
    familyId: "sm-fam-96",
    title: "Drowzee",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 96, name: "Drowzee", types: ['Psychic'], era: "alola-melemele" },
      { pokemonId: 97, name: "Hypno", types: ['Psychic'], era: "alola-melemele", evolvesFrom: 96 },
    ],
  },
  {
    familyId: "sm-fam-296",
    title: "Makuhita",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 296, name: "Makuhita", types: ['Fighting'], era: "alola-melemele" },
      { pokemonId: 297, name: "Hariyama", types: ['Fighting'], era: "alola-melemele", evolvesFrom: 296 },
    ],
  },
  {
    familyId: "sm-fam-235",
    title: "Smeargle",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 235, name: "Smeargle", types: ['Normal'], era: "alola-melemele" },
    ],
  },
  {
    familyId: "sm-fam-739",
    title: "Crabrawler",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 739, name: "Crabrawler", types: ['Fighting'], era: "alola-melemele" },
      { pokemonId: 740, name: "Crabominable", types: ['Fighting', 'Ice'], era: "alola-melemele", evolvesFrom: 739 },
    ],
  },
  {
    familyId: "sm-fam-92",
    title: "Gastly",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 92, name: "Gastly", types: ['Ghost', 'Poison'], era: "alola-melemele" },
      { pokemonId: 93, name: "Haunter", types: ['Ghost', 'Poison'], era: "alola-melemele", evolvesFrom: 92 },
      { pokemonId: 94, name: "Gengar", types: ['Ghost', 'Poison'], era: "alola-melemele", evolvesFrom: 93 },
    ],
  },
  {
    familyId: "sm-fam-425",
    title: "Drifloon",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 425, name: "Drifloon", types: ['Ghost', 'Flying'], era: "alola-melemele" },
      { pokemonId: 426, name: "Drifblim", types: ['Ghost', 'Flying'], era: "alola-melemele", evolvesFrom: 425 },
    ],
  },
  {
    familyId: "sm-fam-200",
    title: "Misdreavus",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 200, name: "Misdreavus", types: ['Ghost'], era: "alola-melemele" },
      { pokemonId: 429, name: "Mismagius", types: ['Ghost'], era: "alola-melemele", evolvesFrom: 200 },
    ],
  },
  {
    familyId: "sm-fam-41",
    title: "Zubat",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 41, name: "Zubat", types: ['Poison', 'Flying'], era: "alola-melemele" },
      { pokemonId: 42, name: "Golbat", types: ['Poison', 'Flying'], era: "alola-melemele", evolvesFrom: 41 },
      { pokemonId: 169, name: "Crobat", types: ['Poison', 'Flying'], era: "alola-melemele", evolvesFrom: 42 },
    ],
  },
  {
    familyId: "sm-fam-50",
    title: "Diglett",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 50, name: "Diglett", types: ['Ground'], era: "alola-melemele" },
      { pokemonId: 51, name: "Dugtrio", types: ['Ground'], era: "alola-melemele", evolvesFrom: 50 },
    ],
  },
  {
    familyId: "sm-fam-21",
    title: "Spearow",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 21, name: "Spearow", types: ['Normal', 'Flying'], era: "alola-melemele" },
      { pokemonId: 22, name: "Fearow", types: ['Normal', 'Flying'], era: "alola-melemele", evolvesFrom: 21 },
    ],
  },
  {
    familyId: "sm-fam-627",
    title: "Rufflet",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 627, name: "Rufflet", types: ['Normal', 'Flying'], era: "alola-melemele" },
      { pokemonId: 628, name: "Braviary", types: ['Normal', 'Flying'], era: "alola-melemele", evolvesFrom: 627 },
    ],
  },
  {
    familyId: "sm-fam-629",
    title: "Vullaby",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 629, name: "Vullaby", types: ['Dark', 'Flying'], era: "alola-melemele" },
      { pokemonId: 630, name: "Mandibuzz", types: ['Dark', 'Flying'], era: "alola-melemele", evolvesFrom: 629 },
    ],
  },
  {
    familyId: "sm-fam-56",
    title: "Mankey",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 56, name: "Mankey", types: ['Fighting'], era: "alola-melemele" },
      { pokemonId: 57, name: "Primeape", types: ['Fighting'], era: "alola-melemele", evolvesFrom: 56 },
    ],
  },
  {
    familyId: "sm-fam-225",
    title: "Delibird",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 225, name: "Delibird", types: ['Ice', 'Flying'], era: "alola-melemele" },
    ],
  },
  {
    familyId: "sm-fam-741",
    title: "Oricorio",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 741, name: "Oricorio", types: ['Fire', 'Flying'], era: "alola-melemele" },
    ],
  },
  {
    familyId: "sm-fam-742",
    title: "Cutiefly",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 742, name: "Cutiefly", types: ['Bug', 'Fairy'], era: "alola-melemele" },
      { pokemonId: 743, name: "Ribombee", types: ['Bug', 'Fairy'], era: "alola-melemele", evolvesFrom: 742 },
    ],
  },
  {
    familyId: "sm-fam-548",
    title: "Petilil",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 548, name: "Petilil", types: ['Grass'], era: "alola-melemele" },
      { pokemonId: 549, name: "Lilligant", types: ['Grass'], era: "alola-melemele", evolvesFrom: 548 },
    ],
  },
  {
    familyId: "sm-fam-546",
    title: "Cottonee",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 546, name: "Cottonee", types: ['Grass', 'Fairy'], era: "alola-melemele" },
      { pokemonId: 547, name: "Whimsicott", types: ['Grass', 'Fairy'], era: "alola-melemele", evolvesFrom: 546 },
    ],
  },
  {
    familyId: "sm-fam-54",
    title: "Psyduck",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 54, name: "Psyduck", types: ['Water'], era: "alola-melemele" },
      { pokemonId: 55, name: "Golduck", types: ['Water'], era: "alola-melemele", evolvesFrom: 54 },
    ],
  },
  {
    familyId: "sm-fam-129",
    title: "Magikarp",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 129, name: "Magikarp", types: ['Water'], era: "alola-melemele" },
      { pokemonId: 130, name: "Gyarados", types: ['Water', 'Flying'], era: "alola-melemele", evolvesFrom: 129 },
    ],
  },
  {
    familyId: "sm-fam-339",
    title: "Barboach",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 339, name: "Barboach", types: ['Water', 'Ground'], era: "alola-melemele" },
      { pokemonId: 340, name: "Whiscash", types: ['Water', 'Ground'], era: "alola-melemele", evolvesFrom: 339 },
    ],
  },
  {
    familyId: "sm-fam-66",
    title: "Machop",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 66, name: "Machop", types: ['Fighting'], era: "alola-melemele" },
      { pokemonId: 67, name: "Machoke", types: ['Fighting'], era: "alola-melemele", evolvesFrom: 66 },
      { pokemonId: 68, name: "Machamp", types: ['Fighting'], era: "alola-melemele", evolvesFrom: 67 },
    ],
  },
  {
    familyId: "sm-fam-524",
    title: "Roggenrola",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 524, name: "Roggenrola", types: ['Rock'], era: "alola-melemele" },
      { pokemonId: 525, name: "Boldore", types: ['Rock'], era: "alola-melemele", evolvesFrom: 524 },
      { pokemonId: 526, name: "Gigalith", types: ['Rock'], era: "alola-melemele", evolvesFrom: 525 },
    ],
  },
  {
    familyId: "sm-fam-703",
    title: "Carbink",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 703, name: "Carbink", types: ['Rock', 'Fairy'], era: "alola-melemele" },
    ],
  },
  {
    familyId: "sm-fam-302",
    title: "Sableye",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 302, name: "Sableye", types: ['Dark', 'Ghost'], era: "alola-melemele" },
    ],
  },
  {
    familyId: "sm-fam-744",
    title: "Rockruff",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 744, name: "Rockruff", types: ['Rock'], era: "alola-melemele" },
      { pokemonId: 745, name: "Lycanroc", types: ['Rock'], era: "alola-melemele", evolvesFrom: 744, exclusiveNote: {"sun":"Forma Midday de dia em Pokémon Sun","moon":"Forma Midnight à noite em Pokémon Moon"} },
    ],
  },
  {
    familyId: "sm-fam-327",
    title: "Spinda",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 327, name: "Spinda", types: ['Normal'], era: "alola-melemele" },
    ],
  },
  {
    familyId: "sm-fam-72",
    title: "Tentacool",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 72, name: "Tentacool", types: ['Water', 'Poison'], era: "alola-melemele" },
      { pokemonId: 73, name: "Tentacruel", types: ['Water', 'Poison'], era: "alola-melemele", evolvesFrom: 72 },
    ],
  },
  {
    familyId: "sm-fam-456",
    title: "Finneon",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 456, name: "Finneon", types: ['Water'], era: "alola-melemele" },
      { pokemonId: 457, name: "Lumineon", types: ['Water'], era: "alola-melemele", evolvesFrom: 456 },
    ],
  },
  {
    familyId: "sm-fam-746",
    title: "Wishiwashi",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 746, name: "Wishiwashi", types: ['Water'], era: "alola-melemele" },
    ],
  },
  {
    familyId: "sm-fam-370",
    title: "Luvdisc",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 370, name: "Luvdisc", types: ['Water'], era: "alola-melemele" },
    ],
  },
  {
    familyId: "sm-fam-222",
    title: "Corsola",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 222, name: "Corsola", types: ['Water', 'Rock'], era: "alola-melemele" },
    ],
  },
  {
    familyId: "sm-fam-747",
    title: "Mareanie",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 747, name: "Mareanie", types: ['Poison', 'Water'], era: "alola-melemele" },
      { pokemonId: 748, name: "Toxapex", types: ['Poison', 'Water'], era: "alola-melemele", evolvesFrom: 747 },
    ],
  },
  {
    familyId: "sm-fam-90",
    title: "Shellder",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 90, name: "Shellder", types: ['Water'], era: "alola-melemele" },
      { pokemonId: 91, name: "Cloyster", types: ['Water', 'Ice'], era: "alola-melemele", evolvesFrom: 90 },
    ],
  },
  {
    familyId: "sm-fam-371",
    title: "Bagon",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 371, name: "Bagon", types: ['Dragon'], era: "alola-melemele" },
      { pokemonId: 372, name: "Shelgon", types: ['Dragon'], era: "alola-melemele", evolvesFrom: 371 },
      { pokemonId: 373, name: "Salamence", types: ['Dragon', 'Flying'], era: "alola-melemele", evolvesFrom: 372 },
    ],
  },
  {
    familyId: "sm-fam-506",
    title: "Lillipup",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 506, name: "Lillipup", types: ['Normal'], era: "alola-akala" },
      { pokemonId: 507, name: "Herdier", types: ['Normal'], era: "alola-akala", evolvesFrom: 506 },
      { pokemonId: 508, name: "Stoutland", types: ['Normal'], era: "alola-akala", evolvesFrom: 507 },
    ],
  },
  {
    familyId: "sm-fam-133",
    title: "Eevee",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 133, name: "Eevee", types: ['Normal'], era: "alola-akala" },
      { pokemonId: 134, name: "Vaporeon", types: ['Water'], era: "alola-akala", evolvesFrom: 133 },
      { pokemonId: 135, name: "Jolteon", types: ['Electric'], era: "alola-akala", evolvesFrom: 133 },
      { pokemonId: 136, name: "Flareon", types: ['Fire'], era: "alola-akala", evolvesFrom: 133 },
      { pokemonId: 196, name: "Espeon", types: ['Psychic'], era: "alola-akala", evolvesFrom: 133 },
      { pokemonId: 197, name: "Umbreon", types: ['Dark'], era: "alola-akala", evolvesFrom: 133 },
      { pokemonId: 470, name: "Leafeon", types: ['Grass'], era: "alola-akala", evolvesFrom: 133 },
      { pokemonId: 471, name: "Glaceon", types: ['Ice'], era: "alola-akala", evolvesFrom: 133 },
      { pokemonId: 700, name: "Sylveon", types: ['Fairy'], era: "alola-akala", evolvesFrom: 133 },
    ],
  },
  {
    familyId: "sm-fam-749",
    title: "Mudbray",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 749, name: "Mudbray", types: ['Ground'], era: "alola-akala" },
      { pokemonId: 750, name: "Mudsdale", types: ['Ground'], era: "alola-akala", evolvesFrom: 749 },
    ],
  },
  {
    familyId: "sm-fam-174",
    title: "Igglybuff",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 174, name: "Igglybuff", types: ['Normal', 'Fairy'], era: "alola-akala" },
      { pokemonId: 39, name: "Jigglypuff", types: ['Normal', 'Fairy'], era: "alola-akala", evolvesFrom: 174 },
      { pokemonId: 40, name: "Wigglytuff", types: ['Normal', 'Fairy'], era: "alola-akala", evolvesFrom: 39 },
    ],
  },
  {
    familyId: "sm-fam-128",
    title: "Tauros",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 128, name: "Tauros", types: ['Normal'], era: "alola-akala" },
    ],
  },
  {
    familyId: "sm-fam-241",
    title: "Miltank",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 241, name: "Miltank", types: ['Normal'], era: "alola-akala" },
    ],
  },
  {
    familyId: "sm-fam-283",
    title: "Surskit",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 283, name: "Surskit", types: ['Bug', 'Water'], era: "alola-akala" },
      { pokemonId: 284, name: "Masquerain", types: ['Bug', 'Flying'], era: "alola-akala", evolvesFrom: 283 },
    ],
  },
  {
    familyId: "sm-fam-751",
    title: "Dewpider",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 751, name: "Dewpider", types: ['Water', 'Bug'], era: "alola-akala" },
      { pokemonId: 752, name: "Araquanid", types: ['Water', 'Bug'], era: "alola-akala", evolvesFrom: 751 },
    ],
  },
  {
    familyId: "sm-fam-753",
    title: "Fomantis",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 753, name: "Fomantis", types: ['Grass'], era: "alola-akala" },
      { pokemonId: 754, name: "Lurantis", types: ['Grass'], era: "alola-akala", evolvesFrom: 753 },
    ],
  },
  {
    familyId: "sm-fam-755",
    title: "Morelull",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 755, name: "Morelull", types: ['Grass', 'Fairy'], era: "alola-akala" },
      { pokemonId: 756, name: "Shiinotic", types: ['Grass', 'Fairy'], era: "alola-akala", evolvesFrom: 755 },
    ],
  },
  {
    familyId: "sm-fam-46",
    title: "Paras",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 46, name: "Paras", types: ['Bug', 'Grass'], era: "alola-akala" },
      { pokemonId: 47, name: "Parasect", types: ['Bug', 'Grass'], era: "alola-akala", evolvesFrom: 46 },
    ],
  },
  {
    familyId: "sm-fam-60",
    title: "Poliwag",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 60, name: "Poliwag", types: ['Water'], era: "alola-akala" },
      { pokemonId: 61, name: "Poliwhirl", types: ['Water'], era: "alola-akala", evolvesFrom: 60 },
      { pokemonId: 62, name: "Poliwrath", types: ['Water', 'Fighting'], era: "alola-akala", evolvesFrom: 61 },
      { pokemonId: 186, name: "Politoed", types: ['Water'], era: "alola-akala", evolvesFrom: 61 },
    ],
  },
  {
    familyId: "sm-fam-118",
    title: "Goldeen",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 118, name: "Goldeen", types: ['Water'], era: "alola-akala" },
      { pokemonId: 119, name: "Seaking", types: ['Water'], era: "alola-akala", evolvesFrom: 118 },
    ],
  },
  {
    familyId: "sm-fam-349",
    title: "Feebas",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 349, name: "Feebas", types: ['Water'], era: "alola-akala" },
      { pokemonId: 350, name: "Milotic", types: ['Water'], era: "alola-akala", evolvesFrom: 349 },
    ],
  },
  {
    familyId: "sm-fam-594",
    title: "Alomomola",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 594, name: "Alomomola", types: ['Water'], era: "alola-akala" },
    ],
  },
  {
    familyId: "sm-fam-661",
    title: "Fletchling",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 661, name: "Fletchling", types: ['Normal', 'Flying'], era: "alola-akala" },
      { pokemonId: 662, name: "Fletchinder", types: ['Fire', 'Flying'], era: "alola-akala", evolvesFrom: 661 },
      { pokemonId: 663, name: "Talonflame", types: ['Fire', 'Flying'], era: "alola-akala", evolvesFrom: 662 },
    ],
  },
  {
    familyId: "sm-fam-757",
    title: "Salandit",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 757, name: "Salandit", types: ['Poison', 'Fire'], era: "alola-akala" },
      { pokemonId: 758, name: "Salazzle", types: ['Poison', 'Fire'], era: "alola-akala", evolvesFrom: 757 },
    ],
  },
  {
    familyId: "sm-fam-104",
    title: "Cubone",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 104, name: "Cubone", types: ['Ground'], era: "alola-akala" },
      { pokemonId: 105, name: "Marowak", types: ['Ground'], era: "alola-akala", evolvesFrom: 104 },
    ],
  },
  {
    familyId: "sm-fam-115",
    title: "Kangaskhan",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 115, name: "Kangaskhan", types: ['Normal'], era: "alola-akala" },
    ],
  },
  {
    familyId: "sm-fam-240",
    title: "Magby",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 240, name: "Magby", types: ['Fire'], era: "alola-akala" },
      { pokemonId: 126, name: "Magmar", types: ['Fire'], era: "alola-akala", evolvesFrom: 240 },
      { pokemonId: 467, name: "Magmortar", types: ['Fire'], era: "alola-akala", evolvesFrom: 126 },
    ],
  },
  {
    familyId: "sm-fam-759",
    title: "Stufful",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 759, name: "Stufful", types: ['Normal', 'Fighting'], era: "alola-akala" },
      { pokemonId: 760, name: "Bewear", types: ['Normal', 'Fighting'], era: "alola-akala", evolvesFrom: 759 },
    ],
  },
  {
    familyId: "sm-fam-761",
    title: "Bounsweet",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 761, name: "Bounsweet", types: ['Grass'], era: "alola-akala" },
      { pokemonId: 762, name: "Steenee", types: ['Grass'], era: "alola-akala", evolvesFrom: 761 },
      { pokemonId: 763, name: "Tsareena", types: ['Grass'], era: "alola-akala", evolvesFrom: 762 },
    ],
  },
  {
    familyId: "sm-fam-764",
    title: "Comfey",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 764, name: "Comfey", types: ['Fairy'], era: "alola-akala" },
    ],
  },
  {
    familyId: "sm-fam-127",
    title: "Pinsir",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 127, name: "Pinsir", types: ['Bug'], era: "alola-akala" },
    ],
  },
  {
    familyId: "sm-fam-765",
    title: "Oranguru",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 765, name: "Oranguru", types: ['Normal', 'Psychic'], era: "alola-akala", exclusiveNote: {"moon":"Exclusivo de Pokémon Moon (Lush Jungle)"} },
    ],
  },
  {
    familyId: "sm-fam-766",
    title: "Passimian",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 766, name: "Passimian", types: ['Fighting'], era: "alola-akala", exclusiveNote: {"sun":"Exclusivo de Pokémon Sun (Lush Jungle)"} },
    ],
  },
  {
    familyId: "sm-fam-704",
    title: "Goomy",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 704, name: "Goomy", types: ['Dragon'], era: "alola-akala" },
      { pokemonId: 705, name: "Sliggoo", types: ['Dragon'], era: "alola-akala", evolvesFrom: 704 },
      { pokemonId: 706, name: "Goodra", types: ['Dragon'], era: "alola-akala", evolvesFrom: 705 },
    ],
  },
  {
    familyId: "sm-fam-351",
    title: "Castform",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 351, name: "Castform", types: ['Normal'], era: "alola-akala" },
    ],
  },
  {
    familyId: "sm-fam-767",
    title: "Wimpod",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 767, name: "Wimpod", types: ['Bug', 'Water'], era: "alola-akala" },
      { pokemonId: 768, name: "Golisopod", types: ['Bug', 'Water'], era: "alola-akala", evolvesFrom: 767 },
    ],
  },
  {
    familyId: "sm-fam-120",
    title: "Staryu",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 120, name: "Staryu", types: ['Water'], era: "alola-akala" },
      { pokemonId: 121, name: "Starmie", types: ['Water', 'Psychic'], era: "alola-akala", evolvesFrom: 120 },
    ],
  },
  {
    familyId: "sm-fam-769",
    title: "Sandygast",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 769, name: "Sandygast", types: ['Ghost', 'Ground'], era: "alola-akala" },
      { pokemonId: 770, name: "Palossand", types: ['Ghost', 'Ground'], era: "alola-akala", evolvesFrom: 769 },
    ],
  },
  {
    familyId: "sm-fam-408",
    title: "Cranidos",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 408, name: "Cranidos", types: ['Rock'], era: "alola-akala" },
      { pokemonId: 409, name: "Rampardos", types: ['Rock'], era: "alola-akala", evolvesFrom: 408 },
    ],
  },
  {
    familyId: "sm-fam-410",
    title: "Shieldon",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 410, name: "Shieldon", types: ['Rock', 'Steel'], era: "alola-akala" },
      { pokemonId: 411, name: "Bastiodon", types: ['Rock', 'Steel'], era: "alola-akala", evolvesFrom: 410 },
    ],
  },
  {
    familyId: "sm-fam-566",
    title: "Archen",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 566, name: "Archen", types: ['Rock', 'Flying'], era: "alola-akala" },
      { pokemonId: 567, name: "Archeops", types: ['Rock', 'Flying'], era: "alola-akala", evolvesFrom: 566 },
    ],
  },
  {
    familyId: "sm-fam-564",
    title: "Tirtouga",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 564, name: "Tirtouga", types: ['Water', 'Rock'], era: "alola-akala" },
      { pokemonId: 565, name: "Carracosta", types: ['Water', 'Rock'], era: "alola-akala", evolvesFrom: 564 },
    ],
  },
  {
    familyId: "sm-fam-708",
    title: "Phantump",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 708, name: "Phantump", types: ['Ghost', 'Grass'], era: "alola-akala" },
      { pokemonId: 709, name: "Trevenant", types: ['Ghost', 'Grass'], era: "alola-akala", evolvesFrom: 708 },
    ],
  },
  {
    familyId: "sm-fam-299",
    title: "Nosepass",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 299, name: "Nosepass", types: ['Rock'], era: "alola-akala" },
      { pokemonId: 476, name: "Probopass", types: ['Rock', 'Steel'], era: "alola-akala", evolvesFrom: 299 },
    ],
  },
  {
    familyId: "sm-fam-771",
    title: "Pyukumuku",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 771, name: "Pyukumuku", types: ['Water'], era: "alola-akala" },
    ],
  },
  {
    familyId: "sm-fam-170",
    title: "Chinchou",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 170, name: "Chinchou", types: ['Water', 'Electric'], era: "alola-akala" },
      { pokemonId: 171, name: "Lanturn", types: ['Water', 'Electric'], era: "alola-akala", evolvesFrom: 170 },
    ],
  },
  {
    familyId: "sm-fam-772",
    title: "Type: Null",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 772, name: "Type: Null", types: ['Normal'], era: "alola-poni" },
      { pokemonId: 773, name: "Silvally", types: ['Normal'], era: "alola-poni", evolvesFrom: 772 },
    ],
  },
  {
    familyId: "sm-fam-718",
    title: "Zygarde",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 718, name: "Zygarde", types: ['Dragon', 'Ground'], era: "alola-poni" },
    ],
  },
  {
    familyId: "sm-fam-568",
    title: "Trubbish",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 568, name: "Trubbish", types: ['Poison'], era: "alola-ulaula" },
      { pokemonId: 569, name: "Garbodor", types: ['Poison'], era: "alola-ulaula", evolvesFrom: 568 },
    ],
  },
  {
    familyId: "sm-fam-227",
    title: "Skarmory",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 227, name: "Skarmory", types: ['Steel', 'Flying'], era: "alola-ulaula" },
    ],
  },
  {
    familyId: "sm-fam-132",
    title: "Ditto",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 132, name: "Ditto", types: ['Normal'], era: "alola-ulaula" },
    ],
  },
  {
    familyId: "sm-fam-173",
    title: "Cleffa",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 173, name: "Cleffa", types: ['Fairy'], era: "alola-ulaula" },
      { pokemonId: 35, name: "Clefairy", types: ['Fairy'], era: "alola-ulaula", evolvesFrom: 173 },
      { pokemonId: 36, name: "Clefable", types: ['Fairy'], era: "alola-ulaula", evolvesFrom: 35 },
    ],
  },
  {
    familyId: "sm-fam-774",
    title: "Minior",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 774, name: "Minior", types: ['Rock', 'Flying'], era: "alola-ulaula" },
    ],
  },
  {
    familyId: "sm-fam-374",
    title: "Beldum",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 374, name: "Beldum", types: ['Steel', 'Psychic'], era: "alola-ulaula" },
      { pokemonId: 375, name: "Metang", types: ['Steel', 'Psychic'], era: "alola-ulaula", evolvesFrom: 374 },
      { pokemonId: 376, name: "Metagross", types: ['Steel', 'Psychic'], era: "alola-ulaula", evolvesFrom: 375 },
    ],
  },
  {
    familyId: "sm-fam-137",
    title: "Porygon",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 137, name: "Porygon", types: ['Normal'], era: "alola-ulaula" },
      { pokemonId: 233, name: "Porygon2", types: ['Normal'], era: "alola-ulaula", evolvesFrom: 137 },
      { pokemonId: 474, name: "Porygon-Z", types: ['Normal'], era: "alola-ulaula", evolvesFrom: 233 },
    ],
  },
  {
    familyId: "sm-fam-674",
    title: "Pancham",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 674, name: "Pancham", types: ['Fighting'], era: "alola-ulaula" },
      { pokemonId: 675, name: "Pangoro", types: ['Fighting', 'Dark'], era: "alola-ulaula", evolvesFrom: 674 },
    ],
  },
  {
    familyId: "sm-fam-775",
    title: "Komala",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 775, name: "Komala", types: ['Normal'], era: "alola-ulaula" },
    ],
  },
  {
    familyId: "sm-fam-324",
    title: "Torkoal",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 324, name: "Torkoal", types: ['Fire'], era: "alola-ulaula" },
    ],
  },
  {
    familyId: "sm-fam-776",
    title: "Turtonator",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 776, name: "Turtonator", types: ['Fire', 'Dragon'], era: "alola-ulaula", exclusiveNote: {"sun":"Exclusivo de Pokémon Sun (Blush Mountain)"} },
    ],
  },
  {
    familyId: "sm-fam-777",
    title: "Togedemaru",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 777, name: "Togedemaru", types: ['Electric', 'Steel'], era: "alola-ulaula" },
    ],
  },
  {
    familyId: "sm-fam-239",
    title: "Elekid",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 239, name: "Elekid", types: ['Electric'], era: "alola-ulaula" },
      { pokemonId: 125, name: "Electabuzz", types: ['Electric'], era: "alola-ulaula", evolvesFrom: 239 },
      { pokemonId: 466, name: "Electivire", types: ['Electric'], era: "alola-ulaula", evolvesFrom: 125 },
    ],
  },
  {
    familyId: "sm-fam-74",
    title: "Geodude",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 74, name: "Geodude", types: ['Rock', 'Ground'], era: "alola-ulaula" },
      { pokemonId: 75, name: "Graveler", types: ['Rock', 'Ground'], era: "alola-ulaula", evolvesFrom: 74 },
      { pokemonId: 76, name: "Golem", types: ['Rock', 'Ground'], era: "alola-ulaula", evolvesFrom: 75 },
    ],
  },
  {
    familyId: "sm-fam-551",
    title: "Sandile",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 551, name: "Sandile", types: ['Ground', 'Dark'], era: "alola-ulaula" },
      { pokemonId: 552, name: "Krokorok", types: ['Ground', 'Dark'], era: "alola-ulaula", evolvesFrom: 551 },
      { pokemonId: 553, name: "Krookodile", types: ['Ground', 'Dark'], era: "alola-ulaula", evolvesFrom: 552 },
    ],
  },
  {
    familyId: "sm-fam-328",
    title: "Trapinch",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 328, name: "Trapinch", types: ['Ground'], era: "alola-ulaula" },
      { pokemonId: 329, name: "Vibrava", types: ['Ground', 'Dragon'], era: "alola-ulaula", evolvesFrom: 328 },
      { pokemonId: 330, name: "Flygon", types: ['Ground', 'Dragon'], era: "alola-ulaula", evolvesFrom: 329 },
    ],
  },
  {
    familyId: "sm-fam-443",
    title: "Gible",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 443, name: "Gible", types: ['Dragon', 'Ground'], era: "alola-ulaula" },
      { pokemonId: 444, name: "Gabite", types: ['Dragon', 'Ground'], era: "alola-ulaula", evolvesFrom: 443 },
      { pokemonId: 445, name: "Garchomp", types: ['Dragon', 'Ground'], era: "alola-ulaula", evolvesFrom: 444 },
    ],
  },
  {
    familyId: "sm-fam-707",
    title: "Klefki",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 707, name: "Klefki", types: ['Steel', 'Fairy'], era: "alola-ulaula" },
    ],
  },
  {
    familyId: "sm-fam-778",
    title: "Mimikyu",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 778, name: "Mimikyu", types: ['Ghost', 'Fairy'], era: "alola-ulaula" },
    ],
  },
  {
    familyId: "sm-fam-779",
    title: "Bruxish",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 779, name: "Bruxish", types: ['Water', 'Psychic'], era: "alola-ulaula" },
    ],
  },
  {
    familyId: "sm-fam-780",
    title: "Drampa",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 780, name: "Drampa", types: ['Normal', 'Dragon'], era: "alola-ulaula", exclusiveNote: {"moon":"Exclusivo de Pokémon Moon (Mount Lanakila)"} },
    ],
  },
  {
    familyId: "sm-fam-359",
    title: "Absol",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 359, name: "Absol", types: ['Dark'], era: "alola-ulaula" },
    ],
  },
  {
    familyId: "sm-fam-361",
    title: "Snorunt",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 361, name: "Snorunt", types: ['Ice'], era: "alola-ulaula" },
      { pokemonId: 362, name: "Glalie", types: ['Ice'], era: "alola-ulaula", evolvesFrom: 361 },
      { pokemonId: 478, name: "Froslass", types: ['Ice', 'Ghost'], era: "alola-ulaula", evolvesFrom: 361 },
    ],
  },
  {
    familyId: "sm-fam-215",
    title: "Sneasel",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 215, name: "Sneasel", types: ['Dark', 'Ice'], era: "alola-ulaula" },
      { pokemonId: 461, name: "Weavile", types: ['Dark', 'Ice'], era: "alola-ulaula", evolvesFrom: 215 },
    ],
  },
  {
    familyId: "sm-fam-27",
    title: "Sandshrew",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 27, name: "Sandshrew", types: ['Ground'], era: "alola-ulaula" },
      { pokemonId: 28, name: "Sandslash", types: ['Ground'], era: "alola-ulaula", evolvesFrom: 27 },
    ],
  },
  {
    familyId: "sm-fam-37",
    title: "Vulpix",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 37, name: "Vulpix", types: ['Fire'], era: "alola-ulaula" },
      { pokemonId: 38, name: "Ninetales", types: ['Fire'], era: "alola-ulaula", evolvesFrom: 37 },
    ],
  },
  {
    familyId: "sm-fam-582",
    title: "Vanillite",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 582, name: "Vanillite", types: ['Ice'], era: "alola-ulaula" },
      { pokemonId: 583, name: "Vanillish", types: ['Ice'], era: "alola-ulaula", evolvesFrom: 582 },
      { pokemonId: 584, name: "Vanilluxe", types: ['Ice'], era: "alola-ulaula", evolvesFrom: 583 },
    ],
  },
  {
    familyId: "sm-fam-209",
    title: "Snubbull",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 209, name: "Snubbull", types: ['Fairy'], era: "alola-poni" },
      { pokemonId: 210, name: "Granbull", types: ['Fairy'], era: "alola-poni", evolvesFrom: 209 },
    ],
  },
  {
    familyId: "sm-fam-422",
    title: "Shellos",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 422, name: "Shellos", types: ['Water'], era: "alola-poni" },
      { pokemonId: 423, name: "Gastrodon", types: ['Water', 'Ground'], era: "alola-poni", evolvesFrom: 422 },
    ],
  },
  {
    familyId: "sm-fam-369",
    title: "Relicanth",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 369, name: "Relicanth", types: ['Water', 'Rock'], era: "alola-poni" },
    ],
  },
  {
    familyId: "sm-fam-781",
    title: "Dhelmise",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 781, name: "Dhelmise", types: ['Ghost', 'Grass'], era: "alola-poni" },
    ],
  },
  {
    familyId: "sm-fam-318",
    title: "Carvanha",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 318, name: "Carvanha", types: ['Water', 'Dark'], era: "alola-poni" },
      { pokemonId: 319, name: "Sharpedo", types: ['Water', 'Dark'], era: "alola-poni", evolvesFrom: 318 },
    ],
  },
  {
    familyId: "sm-fam-320",
    title: "Wailmer",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 320, name: "Wailmer", types: ['Water'], era: "alola-poni" },
      { pokemonId: 321, name: "Wailord", types: ['Water'], era: "alola-poni", evolvesFrom: 320 },
    ],
  },
  {
    familyId: "sm-fam-131",
    title: "Lapras",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 131, name: "Lapras", types: ['Water', 'Ice'], era: "alola-poni" },
    ],
  },
  {
    familyId: "sm-fam-102",
    title: "Exeggcute",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 102, name: "Exeggcute", types: ['Grass', 'Psychic'], era: "alola-poni" },
      { pokemonId: 103, name: "Exeggutor", types: ['Grass', 'Psychic'], era: "alola-poni", evolvesFrom: 102 },
    ],
  },
  {
    familyId: "sm-fam-782",
    title: "Jangmo-o",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 782, name: "Jangmo-o", types: ['Dragon'], era: "alola-poni" },
      { pokemonId: 783, name: "Hakamo-o", types: ['Dragon', 'Fighting'], era: "alola-poni", evolvesFrom: 782 },
      { pokemonId: 784, name: "Kommo-o", types: ['Dragon', 'Fighting'], era: "alola-poni", evolvesFrom: 783 },
    ],
  },
  {
    familyId: "sm-fam-587",
    title: "Emolga",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 587, name: "Emolga", types: ['Electric', 'Flying'], era: "alola-poni" },
    ],
  },
  {
    familyId: "sm-fam-123",
    title: "Scyther",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 123, name: "Scyther", types: ['Bug', 'Flying'], era: "alola-poni" },
      { pokemonId: 212, name: "Scizor", types: ['Bug', 'Steel'], era: "alola-poni", evolvesFrom: 123 },
    ],
  },
  {
    familyId: "sm-fam-198",
    title: "Murkrow",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 198, name: "Murkrow", types: ['Dark', 'Flying'], era: "alola-poni" },
      { pokemonId: 430, name: "Honchkrow", types: ['Dark', 'Flying'], era: "alola-poni", evolvesFrom: 198 },
    ],
  },
  {
    familyId: "sm-fam-447",
    title: "Riolu",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 447, name: "Riolu", types: ['Fighting'], era: "alola-poni" },
      { pokemonId: 448, name: "Lucario", types: ['Fighting', 'Steel'], era: "alola-poni", evolvesFrom: 447 },
    ],
  },
  {
    familyId: "sm-fam-147",
    title: "Dratini",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 147, name: "Dratini", types: ['Dragon'], era: "alola-poni" },
      { pokemonId: 148, name: "Dragonair", types: ['Dragon'], era: "alola-poni", evolvesFrom: 147 },
      { pokemonId: 149, name: "Dragonite", types: ['Dragon', 'Flying'], era: "alola-poni", evolvesFrom: 148 },
    ],
  },
  {
    familyId: "sm-fam-142",
    title: "Aerodactyl",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 142, name: "Aerodactyl", types: ['Rock', 'Flying'], era: "alola-poni" },
    ],
  },
  {
    familyId: "sm-fam-785",
    title: "Tapu Koko",
    primaryEra: "alola-melemele",
    nodes: [
      { pokemonId: 785, name: "Tapu Koko", types: ['Electric', 'Fairy'], era: "alola-melemele" },
    ],
  },
  {
    familyId: "sm-fam-786",
    title: "Tapu Lele",
    primaryEra: "alola-akala",
    nodes: [
      { pokemonId: 786, name: "Tapu Lele", types: ['Psychic', 'Fairy'], era: "alola-akala" },
    ],
  },
  {
    familyId: "sm-fam-787",
    title: "Tapu Bulu",
    primaryEra: "alola-ulaula",
    nodes: [
      { pokemonId: 787, name: "Tapu Bulu", types: ['Grass', 'Fairy'], era: "alola-ulaula" },
    ],
  },
  {
    familyId: "sm-fam-788",
    title: "Tapu Fini",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 788, name: "Tapu Fini", types: ['Water', 'Fairy'], era: "alola-poni" },
    ],
  },
  {
    familyId: "sm-fam-789",
    title: "Cosmog",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 789, name: "Cosmog", types: ['Psychic'], era: "alola-poni" },
      { pokemonId: 790, name: "Cosmoem", types: ['Psychic'], era: "alola-poni", evolvesFrom: 789 },
      { pokemonId: 791, name: "Solgaleo", types: ['Psychic', 'Steel'], era: "alola-poni", evolvesFrom: 790, exclusiveNote: {"sun":"Lendário da capa de Pokémon Sun"} },
      { pokemonId: 792, name: "Lunala", types: ['Psychic', 'Ghost'], era: "alola-poni", evolvesFrom: 790, exclusiveNote: {"moon":"Lendário da capa de Pokémon Moon"} },
    ],
  },
  {
    familyId: "sm-fam-793",
    title: "Nihilego",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 793, name: "Nihilego", types: ['Rock', 'Poison'], era: "alola-poni" },
    ],
  },
  {
    familyId: "sm-fam-794",
    title: "Buzzwole",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 794, name: "Buzzwole", types: ['Bug', 'Fighting'], era: "alola-poni", exclusiveNote: {"sun":"Ultra Beast exclusiva de Pokémon Sun"} },
    ],
  },
  {
    familyId: "sm-fam-795",
    title: "Pheromosa",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 795, name: "Pheromosa", types: ['Bug', 'Fighting'], era: "alola-poni" },
    ],
  },
  {
    familyId: "sm-fam-796",
    title: "Xurkitree",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 796, name: "Xurkitree", types: ['Electric'], era: "alola-poni" },
    ],
  },
  {
    familyId: "sm-fam-797",
    title: "Celesteela",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 797, name: "Celesteela", types: ['Steel', 'Flying'], era: "alola-poni", exclusiveNote: {"moon":"Ultra Beast exclusiva de Pokémon Moon"} },
    ],
  },
  {
    familyId: "sm-fam-798",
    title: "Kartana",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 798, name: "Kartana", types: ['Grass', 'Steel'], era: "alola-poni", exclusiveNote: {"sun":"Ultra Beast exclusiva de Pokémon Sun"} },
    ],
  },
  {
    familyId: "sm-fam-799",
    title: "Guzzlord",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 799, name: "Guzzlord", types: ['Dark', 'Dragon'], era: "alola-poni", exclusiveNote: {"moon":"Ultra Beast exclusiva de Pokémon Moon"} },
    ],
  },
  {
    familyId: "sm-fam-800",
    title: "Necrozma",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 800, name: "Necrozma", types: ['Psychic'], era: "alola-poni" },
    ],
  },
  {
    familyId: "sm-fam-801",
    title: "Magearna",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 801, name: "Magearna", types: ['Steel', 'Fairy'], era: "alola-poni" },
    ],
  },
  {
    familyId: "sm-fam-802",
    title: "Marshadow",
    primaryEra: "alola-poni",
    nodes: [
      { pokemonId: 802, name: "Marshadow", types: ['Fighting', 'Ghost'], era: "alola-poni" },
    ],
  },
];
