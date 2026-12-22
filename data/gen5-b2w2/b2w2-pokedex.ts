import { PokedexFamily } from '@/data/pokedex-data';

export const B2W2_POKEDEX_FAMILIES: PokedexFamily[] = [
  {
    familyId: 'b2w2-fam-494',
    title: 'Victini',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 494, name: 'Victini', types: ['Psychic', 'Fire'], era: 'unova', exclusiveNote: { black2: 'Mítico (Evento)', white2: 'Mítico (Evento)' } },
    ],
  },
  {
    familyId: 'b2w2-fam-495',
    title: 'Snivy',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 495, name: 'Snivy', types: ['Grass'], era: 'unova' },
      { pokemonId: 496, name: 'Servine', types: ['Grass'], era: 'unova', evolvesFrom: 495, evolutionMethod: 'Nv. 17' },
      { pokemonId: 497, name: 'Serperior', types: ['Grass'], era: 'unova', evolvesFrom: 496, evolutionMethod: 'Nv. 36' },
    ],
  },
  {
    familyId: 'b2w2-fam-498',
    title: 'Tepig',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 498, name: 'Tepig', types: ['Fire'], era: 'unova' },
      { pokemonId: 499, name: 'Pignite', types: ['Fire', 'Fighting'], era: 'unova', evolvesFrom: 498, evolutionMethod: 'Nv. 17' },
      { pokemonId: 500, name: 'Emboar', types: ['Fire', 'Fighting'], era: 'unova', evolvesFrom: 499, evolutionMethod: 'Nv. 36' },
    ],
  },
  {
    familyId: 'b2w2-fam-501',
    title: 'Oshawott',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 501, name: 'Oshawott', types: ['Water'], era: 'unova' },
      { pokemonId: 502, name: 'Dewott', types: ['Water'], era: 'unova', evolvesFrom: 501, evolutionMethod: 'Nv. 17' },
      { pokemonId: 503, name: 'Samurott', types: ['Water'], era: 'unova', evolvesFrom: 502, evolutionMethod: 'Nv. 36' },
    ],
  },
  {
    familyId: 'b2w2-fam-504',
    title: 'Patrat',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 504, name: 'Patrat', types: ['Normal'], era: 'unova' },
      { pokemonId: 505, name: 'Watchog', types: ['Normal'], era: 'unova', evolvesFrom: 504, evolutionMethod: 'Nv. 20' },
    ],
  },
  {
    familyId: 'b2w2-fam-509',
    title: 'Purrloin',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 509, name: 'Purrloin', types: ['Dark'], era: 'unova' },
      { pokemonId: 510, name: 'Liepard', types: ['Dark'], era: 'unova', evolvesFrom: 509, evolutionMethod: 'Nv. 20' },
    ],
  },
  {
    familyId: 'b2w2-fam-519',
    title: 'Pidove',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 519, name: 'Pidove', types: ['Normal', 'Flying'], era: 'unova' },
      { pokemonId: 520, name: 'Tranquill', types: ['Normal', 'Flying'], era: 'unova', evolvesFrom: 519, evolutionMethod: 'Nv. 21' },
      { pokemonId: 521, name: 'Unfezant', types: ['Normal', 'Flying'], era: 'unova', evolvesFrom: 520, evolutionMethod: 'Nv. 32' },
    ],
  },
  {
    familyId: 'b2w2-fam-540',
    title: 'Sewaddle',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 540, name: 'Sewaddle', types: ['Bug', 'Grass'], era: 'unova' },
      { pokemonId: 541, name: 'Swadloon', types: ['Bug', 'Grass'], era: 'unova', evolvesFrom: 540, evolutionMethod: 'Nv. 20' },
      { pokemonId: 542, name: 'Leavanny', types: ['Bug', 'Grass'], era: 'unova', evolvesFrom: 541, evolutionMethod: 'Amizade' },
    ],
  },
  {
    familyId: 'b2w2-fam-191',
    title: 'Sunkern',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 191, name: 'Sunkern', types: ['Grass'], era: 'johto' },
      { pokemonId: 192, name: 'Sunflora', types: ['Grass'], era: 'johto', evolvesFrom: 191, evolutionMethod: 'Sun Stone' },
    ],
  },
  {
    familyId: 'b2w2-fam-506',
    title: 'Lillipup',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 506, name: 'Lillipup', types: ['Normal'], era: 'unova' },
      { pokemonId: 507, name: 'Herdier', types: ['Normal'], era: 'unova', evolvesFrom: 506, evolutionMethod: 'Nv. 16' },
      { pokemonId: 508, name: 'Stoutland', types: ['Normal'], era: 'unova', evolvesFrom: 507, evolutionMethod: 'Nv. 32' },
    ],
  },
  {
    familyId: 'b2w2-fam-179',
    title: 'Mareep',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 179, name: 'Mareep', types: ['Electric'], era: 'johto' },
      { pokemonId: 180, name: 'Flaaffy', types: ['Electric'], era: 'johto', evolvesFrom: 179, evolutionMethod: 'Nv. 15' },
      { pokemonId: 181, name: 'Ampharos', types: ['Electric'], era: 'johto', evolvesFrom: 180, evolutionMethod: 'Nv. 30' },
    ],
  },
  {
    familyId: 'b2w2-fam-54',
    title: 'Psyduck',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 54, name: 'Psyduck', types: ['Water'], era: 'kanto' },
      { pokemonId: 55, name: 'Golduck', types: ['Water'], era: 'kanto', evolvesFrom: 54, evolutionMethod: 'Nv. 33' },
    ],
  },
  {
    familyId: 'b2w2-fam-298',
    title: 'Azurill',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 298, name: 'Azurill', types: ['Normal'], era: 'hoenn' },
      { pokemonId: 183, name: 'Marill', types: ['Water'], era: 'johto', evolvesFrom: 298, evolutionMethod: 'Amizade' },
      { pokemonId: 184, name: 'Azumarill', types: ['Water'], era: 'johto', evolvesFrom: 183, evolutionMethod: 'Nv. 18' },
    ],
  },
  {
    familyId: 'b2w2-fam-447',
    title: 'Riolu',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 447, name: 'Riolu', types: ['Fighting'], era: 'sinnoh' },
      { pokemonId: 448, name: 'Lucario', types: ['Fighting', 'Steel'], era: 'sinnoh', evolvesFrom: 447, evolutionMethod: 'Amizade (dia)' },
    ],
  },
  {
    familyId: 'b2w2-fam-206',
    title: 'Dunsparce',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 206, name: 'Dunsparce', types: ['Normal'], era: 'johto' },
    ],
  },
  {
    familyId: 'b2w2-fam-531',
    title: 'Audino',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 531, name: 'Audino', types: ['Normal'], era: 'unova' },
    ],
  },
  {
    familyId: 'b2w2-fam-511',
    title: 'Pansage',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 511, name: 'Pansage', types: ['Grass'], era: 'unova' },
      { pokemonId: 512, name: 'Simisage', types: ['Grass'], era: 'unova', evolvesFrom: 511, evolutionMethod: 'Leaf Stone' },
    ],
  },
  {
    familyId: 'b2w2-fam-513',
    title: 'Pansear',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 513, name: 'Pansear', types: ['Fire'], era: 'unova' },
      { pokemonId: 514, name: 'Simisear', types: ['Fire'], era: 'unova', evolvesFrom: 513, evolutionMethod: 'Fire Stone' },
    ],
  },
  {
    familyId: 'b2w2-fam-515',
    title: 'Panpour',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 515, name: 'Panpour', types: ['Water'], era: 'unova' },
      { pokemonId: 516, name: 'Simipour', types: ['Water'], era: 'unova', evolvesFrom: 515, evolutionMethod: 'Water Stone' },
    ],
  },
  {
    familyId: 'b2w2-fam-543',
    title: 'Venipede',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 543, name: 'Venipede', types: ['Bug', 'Poison'], era: 'unova' },
      { pokemonId: 544, name: 'Whirlipede', types: ['Bug', 'Poison'], era: 'unova', evolvesFrom: 543, evolutionMethod: 'Nv. 22' },
      { pokemonId: 545, name: 'Scolipede', types: ['Bug', 'Poison'], era: 'unova', evolvesFrom: 544, evolutionMethod: 'Nv. 30' },
    ],
  },
  {
    familyId: 'b2w2-fam-109',
    title: 'Koffing',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 109, name: 'Koffing', types: ['Poison'], era: 'kanto' },
      { pokemonId: 110, name: 'Weezing', types: ['Poison'], era: 'kanto', evolvesFrom: 109, evolutionMethod: 'Nv. 35' },
    ],
  },
  {
    familyId: 'b2w2-fam-81',
    title: 'Magnemite',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 81, name: 'Magnemite', types: ['Electric', 'Steel'], era: 'kanto' },
      { pokemonId: 82, name: 'Magneton', types: ['Electric', 'Steel'], era: 'kanto', evolvesFrom: 81, evolutionMethod: 'Nv. 30' },
      { pokemonId: 462, name: 'Magnezone', types: ['Electric', 'Steel'], era: 'sinnoh', evolvesFrom: 82, evolutionMethod: 'Subir Nv. (Chargestone Cave)' },
    ],
  },
  {
    familyId: 'b2w2-fam-58',
    title: 'Growlithe',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 58, name: 'Growlithe', types: ['Fire'], era: 'kanto' },
      { pokemonId: 59, name: 'Arcanine', types: ['Fire'], era: 'kanto', evolvesFrom: 58, evolutionMethod: 'Fire Stone' },
    ],
  },
  {
    familyId: 'b2w2-fam-240',
    title: 'Magby',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 240, name: 'Magby', types: ['Fire'], era: 'johto', exclusiveNote: { black2: 'Exclusivo de Black 2 (Virbank Complex)' } },
      { pokemonId: 126, name: 'Magmar', types: ['Fire'], era: 'kanto', evolvesFrom: 240, evolutionMethod: 'Nv. 30', exclusiveNote: { black2: 'Exclusivo de Black 2 (Virbank Complex)' } },
      { pokemonId: 467, name: 'Magmortar', types: ['Fire'], era: 'sinnoh', evolvesFrom: 126, evolutionMethod: 'Troca (Magmarizer)', exclusiveNote: { black2: 'Exclusivo de Black 2 (Troca c/ Magmarizer)' } },
    ],
  },
  {
    familyId: 'b2w2-fam-239',
    title: 'Elekid',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 239, name: 'Elekid', types: ['Electric'], era: 'johto', exclusiveNote: { white2: 'Exclusivo de White 2 (Virbank Complex)' } },
      { pokemonId: 125, name: 'Electabuzz', types: ['Electric'], era: 'kanto', evolvesFrom: 239, evolutionMethod: 'Nv. 30', exclusiveNote: { white2: 'Exclusivo de White 2 (Virbank Complex)' } },
      { pokemonId: 466, name: 'Electivire', types: ['Electric'], era: 'sinnoh', evolvesFrom: 125, evolutionMethod: 'Troca (Electirizer)', exclusiveNote: { white2: 'Exclusivo de White 2 (Troca c/ Electirizer)' } },
    ],
  },
  {
    familyId: 'b2w2-fam-19',
    title: 'Rattata',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 19, name: 'Rattata', types: ['Normal'], era: 'kanto' },
      { pokemonId: 20, name: 'Raticate', types: ['Normal'], era: 'kanto', evolvesFrom: 19, evolutionMethod: 'Nv. 20' },
    ],
  },
  {
    familyId: 'b2w2-fam-41',
    title: 'Zubat',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 41, name: 'Zubat', types: ['Poison', 'Flying'], era: 'kanto' },
      { pokemonId: 42, name: 'Golbat', types: ['Poison', 'Flying'], era: 'kanto', evolvesFrom: 41, evolutionMethod: 'Nv. 22' },
      { pokemonId: 169, name: 'Crobat', types: ['Poison', 'Flying'], era: 'johto', evolvesFrom: 42, evolutionMethod: 'Amizade' },
    ],
  },
  {
    familyId: 'b2w2-fam-88',
    title: 'Grimer',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 88, name: 'Grimer', types: ['Poison'], era: 'kanto' },
      { pokemonId: 89, name: 'Muk', types: ['Poison'], era: 'kanto', evolvesFrom: 88, evolutionMethod: 'Nv. 38' },
    ],
  },
  {
    familyId: 'b2w2-fam-527',
    title: 'Woobat',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 527, name: 'Woobat', types: ['Psychic', 'Flying'], era: 'unova' },
      { pokemonId: 528, name: 'Swoobat', types: ['Psychic', 'Flying'], era: 'unova', evolvesFrom: 527, evolutionMethod: 'Amizade' },
    ],
  },
  {
    familyId: 'b2w2-fam-524',
    title: 'Roggenrola',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 524, name: 'Roggenrola', types: ['Rock'], era: 'unova' },
      { pokemonId: 525, name: 'Boldore', types: ['Rock'], era: 'unova', evolvesFrom: 524, evolutionMethod: 'Nv. 25' },
      { pokemonId: 526, name: 'Gigalith', types: ['Rock'], era: 'unova', evolvesFrom: 525, evolutionMethod: 'Troca (Boldore)' },
    ],
  },
  {
    familyId: 'b2w2-fam-95',
    title: 'Onix',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 95, name: 'Onix', types: ['Rock', 'Ground'], era: 'kanto' },
      { pokemonId: 208, name: 'Steelix', types: ['Steel', 'Ground'], era: 'johto', evolvesFrom: 95, evolutionMethod: 'Troca (Metal Coat)' },
    ],
  },
  {
    familyId: 'b2w2-fam-532',
    title: 'Timburr',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 532, name: 'Timburr', types: ['Fighting'], era: 'unova' },
      { pokemonId: 533, name: 'Gurdurr', types: ['Fighting'], era: 'unova', evolvesFrom: 532, evolutionMethod: 'Nv. 25' },
      { pokemonId: 534, name: 'Conkeldurr', types: ['Fighting'], era: 'unova', evolvesFrom: 533, evolutionMethod: 'Troca (Gurdurr)' },
    ],
  },
  {
    familyId: 'b2w2-fam-529',
    title: 'Drilbur',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 529, name: 'Drilbur', types: ['Ground'], era: 'unova' },
      { pokemonId: 530, name: 'Excadrill', types: ['Ground', 'Steel'], era: 'unova', evolvesFrom: 529, evolutionMethod: 'Nv. 31' },
    ],
  },
  {
    familyId: 'b2w2-fam-300',
    title: 'Skitty',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 300, name: 'Skitty', types: ['Normal'], era: 'hoenn', exclusiveNote: { white2: 'Exclusivo de White 2 (Castelia Park)' } },
      { pokemonId: 301, name: 'Delcatty', types: ['Normal'], era: 'hoenn', evolvesFrom: 300, evolutionMethod: 'Moon Stone', exclusiveNote: { white2: 'Exclusivo de White 2 (Moon Stone)' } },
    ],
  },
  {
    familyId: 'b2w2-fam-427',
    title: 'Buneary',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 427, name: 'Buneary', types: ['Normal'], era: 'sinnoh', exclusiveNote: { black2: 'Exclusivo de Black 2 (Castelia Park)' } },
      { pokemonId: 428, name: 'Lopunny', types: ['Normal'], era: 'sinnoh', evolvesFrom: 427, evolutionMethod: 'Amizade', exclusiveNote: { black2: 'Exclusivo de Black 2 (Amizade)' } },
    ],
  },
  {
    familyId: 'b2w2-fam-546',
    title: 'Cottonee',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 546, name: 'Cottonee', types: ['Grass'], era: 'unova', exclusiveNote: { black2: 'Exclusivo de Black 2 (Castelia / Pinwheel / Lostlorn)' } },
      { pokemonId: 547, name: 'Whimsicott', types: ['Grass'], era: 'unova', evolvesFrom: 546, evolutionMethod: 'Sun Stone', exclusiveNote: { black2: 'Exclusivo de Black 2 (Sun Stone)' } },
    ],
  },
  {
    familyId: 'b2w2-fam-548',
    title: 'Petilil',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 548, name: 'Petilil', types: ['Grass'], era: 'unova', exclusiveNote: { white2: 'Exclusivo de White 2 (Castelia / Pinwheel / Lostlorn)' } },
      { pokemonId: 549, name: 'Lilligant', types: ['Grass'], era: 'unova', evolvesFrom: 548, evolutionMethod: 'Sun Stone', exclusiveNote: { white2: 'Exclusivo de White 2 (Sun Stone)' } },
    ],
  },
  {
    familyId: 'b2w2-fam-517',
    title: 'Munna',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 517, name: 'Munna', types: ['Psychic'], era: 'unova' },
      { pokemonId: 518, name: 'Musharna', types: ['Psychic'], era: 'unova', evolvesFrom: 517, evolutionMethod: 'Moon Stone' },
    ],
  },
  {
    familyId: 'b2w2-fam-173',
    title: 'Cleffa',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 173, name: 'Cleffa', types: ['Normal'], era: 'johto' },
      { pokemonId: 35, name: 'Clefairy', types: ['Normal'], era: 'kanto', evolvesFrom: 173, evolutionMethod: 'Amizade' },
      { pokemonId: 36, name: 'Clefable', types: ['Normal'], era: 'kanto', evolvesFrom: 35, evolutionMethod: 'Moon Stone' },
    ],
  },
  {
    familyId: 'b2w2-fam-133',
    title: 'Eevee',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 133, name: 'Eevee', types: ['Normal'], era: 'kanto' },
      { pokemonId: 134, name: 'Vaporeon', types: ['Water'], era: 'kanto', evolvesFrom: 133, evolutionMethod: 'Water Stone' },
      { pokemonId: 135, name: 'Jolteon', types: ['Electric'], era: 'kanto', evolvesFrom: 133, evolutionMethod: 'Thunder Stone' },
      { pokemonId: 136, name: 'Flareon', types: ['Fire'], era: 'kanto', evolvesFrom: 133, evolutionMethod: 'Fire Stone' },
      { pokemonId: 196, name: 'Espeon', types: ['Psychic'], era: 'johto', evolvesFrom: 133, evolutionMethod: 'Amizade (dia)' },
      { pokemonId: 197, name: 'Umbreon', types: ['Dark'], era: 'johto', evolvesFrom: 133, evolutionMethod: 'Amizade (noite)' },
      { pokemonId: 470, name: 'Leafeon', types: ['Grass'], era: 'sinnoh', evolvesFrom: 133, evolutionMethod: 'Subir Nv. (Pinwheel Forest)' },
      { pokemonId: 471, name: 'Glaceon', types: ['Ice'], era: 'sinnoh', evolvesFrom: 133, evolutionMethod: 'Subir Nv. (Twist Mountain)' },
    ],
  },
  {
    familyId: 'b2w2-fam-551',
    title: 'Sandile',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 551, name: 'Sandile', types: ['Ground', 'Dark'], era: 'unova' },
      { pokemonId: 552, name: 'Krokorok', types: ['Ground', 'Dark'], era: 'unova', evolvesFrom: 551, evolutionMethod: 'Nv. 29' },
      { pokemonId: 553, name: 'Krookodile', types: ['Ground', 'Dark'], era: 'unova', evolvesFrom: 552, evolutionMethod: 'Nv. 40' },
    ],
  },
  {
    familyId: 'b2w2-fam-554',
    title: 'Darumaka',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 554, name: 'Darumaka', types: ['Fire'], era: 'unova' },
      { pokemonId: 555, name: 'Darmanitan', types: ['Fire'], era: 'unova', evolvesFrom: 554, evolutionMethod: 'Nv. 35' },
    ],
  },
  {
    familyId: 'b2w2-fam-550',
    title: 'Basculin',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 550, name: 'Basculin', types: ['Water'], era: 'unova' },
    ],
  },
  {
    familyId: 'b2w2-fam-568',
    title: 'Trubbish',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 568, name: 'Trubbish', types: ['Poison'], era: 'unova' },
      { pokemonId: 569, name: 'Garbodor', types: ['Poison'], era: 'unova', evolvesFrom: 568, evolutionMethod: 'Nv. 36' },
    ],
  },
  {
    familyId: 'b2w2-fam-572',
    title: 'Minccino',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 572, name: 'Minccino', types: ['Normal'], era: 'unova' },
      { pokemonId: 573, name: 'Cinccino', types: ['Normal'], era: 'unova', evolvesFrom: 572, evolutionMethod: 'Shiny Stone' },
    ],
  },
  {
    familyId: 'b2w2-fam-627',
    title: 'Rufflet',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 627, name: 'Rufflet', types: ['Normal', 'Flying'], era: 'unova', exclusiveNote: { white2: 'Exclusivo de White 2 (Rota 23)' } },
      { pokemonId: 628, name: 'Braviary', types: ['Normal', 'Flying'], era: 'unova', evolvesFrom: 627, evolutionMethod: 'Nv. 54', exclusiveNote: { white2: 'Exclusivo de White 2 (Rota 4 às segundas)' } },
    ],
  },
  {
    familyId: 'b2w2-fam-629',
    title: 'Vullaby',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 629, name: 'Vullaby', types: ['Dark', 'Flying'], era: 'unova', exclusiveNote: { black2: 'Exclusivo de Black 2 (Rota 23)' } },
      { pokemonId: 630, name: 'Mandibuzz', types: ['Dark', 'Flying'], era: 'unova', evolvesFrom: 629, evolutionMethod: 'Nv. 54', exclusiveNote: { black2: 'Exclusivo de Black 2 (Rota 4 às quintas)' } },
    ],
  },
  {
    familyId: 'b2w2-fam-27',
    title: 'Sandshrew',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 27, name: 'Sandshrew', types: ['Ground'], era: 'kanto' },
      { pokemonId: 28, name: 'Sandslash', types: ['Ground'], era: 'kanto', evolvesFrom: 27, evolutionMethod: 'Nv. 22' },
    ],
  },
  {
    familyId: 'b2w2-fam-557',
    title: 'Dwebble',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 557, name: 'Dwebble', types: ['Bug', 'Rock'], era: 'unova' },
      { pokemonId: 558, name: 'Crustle', types: ['Bug', 'Rock'], era: 'unova', evolvesFrom: 557, evolutionMethod: 'Nv. 34' },
    ],
  },
  {
    familyId: 'b2w2-fam-559',
    title: 'Scraggy',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 559, name: 'Scraggy', types: ['Dark', 'Fighting'], era: 'unova' },
      { pokemonId: 560, name: 'Scrafty', types: ['Dark', 'Fighting'], era: 'unova', evolvesFrom: 559, evolutionMethod: 'Nv. 39' },
    ],
  },
  {
    familyId: 'b2w2-fam-556',
    title: 'Maractus',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 556, name: 'Maractus', types: ['Grass'], era: 'unova' },
    ],
  },
  {
    familyId: 'b2w2-fam-561',
    title: 'Sigilyph',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 561, name: 'Sigilyph', types: ['Psychic', 'Flying'], era: 'unova' },
    ],
  },
  {
    familyId: 'b2w2-fam-328',
    title: 'Trapinch',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 328, name: 'Trapinch', types: ['Ground'], era: 'hoenn' },
      { pokemonId: 329, name: 'Vibrava', types: ['Ground', 'Dragon'], era: 'hoenn', evolvesFrom: 328, evolutionMethod: 'Nv. 35' },
      { pokemonId: 330, name: 'Flygon', types: ['Ground', 'Dragon'], era: 'hoenn', evolvesFrom: 329, evolutionMethod: 'Nv. 45' },
    ],
  },
  {
    familyId: 'b2w2-fam-562',
    title: 'Yamask',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 562, name: 'Yamask', types: ['Ghost'], era: 'unova' },
      { pokemonId: 563, name: 'Cofagrigus', types: ['Ghost'], era: 'unova', evolvesFrom: 562, evolutionMethod: 'Nv. 34' },
    ],
  },
  {
    familyId: 'b2w2-fam-564',
    title: 'Tirtouga',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 564, name: 'Tirtouga', types: ['Water', 'Rock'], era: 'unova' },
      { pokemonId: 565, name: 'Carracosta', types: ['Water', 'Rock'], era: 'unova', evolvesFrom: 564, evolutionMethod: 'Nv. 37' },
    ],
  },
  {
    familyId: 'b2w2-fam-566',
    title: 'Archen',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 566, name: 'Archen', types: ['Rock', 'Flying'], era: 'unova' },
      { pokemonId: 567, name: 'Archeops', types: ['Rock', 'Flying'], era: 'unova', evolvesFrom: 566, evolutionMethod: 'Nv. 37' },
    ],
  },
  {
    familyId: 'b2w2-fam-599',
    title: 'Klink',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 599, name: 'Klink', types: ['Steel'], era: 'unova' },
      { pokemonId: 600, name: 'Klang', types: ['Steel'], era: 'unova', evolvesFrom: 599, evolutionMethod: 'Nv. 38' },
      { pokemonId: 601, name: 'Klinklang', types: ['Steel'], era: 'unova', evolvesFrom: 600, evolutionMethod: 'Nv. 49' },
    ],
  },
  {
    familyId: 'b2w2-fam-406',
    title: 'Budew',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 406, name: 'Budew', types: ['Grass', 'Poison'], era: 'sinnoh' },
      { pokemonId: 315, name: 'Roselia', types: ['Grass', 'Poison'], era: 'hoenn', evolvesFrom: 406, evolutionMethod: 'Amizade (dia)' },
      { pokemonId: 407, name: 'Roserade', types: ['Grass', 'Poison'], era: 'sinnoh', evolvesFrom: 315, evolutionMethod: 'Shiny Stone' },
    ],
  },
  {
    familyId: 'b2w2-fam-574',
    title: 'Gothita',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 574, name: 'Gothita', types: ['Psychic'], era: 'unova', exclusiveNote: { black2: 'Exclusivo de Black 2 (Strange House / Rota 9)' } },
      { pokemonId: 575, name: 'Gothorita', types: ['Psychic'], era: 'unova', evolvesFrom: 574, evolutionMethod: 'Nv. 32', exclusiveNote: { black2: 'Exclusivo de Black 2 (Rota 9)' } },
      { pokemonId: 576, name: 'Gothitelle', types: ['Psychic'], era: 'unova', evolvesFrom: 575, evolutionMethod: 'Nv. 41', exclusiveNote: { black2: 'Exclusivo de Black 2 (Evolui de Gothorita)' } },
    ],
  },
  {
    familyId: 'b2w2-fam-577',
    title: 'Solosis',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 577, name: 'Solosis', types: ['Psychic'], era: 'unova', exclusiveNote: { white2: 'Exclusivo de White 2 (Strange House / Rota 9)' } },
      { pokemonId: 578, name: 'Duosion', types: ['Psychic'], era: 'unova', evolvesFrom: 577, evolutionMethod: 'Nv. 32', exclusiveNote: { white2: 'Exclusivo de White 2 (Rota 9)' } },
      { pokemonId: 579, name: 'Reuniclus', types: ['Psychic'], era: 'unova', evolvesFrom: 578, evolutionMethod: 'Nv. 41', exclusiveNote: { white2: 'Exclusivo de White 2 (Evolui de Duosion)' } },
    ],
  },
  {
    familyId: 'b2w2-fam-415',
    title: 'Combee',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 415, name: 'Combee', types: ['Bug', 'Flying'], era: 'sinnoh' },
      { pokemonId: 416, name: 'Vespiquen', types: ['Bug', 'Flying'], era: 'sinnoh', evolvesFrom: 415, evolutionMethod: 'Nv. 21 (Fêmea)' },
    ],
  },
  {
    familyId: 'b2w2-fam-587',
    title: 'Emolga',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 587, name: 'Emolga', types: ['Electric', 'Flying'], era: 'unova' },
    ],
  },
  {
    familyId: 'b2w2-fam-214',
    title: 'Heracross',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 214, name: 'Heracross', types: ['Bug', 'Fighting'], era: 'johto', exclusiveNote: { black2: 'Exclusivo de Black 2 (Rota 12 / Lostlorn Forest)' } },
    ],
  },
  {
    familyId: 'b2w2-fam-127',
    title: 'Pinsir',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 127, name: 'Pinsir', types: ['Bug'], era: 'kanto', exclusiveNote: { white2: 'Exclusivo de White 2 (Rota 12 / Lostlorn Forest)' } },
    ],
  },
  {
    familyId: 'b2w2-fam-522',
    title: 'Blitzle',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 522, name: 'Blitzle', types: ['Electric'], era: 'unova' },
      { pokemonId: 523, name: 'Zebstrika', types: ['Electric'], era: 'unova', evolvesFrom: 522, evolutionMethod: 'Nv. 27' },
    ],
  },
  {
    familyId: 'b2w2-fam-418',
    title: 'Buizel',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 418, name: 'Buizel', types: ['Water'], era: 'sinnoh' },
      { pokemonId: 419, name: 'Floatzel', types: ['Water'], era: 'sinnoh', evolvesFrom: 418, evolutionMethod: 'Nv. 26' },
    ],
  },
  {
    familyId: 'b2w2-fam-570',
    title: 'Zorua',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 570, name: 'Zorua', types: ['Dark'], era: 'unova' },
      { pokemonId: 571, name: 'Zoroark', types: ['Dark'], era: 'unova', evolvesFrom: 570, evolutionMethod: 'Nv. 30' },
    ],
  },
  {
    familyId: 'b2w2-fam-580',
    title: 'Ducklett',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 580, name: 'Ducklett', types: ['Water', 'Flying'], era: 'unova' },
      { pokemonId: 581, name: 'Swanna', types: ['Water', 'Flying'], era: 'unova', evolvesFrom: 580, evolutionMethod: 'Nv. 35' },
    ],
  },
  {
    familyId: 'b2w2-fam-588',
    title: 'Karrablast',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 588, name: 'Karrablast', types: ['Bug'], era: 'unova' },
      { pokemonId: 589, name: 'Escavalier', types: ['Bug', 'Steel'], era: 'unova', evolvesFrom: 588, evolutionMethod: 'Troca por Shelmet' },
    ],
  },
  {
    familyId: 'b2w2-fam-616',
    title: 'Shelmet',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 616, name: 'Shelmet', types: ['Bug'], era: 'unova' },
      { pokemonId: 617, name: 'Accelgor', types: ['Bug'], era: 'unova', evolvesFrom: 616, evolutionMethod: 'Troca por Karrablast' },
    ],
  },
  {
    familyId: 'b2w2-fam-585',
    title: 'Deerling',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 585, name: 'Deerling', types: ['Normal', 'Grass'], era: 'unova' },
      { pokemonId: 586, name: 'Sawsbuck', types: ['Normal', 'Grass'], era: 'unova', evolvesFrom: 585, evolutionMethod: 'Nv. 34' },
    ],
  },
  {
    familyId: 'b2w2-fam-590',
    title: 'Foongus',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 590, name: 'Foongus', types: ['Grass', 'Poison'], era: 'unova' },
      { pokemonId: 591, name: 'Amoonguss', types: ['Grass', 'Poison'], era: 'unova', evolvesFrom: 590, evolutionMethod: 'Nv. 39' },
    ],
  },
  {
    familyId: 'b2w2-fam-351',
    title: 'Castform',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 351, name: 'Castform', types: ['Normal'], era: 'hoenn' },
    ],
  },
  {
    familyId: 'b2w2-fam-299',
    title: 'Nosepass',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 299, name: 'Nosepass', types: ['Rock'], era: 'hoenn' },
      { pokemonId: 476, name: 'Probopass', types: ['Rock', 'Steel'], era: 'sinnoh', evolvesFrom: 299, evolutionMethod: 'Subir Nv. (Chargestone Cave)' },
    ],
  },
  {
    familyId: 'b2w2-fam-304',
    title: 'Aron',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 304, name: 'Aron', types: ['Steel', 'Rock'], era: 'hoenn' },
      { pokemonId: 305, name: 'Lairon', types: ['Steel', 'Rock'], era: 'hoenn', evolvesFrom: 304, evolutionMethod: 'Nv. 32' },
      { pokemonId: 306, name: 'Aggron', types: ['Steel', 'Rock'], era: 'hoenn', evolvesFrom: 305, evolutionMethod: 'Nv. 42' },
    ],
  },
  {
    familyId: 'b2w2-fam-343',
    title: 'Baltoy',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 343, name: 'Baltoy', types: ['Ground', 'Psychic'], era: 'hoenn' },
      { pokemonId: 344, name: 'Claydol', types: ['Ground', 'Psychic'], era: 'hoenn', evolvesFrom: 343, evolutionMethod: 'Nv. 36' },
    ],
  },
  {
    familyId: 'b2w2-fam-636',
    title: 'Larvesta',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 636, name: 'Larvesta', types: ['Bug', 'Fire'], era: 'unova' },
      { pokemonId: 637, name: 'Volcarona', types: ['Bug', 'Fire'], era: 'unova', evolvesFrom: 636, evolutionMethod: 'Nv. 59' },
    ],
  },
  {
    familyId: 'b2w2-fam-595',
    title: 'Joltik',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 595, name: 'Joltik', types: ['Bug', 'Electric'], era: 'unova' },
      { pokemonId: 596, name: 'Galvantula', types: ['Bug', 'Electric'], era: 'unova', evolvesFrom: 595, evolutionMethod: 'Nv. 36' },
    ],
  },
  {
    familyId: 'b2w2-fam-597',
    title: 'Ferroseed',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 597, name: 'Ferroseed', types: ['Grass', 'Steel'], era: 'unova' },
      { pokemonId: 598, name: 'Ferrothorn', types: ['Grass', 'Steel'], era: 'unova', evolvesFrom: 597, evolutionMethod: 'Nv. 40' },
    ],
  },
  {
    familyId: 'b2w2-fam-602',
    title: 'Tynamo',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 602, name: 'Tynamo', types: ['Electric'], era: 'unova' },
      { pokemonId: 603, name: 'Eelektrik', types: ['Electric'], era: 'unova', evolvesFrom: 602, evolutionMethod: 'Nv. 39' },
      { pokemonId: 604, name: 'Eelektross', types: ['Electric'], era: 'unova', evolvesFrom: 603, evolutionMethod: 'Thunder Stone' },
    ],
  },
  {
    familyId: 'b2w2-fam-592',
    title: 'Frillish',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 592, name: 'Frillish', types: ['Water', 'Ghost'], era: 'unova' },
      { pokemonId: 593, name: 'Jellicent', types: ['Water', 'Ghost'], era: 'unova', evolvesFrom: 592, evolutionMethod: 'Nv. 40' },
    ],
  },
  {
    familyId: 'b2w2-fam-594',
    title: 'Alomomola',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 594, name: 'Alomomola', types: ['Water'], era: 'unova' },
    ],
  },
  {
    familyId: 'b2w2-fam-610',
    title: 'Axew',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 610, name: 'Axew', types: ['Dragon'], era: 'unova' },
      { pokemonId: 611, name: 'Fraxure', types: ['Dragon'], era: 'unova', evolvesFrom: 610, evolutionMethod: 'Nv. 38' },
      { pokemonId: 612, name: 'Haxorus', types: ['Dragon'], era: 'unova', evolvesFrom: 611, evolutionMethod: 'Nv. 48' },
    ],
  },
  {
    familyId: 'b2w2-fam-335',
    title: 'Zangoose',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 335, name: 'Zangoose', types: ['Normal'], era: 'hoenn' },
    ],
  },
  {
    familyId: 'b2w2-fam-336',
    title: 'Seviper',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 336, name: 'Seviper', types: ['Poison'], era: 'hoenn' },
    ],
  },
  {
    familyId: 'b2w2-fam-605',
    title: 'Elgyem',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 605, name: 'Elgyem', types: ['Psychic'], era: 'unova' },
      { pokemonId: 606, name: 'Beheeyem', types: ['Psychic'], era: 'unova', evolvesFrom: 605, evolutionMethod: 'Nv. 42' },
    ],
  },
  {
    familyId: 'b2w2-fam-607',
    title: 'Litwick',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 607, name: 'Litwick', types: ['Ghost', 'Fire'], era: 'unova' },
      { pokemonId: 608, name: 'Lampent', types: ['Ghost', 'Fire'], era: 'unova', evolvesFrom: 607, evolutionMethod: 'Nv. 41' },
      { pokemonId: 609, name: 'Chandelure', types: ['Ghost', 'Fire'], era: 'unova', evolvesFrom: 608, evolutionMethod: 'Dusk Stone' },
    ],
  },
  {
    familyId: 'b2w2-fam-631',
    title: 'Heatmor',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 631, name: 'Heatmor', types: ['Fire'], era: 'unova' },
    ],
  },
  {
    familyId: 'b2w2-fam-632',
    title: 'Durant',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 632, name: 'Durant', types: ['Bug', 'Steel'], era: 'unova' },
    ],
  },
  {
    familyId: 'b2w2-fam-613',
    title: 'Cubchoo',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 613, name: 'Cubchoo', types: ['Ice'], era: 'unova' },
      { pokemonId: 614, name: 'Beartic', types: ['Ice'], era: 'unova', evolvesFrom: 613, evolutionMethod: 'Nv. 37' },
    ],
  },
  {
    familyId: 'b2w2-fam-615',
    title: 'Cryogonal',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 615, name: 'Cryogonal', types: ['Ice'], era: 'unova' },
    ],
  },
  {
    familyId: 'b2w2-fam-641',
    title: 'Tornadus',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 641, name: 'Tornadus', types: ['Flying'], era: 'unova' },
    ],
  },
  {
    familyId: 'b2w2-fam-642',
    title: 'Thundurus',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 642, name: 'Thundurus', types: ['Electric', 'Flying'], era: 'unova' },
    ],
  },
  {
    familyId: 'b2w2-fam-645',
    title: 'Landorus',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 645, name: 'Landorus', types: ['Ground', 'Flying'], era: 'unova' },
    ],
  },
  {
    familyId: 'b2w2-fam-451',
    title: 'Skorupi',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 451, name: 'Skorupi', types: ['Poison', 'Bug'], era: 'sinnoh' },
      { pokemonId: 452, name: 'Drapion', types: ['Poison', 'Dark'], era: 'sinnoh', evolvesFrom: 451, evolutionMethod: 'Nv. 40' },
    ],
  },
  {
    familyId: 'b2w2-fam-227',
    title: 'Skarmory',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 227, name: 'Skarmory', types: ['Steel', 'Flying'], era: 'johto' },
    ],
  },
  {
    familyId: 'b2w2-fam-322',
    title: 'Numel',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 322, name: 'Numel', types: ['Fire', 'Ground'], era: 'hoenn', exclusiveNote: { white2: 'Exclusivo de White 2 (Reversal Mountain)' } },
      { pokemonId: 323, name: 'Camerupt', types: ['Fire', 'Ground'], era: 'hoenn', evolvesFrom: 322, evolutionMethod: 'Nv. 33', exclusiveNote: { white2: 'Exclusivo de White 2 (Evolui de Numel)' } },
    ],
  },
  {
    familyId: 'b2w2-fam-325',
    title: 'Spoink',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 325, name: 'Spoink', types: ['Psychic'], era: 'hoenn', exclusiveNote: { black2: 'Exclusivo de Black 2 (Reversal Mountain)' } },
      { pokemonId: 326, name: 'Grumpig', types: ['Psychic'], era: 'hoenn', evolvesFrom: 325, evolutionMethod: 'Nv. 32', exclusiveNote: { black2: 'Exclusivo de Black 2 (Evolui de Spoink)' } },
    ],
  },
  {
    familyId: 'b2w2-fam-425',
    title: 'Drifloon',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 425, name: 'Drifloon', types: ['Ghost', 'Flying'], era: 'sinnoh' },
      { pokemonId: 426, name: 'Drifblim', types: ['Ghost', 'Flying'], era: 'sinnoh', evolvesFrom: 425, evolutionMethod: 'Nv. 28' },
    ],
  },
  {
    familyId: 'b2w2-fam-353',
    title: 'Shuppet',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 353, name: 'Shuppet', types: ['Ghost'], era: 'hoenn' },
      { pokemonId: 354, name: 'Banette', types: ['Ghost'], era: 'hoenn', evolvesFrom: 353, evolutionMethod: 'Nv. 37' },
    ],
  },
  {
    familyId: 'b2w2-fam-278',
    title: 'Wingull',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 278, name: 'Wingull', types: ['Water', 'Flying'], era: 'hoenn' },
      { pokemonId: 279, name: 'Pelipper', types: ['Water', 'Flying'], era: 'hoenn', evolvesFrom: 278, evolutionMethod: 'Nv. 25' },
    ],
  },
  {
    familyId: 'b2w2-fam-337',
    title: 'Lunatone',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 337, name: 'Lunatone', types: ['Rock', 'Psychic'], era: 'hoenn' },
    ],
  },
  {
    familyId: 'b2w2-fam-338',
    title: 'Solrock',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 338, name: 'Solrock', types: ['Rock', 'Psychic'], era: 'hoenn' },
    ],
  },
  {
    familyId: 'b2w2-fam-359',
    title: 'Absol',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 359, name: 'Absol', types: ['Dark'], era: 'hoenn' },
    ],
  },
  {
    familyId: 'b2w2-fam-114',
    title: 'Tangela',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 114, name: 'Tangela', types: ['Grass'], era: 'kanto' },
      { pokemonId: 465, name: 'Tangrowth', types: ['Grass'], era: 'sinnoh', evolvesFrom: 114, evolutionMethod: 'Subir Nv. (Ancient Power)' },
    ],
  },
  {
    familyId: 'b2w2-fam-619',
    title: 'Mienfoo',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 619, name: 'Mienfoo', types: ['Fighting'], era: 'unova' },
      { pokemonId: 620, name: 'Mienshao', types: ['Fighting'], era: 'unova', evolvesFrom: 619, evolutionMethod: 'Nv. 50' },
    ],
  },
  {
    familyId: 'b2w2-fam-207',
    title: 'Gligar',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 207, name: 'Gligar', types: ['Ground', 'Flying'], era: 'johto' },
      { pokemonId: 472, name: 'Gliscor', types: ['Ground', 'Flying'], era: 'sinnoh', evolvesFrom: 207, evolutionMethod: 'Subir Nv. (Razor Fang, noite)' },
    ],
  },
  {
    familyId: 'b2w2-fam-624',
    title: 'Pawniard',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 624, name: 'Pawniard', types: ['Dark', 'Steel'], era: 'unova' },
      { pokemonId: 625, name: 'Bisharp', types: ['Dark', 'Steel'], era: 'unova', evolvesFrom: 624, evolutionMethod: 'Nv. 52' },
    ],
  },
  {
    familyId: 'b2w2-fam-638',
    title: 'Cobalion',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 638, name: 'Cobalion', types: ['Steel', 'Fighting'], era: 'unova' },
    ],
  },
  {
    familyId: 'b2w2-fam-639',
    title: 'Terrakion',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 639, name: 'Terrakion', types: ['Rock', 'Fighting'], era: 'unova' },
    ],
  },
  {
    familyId: 'b2w2-fam-640',
    title: 'Virizion',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 640, name: 'Virizion', types: ['Grass', 'Fighting'], era: 'unova' },
    ],
  },
  {
    familyId: 'b2w2-fam-535',
    title: 'Tympole',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 535, name: 'Tympole', types: ['Water'], era: 'unova' },
      { pokemonId: 536, name: 'Palpitoad', types: ['Water', 'Ground'], era: 'unova', evolvesFrom: 535, evolutionMethod: 'Nv. 25' },
      { pokemonId: 537, name: 'Seismitoad', types: ['Water', 'Ground'], era: 'unova', evolvesFrom: 536, evolutionMethod: 'Nv. 36' },
    ],
  },
  {
    familyId: 'b2w2-fam-618',
    title: 'Stunfisk',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 618, name: 'Stunfisk', types: ['Ground', 'Electric'], era: 'unova' },
    ],
  },
  {
    familyId: 'b2w2-fam-213',
    title: 'Shuckle',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 213, name: 'Shuckle', types: ['Bug', 'Rock'], era: 'johto' },
    ],
  },
  {
    familyId: 'b2w2-fam-458',
    title: 'Mantyke',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 458, name: 'Mantyke', types: ['Water', 'Flying'], era: 'sinnoh' },
      { pokemonId: 226, name: 'Mantine', types: ['Water', 'Flying'], era: 'johto', evolvesFrom: 458, evolutionMethod: 'Subir Nv.' },
    ],
  },
  {
    familyId: 'b2w2-fam-223',
    title: 'Remoraid',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 223, name: 'Remoraid', types: ['Water'], era: 'johto' },
      { pokemonId: 224, name: 'Octillery', types: ['Water'], era: 'johto', evolvesFrom: 223, evolutionMethod: 'Nv. 25' },
    ],
  },
  {
    familyId: 'b2w2-fam-222',
    title: 'Corsola',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 222, name: 'Corsola', types: ['Water', 'Rock'], era: 'johto' },
    ],
  },
  {
    familyId: 'b2w2-fam-120',
    title: 'Staryu',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 120, name: 'Staryu', types: ['Water'], era: 'kanto' },
      { pokemonId: 121, name: 'Starmie', types: ['Water', 'Psychic'], era: 'kanto', evolvesFrom: 120, evolutionMethod: 'Water Stone' },
    ],
  },
  {
    familyId: 'b2w2-fam-320',
    title: 'Wailmer',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 320, name: 'Wailmer', types: ['Water'], era: 'hoenn' },
      { pokemonId: 321, name: 'Wailord', types: ['Water'], era: 'hoenn', evolvesFrom: 320, evolutionMethod: 'Nv. 40' },
    ],
  },
  {
    familyId: 'b2w2-fam-131',
    title: 'Lapras',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 131, name: 'Lapras', types: ['Water', 'Ice'], era: 'kanto' },
    ],
  },
  {
    familyId: 'b2w2-fam-363',
    title: 'Spheal',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 363, name: 'Spheal', types: ['Ice', 'Water'], era: 'hoenn' },
      { pokemonId: 364, name: 'Sealeo', types: ['Ice', 'Water'], era: 'hoenn', evolvesFrom: 363, evolutionMethod: 'Nv. 32' },
      { pokemonId: 365, name: 'Walrein', types: ['Ice', 'Water'], era: 'hoenn', evolvesFrom: 364, evolutionMethod: 'Nv. 44' },
    ],
  },
  {
    familyId: 'b2w2-fam-333',
    title: 'Swablu',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 333, name: 'Swablu', types: ['Normal', 'Flying'], era: 'hoenn' },
      { pokemonId: 334, name: 'Altaria', types: ['Dragon', 'Flying'], era: 'hoenn', evolvesFrom: 333, evolutionMethod: 'Nv. 35' },
    ],
  },
  {
    familyId: 'b2w2-fam-37',
    title: 'Vulpix',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 37, name: 'Vulpix', types: ['Fire'], era: 'kanto' },
      { pokemonId: 38, name: 'Ninetales', types: ['Fire'], era: 'kanto', evolvesFrom: 37, evolutionMethod: 'Fire Stone' },
    ],
  },
  {
    familyId: 'b2w2-fam-436',
    title: 'Bronzor',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 436, name: 'Bronzor', types: ['Steel', 'Psychic'], era: 'sinnoh' },
      { pokemonId: 437, name: 'Bronzong', types: ['Steel', 'Psychic'], era: 'sinnoh', evolvesFrom: 436, evolutionMethod: 'Nv. 33' },
    ],
  },
  {
    familyId: 'b2w2-fam-215',
    title: 'Sneasel',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 215, name: 'Sneasel', types: ['Dark', 'Ice'], era: 'johto' },
      { pokemonId: 461, name: 'Weavile', types: ['Dark', 'Ice'], era: 'sinnoh', evolvesFrom: 215, evolutionMethod: 'Subir Nv. (Razor Claw, noite)' },
    ],
  },
  {
    familyId: 'b2w2-fam-225',
    title: 'Delibird',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 225, name: 'Delibird', types: ['Ice', 'Flying'], era: 'johto' },
    ],
  },
  {
    familyId: 'b2w2-fam-582',
    title: 'Vanillite',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 582, name: 'Vanillite', types: ['Ice'], era: 'unova' },
      { pokemonId: 583, name: 'Vanillish', types: ['Ice'], era: 'unova', evolvesFrom: 582, evolutionMethod: 'Nv. 35' },
      { pokemonId: 584, name: 'Vanilluxe', types: ['Ice'], era: 'unova', evolvesFrom: 583, evolutionMethod: 'Nv. 47' },
    ],
  },
  {
    familyId: 'b2w2-fam-220',
    title: 'Swinub',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 220, name: 'Swinub', types: ['Ice', 'Ground'], era: 'johto' },
      { pokemonId: 221, name: 'Piloswine', types: ['Ice', 'Ground'], era: 'johto', evolvesFrom: 220, evolutionMethod: 'Nv. 33' },
      { pokemonId: 473, name: 'Mamoswine', types: ['Ice', 'Ground'], era: 'sinnoh', evolvesFrom: 221, evolutionMethod: 'Subir Nv. (Ancient Power)' },
    ],
  },
  {
    familyId: 'b2w2-fam-132',
    title: 'Ditto',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 132, name: 'Ditto', types: ['Normal'], era: 'kanto' },
    ],
  },
  {
    familyId: 'b2w2-fam-374',
    title: 'Beldum',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 374, name: 'Beldum', types: ['Steel', 'Psychic'], era: 'hoenn' },
      { pokemonId: 375, name: 'Metang', types: ['Steel', 'Psychic'], era: 'hoenn', evolvesFrom: 374, evolutionMethod: 'Nv. 20' },
      { pokemonId: 376, name: 'Metagross', types: ['Steel', 'Psychic'], era: 'hoenn', evolvesFrom: 375, evolutionMethod: 'Nv. 45' },
    ],
  },
  {
    familyId: 'b2w2-fam-86',
    title: 'Seel',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 86, name: 'Seel', types: ['Water'], era: 'kanto' },
      { pokemonId: 87, name: 'Dewgong', types: ['Water', 'Ice'], era: 'kanto', evolvesFrom: 86, evolutionMethod: 'Nv. 34' },
    ],
  },
  {
    familyId: 'b2w2-fam-538',
    title: 'Throh',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 538, name: 'Throh', types: ['Fighting'], era: 'unova' },
    ],
  },
  {
    familyId: 'b2w2-fam-539',
    title: 'Sawk',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 539, name: 'Sawk', types: ['Fighting'], era: 'unova' },
    ],
  },
  {
    familyId: 'b2w2-fam-626',
    title: 'Bouffalant',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 626, name: 'Bouffalant', types: ['Normal'], era: 'unova' },
    ],
  },
  {
    familyId: 'b2w2-fam-621',
    title: 'Druddigon',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 621, name: 'Druddigon', types: ['Dragon'], era: 'unova' },
    ],
  },
  {
    familyId: 'b2w2-fam-622',
    title: 'Golett',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 622, name: 'Golett', types: ['Ground', 'Ghost'], era: 'unova' },
      { pokemonId: 623, name: 'Golurk', types: ['Ground', 'Ghost'], era: 'unova', evolvesFrom: 622, evolutionMethod: 'Nv. 43' },
    ],
  },
  {
    familyId: 'b2w2-fam-633',
    title: 'Deino',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 633, name: 'Deino', types: ['Dark', 'Dragon'], era: 'unova' },
      { pokemonId: 634, name: 'Zweilous', types: ['Dark', 'Dragon'], era: 'unova', evolvesFrom: 633, evolutionMethod: 'Nv. 50' },
      { pokemonId: 635, name: 'Hydreigon', types: ['Dark', 'Dragon'], era: 'unova', evolvesFrom: 634, evolutionMethod: 'Nv. 64' },
    ],
  },
  {
    familyId: 'b2w2-fam-287',
    title: 'Slakoth',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 287, name: 'Slakoth', types: ['Normal'], era: 'hoenn' },
      { pokemonId: 288, name: 'Vigoroth', types: ['Normal'], era: 'hoenn', evolvesFrom: 287, evolutionMethod: 'Nv. 18' },
      { pokemonId: 289, name: 'Slaking', types: ['Normal'], era: 'hoenn', evolvesFrom: 288, evolutionMethod: 'Nv. 36' },
    ],
  },
  {
    familyId: 'b2w2-fam-341',
    title: 'Corphish',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 341, name: 'Corphish', types: ['Water'], era: 'hoenn' },
      { pokemonId: 342, name: 'Crawdaunt', types: ['Water', 'Dark'], era: 'hoenn', evolvesFrom: 341, evolutionMethod: 'Nv. 30' },
    ],
  },
  {
    familyId: 'b2w2-fam-174',
    title: 'Igglybuff',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 174, name: 'Igglybuff', types: ['Normal'], era: 'johto' },
      { pokemonId: 39, name: 'Jigglypuff', types: ['Normal'], era: 'kanto', evolvesFrom: 174, evolutionMethod: 'Amizade' },
      { pokemonId: 40, name: 'Wigglytuff', types: ['Normal'], era: 'kanto', evolvesFrom: 39, evolutionMethod: 'Moon Stone' },
    ],
  },
  {
    familyId: 'b2w2-fam-108',
    title: 'Lickitung',
    primaryEra: 'kanto',
    nodes: [
      { pokemonId: 108, name: 'Lickitung', types: ['Normal'], era: 'kanto' },
      { pokemonId: 463, name: 'Lickilicky', types: ['Normal'], era: 'sinnoh', evolvesFrom: 108, evolutionMethod: 'Subir Nv. (Rollout)' },
    ],
  },
  {
    familyId: 'b2w2-fam-193',
    title: 'Yanma',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 193, name: 'Yanma', types: ['Bug', 'Flying'], era: 'johto' },
      { pokemonId: 469, name: 'Yanmega', types: ['Bug', 'Flying'], era: 'sinnoh', evolvesFrom: 193, evolutionMethod: 'Subir Nv. (Ancient Power)' },
    ],
  },
  {
    familyId: 'b2w2-fam-357',
    title: 'Tropius',
    primaryEra: 'hoenn',
    nodes: [
      { pokemonId: 357, name: 'Tropius', types: ['Grass', 'Flying'], era: 'hoenn' },
    ],
  },
  {
    familyId: 'b2w2-fam-455',
    title: 'Carnivine',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 455, name: 'Carnivine', types: ['Grass'], era: 'sinnoh' },
    ],
  },
  {
    familyId: 'b2w2-fam-453',
    title: 'Croagunk',
    primaryEra: 'sinnoh',
    nodes: [
      { pokemonId: 453, name: 'Croagunk', types: ['Poison', 'Fighting'], era: 'sinnoh' },
      { pokemonId: 454, name: 'Toxicroak', types: ['Poison', 'Fighting'], era: 'sinnoh', evolvesFrom: 453, evolutionMethod: 'Nv. 37' },
    ],
  },
  {
    familyId: 'b2w2-fam-246',
    title: 'Larvitar',
    primaryEra: 'johto',
    nodes: [
      { pokemonId: 246, name: 'Larvitar', types: ['Rock', 'Ground'], era: 'johto' },
      { pokemonId: 247, name: 'Pupitar', types: ['Rock', 'Ground'], era: 'johto', evolvesFrom: 246, evolutionMethod: 'Nv. 30' },
      { pokemonId: 248, name: 'Tyranitar', types: ['Rock', 'Dark'], era: 'johto', evolvesFrom: 247, evolutionMethod: 'Nv. 55' },
    ],
  },
  {
    familyId: 'b2w2-fam-643',
    title: 'Reshiram',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 643, name: 'Reshiram', types: ['Dragon', 'Fire'], era: 'unova', exclusiveNote: { white2: 'Dragonspiral Tower (Nv. 70 pós-game em White 2)' } },
    ],
  },
  {
    familyId: 'b2w2-fam-644',
    title: 'Zekrom',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 644, name: 'Zekrom', types: ['Dragon', 'Electric'], era: 'unova', exclusiveNote: { black2: 'Dragonspiral Tower (Nv. 70 pós-game em Black 2)' } },
    ],
  },
  {
    familyId: 'b2w2-fam-646',
    title: 'Kyurem',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 646, name: 'Kyurem', types: ['Dragon', 'Ice'], era: 'unova', exclusiveNote: { black2: 'Giant Chasm (Nv. 70) · Funde com Zekrom', white2: 'Giant Chasm (Nv. 70) · Funde com Reshiram' } },
    ],
  },
  {
    familyId: 'b2w2-fam-647',
    title: 'Keldeo',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 647, name: 'Keldeo', types: ['Water', 'Fighting'], era: 'unova', exclusiveNote: { black2: 'Mítico (Evento)', white2: 'Mítico (Evento)' } },
    ],
  },
  {
    familyId: 'b2w2-fam-648',
    title: 'Meloetta',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 648, name: 'Meloetta', types: ['Normal', 'Psychic'], era: 'unova', exclusiveNote: { black2: 'Mítico (Evento)', white2: 'Mítico (Evento)' } },
    ],
  },
  {
    familyId: 'b2w2-fam-649',
    title: 'Genesect',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 649, name: 'Genesect', types: ['Bug', 'Steel'], era: 'unova', exclusiveNote: { black2: 'Mítico (Evento)', white2: 'Mítico (Evento)' } },
    ],
  },
];
