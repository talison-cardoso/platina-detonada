import {
  isBlackWhite2Game,
  isBlackWhiteGame,
  isCrystalGame,
  isGoldSilverGame,
  isHgssGame,
  isHoennGame,
  isRbyGame,
  isSinnohGame,
  isXyGame,
  isOrasGame,
  isSunMoonGame,
  isUltraSunMoonGame,
  isLetsGoGame,
  isSwordShieldGame,
  isBdspGame,
  isLegendsArceusGame,
  isScarletVioletGame,
  isLegendsZaGame,
} from '@/data/games';
import {
  getChaptersForGame,
  getRouteAreasForGame,
} from '@/data/game-registry';
import { getPokedexNodesForGame } from '@/data/pokedex-data';
import {
  TeamSpeciesEntry,
  normalizeTypeList,
} from '@/lib/pokemon-types';
import { adaptEncounterForGame } from '@/lib/version-adapter';

const KANTO_CORE_EVOLUTIONS: TeamSpeciesEntry[] = [
  { pokemonId: 1, name: 'Bulbasaur', types: ['Grass', 'Poison'] },
  { pokemonId: 2, name: 'Ivysaur', types: ['Grass', 'Poison'] },
  { pokemonId: 3, name: 'Venusaur', types: ['Grass', 'Poison'] },
  { pokemonId: 4, name: 'Charmander', types: ['Fire'] },
  { pokemonId: 5, name: 'Charmeleon', types: ['Fire'] },
  { pokemonId: 6, name: 'Charizard', types: ['Fire', 'Flying'] },
  { pokemonId: 7, name: 'Squirtle', types: ['Water'] },
  { pokemonId: 8, name: 'Wartortle', types: ['Water'] },
  { pokemonId: 9, name: 'Blastoise', types: ['Water'] },
  { pokemonId: 12, name: 'Butterfree', types: ['Bug', 'Flying'] },
  { pokemonId: 15, name: 'Beedrill', types: ['Bug', 'Poison'] },
  { pokemonId: 17, name: 'Pidgeotto', types: ['Normal', 'Flying'] },
  { pokemonId: 18, name: 'Pidgeot', types: ['Normal', 'Flying'] },
  { pokemonId: 20, name: 'Raticate', types: ['Normal'] },
  { pokemonId: 22, name: 'Fearow', types: ['Normal', 'Flying'] },
  { pokemonId: 24, name: 'Arbok', types: ['Poison'] },
  { pokemonId: 26, name: 'Raichu', types: ['Electric'] },
  { pokemonId: 28, name: 'Sandslash', types: ['Ground'] },
  { pokemonId: 31, name: 'Nidoqueen', types: ['Poison', 'Ground'] },
  { pokemonId: 34, name: 'Nidoking', types: ['Poison', 'Ground'] },
  { pokemonId: 36, name: 'Clefable', types: ['Normal'] },
  { pokemonId: 38, name: 'Ninetales', types: ['Fire'] },
  { pokemonId: 40, name: 'Wigglytuff', types: ['Normal'] },
  { pokemonId: 45, name: 'Vileplume', types: ['Grass', 'Poison'] },
  { pokemonId: 49, name: 'Venomoth', types: ['Bug', 'Poison'] },
  { pokemonId: 51, name: 'Dugtrio', types: ['Ground'] },
  { pokemonId: 53, name: 'Persian', types: ['Normal'] },
  { pokemonId: 55, name: 'Golduck', types: ['Water'] },
  { pokemonId: 57, name: 'Primeape', types: ['Fighting'] },
  { pokemonId: 59, name: 'Arcanine', types: ['Fire'] },
  { pokemonId: 62, name: 'Poliwrath', types: ['Water', 'Fighting'] },
  { pokemonId: 64, name: 'Kadabra', types: ['Psychic'] },
  { pokemonId: 65, name: 'Alakazam', types: ['Psychic'] },
  { pokemonId: 67, name: 'Machoke', types: ['Fighting'] },
  { pokemonId: 68, name: 'Machamp', types: ['Fighting'] },
  { pokemonId: 71, name: 'Victreebel', types: ['Grass', 'Poison'] },
  { pokemonId: 73, name: 'Tentacruel', types: ['Water', 'Poison'] },
  { pokemonId: 75, name: 'Graveler', types: ['Rock', 'Ground'] },
  { pokemonId: 76, name: 'Golem', types: ['Rock', 'Ground'] },
  { pokemonId: 78, name: 'Rapidash', types: ['Fire'] },
  { pokemonId: 80, name: 'Slowbro', types: ['Water', 'Psychic'] },
  { pokemonId: 82, name: 'Magneton', types: ['Electric', 'Steel'] },
  { pokemonId: 85, name: 'Dodrio', types: ['Normal', 'Flying'] },
  { pokemonId: 87, name: 'Dewgong', types: ['Water', 'Ice'] },
  { pokemonId: 89, name: 'Muk', types: ['Poison'] },
  { pokemonId: 91, name: 'Cloyster', types: ['Water', 'Ice'] },
  { pokemonId: 93, name: 'Haunter', types: ['Ghost', 'Poison'] },
  { pokemonId: 94, name: 'Gengar', types: ['Ghost', 'Poison'] },
  { pokemonId: 97, name: 'Hypno', types: ['Psychic'] },
  { pokemonId: 99, name: 'Kingler', types: ['Water'] },
  { pokemonId: 101, name: 'Electrode', types: ['Electric'] },
  { pokemonId: 103, name: 'Exeggutor', types: ['Grass', 'Psychic'] },
  { pokemonId: 105, name: 'Marowak', types: ['Ground'] },
  { pokemonId: 106, name: 'Hitmonlee', types: ['Fighting'] },
  { pokemonId: 107, name: 'Hitmonchan', types: ['Fighting'] },
  { pokemonId: 110, name: 'Weezing', types: ['Poison'] },
  { pokemonId: 112, name: 'Rhydon', types: ['Ground', 'Rock'] },
  { pokemonId: 115, name: 'Kangaskhan', types: ['Normal'] },
  { pokemonId: 121, name: 'Starmie', types: ['Water', 'Psychic'] },
  { pokemonId: 122, name: 'Mr. Mime', types: ['Psychic'] },
  { pokemonId: 123, name: 'Scyther', types: ['Bug', 'Flying'] },
  { pokemonId: 124, name: 'Jynx', types: ['Ice', 'Psychic'] },
  { pokemonId: 125, name: 'Electabuzz', types: ['Electric'] },
  { pokemonId: 126, name: 'Magmar', types: ['Fire'] },
  { pokemonId: 127, name: 'Pinsir', types: ['Bug'] },
  { pokemonId: 128, name: 'Tauros', types: ['Normal'] },
  { pokemonId: 130, name: 'Gyarados', types: ['Water', 'Flying'] },
  { pokemonId: 131, name: 'Lapras', types: ['Water', 'Ice'] },
  { pokemonId: 134, name: 'Vaporeon', types: ['Water'] },
  { pokemonId: 135, name: 'Jolteon', types: ['Electric'] },
  { pokemonId: 136, name: 'Flareon', types: ['Fire'] },
  { pokemonId: 139, name: 'Omastar', types: ['Rock', 'Water'] },
  { pokemonId: 141, name: 'Kabutops', types: ['Rock', 'Water'] },
  { pokemonId: 142, name: 'Aerodactyl', types: ['Rock', 'Flying'] },
  { pokemonId: 143, name: 'Snorlax', types: ['Normal'] },
  { pokemonId: 144, name: 'Articuno', types: ['Ice', 'Flying'] },
  { pokemonId: 145, name: 'Zapdos', types: ['Electric', 'Flying'] },
  { pokemonId: 146, name: 'Moltres', types: ['Fire', 'Flying'] },
  { pokemonId: 148, name: 'Dragonair', types: ['Dragon'] },
  { pokemonId: 149, name: 'Dragonite', types: ['Dragon', 'Flying'] },
  { pokemonId: 150, name: 'Mewtwo', types: ['Psychic'] },
];

const JOHTO_AND_GEN4_EVOLUTIONS: TeamSpeciesEntry[] = [
  { pokemonId: 152, name: 'Chikorita', types: ['Grass'] },
  { pokemonId: 153, name: 'Bayleef', types: ['Grass'] },
  { pokemonId: 154, name: 'Meganium', types: ['Grass'] },
  { pokemonId: 155, name: 'Cyndaquil', types: ['Fire'] },
  { pokemonId: 156, name: 'Quilava', types: ['Fire'] },
  { pokemonId: 157, name: 'Typhlosion', types: ['Fire'] },
  { pokemonId: 158, name: 'Totodile', types: ['Water'] },
  { pokemonId: 159, name: 'Croconaw', types: ['Water'] },
  { pokemonId: 160, name: 'Feraligatr', types: ['Water'] },
  { pokemonId: 162, name: 'Furret', types: ['Normal'] },
  { pokemonId: 164, name: 'Noctowl', types: ['Normal', 'Flying'] },
  { pokemonId: 169, name: 'Crobat', types: ['Poison', 'Flying'] },
  { pokemonId: 171, name: 'Lanturn', types: ['Water', 'Electric'] },
  { pokemonId: 176, name: 'Togetic', types: ['Normal', 'Flying'] },
  { pokemonId: 178, name: 'Xatu', types: ['Psychic', 'Flying'] },
  { pokemonId: 180, name: 'Flaaffy', types: ['Electric'] },
  { pokemonId: 181, name: 'Ampharos', types: ['Electric'] },
  { pokemonId: 182, name: 'Bellossom', types: ['Grass'] },
  { pokemonId: 184, name: 'Azumarill', types: ['Water'] },
  { pokemonId: 185, name: 'Sudowoodo', types: ['Rock'] },
  { pokemonId: 186, name: 'Politoed', types: ['Water'] },
  { pokemonId: 189, name: 'Jumpluff', types: ['Grass', 'Flying'] },
  { pokemonId: 195, name: 'Quagsire', types: ['Water', 'Ground'] },
  { pokemonId: 196, name: 'Espeon', types: ['Psychic'] },
  { pokemonId: 197, name: 'Umbreon', types: ['Dark'] },
  { pokemonId: 199, name: 'Slowking', types: ['Water', 'Psychic'] },
  { pokemonId: 205, name: 'Forretress', types: ['Bug', 'Steel'] },
  { pokemonId: 208, name: 'Steelix', types: ['Steel', 'Ground'] },
  { pokemonId: 210, name: 'Granbull', types: ['Normal'] },
  { pokemonId: 212, name: 'Scizor', types: ['Bug', 'Steel'] },
  { pokemonId: 214, name: 'Heracross', types: ['Bug', 'Fighting'] },
  { pokemonId: 217, name: 'Ursaring', types: ['Normal'] },
  { pokemonId: 219, name: 'Magcargo', types: ['Fire', 'Rock'] },
  { pokemonId: 221, name: 'Piloswine', types: ['Ice', 'Ground'] },
  { pokemonId: 224, name: 'Octillery', types: ['Water'] },
  { pokemonId: 227, name: 'Skarmory', types: ['Steel', 'Flying'] },
  { pokemonId: 229, name: 'Houndoom', types: ['Dark', 'Fire'] },
  { pokemonId: 230, name: 'Kingdra', types: ['Water', 'Dragon'] },
  { pokemonId: 232, name: 'Donphan', types: ['Ground'] },
  { pokemonId: 233, name: 'Porygon2', types: ['Normal'] },
  { pokemonId: 237, name: 'Hitmontop', types: ['Fighting'] },
  { pokemonId: 241, name: 'Miltank', types: ['Normal'] },
  { pokemonId: 242, name: 'Blissey', types: ['Normal'] },
  { pokemonId: 243, name: 'Raikou', types: ['Electric'] },
  { pokemonId: 244, name: 'Entei', types: ['Fire'] },
  { pokemonId: 245, name: 'Suicune', types: ['Water'] },
  { pokemonId: 248, name: 'Tyranitar', types: ['Rock', 'Dark'] },
  { pokemonId: 249, name: 'Lugia', types: ['Psychic', 'Flying'] },
  { pokemonId: 250, name: 'Ho-Oh', types: ['Fire', 'Flying'] },
  { pokemonId: 424, name: 'Ambipom', types: ['Normal'] },
  { pokemonId: 430, name: 'Honchkrow', types: ['Dark', 'Flying'] },
  { pokemonId: 461, name: 'Weavile', types: ['Dark', 'Ice'] },
  { pokemonId: 462, name: 'Magnezone', types: ['Electric', 'Steel'] },
  { pokemonId: 464, name: 'Rhyperior', types: ['Ground', 'Rock'] },
  { pokemonId: 465, name: 'Tangrowth', types: ['Grass'] },
  { pokemonId: 466, name: 'Electivire', types: ['Electric'] },
  { pokemonId: 467, name: 'Magmortar', types: ['Fire'] },
  { pokemonId: 468, name: 'Togekiss', types: ['Normal', 'Flying'] },
  { pokemonId: 469, name: 'Yanmega', types: ['Bug', 'Flying'] },
  { pokemonId: 472, name: 'Gliscor', types: ['Ground', 'Flying'] },
  { pokemonId: 473, name: 'Mamoswine', types: ['Ice', 'Ground'] },
];

const catalogCache = new Map<string, TeamSpeciesEntry[]>();

export function getTeamSpeciesCatalogForGame(gameId: string): TeamSpeciesEntry[] {
  const cached = catalogCache.get(gameId);
  if (cached) return cached;

  const byId = new Map<number, TeamSpeciesEntry>();

  const upsert = (pokemonId: number, name: string, rawTypes: string[]) => {
    const types = normalizeTypeList(rawTypes);
    if (pokemonId <= 0 || types.length === 0) return;
    if (!byId.has(pokemonId)) {
      byId.set(pokemonId, {
        pokemonId,
        name: name.trim(),
        types,
      });
    }
  };

  if (
    !isHoennGame(gameId) &&
    !isSinnohGame(gameId) &&
    !isBlackWhiteGame(gameId) &&
    !isBlackWhite2Game(gameId) &&
    !isXyGame(gameId) &&
    !isOrasGame(gameId) &&
    !isSunMoonGame(gameId) &&
    !isUltraSunMoonGame(gameId) &&
    !isLetsGoGame(gameId) &&
    !isSwordShieldGame(gameId) &&
    !isBdspGame(gameId) &&
    !isLegendsArceusGame(gameId) &&
    !isScarletVioletGame(gameId) &&
    !isLegendsZaGame(gameId)
  ) {
    for (const entry of KANTO_CORE_EVOLUTIONS) {
      byId.set(entry.pokemonId, entry);
    }
    if (isRbyGame(gameId)) {
      byId.set(81, { pokemonId: 81, name: 'Magnemite', types: ['Electric'] });
      byId.set(82, { pokemonId: 82, name: 'Magneton', types: ['Electric'] });
    }
  }
  if (isHgssGame(gameId)) {
    for (const entry of JOHTO_AND_GEN4_EVOLUTIONS) {
      byId.set(entry.pokemonId, entry);
    }
  } else if (isGoldSilverGame(gameId) || isCrystalGame(gameId)) {
    for (const entry of JOHTO_AND_GEN4_EVOLUTIONS) {
      if (entry.pokemonId <= 251) {
        byId.set(entry.pokemonId, entry);
      }
    }
  }

  const chapters = getChaptersForGame(gameId);
  for (const ch of chapters) {
    for (const rawEnc of ch.keyEncounters) {
      const enc = adaptEncounterForGame(rawEnc, gameId);
      upsert(enc.pokemonId, enc.name, enc.types);
    }
    if (ch.gymStrategy?.teamPokemon) {
      for (const bossPoke of ch.gymStrategy.teamPokemon) {
        upsert(bossPoke.pokemonId, bossPoke.name, bossPoke.types);
      }
    }
  }

  const areas = getRouteAreasForGame(gameId);
  for (const area of areas) {
    for (const rawEnc of area.encounters) {
      const enc = adaptEncounterForGame(rawEnc, gameId);
      upsert(enc.pokemonId, enc.name, enc.types);
    }
  }

  const pokedexNodes = getPokedexNodesForGame(gameId);
  for (const node of pokedexNodes) {
    upsert(node.pokemonId, node.name, node.types);
  }

  const sorted = Array.from(byId.values()).sort(
    (a, b) => a.pokemonId - b.pokemonId
  );
  catalogCache.set(gameId, sorted);
  return sorted;
}

export function resolveTeamSpeciesList(
  gameId: string,
  teamPokemonIds: number[]
): TeamSpeciesEntry[] {
  const catalog = getTeamSpeciesCatalogForGame(gameId);
  const byId = new Map(catalog.map((item) => [item.pokemonId, item]));
  const result: TeamSpeciesEntry[] = [];
  for (const id of teamPokemonIds) {
    const match = byId.get(id);
    if (match) result.push(match);
  }
  return result;
}
