// Rotas das demais regioes, mesmo padrao de link externo.
const B = 'https://bulbapedia.bulbagarden.net/wiki/';
const routes = (region: string, from: number, to: number) =>
  Object.fromEntries(
    Array.from({ length: to - from + 1 }, (_, i) => from + i).map((n) => [
      `route-${n}`,
      { name: `Route ${n}`, url: `${B}${region}_Route_${n}` },
    ]),
  );

export const routeReferenceLinks: Record<string, Record<string, { name: string; url: string }>> = {
  johto: routes('Johto', 26, 48),
  hoenn: routes('Hoenn', 101, 134),
  sinnoh: routes('Sinnoh', 201, 230),
  unova: routes('Unova', 1, 23),
  kalos: routes('Kalos', 1, 22),
  alola: routes('Alola', 1, 17),
  galar: routes('Galar', 1, 10),
};
// Locais especiais que existem como nos nos mapas do repo (data/region-maps),
// com os ids exatos de la. Mesmo padrao de link externo.
const loc = (name: string, page: string) => ({ name, url: B + page });

export const specialReferenceLinks: Record<string, Record<string, { name: string; url: string }>> = {
  johto: {
    'union-cave': loc('Union Cave', 'Union_Cave'),
    'ilex-forest': loc('Ilex Forest', 'Ilex_Forest'),
    'national-park': loc('National Park', 'National_Park'),
    'whirl-islands': loc('Whirl Islands', 'Whirl_Islands'),
    'lake-of-rage': loc('Lake of Rage', 'Lake_of_Rage'),
    'ice-path': loc('Ice Path', 'Ice_Path'),
    'dark-cave': loc('Dark Cave', 'Dark_Cave'),
    'mt-silver': loc('Mt. Silver', 'Mt._Silver'),
    'indigo-plateau': loc('Indigo Plateau', 'Indigo_Plateau'),
  },
  hoenn: {
    'meteor-falls': loc('Meteor Falls', 'Meteor_Falls'),
    'mt-chimney': loc('Mt. Chimney', 'Mt._Chimney'),
    'ever-grande': loc('Ever Grande City', 'Ever_Grande_City'),
    'battle-frontier': loc('Battle Frontier', 'Battle_Frontier_(Generation_III)'),
  },
  sinnoh: {
    'mt-coronet': loc('Mt. Coronet', 'Mt._Coronet'),
    'sinnoh-league': loc('Pokémon League (Sinnoh)', 'Pok%C3%A9mon_League_(Sinnoh)'),
    'battle-zone': loc('Battle Zone', 'Battle_Zone'),
  },
  unova: {
    'desert-resort': loc('Desert Resort', 'Desert_Resort'),
    'unova-league': loc('Pokémon League (Unova)', 'Pok%C3%A9mon_League_(Unova)'),
    'giant-chasm': loc('Giant Chasm', 'Giant_Chasm'),
  },
  kalos: {
    'santalune-forest': loc('Santalune Forest', 'Santalune_Forest'),
    'kalos-power-plant': loc('Kalos Power Plant', 'Kalos_Power_Plant'),
    'frost-cavern': loc('Frost Cavern', 'Frost_Cavern'),
    'terminus-cave': loc('Terminus Cave', 'Terminus_Cave'),
    'kalos-league': loc('Pokémon League (Kalos)', 'Pok%C3%A9mon_League_(Kalos)'),
    'kiloude': loc('Kiloude City', 'Kiloude_City'),
    'prism-tower': loc('Prism Tower', 'Prism_Tower'),
  },
  alola: {
    'aether-paradise': loc('Aether Paradise', 'Aether_Paradise'),
    'mount-lanakila': loc('Mount Lanakila', 'Mount_Lanakila'),
    'altar-sunne': loc('Altar of the Sunne', 'Altar_of_the_Sunne'),
    'battle-tree': loc('Battle Tree', 'Battle_Tree'),
  },
  galar: {
    'wild-area': loc('Wild Area', 'Wild_Area'),
    'wyndon': loc('Wyndon', 'Wyndon'),
    'isle-of-armor': loc('Isle of Armor', 'Isle_of_Armor'),
    'crown-tundra': loc('Crown Tundra', 'Crown_Tundra'),
  },
  hisui: {
    'temple-of-sinnoh': loc('Temple of Sinnoh', 'Temple_of_Sinnoh'),
  },
  paldea: {
    'casseroya': loc('Casseroya Lake', 'Casseroya_Lake'),
    'area-zero': loc('Area Zero', 'Area_Zero'),
    'paldea-league': loc('Pokémon League (Paldea)', 'Pok%C3%A9mon_League_(Paldea)'),
    'kitakami': loc('Kitakami', 'Kitakami'),
    'blueberry': loc('Blueberry Academy', 'Blueberry_Academy'),
  },
};
