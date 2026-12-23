import { PokedexFamily } from '@/data/pokedex-data';

export const ORAS_HOENN_POKEDEX_FAMILIES: PokedexFamily[] = [
  {
    familyId: "oras-fam-252",
    title: "Treecko",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 252, name: "Treecko", types: ['Grass'], era: 'hoenn' },
      { pokemonId: 253, name: "Grovyle", types: ['Grass'], era: 'hoenn', evolvesFrom: 252 },
      { pokemonId: 254, name: "Sceptile", types: ['Grass'], era: 'hoenn', evolvesFrom: 253 },
    ],
  },
  {
    familyId: "oras-fam-255",
    title: "Torchic",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 255, name: "Torchic", types: ['Fire'], era: 'hoenn' },
      { pokemonId: 256, name: "Combusken", types: ['Fire', 'Fighting'], era: 'hoenn', evolvesFrom: 255 },
      { pokemonId: 257, name: "Blaziken", types: ['Fire', 'Fighting'], era: 'hoenn', evolvesFrom: 256 },
    ],
  },
  {
    familyId: "oras-fam-258",
    title: "Mudkip",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 258, name: "Mudkip", types: ['Water'], era: 'hoenn' },
      { pokemonId: 259, name: "Marshtomp", types: ['Water', 'Ground'], era: 'hoenn', evolvesFrom: 258 },
      { pokemonId: 260, name: "Swampert", types: ['Water', 'Ground'], era: 'hoenn', evolvesFrom: 259 },
    ],
  },
  {
    familyId: "oras-fam-261",
    title: "Poochyena",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 261, name: "Poochyena", types: ['Dark'], era: 'hoenn' },
      { pokemonId: 262, name: "Mightyena", types: ['Dark'], era: 'hoenn', evolvesFrom: 261 },
    ],
  },
  {
    familyId: "oras-fam-263",
    title: "Zigzagoon",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 263, name: "Zigzagoon", types: ['Normal'], era: 'hoenn' },
      { pokemonId: 264, name: "Linoone", types: ['Normal'], era: 'hoenn', evolvesFrom: 263 },
    ],
  },
  {
    familyId: "oras-fam-265",
    title: "Wurmple",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 265, name: "Wurmple", types: ['Bug'], era: 'hoenn' },
      { pokemonId: 266, name: "Silcoon", types: ['Bug'], era: 'hoenn', evolvesFrom: 265 },
      { pokemonId: 267, name: "Beautifly", types: ['Bug', 'Flying'], era: 'hoenn', evolvesFrom: 266 },
      { pokemonId: 268, name: "Cascoon", types: ['Bug'], era: 'hoenn', evolvesFrom: 265 },
      { pokemonId: 269, name: "Dustox", types: ['Bug', 'Poison'], era: 'hoenn', evolvesFrom: 268 },
    ],
  },
  {
    familyId: "oras-fam-270",
    title: "Lotad",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 270, name: "Lotad", types: ['Water', 'Grass'], era: 'hoenn', exclusiveNote: {"alphasapphire":"Exclusivo de Alpha Sapphire (Rotas 102/114)"} },
      { pokemonId: 271, name: "Lombre", types: ['Water', 'Grass'], era: 'hoenn', evolvesFrom: 270, exclusiveNote: {"alphasapphire":"Evolução de Lotad (Exclusivo AS)"} },
      { pokemonId: 272, name: "Ludicolo", types: ['Water', 'Grass'], era: 'hoenn', evolvesFrom: 271, exclusiveNote: {"alphasapphire":"Evolução de Lombre (Exclusivo AS)"} },
    ],
  },
  {
    familyId: "oras-fam-273",
    title: "Seedot",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 273, name: "Seedot", types: ['Grass'], era: 'hoenn', exclusiveNote: {"omegaruby":"Exclusivo de Omega Ruby (Rotas 102/117/120)"} },
      { pokemonId: 274, name: "Nuzleaf", types: ['Grass', 'Dark'], era: 'hoenn', evolvesFrom: 273, exclusiveNote: {"omegaruby":"Evolução de Seedot (Exclusivo OR)"} },
      { pokemonId: 275, name: "Shiftry", types: ['Grass', 'Dark'], era: 'hoenn', evolvesFrom: 274, exclusiveNote: {"omegaruby":"Evolução de Nuzleaf (Exclusivo OR)"} },
    ],
  },
  {
    familyId: "oras-fam-276",
    title: "Taillow",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 276, name: "Taillow", types: ['Normal', 'Flying'], era: 'hoenn' },
      { pokemonId: 277, name: "Swellow", types: ['Normal', 'Flying'], era: 'hoenn', evolvesFrom: 276 },
    ],
  },
  {
    familyId: "oras-fam-278",
    title: "Wingull",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 278, name: "Wingull", types: ['Water', 'Flying'], era: 'hoenn' },
      { pokemonId: 279, name: "Pelipper", types: ['Water', 'Flying'], era: 'hoenn', evolvesFrom: 278 },
    ],
  },
  {
    familyId: "oras-fam-280",
    title: "Ralts",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 280, name: "Ralts", types: ['Psychic', 'Fairy'], era: 'hoenn' },
      { pokemonId: 281, name: "Kirlia", types: ['Psychic', 'Fairy'], era: 'hoenn', evolvesFrom: 280 },
      { pokemonId: 282, name: "Gardevoir", types: ['Psychic', 'Fairy'], era: 'hoenn', evolvesFrom: 281 },
      { pokemonId: 475, name: "Gallade", types: ['Psychic', 'Fighting'], era: 'hoenn', evolvesFrom: 281 },
    ],
  },
  {
    familyId: "oras-fam-283",
    title: "Surskit",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 283, name: "Surskit", types: ['Bug', 'Water'], era: 'hoenn' },
      { pokemonId: 284, name: "Masquerain", types: ['Bug', 'Flying'], era: 'hoenn', evolvesFrom: 283 },
    ],
  },
  {
    familyId: "oras-fam-285",
    title: "Shroomish",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 285, name: "Shroomish", types: ['Grass'], era: 'hoenn' },
      { pokemonId: 286, name: "Breloom", types: ['Grass', 'Fighting'], era: 'hoenn', evolvesFrom: 285 },
    ],
  },
  {
    familyId: "oras-fam-287",
    title: "Slakoth",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 287, name: "Slakoth", types: ['Normal'], era: 'hoenn' },
      { pokemonId: 288, name: "Vigoroth", types: ['Normal'], era: 'hoenn', evolvesFrom: 287 },
      { pokemonId: 289, name: "Slaking", types: ['Normal'], era: 'hoenn', evolvesFrom: 288 },
    ],
  },
  {
    familyId: "oras-fam-63",
    title: "Abra",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 63, name: "Abra", types: ['Psychic'], era: 'hoenn' },
      { pokemonId: 64, name: "Kadabra", types: ['Psychic'], era: 'hoenn', evolvesFrom: 63 },
      { pokemonId: 65, name: "Alakazam", types: ['Psychic'], era: 'hoenn', evolvesFrom: 64 },
    ],
  },
  {
    familyId: "oras-fam-290",
    title: "Nincada",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 290, name: "Nincada", types: ['Bug', 'Ground'], era: 'hoenn' },
      { pokemonId: 291, name: "Ninjask", types: ['Bug', 'Flying'], era: 'hoenn', evolvesFrom: 290 },
      { pokemonId: 292, name: "Shedinja", types: ['Bug', 'Ghost'], era: 'hoenn', evolvesFrom: 290 },
    ],
  },
  {
    familyId: "oras-fam-293",
    title: "Whismur",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 293, name: "Whismur", types: ['Normal'], era: 'hoenn' },
      { pokemonId: 294, name: "Loudred", types: ['Normal'], era: 'hoenn', evolvesFrom: 293 },
      { pokemonId: 295, name: "Exploud", types: ['Normal'], era: 'hoenn', evolvesFrom: 294 },
    ],
  },
  {
    familyId: "oras-fam-296",
    title: "Makuhita",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 296, name: "Makuhita", types: ['Fighting'], era: 'hoenn' },
      { pokemonId: 297, name: "Hariyama", types: ['Fighting'], era: 'hoenn', evolvesFrom: 296 },
    ],
  },
  {
    familyId: "oras-fam-118",
    title: "Goldeen",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 118, name: "Goldeen", types: ['Water'], era: 'hoenn' },
      { pokemonId: 119, name: "Seaking", types: ['Water'], era: 'hoenn', evolvesFrom: 118 },
    ],
  },
  {
    familyId: "oras-fam-129",
    title: "Magikarp",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 129, name: "Magikarp", types: ['Water'], era: 'hoenn' },
      { pokemonId: 130, name: "Gyarados", types: ['Water', 'Flying'], era: 'hoenn', evolvesFrom: 129 },
    ],
  },
  {
    familyId: "oras-fam-298",
    title: "Azurill",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 298, name: "Azurill", types: ['Normal', 'Fairy'], era: 'hoenn' },
      { pokemonId: 183, name: "Marill", types: ['Water', 'Fairy'], era: 'hoenn', evolvesFrom: 298 },
      { pokemonId: 184, name: "Azumarill", types: ['Water', 'Fairy'], era: 'hoenn', evolvesFrom: 183 },
    ],
  },
  {
    familyId: "oras-fam-74",
    title: "Geodude",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 74, name: "Geodude", types: ['Rock', 'Ground'], era: 'hoenn' },
      { pokemonId: 75, name: "Graveler", types: ['Rock', 'Ground'], era: 'hoenn', evolvesFrom: 74 },
      { pokemonId: 76, name: "Golem", types: ['Rock', 'Ground'], era: 'hoenn', evolvesFrom: 75 },
    ],
  },
  {
    familyId: "oras-fam-299",
    title: "Nosepass",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 299, name: "Nosepass", types: ['Rock'], era: 'hoenn' },
      { pokemonId: 476, name: "Probopass", types: ['Rock', 'Steel'], era: 'hoenn', evolvesFrom: 299 },
    ],
  },
  {
    familyId: "oras-fam-300",
    title: "Skitty",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 300, name: "Skitty", types: ['Normal'], era: 'hoenn' },
      { pokemonId: 301, name: "Delcatty", types: ['Normal'], era: 'hoenn', evolvesFrom: 300 },
    ],
  },
  {
    familyId: "oras-fam-41",
    title: "Zubat",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 41, name: "Zubat", types: ['Poison', 'Flying'], era: 'hoenn' },
      { pokemonId: 42, name: "Golbat", types: ['Poison', 'Flying'], era: 'hoenn', evolvesFrom: 41 },
      { pokemonId: 169, name: "Crobat", types: ['Poison', 'Flying'], era: 'hoenn', evolvesFrom: 42 },
    ],
  },
  {
    familyId: "oras-fam-72",
    title: "Tentacool",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 72, name: "Tentacool", types: ['Water', 'Poison'], era: 'hoenn' },
      { pokemonId: 73, name: "Tentacruel", types: ['Water', 'Poison'], era: 'hoenn', evolvesFrom: 72 },
    ],
  },
  {
    familyId: "oras-fam-302",
    title: "Sableye",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 302, name: "Sableye", types: ['Dark', 'Ghost'], era: 'hoenn', exclusiveNote: {"alphasapphire":"Exclusivo de Alpha Sapphire (Granite Cave)"} },
    ],
  },
  {
    familyId: "oras-fam-303",
    title: "Mawile",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 303, name: "Mawile", types: ['Steel', 'Fairy'], era: 'hoenn', exclusiveNote: {"omegaruby":"Exclusivo de Omega Ruby (Granite Cave)"} },
    ],
  },
  {
    familyId: "oras-fam-304",
    title: "Aron",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 304, name: "Aron", types: ['Steel', 'Rock'], era: 'hoenn' },
      { pokemonId: 305, name: "Lairon", types: ['Steel', 'Rock'], era: 'hoenn', evolvesFrom: 304 },
      { pokemonId: 306, name: "Aggron", types: ['Steel', 'Rock'], era: 'hoenn', evolvesFrom: 305 },
    ],
  },
  {
    familyId: "oras-fam-66",
    title: "Machop",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 66, name: "Machop", types: ['Fighting'], era: 'hoenn' },
      { pokemonId: 67, name: "Machoke", types: ['Fighting'], era: 'hoenn', evolvesFrom: 66 },
      { pokemonId: 68, name: "Machamp", types: ['Fighting'], era: 'hoenn', evolvesFrom: 67 },
    ],
  },
  {
    familyId: "oras-fam-307",
    title: "Meditite",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 307, name: "Meditite", types: ['Fighting', 'Psychic'], era: 'hoenn' },
      { pokemonId: 308, name: "Medicham", types: ['Fighting', 'Psychic'], era: 'hoenn', evolvesFrom: 307 },
    ],
  },
  {
    familyId: "oras-fam-309",
    title: "Electrike",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 309, name: "Electrike", types: ['Electric'], era: 'hoenn' },
      { pokemonId: 310, name: "Manectric", types: ['Electric'], era: 'hoenn', evolvesFrom: 309 },
    ],
  },
  {
    familyId: "oras-fam-311",
    title: "Plusle",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 311, name: "Plusle", types: ['Electric'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-312",
    title: "Minun",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 312, name: "Minun", types: ['Electric'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-81",
    title: "Magnemite",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 81, name: "Magnemite", types: ['Electric', 'Steel'], era: 'hoenn' },
      { pokemonId: 82, name: "Magneton", types: ['Electric', 'Steel'], era: 'hoenn', evolvesFrom: 81 },
      { pokemonId: 462, name: "Magnezone", types: ['Electric', 'Steel'], era: 'hoenn', evolvesFrom: 82 },
    ],
  },
  {
    familyId: "oras-fam-100",
    title: "Voltorb",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 100, name: "Voltorb", types: ['Electric'], era: 'hoenn' },
      { pokemonId: 101, name: "Electrode", types: ['Electric'], era: 'hoenn', evolvesFrom: 100 },
    ],
  },
  {
    familyId: "oras-fam-313",
    title: "Volbeat",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 313, name: "Volbeat", types: ['Bug'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-314",
    title: "Illumise",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 314, name: "Illumise", types: ['Bug'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-43",
    title: "Oddish",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 43, name: "Oddish", types: ['Grass', 'Poison'], era: 'hoenn' },
      { pokemonId: 44, name: "Gloom", types: ['Grass', 'Poison'], era: 'hoenn', evolvesFrom: 43 },
      { pokemonId: 45, name: "Vileplume", types: ['Grass', 'Poison'], era: 'hoenn', evolvesFrom: 44 },
      { pokemonId: 182, name: "Bellossom", types: ['Grass'], era: 'hoenn', evolvesFrom: 44 },
    ],
  },
  {
    familyId: "oras-fam-84",
    title: "Doduo",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 84, name: "Doduo", types: ['Normal', 'Flying'], era: 'hoenn' },
      { pokemonId: 85, name: "Dodrio", types: ['Normal', 'Flying'], era: 'hoenn', evolvesFrom: 84 },
    ],
  },
  {
    familyId: "oras-fam-406",
    title: "Budew",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 406, name: "Budew", types: ['Grass', 'Poison'], era: 'hoenn' },
      { pokemonId: 315, name: "Roselia", types: ['Grass', 'Poison'], era: 'hoenn', evolvesFrom: 406 },
      { pokemonId: 407, name: "Roserade", types: ['Grass', 'Poison'], era: 'hoenn', evolvesFrom: 315 },
    ],
  },
  {
    familyId: "oras-fam-316",
    title: "Gulpin",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 316, name: "Gulpin", types: ['Poison'], era: 'hoenn' },
      { pokemonId: 317, name: "Swalot", types: ['Poison'], era: 'hoenn', evolvesFrom: 316 },
    ],
  },
  {
    familyId: "oras-fam-318",
    title: "Carvanha",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 318, name: "Carvanha", types: ['Water', 'Dark'], era: 'hoenn' },
      { pokemonId: 319, name: "Sharpedo", types: ['Water', 'Dark'], era: 'hoenn', evolvesFrom: 318 },
    ],
  },
  {
    familyId: "oras-fam-320",
    title: "Wailmer",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 320, name: "Wailmer", types: ['Water'], era: 'hoenn' },
      { pokemonId: 321, name: "Wailord", types: ['Water'], era: 'hoenn', evolvesFrom: 320 },
    ],
  },
  {
    familyId: "oras-fam-322",
    title: "Numel",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 322, name: "Numel", types: ['Fire', 'Ground'], era: 'hoenn' },
      { pokemonId: 323, name: "Camerupt", types: ['Fire', 'Ground'], era: 'hoenn', evolvesFrom: 322 },
    ],
  },
  {
    familyId: "oras-fam-218",
    title: "Slugma",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 218, name: "Slugma", types: ['Fire'], era: 'hoenn' },
      { pokemonId: 219, name: "Magcargo", types: ['Fire', 'Rock'], era: 'hoenn', evolvesFrom: 218 },
    ],
  },
  {
    familyId: "oras-fam-324",
    title: "Torkoal",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 324, name: "Torkoal", types: ['Fire'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-88",
    title: "Grimer",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 88, name: "Grimer", types: ['Poison'], era: 'hoenn' },
      { pokemonId: 89, name: "Muk", types: ['Poison'], era: 'hoenn', evolvesFrom: 88 },
    ],
  },
  {
    familyId: "oras-fam-109",
    title: "Koffing",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 109, name: "Koffing", types: ['Poison'], era: 'hoenn' },
      { pokemonId: 110, name: "Weezing", types: ['Poison'], era: 'hoenn', evolvesFrom: 109 },
    ],
  },
  {
    familyId: "oras-fam-325",
    title: "Spoink",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 325, name: "Spoink", types: ['Psychic'], era: 'hoenn' },
      { pokemonId: 326, name: "Grumpig", types: ['Psychic'], era: 'hoenn', evolvesFrom: 325 },
    ],
  },
  {
    familyId: "oras-fam-27",
    title: "Sandshrew",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 27, name: "Sandshrew", types: ['Ground'], era: 'hoenn' },
      { pokemonId: 28, name: "Sandslash", types: ['Ground'], era: 'hoenn', evolvesFrom: 27 },
    ],
  },
  {
    familyId: "oras-fam-327",
    title: "Spinda",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 327, name: "Spinda", types: ['Normal'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-227",
    title: "Skarmory",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 227, name: "Skarmory", types: ['Steel', 'Flying'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-328",
    title: "Trapinch",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 328, name: "Trapinch", types: ['Ground'], era: 'hoenn' },
      { pokemonId: 329, name: "Vibrava", types: ['Ground', 'Dragon'], era: 'hoenn', evolvesFrom: 328 },
      { pokemonId: 330, name: "Flygon", types: ['Ground', 'Dragon'], era: 'hoenn', evolvesFrom: 329 },
    ],
  },
  {
    familyId: "oras-fam-331",
    title: "Cacnea",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 331, name: "Cacnea", types: ['Grass'], era: 'hoenn' },
      { pokemonId: 332, name: "Cacturne", types: ['Grass', 'Dark'], era: 'hoenn', evolvesFrom: 331 },
    ],
  },
  {
    familyId: "oras-fam-333",
    title: "Swablu",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 333, name: "Swablu", types: ['Normal', 'Flying'], era: 'hoenn' },
      { pokemonId: 334, name: "Altaria", types: ['Dragon', 'Flying'], era: 'hoenn', evolvesFrom: 333 },
    ],
  },
  {
    familyId: "oras-fam-335",
    title: "Zangoose",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 335, name: "Zangoose", types: ['Normal'], era: 'hoenn', exclusiveNote: {"omegaruby":"Exclusivo de Omega Ruby (Rota 114)"} },
    ],
  },
  {
    familyId: "oras-fam-336",
    title: "Seviper",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 336, name: "Seviper", types: ['Poison'], era: 'hoenn', exclusiveNote: {"alphasapphire":"Exclusivo de Alpha Sapphire (Rota 114)"} },
    ],
  },
  {
    familyId: "oras-fam-337",
    title: "Lunatone",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 337, name: "Lunatone", types: ['Rock', 'Psychic'], era: 'hoenn', exclusiveNote: {"alphasapphire":"Exclusivo de Alpha Sapphire (Meteor Falls)"} },
    ],
  },
  {
    familyId: "oras-fam-338",
    title: "Solrock",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 338, name: "Solrock", types: ['Rock', 'Psychic'], era: 'hoenn', exclusiveNote: {"omegaruby":"Exclusivo de Omega Ruby (Meteor Falls)"} },
    ],
  },
  {
    familyId: "oras-fam-339",
    title: "Barboach",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 339, name: "Barboach", types: ['Water', 'Ground'], era: 'hoenn' },
      { pokemonId: 340, name: "Whiscash", types: ['Water', 'Ground'], era: 'hoenn', evolvesFrom: 339 },
    ],
  },
  {
    familyId: "oras-fam-341",
    title: "Corphish",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 341, name: "Corphish", types: ['Water'], era: 'hoenn' },
      { pokemonId: 342, name: "Crawdaunt", types: ['Water', 'Dark'], era: 'hoenn', evolvesFrom: 341 },
    ],
  },
  {
    familyId: "oras-fam-343",
    title: "Baltoy",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 343, name: "Baltoy", types: ['Ground', 'Psychic'], era: 'hoenn' },
      { pokemonId: 344, name: "Claydol", types: ['Ground', 'Psychic'], era: 'hoenn', evolvesFrom: 343 },
    ],
  },
  {
    familyId: "oras-fam-345",
    title: "Lileep",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 345, name: "Lileep", types: ['Rock', 'Grass'], era: 'hoenn' },
      { pokemonId: 346, name: "Cradily", types: ['Rock', 'Grass'], era: 'hoenn', evolvesFrom: 345 },
    ],
  },
  {
    familyId: "oras-fam-347",
    title: "Anorith",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 347, name: "Anorith", types: ['Rock', 'Bug'], era: 'hoenn' },
      { pokemonId: 348, name: "Armaldo", types: ['Rock', 'Bug'], era: 'hoenn', evolvesFrom: 347 },
    ],
  },
  {
    familyId: "oras-fam-174",
    title: "Igglybuff",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 174, name: "Igglybuff", types: ['Normal', 'Fairy'], era: 'hoenn' },
      { pokemonId: 39, name: "Jigglypuff", types: ['Normal', 'Fairy'], era: 'hoenn', evolvesFrom: 174 },
      { pokemonId: 40, name: "Wigglytuff", types: ['Normal', 'Fairy'], era: 'hoenn', evolvesFrom: 39 },
    ],
  },
  {
    familyId: "oras-fam-349",
    title: "Feebas",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 349, name: "Feebas", types: ['Water'], era: 'hoenn' },
      { pokemonId: 350, name: "Milotic", types: ['Water'], era: 'hoenn', evolvesFrom: 349 },
    ],
  },
  {
    familyId: "oras-fam-351",
    title: "Castform",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 351, name: "Castform", types: ['Normal'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-120",
    title: "Staryu",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 120, name: "Staryu", types: ['Water'], era: 'hoenn' },
      { pokemonId: 121, name: "Starmie", types: ['Water', 'Psychic'], era: 'hoenn', evolvesFrom: 120 },
    ],
  },
  {
    familyId: "oras-fam-352",
    title: "Kecleon",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 352, name: "Kecleon", types: ['Normal'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-353",
    title: "Shuppet",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 353, name: "Shuppet", types: ['Ghost'], era: 'hoenn' },
      { pokemonId: 354, name: "Banette", types: ['Ghost'], era: 'hoenn', evolvesFrom: 353 },
    ],
  },
  {
    familyId: "oras-fam-355",
    title: "Duskull",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 355, name: "Duskull", types: ['Ghost'], era: 'hoenn' },
      { pokemonId: 356, name: "Dusclops", types: ['Ghost'], era: 'hoenn', evolvesFrom: 355 },
      { pokemonId: 477, name: "Dusknoir", types: ['Ghost'], era: 'hoenn', evolvesFrom: 356 },
    ],
  },
  {
    familyId: "oras-fam-357",
    title: "Tropius",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 357, name: "Tropius", types: ['Grass', 'Flying'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-433",
    title: "Chingling",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 433, name: "Chingling", types: ['Psychic'], era: 'hoenn' },
      { pokemonId: 358, name: "Chimecho", types: ['Psychic'], era: 'hoenn', evolvesFrom: 433 },
    ],
  },
  {
    familyId: "oras-fam-359",
    title: "Absol",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 359, name: "Absol", types: ['Dark'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-37",
    title: "Vulpix",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 37, name: "Vulpix", types: ['Fire'], era: 'hoenn' },
      { pokemonId: 38, name: "Ninetales", types: ['Fire'], era: 'hoenn', evolvesFrom: 37 },
    ],
  },
  {
    familyId: "oras-fam-172",
    title: "Pichu",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 172, name: "Pichu", types: ['Electric'], era: 'hoenn' },
      { pokemonId: 25, name: "Pikachu", types: ['Electric'], era: 'hoenn', evolvesFrom: 172 },
      { pokemonId: 26, name: "Raichu", types: ['Electric'], era: 'hoenn', evolvesFrom: 25 },
    ],
  },
  {
    familyId: "oras-fam-54",
    title: "Psyduck",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 54, name: "Psyduck", types: ['Water'], era: 'hoenn' },
      { pokemonId: 55, name: "Golduck", types: ['Water'], era: 'hoenn', evolvesFrom: 54 },
    ],
  },
  {
    familyId: "oras-fam-360",
    title: "Wynaut",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 360, name: "Wynaut", types: ['Psychic'], era: 'hoenn' },
      { pokemonId: 202, name: "Wobbuffet", types: ['Psychic'], era: 'hoenn', evolvesFrom: 360 },
    ],
  },
  {
    familyId: "oras-fam-177",
    title: "Natu",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 177, name: "Natu", types: ['Psychic', 'Flying'], era: 'hoenn' },
      { pokemonId: 178, name: "Xatu", types: ['Psychic', 'Flying'], era: 'hoenn', evolvesFrom: 177 },
    ],
  },
  {
    familyId: "oras-fam-203",
    title: "Girafarig",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 203, name: "Girafarig", types: ['Normal', 'Psychic'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-231",
    title: "Phanpy",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 231, name: "Phanpy", types: ['Ground'], era: 'hoenn' },
      { pokemonId: 232, name: "Donphan", types: ['Ground'], era: 'hoenn', evolvesFrom: 231 },
    ],
  },
  {
    familyId: "oras-fam-127",
    title: "Pinsir",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 127, name: "Pinsir", types: ['Bug'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-214",
    title: "Heracross",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 214, name: "Heracross", types: ['Bug', 'Fighting'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-111",
    title: "Rhyhorn",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 111, name: "Rhyhorn", types: ['Ground', 'Rock'], era: 'hoenn' },
      { pokemonId: 112, name: "Rhydon", types: ['Ground', 'Rock'], era: 'hoenn', evolvesFrom: 111 },
      { pokemonId: 464, name: "Rhyperior", types: ['Ground', 'Rock'], era: 'hoenn', evolvesFrom: 112 },
    ],
  },
  {
    familyId: "oras-fam-361",
    title: "Snorunt",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 361, name: "Snorunt", types: ['Ice'], era: 'hoenn' },
      { pokemonId: 362, name: "Glalie", types: ['Ice'], era: 'hoenn', evolvesFrom: 361 },
      { pokemonId: 478, name: "Froslass", types: ['Ice', 'Ghost'], era: 'hoenn', evolvesFrom: 361 },
    ],
  },
  {
    familyId: "oras-fam-363",
    title: "Spheal",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 363, name: "Spheal", types: ['Ice', 'Water'], era: 'hoenn' },
      { pokemonId: 364, name: "Sealeo", types: ['Ice', 'Water'], era: 'hoenn', evolvesFrom: 363 },
      { pokemonId: 365, name: "Walrein", types: ['Ice', 'Water'], era: 'hoenn', evolvesFrom: 364 },
    ],
  },
  {
    familyId: "oras-fam-366",
    title: "Clamperl",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 366, name: "Clamperl", types: ['Water'], era: 'hoenn' },
      { pokemonId: 367, name: "Huntail", types: ['Water'], era: 'hoenn', evolvesFrom: 366 },
      { pokemonId: 368, name: "Gorebyss", types: ['Water'], era: 'hoenn', evolvesFrom: 366 },
    ],
  },
  {
    familyId: "oras-fam-369",
    title: "Relicanth",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 369, name: "Relicanth", types: ['Water', 'Rock'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-222",
    title: "Corsola",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 222, name: "Corsola", types: ['Water', 'Rock'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-170",
    title: "Chinchou",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 170, name: "Chinchou", types: ['Water', 'Electric'], era: 'hoenn' },
      { pokemonId: 171, name: "Lanturn", types: ['Water', 'Electric'], era: 'hoenn', evolvesFrom: 170 },
    ],
  },
  {
    familyId: "oras-fam-370",
    title: "Luvdisc",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 370, name: "Luvdisc", types: ['Water'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-116",
    title: "Horsea",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 116, name: "Horsea", types: ['Water'], era: 'hoenn' },
      { pokemonId: 117, name: "Seadra", types: ['Water'], era: 'hoenn', evolvesFrom: 116 },
      { pokemonId: 230, name: "Kingdra", types: ['Water', 'Dragon'], era: 'hoenn', evolvesFrom: 117 },
    ],
  },
  {
    familyId: "oras-fam-371",
    title: "Bagon",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 371, name: "Bagon", types: ['Dragon'], era: 'hoenn' },
      { pokemonId: 372, name: "Shelgon", types: ['Dragon'], era: 'hoenn', evolvesFrom: 371 },
      { pokemonId: 373, name: "Salamence", types: ['Dragon', 'Flying'], era: 'hoenn', evolvesFrom: 372 },
    ],
  },
  {
    familyId: "oras-fam-374",
    title: "Beldum",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 374, name: "Beldum", types: ['Steel', 'Psychic'], era: 'hoenn' },
      { pokemonId: 375, name: "Metang", types: ['Steel', 'Psychic'], era: 'hoenn', evolvesFrom: 374 },
      { pokemonId: 376, name: "Metagross", types: ['Steel', 'Psychic'], era: 'hoenn', evolvesFrom: 375 },
    ],
  },
  {
    familyId: "oras-fam-377",
    title: "Regirock",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 377, name: "Regirock", types: ['Rock'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-378",
    title: "Regice",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 378, name: "Regice", types: ['Ice'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-379",
    title: "Registeel",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 379, name: "Registeel", types: ['Steel'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-380",
    title: "Latias",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 380, name: "Latias", types: ['Dragon', 'Psychic'], era: 'hoenn', exclusiveNote: {"alphasapphire":"História em Alpha Sapphire (Southern Island)"} },
    ],
  },
  {
    familyId: "oras-fam-381",
    title: "Latios",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 381, name: "Latios", types: ['Dragon', 'Psychic'], era: 'hoenn', exclusiveNote: {"omegaruby":"História em Omega Ruby (Southern Island)"} },
    ],
  },
  {
    familyId: "oras-fam-382",
    title: "Kyogre",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 382, name: "Kyogre", types: ['Water'], era: 'hoenn', exclusiveNote: {"alphasapphire":"Lendário da capa de Alpha Sapphire (Primal Kyogre)"} },
    ],
  },
  {
    familyId: "oras-fam-383",
    title: "Groudon",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 383, name: "Groudon", types: ['Ground'], era: 'hoenn', exclusiveNote: {"omegaruby":"Lendário da capa de Omega Ruby (Primal Groudon)"} },
    ],
  },
  {
    familyId: "oras-fam-384",
    title: "Rayquaza",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 384, name: "Rayquaza", types: ['Dragon', 'Flying'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-385",
    title: "Jirachi",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 385, name: "Jirachi", types: ['Steel', 'Psychic'], era: 'hoenn' },
    ],
  },
  {
    familyId: "oras-fam-386",
    title: "Deoxys",
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 386, name: "Deoxys", types: ['Psychic'], era: 'hoenn' },
    ],
  },
];
