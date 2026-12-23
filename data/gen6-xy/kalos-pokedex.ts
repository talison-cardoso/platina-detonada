import { PokedexFamily } from '@/data/pokedex-data';

// Kalos Regional Pokédex (Central 153 + Costeira 153 + Montanha 151 = 457 registros)
// Dados base: PokéAPI / Wiki de Pokémon · Exclusivos: Pokémon X e Pokémon Y
export const KALOS_POKEDEX_FAMILIES: PokedexFamily[] = [
  {
    familyId: 'kalos-fam-650',
    title: "Chespin",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 650, name: "Chespin", types: ['Grass'], era: 'kalos-central' },
      { pokemonId: 651, name: "Quilladin", types: ['Grass'], era: 'kalos-central', evolvesFrom: 650 },
      { pokemonId: 652, name: "Chesnaught", types: ['Grass', 'Fighting'], era: 'kalos-central', evolvesFrom: 651 },
    ],
  },
  {
    familyId: 'kalos-fam-653',
    title: "Fennekin",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 653, name: "Fennekin", types: ['Fire'], era: 'kalos-central' },
      { pokemonId: 654, name: "Braixen", types: ['Fire'], era: 'kalos-central', evolvesFrom: 653 },
      { pokemonId: 655, name: "Delphox", types: ['Fire', 'Psychic'], era: 'kalos-central', evolvesFrom: 654 },
    ],
  },
  {
    familyId: 'kalos-fam-656',
    title: "Froakie",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 656, name: "Froakie", types: ['Water'], era: 'kalos-central' },
      { pokemonId: 657, name: "Frogadier", types: ['Water'], era: 'kalos-central', evolvesFrom: 656 },
      { pokemonId: 658, name: "Greninja", types: ['Water', 'Dark'], era: 'kalos-central', evolvesFrom: 657 },
    ],
  },
  {
    familyId: 'kalos-fam-659',
    title: "Bunnelby",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 659, name: "Bunnelby", types: ['Normal'], era: 'kalos-central' },
      { pokemonId: 660, name: "Diggersby", types: ['Normal', 'Ground'], era: 'kalos-central', evolvesFrom: 659 },
    ],
  },
  {
    familyId: 'kalos-fam-263',
    title: "Zigzagoon",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 263, name: "Zigzagoon", types: ['Normal'], era: 'kalos-central' },
      { pokemonId: 264, name: "Linoone", types: ['Normal'], era: 'kalos-central', evolvesFrom: 263 },
    ],
  },
  {
    familyId: 'kalos-fam-661',
    title: "Fletchling",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 661, name: "Fletchling", types: ['Normal', 'Flying'], era: 'kalos-central' },
      { pokemonId: 662, name: "Fletchinder", types: ['Fire', 'Flying'], era: 'kalos-central', evolvesFrom: 661 },
      { pokemonId: 663, name: "Talonflame", types: ['Fire', 'Flying'], era: 'kalos-central', evolvesFrom: 662 },
    ],
  },
  {
    familyId: 'kalos-fam-16',
    title: "Pidgey",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 16, name: "Pidgey", types: ['Normal', 'Flying'], era: 'kalos-central' },
      { pokemonId: 17, name: "Pidgeotto", types: ['Normal', 'Flying'], era: 'kalos-central', evolvesFrom: 16 },
      { pokemonId: 18, name: "Pidgeot", types: ['Normal', 'Flying'], era: 'kalos-central', evolvesFrom: 17 },
    ],
  },
  {
    familyId: 'kalos-fam-664',
    title: "Scatterbug",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 664, name: "Scatterbug", types: ['Bug'], era: 'kalos-central' },
      { pokemonId: 665, name: "Spewpa", types: ['Bug'], era: 'kalos-central', evolvesFrom: 664 },
      { pokemonId: 666, name: "Vivillon", types: ['Bug', 'Flying'], era: 'kalos-central', evolvesFrom: 665 },
    ],
  },
  {
    familyId: 'kalos-fam-10',
    title: "Caterpie",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 10, name: "Caterpie", types: ['Bug'], era: 'kalos-central' },
      { pokemonId: 11, name: "Metapod", types: ['Bug'], era: 'kalos-central', evolvesFrom: 10 },
      { pokemonId: 12, name: "Butterfree", types: ['Bug', 'Flying'], era: 'kalos-central', evolvesFrom: 11 },
    ],
  },
  {
    familyId: 'kalos-fam-13',
    title: "Weedle",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 13, name: "Weedle", types: ['Bug', 'Poison'], era: 'kalos-central' },
      { pokemonId: 14, name: "Kakuna", types: ['Bug', 'Poison'], era: 'kalos-central', evolvesFrom: 13 },
      { pokemonId: 15, name: "Beedrill", types: ['Bug', 'Poison'], era: 'kalos-central', evolvesFrom: 14 },
    ],
  },
  {
    familyId: 'kalos-fam-511',
    title: "Pansage",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 511, name: "Pansage", types: ['Grass'], era: 'kalos-central' },
      { pokemonId: 512, name: "Simisage", types: ['Grass'], era: 'kalos-central', evolvesFrom: 511 },
    ],
  },
  {
    familyId: 'kalos-fam-513',
    title: "Pansear",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 513, name: "Pansear", types: ['Fire'], era: 'kalos-central' },
      { pokemonId: 514, name: "Simisear", types: ['Fire'], era: 'kalos-central', evolvesFrom: 513 },
    ],
  },
  {
    familyId: 'kalos-fam-515',
    title: "Panpour",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 515, name: "Panpour", types: ['Water'], era: 'kalos-central' },
      { pokemonId: 516, name: "Simipour", types: ['Water'], era: 'kalos-central', evolvesFrom: 515 },
    ],
  },
  {
    familyId: 'kalos-fam-172',
    title: "Pichu",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 172, name: "Pichu", types: ['Electric'], era: 'kalos-central' },
      { pokemonId: 25, name: "Pikachu", types: ['Electric'], era: 'kalos-central', evolvesFrom: 172 },
      { pokemonId: 26, name: "Raichu", types: ['Electric'], era: 'kalos-central', evolvesFrom: 25 },
    ],
  },
  {
    familyId: 'kalos-fam-399',
    title: "Bidoof",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 399, name: "Bidoof", types: ['Normal'], era: 'kalos-central' },
      { pokemonId: 400, name: "Bibarel", types: ['Normal', 'Water'], era: 'kalos-central', evolvesFrom: 399 },
    ],
  },
  {
    familyId: 'kalos-fam-206',
    title: "Dunsparce",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 206, name: "Dunsparce", types: ['Normal'], era: 'kalos-central' },
    ],
  },
  {
    familyId: 'kalos-fam-298',
    title: "Azurill",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 298, name: "Azurill", types: ['Normal', 'Fairy'], era: 'kalos-central' },
      { pokemonId: 183, name: "Marill", types: ['Water', 'Fairy'], era: 'kalos-central', evolvesFrom: 298 },
      { pokemonId: 184, name: "Azumarill", types: ['Water', 'Fairy'], era: 'kalos-central', evolvesFrom: 183 },
    ],
  },
  {
    familyId: 'kalos-fam-412',
    title: "Burmy",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 412, name: "Burmy", types: ['Bug'], era: 'kalos-central' },
      { pokemonId: 413, name: "Wormadam", types: ['Bug', 'Grass'], era: 'kalos-central', evolvesFrom: 412 },
      { pokemonId: 414, name: "Mothim", types: ['Bug', 'Flying'], era: 'kalos-central', evolvesFrom: 412 },
    ],
  },
  {
    familyId: 'kalos-fam-283',
    title: "Surskit",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 283, name: "Surskit", types: ['Bug', 'Water'], era: 'kalos-central' },
      { pokemonId: 284, name: "Masquerain", types: ['Bug', 'Flying'], era: 'kalos-central', evolvesFrom: 283 },
    ],
  },
  {
    familyId: 'kalos-fam-129',
    title: "Magikarp",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 129, name: "Magikarp", types: ['Water'], era: 'kalos-central' },
      { pokemonId: 130, name: "Gyarados", types: ['Water', 'Flying'], era: 'kalos-central', evolvesFrom: 129 },
    ],
  },
  {
    familyId: 'kalos-fam-341',
    title: "Corphish",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 341, name: "Corphish", types: ['Water'], era: 'kalos-central' },
      { pokemonId: 342, name: "Crawdaunt", types: ['Water', 'Dark'], era: 'kalos-central', evolvesFrom: 341 },
    ],
  },
  {
    familyId: 'kalos-fam-118',
    title: "Goldeen",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 118, name: "Goldeen", types: ['Water'], era: 'kalos-central' },
      { pokemonId: 119, name: "Seaking", types: ['Water'], era: 'kalos-central', evolvesFrom: 118 },
    ],
  },
  {
    familyId: 'kalos-fam-318',
    title: "Carvanha",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 318, name: "Carvanha", types: ['Water', 'Dark'], era: 'kalos-central' },
      { pokemonId: 319, name: "Sharpedo", types: ['Water', 'Dark'], era: 'kalos-central', evolvesFrom: 318 },
    ],
  },
  {
    familyId: 'kalos-fam-667',
    title: "Litleo",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 667, name: "Litleo", types: ['Fire', 'Normal'], era: 'kalos-central' },
      { pokemonId: 668, name: "Pyroar", types: ['Fire', 'Normal'], era: 'kalos-central', evolvesFrom: 667 },
    ],
  },
  {
    familyId: 'kalos-fam-54',
    title: "Psyduck",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 54, name: "Psyduck", types: ['Water'], era: 'kalos-central' },
      { pokemonId: 55, name: "Golduck", types: ['Water'], era: 'kalos-central', evolvesFrom: 54 },
    ],
  },
  {
    familyId: 'kalos-fam-83',
    title: "Farfetch'd",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 83, name: "Farfetch'd", types: ['Normal', 'Flying'], era: 'kalos-central' },
    ],
  },
  {
    familyId: 'kalos-fam-447',
    title: "Riolu",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 447, name: "Riolu", types: ['Fighting'], era: 'kalos-central' },
      { pokemonId: 448, name: "Lucario", types: ['Fighting', 'Steel'], era: 'kalos-central', evolvesFrom: 447 },
    ],
  },
  {
    familyId: 'kalos-fam-280',
    title: "Ralts",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 280, name: "Ralts", types: ['Psychic', 'Fairy'], era: 'kalos-central' },
      { pokemonId: 281, name: "Kirlia", types: ['Psychic', 'Fairy'], era: 'kalos-central', evolvesFrom: 280 },
      { pokemonId: 282, name: "Gardevoir", types: ['Psychic', 'Fairy'], era: 'kalos-central', evolvesFrom: 281 },
      { pokemonId: 475, name: "Gallade", types: ['Psychic', 'Fighting'], era: 'kalos-central', evolvesFrom: 281 },
    ],
  },
  {
    familyId: 'kalos-fam-669',
    title: "Flabébé",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 669, name: "Flabébé", types: ['Fairy'], era: 'kalos-central' },
      { pokemonId: 670, name: "Floette", types: ['Fairy'], era: 'kalos-central', evolvesFrom: 669 },
      { pokemonId: 671, name: "Florges", types: ['Fairy'], era: 'kalos-central', evolvesFrom: 670 },
    ],
  },
  {
    familyId: 'kalos-fam-406',
    title: "Budew",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 406, name: "Budew", types: ['Grass', 'Poison'], era: 'kalos-central' },
      { pokemonId: 315, name: "Roselia", types: ['Grass', 'Poison'], era: 'kalos-central', evolvesFrom: 406 },
      { pokemonId: 407, name: "Roserade", types: ['Grass', 'Poison'], era: 'kalos-central', evolvesFrom: 315 },
    ],
  },
  {
    familyId: 'kalos-fam-165',
    title: "Ledyba",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 165, name: "Ledyba", types: ['Bug', 'Flying'], era: 'kalos-central' },
      { pokemonId: 166, name: "Ledian", types: ['Bug', 'Flying'], era: 'kalos-central', evolvesFrom: 165 },
    ],
  },
  {
    familyId: 'kalos-fam-415',
    title: "Combee",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 415, name: "Combee", types: ['Bug', 'Flying'], era: 'kalos-central' },
      { pokemonId: 416, name: "Vespiquen", types: ['Bug', 'Flying'], era: 'kalos-central', evolvesFrom: 415 },
    ],
  },
  {
    familyId: 'kalos-fam-300',
    title: "Skitty",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 300, name: "Skitty", types: ['Normal'], era: 'kalos-central' },
      { pokemonId: 301, name: "Delcatty", types: ['Normal'], era: 'kalos-central', evolvesFrom: 300 },
    ],
  },
  {
    familyId: 'kalos-fam-1',
    title: "Bulbasaur",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 1, name: "Bulbasaur", types: ['Grass', 'Poison'], era: 'kalos-central' },
      { pokemonId: 2, name: "Ivysaur", types: ['Grass', 'Poison'], era: 'kalos-central', evolvesFrom: 1 },
      { pokemonId: 3, name: "Venusaur", types: ['Grass', 'Poison'], era: 'kalos-central', evolvesFrom: 2 },
    ],
  },
  {
    familyId: 'kalos-fam-4',
    title: "Charmander",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 4, name: "Charmander", types: ['Fire'], era: 'kalos-central' },
      { pokemonId: 5, name: "Charmeleon", types: ['Fire'], era: 'kalos-central', evolvesFrom: 4 },
      { pokemonId: 6, name: "Charizard", types: ['Fire', 'Flying'], era: 'kalos-central', evolvesFrom: 5 },
    ],
  },
  {
    familyId: 'kalos-fam-7',
    title: "Squirtle",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 7, name: "Squirtle", types: ['Water'], era: 'kalos-central' },
      { pokemonId: 8, name: "Wartortle", types: ['Water'], era: 'kalos-central', evolvesFrom: 7 },
      { pokemonId: 9, name: "Blastoise", types: ['Water'], era: 'kalos-central', evolvesFrom: 8 },
    ],
  },
  {
    familyId: 'kalos-fam-672',
    title: "Skiddo",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 672, name: "Skiddo", types: ['Grass'], era: 'kalos-central' },
      { pokemonId: 673, name: "Gogoat", types: ['Grass'], era: 'kalos-central', evolvesFrom: 672 },
    ],
  },
  {
    familyId: 'kalos-fam-674',
    title: "Pancham",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 674, name: "Pancham", types: ['Fighting'], era: 'kalos-central' },
      { pokemonId: 675, name: "Pangoro", types: ['Fighting', 'Dark'], era: 'kalos-central', evolvesFrom: 674 },
    ],
  },
  {
    familyId: 'kalos-fam-676',
    title: "Furfrou",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 676, name: "Furfrou", types: ['Normal'], era: 'kalos-central' },
    ],
  },
  {
    familyId: 'kalos-fam-84',
    title: "Doduo",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 84, name: "Doduo", types: ['Normal', 'Flying'], era: 'kalos-central' },
      { pokemonId: 85, name: "Dodrio", types: ['Normal', 'Flying'], era: 'kalos-central', evolvesFrom: 84 },
    ],
  },
  {
    familyId: 'kalos-fam-311',
    title: "Plusle",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 311, name: "Plusle", types: ['Electric'], era: 'kalos-central' },
    ],
  },
  {
    familyId: 'kalos-fam-312',
    title: "Minun",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 312, name: "Minun", types: ['Electric'], era: 'kalos-central' },
    ],
  },
  {
    familyId: 'kalos-fam-316',
    title: "Gulpin",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 316, name: "Gulpin", types: ['Poison'], era: 'kalos-central' },
      { pokemonId: 317, name: "Swalot", types: ['Poison'], era: 'kalos-central', evolvesFrom: 316 },
    ],
  },
  {
    familyId: 'kalos-fam-559',
    title: "Scraggy",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 559, name: "Scraggy", types: ['Dark', 'Fighting'], era: 'kalos-central' },
      { pokemonId: 560, name: "Scrafty", types: ['Dark', 'Fighting'], era: 'kalos-central', evolvesFrom: 559 },
    ],
  },
  {
    familyId: 'kalos-fam-63',
    title: "Abra",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 63, name: "Abra", types: ['Psychic'], era: 'kalos-central' },
      { pokemonId: 64, name: "Kadabra", types: ['Psychic'], era: 'kalos-central', evolvesFrom: 63 },
      { pokemonId: 65, name: "Alakazam", types: ['Psychic'], era: 'kalos-central', evolvesFrom: 64 },
    ],
  },
  {
    familyId: 'kalos-fam-43',
    title: "Oddish",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 43, name: "Oddish", types: ['Grass', 'Poison'], era: 'kalos-central' },
      { pokemonId: 44, name: "Gloom", types: ['Grass', 'Poison'], era: 'kalos-central', evolvesFrom: 43 },
      { pokemonId: 45, name: "Vileplume", types: ['Grass', 'Poison'], era: 'kalos-central', evolvesFrom: 44 },
      { pokemonId: 182, name: "Bellossom", types: ['Grass'], era: 'kalos-central', evolvesFrom: 44 },
    ],
  },
  {
    familyId: 'kalos-fam-161',
    title: "Sentret",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 161, name: "Sentret", types: ['Normal'], era: 'kalos-central' },
      { pokemonId: 162, name: "Furret", types: ['Normal'], era: 'kalos-central', evolvesFrom: 161 },
    ],
  },
  {
    familyId: 'kalos-fam-290',
    title: "Nincada",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 290, name: "Nincada", types: ['Bug', 'Ground'], era: 'kalos-central' },
      { pokemonId: 291, name: "Ninjask", types: ['Bug', 'Flying'], era: 'kalos-central', evolvesFrom: 290 },
      { pokemonId: 292, name: "Shedinja", types: ['Bug', 'Ghost'], era: 'kalos-central', evolvesFrom: 290 },
    ],
  },
  {
    familyId: 'kalos-fam-677',
    title: "Espurr",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 677, name: "Espurr", types: ['Psychic'], era: 'kalos-central' },
      { pokemonId: 678, name: "Meowstic", types: ['Psychic'], era: 'kalos-central', evolvesFrom: 677 },
    ],
  },
  {
    familyId: 'kalos-fam-352',
    title: "Kecleon",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 352, name: "Kecleon", types: ['Normal'], era: 'kalos-central' },
    ],
  },
  {
    familyId: 'kalos-fam-679',
    title: "Honedge",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 679, name: "Honedge", types: ['Steel', 'Ghost'], era: 'kalos-central' },
      { pokemonId: 680, name: "Doublade", types: ['Steel', 'Ghost'], era: 'kalos-central', evolvesFrom: 679 },
      { pokemonId: 681, name: "Aegislash", types: ['Steel', 'Ghost'], era: 'kalos-central', evolvesFrom: 680 },
    ],
  },
  {
    familyId: 'kalos-fam-543',
    title: "Venipede",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 543, name: "Venipede", types: ['Bug', 'Poison'], era: 'kalos-central' },
      { pokemonId: 544, name: "Whirlipede", types: ['Bug', 'Poison'], era: 'kalos-central', evolvesFrom: 543 },
      { pokemonId: 545, name: "Scolipede", types: ['Bug', 'Poison'], era: 'kalos-central', evolvesFrom: 544 },
    ],
  },
  {
    familyId: 'kalos-fam-531',
    title: "Audino",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 531, name: "Audino", types: ['Normal'], era: 'kalos-central' },
    ],
  },
  {
    familyId: 'kalos-fam-235',
    title: "Smeargle",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 235, name: "Smeargle", types: ['Normal'], era: 'kalos-central' },
    ],
  },
  {
    familyId: 'kalos-fam-453',
    title: "Croagunk",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 453, name: "Croagunk", types: ['Poison', 'Fighting'], era: 'kalos-central' },
      { pokemonId: 454, name: "Toxicroak", types: ['Poison', 'Fighting'], era: 'kalos-central', evolvesFrom: 453 },
    ],
  },
  {
    familyId: 'kalos-fam-580',
    title: "Ducklett",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 580, name: "Ducklett", types: ['Water', 'Flying'], era: 'kalos-central' },
      { pokemonId: 581, name: "Swanna", types: ['Water', 'Flying'], era: 'kalos-central', evolvesFrom: 580 },
    ],
  },
  {
    familyId: 'kalos-fam-682',
    title: "Spritzee",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 682, name: "Spritzee", types: ['Fairy'], era: 'kalos-central', exclusiveNote: { y: "Exclusivo de Pokémon Y (Rota 7)" } },
      { pokemonId: 683, name: "Aromatisse", types: ['Fairy'], era: 'kalos-central', evolvesFrom: 682, exclusiveNote: { y: "Evolução de Spritzee (troca c/ Sachet)" } },
    ],
  },
  {
    familyId: 'kalos-fam-684',
    title: "Swirlix",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 684, name: "Swirlix", types: ['Fairy'], era: 'kalos-central', exclusiveNote: { x: "Exclusivo de Pokémon X (Rota 7)" } },
      { pokemonId: 685, name: "Slurpuff", types: ['Fairy'], era: 'kalos-central', evolvesFrom: 684, exclusiveNote: { x: "Evolução de Swirlix (troca c/ Whipped Dream)" } },
    ],
  },
  {
    familyId: 'kalos-fam-313',
    title: "Volbeat",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 313, name: "Volbeat", types: ['Bug'], era: 'kalos-central' },
    ],
  },
  {
    familyId: 'kalos-fam-314',
    title: "Illumise",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 314, name: "Illumise", types: ['Bug'], era: 'kalos-central' },
    ],
  },
  {
    familyId: 'kalos-fam-187',
    title: "Hoppip",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 187, name: "Hoppip", types: ['Grass', 'Flying'], era: 'kalos-central' },
      { pokemonId: 188, name: "Skiploom", types: ['Grass', 'Flying'], era: 'kalos-central', evolvesFrom: 187 },
      { pokemonId: 189, name: "Jumpluff", types: ['Grass', 'Flying'], era: 'kalos-central', evolvesFrom: 188 },
    ],
  },
  {
    familyId: 'kalos-fam-446',
    title: "Munchlax",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 446, name: "Munchlax", types: ['Normal'], era: 'kalos-central' },
      { pokemonId: 143, name: "Snorlax", types: ['Normal'], era: 'kalos-central', evolvesFrom: 446 },
    ],
  },
  {
    familyId: 'kalos-fam-293',
    title: "Whismur",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 293, name: "Whismur", types: ['Normal'], era: 'kalos-central' },
      { pokemonId: 294, name: "Loudred", types: ['Normal'], era: 'kalos-central', evolvesFrom: 293 },
      { pokemonId: 295, name: "Exploud", types: ['Normal'], era: 'kalos-central', evolvesFrom: 294 },
    ],
  },
  {
    familyId: 'kalos-fam-307',
    title: "Meditite",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 307, name: "Meditite", types: ['Fighting', 'Psychic'], era: 'kalos-central' },
      { pokemonId: 308, name: "Medicham", types: ['Fighting', 'Psychic'], era: 'kalos-central', evolvesFrom: 307 },
    ],
  },
  {
    familyId: 'kalos-fam-41',
    title: "Zubat",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 41, name: "Zubat", types: ['Poison', 'Flying'], era: 'kalos-central' },
      { pokemonId: 42, name: "Golbat", types: ['Poison', 'Flying'], era: 'kalos-central', evolvesFrom: 41 },
      { pokemonId: 169, name: "Crobat", types: ['Poison', 'Flying'], era: 'kalos-central', evolvesFrom: 42 },
    ],
  },
  {
    familyId: 'kalos-fam-610',
    title: "Axew",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 610, name: "Axew", types: ['Dragon'], era: 'kalos-central' },
      { pokemonId: 611, name: "Fraxure", types: ['Dragon'], era: 'kalos-central', evolvesFrom: 610 },
      { pokemonId: 612, name: "Haxorus", types: ['Dragon'], era: 'kalos-central', evolvesFrom: 611 },
    ],
  },
  {
    familyId: 'kalos-fam-719',
    title: "Diancie",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 719, name: "Diancie", types: ['Rock', 'Fairy'], era: 'kalos-central' },
    ],
  },
  {
    familyId: 'kalos-fam-720',
    title: "Hoopa",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 720, name: "Hoopa", types: ['Psychic', 'Ghost'], era: 'kalos-central' },
    ],
  },
  {
    familyId: 'kalos-fam-721',
    title: "Volcanion",
    primaryEra: 'kalos-central',
    nodes: [
      { pokemonId: 721, name: "Volcanion", types: ['Fire', 'Water'], era: 'kalos-central' },
    ],
  },
  {
    familyId: 'kalos-fam-425',
    title: "Drifloon",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 425, name: "Drifloon", types: ['Ghost', 'Flying'], era: 'kalos-coastal' },
      { pokemonId: 426, name: "Drifblim", types: ['Ghost', 'Flying'], era: 'kalos-coastal', evolvesFrom: 425 },
    ],
  },
  {
    familyId: 'kalos-fam-619',
    title: "Mienfoo",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 619, name: "Mienfoo", types: ['Fighting'], era: 'kalos-coastal' },
      { pokemonId: 620, name: "Mienshao", types: ['Fighting'], era: 'kalos-coastal', evolvesFrom: 619 },
    ],
  },
  {
    familyId: 'kalos-fam-335',
    title: "Zangoose",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 335, name: "Zangoose", types: ['Normal'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-336',
    title: "Seviper",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 336, name: "Seviper", types: ['Poison'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-325',
    title: "Spoink",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 325, name: "Spoink", types: ['Psychic'], era: 'kalos-coastal' },
      { pokemonId: 326, name: "Grumpig", types: ['Psychic'], era: 'kalos-coastal', evolvesFrom: 325 },
    ],
  },
  {
    familyId: 'kalos-fam-359',
    title: "Absol",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 359, name: "Absol", types: ['Dark'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-686',
    title: "Inkay",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 686, name: "Inkay", types: ['Dark', 'Psychic'], era: 'kalos-coastal' },
      { pokemonId: 687, name: "Malamar", types: ['Dark', 'Psychic'], era: 'kalos-coastal', evolvesFrom: 686 },
    ],
  },
  {
    familyId: 'kalos-fam-337',
    title: "Lunatone",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 337, name: "Lunatone", types: ['Rock', 'Psychic'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-338',
    title: "Solrock",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 338, name: "Solrock", types: ['Rock', 'Psychic'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-371',
    title: "Bagon",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 371, name: "Bagon", types: ['Dragon'], era: 'kalos-coastal' },
      { pokemonId: 372, name: "Shelgon", types: ['Dragon'], era: 'kalos-coastal', evolvesFrom: 371 },
      { pokemonId: 373, name: "Salamence", types: ['Dragon', 'Flying'], era: 'kalos-coastal', evolvesFrom: 372 },
    ],
  },
  {
    familyId: 'kalos-fam-278',
    title: "Wingull",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 278, name: "Wingull", types: ['Water', 'Flying'], era: 'kalos-coastal' },
      { pokemonId: 279, name: "Pelipper", types: ['Water', 'Flying'], era: 'kalos-coastal', evolvesFrom: 278 },
    ],
  },
  {
    familyId: 'kalos-fam-276',
    title: "Taillow",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 276, name: "Taillow", types: ['Normal', 'Flying'], era: 'kalos-coastal' },
      { pokemonId: 277, name: "Swellow", types: ['Normal', 'Flying'], era: 'kalos-coastal', evolvesFrom: 276 },
    ],
  },
  {
    familyId: 'kalos-fam-688',
    title: "Binacle",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 688, name: "Binacle", types: ['Rock', 'Water'], era: 'kalos-coastal' },
      { pokemonId: 689, name: "Barbaracle", types: ['Rock', 'Water'], era: 'kalos-coastal', evolvesFrom: 688 },
    ],
  },
  {
    familyId: 'kalos-fam-557',
    title: "Dwebble",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 557, name: "Dwebble", types: ['Bug', 'Rock'], era: 'kalos-coastal' },
      { pokemonId: 558, name: "Crustle", types: ['Bug', 'Rock'], era: 'kalos-coastal', evolvesFrom: 557 },
    ],
  },
  {
    familyId: 'kalos-fam-72',
    title: "Tentacool",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 72, name: "Tentacool", types: ['Water', 'Poison'], era: 'kalos-coastal' },
      { pokemonId: 73, name: "Tentacruel", types: ['Water', 'Poison'], era: 'kalos-coastal', evolvesFrom: 72 },
    ],
  },
  {
    familyId: 'kalos-fam-320',
    title: "Wailmer",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 320, name: "Wailmer", types: ['Water'], era: 'kalos-coastal' },
      { pokemonId: 321, name: "Wailord", types: ['Water'], era: 'kalos-coastal', evolvesFrom: 320 },
    ],
  },
  {
    familyId: 'kalos-fam-370',
    title: "Luvdisc",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 370, name: "Luvdisc", types: ['Water'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-690',
    title: "Skrelp",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 690, name: "Skrelp", types: ['Poison', 'Water'], era: 'kalos-coastal', exclusiveNote: { y: "Exclusivo de Pokémon Y (Cyllage / Ambrette)" } },
      { pokemonId: 691, name: "Dragalge", types: ['Poison', 'Dragon'], era: 'kalos-coastal', evolvesFrom: 690, exclusiveNote: { y: "Evolução de Skrelp (exclusivo de Y)" } },
    ],
  },
  {
    familyId: 'kalos-fam-692',
    title: "Clauncher",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 692, name: "Clauncher", types: ['Water'], era: 'kalos-coastal', exclusiveNote: { x: "Exclusivo de Pokémon X (Cyllage / Ambrette)" } },
      { pokemonId: 693, name: "Clawitzer", types: ['Water'], era: 'kalos-coastal', evolvesFrom: 692, exclusiveNote: { x: "Evolução de Clauncher (exclusivo de X)" } },
    ],
  },
  {
    familyId: 'kalos-fam-120',
    title: "Staryu",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 120, name: "Staryu", types: ['Water'], era: 'kalos-coastal', exclusiveNote: { x: "Exclusivo de Pokémon X (Rota 8 — Good Rod)" } },
      { pokemonId: 121, name: "Starmie", types: ['Water', 'Psychic'], era: 'kalos-coastal', evolvesFrom: 120, exclusiveNote: { x: "Evolução de Staryu (exclusivo de X)" } },
    ],
  },
  {
    familyId: 'kalos-fam-90',
    title: "Shellder",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 90, name: "Shellder", types: ['Water'], era: 'kalos-coastal', exclusiveNote: { y: "Exclusivo de Pokémon Y (Rota 8 — Good Rod)" } },
      { pokemonId: 91, name: "Cloyster", types: ['Water', 'Ice'], era: 'kalos-coastal', evolvesFrom: 90, exclusiveNote: { y: "Evolução de Shellder (exclusivo de Y)" } },
    ],
  },
  {
    familyId: 'kalos-fam-211',
    title: "Qwilfish",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 211, name: "Qwilfish", types: ['Water', 'Poison'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-116',
    title: "Horsea",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 116, name: "Horsea", types: ['Water'], era: 'kalos-coastal' },
      { pokemonId: 117, name: "Seadra", types: ['Water'], era: 'kalos-coastal', evolvesFrom: 116 },
      { pokemonId: 230, name: "Kingdra", types: ['Water', 'Dragon'], era: 'kalos-coastal', evolvesFrom: 117 },
    ],
  },
  {
    familyId: 'kalos-fam-369',
    title: "Relicanth",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 369, name: "Relicanth", types: ['Water', 'Rock'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-551',
    title: "Sandile",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 551, name: "Sandile", types: ['Ground', 'Dark'], era: 'kalos-coastal' },
      { pokemonId: 552, name: "Krokorok", types: ['Ground', 'Dark'], era: 'kalos-coastal', evolvesFrom: 551 },
      { pokemonId: 553, name: "Krookodile", types: ['Ground', 'Dark'], era: 'kalos-coastal', evolvesFrom: 552 },
    ],
  },
  {
    familyId: 'kalos-fam-694',
    title: "Helioptile",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 694, name: "Helioptile", types: ['Electric', 'Normal'], era: 'kalos-coastal' },
      { pokemonId: 695, name: "Heliolisk", types: ['Electric', 'Normal'], era: 'kalos-coastal', evolvesFrom: 694 },
    ],
  },
  {
    familyId: 'kalos-fam-449',
    title: "Hippopotas",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 449, name: "Hippopotas", types: ['Ground'], era: 'kalos-coastal' },
      { pokemonId: 450, name: "Hippowdon", types: ['Ground'], era: 'kalos-coastal', evolvesFrom: 449 },
    ],
  },
  {
    familyId: 'kalos-fam-111',
    title: "Rhyhorn",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 111, name: "Rhyhorn", types: ['Ground', 'Rock'], era: 'kalos-coastal' },
      { pokemonId: 112, name: "Rhydon", types: ['Ground', 'Rock'], era: 'kalos-coastal', evolvesFrom: 111 },
      { pokemonId: 464, name: "Rhyperior", types: ['Ground', 'Rock'], era: 'kalos-coastal', evolvesFrom: 112 },
    ],
  },
  {
    familyId: 'kalos-fam-95',
    title: "Onix",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 95, name: "Onix", types: ['Rock', 'Ground'], era: 'kalos-coastal' },
      { pokemonId: 208, name: "Steelix", types: ['Steel', 'Ground'], era: 'kalos-coastal', evolvesFrom: 95 },
    ],
  },
  {
    familyId: 'kalos-fam-527',
    title: "Woobat",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 527, name: "Woobat", types: ['Psychic', 'Flying'], era: 'kalos-coastal' },
      { pokemonId: 528, name: "Swoobat", types: ['Psychic', 'Flying'], era: 'kalos-coastal', evolvesFrom: 527 },
    ],
  },
  {
    familyId: 'kalos-fam-66',
    title: "Machop",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 66, name: "Machop", types: ['Fighting'], era: 'kalos-coastal' },
      { pokemonId: 67, name: "Machoke", types: ['Fighting'], era: 'kalos-coastal', evolvesFrom: 66 },
      { pokemonId: 68, name: "Machamp", types: ['Fighting'], era: 'kalos-coastal', evolvesFrom: 67 },
    ],
  },
  {
    familyId: 'kalos-fam-104',
    title: "Cubone",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 104, name: "Cubone", types: ['Ground'], era: 'kalos-coastal' },
      { pokemonId: 105, name: "Marowak", types: ['Ground'], era: 'kalos-coastal', evolvesFrom: 104 },
    ],
  },
  {
    familyId: 'kalos-fam-115',
    title: "Kangaskhan",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 115, name: "Kangaskhan", types: ['Normal'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-303',
    title: "Mawile",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 303, name: "Mawile", types: ['Steel', 'Fairy'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-696',
    title: "Tyrunt",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 696, name: "Tyrunt", types: ['Rock', 'Dragon'], era: 'kalos-coastal' },
      { pokemonId: 697, name: "Tyrantrum", types: ['Rock', 'Dragon'], era: 'kalos-coastal', evolvesFrom: 696 },
    ],
  },
  {
    familyId: 'kalos-fam-698',
    title: "Amaura",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 698, name: "Amaura", types: ['Rock', 'Ice'], era: 'kalos-coastal' },
      { pokemonId: 699, name: "Aurorus", types: ['Rock', 'Ice'], era: 'kalos-coastal', evolvesFrom: 698 },
    ],
  },
  {
    familyId: 'kalos-fam-142',
    title: "Aerodactyl",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 142, name: "Aerodactyl", types: ['Rock', 'Flying'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-597',
    title: "Ferroseed",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 597, name: "Ferroseed", types: ['Grass', 'Steel'], era: 'kalos-coastal' },
      { pokemonId: 598, name: "Ferrothorn", types: ['Grass', 'Steel'], era: 'kalos-coastal', evolvesFrom: 597 },
    ],
  },
  {
    familyId: 'kalos-fam-209',
    title: "Snubbull",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 209, name: "Snubbull", types: ['Fairy'], era: 'kalos-coastal' },
      { pokemonId: 210, name: "Granbull", types: ['Fairy'], era: 'kalos-coastal', evolvesFrom: 209 },
    ],
  },
  {
    familyId: 'kalos-fam-309',
    title: "Electrike",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 309, name: "Electrike", types: ['Electric'], era: 'kalos-coastal', exclusiveNote: { y: "Exclusivo de Pokémon Y (Rota 10)" } },
      { pokemonId: 310, name: "Manectric", types: ['Electric'], era: 'kalos-coastal', evolvesFrom: 309, exclusiveNote: { y: "Evolução de Electrike (exclusivo de Y)" } },
    ],
  },
  {
    familyId: 'kalos-fam-228',
    title: "Houndour",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 228, name: "Houndour", types: ['Dark', 'Fire'], era: 'kalos-coastal', exclusiveNote: { x: "Exclusivo de Pokémon X (Rota 10)" } },
      { pokemonId: 229, name: "Houndoom", types: ['Dark', 'Fire'], era: 'kalos-coastal', evolvesFrom: 228, exclusiveNote: { x: "Evolução de Houndour (exclusivo de X)" } },
    ],
  },
  {
    familyId: 'kalos-fam-133',
    title: "Eevee",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 133, name: "Eevee", types: ['Normal'], era: 'kalos-coastal' },
      { pokemonId: 134, name: "Vaporeon", types: ['Water'], era: 'kalos-coastal', evolvesFrom: 133 },
      { pokemonId: 135, name: "Jolteon", types: ['Electric'], era: 'kalos-coastal', evolvesFrom: 133 },
      { pokemonId: 136, name: "Flareon", types: ['Fire'], era: 'kalos-coastal', evolvesFrom: 133 },
      { pokemonId: 196, name: "Espeon", types: ['Psychic'], era: 'kalos-coastal', evolvesFrom: 133 },
      { pokemonId: 197, name: "Umbreon", types: ['Dark'], era: 'kalos-coastal', evolvesFrom: 133 },
      { pokemonId: 470, name: "Leafeon", types: ['Grass'], era: 'kalos-coastal', evolvesFrom: 133 },
      { pokemonId: 471, name: "Glaceon", types: ['Ice'], era: 'kalos-coastal', evolvesFrom: 133 },
      { pokemonId: 700, name: "Sylveon", types: ['Fairy'], era: 'kalos-coastal', evolvesFrom: 133 },
    ],
  },
  {
    familyId: 'kalos-fam-587',
    title: "Emolga",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 587, name: "Emolga", types: ['Electric', 'Flying'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-193',
    title: "Yanma",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 193, name: "Yanma", types: ['Bug', 'Flying'], era: 'kalos-coastal' },
      { pokemonId: 469, name: "Yanmega", types: ['Bug', 'Flying'], era: 'kalos-coastal', evolvesFrom: 193 },
    ],
  },
  {
    familyId: 'kalos-fam-701',
    title: "Hawlucha",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 701, name: "Hawlucha", types: ['Fighting', 'Flying'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-561',
    title: "Sigilyph",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 561, name: "Sigilyph", types: ['Psychic', 'Flying'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-622',
    title: "Golett",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 622, name: "Golett", types: ['Ground', 'Ghost'], era: 'kalos-coastal' },
      { pokemonId: 623, name: "Golurk", types: ['Ground', 'Ghost'], era: 'kalos-coastal', evolvesFrom: 622 },
    ],
  },
  {
    familyId: 'kalos-fam-299',
    title: "Nosepass",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 299, name: "Nosepass", types: ['Rock'], era: 'kalos-coastal' },
      { pokemonId: 476, name: "Probopass", types: ['Rock', 'Steel'], era: 'kalos-coastal', evolvesFrom: 299 },
    ],
  },
  {
    familyId: 'kalos-fam-296',
    title: "Makuhita",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 296, name: "Makuhita", types: ['Fighting'], era: 'kalos-coastal' },
      { pokemonId: 297, name: "Hariyama", types: ['Fighting'], era: 'kalos-coastal', evolvesFrom: 296 },
    ],
  },
  {
    familyId: 'kalos-fam-538',
    title: "Throh",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 538, name: "Throh", types: ['Fighting'], era: 'kalos-coastal', exclusiveNote: { y: "Exclusivo de Pokémon Y (Rota 11)" } },
    ],
  },
  {
    familyId: 'kalos-fam-539',
    title: "Sawk",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 539, name: "Sawk", types: ['Fighting'], era: 'kalos-coastal', exclusiveNote: { x: "Exclusivo de Pokémon X (Rota 11)" } },
    ],
  },
  {
    familyId: 'kalos-fam-396',
    title: "Starly",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 396, name: "Starly", types: ['Normal', 'Flying'], era: 'kalos-coastal' },
      { pokemonId: 397, name: "Staravia", types: ['Normal', 'Flying'], era: 'kalos-coastal', evolvesFrom: 396 },
      { pokemonId: 398, name: "Staraptor", types: ['Normal', 'Flying'], era: 'kalos-coastal', evolvesFrom: 397 },
    ],
  },
  {
    familyId: 'kalos-fam-434',
    title: "Stunky",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 434, name: "Stunky", types: ['Poison', 'Dark'], era: 'kalos-coastal' },
      { pokemonId: 435, name: "Skuntank", types: ['Poison', 'Dark'], era: 'kalos-coastal', evolvesFrom: 434 },
    ],
  },
  {
    familyId: 'kalos-fam-29',
    title: "Nidoran♀",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 29, name: "Nidoran♀", types: ['Poison'], era: 'kalos-coastal' },
      { pokemonId: 30, name: "Nidorina", types: ['Poison'], era: 'kalos-coastal', evolvesFrom: 29 },
      { pokemonId: 31, name: "Nidoqueen", types: ['Poison', 'Ground'], era: 'kalos-coastal', evolvesFrom: 30 },
    ],
  },
  {
    familyId: 'kalos-fam-32',
    title: "Nidoran♂",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 32, name: "Nidoran♂", types: ['Poison'], era: 'kalos-coastal' },
      { pokemonId: 33, name: "Nidorino", types: ['Poison'], era: 'kalos-coastal', evolvesFrom: 32 },
      { pokemonId: 34, name: "Nidoking", types: ['Poison', 'Ground'], era: 'kalos-coastal', evolvesFrom: 33 },
    ],
  },
  {
    familyId: 'kalos-fam-702',
    title: "Dedenne",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 702, name: "Dedenne", types: ['Electric', 'Fairy'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-433',
    title: "Chingling",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 433, name: "Chingling", types: ['Psychic'], era: 'kalos-coastal' },
      { pokemonId: 358, name: "Chimecho", types: ['Psychic'], era: 'kalos-coastal', evolvesFrom: 433 },
    ],
  },
  {
    familyId: 'kalos-fam-439',
    title: "Mime Jr.",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 439, name: "Mime Jr.", types: ['Psychic', 'Fairy'], era: 'kalos-coastal' },
      { pokemonId: 122, name: "Mr. Mime", types: ['Psychic', 'Fairy'], era: 'kalos-coastal', evolvesFrom: 439 },
    ],
  },
  {
    familyId: 'kalos-fam-577',
    title: "Solosis",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 577, name: "Solosis", types: ['Psychic'], era: 'kalos-coastal' },
      { pokemonId: 578, name: "Duosion", types: ['Psychic'], era: 'kalos-coastal', evolvesFrom: 577 },
      { pokemonId: 579, name: "Reuniclus", types: ['Psychic'], era: 'kalos-coastal', evolvesFrom: 578 },
    ],
  },
  {
    familyId: 'kalos-fam-360',
    title: "Wynaut",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 360, name: "Wynaut", types: ['Psychic'], era: 'kalos-coastal' },
      { pokemonId: 202, name: "Wobbuffet", types: ['Psychic'], era: 'kalos-coastal', evolvesFrom: 360 },
    ],
  },
  {
    familyId: 'kalos-fam-524',
    title: "Roggenrola",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 524, name: "Roggenrola", types: ['Rock'], era: 'kalos-coastal' },
      { pokemonId: 525, name: "Boldore", types: ['Rock'], era: 'kalos-coastal', evolvesFrom: 524 },
      { pokemonId: 526, name: "Gigalith", types: ['Rock'], era: 'kalos-coastal', evolvesFrom: 525 },
    ],
  },
  {
    familyId: 'kalos-fam-302',
    title: "Sableye",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 302, name: "Sableye", types: ['Dark', 'Ghost'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-703',
    title: "Carbink",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 703, name: "Carbink", types: ['Rock', 'Fairy'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-128',
    title: "Tauros",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 128, name: "Tauros", types: ['Normal'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-241',
    title: "Miltank",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 241, name: "Miltank", types: ['Normal'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-179',
    title: "Mareep",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 179, name: "Mareep", types: ['Electric'], era: 'kalos-coastal' },
      { pokemonId: 180, name: "Flaaffy", types: ['Electric'], era: 'kalos-coastal', evolvesFrom: 179 },
      { pokemonId: 181, name: "Ampharos", types: ['Electric'], era: 'kalos-coastal', evolvesFrom: 180 },
    ],
  },
  {
    familyId: 'kalos-fam-127',
    title: "Pinsir",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 127, name: "Pinsir", types: ['Bug'], era: 'kalos-coastal', exclusiveNote: { x: "Exclusivo de Pokémon X (Rota 12)" } },
    ],
  },
  {
    familyId: 'kalos-fam-214',
    title: "Heracross",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 214, name: "Heracross", types: ['Bug', 'Fighting'], era: 'kalos-coastal', exclusiveNote: { y: "Exclusivo de Pokémon Y (Rota 12)" } },
    ],
  },
  {
    familyId: 'kalos-fam-417',
    title: "Pachirisu",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 417, name: "Pachirisu", types: ['Electric'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-79',
    title: "Slowpoke",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 79, name: "Slowpoke", types: ['Water', 'Psychic'], era: 'kalos-coastal' },
      { pokemonId: 80, name: "Slowbro", types: ['Water', 'Psychic'], era: 'kalos-coastal', evolvesFrom: 79 },
      { pokemonId: 199, name: "Slowking", types: ['Water', 'Psychic'], era: 'kalos-coastal', evolvesFrom: 79 },
    ],
  },
  {
    familyId: 'kalos-fam-102',
    title: "Exeggcute",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 102, name: "Exeggcute", types: ['Grass', 'Psychic'], era: 'kalos-coastal' },
      { pokemonId: 103, name: "Exeggutor", types: ['Grass', 'Psychic'], era: 'kalos-coastal', evolvesFrom: 102 },
    ],
  },
  {
    familyId: 'kalos-fam-441',
    title: "Chatot",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 441, name: "Chatot", types: ['Normal', 'Flying'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-458',
    title: "Mantyke",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 458, name: "Mantyke", types: ['Water', 'Flying'], era: 'kalos-coastal' },
      { pokemonId: 226, name: "Mantine", types: ['Water', 'Flying'], era: 'kalos-coastal', evolvesFrom: 458 },
    ],
  },
  {
    familyId: 'kalos-fam-366',
    title: "Clamperl",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 366, name: "Clamperl", types: ['Water'], era: 'kalos-coastal' },
      { pokemonId: 367, name: "Huntail", types: ['Water'], era: 'kalos-coastal', evolvesFrom: 366 },
      { pokemonId: 368, name: "Gorebyss", types: ['Water'], era: 'kalos-coastal', evolvesFrom: 366 },
    ],
  },
  {
    familyId: 'kalos-fam-223',
    title: "Remoraid",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 223, name: "Remoraid", types: ['Water'], era: 'kalos-coastal' },
      { pokemonId: 224, name: "Octillery", types: ['Water'], era: 'kalos-coastal', evolvesFrom: 223 },
    ],
  },
  {
    familyId: 'kalos-fam-222',
    title: "Corsola",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 222, name: "Corsola", types: ['Water', 'Rock'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-170',
    title: "Chinchou",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 170, name: "Chinchou", types: ['Water', 'Electric'], era: 'kalos-coastal' },
      { pokemonId: 171, name: "Lanturn", types: ['Water', 'Electric'], era: 'kalos-coastal', evolvesFrom: 170 },
    ],
  },
  {
    familyId: 'kalos-fam-594',
    title: "Alomomola",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 594, name: "Alomomola", types: ['Water'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-131',
    title: "Lapras",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 131, name: "Lapras", types: ['Water', 'Ice'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-144',
    title: "Articuno",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 144, name: "Articuno", types: ['Ice', 'Flying'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-145',
    title: "Zapdos",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 145, name: "Zapdos", types: ['Electric', 'Flying'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-146',
    title: "Moltres",
    primaryEra: 'kalos-coastal',
    nodes: [
      { pokemonId: 146, name: "Moltres", types: ['Fire', 'Flying'], era: 'kalos-coastal' },
    ],
  },
  {
    familyId: 'kalos-fam-50',
    title: "Diglett",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 50, name: "Diglett", types: ['Ground'], era: 'kalos-mountain' },
      { pokemonId: 51, name: "Dugtrio", types: ['Ground'], era: 'kalos-mountain', evolvesFrom: 50 },
    ],
  },
  {
    familyId: 'kalos-fam-328',
    title: "Trapinch",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 328, name: "Trapinch", types: ['Ground'], era: 'kalos-mountain' },
      { pokemonId: 329, name: "Vibrava", types: ['Ground', 'Dragon'], era: 'kalos-mountain', evolvesFrom: 328 },
      { pokemonId: 330, name: "Flygon", types: ['Ground', 'Dragon'], era: 'kalos-mountain', evolvesFrom: 329 },
    ],
  },
  {
    familyId: 'kalos-fam-443',
    title: "Gible",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 443, name: "Gible", types: ['Dragon', 'Ground'], era: 'kalos-mountain' },
      { pokemonId: 444, name: "Gabite", types: ['Dragon', 'Ground'], era: 'kalos-mountain', evolvesFrom: 443 },
      { pokemonId: 445, name: "Garchomp", types: ['Dragon', 'Ground'], era: 'kalos-mountain', evolvesFrom: 444 },
    ],
  },
  {
    familyId: 'kalos-fam-74',
    title: "Geodude",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 74, name: "Geodude", types: ['Rock', 'Ground'], era: 'kalos-mountain' },
      { pokemonId: 75, name: "Graveler", types: ['Rock', 'Ground'], era: 'kalos-mountain', evolvesFrom: 74 },
      { pokemonId: 76, name: "Golem", types: ['Rock', 'Ground'], era: 'kalos-mountain', evolvesFrom: 75 },
    ],
  },
  {
    familyId: 'kalos-fam-218',
    title: "Slugma",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 218, name: "Slugma", types: ['Fire'], era: 'kalos-mountain' },
      { pokemonId: 219, name: "Magcargo", types: ['Fire', 'Rock'], era: 'kalos-mountain', evolvesFrom: 218 },
    ],
  },
  {
    familyId: 'kalos-fam-213',
    title: "Shuckle",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 213, name: "Shuckle", types: ['Bug', 'Rock'], era: 'kalos-mountain' },
    ],
  },
  {
    familyId: 'kalos-fam-451',
    title: "Skorupi",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 451, name: "Skorupi", types: ['Poison', 'Bug'], era: 'kalos-mountain' },
      { pokemonId: 452, name: "Drapion", types: ['Poison', 'Dark'], era: 'kalos-mountain', evolvesFrom: 451 },
    ],
  },
  {
    familyId: 'kalos-fam-194',
    title: "Wooper",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 194, name: "Wooper", types: ['Water', 'Ground'], era: 'kalos-mountain' },
      { pokemonId: 195, name: "Quagsire", types: ['Water', 'Ground'], era: 'kalos-mountain', evolvesFrom: 194 },
    ],
  },
  {
    familyId: 'kalos-fam-704',
    title: "Goomy",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 704, name: "Goomy", types: ['Dragon'], era: 'kalos-mountain' },
      { pokemonId: 705, name: "Sliggoo", types: ['Dragon'], era: 'kalos-mountain', evolvesFrom: 704 },
      { pokemonId: 706, name: "Goodra", types: ['Dragon'], era: 'kalos-mountain', evolvesFrom: 705 },
    ],
  },
  {
    familyId: 'kalos-fam-588',
    title: "Karrablast",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 588, name: "Karrablast", types: ['Bug'], era: 'kalos-mountain' },
      { pokemonId: 589, name: "Escavalier", types: ['Bug', 'Steel'], era: 'kalos-mountain', evolvesFrom: 588 },
    ],
  },
  {
    familyId: 'kalos-fam-616',
    title: "Shelmet",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 616, name: "Shelmet", types: ['Bug'], era: 'kalos-mountain' },
      { pokemonId: 617, name: "Accelgor", types: ['Bug'], era: 'kalos-mountain', evolvesFrom: 616 },
    ],
  },
  {
    familyId: 'kalos-fam-69',
    title: "Bellsprout",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 69, name: "Bellsprout", types: ['Grass', 'Poison'], era: 'kalos-mountain' },
      { pokemonId: 70, name: "Weepinbell", types: ['Grass', 'Poison'], era: 'kalos-mountain', evolvesFrom: 69 },
      { pokemonId: 71, name: "Victreebel", types: ['Grass', 'Poison'], era: 'kalos-mountain', evolvesFrom: 70 },
    ],
  },
  {
    familyId: 'kalos-fam-455',
    title: "Carnivine",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 455, name: "Carnivine", types: ['Grass'], era: 'kalos-mountain' },
    ],
  },
  {
    familyId: 'kalos-fam-92',
    title: "Gastly",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 92, name: "Gastly", types: ['Ghost', 'Poison'], era: 'kalos-mountain' },
      { pokemonId: 93, name: "Haunter", types: ['Ghost', 'Poison'], era: 'kalos-mountain', evolvesFrom: 92 },
      { pokemonId: 94, name: "Gengar", types: ['Ghost', 'Poison'], era: 'kalos-mountain', evolvesFrom: 93 },
    ],
  },
  {
    familyId: 'kalos-fam-60',
    title: "Poliwag",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 60, name: "Poliwag", types: ['Water'], era: 'kalos-mountain' },
      { pokemonId: 61, name: "Poliwhirl", types: ['Water'], era: 'kalos-mountain', evolvesFrom: 60 },
      { pokemonId: 62, name: "Poliwrath", types: ['Water', 'Fighting'], era: 'kalos-mountain', evolvesFrom: 61 },
      { pokemonId: 186, name: "Politoed", types: ['Water'], era: 'kalos-mountain', evolvesFrom: 61 },
    ],
  },
  {
    familyId: 'kalos-fam-23',
    title: "Ekans",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 23, name: "Ekans", types: ['Poison'], era: 'kalos-mountain' },
      { pokemonId: 24, name: "Arbok", types: ['Poison'], era: 'kalos-mountain', evolvesFrom: 23 },
    ],
  },
  {
    familyId: 'kalos-fam-618',
    title: "Stunfisk",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 618, name: "Stunfisk", types: ['Ground', 'Electric'], era: 'kalos-mountain' },
    ],
  },
  {
    familyId: 'kalos-fam-339',
    title: "Barboach",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 339, name: "Barboach", types: ['Water', 'Ground'], era: 'kalos-mountain' },
      { pokemonId: 340, name: "Whiscash", types: ['Water', 'Ground'], era: 'kalos-mountain', evolvesFrom: 339 },
    ],
  },
  {
    familyId: 'kalos-fam-509',
    title: "Purrloin",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 509, name: "Purrloin", types: ['Dark'], era: 'kalos-mountain', exclusiveNote: { y: "Exclusivo de Pokémon Y (Friend Safari)" } },
      { pokemonId: 510, name: "Liepard", types: ['Dark'], era: 'kalos-mountain', evolvesFrom: 509, exclusiveNote: { y: "Evolução de Purrloin (exclusivo de Y)" } },
    ],
  },
  {
    familyId: 'kalos-fam-261',
    title: "Poochyena",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 261, name: "Poochyena", types: ['Dark'], era: 'kalos-mountain', exclusiveNote: { x: "Exclusivo de Pokémon X (Friend Safari)" } },
      { pokemonId: 262, name: "Mightyena", types: ['Dark'], era: 'kalos-mountain', evolvesFrom: 261, exclusiveNote: { x: "Evolução de Poochyena (exclusivo de X)" } },
    ],
  },
  {
    familyId: 'kalos-fam-504',
    title: "Patrat",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 504, name: "Patrat", types: ['Normal'], era: 'kalos-mountain' },
      { pokemonId: 505, name: "Watchog", types: ['Normal'], era: 'kalos-mountain', evolvesFrom: 504 },
    ],
  },
  {
    familyId: 'kalos-fam-624',
    title: "Pawniard",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 624, name: "Pawniard", types: ['Dark', 'Steel'], era: 'kalos-mountain' },
      { pokemonId: 625, name: "Bisharp", types: ['Dark', 'Steel'], era: 'kalos-mountain', evolvesFrom: 624 },
    ],
  },
  {
    familyId: 'kalos-fam-707',
    title: "Klefki",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 707, name: "Klefki", types: ['Steel', 'Fairy'], era: 'kalos-mountain' },
    ],
  },
  {
    familyId: 'kalos-fam-198',
    title: "Murkrow",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 198, name: "Murkrow", types: ['Dark', 'Flying'], era: 'kalos-mountain' },
      { pokemonId: 430, name: "Honchkrow", types: ['Dark', 'Flying'], era: 'kalos-mountain', evolvesFrom: 198 },
    ],
  },
  {
    familyId: 'kalos-fam-590',
    title: "Foongus",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 590, name: "Foongus", types: ['Grass', 'Poison'], era: 'kalos-mountain' },
      { pokemonId: 591, name: "Amoonguss", types: ['Grass', 'Poison'], era: 'kalos-mountain', evolvesFrom: 590 },
    ],
  },
  {
    familyId: 'kalos-fam-270',
    title: "Lotad",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 270, name: "Lotad", types: ['Water', 'Grass'], era: 'kalos-mountain' },
      { pokemonId: 271, name: "Lombre", types: ['Water', 'Grass'], era: 'kalos-mountain', evolvesFrom: 270 },
      { pokemonId: 272, name: "Ludicolo", types: ['Water', 'Grass'], era: 'kalos-mountain', evolvesFrom: 271 },
    ],
  },
  {
    familyId: 'kalos-fam-418',
    title: "Buizel",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 418, name: "Buizel", types: ['Water'], era: 'kalos-mountain' },
      { pokemonId: 419, name: "Floatzel", types: ['Water'], era: 'kalos-mountain', evolvesFrom: 418 },
    ],
  },
  {
    familyId: 'kalos-fam-550',
    title: "Basculin",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 550, name: "Basculin", types: ['Water'], era: 'kalos-mountain' },
    ],
  },
  {
    familyId: 'kalos-fam-708',
    title: "Phantump",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 708, name: "Phantump", types: ['Ghost', 'Grass'], era: 'kalos-mountain' },
      { pokemonId: 709, name: "Trevenant", types: ['Ghost', 'Grass'], era: 'kalos-mountain', evolvesFrom: 708 },
    ],
  },
  {
    familyId: 'kalos-fam-710',
    title: "Pumpkaboo",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 710, name: "Pumpkaboo", types: ['Ghost', 'Grass'], era: 'kalos-mountain' },
      { pokemonId: 711, name: "Gourgeist", types: ['Ghost', 'Grass'], era: 'kalos-mountain', evolvesFrom: 710 },
    ],
  },
  {
    familyId: 'kalos-fam-607',
    title: "Litwick",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 607, name: "Litwick", types: ['Ghost', 'Fire'], era: 'kalos-mountain' },
      { pokemonId: 608, name: "Lampent", types: ['Ghost', 'Fire'], era: 'kalos-mountain', evolvesFrom: 607 },
      { pokemonId: 609, name: "Chandelure", types: ['Ghost', 'Fire'], era: 'kalos-mountain', evolvesFrom: 608 },
    ],
  },
  {
    familyId: 'kalos-fam-479',
    title: "Rotom",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 479, name: "Rotom", types: ['Electric', 'Ghost'], era: 'kalos-mountain' },
    ],
  },
  {
    familyId: 'kalos-fam-81',
    title: "Magnemite",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 81, name: "Magnemite", types: ['Electric', 'Steel'], era: 'kalos-mountain' },
      { pokemonId: 82, name: "Magneton", types: ['Electric', 'Steel'], era: 'kalos-mountain', evolvesFrom: 81 },
      { pokemonId: 462, name: "Magnezone", types: ['Electric', 'Steel'], era: 'kalos-mountain', evolvesFrom: 82 },
    ],
  },
  {
    familyId: 'kalos-fam-100',
    title: "Voltorb",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 100, name: "Voltorb", types: ['Electric'], era: 'kalos-mountain' },
      { pokemonId: 101, name: "Electrode", types: ['Electric'], era: 'kalos-mountain', evolvesFrom: 100 },
    ],
  },
  {
    familyId: 'kalos-fam-568',
    title: "Trubbish",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 568, name: "Trubbish", types: ['Poison'], era: 'kalos-mountain' },
      { pokemonId: 569, name: "Garbodor", types: ['Poison'], era: 'kalos-mountain', evolvesFrom: 568 },
    ],
  },
  {
    familyId: 'kalos-fam-220',
    title: "Swinub",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 220, name: "Swinub", types: ['Ice', 'Ground'], era: 'kalos-mountain' },
      { pokemonId: 221, name: "Piloswine", types: ['Ice', 'Ground'], era: 'kalos-mountain', evolvesFrom: 220 },
      { pokemonId: 473, name: "Mamoswine", types: ['Ice', 'Ground'], era: 'kalos-mountain', evolvesFrom: 221 },
    ],
  },
  {
    familyId: 'kalos-fam-712',
    title: "Bergmite",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 712, name: "Bergmite", types: ['Ice'], era: 'kalos-mountain' },
      { pokemonId: 713, name: "Avalugg", types: ['Ice'], era: 'kalos-mountain', evolvesFrom: 712 },
    ],
  },
  {
    familyId: 'kalos-fam-613',
    title: "Cubchoo",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 613, name: "Cubchoo", types: ['Ice'], era: 'kalos-mountain' },
      { pokemonId: 614, name: "Beartic", types: ['Ice'], era: 'kalos-mountain', evolvesFrom: 613 },
    ],
  },
  {
    familyId: 'kalos-fam-238',
    title: "Smoochum",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 238, name: "Smoochum", types: ['Ice', 'Psychic'], era: 'kalos-mountain' },
      { pokemonId: 124, name: "Jynx", types: ['Ice', 'Psychic'], era: 'kalos-mountain', evolvesFrom: 238 },
    ],
  },
  {
    familyId: 'kalos-fam-582',
    title: "Vanillite",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 582, name: "Vanillite", types: ['Ice'], era: 'kalos-mountain' },
      { pokemonId: 583, name: "Vanillish", types: ['Ice'], era: 'kalos-mountain', evolvesFrom: 582 },
      { pokemonId: 584, name: "Vanilluxe", types: ['Ice'], era: 'kalos-mountain', evolvesFrom: 583 },
    ],
  },
  {
    familyId: 'kalos-fam-459',
    title: "Snover",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 459, name: "Snover", types: ['Grass', 'Ice'], era: 'kalos-mountain' },
      { pokemonId: 460, name: "Abomasnow", types: ['Grass', 'Ice'], era: 'kalos-mountain', evolvesFrom: 459 },
    ],
  },
  {
    familyId: 'kalos-fam-225',
    title: "Delibird",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 225, name: "Delibird", types: ['Ice', 'Flying'], era: 'kalos-mountain' },
    ],
  },
  {
    familyId: 'kalos-fam-215',
    title: "Sneasel",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 215, name: "Sneasel", types: ['Dark', 'Ice'], era: 'kalos-mountain' },
      { pokemonId: 461, name: "Weavile", types: ['Dark', 'Ice'], era: 'kalos-mountain', evolvesFrom: 215 },
    ],
  },
  {
    familyId: 'kalos-fam-532',
    title: "Timburr",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 532, name: "Timburr", types: ['Fighting'], era: 'kalos-mountain' },
      { pokemonId: 533, name: "Gurdurr", types: ['Fighting'], era: 'kalos-mountain', evolvesFrom: 532 },
      { pokemonId: 534, name: "Conkeldurr", types: ['Fighting'], era: 'kalos-mountain', evolvesFrom: 533 },
    ],
  },
  {
    familyId: 'kalos-fam-324',
    title: "Torkoal",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 324, name: "Torkoal", types: ['Fire'], era: 'kalos-mountain' },
    ],
  },
  {
    familyId: 'kalos-fam-27',
    title: "Sandshrew",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 27, name: "Sandshrew", types: ['Ground'], era: 'kalos-mountain' },
      { pokemonId: 28, name: "Sandslash", types: ['Ground'], era: 'kalos-mountain', evolvesFrom: 27 },
    ],
  },
  {
    familyId: 'kalos-fam-304',
    title: "Aron",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 304, name: "Aron", types: ['Steel', 'Rock'], era: 'kalos-mountain', exclusiveNote: { x: "Exclusivo de Pokémon X (Terminus Cave)" } },
      { pokemonId: 305, name: "Lairon", types: ['Steel', 'Rock'], era: 'kalos-mountain', evolvesFrom: 304, exclusiveNote: { x: "Evolução de Aron (exclusivo de X)" } },
      { pokemonId: 306, name: "Aggron", types: ['Steel', 'Rock'], era: 'kalos-mountain', evolvesFrom: 305, exclusiveNote: { x: "Evolução de Lairon (exclusivo de X)" } },
    ],
  },
  {
    familyId: 'kalos-fam-246',
    title: "Larvitar",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 246, name: "Larvitar", types: ['Rock', 'Ground'], era: 'kalos-mountain', exclusiveNote: { y: "Exclusivo de Pokémon Y (Terminus Cave)" } },
      { pokemonId: 247, name: "Pupitar", types: ['Rock', 'Ground'], era: 'kalos-mountain', evolvesFrom: 246, exclusiveNote: { y: "Evolução de Larvitar (exclusivo de Y)" } },
      { pokemonId: 248, name: "Tyranitar", types: ['Rock', 'Dark'], era: 'kalos-mountain', evolvesFrom: 247, exclusiveNote: { y: "Evolução de Pupitar (exclusivo de Y)" } },
    ],
  },
  {
    familyId: 'kalos-fam-631',
    title: "Heatmor",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 631, name: "Heatmor", types: ['Fire'], era: 'kalos-mountain' },
    ],
  },
  {
    familyId: 'kalos-fam-632',
    title: "Durant",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 632, name: "Durant", types: ['Bug', 'Steel'], era: 'kalos-mountain' },
    ],
  },
  {
    familyId: 'kalos-fam-167',
    title: "Spinarak",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 167, name: "Spinarak", types: ['Bug', 'Poison'], era: 'kalos-mountain' },
      { pokemonId: 168, name: "Ariados", types: ['Bug', 'Poison'], era: 'kalos-mountain', evolvesFrom: 167 },
    ],
  },
  {
    familyId: 'kalos-fam-21',
    title: "Spearow",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 21, name: "Spearow", types: ['Normal', 'Flying'], era: 'kalos-mountain' },
      { pokemonId: 22, name: "Fearow", types: ['Normal', 'Flying'], era: 'kalos-mountain', evolvesFrom: 21 },
    ],
  },
  {
    familyId: 'kalos-fam-615',
    title: "Cryogonal",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 615, name: "Cryogonal", types: ['Ice'], era: 'kalos-mountain' },
    ],
  },
  {
    familyId: 'kalos-fam-227',
    title: "Skarmory",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 227, name: "Skarmory", types: ['Steel', 'Flying'], era: 'kalos-mountain' },
    ],
  },
  {
    familyId: 'kalos-fam-714',
    title: "Noibat",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 714, name: "Noibat", types: ['Flying', 'Dragon'], era: 'kalos-mountain' },
      { pokemonId: 715, name: "Noivern", types: ['Flying', 'Dragon'], era: 'kalos-mountain', evolvesFrom: 714 },
    ],
  },
  {
    familyId: 'kalos-fam-207',
    title: "Gligar",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 207, name: "Gligar", types: ['Ground', 'Flying'], era: 'kalos-mountain' },
      { pokemonId: 472, name: "Gliscor", types: ['Ground', 'Flying'], era: 'kalos-mountain', evolvesFrom: 207 },
    ],
  },
  {
    familyId: 'kalos-fam-163',
    title: "Hoothoot",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 163, name: "Hoothoot", types: ['Normal', 'Flying'], era: 'kalos-mountain' },
      { pokemonId: 164, name: "Noctowl", types: ['Normal', 'Flying'], era: 'kalos-mountain', evolvesFrom: 163 },
    ],
  },
  {
    familyId: 'kalos-fam-174',
    title: "Igglybuff",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 174, name: "Igglybuff", types: ['Normal', 'Fairy'], era: 'kalos-mountain' },
      { pokemonId: 39, name: "Jigglypuff", types: ['Normal', 'Fairy'], era: 'kalos-mountain', evolvesFrom: 174 },
      { pokemonId: 40, name: "Wigglytuff", types: ['Normal', 'Fairy'], era: 'kalos-mountain', evolvesFrom: 39 },
    ],
  },
  {
    familyId: 'kalos-fam-353',
    title: "Shuppet",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 353, name: "Shuppet", types: ['Ghost'], era: 'kalos-mountain' },
      { pokemonId: 354, name: "Banette", types: ['Ghost'], era: 'kalos-mountain', evolvesFrom: 353 },
    ],
  },
  {
    familyId: 'kalos-fam-570',
    title: "Zorua",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 570, name: "Zorua", types: ['Dark'], era: 'kalos-mountain' },
      { pokemonId: 571, name: "Zoroark", types: ['Dark'], era: 'kalos-mountain', evolvesFrom: 570 },
    ],
  },
  {
    familyId: 'kalos-fam-574',
    title: "Gothita",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 574, name: "Gothita", types: ['Psychic'], era: 'kalos-mountain' },
      { pokemonId: 575, name: "Gothorita", types: ['Psychic'], era: 'kalos-mountain', evolvesFrom: 574 },
      { pokemonId: 576, name: "Gothitelle", types: ['Psychic'], era: 'kalos-mountain', evolvesFrom: 575 },
    ],
  },
  {
    familyId: 'kalos-fam-438',
    title: "Bonsly",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 438, name: "Bonsly", types: ['Rock'], era: 'kalos-mountain' },
      { pokemonId: 185, name: "Sudowoodo", types: ['Rock'], era: 'kalos-mountain', evolvesFrom: 438 },
    ],
  },
  {
    familyId: 'kalos-fam-327',
    title: "Spinda",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 327, name: "Spinda", types: ['Normal'], era: 'kalos-mountain' },
    ],
  },
  {
    familyId: 'kalos-fam-216',
    title: "Teddiursa",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 216, name: "Teddiursa", types: ['Normal'], era: 'kalos-mountain' },
      { pokemonId: 217, name: "Ursaring", types: ['Normal'], era: 'kalos-mountain', evolvesFrom: 216 },
    ],
  },
  {
    familyId: 'kalos-fam-108',
    title: "Lickitung",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 108, name: "Lickitung", types: ['Normal'], era: 'kalos-mountain' },
      { pokemonId: 463, name: "Lickilicky", types: ['Normal'], era: 'kalos-mountain', evolvesFrom: 108 },
    ],
  },
  {
    familyId: 'kalos-fam-123',
    title: "Scyther",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 123, name: "Scyther", types: ['Bug', 'Flying'], era: 'kalos-mountain' },
      { pokemonId: 212, name: "Scizor", types: ['Bug', 'Steel'], era: 'kalos-mountain', evolvesFrom: 123 },
    ],
  },
  {
    familyId: 'kalos-fam-132',
    title: "Ditto",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 132, name: "Ditto", types: ['Normal'], era: 'kalos-mountain' },
    ],
  },
  {
    familyId: 'kalos-fam-333',
    title: "Swablu",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 333, name: "Swablu", types: ['Normal', 'Flying'], era: 'kalos-mountain' },
      { pokemonId: 334, name: "Altaria", types: ['Dragon', 'Flying'], era: 'kalos-mountain', evolvesFrom: 333 },
    ],
  },
  {
    familyId: 'kalos-fam-621',
    title: "Druddigon",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 621, name: "Druddigon", types: ['Dragon'], era: 'kalos-mountain' },
    ],
  },
  {
    familyId: 'kalos-fam-633',
    title: "Deino",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 633, name: "Deino", types: ['Dark', 'Dragon'], era: 'kalos-mountain' },
      { pokemonId: 634, name: "Zweilous", types: ['Dark', 'Dragon'], era: 'kalos-mountain', evolvesFrom: 633 },
      { pokemonId: 635, name: "Hydreigon", types: ['Dark', 'Dragon'], era: 'kalos-mountain', evolvesFrom: 634 },
    ],
  },
  {
    familyId: 'kalos-fam-147',
    title: "Dratini",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 147, name: "Dratini", types: ['Dragon'], era: 'kalos-mountain' },
      { pokemonId: 148, name: "Dragonair", types: ['Dragon'], era: 'kalos-mountain', evolvesFrom: 147 },
      { pokemonId: 149, name: "Dragonite", types: ['Dragon', 'Flying'], era: 'kalos-mountain', evolvesFrom: 148 },
    ],
  },
  {
    familyId: 'kalos-fam-716',
    title: "Xerneas",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 716, name: "Xerneas", types: ['Fairy'], era: 'kalos-mountain', exclusiveNote: { x: "Lendário exclusivo da capa de Pokémon X" } },
    ],
  },
  {
    familyId: 'kalos-fam-717',
    title: "Yveltal",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 717, name: "Yveltal", types: ['Dark', 'Flying'], era: 'kalos-mountain', exclusiveNote: { y: "Lendário exclusivo da capa de Pokémon Y" } },
    ],
  },
  {
    familyId: 'kalos-fam-718',
    title: "Zygarde",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 718, name: "Zygarde", types: ['Dragon', 'Ground'], era: 'kalos-mountain' },
    ],
  },
  {
    familyId: 'kalos-fam-150',
    title: "Mewtwo",
    primaryEra: 'kalos-mountain',
    nodes: [
      { pokemonId: 150, name: "Mewtwo", types: ['Psychic'], era: 'kalos-mountain' },
    ],
  },
];
