import { PokedexFamily } from '@/data/pokedex-data';

export const LETS_GO_POKEDEX_FAMILIES: PokedexFamily[] = [
  {
    familyId: 'lgpe-fam-001',
    title: "Bulbasaur",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 1, name: "Bulbasaur", types: ["Grass","Poison"], era: 'kanto' },
      { pokemonId: 2, name: "Ivysaur", types: ["Grass","Poison"], era: 'kanto', evolvesFrom: 1, evolutionMethod: "Nv. 16" },
      { pokemonId: 3, name: "Venusaur", types: ["Grass","Poison"], era: 'kanto', evolvesFrom: 2, evolutionMethod: "Nv. 32" },
    ],
  },
  {
    familyId: 'lgpe-fam-004',
    title: "Charmander",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 4, name: "Charmander", types: ["Fire"], era: 'kanto' },
      { pokemonId: 5, name: "Charmeleon", types: ["Fire"], era: 'kanto', evolvesFrom: 4, evolutionMethod: "Nv. 16" },
      { pokemonId: 6, name: "Charizard", types: ["Fire","Flying"], era: 'kanto', evolvesFrom: 5, evolutionMethod: "Nv. 36" },
    ],
  },
  {
    familyId: 'lgpe-fam-007',
    title: "Squirtle",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 7, name: "Squirtle", types: ["Water"], era: 'kanto' },
      { pokemonId: 8, name: "Wartortle", types: ["Water"], era: 'kanto', evolvesFrom: 7, evolutionMethod: "Nv. 16" },
      { pokemonId: 9, name: "Blastoise", types: ["Water"], era: 'kanto', evolvesFrom: 8, evolutionMethod: "Nv. 36" },
    ],
  },
  {
    familyId: 'lgpe-fam-010',
    title: "Caterpie",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 10, name: "Caterpie", types: ["Bug"], era: 'kanto' },
      { pokemonId: 11, name: "Metapod", types: ["Bug"], era: 'kanto', evolvesFrom: 10, evolutionMethod: "Nv. 7" },
      { pokemonId: 12, name: "Butterfree", types: ["Bug","Flying"], era: 'kanto', evolvesFrom: 11, evolutionMethod: "Nv. 10" },
    ],
  },
  {
    familyId: 'lgpe-fam-013',
    title: "Weedle",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 13, name: "Weedle", types: ["Bug","Poison"], era: 'kanto' },
      { pokemonId: 14, name: "Kakuna", types: ["Bug","Poison"], era: 'kanto', evolvesFrom: 13, evolutionMethod: "Nv. 7" },
      { pokemonId: 15, name: "Beedrill", types: ["Bug","Poison"], era: 'kanto', evolvesFrom: 14, evolutionMethod: "Nv. 10" },
    ],
  },
  {
    familyId: 'lgpe-fam-016',
    title: "Pidgey",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 16, name: "Pidgey", types: ["Normal","Flying"], era: 'kanto' },
      { pokemonId: 17, name: "Pidgeotto", types: ["Normal","Flying"], era: 'kanto', evolvesFrom: 16, evolutionMethod: "Nv. 18" },
      { pokemonId: 18, name: "Pidgeot", types: ["Normal","Flying"], era: 'kanto', evolvesFrom: 17, evolutionMethod: "Nv. 36" },
    ],
  },
  {
    familyId: 'lgpe-fam-019',
    title: "Rattata",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 19, name: "Rattata", types: ["Normal"], era: 'kanto' },
      { pokemonId: 20, name: "Raticate", types: ["Normal"], era: 'kanto', evolvesFrom: 19, evolutionMethod: "Nv. 20" },
    ],
  },
  {
    familyId: 'lgpe-fam-021',
    title: "Spearow",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 21, name: "Spearow", types: ["Normal","Flying"], era: 'kanto' },
      { pokemonId: 22, name: "Fearow", types: ["Normal","Flying"], era: 'kanto', evolvesFrom: 21, evolutionMethod: "Nv. 20" },
    ],
  },
  {
    familyId: 'lgpe-fam-023',
    title: "Ekans",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 23, name: "Ekans", types: ["Poison"], era: 'kanto', exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Eevee! (troca)","letsgoeevee":"Exclusivo Let's Go, Eevee!"} },
      { pokemonId: 24, name: "Arbok", types: ["Poison"], era: 'kanto', evolvesFrom: 23, evolutionMethod: "Nv. 22", exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Eevee! (troca)","letsgoeevee":"Exclusivo Let's Go, Eevee!"} },
    ],
  },
  {
    familyId: 'lgpe-fam-025',
    title: "Pikachu",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 25, name: "Pikachu", types: ["Electric"], era: 'kanto', exclusiveNote: {"letsgopikachu":"Parceiro inicial (não evolui) + selvagem Viridian Forest"} },
      { pokemonId: 26, name: "Raichu", types: ["Electric"], era: 'kanto', evolvesFrom: 25, evolutionMethod: "Thunder Stone (só Pikachu comum)", exclusiveNote: {"letsgopikachu":"Use Thunder Stone em Pikachu selvagem (+ troca Alola em Saffron)"} },
    ],
  },
  {
    familyId: 'lgpe-fam-027',
    title: "Sandshrew",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 27, name: "Sandshrew", types: ["Ground"], era: 'kanto', exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Pikachu! (+ troca Alola em Celadon)","letsgoeevee":"Exclusivo Let's Go, Pikachu! (troca)"} },
      { pokemonId: 28, name: "Sandslash", types: ["Ground"], era: 'kanto', evolvesFrom: 27, evolutionMethod: "Nv. 22", exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Pikachu! (+ troca Alola)","letsgoeevee":"Exclusivo Let's Go, Pikachu! (troca)"} },
    ],
  },
  {
    familyId: 'lgpe-fam-029',
    title: "Nidoran♀",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 29, name: "Nidoran♀", types: ["Poison"], era: 'kanto' },
      { pokemonId: 30, name: "Nidorina", types: ["Poison"], era: 'kanto', evolvesFrom: 29, evolutionMethod: "Nv. 16" },
      { pokemonId: 31, name: "Nidoqueen", types: ["Poison","Ground"], era: 'kanto', evolvesFrom: 30, evolutionMethod: "Moon Stone" },
    ],
  },
  {
    familyId: 'lgpe-fam-032',
    title: "Nidoran♂",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 32, name: "Nidoran♂", types: ["Poison"], era: 'kanto' },
      { pokemonId: 33, name: "Nidorino", types: ["Poison"], era: 'kanto', evolvesFrom: 32, evolutionMethod: "Nv. 16" },
      { pokemonId: 34, name: "Nidoking", types: ["Poison","Ground"], era: 'kanto', evolvesFrom: 33, evolutionMethod: "Moon Stone" },
    ],
  },
  {
    familyId: 'lgpe-fam-035',
    title: "Clefairy",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 35, name: "Clefairy", types: ["Fairy"], era: 'kanto' },
      { pokemonId: 36, name: "Clefable", types: ["Fairy"], era: 'kanto', evolvesFrom: 35, evolutionMethod: "Moon Stone" },
    ],
  },
  {
    familyId: 'lgpe-fam-037',
    title: "Vulpix",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 37, name: "Vulpix", types: ["Fire"], era: 'kanto', exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Eevee! (troca)","letsgoeevee":"Exclusivo Let's Go, Eevee! (+ troca Alola em Celadon)"} },
      { pokemonId: 38, name: "Ninetales", types: ["Fire"], era: 'kanto', evolvesFrom: 37, evolutionMethod: "Fire Stone", exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Eevee! (troca)","letsgoeevee":"Exclusivo Let's Go, Eevee! (+ troca Alola)"} },
    ],
  },
  {
    familyId: 'lgpe-fam-039',
    title: "Jigglypuff",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 39, name: "Jigglypuff", types: ["Normal","Fairy"], era: 'kanto' },
      { pokemonId: 40, name: "Wigglytuff", types: ["Normal","Fairy"], era: 'kanto', evolvesFrom: 39, evolutionMethod: "Moon Stone" },
    ],
  },
  {
    familyId: 'lgpe-fam-041',
    title: "Zubat",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 41, name: "Zubat", types: ["Poison","Flying"], era: 'kanto' },
      { pokemonId: 42, name: "Golbat", types: ["Poison","Flying"], era: 'kanto', evolvesFrom: 41, evolutionMethod: "Nv. 22" },
    ],
  },
  {
    familyId: 'lgpe-fam-043',
    title: "Oddish",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 43, name: "Oddish", types: ["Grass","Poison"], era: 'kanto', exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Pikachu!","letsgoeevee":"Exclusivo Let's Go, Pikachu! (troca)"} },
      { pokemonId: 44, name: "Gloom", types: ["Grass","Poison"], era: 'kanto', evolvesFrom: 43, evolutionMethod: "Nv. 21", exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Pikachu!","letsgoeevee":"Exclusivo Let's Go, Pikachu! (troca)"} },
      { pokemonId: 45, name: "Vileplume", types: ["Grass","Poison"], era: 'kanto', evolvesFrom: 44, evolutionMethod: "Leaf Stone", exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Pikachu!","letsgoeevee":"Exclusivo Let's Go, Pikachu! (troca)"} },
    ],
  },
  {
    familyId: 'lgpe-fam-046',
    title: "Paras",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 46, name: "Paras", types: ["Bug","Grass"], era: 'kanto' },
      { pokemonId: 47, name: "Parasect", types: ["Bug","Grass"], era: 'kanto', evolvesFrom: 46, evolutionMethod: "Nv. 24" },
    ],
  },
  {
    familyId: 'lgpe-fam-048',
    title: "Venonat",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 48, name: "Venonat", types: ["Bug","Poison"], era: 'kanto' },
      { pokemonId: 49, name: "Venomoth", types: ["Bug","Poison"], era: 'kanto', evolvesFrom: 48, evolutionMethod: "Nv. 31" },
    ],
  },
  {
    familyId: 'lgpe-fam-050',
    title: "Diglett",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 50, name: "Diglett", types: ["Ground"], era: 'kanto' },
      { pokemonId: 51, name: "Dugtrio", types: ["Ground"], era: 'kanto', evolvesFrom: 50, evolutionMethod: "Nv. 26" },
    ],
  },
  {
    familyId: 'lgpe-fam-052',
    title: "Meowth",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 52, name: "Meowth", types: ["Normal"], era: 'kanto', exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Eevee! (troca)","letsgoeevee":"Exclusivo Let's Go, Eevee! (+ troca Alola em Cinnabar)"} },
      { pokemonId: 53, name: "Persian", types: ["Normal"], era: 'kanto', evolvesFrom: 52, evolutionMethod: "Nv. 28", exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Eevee! (troca — em LGP um NPC dá Persian comum)","letsgoeevee":"Exclusivo Let's Go, Eevee! (+ troca Alola)"} },
    ],
  },
  {
    familyId: 'lgpe-fam-054',
    title: "Psyduck",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 54, name: "Psyduck", types: ["Water"], era: 'kanto' },
      { pokemonId: 55, name: "Golduck", types: ["Water"], era: 'kanto', evolvesFrom: 54, evolutionMethod: "Nv. 33" },
    ],
  },
  {
    familyId: 'lgpe-fam-056',
    title: "Mankey",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 56, name: "Mankey", types: ["Fighting"], era: 'kanto', exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Pikachu!","letsgoeevee":"Exclusivo Let's Go, Pikachu! (troca)"} },
      { pokemonId: 57, name: "Primeape", types: ["Fighting"], era: 'kanto', evolvesFrom: 56, evolutionMethod: "Nv. 28", exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Pikachu!","letsgoeevee":"Exclusivo Let's Go, Pikachu! (troca)"} },
    ],
  },
  {
    familyId: 'lgpe-fam-058',
    title: "Growlithe",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 58, name: "Growlithe", types: ["Fire"], era: 'kanto', exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Pikachu!","letsgoeevee":"Exclusivo Let's Go, Pikachu! (troca)"} },
      { pokemonId: 59, name: "Arcanine", types: ["Fire"], era: 'kanto', evolvesFrom: 58, evolutionMethod: "Fire Stone", exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Pikachu! (NPC em Vermilion dá 1 Arcanine)","letsgoeevee":"Exclusivo Let's Go, Pikachu! (troca)"} },
    ],
  },
  {
    familyId: 'lgpe-fam-060',
    title: "Poliwag",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 60, name: "Poliwag", types: ["Water"], era: 'kanto' },
      { pokemonId: 61, name: "Poliwhirl", types: ["Water"], era: 'kanto', evolvesFrom: 60, evolutionMethod: "Nv. 25" },
      { pokemonId: 62, name: "Poliwrath", types: ["Water","Fighting"], era: 'kanto', evolvesFrom: 61, evolutionMethod: "Water Stone" },
    ],
  },
  {
    familyId: 'lgpe-fam-063',
    title: "Abra",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 63, name: "Abra", types: ["Psychic"], era: 'kanto' },
      { pokemonId: 64, name: "Kadabra", types: ["Psychic"], era: 'kanto', evolvesFrom: 63, evolutionMethod: "Nv. 16" },
      { pokemonId: 65, name: "Alakazam", types: ["Psychic"], era: 'kanto', evolvesFrom: 64, evolutionMethod: "Troca" },
    ],
  },
  {
    familyId: 'lgpe-fam-066',
    title: "Machop",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 66, name: "Machop", types: ["Fighting"], era: 'kanto' },
      { pokemonId: 67, name: "Machoke", types: ["Fighting"], era: 'kanto', evolvesFrom: 66, evolutionMethod: "Nv. 28" },
      { pokemonId: 68, name: "Machamp", types: ["Fighting"], era: 'kanto', evolvesFrom: 67, evolutionMethod: "Troca" },
    ],
  },
  {
    familyId: 'lgpe-fam-069',
    title: "Bellsprout",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 69, name: "Bellsprout", types: ["Grass","Poison"], era: 'kanto', exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Eevee! (troca)","letsgoeevee":"Exclusivo Let's Go, Eevee!"} },
      { pokemonId: 70, name: "Weepinbell", types: ["Grass","Poison"], era: 'kanto', evolvesFrom: 69, evolutionMethod: "Nv. 21", exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Eevee! (troca)","letsgoeevee":"Exclusivo Let's Go, Eevee!"} },
      { pokemonId: 71, name: "Victreebel", types: ["Grass","Poison"], era: 'kanto', evolvesFrom: 70, evolutionMethod: "Leaf Stone", exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Eevee! (troca)","letsgoeevee":"Exclusivo Let's Go, Eevee!"} },
    ],
  },
  {
    familyId: 'lgpe-fam-072',
    title: "Tentacool",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 72, name: "Tentacool", types: ["Water","Poison"], era: 'kanto' },
      { pokemonId: 73, name: "Tentacruel", types: ["Water","Poison"], era: 'kanto', evolvesFrom: 72, evolutionMethod: "Nv. 30" },
    ],
  },
  {
    familyId: 'lgpe-fam-074',
    title: "Geodude",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 74, name: "Geodude", types: ["Rock","Ground"], era: 'kanto' },
      { pokemonId: 75, name: "Graveler", types: ["Rock","Ground"], era: 'kanto', evolvesFrom: 74, evolutionMethod: "Nv. 25" },
      { pokemonId: 76, name: "Golem", types: ["Rock","Ground"], era: 'kanto', evolvesFrom: 75, evolutionMethod: "Troca" },
    ],
  },
  {
    familyId: 'lgpe-fam-077',
    title: "Ponyta",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 77, name: "Ponyta", types: ["Fire"], era: 'kanto' },
      { pokemonId: 78, name: "Rapidash", types: ["Fire"], era: 'kanto', evolvesFrom: 77, evolutionMethod: "Nv. 40" },
    ],
  },
  {
    familyId: 'lgpe-fam-079',
    title: "Slowpoke",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 79, name: "Slowpoke", types: ["Water","Psychic"], era: 'kanto' },
      { pokemonId: 80, name: "Slowbro", types: ["Water","Psychic"], era: 'kanto', evolvesFrom: 79, evolutionMethod: "Nv. 37" },
    ],
  },
  {
    familyId: 'lgpe-fam-081',
    title: "Magnemite",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 81, name: "Magnemite", types: ["Electric","Steel"], era: 'kanto' },
      { pokemonId: 82, name: "Magneton", types: ["Electric","Steel"], era: 'kanto', evolvesFrom: 81, evolutionMethod: "Nv. 30" },
    ],
  },
  {
    familyId: 'lgpe-fam-083',
    title: "Farfetch'd",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 83, name: "Farfetch'd", types: ["Normal","Flying"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-084',
    title: "Doduo",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 84, name: "Doduo", types: ["Normal","Flying"], era: 'kanto' },
      { pokemonId: 85, name: "Dodrio", types: ["Normal","Flying"], era: 'kanto', evolvesFrom: 84, evolutionMethod: "Nv. 31" },
    ],
  },
  {
    familyId: 'lgpe-fam-086',
    title: "Seel",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 86, name: "Seel", types: ["Water"], era: 'kanto' },
      { pokemonId: 87, name: "Dewgong", types: ["Water","Ice"], era: 'kanto', evolvesFrom: 86, evolutionMethod: "Nv. 34" },
    ],
  },
  {
    familyId: 'lgpe-fam-088',
    title: "Grimer",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 88, name: "Grimer", types: ["Poison"], era: 'kanto', exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Pikachu! (+ troca Alola em Cinnabar)","letsgoeevee":"Exclusivo Let's Go, Pikachu! (troca)"} },
      { pokemonId: 89, name: "Muk", types: ["Poison"], era: 'kanto', evolvesFrom: 88, evolutionMethod: "Nv. 38", exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Pikachu! (+ troca Alola)","letsgoeevee":"Exclusivo Let's Go, Pikachu! (troca)"} },
    ],
  },
  {
    familyId: 'lgpe-fam-090',
    title: "Shellder",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 90, name: "Shellder", types: ["Water"], era: 'kanto' },
      { pokemonId: 91, name: "Cloyster", types: ["Water","Ice"], era: 'kanto', evolvesFrom: 90, evolutionMethod: "Water Stone" },
    ],
  },
  {
    familyId: 'lgpe-fam-092',
    title: "Gastly",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 92, name: "Gastly", types: ["Ghost","Poison"], era: 'kanto' },
      { pokemonId: 93, name: "Haunter", types: ["Ghost","Poison"], era: 'kanto', evolvesFrom: 92, evolutionMethod: "Nv. 25" },
      { pokemonId: 94, name: "Gengar", types: ["Ghost","Poison"], era: 'kanto', evolvesFrom: 93, evolutionMethod: "Troca" },
    ],
  },
  {
    familyId: 'lgpe-fam-095',
    title: "Onix",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 95, name: "Onix", types: ["Rock","Ground"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-096',
    title: "Drowzee",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 96, name: "Drowzee", types: ["Psychic"], era: 'kanto' },
      { pokemonId: 97, name: "Hypno", types: ["Psychic"], era: 'kanto', evolvesFrom: 96, evolutionMethod: "Nv. 26" },
    ],
  },
  {
    familyId: 'lgpe-fam-098',
    title: "Krabby",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 98, name: "Krabby", types: ["Water"], era: 'kanto' },
      { pokemonId: 99, name: "Kingler", types: ["Water"], era: 'kanto', evolvesFrom: 98, evolutionMethod: "Nv. 28" },
    ],
  },
  {
    familyId: 'lgpe-fam-100',
    title: "Voltorb",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 100, name: "Voltorb", types: ["Electric"], era: 'kanto' },
      { pokemonId: 101, name: "Electrode", types: ["Electric"], era: 'kanto', evolvesFrom: 100, evolutionMethod: "Nv. 30" },
    ],
  },
  {
    familyId: 'lgpe-fam-102',
    title: "Exeggcute",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 102, name: "Exeggcute", types: ["Grass","Psychic"], era: 'kanto' },
      { pokemonId: 103, name: "Exeggutor", types: ["Grass","Psychic"], era: 'kanto', evolvesFrom: 102, evolutionMethod: "Leaf Stone" },
    ],
  },
  {
    familyId: 'lgpe-fam-104',
    title: "Cubone",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 104, name: "Cubone", types: ["Ground"], era: 'kanto' },
      { pokemonId: 105, name: "Marowak", types: ["Ground"], era: 'kanto', evolvesFrom: 104, evolutionMethod: "Nv. 28" },
    ],
  },
  {
    familyId: 'lgpe-fam-106',
    title: "Hitmonlee",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 106, name: "Hitmonlee", types: ["Fighting"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-107',
    title: "Hitmonchan",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 107, name: "Hitmonchan", types: ["Fighting"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-108',
    title: "Lickitung",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 108, name: "Lickitung", types: ["Normal"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-109',
    title: "Koffing",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 109, name: "Koffing", types: ["Poison"], era: 'kanto', exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Eevee! (troca)","letsgoeevee":"Exclusivo Let's Go, Eevee!"} },
      { pokemonId: 110, name: "Weezing", types: ["Poison"], era: 'kanto', evolvesFrom: 109, evolutionMethod: "Nv. 35", exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Eevee! (troca)","letsgoeevee":"Exclusivo Let's Go, Eevee!"} },
    ],
  },
  {
    familyId: 'lgpe-fam-111',
    title: "Rhyhorn",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 111, name: "Rhyhorn", types: ["Ground","Rock"], era: 'kanto' },
      { pokemonId: 112, name: "Rhydon", types: ["Ground","Rock"], era: 'kanto', evolvesFrom: 111, evolutionMethod: "Nv. 42" },
    ],
  },
  {
    familyId: 'lgpe-fam-113',
    title: "Chansey",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 113, name: "Chansey", types: ["Normal"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-114',
    title: "Tangela",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 114, name: "Tangela", types: ["Grass"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-115',
    title: "Kangaskhan",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 115, name: "Kangaskhan", types: ["Normal"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-116',
    title: "Horsea",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 116, name: "Horsea", types: ["Water"], era: 'kanto' },
      { pokemonId: 117, name: "Seadra", types: ["Water"], era: 'kanto', evolvesFrom: 116, evolutionMethod: "Nv. 32" },
    ],
  },
  {
    familyId: 'lgpe-fam-118',
    title: "Goldeen",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 118, name: "Goldeen", types: ["Water"], era: 'kanto' },
      { pokemonId: 119, name: "Seaking", types: ["Water"], era: 'kanto', evolvesFrom: 118, evolutionMethod: "Nv. 33" },
    ],
  },
  {
    familyId: 'lgpe-fam-120',
    title: "Staryu",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 120, name: "Staryu", types: ["Water"], era: 'kanto' },
      { pokemonId: 121, name: "Starmie", types: ["Water","Psychic"], era: 'kanto', evolvesFrom: 120, evolutionMethod: "Water Stone" },
    ],
  },
  {
    familyId: 'lgpe-fam-122',
    title: "Mr. Mime",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 122, name: "Mr. Mime", types: ["Psychic","Fairy"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-123',
    title: "Scyther",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 123, name: "Scyther", types: ["Bug","Flying"], era: 'kanto', exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Pikachu!","letsgoeevee":"Exclusivo Let's Go, Pikachu! (troca)"} },
    ],
  },
  {
    familyId: 'lgpe-fam-124',
    title: "Jynx",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 124, name: "Jynx", types: ["Ice","Psychic"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-125',
    title: "Electabuzz",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 125, name: "Electabuzz", types: ["Electric"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-126',
    title: "Magmar",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 126, name: "Magmar", types: ["Fire"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-127',
    title: "Pinsir",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 127, name: "Pinsir", types: ["Bug"], era: 'kanto', exclusiveNote: {"letsgopikachu":"Exclusivo Let's Go, Eevee! (troca)","letsgoeevee":"Exclusivo Let's Go, Eevee!"} },
    ],
  },
  {
    familyId: 'lgpe-fam-128',
    title: "Tauros",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 128, name: "Tauros", types: ["Normal"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-129',
    title: "Magikarp",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 129, name: "Magikarp", types: ["Water"], era: 'kanto' },
      { pokemonId: 130, name: "Gyarados", types: ["Water","Flying"], era: 'kanto', evolvesFrom: 129, evolutionMethod: "Nv. 20" },
    ],
  },
  {
    familyId: 'lgpe-fam-131',
    title: "Lapras",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 131, name: "Lapras", types: ["Water","Ice"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-132',
    title: "Ditto",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 132, name: "Ditto", types: ["Normal"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-133',
    title: "Eevee & Evoluções",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 133, name: "Eevee", types: ["Normal"], era: 'kanto', exclusiveNote: {"letsgoeevee":"Parceiro inicial (não evolui) + selvagem Rota 17"} },
      { pokemonId: 134, name: "Vaporeon", types: ["Water"], era: 'kanto', evolvesFrom: 133, evolutionMethod: "Water Stone (Eevee comum)" },
      { pokemonId: 135, name: "Jolteon", types: ["Electric"], era: 'kanto', evolvesFrom: 133, evolutionMethod: "Thunder Stone (Eevee comum)" },
      { pokemonId: 136, name: "Flareon", types: ["Fire"], era: 'kanto', evolvesFrom: 133, evolutionMethod: "Fire Stone (Eevee comum)" },
    ],
  },
  {
    familyId: 'lgpe-fam-137',
    title: "Porygon",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 137, name: "Porygon", types: ["Normal"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-138',
    title: "Omanyte",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 138, name: "Omanyte", types: ["Rock","Water"], era: 'kanto' },
      { pokemonId: 139, name: "Omastar", types: ["Rock","Water"], era: 'kanto', evolvesFrom: 138, evolutionMethod: "Nv. 40" },
    ],
  },
  {
    familyId: 'lgpe-fam-140',
    title: "Kabuto",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 140, name: "Kabuto", types: ["Rock","Water"], era: 'kanto' },
      { pokemonId: 141, name: "Kabutops", types: ["Rock","Water"], era: 'kanto', evolvesFrom: 140, evolutionMethod: "Nv. 40" },
    ],
  },
  {
    familyId: 'lgpe-fam-142',
    title: "Aerodactyl",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 142, name: "Aerodactyl", types: ["Rock","Flying"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-143',
    title: "Snorlax",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 143, name: "Snorlax", types: ["Normal"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-144',
    title: "Articuno",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 144, name: "Articuno", types: ["Ice","Flying"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-145',
    title: "Zapdos",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 145, name: "Zapdos", types: ["Electric","Flying"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-146',
    title: "Moltres",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 146, name: "Moltres", types: ["Fire","Flying"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-147',
    title: "Dratini",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 147, name: "Dratini", types: ["Dragon"], era: 'kanto' },
      { pokemonId: 148, name: "Dragonair", types: ["Dragon"], era: 'kanto', evolvesFrom: 147, evolutionMethod: "Nv. 30" },
      { pokemonId: 149, name: "Dragonite", types: ["Dragon","Flying"], era: 'kanto', evolvesFrom: 148, evolutionMethod: "Nv. 55" },
    ],
  },
  {
    familyId: 'lgpe-fam-150',
    title: "Mewtwo",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 150, name: "Mewtwo", types: ["Psychic"], era: 'kanto' },
    ],
  },
  {
    familyId: 'lgpe-fam-151',
    title: "Mew",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 151, name: "Mew", types: ["Psychic"], era: 'kanto', exclusiveNote: {"letsgopikachu":"Mítico via Poké Ball Plus (não exigido para Shiny Charm)","letsgoeevee":"Mítico via Poké Ball Plus (não exigido para Shiny Charm)"} },
    ],
  },
  {
    familyId: 'lgpe-fam-808',
    title: "Meltan",
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 808, name: "Meltan", types: ["Steel"], era: 'kanto', exclusiveNote: {"letsgopikachu":"Mítico via Pokémon GO / Mystery Box (GO Park)","letsgoeevee":"Mítico via Pokémon GO / Mystery Box (GO Park)"} },
      { pokemonId: 809, name: "Melmetal", types: ["Steel"], era: 'kanto', evolvesFrom: 808, evolutionMethod: "400 Candies no Pokémon GO", exclusiveNote: {"letsgopikachu":"Evolução de Meltan no Pokémon GO (400 Candies) → GO Park","letsgoeevee":"Evolução de Meltan no Pokémon GO (400 Candies) → GO Park"} },
    ],
  },
];
