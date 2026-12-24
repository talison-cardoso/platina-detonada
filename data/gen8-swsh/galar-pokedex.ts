import { PokedexFamily } from '@/data/pokedex-data';

export const GALAR_POKEDEX_FAMILIES: PokedexFamily[] = [
  {
    familyId: "galar-fam-810",
    title: "Grookey",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":810,"name":"Grookey","types":["Grass"],"era":"galar"},
      {"pokemonId":811,"name":"Thwackey","types":["Grass"],"era":"galar","evolvesFrom":810,"evolutionMethod":"Nv. 16"},
      {"pokemonId":812,"name":"Rillaboom","types":["Grass"],"era":"galar","evolvesFrom":811,"evolutionMethod":"Nv. 35"},
    ],
  },
  {
    familyId: "galar-fam-813",
    title: "Scorbunny",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":813,"name":"Scorbunny","types":["Fire"],"era":"galar"},
      {"pokemonId":814,"name":"Raboot","types":["Fire"],"era":"galar","evolvesFrom":813,"evolutionMethod":"Nv. 16"},
      {"pokemonId":815,"name":"Cinderace","types":["Fire"],"era":"galar","evolvesFrom":814,"evolutionMethod":"Nv. 35"},
    ],
  },
  {
    familyId: "galar-fam-816",
    title: "Sobble",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":816,"name":"Sobble","types":["Water"],"era":"galar"},
      {"pokemonId":817,"name":"Drizzile","types":["Water"],"era":"galar","evolvesFrom":816,"evolutionMethod":"Nv. 16"},
      {"pokemonId":818,"name":"Inteleon","types":["Water"],"era":"galar","evolvesFrom":817,"evolutionMethod":"Nv. 35"},
    ],
  },
  {
    familyId: "galar-fam-824",
    title: "Blipbug",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":824,"name":"Blipbug","types":["Bug"],"era":"galar"},
      {"pokemonId":825,"name":"Dottler","types":["Bug","Psychic"],"era":"galar","evolvesFrom":824,"evolutionMethod":"Nv. 10"},
      {"pokemonId":826,"name":"Orbeetle","types":["Bug","Psychic"],"era":"galar","evolvesFrom":825,"evolutionMethod":"Nv. 30"},
    ],
  },
  {
    familyId: "galar-fam-010",
    title: "Caterpie",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":10,"name":"Caterpie","types":["Bug"],"era":"galar"},
      {"pokemonId":11,"name":"Metapod","types":["Bug"],"era":"galar","evolvesFrom":10,"evolutionMethod":"Nv. 7"},
      {"pokemonId":12,"name":"Butterfree","types":["Bug","Flying"],"era":"galar","evolvesFrom":11,"evolutionMethod":"Nv. 10"},
    ],
  },
  {
    familyId: "galar-fam-736",
    title: "Grubbin",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":736,"name":"Grubbin","types":["Bug"],"era":"galar"},
      {"pokemonId":737,"name":"Charjabug","types":["Bug","Electric"],"era":"galar","evolvesFrom":736,"evolutionMethod":"Nv. 20"},
      {"pokemonId":738,"name":"Vikavolt","types":["Bug","Electric"],"era":"galar","evolvesFrom":737,"evolutionMethod":"level up"},
    ],
  },
  {
    familyId: "galar-fam-163",
    title: "Hoothoot",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":163,"name":"Hoothoot","types":["Normal","Flying"],"era":"galar"},
      {"pokemonId":164,"name":"Noctowl","types":["Normal","Flying"],"era":"galar","evolvesFrom":163,"evolutionMethod":"Nv. 20"},
    ],
  },
  {
    familyId: "galar-fam-821",
    title: "Rookidee",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":821,"name":"Rookidee","types":["Flying"],"era":"galar"},
      {"pokemonId":822,"name":"Corvisquire","types":["Flying"],"era":"galar","evolvesFrom":821,"evolutionMethod":"Nv. 18"},
      {"pokemonId":823,"name":"Corviknight","types":["Flying","Steel"],"era":"galar","evolvesFrom":822,"evolutionMethod":"Nv. 38"},
    ],
  },
  {
    familyId: "galar-fam-819",
    title: "Skwovet",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":819,"name":"Skwovet","types":["Normal"],"era":"galar"},
      {"pokemonId":820,"name":"Greedent","types":["Normal"],"era":"galar","evolvesFrom":819,"evolutionMethod":"Nv. 24"},
    ],
  },
  {
    familyId: "galar-fam-519",
    title: "Pidove",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":519,"name":"Pidove","types":["Normal","Flying"],"era":"galar"},
      {"pokemonId":520,"name":"Tranquill","types":["Normal","Flying"],"era":"galar","evolvesFrom":519,"evolutionMethod":"Nv. 21"},
      {"pokemonId":521,"name":"Unfezant","types":["Normal","Flying"],"era":"galar","evolvesFrom":520,"evolutionMethod":"Nv. 32"},
    ],
  },
  {
    familyId: "galar-fam-827",
    title: "Nickit",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":827,"name":"Nickit","types":["Dark"],"era":"galar"},
      {"pokemonId":828,"name":"Thievul","types":["Dark"],"era":"galar","evolvesFrom":827,"evolutionMethod":"Nv. 18"},
    ],
  },
  {
    familyId: "galar-fam-263",
    title: "Zigzagoon (Galar)",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":263,"name":"Zigzagoon (Galar)","types":["Dark","Normal"],"era":"galar"},
      {"pokemonId":264,"name":"Linoone (Galar)","types":["Dark","Normal"],"era":"galar","evolvesFrom":263,"evolutionMethod":"Nv. 20"},
      {"pokemonId":862,"name":"Obstagoon","types":["Dark","Normal"],"era":"galar","evolvesFrom":264,"evolutionMethod":"Linoone (Galar) Nv. 35 à noite"},
    ],
  },
  {
    familyId: "galar-fam-831",
    title: "Wooloo",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":831,"name":"Wooloo","types":["Normal"],"era":"galar"},
      {"pokemonId":832,"name":"Dubwool","types":["Normal"],"era":"galar","evolvesFrom":831,"evolutionMethod":"Nv. 24"},
    ],
  },
  {
    familyId: "galar-fam-270",
    title: "Lotad",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":270,"name":"Lotad","types":["Water","Grass"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Rota 2 / Rolling Fields)"}},
      {"pokemonId":271,"name":"Lombre","types":["Water","Grass"],"era":"galar","evolvesFrom":270,"evolutionMethod":"Nv. 14","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Evolui de Lotad)"}},
      {"pokemonId":272,"name":"Ludicolo","types":["Water","Grass"],"era":"galar","evolvesFrom":271,"evolutionMethod":"Pedra (water stone)","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Water Stone)"}},
    ],
  },
  {
    familyId: "galar-fam-273",
    title: "Seedot",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":273,"name":"Seedot","types":["Grass"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Sword (Rota 2 / Rolling Fields)","shield":"Exclusivo Sword (troca)"}},
      {"pokemonId":274,"name":"Nuzleaf","types":["Grass","Dark"],"era":"galar","evolvesFrom":273,"evolutionMethod":"Nv. 14","exclusiveNote":{"sword":"Exclusivo Sword (Evolui de Seedot)","shield":"Exclusivo Sword (troca)"}},
      {"pokemonId":275,"name":"Shiftry","types":["Grass","Dark"],"era":"galar","evolvesFrom":274,"evolutionMethod":"Pedra (leaf stone)","exclusiveNote":{"sword":"Exclusivo Sword (Water Stone)","shield":"Exclusivo Sword (troca)"}},
    ],
  },
  {
    familyId: "galar-fam-833",
    title: "Chewtle",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":833,"name":"Chewtle","types":["Water"],"era":"galar"},
      {"pokemonId":834,"name":"Drednaw","types":["Water","Rock"],"era":"galar","evolvesFrom":833,"evolutionMethod":"Nv. 22"},
    ],
  },
  {
    familyId: "galar-fam-509",
    title: "Purrloin",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":509,"name":"Purrloin","types":["Dark"],"era":"galar"},
      {"pokemonId":510,"name":"Liepard","types":["Dark"],"era":"galar","evolvesFrom":509,"evolutionMethod":"Nv. 20"},
    ],
  },
  {
    familyId: "galar-fam-835",
    title: "Yamper",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":835,"name":"Yamper","types":["Electric"],"era":"galar"},
      {"pokemonId":836,"name":"Boltund","types":["Electric"],"era":"galar","evolvesFrom":835,"evolutionMethod":"Nv. 25"},
    ],
  },
  {
    familyId: "galar-fam-659",
    title: "Bunnelby",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":659,"name":"Bunnelby","types":["Normal"],"era":"galar"},
      {"pokemonId":660,"name":"Diggersby","types":["Normal","Ground"],"era":"galar","evolvesFrom":659,"evolutionMethod":"Nv. 20"},
    ],
  },
  {
    familyId: "galar-fam-572",
    title: "Minccino",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":572,"name":"Minccino","types":["Normal"],"era":"galar"},
      {"pokemonId":573,"name":"Cinccino","types":["Normal"],"era":"galar","evolvesFrom":572,"evolutionMethod":"Pedra (shiny stone)"},
    ],
  },
  {
    familyId: "galar-fam-761",
    title: "Bounsweet",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":761,"name":"Bounsweet","types":["Grass"],"era":"galar"},
      {"pokemonId":762,"name":"Steenee","types":["Grass"],"era":"galar","evolvesFrom":761,"evolutionMethod":"Nv. 18"},
      {"pokemonId":763,"name":"Tsareena","types":["Grass"],"era":"galar","evolvesFrom":762,"evolutionMethod":"Golpe stomp"},
    ],
  },
  {
    familyId: "galar-fam-043",
    title: "Oddish",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":43,"name":"Oddish","types":["Grass","Poison"],"era":"galar"},
      {"pokemonId":44,"name":"Gloom","types":["Grass","Poison"],"era":"galar","evolvesFrom":43,"evolutionMethod":"Nv. 21"},
      {"pokemonId":45,"name":"Vileplume","types":["Grass","Poison"],"era":"galar","evolvesFrom":44,"evolutionMethod":"Pedra (leaf stone)"},
      {"pokemonId":182,"name":"Bellossom","types":["Grass"],"era":"galar","evolvesFrom":44,"evolutionMethod":"Pedra (sun stone)"},
    ],
  },
  {
    familyId: "galar-fam-406",
    title: "Budew",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":406,"name":"Budew","types":["Grass","Poison"],"era":"galar"},
      {"pokemonId":315,"name":"Roselia","types":["Grass","Poison"],"era":"galar","evolvesFrom":406,"evolutionMethod":"Amizade · Dia"},
      {"pokemonId":407,"name":"Roserade","types":["Grass","Poison"],"era":"galar","evolvesFrom":315,"evolutionMethod":"Pedra (shiny stone)"},
    ],
  },
  {
    familyId: "galar-fam-278",
    title: "Wingull",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":278,"name":"Wingull","types":["Water","Flying"],"era":"galar"},
      {"pokemonId":279,"name":"Pelipper","types":["Water","Flying"],"era":"galar","evolvesFrom":278,"evolutionMethod":"Nv. 25"},
    ],
  },
  {
    familyId: "galar-fam-595",
    title: "Joltik",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":595,"name":"Joltik","types":["Bug","Electric"],"era":"galar"},
      {"pokemonId":596,"name":"Galvantula","types":["Bug","Electric"],"era":"galar","evolvesFrom":595,"evolutionMethod":"Nv. 36"},
    ],
  },
  {
    familyId: "galar-fam-309",
    title: "Electrike",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":309,"name":"Electrike","types":["Electric"],"era":"galar"},
      {"pokemonId":310,"name":"Manectric","types":["Electric"],"era":"galar","evolvesFrom":309,"evolutionMethod":"Nv. 26"},
    ],
  },
  {
    familyId: "galar-fam-037",
    title: "Vulpix",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":37,"name":"Vulpix","types":["Fire"],"era":"galar"},
      {"pokemonId":38,"name":"Ninetales","types":["Fire"],"era":"galar","evolvesFrom":37,"evolutionMethod":"Pedra (fire stone)"},
    ],
  },
  {
    familyId: "galar-fam-058",
    title: "Growlithe",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":58,"name":"Growlithe","types":["Fire"],"era":"galar"},
      {"pokemonId":59,"name":"Arcanine","types":["Fire"],"era":"galar","evolvesFrom":58,"evolutionMethod":"Pedra (fire stone)"},
    ],
  },
  {
    familyId: "galar-fam-582",
    title: "Vanillite",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":582,"name":"Vanillite","types":["Ice"],"era":"galar"},
      {"pokemonId":583,"name":"Vanillish","types":["Ice"],"era":"galar","evolvesFrom":582,"evolutionMethod":"Nv. 35"},
      {"pokemonId":584,"name":"Vanilluxe","types":["Ice"],"era":"galar","evolvesFrom":583,"evolutionMethod":"Nv. 47"},
    ],
  },
  {
    familyId: "galar-fam-220",
    title: "Swinub",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":220,"name":"Swinub","types":["Ice","Ground"],"era":"galar"},
      {"pokemonId":221,"name":"Piloswine","types":["Ice","Ground"],"era":"galar","evolvesFrom":220,"evolutionMethod":"Nv. 33"},
      {"pokemonId":473,"name":"Mamoswine","types":["Ice","Ground"],"era":"galar","evolvesFrom":221,"evolutionMethod":"Golpe ancient power"},
    ],
  },
  {
    familyId: "galar-fam-225",
    title: "Delibird",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":225,"name":"Delibird","types":["Ice","Flying"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-361",
    title: "Snorunt",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":361,"name":"Snorunt","types":["Ice"],"era":"galar"},
      {"pokemonId":362,"name":"Glalie","types":["Ice"],"era":"galar","evolvesFrom":361,"evolutionMethod":"Nv. 42"},
      {"pokemonId":478,"name":"Froslass","types":["Ice","Ghost"],"era":"galar","evolvesFrom":361,"evolutionMethod":"Pedra (dawn stone)"},
    ],
  },
  {
    familyId: "galar-fam-343",
    title: "Baltoy",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":343,"name":"Baltoy","types":["Ground","Psychic"],"era":"galar"},
      {"pokemonId":344,"name":"Claydol","types":["Ground","Psychic"],"era":"galar","evolvesFrom":343,"evolutionMethod":"Nv. 36"},
    ],
  },
  {
    familyId: "galar-fam-749",
    title: "Mudbray",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":749,"name":"Mudbray","types":["Ground"],"era":"galar"},
      {"pokemonId":750,"name":"Mudsdale","types":["Ground"],"era":"galar","evolvesFrom":749,"evolutionMethod":"Nv. 30"},
    ],
  },
  {
    familyId: "galar-fam-557",
    title: "Dwebble",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":557,"name":"Dwebble","types":["Bug","Rock"],"era":"galar"},
      {"pokemonId":558,"name":"Crustle","types":["Bug","Rock"],"era":"galar","evolvesFrom":557,"evolutionMethod":"Nv. 34"},
    ],
  },
  {
    familyId: "galar-fam-622",
    title: "Golett",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":622,"name":"Golett","types":["Ground","Ghost"],"era":"galar"},
      {"pokemonId":623,"name":"Golurk","types":["Ground","Ghost"],"era":"galar","evolvesFrom":622,"evolutionMethod":"Nv. 43"},
    ],
  },
  {
    familyId: "galar-fam-517",
    title: "Munna",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":517,"name":"Munna","types":["Psychic"],"era":"galar"},
      {"pokemonId":518,"name":"Musharna","types":["Psychic"],"era":"galar","evolvesFrom":517,"evolutionMethod":"Pedra (moon stone)"},
    ],
  },
  {
    familyId: "galar-fam-177",
    title: "Natu",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":177,"name":"Natu","types":["Psychic","Flying"],"era":"galar"},
      {"pokemonId":178,"name":"Xatu","types":["Psychic","Flying"],"era":"galar","evolvesFrom":177,"evolutionMethod":"Nv. 25"},
    ],
  },
  {
    familyId: "galar-fam-759",
    title: "Stufful",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":759,"name":"Stufful","types":["Normal","Fighting"],"era":"galar"},
      {"pokemonId":760,"name":"Bewear","types":["Normal","Fighting"],"era":"galar","evolvesFrom":759,"evolutionMethod":"Nv. 27"},
    ],
  },
  {
    familyId: "galar-fam-459",
    title: "Snover",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":459,"name":"Snover","types":["Grass","Ice"],"era":"galar"},
      {"pokemonId":460,"name":"Abomasnow","types":["Grass","Ice"],"era":"galar","evolvesFrom":459,"evolutionMethod":"Nv. 40"},
    ],
  },
  {
    familyId: "galar-fam-098",
    title: "Krabby",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":98,"name":"Krabby","types":["Water"],"era":"galar"},
      {"pokemonId":99,"name":"Kingler","types":["Water"],"era":"galar","evolvesFrom":98,"evolutionMethod":"Nv. 28"},
    ],
  },
  {
    familyId: "galar-fam-194",
    title: "Wooper",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":194,"name":"Wooper","types":["Water","Ground"],"era":"galar"},
      {"pokemonId":195,"name":"Quagsire","types":["Water","Ground"],"era":"galar","evolvesFrom":194,"evolutionMethod":"Nv. 20"},
    ],
  },
  {
    familyId: "galar-fam-341",
    title: "Corphish",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":341,"name":"Corphish","types":["Water"],"era":"galar"},
      {"pokemonId":342,"name":"Crawdaunt","types":["Water","Dark"],"era":"galar","evolvesFrom":341,"evolutionMethod":"Nv. 30"},
    ],
  },
  {
    familyId: "galar-fam-290",
    title: "Nincada",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":290,"name":"Nincada","types":["Bug","Ground"],"era":"galar"},
      {"pokemonId":291,"name":"Ninjask","types":["Bug","Flying"],"era":"galar","evolvesFrom":290,"evolutionMethod":"Nv. 20"},
      {"pokemonId":292,"name":"Shedinja","types":["Bug","Ghost"],"era":"galar","evolvesFrom":290,"evolutionMethod":"shed"},
    ],
  },
  {
    familyId: "galar-fam-236",
    title: "Tyrogue",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":236,"name":"Tyrogue","types":["Fighting"],"era":"galar"},
      {"pokemonId":106,"name":"Hitmonlee","types":["Fighting"],"era":"galar","evolvesFrom":236,"evolutionMethod":"Nv. 20"},
      {"pokemonId":107,"name":"Hitmonchan","types":["Fighting"],"era":"galar","evolvesFrom":236,"evolutionMethod":"Nv. 20"},
      {"pokemonId":237,"name":"Hitmontop","types":["Fighting"],"era":"galar","evolvesFrom":236,"evolutionMethod":"Nv. 20"},
    ],
  },
  {
    familyId: "galar-fam-674",
    title: "Pancham",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":674,"name":"Pancham","types":["Fighting"],"era":"galar"},
      {"pokemonId":675,"name":"Pangoro","types":["Fighting","Dark"],"era":"galar","evolvesFrom":674,"evolutionMethod":"Nv. 32"},
    ],
  },
  {
    familyId: "galar-fam-599",
    title: "Klink",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":599,"name":"Klink","types":["Steel"],"era":"galar"},
      {"pokemonId":600,"name":"Klang","types":["Steel"],"era":"galar","evolvesFrom":599,"evolutionMethod":"Nv. 38"},
      {"pokemonId":601,"name":"Klinklang","types":["Steel"],"era":"galar","evolvesFrom":600,"evolutionMethod":"Nv. 49"},
    ],
  },
  {
    familyId: "galar-fam-415",
    title: "Combee",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":415,"name":"Combee","types":["Bug","Flying"],"era":"galar"},
      {"pokemonId":416,"name":"Vespiquen","types":["Bug","Flying"],"era":"galar","evolvesFrom":415,"evolutionMethod":"Nv. 21"},
    ],
  },
  {
    familyId: "galar-fam-436",
    title: "Bronzor",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":436,"name":"Bronzor","types":["Steel","Psychic"],"era":"galar"},
      {"pokemonId":437,"name":"Bronzong","types":["Steel","Psychic"],"era":"galar","evolvesFrom":436,"evolutionMethod":"Nv. 33"},
    ],
  },
  {
    familyId: "galar-fam-280",
    title: "Ralts",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":280,"name":"Ralts","types":["Psychic","Fairy"],"era":"galar"},
      {"pokemonId":281,"name":"Kirlia","types":["Psychic","Fairy"],"era":"galar","evolvesFrom":280,"evolutionMethod":"Nv. 20"},
      {"pokemonId":282,"name":"Gardevoir","types":["Psychic","Fairy"],"era":"galar","evolvesFrom":281,"evolutionMethod":"Nv. 30"},
      {"pokemonId":475,"name":"Gallade","types":["Psychic","Fighting"],"era":"galar","evolvesFrom":281,"evolutionMethod":"Pedra (dawn stone)"},
    ],
  },
  {
    familyId: "galar-fam-425",
    title: "Drifloon",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":425,"name":"Drifloon","types":["Ghost","Flying"],"era":"galar"},
      {"pokemonId":426,"name":"Drifblim","types":["Ghost","Flying"],"era":"galar","evolvesFrom":425,"evolutionMethod":"Nv. 28"},
    ],
  },
  {
    familyId: "galar-fam-829",
    title: "Gossifleur",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":829,"name":"Gossifleur","types":["Grass"],"era":"galar"},
      {"pokemonId":830,"name":"Eldegoss","types":["Grass"],"era":"galar","evolvesFrom":829,"evolutionMethod":"Nv. 20"},
    ],
  },
  {
    familyId: "galar-fam-420",
    title: "Cherubi",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":420,"name":"Cherubi","types":["Grass"],"era":"galar"},
      {"pokemonId":421,"name":"Cherrim","types":["Grass"],"era":"galar","evolvesFrom":420,"evolutionMethod":"Nv. 25"},
    ],
  },
  {
    familyId: "galar-fam-434",
    title: "Stunky",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":434,"name":"Stunky","types":["Poison","Dark"],"era":"galar"},
      {"pokemonId":435,"name":"Skuntank","types":["Poison","Dark"],"era":"galar","evolvesFrom":434,"evolutionMethod":"Nv. 34"},
    ],
  },
  {
    familyId: "galar-fam-535",
    title: "Tympole",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":535,"name":"Tympole","types":["Water"],"era":"galar"},
      {"pokemonId":536,"name":"Palpitoad","types":["Water","Ground"],"era":"galar","evolvesFrom":535,"evolutionMethod":"Nv. 25"},
      {"pokemonId":537,"name":"Seismitoad","types":["Water","Ground"],"era":"galar","evolvesFrom":536,"evolutionMethod":"Nv. 36"},
    ],
  },
  {
    familyId: "galar-fam-355",
    title: "Duskull",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":355,"name":"Duskull","types":["Ghost"],"era":"galar"},
      {"pokemonId":356,"name":"Dusclops","types":["Ghost"],"era":"galar","evolvesFrom":355,"evolutionMethod":"Nv. 37"},
      {"pokemonId":477,"name":"Dusknoir","types":["Ghost"],"era":"galar","evolvesFrom":356,"evolutionMethod":"Segurando reaper cloth · Troca"},
    ],
  },
  {
    familyId: "galar-fam-066",
    title: "Machop",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":66,"name":"Machop","types":["Fighting"],"era":"galar"},
      {"pokemonId":67,"name":"Machoke","types":["Fighting"],"era":"galar","evolvesFrom":66,"evolutionMethod":"Nv. 28"},
      {"pokemonId":68,"name":"Machamp","types":["Fighting"],"era":"galar","evolvesFrom":67,"evolutionMethod":"Troca"},
    ],
  },
  {
    familyId: "galar-fam-092",
    title: "Gastly",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":92,"name":"Gastly","types":["Ghost","Poison"],"era":"galar"},
      {"pokemonId":93,"name":"Haunter","types":["Ghost","Poison"],"era":"galar","evolvesFrom":92,"evolutionMethod":"Nv. 25"},
      {"pokemonId":94,"name":"Gengar","types":["Ghost","Poison"],"era":"galar","evolvesFrom":93,"evolutionMethod":"Troca"},
    ],
  },
  {
    familyId: "galar-fam-129",
    title: "Magikarp",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":129,"name":"Magikarp","types":["Water"],"era":"galar"},
      {"pokemonId":130,"name":"Gyarados","types":["Water","Flying"],"era":"galar","evolvesFrom":129,"evolutionMethod":"Nv. 20"},
    ],
  },
  {
    familyId: "galar-fam-118",
    title: "Goldeen",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":118,"name":"Goldeen","types":["Water"],"era":"galar"},
      {"pokemonId":119,"name":"Seaking","types":["Water"],"era":"galar","evolvesFrom":118,"evolutionMethod":"Nv. 33"},
    ],
  },
  {
    familyId: "galar-fam-223",
    title: "Remoraid",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":223,"name":"Remoraid","types":["Water"],"era":"galar"},
      {"pokemonId":224,"name":"Octillery","types":["Water"],"era":"galar","evolvesFrom":223,"evolutionMethod":"Nv. 25"},
    ],
  },
  {
    familyId: "galar-fam-090",
    title: "Shellder",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":90,"name":"Shellder","types":["Water"],"era":"galar"},
      {"pokemonId":91,"name":"Cloyster","types":["Water","Ice"],"era":"galar","evolvesFrom":90,"evolutionMethod":"Pedra (water stone)"},
    ],
  },
  {
    familyId: "galar-fam-349",
    title: "Feebas",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":349,"name":"Feebas","types":["Water"],"era":"galar"},
      {"pokemonId":350,"name":"Milotic","types":["Water"],"era":"galar","evolvesFrom":349,"evolutionMethod":"level up"},
    ],
  },
  {
    familyId: "galar-fam-550",
    title: "Basculin",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":550,"name":"Basculin","types":["Water"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-746",
    title: "Wishiwashi",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":746,"name":"Wishiwashi","types":["Water"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-771",
    title: "Pyukumuku",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":771,"name":"Pyukumuku","types":["Water"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-568",
    title: "Trubbish",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":568,"name":"Trubbish","types":["Poison"],"era":"galar"},
      {"pokemonId":569,"name":"Garbodor","types":["Poison"],"era":"galar","evolvesFrom":568,"evolutionMethod":"Nv. 36"},
    ],
  },
  {
    familyId: "galar-fam-850",
    title: "Sizzlipede",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":850,"name":"Sizzlipede","types":["Fire","Bug"],"era":"galar"},
      {"pokemonId":851,"name":"Centiskorch","types":["Fire","Bug"],"era":"galar","evolvesFrom":850,"evolutionMethod":"Nv. 28"},
    ],
  },
  {
    familyId: "galar-fam-837",
    title: "Rolycoly",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":837,"name":"Rolycoly","types":["Rock"],"era":"galar"},
      {"pokemonId":838,"name":"Carkol","types":["Rock","Fire"],"era":"galar","evolvesFrom":837,"evolutionMethod":"Nv. 18"},
      {"pokemonId":839,"name":"Coalossal","types":["Rock","Fire"],"era":"galar","evolvesFrom":838,"evolutionMethod":"Nv. 34"},
    ],
  },
  {
    familyId: "galar-fam-050",
    title: "Diglett",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":50,"name":"Diglett","types":["Ground"],"era":"galar"},
      {"pokemonId":51,"name":"Dugtrio","types":["Ground"],"era":"galar","evolvesFrom":50,"evolutionMethod":"Nv. 26"},
    ],
  },
  {
    familyId: "galar-fam-529",
    title: "Drilbur",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":529,"name":"Drilbur","types":["Ground"],"era":"galar"},
      {"pokemonId":530,"name":"Excadrill","types":["Ground","Steel"],"era":"galar","evolvesFrom":529,"evolutionMethod":"Nv. 31"},
    ],
  },
  {
    familyId: "galar-fam-524",
    title: "Roggenrola",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":524,"name":"Roggenrola","types":["Rock"],"era":"galar"},
      {"pokemonId":525,"name":"Boldore","types":["Rock"],"era":"galar","evolvesFrom":524,"evolutionMethod":"Nv. 25"},
      {"pokemonId":526,"name":"Gigalith","types":["Rock"],"era":"galar","evolvesFrom":525,"evolutionMethod":"Troca"},
    ],
  },
  {
    familyId: "galar-fam-532",
    title: "Timburr",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":532,"name":"Timburr","types":["Fighting"],"era":"galar"},
      {"pokemonId":533,"name":"Gurdurr","types":["Fighting"],"era":"galar","evolvesFrom":532,"evolutionMethod":"Nv. 25"},
      {"pokemonId":534,"name":"Conkeldurr","types":["Fighting"],"era":"galar","evolvesFrom":533,"evolutionMethod":"Troca"},
    ],
  },
  {
    familyId: "galar-fam-527",
    title: "Woobat",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":527,"name":"Woobat","types":["Psychic","Flying"],"era":"galar"},
      {"pokemonId":528,"name":"Swoobat","types":["Psychic","Flying"],"era":"galar","evolvesFrom":527,"evolutionMethod":"Amizade"},
    ],
  },
  {
    familyId: "galar-fam-714",
    title: "Noibat",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":714,"name":"Noibat","types":["Flying","Dragon"],"era":"galar"},
      {"pokemonId":715,"name":"Noivern","types":["Flying","Dragon"],"era":"galar","evolvesFrom":714,"evolutionMethod":"Nv. 48"},
    ],
  },
  {
    familyId: "galar-fam-095",
    title: "Onix",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":95,"name":"Onix","types":["Rock","Ground"],"era":"galar"},
      {"pokemonId":208,"name":"Steelix","types":["Steel","Ground"],"era":"galar","evolvesFrom":95,"evolutionMethod":"Segurando metal coat · Troca"},
    ],
  },
  {
    familyId: "galar-fam-846",
    title: "Arrokuda",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":846,"name":"Arrokuda","types":["Water"],"era":"galar"},
      {"pokemonId":847,"name":"Barraskewda","types":["Water"],"era":"galar","evolvesFrom":846,"evolutionMethod":"Nv. 26"},
    ],
  },
  {
    familyId: "galar-fam-052",
    title: "Meowth (Galar)",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":52,"name":"Meowth (Galar)","types":["Steel"],"era":"galar"},
      {"pokemonId":863,"name":"Perrserker","types":["Steel"],"era":"galar","evolvesFrom":52,"evolutionMethod":"Meowth (Galar) Nv. 28"},
      {"pokemonId":53,"name":"Persian","types":["Normal"],"era":"galar","evolvesFrom":52,"evolutionMethod":"Nv. 28"},
    ],
  },
  {
    familyId: "galar-fam-868",
    title: "Milcery",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":868,"name":"Milcery","types":["Fairy"],"era":"galar"},
      {"pokemonId":869,"name":"Alcremie","types":["Fairy"],"era":"galar","evolvesFrom":868,"evolutionMethod":"Girar segurando Sweet"},
    ],
  },
  {
    familyId: "galar-fam-742",
    title: "Cutiefly",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":742,"name":"Cutiefly","types":["Bug","Fairy"],"era":"galar"},
      {"pokemonId":743,"name":"Ribombee","types":["Bug","Fairy"],"era":"galar","evolvesFrom":742,"evolutionMethod":"Nv. 25"},
    ],
  },
  {
    familyId: "galar-fam-597",
    title: "Ferroseed",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":597,"name":"Ferroseed","types":["Grass","Steel"],"era":"galar"},
      {"pokemonId":598,"name":"Ferrothorn","types":["Grass","Steel"],"era":"galar","evolvesFrom":597,"evolutionMethod":"Nv. 40"},
    ],
  },
  {
    familyId: "galar-fam-710",
    title: "Pumpkaboo",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":710,"name":"Pumpkaboo","types":["Ghost","Grass"],"era":"galar"},
      {"pokemonId":711,"name":"Gourgeist","types":["Ghost","Grass"],"era":"galar","evolvesFrom":710,"evolutionMethod":"Troca"},
    ],
  },
  {
    familyId: "galar-fam-172",
    title: "Pichu",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":172,"name":"Pichu","types":["Electric"],"era":"galar"},
      {"pokemonId":25,"name":"Pikachu","types":["Electric"],"era":"galar","evolvesFrom":172,"evolutionMethod":"Amizade"},
      {"pokemonId":26,"name":"Raichu","types":["Electric"],"era":"galar","evolvesFrom":25,"evolutionMethod":"Pedra (thunder stone)"},
    ],
  },
  {
    familyId: "galar-fam-133",
    title: "Eevee",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":133,"name":"Eevee","types":["Normal"],"era":"galar"},
      {"pokemonId":134,"name":"Vaporeon","types":["Water"],"era":"galar","evolvesFrom":133,"evolutionMethod":"Pedra (water stone)"},
      {"pokemonId":135,"name":"Jolteon","types":["Electric"],"era":"galar","evolvesFrom":133,"evolutionMethod":"Pedra (thunder stone)"},
      {"pokemonId":136,"name":"Flareon","types":["Fire"],"era":"galar","evolvesFrom":133,"evolutionMethod":"Pedra (fire stone)"},
      {"pokemonId":196,"name":"Espeon","types":["Psychic"],"era":"galar","evolvesFrom":133,"evolutionMethod":"Amizade · Dia"},
      {"pokemonId":197,"name":"Umbreon","types":["Dark"],"era":"galar","evolvesFrom":133,"evolutionMethod":"Amizade · Noite"},
      {"pokemonId":470,"name":"Leafeon","types":["Grass"],"era":"galar","evolvesFrom":133,"evolutionMethod":"level up"},
      {"pokemonId":471,"name":"Glaceon","types":["Ice"],"era":"galar","evolvesFrom":133,"evolutionMethod":"level up"},
      {"pokemonId":700,"name":"Sylveon","types":["Fairy"],"era":"galar","evolvesFrom":133,"evolutionMethod":"Golpe fairy · Afeto"},
    ],
  },
  {
    familyId: "galar-fam-840",
    title: "Applin",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":840,"name":"Applin","types":["Grass","Dragon"],"era":"galar"},
      {"pokemonId":841,"name":"Flapple","types":["Grass","Dragon"],"era":"galar","evolvesFrom":840,"evolutionMethod":"Tart Apple (Sword)","exclusiveNote":{"sword":"Exclusivo Sword (Evolui Applin com Tart Apple)","shield":"Exclusivo Sword (troca)"}},
      {"pokemonId":842,"name":"Appletun","types":["Grass","Dragon"],"era":"galar","evolvesFrom":840,"evolutionMethod":"Sweet Apple (Shield)","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Evolui Applin com Sweet Apple)"}},
    ],
  },
  {
    familyId: "galar-fam-677",
    title: "Espurr",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":677,"name":"Espurr","types":["Psychic"],"era":"galar"},
      {"pokemonId":678,"name":"Meowstic","types":["Psychic"],"era":"galar","evolvesFrom":677,"evolutionMethod":"Nv. 25"},
    ],
  },
  {
    familyId: "galar-fam-684",
    title: "Swirlix",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":684,"name":"Swirlix","types":["Fairy"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Sword (Rota 5)","shield":"Exclusivo Sword (troca)"}},
      {"pokemonId":685,"name":"Slurpuff","types":["Fairy"],"era":"galar","evolvesFrom":684,"evolutionMethod":"Segurando whipped dream · Troca","exclusiveNote":{"sword":"Exclusivo Sword (Troca segurando Whipped Dream)","shield":"Exclusivo Sword (troca)"}},
    ],
  },
  {
    familyId: "galar-fam-682",
    title: "Spritzee",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":682,"name":"Spritzee","types":["Fairy"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Rota 5)"}},
      {"pokemonId":683,"name":"Aromatisse","types":["Fairy"],"era":"galar","evolvesFrom":682,"evolutionMethod":"Segurando sachet · Troca","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Troca segurando Sachet)"}},
    ],
  },
  {
    familyId: "galar-fam-751",
    title: "Dewpider",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":751,"name":"Dewpider","types":["Water","Bug"],"era":"galar"},
      {"pokemonId":752,"name":"Araquanid","types":["Water","Bug"],"era":"galar","evolvesFrom":751,"evolutionMethod":"Nv. 22"},
    ],
  },
  {
    familyId: "galar-fam-360",
    title: "Wynaut",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":360,"name":"Wynaut","types":["Psychic"],"era":"galar"},
      {"pokemonId":202,"name":"Wobbuffet","types":["Psychic"],"era":"galar","evolvesFrom":360,"evolutionMethod":"Nv. 15"},
    ],
  },
  {
    familyId: "galar-fam-083",
    title: "Farfetch'd (Galar)",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":83,"name":"Farfetch'd (Galar)","types":["Fighting"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Sword (Rota 5 / Giant's Mirror)","shield":"Exclusivo Sword (troca)"}},
      {"pokemonId":865,"name":"Sirfetch’d","types":["Fighting"],"era":"galar","evolvesFrom":83,"evolutionMethod":"3 acertos críticos em 1 luta","exclusiveNote":{"sword":"Exclusivo Sword (3 acertos críticos em 1 batalha)","shield":"Exclusivo Sword (troca)"}},
    ],
  },
  {
    familyId: "galar-fam-170",
    title: "Chinchou",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":170,"name":"Chinchou","types":["Water","Electric"],"era":"galar"},
      {"pokemonId":171,"name":"Lanturn","types":["Water","Electric"],"era":"galar","evolvesFrom":170,"evolutionMethod":"Nv. 27"},
    ],
  },
  {
    familyId: "galar-fam-453",
    title: "Croagunk",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":453,"name":"Croagunk","types":["Poison","Fighting"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Galar Mine No. 2)"}},
      {"pokemonId":454,"name":"Toxicroak","types":["Poison","Fighting"],"era":"galar","evolvesFrom":453,"evolutionMethod":"Nv. 37","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Evolui de Croagunk)"}},
    ],
  },
  {
    familyId: "galar-fam-559",
    title: "Scraggy",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":559,"name":"Scraggy","types":["Dark","Fighting"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Sword (Galar Mine No. 2)","shield":"Exclusivo Sword (troca)"}},
      {"pokemonId":560,"name":"Scrafty","types":["Dark","Fighting"],"era":"galar","evolvesFrom":559,"evolutionMethod":"Nv. 39","exclusiveNote":{"sword":"Exclusivo Sword (Evolui de Scraggy)","shield":"Exclusivo Sword (troca)"}},
    ],
  },
  {
    familyId: "galar-fam-618",
    title: "Stunfisk (Galar)",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":618,"name":"Stunfisk (Galar)","types":["Ground","Steel"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-213",
    title: "Shuckle",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":213,"name":"Shuckle","types":["Bug","Rock"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-339",
    title: "Barboach",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":339,"name":"Barboach","types":["Water","Ground"],"era":"galar"},
      {"pokemonId":340,"name":"Whiscash","types":["Water","Ground"],"era":"galar","evolvesFrom":339,"evolutionMethod":"Nv. 30"},
    ],
  },
  {
    familyId: "galar-fam-422",
    title: "Shellos",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":422,"name":"Shellos","types":["Water"],"era":"galar"},
      {"pokemonId":423,"name":"Gastrodon","types":["Water","Ground"],"era":"galar","evolvesFrom":422,"evolutionMethod":"Nv. 30"},
    ],
  },
  {
    familyId: "galar-fam-767",
    title: "Wimpod",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":767,"name":"Wimpod","types":["Bug","Water"],"era":"galar"},
      {"pokemonId":768,"name":"Golisopod","types":["Bug","Water"],"era":"galar","evolvesFrom":767,"evolutionMethod":"Nv. 30"},
    ],
  },
  {
    familyId: "galar-fam-688",
    title: "Binacle",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":688,"name":"Binacle","types":["Rock","Water"],"era":"galar"},
      {"pokemonId":689,"name":"Barbaracle","types":["Rock","Water"],"era":"galar","evolvesFrom":688,"evolutionMethod":"Nv. 39"},
    ],
  },
  {
    familyId: "galar-fam-222",
    title: "Corsola (Galar)",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":222,"name":"Corsola (Galar)","types":["Ghost"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Giant's Mirror (Nublado))"}},
      {"pokemonId":864,"name":"Cursola","types":["Ghost"],"era":"galar","evolvesFrom":222,"evolutionMethod":"Corsola (Galar) Nv. 38","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Evolui de Corsola de Galar (Nv. 38))"}},
    ],
  },
  {
    familyId: "galar-fam-859",
    title: "Impidimp",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":859,"name":"Impidimp","types":["Dark","Fairy"],"era":"galar"},
      {"pokemonId":860,"name":"Morgrem","types":["Dark","Fairy"],"era":"galar","evolvesFrom":859,"evolutionMethod":"Nv. 32"},
      {"pokemonId":861,"name":"Grimmsnarl","types":["Dark","Fairy"],"era":"galar","evolvesFrom":860,"evolutionMethod":"Nv. 42"},
    ],
  },
  {
    familyId: "galar-fam-856",
    title: "Hatenna",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":856,"name":"Hatenna","types":["Psychic"],"era":"galar"},
      {"pokemonId":857,"name":"Hattrem","types":["Psychic"],"era":"galar","evolvesFrom":856,"evolutionMethod":"Nv. 32"},
      {"pokemonId":858,"name":"Hatterene","types":["Psychic","Fairy"],"era":"galar","evolvesFrom":857,"evolutionMethod":"Nv. 42"},
    ],
  },
  {
    familyId: "galar-fam-757",
    title: "Salandit",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":757,"name":"Salandit","types":["Poison","Fire"],"era":"galar"},
      {"pokemonId":758,"name":"Salazzle","types":["Poison","Fire"],"era":"galar","evolvesFrom":757,"evolutionMethod":"Nv. 33"},
    ],
  },
  {
    familyId: "galar-fam-624",
    title: "Pawniard",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":624,"name":"Pawniard","types":["Dark","Steel"],"era":"galar"},
      {"pokemonId":625,"name":"Bisharp","types":["Dark","Steel"],"era":"galar","evolvesFrom":624,"evolutionMethod":"Nv. 52"},
    ],
  },
  {
    familyId: "galar-fam-538",
    title: "Throh",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":538,"name":"Throh","types":["Fighting"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-539",
    title: "Sawk",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":539,"name":"Sawk","types":["Fighting"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-109",
    title: "Koffing",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":109,"name":"Koffing","types":["Poison"],"era":"galar"},
      {"pokemonId":110,"name":"Weezing (Galar)","types":["Poison","Fairy"],"era":"galar","evolvesFrom":109,"evolutionMethod":"Nv. 35"},
    ],
  },
  {
    familyId: "galar-fam-438",
    title: "Bonsly",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":438,"name":"Bonsly","types":["Rock"],"era":"galar"},
      {"pokemonId":185,"name":"Sudowoodo","types":["Rock"],"era":"galar","evolvesFrom":438,"evolutionMethod":"Golpe mimic"},
    ],
  },
  {
    familyId: "galar-fam-173",
    title: "Cleffa",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":173,"name":"Cleffa","types":["Fairy"],"era":"galar"},
      {"pokemonId":35,"name":"Clefairy","types":["Fairy"],"era":"galar","evolvesFrom":173,"evolutionMethod":"Amizade"},
      {"pokemonId":36,"name":"Clefable","types":["Fairy"],"era":"galar","evolvesFrom":35,"evolutionMethod":"Pedra (moon stone)"},
    ],
  },
  {
    familyId: "galar-fam-175",
    title: "Togepi",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":175,"name":"Togepi","types":["Fairy"],"era":"galar"},
      {"pokemonId":176,"name":"Togetic","types":["Fairy","Flying"],"era":"galar","evolvesFrom":175,"evolutionMethod":"Amizade"},
      {"pokemonId":468,"name":"Togekiss","types":["Fairy","Flying"],"era":"galar","evolvesFrom":176,"evolutionMethod":"Pedra (shiny stone)"},
    ],
  },
  {
    familyId: "galar-fam-446",
    title: "Munchlax",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":446,"name":"Munchlax","types":["Normal"],"era":"galar"},
      {"pokemonId":143,"name":"Snorlax","types":["Normal"],"era":"galar","evolvesFrom":446,"evolutionMethod":"Amizade"},
    ],
  },
  {
    familyId: "galar-fam-546",
    title: "Cottonee",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":546,"name":"Cottonee","types":["Grass","Fairy"],"era":"galar"},
      {"pokemonId":547,"name":"Whimsicott","types":["Grass","Fairy"],"era":"galar","evolvesFrom":546,"evolutionMethod":"Pedra (sun stone)"},
    ],
  },
  {
    familyId: "galar-fam-111",
    title: "Rhyhorn",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":111,"name":"Rhyhorn","types":["Ground","Rock"],"era":"galar"},
      {"pokemonId":112,"name":"Rhydon","types":["Ground","Rock"],"era":"galar","evolvesFrom":111,"evolutionMethod":"Nv. 42"},
      {"pokemonId":464,"name":"Rhyperior","types":["Ground","Rock"],"era":"galar","evolvesFrom":112,"evolutionMethod":"Segurando protector · Troca"},
    ],
  },
  {
    familyId: "galar-fam-574",
    title: "Gothita",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":574,"name":"Gothita","types":["Psychic"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Sword (Lake of Outrage (Neblina))","shield":"Exclusivo Sword (troca)"}},
      {"pokemonId":575,"name":"Gothorita","types":["Psychic"],"era":"galar","evolvesFrom":574,"evolutionMethod":"Nv. 32","exclusiveNote":{"sword":"Exclusivo Sword (Evolui de Gothita)","shield":"Exclusivo Sword (troca)"}},
      {"pokemonId":576,"name":"Gothitelle","types":["Psychic"],"era":"galar","evolvesFrom":575,"evolutionMethod":"Nv. 41","exclusiveNote":{"sword":"Exclusivo Sword (Evolui de Gothorita)","shield":"Exclusivo Sword (troca)"}},
    ],
  },
  {
    familyId: "galar-fam-577",
    title: "Solosis",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":577,"name":"Solosis","types":["Psychic"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Giant's Cap (Neblina))"}},
      {"pokemonId":578,"name":"Duosion","types":["Psychic"],"era":"galar","evolvesFrom":577,"evolutionMethod":"Nv. 32","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Evolui de Solosis)"}},
      {"pokemonId":579,"name":"Reuniclus","types":["Psychic"],"era":"galar","evolvesFrom":578,"evolutionMethod":"Nv. 41","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Evolui de Duosion)"}},
    ],
  },
  {
    familyId: "galar-fam-588",
    title: "Karrablast",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":588,"name":"Karrablast","types":["Bug"],"era":"galar"},
      {"pokemonId":589,"name":"Escavalier","types":["Bug","Steel"],"era":"galar","evolvesFrom":588,"evolutionMethod":"Troca"},
    ],
  },
  {
    familyId: "galar-fam-616",
    title: "Shelmet",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":616,"name":"Shelmet","types":["Bug"],"era":"galar"},
      {"pokemonId":617,"name":"Accelgor","types":["Bug"],"era":"galar","evolvesFrom":616,"evolutionMethod":"Troca"},
    ],
  },
  {
    familyId: "galar-fam-605",
    title: "Elgyem",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":605,"name":"Elgyem","types":["Psychic"],"era":"galar"},
      {"pokemonId":606,"name":"Beheeyem","types":["Psychic"],"era":"galar","evolvesFrom":605,"evolutionMethod":"Nv. 42"},
    ],
  },
  {
    familyId: "galar-fam-613",
    title: "Cubchoo",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":613,"name":"Cubchoo","types":["Ice"],"era":"galar"},
      {"pokemonId":614,"name":"Beartic","types":["Ice"],"era":"galar","evolvesFrom":613,"evolutionMethod":"Nv. 37"},
    ],
  },
  {
    familyId: "galar-fam-627",
    title: "Rufflet",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":627,"name":"Rufflet","types":["Normal","Flying"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Sword (Bridge Field / Stony Wilderness)","shield":"Exclusivo Sword (troca)"}},
      {"pokemonId":628,"name":"Braviary","types":["Normal","Flying"],"era":"galar","evolvesFrom":627,"evolutionMethod":"Nv. 54","exclusiveNote":{"sword":"Exclusivo Sword (Evolui de Rufflet)","shield":"Exclusivo Sword (troca)"}},
    ],
  },
  {
    familyId: "galar-fam-629",
    title: "Vullaby",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":629,"name":"Vullaby","types":["Dark","Flying"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Bridge Field / Stony Wilderness)"}},
      {"pokemonId":630,"name":"Mandibuzz","types":["Dark","Flying"],"era":"galar","evolvesFrom":629,"evolutionMethod":"Nv. 54","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Evolui de Vullaby)"}},
    ],
  },
  {
    familyId: "galar-fam-451",
    title: "Skorupi",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":451,"name":"Skorupi","types":["Poison","Bug"],"era":"galar"},
      {"pokemonId":452,"name":"Drapion","types":["Poison","Dark"],"era":"galar","evolvesFrom":451,"evolutionMethod":"Nv. 40"},
    ],
  },
  {
    familyId: "galar-fam-607",
    title: "Litwick",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":607,"name":"Litwick","types":["Ghost","Fire"],"era":"galar"},
      {"pokemonId":608,"name":"Lampent","types":["Ghost","Fire"],"era":"galar","evolvesFrom":607,"evolutionMethod":"Nv. 41"},
      {"pokemonId":609,"name":"Chandelure","types":["Ghost","Fire"],"era":"galar","evolvesFrom":608,"evolutionMethod":"Pedra (dusk stone)"},
    ],
  },
  {
    familyId: "galar-fam-686",
    title: "Inkay",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":686,"name":"Inkay","types":["Dark","Psychic"],"era":"galar"},
      {"pokemonId":687,"name":"Malamar","types":["Dark","Psychic"],"era":"galar","evolvesFrom":686,"evolutionMethod":"Nv. 30"},
    ],
  },
  {
    familyId: "galar-fam-215",
    title: "Sneasel",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":215,"name":"Sneasel","types":["Dark","Ice"],"era":"galar"},
      {"pokemonId":461,"name":"Weavile","types":["Dark","Ice"],"era":"galar","evolvesFrom":215,"evolutionMethod":"Segurando razor claw · Noite"},
    ],
  },
  {
    familyId: "galar-fam-302",
    title: "Sableye",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":302,"name":"Sableye","types":["Dark","Ghost"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Dusty Bowl (Neblina))"}},
    ],
  },
  {
    familyId: "galar-fam-303",
    title: "Mawile",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":303,"name":"Mawile","types":["Steel","Fairy"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Sword (Bridge Field (Tempestade de Areia))","shield":"Exclusivo Sword (troca)"}},
    ],
  },
  {
    familyId: "galar-fam-556",
    title: "Maractus",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":556,"name":"Maractus","types":["Grass"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-561",
    title: "Sigilyph",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":561,"name":"Sigilyph","types":["Psychic","Flying"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-447",
    title: "Riolu",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":447,"name":"Riolu","types":["Fighting"],"era":"galar"},
      {"pokemonId":448,"name":"Lucario","types":["Fighting","Steel"],"era":"galar","evolvesFrom":447,"evolutionMethod":"Amizade · Dia"},
    ],
  },
  {
    familyId: "galar-fam-324",
    title: "Torkoal",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":324,"name":"Torkoal","types":["Fire"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-778",
    title: "Mimikyu",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":778,"name":"Mimikyu","types":["Ghost","Fairy"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-878",
    title: "Cufant",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":878,"name":"Cufant","types":["Steel"],"era":"galar"},
      {"pokemonId":879,"name":"Copperajah","types":["Steel"],"era":"galar","evolvesFrom":878,"evolutionMethod":"Nv. 34"},
    ],
  },
  {
    familyId: "galar-fam-211",
    title: "Qwilfish",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":211,"name":"Qwilfish","types":["Water","Poison"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-592",
    title: "Frillish",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":592,"name":"Frillish","types":["Water","Ghost"],"era":"galar"},
      {"pokemonId":593,"name":"Jellicent","types":["Water","Ghost"],"era":"galar","evolvesFrom":592,"evolutionMethod":"Nv. 40"},
    ],
  },
  {
    familyId: "galar-fam-747",
    title: "Mareanie",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":747,"name":"Mareanie","types":["Poison","Water"],"era":"galar"},
      {"pokemonId":748,"name":"Toxapex","types":["Poison","Water"],"era":"galar","evolvesFrom":747,"evolutionMethod":"Nv. 38"},
    ],
  },
  {
    familyId: "galar-fam-845",
    title: "Cramorant",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":845,"name":"Cramorant","types":["Flying","Water"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-848",
    title: "Toxel",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":848,"name":"Toxel","types":["Electric","Poison"],"era":"galar"},
      {"pokemonId":849,"name":"Toxtricity","types":["Electric","Poison"],"era":"galar","evolvesFrom":848,"evolutionMethod":"Nv. 30"},
    ],
  },
  {
    familyId: "galar-fam-843",
    title: "Silicobra",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":843,"name":"Silicobra","types":["Ground"],"era":"galar"},
      {"pokemonId":844,"name":"Sandaconda","types":["Ground"],"era":"galar","evolvesFrom":843,"evolutionMethod":"Nv. 36"},
    ],
  },
  {
    familyId: "galar-fam-449",
    title: "Hippopotas",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":449,"name":"Hippopotas","types":["Ground"],"era":"galar"},
      {"pokemonId":450,"name":"Hippowdon","types":["Ground"],"era":"galar","evolvesFrom":449,"evolutionMethod":"Nv. 34"},
    ],
  },
  {
    familyId: "galar-fam-632",
    title: "Durant",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":632,"name":"Durant","types":["Bug","Steel"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-631",
    title: "Heatmor",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":631,"name":"Heatmor","types":["Fire"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-694",
    title: "Helioptile",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":694,"name":"Helioptile","types":["Electric","Normal"],"era":"galar"},
      {"pokemonId":695,"name":"Heliolisk","types":["Electric","Normal"],"era":"galar","evolvesFrom":694,"evolutionMethod":"Pedra (sun stone)"},
    ],
  },
  {
    familyId: "galar-fam-701",
    title: "Hawlucha",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":701,"name":"Hawlucha","types":["Fighting","Flying"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-328",
    title: "Trapinch",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":328,"name":"Trapinch","types":["Ground"],"era":"galar"},
      {"pokemonId":329,"name":"Vibrava","types":["Ground","Dragon"],"era":"galar","evolvesFrom":328,"evolutionMethod":"Nv. 35"},
      {"pokemonId":330,"name":"Flygon","types":["Ground","Dragon"],"era":"galar","evolvesFrom":329,"evolutionMethod":"Nv. 45"},
    ],
  },
  {
    familyId: "galar-fam-610",
    title: "Axew",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":610,"name":"Axew","types":["Dragon"],"era":"galar"},
      {"pokemonId":611,"name":"Fraxure","types":["Dragon"],"era":"galar","evolvesFrom":610,"evolutionMethod":"Nv. 38"},
      {"pokemonId":612,"name":"Haxorus","types":["Dragon"],"era":"galar","evolvesFrom":611,"evolutionMethod":"Nv. 48"},
    ],
  },
  {
    familyId: "galar-fam-562",
    title: "Yamask (Galar)",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":562,"name":"Yamask (Galar)","types":["Ground","Ghost"],"era":"galar"},
      {"pokemonId":867,"name":"Runerigus","types":["Ground","Ghost"],"era":"galar","evolvesFrom":562,"evolutionMethod":"49+ dano sofrido sob arco Dusty Bowl"},
      {"pokemonId":563,"name":"Cofagrigus","types":["Ghost"],"era":"galar","evolvesFrom":562,"evolutionMethod":"Nv. 34"},
    ],
  },
  {
    familyId: "galar-fam-679",
    title: "Honedge",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":679,"name":"Honedge","types":["Steel","Ghost"],"era":"galar"},
      {"pokemonId":680,"name":"Doublade","types":["Steel","Ghost"],"era":"galar","evolvesFrom":679,"evolutionMethod":"Nv. 35"},
      {"pokemonId":681,"name":"Aegislash","types":["Steel","Ghost"],"era":"galar","evolvesFrom":680,"evolutionMethod":"Pedra (dusk stone)"},
    ],
  },
  {
    familyId: "galar-fam-077",
    title: "Ponyta (Galar)",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":77,"name":"Ponyta (Galar)","types":["Psychic"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Glimwood Tangle)"}},
      {"pokemonId":78,"name":"Rapidash (Galar)","types":["Psychic","Fairy"],"era":"galar","evolvesFrom":77,"evolutionMethod":"Nv. 40","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Evolui de Ponyta de Galar (Nv. 40))"}},
    ],
  },
  {
    familyId: "galar-fam-854",
    title: "Sinistea",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":854,"name":"Sinistea","types":["Ghost"],"era":"galar"},
      {"pokemonId":855,"name":"Polteageist","types":["Ghost"],"era":"galar","evolvesFrom":854,"evolutionMethod":"Pedra (cracked pot)"},
    ],
  },
  {
    familyId: "galar-fam-876",
    title: "Indeedee",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":876,"name":"Indeedee","types":["Psychic","Normal"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-708",
    title: "Phantump",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":708,"name":"Phantump","types":["Ghost","Grass"],"era":"galar"},
      {"pokemonId":709,"name":"Trevenant","types":["Ghost","Grass"],"era":"galar","evolvesFrom":708,"evolutionMethod":"Troca"},
    ],
  },
  {
    familyId: "galar-fam-755",
    title: "Morelull",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":755,"name":"Morelull","types":["Grass","Fairy"],"era":"galar"},
      {"pokemonId":756,"name":"Shiinotic","types":["Grass","Fairy"],"era":"galar","evolvesFrom":755,"evolutionMethod":"Nv. 24"},
    ],
  },
  {
    familyId: "galar-fam-765",
    title: "Oranguru",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":765,"name":"Oranguru","types":["Normal","Psychic"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Glimwood Tangle)"}},
    ],
  },
  {
    familyId: "galar-fam-766",
    title: "Passimian",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":766,"name":"Passimian","types":["Fighting"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Sword (Glimwood Tangle)","shield":"Exclusivo Sword (troca)"}},
    ],
  },
  {
    familyId: "galar-fam-877",
    title: "Morpeko",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":877,"name":"Morpeko","types":["Electric","Dark"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-870",
    title: "Falinks",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":870,"name":"Falinks","types":["Fighting"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-780",
    title: "Drampa",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":780,"name":"Drampa","types":["Normal","Dragon"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Lake of Outrage (Tempestade))"}},
    ],
  },
  {
    familyId: "galar-fam-776",
    title: "Turtonator",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":776,"name":"Turtonator","types":["Fire","Dragon"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Sword (Lake of Outrage (Sol forte))","shield":"Exclusivo Sword (troca)"}},
    ],
  },
  {
    familyId: "galar-fam-777",
    title: "Togedemaru",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":777,"name":"Togedemaru","types":["Electric","Steel"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-872",
    title: "Snom",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":872,"name":"Snom","types":["Ice","Bug"],"era":"galar"},
      {"pokemonId":873,"name":"Frosmoth","types":["Ice","Bug"],"era":"galar","evolvesFrom":872,"evolutionMethod":"Amizade · Noite"},
    ],
  },
  {
    familyId: "galar-fam-852",
    title: "Clobbopus",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":852,"name":"Clobbopus","types":["Fighting"],"era":"galar"},
      {"pokemonId":853,"name":"Grapploct","types":["Fighting"],"era":"galar","evolvesFrom":852,"evolutionMethod":"Golpe taunt"},
    ],
  },
  {
    familyId: "galar-fam-871",
    title: "Pincurchin",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":871,"name":"Pincurchin","types":["Electric"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-458",
    title: "Mantyke",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":458,"name":"Mantyke","types":["Water","Flying"],"era":"galar"},
      {"pokemonId":226,"name":"Mantine","types":["Water","Flying"],"era":"galar","evolvesFrom":458,"evolutionMethod":"level up"},
    ],
  },
  {
    familyId: "galar-fam-320",
    title: "Wailmer",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":320,"name":"Wailmer","types":["Water"],"era":"galar"},
      {"pokemonId":321,"name":"Wailord","types":["Water"],"era":"galar","evolvesFrom":320,"evolutionMethod":"Nv. 40"},
    ],
  },
  {
    familyId: "galar-fam-712",
    title: "Bergmite",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":712,"name":"Bergmite","types":["Ice"],"era":"galar"},
      {"pokemonId":713,"name":"Avalugg","types":["Ice"],"era":"galar","evolvesFrom":712,"evolutionMethod":"Nv. 37"},
    ],
  },
  {
    familyId: "galar-fam-781",
    title: "Dhelmise",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":781,"name":"Dhelmise","types":["Ghost","Grass"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-131",
    title: "Lapras",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":131,"name":"Lapras","types":["Water","Ice"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-337",
    title: "Lunatone",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":337,"name":"Lunatone","types":["Rock","Psychic"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Rota 8 / Giant's Cap)"}},
    ],
  },
  {
    familyId: "galar-fam-338",
    title: "Solrock",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":338,"name":"Solrock","types":["Rock","Psychic"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Sword (Rota 8 / Giant's Cap)","shield":"Exclusivo Sword (troca)"}},
    ],
  },
  {
    familyId: "galar-fam-439",
    title: "Mime Jr.",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":439,"name":"Mime Jr.","types":["Psychic","Fairy"],"era":"galar"},
      {"pokemonId":122,"name":"Mr. Mime (Galar)","types":["Ice","Psychic"],"era":"galar","evolvesFrom":439,"evolutionMethod":"Golpe mimic"},
      {"pokemonId":866,"name":"Mr. Rime","types":["Ice","Psychic"],"era":"galar","evolvesFrom":122,"evolutionMethod":"Mr. Mime (Galar) Nv. 42"},
    ],
  },
  {
    familyId: "galar-fam-554",
    title: "Darumaka (Galar)",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":554,"name":"Darumaka (Galar)","types":["Ice"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Sword (Rota 8 / Rota 10)","shield":"Exclusivo Sword (troca)"}},
      {"pokemonId":555,"name":"Darmanitan (Galar)","types":["Ice"],"era":"galar","evolvesFrom":554,"evolutionMethod":"Nv. 35","exclusiveNote":{"sword":"Exclusivo Sword (Ice Stone)","shield":"Exclusivo Sword (troca)"}},
    ],
  },
  {
    familyId: "galar-fam-874",
    title: "Stonjourner",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":874,"name":"Stonjourner","types":["Rock"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Sword (Rota 10 / Lake of Outrage)","shield":"Exclusivo Sword (troca)"}},
    ],
  },
  {
    familyId: "galar-fam-875",
    title: "Eiscue",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":875,"name":"Eiscue","types":["Ice"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Rota 10 / Lake of Outrage)"}},
    ],
  },
  {
    familyId: "galar-fam-884",
    title: "Duraludon",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":884,"name":"Duraludon","types":["Steel","Dragon"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-479",
    title: "Rotom",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":479,"name":"Rotom","types":["Electric","Ghost"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-132",
    title: "Ditto",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":132,"name":"Ditto","types":["Normal"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-880",
    title: "Dracozolt",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":880,"name":"Dracozolt","types":["Electric","Dragon"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-881",
    title: "Arctozolt",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":881,"name":"Arctozolt","types":["Electric","Ice"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-882",
    title: "Dracovish",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":882,"name":"Dracovish","types":["Water","Dragon"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-883",
    title: "Arctovish",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":883,"name":"Arctovish","types":["Water","Ice"],"era":"galar"},
    ],
  },
  {
    familyId: "galar-fam-004",
    title: "Charmander",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":4,"name":"Charmander","types":["Fire"],"era":"galar"},
      {"pokemonId":5,"name":"Charmeleon","types":["Fire"],"era":"galar","evolvesFrom":4,"evolutionMethod":"Nv. 16"},
      {"pokemonId":6,"name":"Charizard","types":["Fire","Flying"],"era":"galar","evolvesFrom":5,"evolutionMethod":"Nv. 36"},
    ],
  },
  {
    familyId: "galar-fam-772",
    title: "Type: Null",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":772,"name":"Type: Null","types":["Normal"],"era":"galar"},
      {"pokemonId":773,"name":"Silvally","types":["Normal"],"era":"galar","evolvesFrom":772,"evolutionMethod":"Amizade"},
    ],
  },
  {
    familyId: "galar-fam-246",
    title: "Larvitar",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":246,"name":"Larvitar","types":["Rock","Ground"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Lake of Outrage (Sol/Areia))"}},
      {"pokemonId":247,"name":"Pupitar","types":["Rock","Ground"],"era":"galar","evolvesFrom":246,"evolutionMethod":"Nv. 30","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Nv. 30)"}},
      {"pokemonId":248,"name":"Tyranitar","types":["Rock","Dark"],"era":"galar","evolvesFrom":247,"evolutionMethod":"Nv. 55","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Nv. 55)"}},
    ],
  },
  {
    familyId: "galar-fam-633",
    title: "Deino",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":633,"name":"Deino","types":["Dark","Dragon"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Sword (Lake of Outrage (Chuva))","shield":"Exclusivo Sword (troca)"}},
      {"pokemonId":634,"name":"Zweilous","types":["Dark","Dragon"],"era":"galar","evolvesFrom":633,"evolutionMethod":"Nv. 50","exclusiveNote":{"sword":"Exclusivo Sword (Nv. 50)","shield":"Exclusivo Sword (troca)"}},
      {"pokemonId":635,"name":"Hydreigon","types":["Dark","Dragon"],"era":"galar","evolvesFrom":634,"evolutionMethod":"Nv. 64","exclusiveNote":{"sword":"Exclusivo Sword (Nv. 64)","shield":"Exclusivo Sword (troca)"}},
    ],
  },
  {
    familyId: "galar-fam-704",
    title: "Goomy",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":704,"name":"Goomy","types":["Dragon"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Lake of Outrage (Chuva/Tempestade))"}},
      {"pokemonId":705,"name":"Sliggoo","types":["Dragon"],"era":"galar","evolvesFrom":704,"evolutionMethod":"Nv. 40","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Nv. 40)"}},
      {"pokemonId":706,"name":"Goodra","types":["Dragon"],"era":"galar","evolvesFrom":705,"evolutionMethod":"Nv. 50","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Nv. 50 na chuva)"}},
    ],
  },
  {
    familyId: "galar-fam-782",
    title: "Jangmo-o",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":782,"name":"Jangmo-o","types":["Dragon"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Sword (Lake of Outrage (Nublado))","shield":"Exclusivo Sword (troca)"}},
      {"pokemonId":783,"name":"Hakamo-o","types":["Dragon","Fighting"],"era":"galar","evolvesFrom":782,"evolutionMethod":"Nv. 35","exclusiveNote":{"sword":"Exclusivo Sword (Nv. 35)","shield":"Exclusivo Sword (troca)"}},
      {"pokemonId":784,"name":"Kommo-o","types":["Dragon","Fighting"],"era":"galar","evolvesFrom":783,"evolutionMethod":"Nv. 45","exclusiveNote":{"sword":"Exclusivo Sword (Nv. 45)","shield":"Exclusivo Sword (troca)"}},
    ],
  },
  {
    familyId: "galar-fam-885",
    title: "Dreepy",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":885,"name":"Dreepy","types":["Dragon","Ghost"],"era":"galar"},
      {"pokemonId":886,"name":"Drakloak","types":["Dragon","Ghost"],"era":"galar","evolvesFrom":885,"evolutionMethod":"Nv. 50"},
      {"pokemonId":887,"name":"Dragapult","types":["Dragon","Ghost"],"era":"galar","evolvesFrom":886,"evolutionMethod":"Nv. 60"},
    ],
  },
  {
    familyId: "galar-fam-888",
    title: "Zacian",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":888,"name":"Zacian","types":["Fairy"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Sword (Tower Summit / Pós-jogo)","shield":"Exclusivo Sword (troca)"}},
    ],
  },
  {
    familyId: "galar-fam-889",
    title: "Zamazenta",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":889,"name":"Zamazenta","types":["Fighting"],"era":"galar","exclusiveNote":{"sword":"Exclusivo Shield (troca)","shield":"Exclusivo Shield (Tower Summit / Pós-jogo)"}},
    ],
  },
  {
    familyId: "galar-fam-890",
    title: "Eternatus",
    primaryEra: "galar",
    nodes: [
      {"pokemonId":890,"name":"Eternatus","types":["Poison","Dragon"],"era":"galar"},
    ],
  },
];
