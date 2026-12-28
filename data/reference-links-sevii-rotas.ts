// Continuidade: Ilhas Sevii + rotas de Kanto, mesmo padrao de link externo.
const B = 'https://bulbapedia.bulbagarden.net/wiki/';
const loc = (name: string, page: string) => ({ name, url: B + page });

export const seviiReferenceLinks: Record<string, { name: string; url: string }> = {
  'one-island': loc('One Island', 'One_Island'),
  'two-island': loc('Two Island', 'Two_Island'),
  'three-island': loc('Three Island', 'Three_Island'),
  'four-island': loc('Four Island', 'Four_Island'),
  'five-island': loc('Five Island', 'Five_Island'),
  'six-island': loc('Six Island', 'Six_Island'),
  'seven-island': loc('Seven Island', 'Seven_Island'),
  'mt-ember': loc('Mt. Ember', 'Mt._Ember'),
  'berry-forest': loc('Berry Forest', 'Berry_Forest'),
  'icefall-cave': loc('Icefall Cave', 'Icefall_Cave'),
  'lost-cave': loc('Lost Cave', 'Lost_Cave'),
  'pattern-bush': loc('Pattern Bush', 'Pattern_Bush'),
  'altering-cave': loc('Altering Cave', 'Altering_Cave'),
  'sevault-canyon': loc('Sevault Canyon', 'Sevault_Canyon'),
  'tanoby-chambers': loc('Tanoby Chambers', 'Tanoby_Chambers'),
};

export const kantoRouteReferenceLinks: Record<string, { name: string; url: string }> =
  Object.fromEntries(
    Array.from({ length: 25 }, (_, i) => i + 1).map((n) => [
      `route-${n}`,
      loc(`Route ${n}`, `Kanto_Route_${n}`),
    ]),
  );
