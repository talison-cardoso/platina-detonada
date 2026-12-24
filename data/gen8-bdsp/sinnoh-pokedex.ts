import { PokedexFamily } from '@/data/pokedex-data';

export const BDSP_POKEDEX_FAMILIES: PokedexFamily[] = [
  {
    familyId: "bdsp-fam-001",
    title: "Bulbasaur",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":1,"name":"Bulbasaur","types":["Grass","Poison"],"era":"kanto"},
      {"pokemonId":2,"name":"Ivysaur","types":["Grass","Poison"],"era":"kanto","evolvesFrom":1,"evolutionMethod":"Nv. 16"},
      {"pokemonId":3,"name":"Venusaur","types":["Grass","Poison"],"era":"kanto","evolvesFrom":2,"evolutionMethod":"Nv. 32"},
    ],
  },
  {
    familyId: "bdsp-fam-004",
    title: "Charmander",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":4,"name":"Charmander","types":["Fire"],"era":"kanto"},
      {"pokemonId":5,"name":"Charmeleon","types":["Fire"],"era":"kanto","evolvesFrom":4,"evolutionMethod":"Nv. 16"},
      {"pokemonId":6,"name":"Charizard","types":["Fire","Flying"],"era":"kanto","evolvesFrom":5,"evolutionMethod":"Nv. 36"},
    ],
  },
  {
    familyId: "bdsp-fam-007",
    title: "Squirtle",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":7,"name":"Squirtle","types":["Water"],"era":"kanto"},
      {"pokemonId":8,"name":"Wartortle","types":["Water"],"era":"kanto","evolvesFrom":7,"evolutionMethod":"Nv. 16"},
      {"pokemonId":9,"name":"Blastoise","types":["Water"],"era":"kanto","evolvesFrom":8,"evolutionMethod":"Nv. 36"},
    ],
  },
  {
    familyId: "bdsp-fam-010",
    title: "Caterpie",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":10,"name":"Caterpie","types":["Bug"],"era":"kanto","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Grand Underground)","shiningpearl":"Exclusivo BD (troca)"}},
      {"pokemonId":11,"name":"Metapod","types":["Bug"],"era":"kanto","evolvesFrom":10,"evolutionMethod":"Nv. 7","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Evolui de Caterpie)","shiningpearl":"Exclusivo BD (troca)"}},
      {"pokemonId":12,"name":"Butterfree","types":["Bug","Flying"],"era":"kanto","evolvesFrom":11,"evolutionMethod":"Nv. 10","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Evolui de Metapod)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-013",
    title: "Weedle",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":13,"name":"Weedle","types":["Bug","Poison"],"era":"kanto","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Grand Underground)"}},
      {"pokemonId":14,"name":"Kakuna","types":["Bug","Poison"],"era":"kanto","evolvesFrom":13,"evolutionMethod":"Nv. 7","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Evolui de Weedle)"}},
      {"pokemonId":15,"name":"Beedrill","types":["Bug","Poison"],"era":"kanto","evolvesFrom":14,"evolutionMethod":"Nv. 10","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Evolui de Kakuna)"}},
    ],
  },
  {
    familyId: "bdsp-fam-016",
    title: "Pidgey",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":16,"name":"Pidgey","types":["Normal","Flying"],"era":"kanto"},
      {"pokemonId":17,"name":"Pidgeotto","types":["Normal","Flying"],"era":"kanto","evolvesFrom":16,"evolutionMethod":"Nv. 18"},
      {"pokemonId":18,"name":"Pidgeot","types":["Normal","Flying"],"era":"kanto","evolvesFrom":17,"evolutionMethod":"Nv. 36"},
    ],
  },
  {
    familyId: "bdsp-fam-019",
    title: "Rattata",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":19,"name":"Rattata","types":["Normal"],"era":"kanto"},
      {"pokemonId":20,"name":"Raticate","types":["Normal"],"era":"kanto","evolvesFrom":19,"evolutionMethod":"Nv. 20"},
    ],
  },
  {
    familyId: "bdsp-fam-021",
    title: "Spearow",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":21,"name":"Spearow","types":["Normal","Flying"],"era":"kanto"},
      {"pokemonId":22,"name":"Fearow","types":["Normal","Flying"],"era":"kanto","evolvesFrom":21,"evolutionMethod":"Nv. 20"},
    ],
  },
  {
    familyId: "bdsp-fam-023",
    title: "Ekans",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":23,"name":"Ekans","types":["Poison"],"era":"kanto","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Grand Underground)","shiningpearl":"Exclusivo BD (troca)"}},
      {"pokemonId":24,"name":"Arbok","types":["Poison"],"era":"kanto","evolvesFrom":23,"evolutionMethod":"Nv. 22","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Evolui de Ekans)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-025",
    title: "Pikachu",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":25,"name":"Pikachu","types":["Electric"],"era":"sinnoh","evolvesFrom":172,"evolutionMethod":"Amizade"},
      {"pokemonId":26,"name":"Raichu","types":["Electric"],"era":"sinnoh","evolvesFrom":25,"evolutionMethod":"Pedra (thunder stone)"},
      {"pokemonId":172,"name":"Pichu","types":["Electric"],"era":"sinnoh"},
    ],
  },
  {
    familyId: "bdsp-fam-027",
    title: "Sandshrew",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":27,"name":"Sandshrew","types":["Ground"],"era":"kanto","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Grand Underground)"}},
      {"pokemonId":28,"name":"Sandslash","types":["Ground"],"era":"kanto","evolvesFrom":27,"evolutionMethod":"Nv. 22","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Evolui de Sandshrew)"}},
    ],
  },
  {
    familyId: "bdsp-fam-029",
    title: "Nidoran♀",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":29,"name":"Nidoran♀","types":["Poison"],"era":"kanto"},
      {"pokemonId":30,"name":"Nidorina","types":["Poison"],"era":"kanto","evolvesFrom":29,"evolutionMethod":"Nv. 16"},
      {"pokemonId":31,"name":"Nidoqueen","types":["Poison","Ground"],"era":"kanto","evolvesFrom":30,"evolutionMethod":"Pedra (moon stone)"},
    ],
  },
  {
    familyId: "bdsp-fam-032",
    title: "Nidoran♂",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":32,"name":"Nidoran♂","types":["Poison"],"era":"kanto"},
      {"pokemonId":33,"name":"Nidorino","types":["Poison"],"era":"kanto","evolvesFrom":32,"evolutionMethod":"Nv. 16"},
      {"pokemonId":34,"name":"Nidoking","types":["Poison","Ground"],"era":"kanto","evolvesFrom":33,"evolutionMethod":"Pedra (moon stone)"},
    ],
  },
  {
    familyId: "bdsp-fam-035",
    title: "Clefairy",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":35,"name":"Clefairy","types":["Fairy"],"era":"sinnoh","evolvesFrom":173,"evolutionMethod":"Amizade"},
      {"pokemonId":36,"name":"Clefable","types":["Fairy"],"era":"sinnoh","evolvesFrom":35,"evolutionMethod":"Pedra (moon stone)"},
      {"pokemonId":173,"name":"Cleffa","types":["Fairy"],"era":"sinnoh"},
    ],
  },
  {
    familyId: "bdsp-fam-037",
    title: "Vulpix",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":37,"name":"Vulpix","types":["Fire"],"era":"kanto","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Grand Underground)"}},
      {"pokemonId":38,"name":"Ninetales","types":["Fire"],"era":"kanto","evolvesFrom":37,"evolutionMethod":"Pedra (fire stone)","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Fire Stone)"}},
    ],
  },
  {
    familyId: "bdsp-fam-039",
    title: "Jigglypuff",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":39,"name":"Jigglypuff","types":["Normal","Fairy"],"era":"kanto","evolvesFrom":174,"evolutionMethod":"Amizade"},
      {"pokemonId":40,"name":"Wigglytuff","types":["Normal","Fairy"],"era":"kanto","evolvesFrom":39,"evolutionMethod":"Pedra (moon stone)"},
      {"pokemonId":174,"name":"Igglybuff","types":["Normal","Fairy"],"era":"johto"},
    ],
  },
  {
    familyId: "bdsp-fam-041",
    title: "Zubat",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":41,"name":"Zubat","types":["Poison","Flying"],"era":"sinnoh"},
      {"pokemonId":42,"name":"Golbat","types":["Poison","Flying"],"era":"sinnoh","evolvesFrom":41,"evolutionMethod":"Nv. 22"},
      {"pokemonId":169,"name":"Crobat","types":["Poison","Flying"],"era":"sinnoh","evolvesFrom":42,"evolutionMethod":"Amizade"},
    ],
  },
  {
    familyId: "bdsp-fam-043",
    title: "Oddish",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":43,"name":"Oddish","types":["Grass","Poison"],"era":"kanto"},
      {"pokemonId":44,"name":"Gloom","types":["Grass","Poison"],"era":"kanto","evolvesFrom":43,"evolutionMethod":"Nv. 21"},
      {"pokemonId":45,"name":"Vileplume","types":["Grass","Poison"],"era":"kanto","evolvesFrom":44,"evolutionMethod":"Pedra (leaf stone)"},
      {"pokemonId":182,"name":"Bellossom","types":["Grass"],"era":"johto","evolvesFrom":44,"evolutionMethod":"Pedra (sun stone)"},
    ],
  },
  {
    familyId: "bdsp-fam-046",
    title: "Paras",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":46,"name":"Paras","types":["Bug","Grass"],"era":"kanto"},
      {"pokemonId":47,"name":"Parasect","types":["Bug","Grass"],"era":"kanto","evolvesFrom":46,"evolutionMethod":"Nv. 24"},
    ],
  },
  {
    familyId: "bdsp-fam-048",
    title: "Venonat",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":48,"name":"Venonat","types":["Bug","Poison"],"era":"kanto"},
      {"pokemonId":49,"name":"Venomoth","types":["Bug","Poison"],"era":"kanto","evolvesFrom":48,"evolutionMethod":"Nv. 31"},
    ],
  },
  {
    familyId: "bdsp-fam-050",
    title: "Diglett",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":50,"name":"Diglett","types":["Ground"],"era":"kanto"},
      {"pokemonId":51,"name":"Dugtrio","types":["Ground"],"era":"kanto","evolvesFrom":50,"evolutionMethod":"Nv. 26"},
    ],
  },
  {
    familyId: "bdsp-fam-052",
    title: "Meowth",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":52,"name":"Meowth","types":["Normal"],"era":"kanto"},
      {"pokemonId":53,"name":"Persian","types":["Normal"],"era":"kanto","evolvesFrom":52,"evolutionMethod":"Nv. 28"},
    ],
  },
  {
    familyId: "bdsp-fam-054",
    title: "Psyduck",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":54,"name":"Psyduck","types":["Water"],"era":"sinnoh"},
      {"pokemonId":55,"name":"Golduck","types":["Water"],"era":"sinnoh","evolvesFrom":54,"evolutionMethod":"Nv. 33"},
    ],
  },
  {
    familyId: "bdsp-fam-056",
    title: "Mankey",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":56,"name":"Mankey","types":["Fighting"],"era":"kanto"},
      {"pokemonId":57,"name":"Primeape","types":["Fighting"],"era":"kanto","evolvesFrom":56,"evolutionMethod":"Nv. 28"},
    ],
  },
  {
    familyId: "bdsp-fam-058",
    title: "Growlithe",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":58,"name":"Growlithe","types":["Fire"],"era":"kanto","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Grand Underground)","shiningpearl":"Exclusivo BD (troca)"}},
      {"pokemonId":59,"name":"Arcanine","types":["Fire"],"era":"kanto","evolvesFrom":58,"evolutionMethod":"Pedra (fire stone)","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Fire Stone)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-060",
    title: "Poliwag",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":60,"name":"Poliwag","types":["Water"],"era":"kanto"},
      {"pokemonId":61,"name":"Poliwhirl","types":["Water"],"era":"kanto","evolvesFrom":60,"evolutionMethod":"Nv. 25"},
      {"pokemonId":62,"name":"Poliwrath","types":["Water","Fighting"],"era":"kanto","evolvesFrom":61,"evolutionMethod":"Pedra (water stone)"},
      {"pokemonId":186,"name":"Politoed","types":["Water"],"era":"johto","evolvesFrom":61,"evolutionMethod":"Segurando kings rock · Troca"},
    ],
  },
  {
    familyId: "bdsp-fam-063",
    title: "Abra",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":63,"name":"Abra","types":["Psychic"],"era":"sinnoh"},
      {"pokemonId":64,"name":"Kadabra","types":["Psychic"],"era":"sinnoh","evolvesFrom":63,"evolutionMethod":"Nv. 16"},
      {"pokemonId":65,"name":"Alakazam","types":["Psychic"],"era":"sinnoh","evolvesFrom":64,"evolutionMethod":"Troca"},
    ],
  },
  {
    familyId: "bdsp-fam-066",
    title: "Machop",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":66,"name":"Machop","types":["Fighting"],"era":"sinnoh"},
      {"pokemonId":67,"name":"Machoke","types":["Fighting"],"era":"sinnoh","evolvesFrom":66,"evolutionMethod":"Nv. 28"},
      {"pokemonId":68,"name":"Machamp","types":["Fighting"],"era":"sinnoh","evolvesFrom":67,"evolutionMethod":"Troca"},
    ],
  },
  {
    familyId: "bdsp-fam-069",
    title: "Bellsprout",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":69,"name":"Bellsprout","types":["Grass","Poison"],"era":"kanto"},
      {"pokemonId":70,"name":"Weepinbell","types":["Grass","Poison"],"era":"kanto","evolvesFrom":69,"evolutionMethod":"Nv. 21"},
      {"pokemonId":71,"name":"Victreebel","types":["Grass","Poison"],"era":"kanto","evolvesFrom":70,"evolutionMethod":"Pedra (leaf stone)"},
    ],
  },
  {
    familyId: "bdsp-fam-072",
    title: "Tentacool",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":72,"name":"Tentacool","types":["Water","Poison"],"era":"sinnoh"},
      {"pokemonId":73,"name":"Tentacruel","types":["Water","Poison"],"era":"sinnoh","evolvesFrom":72,"evolutionMethod":"Nv. 30"},
    ],
  },
  {
    familyId: "bdsp-fam-074",
    title: "Geodude",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":74,"name":"Geodude","types":["Rock","Ground"],"era":"sinnoh"},
      {"pokemonId":75,"name":"Graveler","types":["Rock","Ground"],"era":"sinnoh","evolvesFrom":74,"evolutionMethod":"Nv. 25"},
      {"pokemonId":76,"name":"Golem","types":["Rock","Ground"],"era":"sinnoh","evolvesFrom":75,"evolutionMethod":"Troca"},
    ],
  },
  {
    familyId: "bdsp-fam-077",
    title: "Ponyta",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":77,"name":"Ponyta","types":["Fire"],"era":"sinnoh"},
      {"pokemonId":78,"name":"Rapidash","types":["Fire"],"era":"sinnoh","evolvesFrom":77,"evolutionMethod":"Nv. 40"},
    ],
  },
  {
    familyId: "bdsp-fam-079",
    title: "Slowpoke",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":79,"name":"Slowpoke","types":["Water","Psychic"],"era":"kanto","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Grand Underground)"}},
      {"pokemonId":80,"name":"Slowbro","types":["Water","Psychic"],"era":"kanto","evolvesFrom":79,"evolutionMethod":"Nv. 37","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Nv. 37)"}},
      {"pokemonId":199,"name":"Slowking","types":["Water","Psychic"],"era":"johto","evolvesFrom":79,"evolutionMethod":"Segurando kings rock · Troca","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Troca King's Rock)"}},
    ],
  },
  {
    familyId: "bdsp-fam-081",
    title: "Magnemite",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":81,"name":"Magnemite","types":["Electric","Steel"],"era":"kanto"},
      {"pokemonId":82,"name":"Magneton","types":["Electric","Steel"],"era":"kanto","evolvesFrom":81,"evolutionMethod":"Nv. 30"},
      {"pokemonId":462,"name":"Magnezone","types":["Electric","Steel"],"era":"nacional","evolvesFrom":82,"evolutionMethod":"level up"},
    ],
  },
  {
    familyId: "bdsp-fam-083",
    title: "Farfetch’d",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":83,"name":"Farfetch’d","types":["Normal","Flying"],"era":"kanto"},
    ],
  },
  {
    familyId: "bdsp-fam-084",
    title: "Doduo",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":84,"name":"Doduo","types":["Normal","Flying"],"era":"kanto"},
      {"pokemonId":85,"name":"Dodrio","types":["Normal","Flying"],"era":"kanto","evolvesFrom":84,"evolutionMethod":"Nv. 31"},
    ],
  },
  {
    familyId: "bdsp-fam-086",
    title: "Seel",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":86,"name":"Seel","types":["Water"],"era":"kanto","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Grand Underground)","shiningpearl":"Exclusivo BD (troca)"}},
      {"pokemonId":87,"name":"Dewgong","types":["Water","Ice"],"era":"kanto","evolvesFrom":86,"evolutionMethod":"Nv. 34","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Nv. 34)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-088",
    title: "Grimer",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":88,"name":"Grimer","types":["Poison"],"era":"kanto"},
      {"pokemonId":89,"name":"Muk","types":["Poison"],"era":"kanto","evolvesFrom":88,"evolutionMethod":"Nv. 38"},
    ],
  },
  {
    familyId: "bdsp-fam-090",
    title: "Shellder",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":90,"name":"Shellder","types":["Water"],"era":"kanto"},
      {"pokemonId":91,"name":"Cloyster","types":["Water","Ice"],"era":"kanto","evolvesFrom":90,"evolutionMethod":"Pedra (water stone)"},
    ],
  },
  {
    familyId: "bdsp-fam-092",
    title: "Gastly",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":92,"name":"Gastly","types":["Ghost","Poison"],"era":"sinnoh"},
      {"pokemonId":93,"name":"Haunter","types":["Ghost","Poison"],"era":"sinnoh","evolvesFrom":92,"evolutionMethod":"Nv. 25"},
      {"pokemonId":94,"name":"Gengar","types":["Ghost","Poison"],"era":"sinnoh","evolvesFrom":93,"evolutionMethod":"Troca"},
    ],
  },
  {
    familyId: "bdsp-fam-095",
    title: "Onix",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":95,"name":"Onix","types":["Rock","Ground"],"era":"sinnoh"},
      {"pokemonId":208,"name":"Steelix","types":["Steel","Ground"],"era":"sinnoh","evolvesFrom":95,"evolutionMethod":"Segurando metal coat · Troca"},
    ],
  },
  {
    familyId: "bdsp-fam-096",
    title: "Drowzee",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":96,"name":"Drowzee","types":["Psychic"],"era":"kanto"},
      {"pokemonId":97,"name":"Hypno","types":["Psychic"],"era":"kanto","evolvesFrom":96,"evolutionMethod":"Nv. 26"},
    ],
  },
  {
    familyId: "bdsp-fam-098",
    title: "Krabby",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":98,"name":"Krabby","types":["Water"],"era":"kanto"},
      {"pokemonId":99,"name":"Kingler","types":["Water"],"era":"kanto","evolvesFrom":98,"evolutionMethod":"Nv. 28"},
    ],
  },
  {
    familyId: "bdsp-fam-100",
    title: "Voltorb",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":100,"name":"Voltorb","types":["Electric"],"era":"kanto"},
      {"pokemonId":101,"name":"Electrode","types":["Electric"],"era":"kanto","evolvesFrom":100,"evolutionMethod":"Nv. 30"},
    ],
  },
  {
    familyId: "bdsp-fam-102",
    title: "Exeggcute",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":102,"name":"Exeggcute","types":["Grass","Psychic"],"era":"kanto"},
      {"pokemonId":103,"name":"Exeggutor","types":["Grass","Psychic"],"era":"kanto","evolvesFrom":102,"evolutionMethod":"Pedra (leaf stone)"},
    ],
  },
  {
    familyId: "bdsp-fam-104",
    title: "Cubone",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":104,"name":"Cubone","types":["Ground"],"era":"kanto"},
      {"pokemonId":105,"name":"Marowak","types":["Ground"],"era":"kanto","evolvesFrom":104,"evolutionMethod":"Nv. 28"},
    ],
  },
  {
    familyId: "bdsp-fam-106",
    title: "Hitmonlee",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":106,"name":"Hitmonlee","types":["Fighting"],"era":"kanto","evolvesFrom":236,"evolutionMethod":"Nv. 20"},
      {"pokemonId":107,"name":"Hitmonchan","types":["Fighting"],"era":"kanto","evolvesFrom":236,"evolutionMethod":"Nv. 20"},
      {"pokemonId":236,"name":"Tyrogue","types":["Fighting"],"era":"johto"},
      {"pokemonId":237,"name":"Hitmontop","types":["Fighting"],"era":"johto","evolvesFrom":236,"evolutionMethod":"Nv. 20"},
    ],
  },
  {
    familyId: "bdsp-fam-108",
    title: "Lickitung",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":108,"name":"Lickitung","types":["Normal"],"era":"kanto"},
      {"pokemonId":463,"name":"Lickilicky","types":["Normal"],"era":"nacional","evolvesFrom":108,"evolutionMethod":"Golpe rollout"},
    ],
  },
  {
    familyId: "bdsp-fam-109",
    title: "Koffing",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":109,"name":"Koffing","types":["Poison"],"era":"kanto"},
      {"pokemonId":110,"name":"Weezing","types":["Poison"],"era":"kanto","evolvesFrom":109,"evolutionMethod":"Nv. 35"},
    ],
  },
  {
    familyId: "bdsp-fam-111",
    title: "Rhyhorn",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":111,"name":"Rhyhorn","types":["Ground","Rock"],"era":"kanto"},
      {"pokemonId":112,"name":"Rhydon","types":["Ground","Rock"],"era":"kanto","evolvesFrom":111,"evolutionMethod":"Nv. 42"},
      {"pokemonId":464,"name":"Rhyperior","types":["Ground","Rock"],"era":"nacional","evolvesFrom":112,"evolutionMethod":"Segurando protector · Troca"},
    ],
  },
  {
    familyId: "bdsp-fam-113",
    title: "Chansey",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":113,"name":"Chansey","types":["Normal"],"era":"sinnoh","evolvesFrom":440,"evolutionMethod":"Segurando oval stone · Dia"},
      {"pokemonId":242,"name":"Blissey","types":["Normal"],"era":"sinnoh","evolvesFrom":113,"evolutionMethod":"Amizade"},
      {"pokemonId":440,"name":"Happiny","types":["Normal"],"era":"sinnoh"},
    ],
  },
  {
    familyId: "bdsp-fam-114",
    title: "Tangela",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":114,"name":"Tangela","types":["Grass"],"era":"kanto"},
      {"pokemonId":465,"name":"Tangrowth","types":["Grass"],"era":"nacional","evolvesFrom":114,"evolutionMethod":"Golpe ancient power"},
    ],
  },
  {
    familyId: "bdsp-fam-115",
    title: "Kangaskhan",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":115,"name":"Kangaskhan","types":["Normal"],"era":"kanto"},
    ],
  },
  {
    familyId: "bdsp-fam-116",
    title: "Horsea",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":116,"name":"Horsea","types":["Water"],"era":"kanto"},
      {"pokemonId":117,"name":"Seadra","types":["Water"],"era":"kanto","evolvesFrom":116,"evolutionMethod":"Nv. 32"},
      {"pokemonId":230,"name":"Kingdra","types":["Water","Dragon"],"era":"johto","evolvesFrom":117,"evolutionMethod":"Segurando dragon scale · Troca"},
    ],
  },
  {
    familyId: "bdsp-fam-118",
    title: "Goldeen",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":118,"name":"Goldeen","types":["Water"],"era":"sinnoh"},
      {"pokemonId":119,"name":"Seaking","types":["Water"],"era":"sinnoh","evolvesFrom":118,"evolutionMethod":"Nv. 33"},
    ],
  },
  {
    familyId: "bdsp-fam-120",
    title: "Staryu",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":120,"name":"Staryu","types":["Water"],"era":"kanto"},
      {"pokemonId":121,"name":"Starmie","types":["Water","Psychic"],"era":"kanto","evolvesFrom":120,"evolutionMethod":"Pedra (water stone)"},
    ],
  },
  {
    familyId: "bdsp-fam-122",
    title: "Mr. Mime",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":122,"name":"Mr. Mime","types":["Psychic","Fairy"],"era":"sinnoh","evolvesFrom":439,"evolutionMethod":"Golpe mimic"},
      {"pokemonId":439,"name":"Mime Jr.","types":["Psychic","Fairy"],"era":"sinnoh"},
    ],
  },
  {
    familyId: "bdsp-fam-123",
    title: "Scyther",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":123,"name":"Scyther","types":["Bug","Flying"],"era":"kanto","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Rota 229 / Underground)","shiningpearl":"Exclusivo BD (troca)"}},
      {"pokemonId":212,"name":"Scizor","types":["Bug","Steel"],"era":"johto","evolvesFrom":123,"evolutionMethod":"Segurando metal coat · Troca","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Troca Metal Coat)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-124",
    title: "Jynx",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":124,"name":"Jynx","types":["Ice","Psychic"],"era":"kanto","evolvesFrom":238,"evolutionMethod":"Nv. 30"},
      {"pokemonId":238,"name":"Smoochum","types":["Ice","Psychic"],"era":"johto"},
    ],
  },
  {
    familyId: "bdsp-fam-125",
    title: "Electabuzz",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":125,"name":"Electabuzz","types":["Electric"],"era":"kanto","evolvesFrom":239,"evolutionMethod":"Nv. 30","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Nv. 30)","shiningpearl":"Exclusivo BD (troca)"}},
      {"pokemonId":239,"name":"Elekid","types":["Electric"],"era":"johto","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Grand Underground)","shiningpearl":"Exclusivo BD (troca)"}},
      {"pokemonId":466,"name":"Electivire","types":["Electric"],"era":"nacional","evolvesFrom":125,"evolutionMethod":"Segurando electirizer · Troca","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Troca Electirizer)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-126",
    title: "Magmar",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":126,"name":"Magmar","types":["Fire"],"era":"kanto","evolvesFrom":240,"evolutionMethod":"Nv. 30","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Nv. 30)"}},
      {"pokemonId":240,"name":"Magby","types":["Fire"],"era":"johto","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Grand Underground)"}},
      {"pokemonId":467,"name":"Magmortar","types":["Fire"],"era":"nacional","evolvesFrom":126,"evolutionMethod":"Segurando magmarizer · Troca","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Troca Magmarizer)"}},
    ],
  },
  {
    familyId: "bdsp-fam-127",
    title: "Pinsir",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":127,"name":"Pinsir","types":["Bug"],"era":"kanto","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Rota 229 / Underground)"}},
    ],
  },
  {
    familyId: "bdsp-fam-128",
    title: "Tauros",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":128,"name":"Tauros","types":["Normal"],"era":"kanto"},
    ],
  },
  {
    familyId: "bdsp-fam-129",
    title: "Magikarp",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":129,"name":"Magikarp","types":["Water"],"era":"sinnoh"},
      {"pokemonId":130,"name":"Gyarados","types":["Water","Flying"],"era":"sinnoh","evolvesFrom":129,"evolutionMethod":"Nv. 20"},
    ],
  },
  {
    familyId: "bdsp-fam-131",
    title: "Lapras",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":131,"name":"Lapras","types":["Water","Ice"],"era":"kanto"},
    ],
  },
  {
    familyId: "bdsp-fam-132",
    title: "Ditto",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":132,"name":"Ditto","types":["Normal"],"era":"kanto"},
    ],
  },
  {
    familyId: "bdsp-fam-133",
    title: "Eevee",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":133,"name":"Eevee","types":["Normal"],"era":"kanto"},
      {"pokemonId":134,"name":"Vaporeon","types":["Water"],"era":"kanto","evolvesFrom":133,"evolutionMethod":"Pedra (water stone)"},
      {"pokemonId":135,"name":"Jolteon","types":["Electric"],"era":"kanto","evolvesFrom":133,"evolutionMethod":"Pedra (thunder stone)"},
      {"pokemonId":136,"name":"Flareon","types":["Fire"],"era":"kanto","evolvesFrom":133,"evolutionMethod":"Pedra (fire stone)"},
      {"pokemonId":196,"name":"Espeon","types":["Psychic"],"era":"johto","evolvesFrom":133,"evolutionMethod":"Amizade · Dia"},
      {"pokemonId":197,"name":"Umbreon","types":["Dark"],"era":"johto","evolvesFrom":133,"evolutionMethod":"Amizade · Noite"},
      {"pokemonId":470,"name":"Leafeon","types":["Grass"],"era":"nacional","evolvesFrom":133,"evolutionMethod":"level up"},
      {"pokemonId":471,"name":"Glaceon","types":["Ice"],"era":"nacional","evolvesFrom":133,"evolutionMethod":"level up"},
    ],
  },
  {
    familyId: "bdsp-fam-137",
    title: "Porygon",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":137,"name":"Porygon","types":["Normal"],"era":"kanto"},
      {"pokemonId":233,"name":"Porygon2","types":["Normal"],"era":"johto","evolvesFrom":137,"evolutionMethod":"Segurando up grade · Troca"},
      {"pokemonId":474,"name":"Porygon-Z","types":["Normal"],"era":"nacional","evolvesFrom":233,"evolutionMethod":"Segurando dubious disc · Troca"},
    ],
  },
  {
    familyId: "bdsp-fam-138",
    title: "Omanyte",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":138,"name":"Omanyte","types":["Rock","Water"],"era":"kanto"},
      {"pokemonId":139,"name":"Omastar","types":["Rock","Water"],"era":"kanto","evolvesFrom":138,"evolutionMethod":"Nv. 40"},
    ],
  },
  {
    familyId: "bdsp-fam-140",
    title: "Kabuto",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":140,"name":"Kabuto","types":["Rock","Water"],"era":"kanto"},
      {"pokemonId":141,"name":"Kabutops","types":["Rock","Water"],"era":"kanto","evolvesFrom":140,"evolutionMethod":"Nv. 40"},
    ],
  },
  {
    familyId: "bdsp-fam-142",
    title: "Aerodactyl",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":142,"name":"Aerodactyl","types":["Rock","Flying"],"era":"kanto"},
    ],
  },
  {
    familyId: "bdsp-fam-143",
    title: "Snorlax",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":143,"name":"Snorlax","types":["Normal"],"era":"sinnoh","evolvesFrom":446,"evolutionMethod":"Amizade"},
      {"pokemonId":446,"name":"Munchlax","types":["Normal"],"era":"sinnoh"},
    ],
  },
  {
    familyId: "bdsp-fam-144",
    title: "Articuno",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":144,"name":"Articuno","types":["Ice","Flying"],"era":"kanto","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Ramanas Park)"}},
    ],
  },
  {
    familyId: "bdsp-fam-145",
    title: "Zapdos",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":145,"name":"Zapdos","types":["Electric","Flying"],"era":"kanto","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Ramanas Park)"}},
    ],
  },
  {
    familyId: "bdsp-fam-146",
    title: "Moltres",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":146,"name":"Moltres","types":["Fire","Flying"],"era":"kanto","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Ramanas Park)"}},
    ],
  },
  {
    familyId: "bdsp-fam-147",
    title: "Dratini",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":147,"name":"Dratini","types":["Dragon"],"era":"kanto"},
      {"pokemonId":148,"name":"Dragonair","types":["Dragon"],"era":"kanto","evolvesFrom":147,"evolutionMethod":"Nv. 30"},
      {"pokemonId":149,"name":"Dragonite","types":["Dragon","Flying"],"era":"kanto","evolvesFrom":148,"evolutionMethod":"Nv. 55"},
    ],
  },
  {
    familyId: "bdsp-fam-150",
    title: "Mewtwo",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":150,"name":"Mewtwo","types":["Psychic"],"era":"kanto"},
    ],
  },
  {
    familyId: "bdsp-fam-151",
    title: "Mew",
    primaryEra: "kanto",
    nodes: [
      {"pokemonId":151,"name":"Mew","types":["Psychic"],"era":"kanto"},
    ],
  },
  {
    familyId: "bdsp-fam-152",
    title: "Chikorita",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":152,"name":"Chikorita","types":["Grass"],"era":"johto"},
      {"pokemonId":153,"name":"Bayleef","types":["Grass"],"era":"johto","evolvesFrom":152,"evolutionMethod":"Nv. 16"},
      {"pokemonId":154,"name":"Meganium","types":["Grass"],"era":"johto","evolvesFrom":153,"evolutionMethod":"Nv. 32"},
    ],
  },
  {
    familyId: "bdsp-fam-155",
    title: "Cyndaquil",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":155,"name":"Cyndaquil","types":["Fire"],"era":"johto"},
      {"pokemonId":156,"name":"Quilava","types":["Fire"],"era":"johto","evolvesFrom":155,"evolutionMethod":"Nv. 14"},
      {"pokemonId":157,"name":"Typhlosion","types":["Fire"],"era":"johto","evolvesFrom":156,"evolutionMethod":"Nv. 36"},
    ],
  },
  {
    familyId: "bdsp-fam-158",
    title: "Totodile",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":158,"name":"Totodile","types":["Water"],"era":"johto"},
      {"pokemonId":159,"name":"Croconaw","types":["Water"],"era":"johto","evolvesFrom":158,"evolutionMethod":"Nv. 18"},
      {"pokemonId":160,"name":"Feraligatr","types":["Water"],"era":"johto","evolvesFrom":159,"evolutionMethod":"Nv. 30"},
    ],
  },
  {
    familyId: "bdsp-fam-161",
    title: "Sentret",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":161,"name":"Sentret","types":["Normal"],"era":"johto"},
      {"pokemonId":162,"name":"Furret","types":["Normal"],"era":"johto","evolvesFrom":161,"evolutionMethod":"Nv. 15"},
    ],
  },
  {
    familyId: "bdsp-fam-163",
    title: "Hoothoot",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":163,"name":"Hoothoot","types":["Normal","Flying"],"era":"sinnoh"},
      {"pokemonId":164,"name":"Noctowl","types":["Normal","Flying"],"era":"sinnoh","evolvesFrom":163,"evolutionMethod":"Nv. 20"},
    ],
  },
  {
    familyId: "bdsp-fam-165",
    title: "Ledyba",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":165,"name":"Ledyba","types":["Bug","Flying"],"era":"johto"},
      {"pokemonId":166,"name":"Ledian","types":["Bug","Flying"],"era":"johto","evolvesFrom":165,"evolutionMethod":"Nv. 18"},
    ],
  },
  {
    familyId: "bdsp-fam-167",
    title: "Spinarak",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":167,"name":"Spinarak","types":["Bug","Poison"],"era":"johto"},
      {"pokemonId":168,"name":"Ariados","types":["Bug","Poison"],"era":"johto","evolvesFrom":167,"evolutionMethod":"Nv. 22"},
    ],
  },
  {
    familyId: "bdsp-fam-170",
    title: "Chinchou",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":170,"name":"Chinchou","types":["Water","Electric"],"era":"johto"},
      {"pokemonId":171,"name":"Lanturn","types":["Water","Electric"],"era":"johto","evolvesFrom":170,"evolutionMethod":"Nv. 27"},
    ],
  },
  {
    familyId: "bdsp-fam-175",
    title: "Togepi",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":175,"name":"Togepi","types":["Fairy"],"era":"johto"},
      {"pokemonId":176,"name":"Togetic","types":["Fairy","Flying"],"era":"johto","evolvesFrom":175,"evolutionMethod":"Amizade"},
      {"pokemonId":468,"name":"Togekiss","types":["Fairy","Flying"],"era":"nacional","evolvesFrom":176,"evolutionMethod":"Pedra (shiny stone)"},
    ],
  },
  {
    familyId: "bdsp-fam-177",
    title: "Natu",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":177,"name":"Natu","types":["Psychic","Flying"],"era":"johto"},
      {"pokemonId":178,"name":"Xatu","types":["Psychic","Flying"],"era":"johto","evolvesFrom":177,"evolutionMethod":"Nv. 25"},
    ],
  },
  {
    familyId: "bdsp-fam-179",
    title: "Mareep",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":179,"name":"Mareep","types":["Electric"],"era":"johto"},
      {"pokemonId":180,"name":"Flaaffy","types":["Electric"],"era":"johto","evolvesFrom":179,"evolutionMethod":"Nv. 15"},
      {"pokemonId":181,"name":"Ampharos","types":["Electric"],"era":"johto","evolvesFrom":180,"evolutionMethod":"Nv. 30"},
    ],
  },
  {
    familyId: "bdsp-fam-183",
    title: "Marill",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":183,"name":"Marill","types":["Water","Fairy"],"era":"sinnoh","evolvesFrom":298,"evolutionMethod":"Amizade"},
      {"pokemonId":184,"name":"Azumarill","types":["Water","Fairy"],"era":"sinnoh","evolvesFrom":183,"evolutionMethod":"Nv. 18"},
      {"pokemonId":298,"name":"Azurill","types":["Normal","Fairy"],"era":"sinnoh"},
    ],
  },
  {
    familyId: "bdsp-fam-185",
    title: "Sudowoodo",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":185,"name":"Sudowoodo","types":["Rock"],"era":"sinnoh","evolvesFrom":438,"evolutionMethod":"Golpe mimic"},
      {"pokemonId":438,"name":"Bonsly","types":["Rock"],"era":"sinnoh"},
    ],
  },
  {
    familyId: "bdsp-fam-187",
    title: "Hoppip",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":187,"name":"Hoppip","types":["Grass","Flying"],"era":"johto"},
      {"pokemonId":188,"name":"Skiploom","types":["Grass","Flying"],"era":"johto","evolvesFrom":187,"evolutionMethod":"Nv. 18"},
      {"pokemonId":189,"name":"Jumpluff","types":["Grass","Flying"],"era":"johto","evolvesFrom":188,"evolutionMethod":"Nv. 27"},
    ],
  },
  {
    familyId: "bdsp-fam-190",
    title: "Aipom",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":190,"name":"Aipom","types":["Normal"],"era":"sinnoh"},
      {"pokemonId":424,"name":"Ambipom","types":["Normal"],"era":"sinnoh","evolvesFrom":190,"evolutionMethod":"Golpe double hit"},
    ],
  },
  {
    familyId: "bdsp-fam-191",
    title: "Sunkern",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":191,"name":"Sunkern","types":["Grass"],"era":"johto"},
      {"pokemonId":192,"name":"Sunflora","types":["Grass"],"era":"johto","evolvesFrom":191,"evolutionMethod":"Pedra (sun stone)"},
    ],
  },
  {
    familyId: "bdsp-fam-193",
    title: "Yanma",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":193,"name":"Yanma","types":["Bug","Flying"],"era":"johto"},
      {"pokemonId":469,"name":"Yanmega","types":["Bug","Flying"],"era":"nacional","evolvesFrom":193,"evolutionMethod":"Golpe ancient power"},
    ],
  },
  {
    familyId: "bdsp-fam-194",
    title: "Wooper",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":194,"name":"Wooper","types":["Water","Ground"],"era":"sinnoh"},
      {"pokemonId":195,"name":"Quagsire","types":["Water","Ground"],"era":"sinnoh","evolvesFrom":194,"evolutionMethod":"Nv. 20"},
    ],
  },
  {
    familyId: "bdsp-fam-198",
    title: "Murkrow",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":198,"name":"Murkrow","types":["Dark","Flying"],"era":"sinnoh","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Eterna Forest / Lost Tower)","shiningpearl":"Exclusivo BD (troca)"}},
      {"pokemonId":430,"name":"Honchkrow","types":["Dark","Flying"],"era":"sinnoh","evolvesFrom":198,"evolutionMethod":"Pedra (dusk stone)","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Dusk Stone)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-200",
    title: "Misdreavus",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":200,"name":"Misdreavus","types":["Ghost"],"era":"sinnoh","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Eterna Forest / Lost Tower)"}},
      {"pokemonId":429,"name":"Mismagius","types":["Ghost"],"era":"sinnoh","evolvesFrom":200,"evolutionMethod":"Pedra (dusk stone)","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Dusk Stone)"}},
    ],
  },
  {
    familyId: "bdsp-fam-201",
    title: "Unown",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":201,"name":"Unown","types":["Psychic"],"era":"sinnoh"},
    ],
  },
  {
    familyId: "bdsp-fam-202",
    title: "Wobbuffet",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":202,"name":"Wobbuffet","types":["Psychic"],"era":"johto","evolvesFrom":360,"evolutionMethod":"Nv. 15"},
      {"pokemonId":360,"name":"Wynaut","types":["Psychic"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-203",
    title: "Girafarig",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":203,"name":"Girafarig","types":["Normal","Psychic"],"era":"sinnoh"},
    ],
  },
  {
    familyId: "bdsp-fam-204",
    title: "Pineco",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":204,"name":"Pineco","types":["Bug"],"era":"johto"},
      {"pokemonId":205,"name":"Forretress","types":["Bug","Steel"],"era":"johto","evolvesFrom":204,"evolutionMethod":"Nv. 31"},
    ],
  },
  {
    familyId: "bdsp-fam-206",
    title: "Dunsparce",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":206,"name":"Dunsparce","types":["Normal"],"era":"johto"},
    ],
  },
  {
    familyId: "bdsp-fam-207",
    title: "Gligar",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":207,"name":"Gligar","types":["Ground","Flying"],"era":"johto","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Grand Underground)","shiningpearl":"Exclusivo BD (troca)"}},
      {"pokemonId":472,"name":"Gliscor","types":["Ground","Flying"],"era":"nacional","evolvesFrom":207,"evolutionMethod":"Segurando razor fang · Noite","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Razor Fang à noite)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-209",
    title: "Snubbull",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":209,"name":"Snubbull","types":["Fairy"],"era":"johto"},
      {"pokemonId":210,"name":"Granbull","types":["Fairy"],"era":"johto","evolvesFrom":209,"evolutionMethod":"Nv. 23"},
    ],
  },
  {
    familyId: "bdsp-fam-211",
    title: "Qwilfish",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":211,"name":"Qwilfish","types":["Water","Poison"],"era":"johto"},
    ],
  },
  {
    familyId: "bdsp-fam-213",
    title: "Shuckle",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":213,"name":"Shuckle","types":["Bug","Rock"],"era":"johto"},
    ],
  },
  {
    familyId: "bdsp-fam-214",
    title: "Heracross",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":214,"name":"Heracross","types":["Bug","Fighting"],"era":"sinnoh"},
    ],
  },
  {
    familyId: "bdsp-fam-215",
    title: "Sneasel",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":215,"name":"Sneasel","types":["Dark","Ice"],"era":"sinnoh"},
      {"pokemonId":461,"name":"Weavile","types":["Dark","Ice"],"era":"sinnoh","evolvesFrom":215,"evolutionMethod":"Segurando razor claw · Noite"},
    ],
  },
  {
    familyId: "bdsp-fam-216",
    title: "Teddiursa",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":216,"name":"Teddiursa","types":["Normal"],"era":"johto","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Grand Underground)"}},
      {"pokemonId":217,"name":"Ursaring","types":["Normal"],"era":"johto","evolvesFrom":216,"evolutionMethod":"Nv. 30","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Nv. 30)"}},
    ],
  },
  {
    familyId: "bdsp-fam-218",
    title: "Slugma",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":218,"name":"Slugma","types":["Fire"],"era":"johto"},
      {"pokemonId":219,"name":"Magcargo","types":["Fire","Rock"],"era":"johto","evolvesFrom":218,"evolutionMethod":"Nv. 38"},
    ],
  },
  {
    familyId: "bdsp-fam-220",
    title: "Swinub",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":220,"name":"Swinub","types":["Ice","Ground"],"era":"johto"},
      {"pokemonId":221,"name":"Piloswine","types":["Ice","Ground"],"era":"johto","evolvesFrom":220,"evolutionMethod":"Nv. 33"},
      {"pokemonId":473,"name":"Mamoswine","types":["Ice","Ground"],"era":"nacional","evolvesFrom":221,"evolutionMethod":"Golpe ancient power"},
    ],
  },
  {
    familyId: "bdsp-fam-222",
    title: "Corsola",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":222,"name":"Corsola","types":["Water","Rock"],"era":"johto"},
    ],
  },
  {
    familyId: "bdsp-fam-223",
    title: "Remoraid",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":223,"name":"Remoraid","types":["Water"],"era":"sinnoh"},
      {"pokemonId":224,"name":"Octillery","types":["Water"],"era":"sinnoh","evolvesFrom":223,"evolutionMethod":"Nv. 25"},
    ],
  },
  {
    familyId: "bdsp-fam-225",
    title: "Delibird",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":225,"name":"Delibird","types":["Ice","Flying"],"era":"johto","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Rota 216 (Swarm) / Underground)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-226",
    title: "Mantine",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":226,"name":"Mantine","types":["Water","Flying"],"era":"sinnoh","evolvesFrom":458,"evolutionMethod":"level up"},
      {"pokemonId":458,"name":"Mantyke","types":["Water","Flying"],"era":"sinnoh"},
    ],
  },
  {
    familyId: "bdsp-fam-227",
    title: "Skarmory",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":227,"name":"Skarmory","types":["Steel","Flying"],"era":"johto"},
    ],
  },
  {
    familyId: "bdsp-fam-228",
    title: "Houndour",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":228,"name":"Houndour","types":["Dark","Fire"],"era":"johto"},
      {"pokemonId":229,"name":"Houndoom","types":["Dark","Fire"],"era":"johto","evolvesFrom":228,"evolutionMethod":"Nv. 24"},
    ],
  },
  {
    familyId: "bdsp-fam-231",
    title: "Phanpy",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":231,"name":"Phanpy","types":["Ground"],"era":"johto"},
      {"pokemonId":232,"name":"Donphan","types":["Ground"],"era":"johto","evolvesFrom":231,"evolutionMethod":"Nv. 25"},
    ],
  },
  {
    familyId: "bdsp-fam-234",
    title: "Stantler",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":234,"name":"Stantler","types":["Normal"],"era":"johto","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Rota 207 (Poké Radar))"}},
    ],
  },
  {
    familyId: "bdsp-fam-235",
    title: "Smeargle",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":235,"name":"Smeargle","types":["Normal"],"era":"johto"},
    ],
  },
  {
    familyId: "bdsp-fam-241",
    title: "Miltank",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":241,"name":"Miltank","types":["Normal"],"era":"johto"},
    ],
  },
  {
    familyId: "bdsp-fam-243",
    title: "Raikou",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":243,"name":"Raikou","types":["Electric"],"era":"johto","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Ramanas Park)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-244",
    title: "Entei",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":244,"name":"Entei","types":["Fire"],"era":"johto","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Ramanas Park)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-245",
    title: "Suicune",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":245,"name":"Suicune","types":["Water"],"era":"johto","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Ramanas Park)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-246",
    title: "Larvitar",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":246,"name":"Larvitar","types":["Rock","Ground"],"era":"johto","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Rota 207 / Underground)","shiningpearl":"Exclusivo BD (troca)"}},
      {"pokemonId":247,"name":"Pupitar","types":["Rock","Ground"],"era":"johto","evolvesFrom":246,"evolutionMethod":"Nv. 30","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Nv. 30)","shiningpearl":"Exclusivo BD (troca)"}},
      {"pokemonId":248,"name":"Tyranitar","types":["Rock","Dark"],"era":"johto","evolvesFrom":247,"evolutionMethod":"Nv. 55","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Nv. 55)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-249",
    title: "Lugia",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":249,"name":"Lugia","types":["Psychic","Flying"],"era":"johto","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Ramanas Park)"}},
    ],
  },
  {
    familyId: "bdsp-fam-250",
    title: "Ho-Oh",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":250,"name":"Ho-Oh","types":["Fire","Flying"],"era":"johto","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Ramanas Park)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-251",
    title: "Celebi",
    primaryEra: "johto",
    nodes: [
      {"pokemonId":251,"name":"Celebi","types":["Psychic","Grass"],"era":"johto"},
    ],
  },
  {
    familyId: "bdsp-fam-252",
    title: "Treecko",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":252,"name":"Treecko","types":["Grass"],"era":"hoenn"},
      {"pokemonId":253,"name":"Grovyle","types":["Grass"],"era":"hoenn","evolvesFrom":252,"evolutionMethod":"Nv. 16"},
      {"pokemonId":254,"name":"Sceptile","types":["Grass"],"era":"hoenn","evolvesFrom":253,"evolutionMethod":"Nv. 36"},
    ],
  },
  {
    familyId: "bdsp-fam-255",
    title: "Torchic",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":255,"name":"Torchic","types":["Fire"],"era":"hoenn"},
      {"pokemonId":256,"name":"Combusken","types":["Fire","Fighting"],"era":"hoenn","evolvesFrom":255,"evolutionMethod":"Nv. 16"},
      {"pokemonId":257,"name":"Blaziken","types":["Fire","Fighting"],"era":"hoenn","evolvesFrom":256,"evolutionMethod":"Nv. 36"},
    ],
  },
  {
    familyId: "bdsp-fam-258",
    title: "Mudkip",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":258,"name":"Mudkip","types":["Water"],"era":"hoenn"},
      {"pokemonId":259,"name":"Marshtomp","types":["Water","Ground"],"era":"hoenn","evolvesFrom":258,"evolutionMethod":"Nv. 16"},
      {"pokemonId":260,"name":"Swampert","types":["Water","Ground"],"era":"hoenn","evolvesFrom":259,"evolutionMethod":"Nv. 36"},
    ],
  },
  {
    familyId: "bdsp-fam-261",
    title: "Poochyena",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":261,"name":"Poochyena","types":["Dark"],"era":"hoenn"},
      {"pokemonId":262,"name":"Mightyena","types":["Dark"],"era":"hoenn","evolvesFrom":261,"evolutionMethod":"Nv. 18"},
    ],
  },
  {
    familyId: "bdsp-fam-263",
    title: "Zigzagoon",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":263,"name":"Zigzagoon","types":["Normal"],"era":"hoenn"},
      {"pokemonId":264,"name":"Linoone","types":["Normal"],"era":"hoenn","evolvesFrom":263,"evolutionMethod":"Nv. 20"},
    ],
  },
  {
    familyId: "bdsp-fam-265",
    title: "Wurmple",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":265,"name":"Wurmple","types":["Bug"],"era":"sinnoh"},
      {"pokemonId":266,"name":"Silcoon","types":["Bug"],"era":"sinnoh","evolvesFrom":265,"evolutionMethod":"Nv. 7"},
      {"pokemonId":267,"name":"Beautifly","types":["Bug","Flying"],"era":"sinnoh","evolvesFrom":266,"evolutionMethod":"Nv. 10"},
      {"pokemonId":268,"name":"Cascoon","types":["Bug"],"era":"sinnoh","evolvesFrom":265,"evolutionMethod":"Nv. 7"},
      {"pokemonId":269,"name":"Dustox","types":["Bug","Poison"],"era":"sinnoh","evolvesFrom":268,"evolutionMethod":"Nv. 10"},
    ],
  },
  {
    familyId: "bdsp-fam-270",
    title: "Lotad",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":270,"name":"Lotad","types":["Water","Grass"],"era":"hoenn","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Grand Underground)"}},
      {"pokemonId":271,"name":"Lombre","types":["Water","Grass"],"era":"hoenn","evolvesFrom":270,"evolutionMethod":"Nv. 14","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Nv. 14)"}},
      {"pokemonId":272,"name":"Ludicolo","types":["Water","Grass"],"era":"hoenn","evolvesFrom":271,"evolutionMethod":"Pedra (water stone)","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Water Stone)"}},
    ],
  },
  {
    familyId: "bdsp-fam-273",
    title: "Seedot",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":273,"name":"Seedot","types":["Grass"],"era":"hoenn","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Grand Underground)","shiningpearl":"Exclusivo BD (troca)"}},
      {"pokemonId":274,"name":"Nuzleaf","types":["Grass","Dark"],"era":"hoenn","evolvesFrom":273,"evolutionMethod":"Nv. 14","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Nv. 14)","shiningpearl":"Exclusivo BD (troca)"}},
      {"pokemonId":275,"name":"Shiftry","types":["Grass","Dark"],"era":"hoenn","evolvesFrom":274,"evolutionMethod":"Pedra (leaf stone)","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Leaf Stone)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-276",
    title: "Taillow",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":276,"name":"Taillow","types":["Normal","Flying"],"era":"hoenn"},
      {"pokemonId":277,"name":"Swellow","types":["Normal","Flying"],"era":"hoenn","evolvesFrom":276,"evolutionMethod":"Nv. 22"},
    ],
  },
  {
    familyId: "bdsp-fam-278",
    title: "Wingull",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":278,"name":"Wingull","types":["Water","Flying"],"era":"sinnoh"},
      {"pokemonId":279,"name":"Pelipper","types":["Water","Flying"],"era":"sinnoh","evolvesFrom":278,"evolutionMethod":"Nv. 25"},
    ],
  },
  {
    familyId: "bdsp-fam-280",
    title: "Ralts",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":280,"name":"Ralts","types":["Psychic","Fairy"],"era":"hoenn"},
      {"pokemonId":281,"name":"Kirlia","types":["Psychic","Fairy"],"era":"hoenn","evolvesFrom":280,"evolutionMethod":"Nv. 20"},
      {"pokemonId":282,"name":"Gardevoir","types":["Psychic","Fairy"],"era":"hoenn","evolvesFrom":281,"evolutionMethod":"Nv. 30"},
      {"pokemonId":475,"name":"Gallade","types":["Psychic","Fighting"],"era":"nacional","evolvesFrom":281,"evolutionMethod":"Pedra (dawn stone)"},
    ],
  },
  {
    familyId: "bdsp-fam-283",
    title: "Surskit",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":283,"name":"Surskit","types":["Bug","Water"],"era":"hoenn"},
      {"pokemonId":284,"name":"Masquerain","types":["Bug","Flying"],"era":"hoenn","evolvesFrom":283,"evolutionMethod":"Nv. 22"},
    ],
  },
  {
    familyId: "bdsp-fam-285",
    title: "Shroomish",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":285,"name":"Shroomish","types":["Grass"],"era":"hoenn"},
      {"pokemonId":286,"name":"Breloom","types":["Grass","Fighting"],"era":"hoenn","evolvesFrom":285,"evolutionMethod":"Nv. 23"},
    ],
  },
  {
    familyId: "bdsp-fam-287",
    title: "Slakoth",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":287,"name":"Slakoth","types":["Normal"],"era":"hoenn"},
      {"pokemonId":288,"name":"Vigoroth","types":["Normal"],"era":"hoenn","evolvesFrom":287,"evolutionMethod":"Nv. 18"},
      {"pokemonId":289,"name":"Slaking","types":["Normal"],"era":"hoenn","evolvesFrom":288,"evolutionMethod":"Nv. 36"},
    ],
  },
  {
    familyId: "bdsp-fam-290",
    title: "Nincada",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":290,"name":"Nincada","types":["Bug","Ground"],"era":"hoenn"},
      {"pokemonId":291,"name":"Ninjask","types":["Bug","Flying"],"era":"hoenn","evolvesFrom":290,"evolutionMethod":"Nv. 20"},
      {"pokemonId":292,"name":"Shedinja","types":["Bug","Ghost"],"era":"hoenn","evolvesFrom":290,"evolutionMethod":"shed"},
    ],
  },
  {
    familyId: "bdsp-fam-293",
    title: "Whismur",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":293,"name":"Whismur","types":["Normal"],"era":"hoenn"},
      {"pokemonId":294,"name":"Loudred","types":["Normal"],"era":"hoenn","evolvesFrom":293,"evolutionMethod":"Nv. 20"},
      {"pokemonId":295,"name":"Exploud","types":["Normal"],"era":"hoenn","evolvesFrom":294,"evolutionMethod":"Nv. 40"},
    ],
  },
  {
    familyId: "bdsp-fam-296",
    title: "Makuhita",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":296,"name":"Makuhita","types":["Fighting"],"era":"hoenn"},
      {"pokemonId":297,"name":"Hariyama","types":["Fighting"],"era":"hoenn","evolvesFrom":296,"evolutionMethod":"Nv. 24"},
    ],
  },
  {
    familyId: "bdsp-fam-299",
    title: "Nosepass",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":299,"name":"Nosepass","types":["Rock"],"era":"hoenn"},
      {"pokemonId":476,"name":"Probopass","types":["Rock","Steel"],"era":"nacional","evolvesFrom":299,"evolutionMethod":"level up"},
    ],
  },
  {
    familyId: "bdsp-fam-300",
    title: "Skitty",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":300,"name":"Skitty","types":["Normal"],"era":"hoenn"},
      {"pokemonId":301,"name":"Delcatty","types":["Normal"],"era":"hoenn","evolvesFrom":300,"evolutionMethod":"Pedra (moon stone)"},
    ],
  },
  {
    familyId: "bdsp-fam-302",
    title: "Sableye",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":302,"name":"Sableye","types":["Dark","Ghost"],"era":"hoenn","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Grand Underground)"}},
    ],
  },
  {
    familyId: "bdsp-fam-303",
    title: "Mawile",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":303,"name":"Mawile","types":["Steel","Fairy"],"era":"hoenn","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Grand Underground)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-304",
    title: "Aron",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":304,"name":"Aron","types":["Steel","Rock"],"era":"hoenn"},
      {"pokemonId":305,"name":"Lairon","types":["Steel","Rock"],"era":"hoenn","evolvesFrom":304,"evolutionMethod":"Nv. 32"},
      {"pokemonId":306,"name":"Aggron","types":["Steel","Rock"],"era":"hoenn","evolvesFrom":305,"evolutionMethod":"Nv. 42"},
    ],
  },
  {
    familyId: "bdsp-fam-307",
    title: "Meditite",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":307,"name":"Meditite","types":["Fighting","Psychic"],"era":"sinnoh"},
      {"pokemonId":308,"name":"Medicham","types":["Fighting","Psychic"],"era":"sinnoh","evolvesFrom":307,"evolutionMethod":"Nv. 37"},
    ],
  },
  {
    familyId: "bdsp-fam-309",
    title: "Electrike",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":309,"name":"Electrike","types":["Electric"],"era":"hoenn"},
      {"pokemonId":310,"name":"Manectric","types":["Electric"],"era":"hoenn","evolvesFrom":309,"evolutionMethod":"Nv. 26"},
    ],
  },
  {
    familyId: "bdsp-fam-311",
    title: "Plusle",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":311,"name":"Plusle","types":["Electric"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-312",
    title: "Minun",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":312,"name":"Minun","types":["Electric"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-313",
    title: "Volbeat",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":313,"name":"Volbeat","types":["Bug"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-314",
    title: "Illumise",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":314,"name":"Illumise","types":["Bug"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-315",
    title: "Roselia",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":315,"name":"Roselia","types":["Grass","Poison"],"era":"sinnoh","evolvesFrom":406,"evolutionMethod":"Amizade · Dia"},
      {"pokemonId":406,"name":"Budew","types":["Grass","Poison"],"era":"sinnoh"},
      {"pokemonId":407,"name":"Roserade","types":["Grass","Poison"],"era":"sinnoh","evolvesFrom":315,"evolutionMethod":"Pedra (shiny stone)"},
    ],
  },
  {
    familyId: "bdsp-fam-316",
    title: "Gulpin",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":316,"name":"Gulpin","types":["Poison"],"era":"hoenn"},
      {"pokemonId":317,"name":"Swalot","types":["Poison"],"era":"hoenn","evolvesFrom":316,"evolutionMethod":"Nv. 26"},
    ],
  },
  {
    familyId: "bdsp-fam-318",
    title: "Carvanha",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":318,"name":"Carvanha","types":["Water","Dark"],"era":"hoenn"},
      {"pokemonId":319,"name":"Sharpedo","types":["Water","Dark"],"era":"hoenn","evolvesFrom":318,"evolutionMethod":"Nv. 30"},
    ],
  },
  {
    familyId: "bdsp-fam-320",
    title: "Wailmer",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":320,"name":"Wailmer","types":["Water"],"era":"hoenn"},
      {"pokemonId":321,"name":"Wailord","types":["Water"],"era":"hoenn","evolvesFrom":320,"evolutionMethod":"Nv. 40"},
    ],
  },
  {
    familyId: "bdsp-fam-322",
    title: "Numel",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":322,"name":"Numel","types":["Fire","Ground"],"era":"hoenn"},
      {"pokemonId":323,"name":"Camerupt","types":["Fire","Ground"],"era":"hoenn","evolvesFrom":322,"evolutionMethod":"Nv. 33"},
    ],
  },
  {
    familyId: "bdsp-fam-324",
    title: "Torkoal",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":324,"name":"Torkoal","types":["Fire"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-325",
    title: "Spoink",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":325,"name":"Spoink","types":["Psychic"],"era":"hoenn"},
      {"pokemonId":326,"name":"Grumpig","types":["Psychic"],"era":"hoenn","evolvesFrom":325,"evolutionMethod":"Nv. 32"},
    ],
  },
  {
    familyId: "bdsp-fam-327",
    title: "Spinda",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":327,"name":"Spinda","types":["Normal"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-328",
    title: "Trapinch",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":328,"name":"Trapinch","types":["Ground"],"era":"hoenn"},
      {"pokemonId":329,"name":"Vibrava","types":["Ground","Dragon"],"era":"hoenn","evolvesFrom":328,"evolutionMethod":"Nv. 35"},
      {"pokemonId":330,"name":"Flygon","types":["Ground","Dragon"],"era":"hoenn","evolvesFrom":329,"evolutionMethod":"Nv. 45"},
    ],
  },
  {
    familyId: "bdsp-fam-331",
    title: "Cacnea",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":331,"name":"Cacnea","types":["Grass"],"era":"hoenn"},
      {"pokemonId":332,"name":"Cacturne","types":["Grass","Dark"],"era":"hoenn","evolvesFrom":331,"evolutionMethod":"Nv. 32"},
    ],
  },
  {
    familyId: "bdsp-fam-333",
    title: "Swablu",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":333,"name":"Swablu","types":["Normal","Flying"],"era":"hoenn"},
      {"pokemonId":334,"name":"Altaria","types":["Dragon","Flying"],"era":"hoenn","evolvesFrom":333,"evolutionMethod":"Nv. 35"},
    ],
  },
  {
    familyId: "bdsp-fam-335",
    title: "Zangoose",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":335,"name":"Zangoose","types":["Normal"],"era":"hoenn","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Grand Underground)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-336",
    title: "Seviper",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":336,"name":"Seviper","types":["Poison"],"era":"hoenn","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Grand Underground)"}},
    ],
  },
  {
    familyId: "bdsp-fam-337",
    title: "Lunatone",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":337,"name":"Lunatone","types":["Rock","Psychic"],"era":"hoenn","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Grand Underground)"}},
    ],
  },
  {
    familyId: "bdsp-fam-338",
    title: "Solrock",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":338,"name":"Solrock","types":["Rock","Psychic"],"era":"hoenn","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Grand Underground)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-339",
    title: "Barboach",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":339,"name":"Barboach","types":["Water","Ground"],"era":"sinnoh"},
      {"pokemonId":340,"name":"Whiscash","types":["Water","Ground"],"era":"sinnoh","evolvesFrom":339,"evolutionMethod":"Nv. 30"},
    ],
  },
  {
    familyId: "bdsp-fam-341",
    title: "Corphish",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":341,"name":"Corphish","types":["Water"],"era":"hoenn"},
      {"pokemonId":342,"name":"Crawdaunt","types":["Water","Dark"],"era":"hoenn","evolvesFrom":341,"evolutionMethod":"Nv. 30"},
    ],
  },
  {
    familyId: "bdsp-fam-343",
    title: "Baltoy",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":343,"name":"Baltoy","types":["Ground","Psychic"],"era":"hoenn"},
      {"pokemonId":344,"name":"Claydol","types":["Ground","Psychic"],"era":"hoenn","evolvesFrom":343,"evolutionMethod":"Nv. 36"},
    ],
  },
  {
    familyId: "bdsp-fam-345",
    title: "Lileep",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":345,"name":"Lileep","types":["Rock","Grass"],"era":"hoenn"},
      {"pokemonId":346,"name":"Cradily","types":["Rock","Grass"],"era":"hoenn","evolvesFrom":345,"evolutionMethod":"Nv. 40"},
    ],
  },
  {
    familyId: "bdsp-fam-347",
    title: "Anorith",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":347,"name":"Anorith","types":["Rock","Bug"],"era":"hoenn"},
      {"pokemonId":348,"name":"Armaldo","types":["Rock","Bug"],"era":"hoenn","evolvesFrom":347,"evolutionMethod":"Nv. 40"},
    ],
  },
  {
    familyId: "bdsp-fam-349",
    title: "Feebas",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":349,"name":"Feebas","types":["Water"],"era":"sinnoh"},
      {"pokemonId":350,"name":"Milotic","types":["Water"],"era":"sinnoh","evolvesFrom":349,"evolutionMethod":"level up"},
    ],
  },
  {
    familyId: "bdsp-fam-351",
    title: "Castform",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":351,"name":"Castform","types":["Normal"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-352",
    title: "Kecleon",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":352,"name":"Kecleon","types":["Normal"],"era":"hoenn","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Rota 210 / Underground)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-353",
    title: "Shuppet",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":353,"name":"Shuppet","types":["Ghost"],"era":"hoenn"},
      {"pokemonId":354,"name":"Banette","types":["Ghost"],"era":"hoenn","evolvesFrom":353,"evolutionMethod":"Nv. 37"},
    ],
  },
  {
    familyId: "bdsp-fam-355",
    title: "Duskull",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":355,"name":"Duskull","types":["Ghost"],"era":"hoenn"},
      {"pokemonId":356,"name":"Dusclops","types":["Ghost"],"era":"hoenn","evolvesFrom":355,"evolutionMethod":"Nv. 37"},
      {"pokemonId":477,"name":"Dusknoir","types":["Ghost"],"era":"nacional","evolvesFrom":356,"evolutionMethod":"Segurando reaper cloth · Troca"},
    ],
  },
  {
    familyId: "bdsp-fam-357",
    title: "Tropius",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":357,"name":"Tropius","types":["Grass","Flying"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-358",
    title: "Chimecho",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":358,"name":"Chimecho","types":["Psychic"],"era":"sinnoh","evolvesFrom":433,"evolutionMethod":"Amizade · Noite"},
      {"pokemonId":433,"name":"Chingling","types":["Psychic"],"era":"sinnoh"},
    ],
  },
  {
    familyId: "bdsp-fam-359",
    title: "Absol",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":359,"name":"Absol","types":["Dark"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-361",
    title: "Snorunt",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":361,"name":"Snorunt","types":["Ice"],"era":"hoenn"},
      {"pokemonId":362,"name":"Glalie","types":["Ice"],"era":"hoenn","evolvesFrom":361,"evolutionMethod":"Nv. 42"},
      {"pokemonId":478,"name":"Froslass","types":["Ice","Ghost"],"era":"nacional","evolvesFrom":361,"evolutionMethod":"Pedra (dawn stone)"},
    ],
  },
  {
    familyId: "bdsp-fam-363",
    title: "Spheal",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":363,"name":"Spheal","types":["Ice","Water"],"era":"hoenn"},
      {"pokemonId":364,"name":"Sealeo","types":["Ice","Water"],"era":"hoenn","evolvesFrom":363,"evolutionMethod":"Nv. 32"},
      {"pokemonId":365,"name":"Walrein","types":["Ice","Water"],"era":"hoenn","evolvesFrom":364,"evolutionMethod":"Nv. 44"},
    ],
  },
  {
    familyId: "bdsp-fam-366",
    title: "Clamperl",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":366,"name":"Clamperl","types":["Water"],"era":"hoenn"},
      {"pokemonId":367,"name":"Huntail","types":["Water"],"era":"hoenn","evolvesFrom":366,"evolutionMethod":"Segurando deep sea tooth · Troca"},
      {"pokemonId":368,"name":"Gorebyss","types":["Water"],"era":"hoenn","evolvesFrom":366,"evolutionMethod":"Segurando deep sea scale · Troca"},
    ],
  },
  {
    familyId: "bdsp-fam-369",
    title: "Relicanth",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":369,"name":"Relicanth","types":["Water","Rock"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-370",
    title: "Luvdisc",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":370,"name":"Luvdisc","types":["Water"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-371",
    title: "Bagon",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":371,"name":"Bagon","types":["Dragon"],"era":"hoenn","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Grand Underground)"}},
      {"pokemonId":372,"name":"Shelgon","types":["Dragon"],"era":"hoenn","evolvesFrom":371,"evolutionMethod":"Nv. 30","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Nv. 30)"}},
      {"pokemonId":373,"name":"Salamence","types":["Dragon","Flying"],"era":"hoenn","evolvesFrom":372,"evolutionMethod":"Nv. 50","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Nv. 50)"}},
    ],
  },
  {
    familyId: "bdsp-fam-374",
    title: "Beldum",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":374,"name":"Beldum","types":["Steel","Psychic"],"era":"hoenn"},
      {"pokemonId":375,"name":"Metang","types":["Steel","Psychic"],"era":"hoenn","evolvesFrom":374,"evolutionMethod":"Nv. 20"},
      {"pokemonId":376,"name":"Metagross","types":["Steel","Psychic"],"era":"hoenn","evolvesFrom":375,"evolutionMethod":"Nv. 45"},
    ],
  },
  {
    familyId: "bdsp-fam-377",
    title: "Regirock",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":377,"name":"Regirock","types":["Rock"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-378",
    title: "Regice",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":378,"name":"Regice","types":["Ice"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-379",
    title: "Registeel",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":379,"name":"Registeel","types":["Steel"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-380",
    title: "Latias",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":380,"name":"Latias","types":["Dragon","Psychic"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-381",
    title: "Latios",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":381,"name":"Latios","types":["Dragon","Psychic"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-382",
    title: "Kyogre",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":382,"name":"Kyogre","types":["Water"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-383",
    title: "Groudon",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":383,"name":"Groudon","types":["Ground"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-384",
    title: "Rayquaza",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":384,"name":"Rayquaza","types":["Dragon","Flying"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-385",
    title: "Jirachi",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":385,"name":"Jirachi","types":["Steel","Psychic"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-386",
    title: "Deoxys",
    primaryEra: "hoenn",
    nodes: [
      {"pokemonId":386,"name":"Deoxys","types":["Psychic"],"era":"hoenn"},
    ],
  },
  {
    familyId: "bdsp-fam-387",
    title: "Turtwig",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":387,"name":"Turtwig","types":["Grass"],"era":"sinnoh"},
      {"pokemonId":388,"name":"Grotle","types":["Grass"],"era":"sinnoh","evolvesFrom":387,"evolutionMethod":"Nv. 18"},
      {"pokemonId":389,"name":"Torterra","types":["Grass","Ground"],"era":"sinnoh","evolvesFrom":388,"evolutionMethod":"Nv. 32"},
    ],
  },
  {
    familyId: "bdsp-fam-390",
    title: "Chimchar",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":390,"name":"Chimchar","types":["Fire"],"era":"sinnoh"},
      {"pokemonId":391,"name":"Monferno","types":["Fire","Fighting"],"era":"sinnoh","evolvesFrom":390,"evolutionMethod":"Nv. 14"},
      {"pokemonId":392,"name":"Infernape","types":["Fire","Fighting"],"era":"sinnoh","evolvesFrom":391,"evolutionMethod":"Nv. 36"},
    ],
  },
  {
    familyId: "bdsp-fam-393",
    title: "Piplup",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":393,"name":"Piplup","types":["Water"],"era":"sinnoh"},
      {"pokemonId":394,"name":"Prinplup","types":["Water"],"era":"sinnoh","evolvesFrom":393,"evolutionMethod":"Nv. 16"},
      {"pokemonId":395,"name":"Empoleon","types":["Water","Steel"],"era":"sinnoh","evolvesFrom":394,"evolutionMethod":"Nv. 36"},
    ],
  },
  {
    familyId: "bdsp-fam-396",
    title: "Starly",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":396,"name":"Starly","types":["Normal","Flying"],"era":"sinnoh"},
      {"pokemonId":397,"name":"Staravia","types":["Normal","Flying"],"era":"sinnoh","evolvesFrom":396,"evolutionMethod":"Nv. 14"},
      {"pokemonId":398,"name":"Staraptor","types":["Normal","Flying"],"era":"sinnoh","evolvesFrom":397,"evolutionMethod":"Nv. 34"},
    ],
  },
  {
    familyId: "bdsp-fam-399",
    title: "Bidoof",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":399,"name":"Bidoof","types":["Normal"],"era":"sinnoh"},
      {"pokemonId":400,"name":"Bibarel","types":["Normal","Water"],"era":"sinnoh","evolvesFrom":399,"evolutionMethod":"Nv. 15"},
    ],
  },
  {
    familyId: "bdsp-fam-401",
    title: "Kricketot",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":401,"name":"Kricketot","types":["Bug"],"era":"sinnoh"},
      {"pokemonId":402,"name":"Kricketune","types":["Bug"],"era":"sinnoh","evolvesFrom":401,"evolutionMethod":"Nv. 10"},
    ],
  },
  {
    familyId: "bdsp-fam-403",
    title: "Shinx",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":403,"name":"Shinx","types":["Electric"],"era":"sinnoh"},
      {"pokemonId":404,"name":"Luxio","types":["Electric"],"era":"sinnoh","evolvesFrom":403,"evolutionMethod":"Nv. 15"},
      {"pokemonId":405,"name":"Luxray","types":["Electric"],"era":"sinnoh","evolvesFrom":404,"evolutionMethod":"Nv. 30"},
    ],
  },
  {
    familyId: "bdsp-fam-408",
    title: "Cranidos",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":408,"name":"Cranidos","types":["Rock"],"era":"sinnoh","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Skull Fossil no Underground)","shiningpearl":"Exclusivo BD (troca)"}},
      {"pokemonId":409,"name":"Rampardos","types":["Rock"],"era":"sinnoh","evolvesFrom":408,"evolutionMethod":"Nv. 30","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Nv. 30)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-410",
    title: "Shieldon",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":410,"name":"Shieldon","types":["Rock","Steel"],"era":"sinnoh","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Armor Fossil no Underground)"}},
      {"pokemonId":411,"name":"Bastiodon","types":["Rock","Steel"],"era":"sinnoh","evolvesFrom":410,"evolutionMethod":"Nv. 30","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Nv. 30)"}},
    ],
  },
  {
    familyId: "bdsp-fam-412",
    title: "Burmy",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":412,"name":"Burmy","types":["Bug"],"era":"sinnoh"},
      {"pokemonId":413,"name":"Wormadam","types":["Bug","Grass"],"era":"sinnoh","evolvesFrom":412,"evolutionMethod":"Nv. 20"},
      {"pokemonId":414,"name":"Mothim","types":["Bug","Flying"],"era":"sinnoh","evolvesFrom":412,"evolutionMethod":"Nv. 20"},
    ],
  },
  {
    familyId: "bdsp-fam-415",
    title: "Combee",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":415,"name":"Combee","types":["Bug","Flying"],"era":"sinnoh"},
      {"pokemonId":416,"name":"Vespiquen","types":["Bug","Flying"],"era":"sinnoh","evolvesFrom":415,"evolutionMethod":"Nv. 21"},
    ],
  },
  {
    familyId: "bdsp-fam-417",
    title: "Pachirisu",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":417,"name":"Pachirisu","types":["Electric"],"era":"sinnoh"},
    ],
  },
  {
    familyId: "bdsp-fam-418",
    title: "Buizel",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":418,"name":"Buizel","types":["Water"],"era":"sinnoh"},
      {"pokemonId":419,"name":"Floatzel","types":["Water"],"era":"sinnoh","evolvesFrom":418,"evolutionMethod":"Nv. 26"},
    ],
  },
  {
    familyId: "bdsp-fam-420",
    title: "Cherubi",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":420,"name":"Cherubi","types":["Grass"],"era":"sinnoh"},
      {"pokemonId":421,"name":"Cherrim","types":["Grass"],"era":"sinnoh","evolvesFrom":420,"evolutionMethod":"Nv. 25"},
    ],
  },
  {
    familyId: "bdsp-fam-422",
    title: "Shellos",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":422,"name":"Shellos","types":["Water"],"era":"sinnoh"},
      {"pokemonId":423,"name":"Gastrodon","types":["Water","Ground"],"era":"sinnoh","evolvesFrom":422,"evolutionMethod":"Nv. 30"},
    ],
  },
  {
    familyId: "bdsp-fam-425",
    title: "Drifloon",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":425,"name":"Drifloon","types":["Ghost","Flying"],"era":"sinnoh"},
      {"pokemonId":426,"name":"Drifblim","types":["Ghost","Flying"],"era":"sinnoh","evolvesFrom":425,"evolutionMethod":"Nv. 28"},
    ],
  },
  {
    familyId: "bdsp-fam-427",
    title: "Buneary",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":427,"name":"Buneary","types":["Normal"],"era":"sinnoh"},
      {"pokemonId":428,"name":"Lopunny","types":["Normal"],"era":"sinnoh","evolvesFrom":427,"evolutionMethod":"Amizade"},
    ],
  },
  {
    familyId: "bdsp-fam-431",
    title: "Glameow",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":431,"name":"Glameow","types":["Normal"],"era":"sinnoh","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Rotas 218/222 / Underground)"}},
      {"pokemonId":432,"name":"Purugly","types":["Normal"],"era":"sinnoh","evolvesFrom":431,"evolutionMethod":"Nv. 38","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Nv. 38)"}},
    ],
  },
  {
    familyId: "bdsp-fam-434",
    title: "Stunky",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":434,"name":"Stunky","types":["Poison","Dark"],"era":"sinnoh","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Rotas 206/214 / Underground)","shiningpearl":"Exclusivo BD (troca)"}},
      {"pokemonId":435,"name":"Skuntank","types":["Poison","Dark"],"era":"sinnoh","evolvesFrom":434,"evolutionMethod":"Nv. 34","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Nv. 34)","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-436",
    title: "Bronzor",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":436,"name":"Bronzor","types":["Steel","Psychic"],"era":"sinnoh"},
      {"pokemonId":437,"name":"Bronzong","types":["Steel","Psychic"],"era":"sinnoh","evolvesFrom":436,"evolutionMethod":"Nv. 33"},
    ],
  },
  {
    familyId: "bdsp-fam-441",
    title: "Chatot",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":441,"name":"Chatot","types":["Normal","Flying"],"era":"sinnoh"},
    ],
  },
  {
    familyId: "bdsp-fam-442",
    title: "Spiritomb",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":442,"name":"Spiritomb","types":["Ghost","Dark"],"era":"sinnoh"},
    ],
  },
  {
    familyId: "bdsp-fam-443",
    title: "Gible",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":443,"name":"Gible","types":["Dragon","Ground"],"era":"sinnoh"},
      {"pokemonId":444,"name":"Gabite","types":["Dragon","Ground"],"era":"sinnoh","evolvesFrom":443,"evolutionMethod":"Nv. 24"},
      {"pokemonId":445,"name":"Garchomp","types":["Dragon","Ground"],"era":"sinnoh","evolvesFrom":444,"evolutionMethod":"Nv. 48"},
    ],
  },
  {
    familyId: "bdsp-fam-447",
    title: "Riolu",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":447,"name":"Riolu","types":["Fighting"],"era":"sinnoh"},
      {"pokemonId":448,"name":"Lucario","types":["Fighting","Steel"],"era":"sinnoh","evolvesFrom":447,"evolutionMethod":"Amizade · Dia"},
    ],
  },
  {
    familyId: "bdsp-fam-449",
    title: "Hippopotas",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":449,"name":"Hippopotas","types":["Ground"],"era":"sinnoh"},
      {"pokemonId":450,"name":"Hippowdon","types":["Ground"],"era":"sinnoh","evolvesFrom":449,"evolutionMethod":"Nv. 34"},
    ],
  },
  {
    familyId: "bdsp-fam-451",
    title: "Skorupi",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":451,"name":"Skorupi","types":["Poison","Bug"],"era":"sinnoh"},
      {"pokemonId":452,"name":"Drapion","types":["Poison","Dark"],"era":"sinnoh","evolvesFrom":451,"evolutionMethod":"Nv. 40"},
    ],
  },
  {
    familyId: "bdsp-fam-453",
    title: "Croagunk",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":453,"name":"Croagunk","types":["Poison","Fighting"],"era":"sinnoh"},
      {"pokemonId":454,"name":"Toxicroak","types":["Poison","Fighting"],"era":"sinnoh","evolvesFrom":453,"evolutionMethod":"Nv. 37"},
    ],
  },
  {
    familyId: "bdsp-fam-455",
    title: "Carnivine",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":455,"name":"Carnivine","types":["Grass"],"era":"sinnoh"},
    ],
  },
  {
    familyId: "bdsp-fam-456",
    title: "Finneon",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":456,"name":"Finneon","types":["Water"],"era":"sinnoh"},
      {"pokemonId":457,"name":"Lumineon","types":["Water"],"era":"sinnoh","evolvesFrom":456,"evolutionMethod":"Nv. 31"},
    ],
  },
  {
    familyId: "bdsp-fam-459",
    title: "Snover",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":459,"name":"Snover","types":["Grass","Ice"],"era":"sinnoh"},
      {"pokemonId":460,"name":"Abomasnow","types":["Grass","Ice"],"era":"sinnoh","evolvesFrom":459,"evolutionMethod":"Nv. 40"},
    ],
  },
  {
    familyId: "bdsp-fam-479",
    title: "Rotom",
    primaryEra: "nacional",
    nodes: [
      {"pokemonId":479,"name":"Rotom","types":["Electric","Ghost"],"era":"nacional"},
    ],
  },
  {
    familyId: "bdsp-fam-480",
    title: "Uxie",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":480,"name":"Uxie","types":["Psychic"],"era":"sinnoh"},
    ],
  },
  {
    familyId: "bdsp-fam-481",
    title: "Mesprit",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":481,"name":"Mesprit","types":["Psychic"],"era":"sinnoh"},
    ],
  },
  {
    familyId: "bdsp-fam-482",
    title: "Azelf",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":482,"name":"Azelf","types":["Psychic"],"era":"sinnoh"},
    ],
  },
  {
    familyId: "bdsp-fam-483",
    title: "Dialga",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":483,"name":"Dialga","types":["Steel","Dragon"],"era":"sinnoh","exclusiveNote":{"brilliantdiamond":"Exclusivo BD (Spear Pillar (Dialga))","shiningpearl":"Exclusivo BD (troca)"}},
    ],
  },
  {
    familyId: "bdsp-fam-484",
    title: "Palkia",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":484,"name":"Palkia","types":["Water","Dragon"],"era":"sinnoh","exclusiveNote":{"brilliantdiamond":"Exclusivo SP (troca)","shiningpearl":"Exclusivo SP (Spear Pillar (Palkia))"}},
    ],
  },
  {
    familyId: "bdsp-fam-485",
    title: "Heatran",
    primaryEra: "nacional",
    nodes: [
      {"pokemonId":485,"name":"Heatran","types":["Fire","Steel"],"era":"nacional"},
    ],
  },
  {
    familyId: "bdsp-fam-486",
    title: "Regigigas",
    primaryEra: "nacional",
    nodes: [
      {"pokemonId":486,"name":"Regigigas","types":["Normal"],"era":"nacional"},
    ],
  },
  {
    familyId: "bdsp-fam-487",
    title: "Giratina",
    primaryEra: "nacional",
    nodes: [
      {"pokemonId":487,"name":"Giratina","types":["Ghost","Dragon"],"era":"nacional"},
    ],
  },
  {
    familyId: "bdsp-fam-488",
    title: "Cresselia",
    primaryEra: "nacional",
    nodes: [
      {"pokemonId":488,"name":"Cresselia","types":["Psychic"],"era":"nacional"},
    ],
  },
  {
    familyId: "bdsp-fam-489",
    title: "Phione",
    primaryEra: "nacional",
    nodes: [
      {"pokemonId":489,"name":"Phione","types":["Water"],"era":"nacional"},
    ],
  },
  {
    familyId: "bdsp-fam-490",
    title: "Manaphy",
    primaryEra: "sinnoh",
    nodes: [
      {"pokemonId":490,"name":"Manaphy","types":["Water"],"era":"sinnoh"},
    ],
  },
  {
    familyId: "bdsp-fam-491",
    title: "Darkrai",
    primaryEra: "nacional",
    nodes: [
      {"pokemonId":491,"name":"Darkrai","types":["Dark"],"era":"nacional"},
    ],
  },
  {
    familyId: "bdsp-fam-492",
    title: "Shaymin",
    primaryEra: "nacional",
    nodes: [
      {"pokemonId":492,"name":"Shaymin","types":["Grass"],"era":"nacional"},
    ],
  },
  {
    familyId: "bdsp-fam-493",
    title: "Arceus",
    primaryEra: "nacional",
    nodes: [
      {"pokemonId":493,"name":"Arceus","types":["Normal"],"era":"nacional"},
    ],
  },
];
