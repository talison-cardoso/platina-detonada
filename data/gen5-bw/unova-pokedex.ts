import { PokedexFamily } from '@/data/pokedex-data';

export const UNOVA_POKEDEX_FAMILIES: PokedexFamily[] = [
  {
    familyId: 'unova-fam-494',
    title: 'Victini',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 494, name: 'Victini', types: ['Psychic', 'Fire'], era: 'unova', exclusiveNote: { black: 'Evento Liberty Garden', white: 'Evento Liberty Garden' } },
    ],
  },
  {
    familyId: 'unova-fam-495',
    title: 'Snivy',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 495, name: 'Snivy', types: ['Grass'], era: 'unova' },
      { pokemonId: 496, name: 'Servine', types: ['Grass'], era: 'unova', evolvesFrom: 495, evolutionMethod: 'Nv. 17' },
      { pokemonId: 497, name: 'Serperior', types: ['Grass'], era: 'unova', evolvesFrom: 496, evolutionMethod: 'Nv. 36' },
    ],
  },
  {
    familyId: 'unova-fam-498',
    title: 'Tepig',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 498, name: 'Tepig', types: ['Fire'], era: 'unova' },
      { pokemonId: 499, name: 'Pignite', types: ['Fire', 'Fighting'], era: 'unova', evolvesFrom: 498, evolutionMethod: 'Nv. 17' },
      { pokemonId: 500, name: 'Emboar', types: ['Fire', 'Fighting'], era: 'unova', evolvesFrom: 499, evolutionMethod: 'Nv. 36' },
    ],
  },
  {
    familyId: 'unova-fam-501',
    title: 'Oshawott',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 501, name: 'Oshawott', types: ['Water'], era: 'unova' },
      { pokemonId: 502, name: 'Dewott', types: ['Water'], era: 'unova', evolvesFrom: 501, evolutionMethod: 'Nv. 17' },
      { pokemonId: 503, name: 'Samurott', types: ['Water'], era: 'unova', evolvesFrom: 502, evolutionMethod: 'Nv. 36' },
    ],
  },
  {
    familyId: 'unova-fam-504',
    title: 'Patrat',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 504, name: 'Patrat', types: ['Normal'], era: 'unova' },
      { pokemonId: 505, name: 'Watchog', types: ['Normal'], era: 'unova', evolvesFrom: 504, evolutionMethod: 'Nv. 20' },
    ],
  },
  {
    familyId: 'unova-fam-506',
    title: 'Lillipup',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 506, name: 'Lillipup', types: ['Normal'], era: 'unova' },
      { pokemonId: 507, name: 'Herdier', types: ['Normal'], era: 'unova', evolvesFrom: 506, evolutionMethod: 'Nv. 16' },
      { pokemonId: 508, name: 'Stoutland', types: ['Normal'], era: 'unova', evolvesFrom: 507, evolutionMethod: 'Nv. 32' },
    ],
  },
  {
    familyId: 'unova-fam-509',
    title: 'Purrloin',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 509, name: 'Purrloin', types: ['Dark'], era: 'unova' },
      { pokemonId: 510, name: 'Liepard', types: ['Dark'], era: 'unova', evolvesFrom: 509, evolutionMethod: 'Nv. 20' },
    ],
  },
  {
    familyId: 'unova-fam-511',
    title: 'Pansage',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 511, name: 'Pansage', types: ['Grass'], era: 'unova' },
      { pokemonId: 512, name: 'Simisage', types: ['Grass'], era: 'unova', evolvesFrom: 511, evolutionMethod: 'Leaf Stone' },
    ],
  },
  {
    familyId: 'unova-fam-513',
    title: 'Pansear',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 513, name: 'Pansear', types: ['Fire'], era: 'unova' },
      { pokemonId: 514, name: 'Simisear', types: ['Fire'], era: 'unova', evolvesFrom: 513, evolutionMethod: 'Fire Stone' },
    ],
  },
  {
    familyId: 'unova-fam-515',
    title: 'Panpour',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 515, name: 'Panpour', types: ['Water'], era: 'unova' },
      { pokemonId: 516, name: 'Simipour', types: ['Water'], era: 'unova', evolvesFrom: 515, evolutionMethod: 'Water Stone' },
    ],
  },
  {
    familyId: 'unova-fam-517',
    title: 'Munna',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 517, name: 'Munna', types: ['Psychic'], era: 'unova' },
      { pokemonId: 518, name: 'Musharna', types: ['Psychic'], era: 'unova', evolvesFrom: 517, evolutionMethod: 'Moon Stone' },
    ],
  },
  {
    familyId: 'unova-fam-519',
    title: 'Pidove',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 519, name: 'Pidove', types: ['Normal', 'Flying'], era: 'unova' },
      { pokemonId: 520, name: 'Tranquill', types: ['Normal', 'Flying'], era: 'unova', evolvesFrom: 519, evolutionMethod: 'Nv. 21' },
      { pokemonId: 521, name: 'Unfezant', types: ['Normal', 'Flying'], era: 'unova', evolvesFrom: 520, evolutionMethod: 'Nv. 32' },
    ],
  },
  {
    familyId: 'unova-fam-522',
    title: 'Blitzle',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 522, name: 'Blitzle', types: ['Electric'], era: 'unova' },
      { pokemonId: 523, name: 'Zebstrika', types: ['Electric'], era: 'unova', evolvesFrom: 522, evolutionMethod: 'Nv. 27' },
    ],
  },
  {
    familyId: 'unova-fam-524',
    title: 'Roggenrola',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 524, name: 'Roggenrola', types: ['Rock'], era: 'unova' },
      { pokemonId: 525, name: 'Boldore', types: ['Rock'], era: 'unova', evolvesFrom: 524, evolutionMethod: 'Nv. 25' },
      { pokemonId: 526, name: 'Gigalith', types: ['Rock'], era: 'unova', evolvesFrom: 525, evolutionMethod: 'Troca (Boldore)' },
    ],
  },
  {
    familyId: 'unova-fam-527',
    title: 'Woobat',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 527, name: 'Woobat', types: ['Psychic', 'Flying'], era: 'unova' },
      { pokemonId: 528, name: 'Swoobat', types: ['Psychic', 'Flying'], era: 'unova', evolvesFrom: 527, evolutionMethod: 'Amizade' },
    ],
  },
  {
    familyId: 'unova-fam-529',
    title: 'Drilbur',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 529, name: 'Drilbur', types: ['Ground'], era: 'unova' },
      { pokemonId: 530, name: 'Excadrill', types: ['Ground', 'Steel'], era: 'unova', evolvesFrom: 529, evolutionMethod: 'Nv. 31' },
    ],
  },
  {
    familyId: 'unova-fam-531',
    title: 'Audino',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 531, name: 'Audino', types: ['Normal'], era: 'unova' },
    ],
  },
  {
    familyId: 'unova-fam-532',
    title: 'Timburr',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 532, name: 'Timburr', types: ['Fighting'], era: 'unova' },
      { pokemonId: 533, name: 'Gurdurr', types: ['Fighting'], era: 'unova', evolvesFrom: 532, evolutionMethod: 'Nv. 25' },
      { pokemonId: 534, name: 'Conkeldurr', types: ['Fighting'], era: 'unova', evolvesFrom: 533, evolutionMethod: 'Troca (Gurdurr)' },
    ],
  },
  {
    familyId: 'unova-fam-535',
    title: 'Tympole',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 535, name: 'Tympole', types: ['Water'], era: 'unova' },
      { pokemonId: 536, name: 'Palpitoad', types: ['Water', 'Ground'], era: 'unova', evolvesFrom: 535, evolutionMethod: 'Nv. 25' },
      { pokemonId: 537, name: 'Seismitoad', types: ['Water', 'Ground'], era: 'unova', evolvesFrom: 536, evolutionMethod: 'Nv. 36' },
    ],
  },
  {
    familyId: 'unova-fam-538',
    title: 'Throh',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 538, name: 'Throh', types: ['Fighting'], era: 'unova' },
    ],
  },
  {
    familyId: 'unova-fam-539',
    title: 'Sawk',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 539, name: 'Sawk', types: ['Fighting'], era: 'unova' },
    ],
  },
  {
    familyId: 'unova-fam-540',
    title: 'Sewaddle',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 540, name: 'Sewaddle', types: ['Bug', 'Grass'], era: 'unova' },
      { pokemonId: 541, name: 'Swadloon', types: ['Bug', 'Grass'], era: 'unova', evolvesFrom: 540, evolutionMethod: 'Nv. 20' },
      { pokemonId: 542, name: 'Leavanny', types: ['Bug', 'Grass'], era: 'unova', evolvesFrom: 541, evolutionMethod: 'Amizade' },
    ],
  },
  {
    familyId: 'unova-fam-543',
    title: 'Venipede',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 543, name: 'Venipede', types: ['Bug', 'Poison'], era: 'unova' },
      { pokemonId: 544, name: 'Whirlipede', types: ['Bug', 'Poison'], era: 'unova', evolvesFrom: 543, evolutionMethod: 'Nv. 22' },
      { pokemonId: 545, name: 'Scolipede', types: ['Bug', 'Poison'], era: 'unova', evolvesFrom: 544, evolutionMethod: 'Nv. 30' },
    ],
  },
  {
    familyId: 'unova-fam-546',
    title: 'Cottonee',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 546, name: 'Cottonee', types: ['Grass'], era: 'unova', exclusiveNote: { black: 'Exclusivo Black (troca em Nacrene)', white: 'Troca interna em Nacrene (Petilil)' } },
      { pokemonId: 547, name: 'Whimsicott', types: ['Grass'], era: 'unova', evolvesFrom: 546, evolutionMethod: 'Sun Stone', exclusiveNote: { black: 'Exclusivo Black (Sun Stone)', white: 'Evolui de Cottonee (troca)' } },
    ],
  },
  {
    familyId: 'unova-fam-548',
    title: 'Petilil',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 548, name: 'Petilil', types: ['Grass'], era: 'unova', exclusiveNote: { black: 'Troca interna em Nacrene (Cottonee)', white: 'Exclusivo White (troca em Nacrene)' } },
      { pokemonId: 549, name: 'Lilligant', types: ['Grass'], era: 'unova', evolvesFrom: 548, evolutionMethod: 'Sun Stone', exclusiveNote: { black: 'Evolui de Petilil (troca)', white: 'Exclusivo White (Sun Stone)' } },
    ],
  },
  {
    familyId: 'unova-fam-550',
    title: 'Basculin',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 550, name: 'Basculin', types: ['Water'], era: 'unova' },
    ],
  },
  {
    familyId: 'unova-fam-551',
    title: 'Sandile',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 551, name: 'Sandile', types: ['Ground', 'Dark'], era: 'unova' },
      { pokemonId: 552, name: 'Krokorok', types: ['Ground', 'Dark'], era: 'unova', evolvesFrom: 551, evolutionMethod: 'Nv. 29' },
      { pokemonId: 553, name: 'Krookodile', types: ['Ground', 'Dark'], era: 'unova', evolvesFrom: 552, evolutionMethod: 'Nv. 40' },
    ],
  },
  {
    familyId: 'unova-fam-554',
    title: 'Darumaka',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 554, name: 'Darumaka', types: ['Fire'], era: 'unova' },
      { pokemonId: 555, name: 'Darmanitan', types: ['Fire'], era: 'unova', evolvesFrom: 554, evolutionMethod: 'Nv. 35' },
    ],
  },
  {
    familyId: 'unova-fam-556',
    title: 'Maractus',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 556, name: 'Maractus', types: ['Grass'], era: 'unova' },
    ],
  },
  {
    familyId: 'unova-fam-557',
    title: 'Dwebble',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 557, name: 'Dwebble', types: ['Bug', 'Rock'], era: 'unova' },
      { pokemonId: 558, name: 'Crustle', types: ['Bug', 'Rock'], era: 'unova', evolvesFrom: 557, evolutionMethod: 'Nv. 34' },
    ],
  },
  {
    familyId: 'unova-fam-559',
    title: 'Scraggy',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 559, name: 'Scraggy', types: ['Dark', 'Fighting'], era: 'unova' },
      { pokemonId: 560, name: 'Scrafty', types: ['Dark', 'Fighting'], era: 'unova', evolvesFrom: 559, evolutionMethod: 'Nv. 39' },
    ],
  },
  {
    familyId: 'unova-fam-561',
    title: 'Sigilyph',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 561, name: 'Sigilyph', types: ['Psychic', 'Flying'], era: 'unova' },
    ],
  },
  {
    familyId: 'unova-fam-562',
    title: 'Yamask',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 562, name: 'Yamask', types: ['Ghost'], era: 'unova' },
      { pokemonId: 563, name: 'Cofagrigus', types: ['Ghost'], era: 'unova', evolvesFrom: 562, evolutionMethod: 'Nv. 34' },
    ],
  },
  {
    familyId: 'unova-fam-564',
    title: 'Tirtouga',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 564, name: 'Tirtouga', types: ['Water', 'Rock'], era: 'unova' },
      { pokemonId: 565, name: 'Carracosta', types: ['Water', 'Rock'], era: 'unova', evolvesFrom: 564, evolutionMethod: 'Nv. 37' },
    ],
  },
  {
    familyId: 'unova-fam-566',
    title: 'Archen',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 566, name: 'Archen', types: ['Rock', 'Flying'], era: 'unova' },
      { pokemonId: 567, name: 'Archeops', types: ['Rock', 'Flying'], era: 'unova', evolvesFrom: 566, evolutionMethod: 'Nv. 37' },
    ],
  },
  {
    familyId: 'unova-fam-568',
    title: 'Trubbish',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 568, name: 'Trubbish', types: ['Poison'], era: 'unova' },
      { pokemonId: 569, name: 'Garbodor', types: ['Poison'], era: 'unova', evolvesFrom: 568, evolutionMethod: 'Nv. 36' },
    ],
  },
  {
    familyId: 'unova-fam-570',
    title: 'Zorua',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 570, name: 'Zorua', types: ['Dark'], era: 'unova' },
      { pokemonId: 571, name: 'Zoroark', types: ['Dark'], era: 'unova', evolvesFrom: 570, evolutionMethod: 'Nv. 30' },
    ],
  },
  {
    familyId: 'unova-fam-572',
    title: 'Minccino',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 572, name: 'Minccino', types: ['Normal'], era: 'unova' },
      { pokemonId: 573, name: 'Cinccino', types: ['Normal'], era: 'unova', evolvesFrom: 572, evolutionMethod: 'Shiny Stone' },
    ],
  },
  {
    familyId: 'unova-fam-574',
    title: 'Gothita',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 574, name: 'Gothita', types: ['Psychic'], era: 'unova', exclusiveNote: { black: 'Exclusivo Black (Rotas 5/9/16)', white: 'Só troca (Black)' } },
      { pokemonId: 575, name: 'Gothorita', types: ['Psychic'], era: 'unova', evolvesFrom: 574, evolutionMethod: 'Nv. 32', exclusiveNote: { black: 'Exclusivo Black', white: 'Só troca (Black)' } },
      { pokemonId: 576, name: 'Gothitelle', types: ['Psychic'], era: 'unova', evolvesFrom: 575, evolutionMethod: 'Nv. 41', exclusiveNote: { black: 'Exclusivo Black', white: 'Só troca (Black)' } },
    ],
  },
  {
    familyId: 'unova-fam-577',
    title: 'Solosis',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 577, name: 'Solosis', types: ['Psychic'], era: 'unova', exclusiveNote: { black: 'Só troca (White)', white: 'Exclusivo White (Rotas 5/9/16)' } },
      { pokemonId: 578, name: 'Duosion', types: ['Psychic'], era: 'unova', evolvesFrom: 577, evolutionMethod: 'Nv. 32', exclusiveNote: { black: 'Só troca (White)', white: 'Exclusivo White' } },
      { pokemonId: 579, name: 'Reuniclus', types: ['Psychic'], era: 'unova', evolvesFrom: 578, evolutionMethod: 'Nv. 41', exclusiveNote: { black: 'Só troca (White)', white: 'Exclusivo White' } },
    ],
  },
  {
    familyId: 'unova-fam-580',
    title: 'Ducklett',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 580, name: 'Ducklett', types: ['Water', 'Flying'], era: 'unova' },
      { pokemonId: 581, name: 'Swanna', types: ['Water', 'Flying'], era: 'unova', evolvesFrom: 580, evolutionMethod: 'Nv. 35' },
    ],
  },
  {
    familyId: 'unova-fam-582',
    title: 'Vanillite',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 582, name: 'Vanillite', types: ['Ice'], era: 'unova' },
      { pokemonId: 583, name: 'Vanillish', types: ['Ice'], era: 'unova', evolvesFrom: 582, evolutionMethod: 'Nv. 35' },
      { pokemonId: 584, name: 'Vanilluxe', types: ['Ice'], era: 'unova', evolvesFrom: 583, evolutionMethod: 'Nv. 47' },
    ],
  },
  {
    familyId: 'unova-fam-585',
    title: 'Deerling',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 585, name: 'Deerling', types: ['Normal', 'Grass'], era: 'unova' },
      { pokemonId: 586, name: 'Sawsbuck', types: ['Normal', 'Grass'], era: 'unova', evolvesFrom: 585, evolutionMethod: 'Nv. 34' },
    ],
  },
  {
    familyId: 'unova-fam-587',
    title: 'Emolga',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 587, name: 'Emolga', types: ['Electric', 'Flying'], era: 'unova' },
    ],
  },
  {
    familyId: 'unova-fam-588',
    title: 'Karrablast',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 588, name: 'Karrablast', types: ['Bug'], era: 'unova' },
      { pokemonId: 589, name: 'Escavalier', types: ['Bug', 'Steel'], era: 'unova', evolvesFrom: 588, evolutionMethod: 'Troca por Shelmet' },
    ],
  },
  {
    familyId: 'unova-fam-590',
    title: 'Foongus',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 590, name: 'Foongus', types: ['Grass', 'Poison'], era: 'unova' },
      { pokemonId: 591, name: 'Amoonguss', types: ['Grass', 'Poison'], era: 'unova', evolvesFrom: 590, evolutionMethod: 'Nv. 39' },
    ],
  },
  {
    familyId: 'unova-fam-592',
    title: 'Frillish',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 592, name: 'Frillish', types: ['Water', 'Ghost'], era: 'unova' },
      { pokemonId: 593, name: 'Jellicent', types: ['Water', 'Ghost'], era: 'unova', evolvesFrom: 592, evolutionMethod: 'Nv. 40' },
    ],
  },
  {
    familyId: 'unova-fam-594',
    title: 'Alomomola',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 594, name: 'Alomomola', types: ['Water'], era: 'unova' },
    ],
  },
  {
    familyId: 'unova-fam-595',
    title: 'Joltik',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 595, name: 'Joltik', types: ['Bug', 'Electric'], era: 'unova' },
      { pokemonId: 596, name: 'Galvantula', types: ['Bug', 'Electric'], era: 'unova', evolvesFrom: 595, evolutionMethod: 'Nv. 36' },
    ],
  },
  {
    familyId: 'unova-fam-597',
    title: 'Ferroseed',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 597, name: 'Ferroseed', types: ['Grass', 'Steel'], era: 'unova' },
      { pokemonId: 598, name: 'Ferrothorn', types: ['Grass', 'Steel'], era: 'unova', evolvesFrom: 597, evolutionMethod: 'Nv. 40' },
    ],
  },
  {
    familyId: 'unova-fam-599',
    title: 'Klink',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 599, name: 'Klink', types: ['Steel'], era: 'unova' },
      { pokemonId: 600, name: 'Klang', types: ['Steel'], era: 'unova', evolvesFrom: 599, evolutionMethod: 'Nv. 38' },
      { pokemonId: 601, name: 'Klinklang', types: ['Steel'], era: 'unova', evolvesFrom: 600, evolutionMethod: 'Nv. 49' },
    ],
  },
  {
    familyId: 'unova-fam-602',
    title: 'Tynamo',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 602, name: 'Tynamo', types: ['Electric'], era: 'unova' },
      { pokemonId: 603, name: 'Eelektrik', types: ['Electric'], era: 'unova', evolvesFrom: 602, evolutionMethod: 'Nv. 39' },
      { pokemonId: 604, name: 'Eelektross', types: ['Electric'], era: 'unova', evolvesFrom: 603, evolutionMethod: 'Thunder Stone' },
    ],
  },
  {
    familyId: 'unova-fam-605',
    title: 'Elgyem',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 605, name: 'Elgyem', types: ['Psychic'], era: 'unova' },
      { pokemonId: 606, name: 'Beheeyem', types: ['Psychic'], era: 'unova', evolvesFrom: 605, evolutionMethod: 'Nv. 42' },
    ],
  },
  {
    familyId: 'unova-fam-607',
    title: 'Litwick',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 607, name: 'Litwick', types: ['Ghost', 'Fire'], era: 'unova' },
      { pokemonId: 608, name: 'Lampent', types: ['Ghost', 'Fire'], era: 'unova', evolvesFrom: 607, evolutionMethod: 'Nv. 41' },
      { pokemonId: 609, name: 'Chandelure', types: ['Ghost', 'Fire'], era: 'unova', evolvesFrom: 608, evolutionMethod: 'Dusk Stone' },
    ],
  },
  {
    familyId: 'unova-fam-610',
    title: 'Axew',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 610, name: 'Axew', types: ['Dragon'], era: 'unova' },
      { pokemonId: 611, name: 'Fraxure', types: ['Dragon'], era: 'unova', evolvesFrom: 610, evolutionMethod: 'Nv. 38' },
      { pokemonId: 612, name: 'Haxorus', types: ['Dragon'], era: 'unova', evolvesFrom: 611, evolutionMethod: 'Nv. 48' },
    ],
  },
  {
    familyId: 'unova-fam-613',
    title: 'Cubchoo',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 613, name: 'Cubchoo', types: ['Ice'], era: 'unova' },
      { pokemonId: 614, name: 'Beartic', types: ['Ice'], era: 'unova', evolvesFrom: 613, evolutionMethod: 'Nv. 37' },
    ],
  },
  {
    familyId: 'unova-fam-615',
    title: 'Cryogonal',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 615, name: 'Cryogonal', types: ['Ice'], era: 'unova' },
    ],
  },
  {
    familyId: 'unova-fam-616',
    title: 'Shelmet',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 616, name: 'Shelmet', types: ['Bug'], era: 'unova' },
      { pokemonId: 617, name: 'Accelgor', types: ['Bug'], era: 'unova', evolvesFrom: 616, evolutionMethod: 'Troca por Karrablast' },
    ],
  },
  {
    familyId: 'unova-fam-618',
    title: 'Stunfisk',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 618, name: 'Stunfisk', types: ['Ground', 'Electric'], era: 'unova' },
    ],
  },
  {
    familyId: 'unova-fam-619',
    title: 'Mienfoo',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 619, name: 'Mienfoo', types: ['Fighting'], era: 'unova' },
      { pokemonId: 620, name: 'Mienshao', types: ['Fighting'], era: 'unova', evolvesFrom: 619, evolutionMethod: 'Nv. 50' },
    ],
  },
  {
    familyId: 'unova-fam-621',
    title: 'Druddigon',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 621, name: 'Druddigon', types: ['Dragon'], era: 'unova' },
    ],
  },
  {
    familyId: 'unova-fam-622',
    title: 'Golett',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 622, name: 'Golett', types: ['Ground', 'Ghost'], era: 'unova' },
      { pokemonId: 623, name: 'Golurk', types: ['Ground', 'Ghost'], era: 'unova', evolvesFrom: 622, evolutionMethod: 'Nv. 43' },
    ],
  },
  {
    familyId: 'unova-fam-624',
    title: 'Pawniard',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 624, name: 'Pawniard', types: ['Dark', 'Steel'], era: 'unova' },
      { pokemonId: 625, name: 'Bisharp', types: ['Dark', 'Steel'], era: 'unova', evolvesFrom: 624, evolutionMethod: 'Nv. 52' },
    ],
  },
  {
    familyId: 'unova-fam-626',
    title: 'Bouffalant',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 626, name: 'Bouffalant', types: ['Normal'], era: 'unova' },
    ],
  },
  {
    familyId: 'unova-fam-627',
    title: 'Rufflet',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 627, name: 'Rufflet', types: ['Normal', 'Flying'], era: 'unova', exclusiveNote: { black: 'Só troca (White)', white: 'Exclusivo White (Rota 10/VR)' } },
      { pokemonId: 628, name: 'Braviary', types: ['Normal', 'Flying'], era: 'unova', evolvesFrom: 627, evolutionMethod: 'Nv. 54', exclusiveNote: { black: 'Só troca (White)', white: 'Exclusivo White' } },
    ],
  },
  {
    familyId: 'unova-fam-629',
    title: 'Vullaby',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 629, name: 'Vullaby', types: ['Dark', 'Flying'], era: 'unova', exclusiveNote: { black: 'Exclusivo Black (Rota 10/VR)', white: 'Só troca (Black)' } },
      { pokemonId: 630, name: 'Mandibuzz', types: ['Dark', 'Flying'], era: 'unova', evolvesFrom: 629, evolutionMethod: 'Nv. 54', exclusiveNote: { black: 'Exclusivo Black', white: 'Só troca (Black)' } },
    ],
  },
  {
    familyId: 'unova-fam-631',
    title: 'Heatmor',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 631, name: 'Heatmor', types: ['Fire'], era: 'unova' },
    ],
  },
  {
    familyId: 'unova-fam-632',
    title: 'Durant',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 632, name: 'Durant', types: ['Bug', 'Steel'], era: 'unova' },
    ],
  },
  {
    familyId: 'unova-fam-633',
    title: 'Deino',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 633, name: 'Deino', types: ['Dark', 'Dragon'], era: 'unova' },
      { pokemonId: 634, name: 'Zweilous', types: ['Dark', 'Dragon'], era: 'unova', evolvesFrom: 633, evolutionMethod: 'Nv. 50' },
      { pokemonId: 635, name: 'Hydreigon', types: ['Dark', 'Dragon'], era: 'unova', evolvesFrom: 634, evolutionMethod: 'Nv. 64' },
    ],
  },
  {
    familyId: 'unova-fam-636',
    title: 'Larvesta',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 636, name: 'Larvesta', types: ['Bug', 'Fire'], era: 'unova' },
      { pokemonId: 637, name: 'Volcarona', types: ['Bug', 'Fire'], era: 'unova', evolvesFrom: 636, evolutionMethod: 'Nv. 59' },
    ],
  },
  {
    familyId: 'unova-fam-638',
    title: 'Cobalion',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 638, name: 'Cobalion', types: ['Steel', 'Fighting'], era: 'unova' },
    ],
  },
  {
    familyId: 'unova-fam-639',
    title: 'Terrakion',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 639, name: 'Terrakion', types: ['Rock', 'Fighting'], era: 'unova' },
    ],
  },
  {
    familyId: 'unova-fam-640',
    title: 'Virizion',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 640, name: 'Virizion', types: ['Grass', 'Fighting'], era: 'unova' },
    ],
  },
  {
    familyId: 'unova-fam-641',
    title: 'Tornadus',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 641, name: 'Tornadus', types: ['Flying'], era: 'unova', exclusiveNote: { black: 'Errante exclusivo Black', white: 'Só troca (Black)' } },
    ],
  },
  {
    familyId: 'unova-fam-642',
    title: 'Thundurus',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 642, name: 'Thundurus', types: ['Electric', 'Flying'], era: 'unova', exclusiveNote: { black: 'Só troca (White)', white: 'Errante exclusivo White' } },
    ],
  },
  {
    familyId: 'unova-fam-643',
    title: 'Reshiram',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 643, name: 'Reshiram', types: ['Dragon', 'Fire'], era: 'unova', exclusiveNote: { black: 'Mascote Castelo de N', white: 'Só troca (Black)' } },
    ],
  },
  {
    familyId: 'unova-fam-644',
    title: 'Zekrom',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 644, name: 'Zekrom', types: ['Dragon', 'Electric'], era: 'unova', exclusiveNote: { black: 'Só troca (White)', white: 'Mascote Castelo de N' } },
    ],
  },
  {
    familyId: 'unova-fam-645',
    title: 'Landorus',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 645, name: 'Landorus', types: ['Ground', 'Flying'], era: 'unova', exclusiveNote: { black: 'Requer Tornadus + Thundurus', white: 'Requer Tornadus + Thundurus' } },
    ],
  },
  {
    familyId: 'unova-fam-646',
    title: 'Kyurem',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 646, name: 'Kyurem', types: ['Dragon', 'Ice'], era: 'unova' },
    ],
  },
  {
    familyId: 'unova-fam-647',
    title: 'Keldeo',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 647, name: 'Keldeo', types: ['Water', 'Fighting'], era: 'unova', exclusiveNote: { black: 'Evento Mítico', white: 'Evento Mítico' } },
    ],
  },
  {
    familyId: 'unova-fam-648',
    title: 'Meloetta',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 648, name: 'Meloetta', types: ['Normal', 'Psychic'], era: 'unova', exclusiveNote: { black: 'Evento Mítico', white: 'Evento Mítico' } },
    ],
  },
  {
    familyId: 'unova-fam-649',
    title: 'Genesect',
    primaryEra: 'unova',
    nodes: [
      { pokemonId: 649, name: 'Genesect', types: ['Bug', 'Steel'], era: 'unova', exclusiveNote: { black: 'Evento Mítico', white: 'Evento Mítico' } },
    ],
  },
];
