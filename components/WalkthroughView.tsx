'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Info,
  ListChecks,
  Map as MapIcon,
  Route,
  ShieldAlert,
  Swords,
  Trophy,
} from 'lucide-react';
import { useCollapsibleSections } from '@/hooks/useCollapsibleSections';
import { useAppTheme } from '@/hooks/useAppTheme';
import FloatingMapButton from '@/components/FloatingMapButton';
import KantoMapPanel from '@/components/KantoMapPanel';
import RegionMapPanel from '@/components/RegionMapPanel';
import {
  KANTO_CHAPTER_SEQUENCES,
  getKantoChapterNumberFromId,
  isKantoMapGame,
} from '@/data/kanto-map';
import {
  extractChapterNum,
  getRegionMapForGame,
} from '@/data/region-maps';
import type { StaticImageData } from 'next/image';
import badgesImg from '@/src/assets/images/kanto_badges_trophy_1796906128420.jpg';
import boulderBadgeImg from '@/src/assets/images/badges/kanto/boulder.webp';
import cascadeBadgeImg from '@/src/assets/images/badges/kanto/cascade.webp';
import thunderBadgeImg from '@/src/assets/images/badges/kanto/thunder.webp';
import rainbowBadgeImg from '@/src/assets/images/badges/kanto/rainbow.webp';
import soulBadgeImg from '@/src/assets/images/badges/kanto/soul.webp';
import marshBadgeImg from '@/src/assets/images/badges/kanto/marsh.webp';
import volcanoBadgeImg from '@/src/assets/images/badges/kanto/volcano.webp';
import earthBadgeImg from '@/src/assets/images/badges/kanto/earth.webp';
import zephyrBadgeImg from '@/src/assets/images/badges/johto/zephyr.webp';
import hiveBadgeImg from '@/src/assets/images/badges/johto/hive.webp';
import plainBadgeImg from '@/src/assets/images/badges/johto/plain.webp';
import fogBadgeImg from '@/src/assets/images/badges/johto/fog.webp';
import stormBadgeImg from '@/src/assets/images/badges/johto/storm.webp';
import mineralBadgeImg from '@/src/assets/images/badges/johto/mineral.webp';
import glacierBadgeImg from '@/src/assets/images/badges/johto/glacier.webp';
import risingBadgeImg from '@/src/assets/images/badges/johto/rising.webp';
import stoneBadgeImg from '@/src/assets/images/badges/hoenn/stone.webp';
import knuckleBadgeImg from '@/src/assets/images/badges/hoenn/knuckle.webp';
import dynamoBadgeImg from '@/src/assets/images/badges/hoenn/dynamo.webp';
import heatBadgeImg from '@/src/assets/images/badges/hoenn/heat.webp';
import balanceBadgeImg from '@/src/assets/images/badges/hoenn/balance.webp';
import featherBadgeImg from '@/src/assets/images/badges/hoenn/feather.webp';
import mindBadgeImg from '@/src/assets/images/badges/hoenn/mind.webp';
import rainBadgeImg from '@/src/assets/images/badges/hoenn/rain.webp';
import coalBadgeImg from '@/src/assets/images/badges/sinnoh/coal.webp';
import forestBadgeImg from '@/src/assets/images/badges/sinnoh/forest.webp';
import relicBadgeImg from '@/src/assets/images/badges/sinnoh/relic.webp';
import cobbleBadgeImg from '@/src/assets/images/badges/sinnoh/cobble.webp';
import fenBadgeImg from '@/src/assets/images/badges/sinnoh/fen.webp';
import mineBadgeImg from '@/src/assets/images/badges/sinnoh/mine.webp';
import icicleBadgeImg from '@/src/assets/images/badges/sinnoh/icicle.webp';
import beaconBadgeImg from '@/src/assets/images/badges/sinnoh/beacon.webp';
import trioBadgeImg from '@/src/assets/images/badges/unova/trio.png';
import basicBadgeImg from '@/src/assets/images/badges/unova/basic.png';
import insectBadgeImg from '@/src/assets/images/badges/unova/insect.png';
import boltBadgeImg from '@/src/assets/images/badges/unova/bolt.png';
import quakeBadgeImg from '@/src/assets/images/badges/unova/quake.png';
import jetBadgeImg from '@/src/assets/images/badges/unova/jet.png';
import freezeBadgeImg from '@/src/assets/images/badges/unova/freeze.png';
import legendBadgeImg from '@/src/assets/images/badges/unova/legend.png';
import toxicBadgeImg from '@/src/assets/images/badges/unova/toxic.png';
import waveBadgeImg from '@/src/assets/images/badges/unova/wave.png';
import kalosBugBadgeImg from '@/src/assets/images/badges/kalos/bug.png';
import kalosCliffBadgeImg from '@/src/assets/images/badges/kalos/cliff.png';
import kalosRumbleBadgeImg from '@/src/assets/images/badges/kalos/rumble.png';
import kalosPlantBadgeImg from '@/src/assets/images/badges/kalos/plant.png';
import kalosVoltageBadgeImg from '@/src/assets/images/badges/kalos/voltage.png';
import kalosFairyBadgeImg from '@/src/assets/images/badges/kalos/fairy.png';
import kalosPsychicBadgeImg from '@/src/assets/images/badges/kalos/psychic.png';
import kalosIcebergBadgeImg from '@/src/assets/images/badges/kalos/iceberg.png';
import galarGrassBadgeImg from '@/src/assets/images/badges/galar/grass.png';
import galarWaterBadgeImg from '@/src/assets/images/badges/galar/water.png';
import galarFireBadgeImg from '@/src/assets/images/badges/galar/fire.png';
import galarFightingBadgeImg from '@/src/assets/images/badges/galar/fighting.png';
import galarGhostBadgeImg from '@/src/assets/images/badges/galar/ghost.png';
import galarFairyBadgeImg from '@/src/assets/images/badges/galar/fairy.png';
import galarRockBadgeImg from '@/src/assets/images/badges/galar/rock.png';
import galarIceBadgeImg from '@/src/assets/images/badges/galar/ice.png';
import galarDarkBadgeImg from '@/src/assets/images/badges/galar/dark.png';
import galarDragonBadgeImg from '@/src/assets/images/badges/galar/dragon.png';
import paldeaBugBadgeImg from '@/src/assets/images/badges/paldea/bug.png';
import paldeaGrassBadgeImg from '@/src/assets/images/badges/paldea/grass.png';
import paldeaElectricBadgeImg from '@/src/assets/images/badges/paldea/electric.png';
import paldeaWaterBadgeImg from '@/src/assets/images/badges/paldea/water.png';
import paldeaNormalBadgeImg from '@/src/assets/images/badges/paldea/normal.png';
import paldeaGhostBadgeImg from '@/src/assets/images/badges/paldea/ghost.png';
import paldeaPsychicBadgeImg from '@/src/assets/images/badges/paldea/psychic.png';
import paldeaIceBadgeImg from '@/src/assets/images/badges/paldea/ice.png';
import paldeaTitanRockBadgeImg from '@/src/assets/images/badges/paldea/titan-rock.png';
import paldeaTitanFlyingBadgeImg from '@/src/assets/images/badges/paldea/titan-flying.jpg';
import paldeaTitanSteelBadgeImg from '@/src/assets/images/badges/paldea/titan-steel.png';
import paldeaTitanGroundBadgeImg from '@/src/assets/images/badges/paldea/titan-ground.png';
import paldeaTitanDragonBadgeImg from '@/src/assets/images/badges/paldea/titan-dragon.jpg';
import paldeaStarDarkBadgeImg from '@/src/assets/images/badges/paldea/star-dark.jpg';
import paldeaStarFireBadgeImg from '@/src/assets/images/badges/paldea/star-fire.jpg';
import paldeaStarPoisonBadgeImg from '@/src/assets/images/badges/paldea/star-poison.jpg';
import paldeaStarFairyBadgeImg from '@/src/assets/images/badges/paldea/star-fairy.jpg';
import paldeaStarFightingBadgeImg from '@/src/assets/images/badges/paldea/star-fighting.jpg';
import PokemonInlinePreviewList, {
  PokemonPreviewItem,
} from '@/components/PokemonInlinePreview';
import PokemonSprite from '@/components/PokemonSprite';
import {
  isBlackWhite2Game,
  isBlackWhiteGame,
  isCrystalGame,
  isDiamondPearlGame,
  isEmeraldGame,
  isGen6PlusGame,
  isGoldSilverGame,
  isHgssGame,
  isPlatinumGame,
  isRbyGame,
  isRubySapphireGame,
} from '@/data/games';
import {
  getBuiltinAchievementsByGame,
  getChaptersForGame,
} from '@/data/game-registry';
import { resolveTeamSpeciesList } from '@/data/team-catalog';
import {
  analyzeDefensiveMatchups,
  analyzeTeamAgainstGym,
  formatMultiplier,
  normalizeTypeList,
  TYPE_LABEL_PT,
} from '@/lib/pokemon-types';
import PokemonTypeBadge from '@/components/PokemonTypeBadge';
import {
  inferChapterForLiveAchievement,
  isChallengeAchievement,
  resolveAchievementTranslation,
} from '@/lib/ra-translations';
import {
  adaptBeginnerTextForGame,
  adaptEncounterForGame,
} from '@/lib/version-adapter';
import {
  LiveRetroAchievementsResponse,
  SpriteStyle,
  StarterId,
} from '@/lib/types';

interface WalkthroughViewProps {
  activeGameId: string;
  raGameId: number;
  activeChapterId: string;
  onSelectChapter: (chapterId: string) => void;
  starter: StarterId;
  completedStepIds: string[];
  onToggleStep: (stepId: string) => void;
  caughtPokemonIds: number[];
  onToggleCaught: (pokemonId: number) => void;
  teamPokemonIds: number[];
  manualAchievementIds: string[];
  onToggleManualAchievement: (achId: string) => void;
  liveData: LiveRetroAchievementsResponse | null;
  showPokemonSprites: boolean;
  spriteStyle: SpriteStyle;
  compactMode?: boolean;
  expertMode?: boolean;
  floatingMapEnabled?: boolean;
}

const STARTER_EXTRA_ADVICE: Record<StarterId, Record<string, string>> = {
  bulbasaur: {
    'cap-01': 'Vantagem natural nos 2 primeiros ginásios (Brock e Misty).',
    'cap-02':
      'Aprende Vine Whip no Nv. 13, vencendo Geodude e Onix de Brock com 1 golpe.',
    'cap-03':
      'Ivysaur resiste aos golpes de Água da Misty e finaliza Starmie com Razor Leaf.',
    'rb-cap-01': 'Vantagem natural em Kanto: vence Brock e Misty com tranquilidade.',
    'rb-cap-02':
      'Aprende Vine Whip no Nv. 13 e derrota Geodude e Onix de Brock com facilidade.',
    'rb-cap-03':
      'Ivysaur resiste a Water Gun/Bubblebeam de Misty e finaliza Starmie com Razor Leaf.',
  },
  charmander: {
    'cap-01':
      'Use a Rota 1 para pegar Nv. 7 antes de enfrentar o Rival na Rota 22.',
    'cap-02':
      'Capture Mankey na Rota 22 (Low Kick / Karate Chop) ou evolua até Metal Claw (Nv. 13) antes de Brock.',
    'cap-03':
      'Capture Oddish na Rota 24 ou Pikachu na Viridian Forest antes de desafiar Misty.',
    'rb-cap-01':
      'Treine na Rota 1 até Nv. 7–8 antes do Rival na Rota 22 (em Red/Blue não há Metal Claw nem Mankey cedo!).',
    'rb-cap-02':
      'Sem Metal Claw na Gen 1: use Ember (Special de Geodude/Onix é baixo!) ou capture Caterpie na Viridian Forest → Butterfree (Confusion Nv. 12).',
    'rb-cap-03':
      'Capture Pikachu na Viridian Forest ou Oddish (Red) / Bellsprout (Blue) nas Rotas 24–25 antes de Misty.',
  },
  squirtle: {
    'cap-01':
      'Escolha equilibrada: resolve Brock fácil e aprende Bite cedo para fantasmas.',
    'cap-02':
      'Water Gun / Bubble derruba Brock no Nv. 12–13 sem necessidade de capturas extras.',
    'cap-03':
      'Capture Oddish ou Pikachu para lidar com a Starmie da Misty com folga.',
    'rb-cap-01':
      'Escolha equilibrada para Gen 1: vence Brock fácil e aprende Surf + Ice Beam para a Liga.',
    'rb-cap-02':
      'Bubble (Nv. 8) e Water Gun (Nv. 15) derrotam Brock no Nv. 12–14 sem sufoco.',
    'rb-cap-03':
      'Capture Pikachu na Viridian Forest ou Oddish (Red) / Bellsprout (Blue) antes de enfrentar Misty.',
  },
  pikachu: {
    'yel-cap-01':
      'Capture Mankey na Rota 22 (Low Kick Nv. 9) ou Nidoran♂ (Double Kick Nv. 12 em Yellow!) antes de Brock — Pikachu não acerta Geodude/Onix.',
    'yel-cap-02':
      'Use Mankey ou Nidoran♂ contra Brock. Mantenha Pikachu vivo para acumular amizade visando pegar Bulbasaur em Cerulean!',
    'yel-cap-03':
      'Pikachu destrói Misty com Thundershock/Thunderbolt (Nv. 26) e com amizade alta libera Bulbasaur grátis em Cerulean.',
    'yel-cap-04':
      'Lt. Surge usa um único Raichu Nv. 28 em Yellow! Leve Dig (TM28) ou Dugtrio da Diglett’s Cave para vencer facilmente.',
  },
  chikorita: {
    'hgss-cap-01':
      'Capture Geodude na Dark Cave e Mareep na Rota 32 cedo para compensar as fraquezas iniciais de Chikorita.',
    'hgss-cap-02':
      'Troque um Bellsprout pelo Onix "Rocky" em Violet City — ele vence Falkner sem que Bayleef sofra.',
    'hgss-cap-03':
      'Evite colocar Bayleef contra o Scyther do Bugsy! Deixe Onix, Geodude ou Noctowl resolverem.',
    'hgss-cap-04':
      'Bayleef aprende Synthesis e Reflect, ótimos para aguentar o Stomp da Miltank da Whitney.',
  },
  cyndaquil: {
    'hgss-cap-01':
      'Melhor inicial de Johto: treine até Ember (Nv. 10) na Rota 30 para facilitar Violet e Sprout Tower.',
    'hgss-cap-02':
      'Sprout Tower é feita de Bellsprouts — aproveite para evoluir Cyndaquil para Quilava no Nv. 14!',
    'hgss-cap-03':
      'Quilava com Flame Wheel derrota todo o time do Bugsy, inclusive Scyther.',
    'hgss-cap-04':
      'Capture um Heracross com Headbutt ou use Geodude para evitar o Rollout da Miltank da Whitney.',
  },
  totodile: {
    'hgss-cap-01':
      'Totodile aprende Rage e Water Gun cedo, limpando a Rota 30 com velocidade.',
    'hgss-cap-02':
      'Use Totodile na rota até Nv. 13 e combine com Geodude ou Mareep contra o Pidgeotto do Falkner.',
    'hgss-cap-03':
      'Evolua para Croconaw no Nv. 18! Ele aprende Bite e ajuda a enfrentar o Rival logo em seguida.',
    'hgss-cap-04':
      'Croconaw aguenta bem os golpes da Whitney e aprende Ice Fang no Nv. 21 para o futuro.',
  },
  treecko: {
    'em-cap-01':
      'Aprende Absorb no Nv. 6 para vencer fácil Roxanne; capture Taillow para enfrentar Brawly.',
    'em-cap-02':
      'Grovyle no Nv. 16 ganha Leaf Blade depois (Nv. 29), mas já limpa Roxanne com Absorb.',
    'em-cap-04':
      'Cuidado com o Rival (Combusken) e os Pokémon de Aço do Wattson — leve Marshtomp/Geodude ou Makuhita.',
    'rs-cap-01':
      'Aprende Absorb no Nv. 6 e vence Geodude e Nosepass de Roxanne com facilidade.',
    'rs-cap-03':
      'Cuidado com o Rival (Combusken) na Rota 110 e o Magneton de Wattson — leve Makuhita ou Geodude.',
    'rs-cap-09':
      'Sceptile com Leaf Blade derrota Wallace (8º Líder) com tranquilidade — cuidado apenas com o Ice Beam da Milotic!',
  },
  torchic: {
    'em-cap-01':
      'Capture Lotad (Rota 102) ou Shroomish (Petalburg Woods) cedo para vencer o ginásio de Pedra.',
    'em-cap-02':
      'Evolua Torchic até o Nv. 16 antes de desafiar Roxanne — Combusken ganha Double Kick e resolve a luta!',
    'em-cap-04':
      'Combusken derrota o Magneton do Wattson com Double Kick, mas precisa de parceiro contra Água.',
    'rs-cap-01':
      'Evolua Torchic até o Nv. 16 para aprender Double Kick (Combusken) ou capture Shroomish/Seedot/Lotad para Roxanne.',
    'rs-cap-03':
      'Combusken derrota o Magneton de Wattson com Double Kick; tenha Shroomish ou Seedot/Lotad contra o Marshtomp do Rival.',
    'rs-cap-10':
      'Blaziken (Fogo/Lutador) é excelente na Liga: derruba Sidney, Glacia e o time de Aço do Campeão Steven Stone!',
  },
  mudkip: {
    'em-cap-01':
      'Melhor inicial de Hoenn: vence o 1º Ginásio de forma automática com Water Gun no Nv. 10.',
    'em-cap-04':
      'Marshtomp (Nv. 16) vira Água/Terra e aprende Mud Shot, solando todo o Ginásio Elétrico de Wattson!',
    'em-cap-05':
      'Marshtomp também domina os Pokémon de Fogo/Terra da Flannery com folga.',
    'rs-cap-01':
      'Melhor inicial de Hoenn: aprende Water Gun (Nv. 10) e vence Roxanne automaticamente.',
    'rs-cap-03':
      'Marshtomp (Nv. 16) ganha tipo Terra e Mud Shot para varrer todo o ginásio Elétrico de Wattson!',
    'rs-cap-04':
      'Marshtomp também domina a Team Magma/Aqua no Mt. Chimney e os Pokémon de Fogo da Flannery.',
    'rs-cap-10':
      'Swampert (Earthquake + Surf + Ice Beam) ajuda muito contra Drake e o Metagross do Campeão Steven Stone.',
  },
  turtwig: {
    'pt-cap-01': 'Turtwig aguenta muito dano físico e derrota Roark facilmente.',
    'pt-cap-02': 'Use Absorb para vencer Geodude, Onix e Cranidos em Oreburgh.',
    'pt-cap-06': 'Torterra (Earthquake + Razor Leaf) domina Crasher Wake, inclusive o Quagsire!',
    'pt-cap-11': 'Torterra vence Volkner com Earthquake — cuidado com o Ice Fang do Luxray.',
    'dp-cap-01': 'Turtwig aguenta muito dano físico e derrota Roark facilmente.',
    'dp-cap-02': 'Use Absorb para vencer Geodude, Onix e Cranidos em Oreburgh.',
    'dp-cap-05': 'Torterra (Earthquake + Razor Leaf) domina Crasher Wake (4º), inclusive o Quagsire!',
    'dp-cap-11': 'Torterra vence Volkner com Earthquake — cuidado com o Ice Fang do Luxray.',
  },
  chimchar: {
    'pt-cap-01': 'Melhor inicial de Sinnoh: evolua para Monferno (Nv. 14) antes de Roark!',
    'pt-cap-02': 'Mach Punch (Nv. 14) derrota todo o ginásio de Roark.',
    'pt-cap-03': 'Flame Wheel e Mach Punch varrem Gardenia e a Equipe Galactic.',
    'pt-cap-07': 'Infernape (Fogo/Lutador) destrói Byron com facilidade.',
    'pt-cap-08': 'Infernape vence Candice — tome cuidado com Froslass se estiver em nível baixo.',
    'dp-cap-01': 'Melhor inicial de D/P pela falta de tipos Fogo: evolua para Monferno (Nv. 14)!',
    'dp-cap-02': 'Mach Punch (Nv. 14) derrota todo o ginásio de Roark.',
    'dp-cap-03': 'Flame Wheel e Mach Punch varrem Gardenia e a Equipe Galactic.',
    'dp-cap-04': 'Monferno tem vantagem crucial contra o Lucario de Maylene (3ª)!',
    'dp-cap-07': 'Infernape (Fogo/Lutador) destrói Byron com facilidade.',
    'dp-cap-08': 'Infernape vence Candice — derrube Froslass rápido antes de Double Team.',
  },
  piplup: {
    'pt-cap-01': 'Piplup vence Roark facilmente com Bubble e vira Água/Aço no Nv. 36.',
    'pt-cap-02': 'Bubble derrota Geodude, Onix e Cranidos em poucos turnos.',
    'pt-cap-03': 'Capture um Starly e evolua para Staravia antes de enfrentar Gardenia!',
    'pt-cap-12': 'Empoleon com Ice Beam e Surf é excelente contra Bertha, Flint e o Garchomp de Cynthia.',
    'dp-cap-01': 'Piplup vence Roark facilmente com Bubble — planeje pegar Ponyta mais tarde!',
    'dp-cap-02': 'Bubble derrota Geodude, Onix e Cranidos em poucos turnos.',
    'dp-cap-03': 'Capture um Starly e evolua para Staravia antes de enfrentar Gardenia!',
    'dp-cap-12': 'Empoleon com Ice Beam e Surf é excelente contra Bertha, Flint e o Garchomp de Cynthia.',
  },
  snivy: {
    'bw-cap-02': 'Pegue o Panpour gratuito no Dreamyard para vencer o Pansear de Chili com facilidade.',
    'bw-cap-04': 'Leve Darumaka ou Tranquill contra Burgh, já que Planta sofre diante de Insetos!',
    'bw-cap-06': 'Servine/Serperior derruba o Palpitoad de Clay em um único golpe de Planta.',
    'b2w2-cap-03': 'Capture Magnemite no Virbank Complex — Planta sofre muito contra Roxie!',
    'b2w2-cap-04': 'Capture Growlithe ou Zubat antes de desafiar Burgh em Castelia.',
    'b2w2-cap-06': 'Servine/Serperior domina Krokorok e Sandslash no ginásio de Clay.',
    'b2w2-cap-11': 'Serperior vence Carracosta (4x) e Wailord de Marlon com tranquilidade!',
  },
  tepig: {
    'bw-cap-02': 'Pegue o Pansage gratuito no Dreamyard para vencer o Panpour de Cress.',
    'bw-cap-03': 'Pignite aprende golpe Lutador cedo — perfeito para derrubar Herdier e Watchog de Lenora!',
    'bw-cap-04': 'Pignite domina o ginásio de Burgh (Whirlipede e Leavanny).',
    'bw-cap-09': 'Emboar (Fogo/Lutador) varre o ginásio de Gelo de Brycen.',
    'b2w2-cap-02': 'Tepig evolui para Pignite (Fogo/Lutador) no Nv. 17 e facilita muito contra Cheren!',
    'b2w2-cap-04': 'Pignite atropela Swadloon e Leavanny de Burgh.',
    'b2w2-cap-06': 'Atenção ao Bulldoze de Clay — leve um Pokémon de Água ou Planta de apoio.',
  },
  oshawott: {
    'bw-cap-02': 'Pegue o Pansear gratuito no Dreamyard para derrotar o Pansage de Cilan.',
    'bw-cap-06': 'Dewott/Samurott resolve Krokorok e Excadrill de Clay com ataques de Água.',
    'bw-cap-10': 'Samurott pode aprender Ice Beam/Blizzard para ajudar contra os Dragões de Opelucid.',
    'b2w2-cap-06': 'Dewott/Samurott derruba Krokorok, Sandslash e Excadrill de Clay com facilidade!',
    'b2w2-cap-10': 'Ensine Ice Beam a Samurott para ajudar contra Drayden e Iris.',
  },
  chespin: {
    'xy-cap-03': 'Quilladin aprende Needle Arm e domina Grant no ginásio de Pedra.',
    'xy-cap-14': 'Por escolher Chespin, sua ave lendária errante será Articuno (Gelo/Voador)!',
  },
  fennekin: {
    'xy-cap-02': 'Ember facilita muito o 1º ginásio contra Viola (Inseto).',
    'xy-cap-04': 'Braixen/Delphox (Fogo/Psíquico) derruba Korrina e Wulfric com tranquilidade.',
    'xy-cap-14': 'Por escolher Fennekin, sua ave lendária errante será Zapdos (Elétrico/Voador)!',
  },
  froakie: {
    'xy-cap-03': 'Water Pulse ajuda bastante contra os Pokémon de Pedra de Grant.',
    'xy-cap-08': 'Greninja (Água/Noturno) é perfeito contra o ginásio Psíquico de Olympia!',
    'xy-cap-14': 'Por escolher Froakie, sua ave lendária errante será Moltres (Fogo/Voador)!',
  },
  rowlet: {
    'sm-cap-02': 'Rowlet/Dartrix facilita muito as provas de Lana (Água) e Olivia (Pedra)!',
    'sm-cap-07': 'Decidueye (Planta/Fantasma) ganha ótimo alcance com Spirit Shackle.',
  },
  litten: {
    'sm-cap-02': 'Torracat atropela a prova de Planta de Mallow (Totem Lurantis).',
    'sm-cap-04': 'Incineroar (Fogo/Noturno) ajuda bastante contra Mimikyu e Acerola!',
  },
  popplio: {
    'sm-cap-01': 'Popplio/Brionne facilita bastante contra Hala e a prova de Kiawe!',
    'sm-cap-07': 'Primarina (Água/Fada) é excelente contra o Totem Kommo-o no Vast Poni Canyon!',
  },
  eevee: {
    'lgpe-cap-04': 'Visite o Tamer nos Centros Pokémon de Cerulean, Celadon e Fuchsia para ensinar os 8 golpes exclusivos do Eevee!',
  },
  grookey: {
    'swsh-cap-03': 'Thwackey domina o ginásio Aquático de Nessa em Hulbury com ataques de Planta.',
    'swsh-cap-07': 'Rillaboom (Drum Beating) também ajuda bastante contra Gordie (Pedra) em Sword.',
  },
  scorbunny: {
    'swsh-cap-02': 'Raboot facilita muito o 1º ginásio contra Milo (Planta) em Turffield!',
    'swsh-cap-07': 'Cinderace (Pyro Ball) resolve Melony (Gelo) em Shield e garante ótimo dano neutro na Liga.',
  },
  sobble: {
    'swsh-cap-04': 'Drizzile resolve o ginásio de Fogo de Kabu em Motostoke com ataques de Água.',
    'swsh-cap-07': 'Inteleon (Snipe Shot) derrota facilmente os Pokémon de Pedra de Gordie em Sword.',
  },
  sprigatito: {
    'sv-cap-02': 'Sprigatito/Floragato derrota o Titã Klawf em South Province Area 3 com facilidade!',
    'sv-cap-09': 'Floragato derruba facilmente o ginásio Aquático de Kofu em Cascarrafa!',
    'sv-cap-12': 'Meowscarada (Planta/Noturno) domina Ryme em Montenevera com golpes Noturnos e Flower Trick!',
  },
  fuecoco: {
    'sv-cap-01': 'Fuecoco atropela Katy (Inseto) em Cortondo logo no início do Treasure Hunt!',
    'sv-cap-08': 'Crocalor vence facilmente o Titã Orthworm (Aço) — lembre que Terra o cura por Earth Eater!',
    'sv-cap-15': 'Skeledirge (Fogo/Fantasma) com Torch Song varre Grusha em Glaseado e brilha na Área Zero.',
  },
  quaxly: {
    'sv-cap-02': 'Quaxly/Quaxwell facilita contra o Titã Klawf (Pedra) logo cedo!',
    'sv-cap-07': 'Quaxwell ajuda na base de Fogo da Team Star (Mela) — leve também Terra/Pedra por causa de Drought.',
    'sv-cap-11': 'Quaquaval (Água/Lutador) derrota Larry (Normal) e acumula velocidade com Aqua Step.',
  },
};

const STARTER_POKEMON_IDS: Record<StarterId, number> = {
  bulbasaur: 1,
  charmander: 4,
  squirtle: 7,
  pikachu: 25,
  chikorita: 152,
  cyndaquil: 155,
  totodile: 158,
  treecko: 252,
  torchic: 255,
  mudkip: 258,
  turtwig: 387,
  chimchar: 390,
  piplup: 393,
  snivy: 495,
  tepig: 498,
  oshawott: 501,
  chespin: 650,
  fennekin: 653,
  froakie: 656,
  rowlet: 722,
  litten: 725,
  popplio: 728,
  eevee: 133,
  grookey: 810,
  scorbunny: 813,
  sobble: 816,
  sprigatito: 906,
  fuecoco: 909,
  quaxly: 912,
};

type GymBadgeArt = { src: StaticImageData; alt: string; title?: string };

const GYM_BADGE_ART: Record<string, GymBadgeArt | GymBadgeArt[]> = {
  'cap-02': {
    src: boulderBadgeImg,
    alt: 'Insígnia Boulder Badge (Ginásio de Pewter)',
  },
  'cap-03': {
    src: cascadeBadgeImg,
    alt: 'Insígnia Cascade Badge (Ginásio de Cerulean)',
  },
  'cap-04': {
    src: thunderBadgeImg,
    alt: 'Insígnia Thunder Badge (Ginásio de Vermilion)',
  },
  'cap-05': {
    src: rainbowBadgeImg,
    alt: 'Insígnia Rainbow Badge (Ginásio de Celadon)',
  },
  'cap-07': {
    src: soulBadgeImg,
    alt: 'Insígnia Soul Badge (Ginásio de Fuchsia)',
  },
  'cap-08': {
    src: marshBadgeImg,
    alt: 'Insígnia Marsh Badge (Ginásio de Saffron)',
  },
  'cap-09': {
    src: volcanoBadgeImg,
    alt: 'Insígnia Volcano Badge (Ginásio de Cinnabar)',
  },
  'cap-10': {
    src: earthBadgeImg,
    alt: 'Insígnia Earth Badge (Ginásio de Viridian)',
  },
  'rb-cap-02': {
    src: boulderBadgeImg,
    alt: 'Insígnia Boulder Badge (Ginásio de Pewter)',
  },
  'rb-cap-03': {
    src: cascadeBadgeImg,
    alt: 'Insígnia Cascade Badge (Ginásio de Cerulean)',
  },
  'rb-cap-04': {
    src: thunderBadgeImg,
    alt: 'Insígnia Thunder Badge (Ginásio de Vermilion)',
  },
  'rb-cap-05': {
    src: rainbowBadgeImg,
    alt: 'Insígnia Rainbow Badge (Ginásio de Celadon)',
  },
  'rb-cap-07': {
    src: soulBadgeImg,
    alt: 'Insígnia Soul Badge (Ginásio de Fuchsia)',
  },
  'rb-cap-08': {
    src: marshBadgeImg,
    alt: 'Insígnia Marsh Badge (Ginásio de Saffron)',
  },
  'rb-cap-09': {
    src: volcanoBadgeImg,
    alt: 'Insígnia Volcano Badge (Ginásio de Cinnabar)',
  },
  'rb-cap-10': {
    src: earthBadgeImg,
    alt: 'Insígnia Earth Badge (Ginásio de Viridian)',
  },
  'yel-cap-02': {
    src: boulderBadgeImg,
    alt: 'Insígnia Boulder Badge (Ginásio de Pewter)',
  },
  'yel-cap-03': {
    src: cascadeBadgeImg,
    alt: 'Insígnia Cascade Badge (Ginásio de Cerulean)',
  },
  'yel-cap-04': {
    src: thunderBadgeImg,
    alt: 'Insígnia Thunder Badge (Ginásio de Vermilion)',
  },
  'yel-cap-05': {
    src: rainbowBadgeImg,
    alt: 'Insígnia Rainbow Badge (Ginásio de Celadon)',
  },
  'yel-cap-07': {
    src: soulBadgeImg,
    alt: 'Insígnia Soul Badge (Ginásio de Fuchsia)',
  },
  'yel-cap-08': {
    src: marshBadgeImg,
    alt: 'Insígnia Marsh Badge (Ginásio de Saffron)',
  },
  'yel-cap-09': {
    src: volcanoBadgeImg,
    alt: 'Insígnia Volcano Badge (Ginásio de Cinnabar)',
  },
  'yel-cap-10': {
    src: earthBadgeImg,
    alt: 'Insígnia Earth Badge (Ginásio de Viridian)',
  },
  'gs-cap-02': {
    src: zephyrBadgeImg,
    alt: 'Insígnia Zephyr Badge (Ginásio de Violet)',
  },
  'gs-cap-03': {
    src: hiveBadgeImg,
    alt: 'Insígnia Hive Badge (Ginásio de Azalea)',
  },
  'gs-cap-04': {
    src: plainBadgeImg,
    alt: 'Insígnia Plain Badge (Ginásio de Goldenrod)',
  },
  'gs-cap-05': {
    src: fogBadgeImg,
    alt: 'Insígnia Fog Badge (Ginásio de Ecruteak)',
  },
  'gs-cap-06': {
    src: stormBadgeImg,
    alt: 'Insígnia Storm Badge (Ginásio de Cianwood)',
  },
  'gs-cap-07': {
    src: mineralBadgeImg,
    alt: 'Insígnia Mineral Badge (Ginásio de Olivine)',
  },
  'gs-cap-08': {
    src: glacierBadgeImg,
    alt: 'Insígnia Glacier Badge (Ginásio de Mahogany)',
  },
  'gs-cap-10': {
    src: risingBadgeImg,
    alt: 'Insígnia Rising Badge (Ginásio de Blackthorn)',
  },
  'gs-cap-12': {
    src: marshBadgeImg,
    alt: 'Insígnia Marsh Badge (Ginásio de Saffron)',
  },
  'gs-cap-13': {
    src: cascadeBadgeImg,
    alt: 'Insígnia Cascade Badge (Ginásio de Cerulean)',
  },
  'gs-cap-15': {
    src: earthBadgeImg,
    alt: 'Insígnia Earth Badge (Ginásio de Viridian)',
  },
  'cry-cap-02': {
    src: zephyrBadgeImg,
    alt: 'Insígnia Zephyr Badge (Ginásio de Violet)',
  },
  'cry-cap-03': {
    src: hiveBadgeImg,
    alt: 'Insígnia Hive Badge (Ginásio de Azalea)',
  },
  'cry-cap-04': {
    src: plainBadgeImg,
    alt: 'Insígnia Plain Badge (Ginásio de Goldenrod)',
  },
  'cry-cap-05': {
    src: fogBadgeImg,
    alt: 'Insígnia Fog Badge (Ginásio de Ecruteak)',
  },
  'cry-cap-06': {
    src: stormBadgeImg,
    alt: 'Insígnia Storm Badge (Ginásio de Cianwood)',
  },
  'cry-cap-07': {
    src: mineralBadgeImg,
    alt: 'Insígnia Mineral Badge (Ginásio de Olivine)',
  },
  'cry-cap-08': {
    src: glacierBadgeImg,
    alt: 'Insígnia Glacier Badge (Ginásio de Mahogany)',
  },
  'cry-cap-10': {
    src: risingBadgeImg,
    alt: 'Insígnia Rising Badge (Ginásio de Blackthorn)',
  },
  'cry-cap-12': {
    src: thunderBadgeImg,
    alt: 'Insígnia Thunder Badge (Ginásio de Vermilion)',
  },
  'cry-cap-13': {
    src: marshBadgeImg,
    alt: 'Insígnia Marsh Badge (Ginásio de Saffron)',
  },
  'cry-cap-14': {
    src: cascadeBadgeImg,
    alt: 'Insígnia Cascade Badge (Ginásio de Cerulean)',
  },
  'cry-cap-15': {
    src: rainbowBadgeImg,
    alt: 'Insígnia Rainbow Badge (Ginásio de Celadon)',
  },
  'cry-cap-16': {
    src: soulBadgeImg,
    alt: 'Insígnia Soul Badge (Ginásio de Fuchsia)',
  },
  'cry-cap-17': {
    src: boulderBadgeImg,
    alt: 'Insígnia Boulder Badge (Ginásio de Pewter)',
  },
  'cry-cap-18': {
    src: volcanoBadgeImg,
    alt: 'Insígnia Volcano Badge (Ginásio de Cinnabar/Seafoam)',
  },
  'cry-cap-19': {
    src: earthBadgeImg,
    alt: 'Insígnia Earth Badge (Ginásio de Viridian)',
  },
  'hgss-cap-02': {
    src: zephyrBadgeImg,
    alt: 'Insígnia Zephyr Badge (Ginásio de Violet)',
  },
  'hgss-cap-03': {
    src: hiveBadgeImg,
    alt: 'Insígnia Hive Badge (Ginásio de Azalea)',
  },
  'hgss-cap-04': {
    src: plainBadgeImg,
    alt: 'Insígnia Plain Badge (Ginásio de Goldenrod)',
  },
  'hgss-cap-05': {
    src: fogBadgeImg,
    alt: 'Insígnia Fog Badge (Ginásio de Ecruteak)',
  },
  'hgss-cap-06': {
    src: stormBadgeImg,
    alt: 'Insígnia Storm Badge (Ginásio de Cianwood)',
  },
  'hgss-cap-07': {
    src: mineralBadgeImg,
    alt: 'Insígnia Mineral Badge (Ginásio de Olivine)',
  },
  'hgss-cap-08': {
    src: glacierBadgeImg,
    alt: 'Insígnia Glacier Badge (Ginásio de Mahogany)',
  },
  'hgss-cap-10': {
    src: risingBadgeImg,
    alt: 'Insígnia Rising Badge (Ginásio de Blackthorn)',
  },
  'hgss-cap-14': {
    src: earthBadgeImg,
    alt: 'Insígnia Earth Badge (Ginásio de Viridian)',
  },
  'em-cap-02': {
    src: stoneBadgeImg,
    alt: 'Insígnia Stone Badge (Ginásio de Rustboro)',
  },
  'em-cap-03': {
    src: knuckleBadgeImg,
    alt: 'Insígnia Knuckle Badge (Ginásio de Dewford)',
  },
  'em-cap-04': {
    src: dynamoBadgeImg,
    alt: 'Insígnia Dynamo Badge (Ginásio de Mauville)',
  },
  'em-cap-05': {
    src: heatBadgeImg,
    alt: 'Insígnia Heat Badge (Ginásio de Lavaridge)',
  },
  'em-cap-06': {
    src: balanceBadgeImg,
    alt: 'Insígnia Balance Badge (Ginásio de Petalburg)',
  },
  'em-cap-07': {
    src: featherBadgeImg,
    alt: 'Insígnia Feather Badge (Ginásio de Fortree)',
  },
  'em-cap-09': {
    src: mindBadgeImg,
    alt: 'Insígnia Mind Badge (Ginásio de Mossdeep)',
  },
  'em-cap-10': {
    src: rainBadgeImg,
    alt: 'Insígnia Rain Badge (Ginásio de Sootopolis)',
  },
  'rs-cap-01': {
    src: stoneBadgeImg,
    alt: 'Insígnia Stone Badge (Ginásio de Rustboro)',
  },
  'rs-cap-02': {
    src: knuckleBadgeImg,
    alt: 'Insígnia Knuckle Badge (Ginásio de Dewford)',
  },
  'rs-cap-03': {
    src: dynamoBadgeImg,
    alt: 'Insígnia Dynamo Badge (Ginásio de Mauville)',
  },
  'rs-cap-04': {
    src: heatBadgeImg,
    alt: 'Insígnia Heat Badge (Ginásio de Lavaridge)',
  },
  'rs-cap-05': {
    src: balanceBadgeImg,
    alt: 'Insígnia Balance Badge (Ginásio de Petalburg)',
  },
  'rs-cap-06': {
    src: featherBadgeImg,
    alt: 'Insígnia Feather Badge (Ginásio de Fortree)',
  },
  'rs-cap-08': {
    src: mindBadgeImg,
    alt: 'Insígnia Mind Badge (Ginásio de Mossdeep)',
  },
  'rs-cap-09': {
    src: rainBadgeImg,
    alt: 'Insígnia Rain Badge (Ginásio de Sootopolis)',
  },
  'pt-cap-02': {
    src: coalBadgeImg,
    alt: 'Insígnia Coal Badge (Ginásio de Oreburgh)',
  },
  'pt-cap-03': {
    src: forestBadgeImg,
    alt: 'Insígnia Forest Badge (Ginásio de Eterna)',
  },
  'pt-cap-04': {
    src: relicBadgeImg,
    alt: 'Insígnia Relic Badge (Ginásio de Hearthome)',
  },
  'pt-cap-05': {
    src: cobbleBadgeImg,
    alt: 'Insígnia Cobble Badge (Ginásio de Veilstone)',
  },
  'pt-cap-06': {
    src: fenBadgeImg,
    alt: 'Insígnia Fen Badge (Ginásio de Pastoria)',
  },
  'pt-cap-07': {
    src: mineBadgeImg,
    alt: 'Insígnia Mine Badge (Ginásio de Canalave)',
  },
  'pt-cap-08': {
    src: icicleBadgeImg,
    alt: 'Insígnia Icicle Badge (Ginásio de Snowpoint)',
  },
  'pt-cap-11': {
    src: beaconBadgeImg,
    alt: 'Insígnia Beacon Badge (Ginásio de Sunyshore)',
  },
  'dp-cap-02': {
    src: coalBadgeImg,
    alt: 'Insígnia Coal Badge (Ginásio de Oreburgh)',
  },
  'dp-cap-03': {
    src: forestBadgeImg,
    alt: 'Insígnia Forest Badge (Ginásio de Eterna)',
  },
  'dp-cap-04': {
    src: cobbleBadgeImg,
    alt: 'Insígnia Cobble Badge (Ginásio de Veilstone)',
  },
  'dp-cap-05': {
    src: fenBadgeImg,
    alt: 'Insígnia Fen Badge (Ginásio de Pastoria)',
  },
  'dp-cap-06': {
    src: relicBadgeImg,
    alt: 'Insígnia Relic Badge (Ginásio de Hearthome)',
  },
  'dp-cap-07': {
    src: mineBadgeImg,
    alt: 'Insígnia Mine Badge (Ginásio de Canalave)',
  },
  'dp-cap-08': {
    src: icicleBadgeImg,
    alt: 'Insígnia Icicle Badge (Ginásio de Snowpoint)',
  },
  'dp-cap-11': {
    src: beaconBadgeImg,
    alt: 'Insígnia Beacon Badge (Ginásio de Sunyshore)',
  },
  'bw-cap-02': {
    src: trioBadgeImg,
    alt: 'Insígnia Trio Badge (Ginásio de Striaton)',
  },
  'bw-cap-03': {
    src: basicBadgeImg,
    alt: 'Insígnia Basic Badge (Ginásio de Nacrene)',
  },
  'bw-cap-04': {
    src: insectBadgeImg,
    alt: 'Insígnia Insect Badge (Ginásio de Castelia)',
  },
  'bw-cap-05': {
    src: boltBadgeImg,
    alt: 'Insígnia Bolt Badge (Ginásio de Nimbasa)',
  },
  'bw-cap-06': {
    src: quakeBadgeImg,
    alt: 'Insígnia Quake Badge (Ginásio de Driftveil)',
  },
  'bw-cap-07': {
    src: jetBadgeImg,
    alt: 'Insígnia Jet Badge (Ginásio de Mistralton)',
  },
  'bw-cap-09': {
    src: freezeBadgeImg,
    alt: 'Insígnia Freeze Badge (Ginásio de Icirrus)',
  },
  'bw-cap-10': {
    src: legendBadgeImg,
    alt: 'Insígnia Legend Badge (Ginásio de Opelucid)',
  },
  'b2w2-cap-02': {
    src: basicBadgeImg,
    alt: 'Insígnia Basic Badge (Ginásio de Aspertia)',
  },
  'b2w2-cap-03': {
    src: toxicBadgeImg,
    alt: 'Insígnia Toxic Badge (Ginásio de Virbank)',
  },
  'b2w2-cap-04': {
    src: insectBadgeImg,
    alt: 'Insígnia Insect Badge (Ginásio de Castelia)',
  },
  'b2w2-cap-05': {
    src: boltBadgeImg,
    alt: 'Insígnia Bolt Badge (Ginásio de Nimbasa)',
  },
  'b2w2-cap-06': {
    src: quakeBadgeImg,
    alt: 'Insígnia Quake Badge (Ginásio de Driftveil)',
  },
  'b2w2-cap-08': {
    src: jetBadgeImg,
    alt: 'Insígnia Jet Badge (Ginásio de Mistralton)',
  },
  'b2w2-cap-10': {
    src: legendBadgeImg,
    alt: 'Insígnia Legend Badge (Ginásio de Opelucid)',
  },
  'b2w2-cap-11': {
    src: waveBadgeImg,
    alt: 'Insígnia Wave Badge (Ginásio de Humilau)',
  },
  'oras-cap-01': {
    src: stoneBadgeImg,
    alt: 'Insígnia Stone Badge (Ginásio de Rustboro)',
  },
  'oras-cap-02': {
    src: knuckleBadgeImg,
    alt: 'Insígnia Knuckle Badge (Ginásio de Dewford)',
  },
  'oras-cap-03': {
    src: dynamoBadgeImg,
    alt: 'Insígnia Dynamo Badge (Ginásio de Mauville)',
  },
  'oras-cap-04': {
    src: heatBadgeImg,
    alt: 'Insígnia Heat Badge (Ginásio de Lavaridge)',
  },
  'oras-cap-05': {
    src: balanceBadgeImg,
    alt: 'Insígnia Balance Badge (Ginásio de Petalburg)',
  },
  'oras-cap-06': {
    src: featherBadgeImg,
    alt: 'Insígnia Feather Badge (Ginásio de Fortree)',
  },
  'oras-cap-07': {
    src: mindBadgeImg,
    alt: 'Insígnia Mind Badge (Ginásio de Mossdeep)',
  },
  'oras-cap-09': {
    src: rainBadgeImg,
    alt: 'Insígnia Rain Badge (Ginásio de Sootopolis)',
  },
  'lgpe-cap-01': {
    src: boulderBadgeImg,
    alt: 'Insígnia Boulder Badge (Ginásio de Pewter)',
  },
  'lgpe-cap-02': {
    src: cascadeBadgeImg,
    alt: 'Insígnia Cascade Badge (Ginásio de Cerulean)',
  },
  'lgpe-cap-03': {
    src: thunderBadgeImg,
    alt: 'Insígnia Thunder Badge (Ginásio de Vermilion)',
  },
  'lgpe-cap-04': {
    src: rainbowBadgeImg,
    alt: 'Insígnia Rainbow Badge (Ginásio de Celadon)',
  },
  'lgpe-cap-06': {
    src: soulBadgeImg,
    alt: 'Insígnia Soul Badge (Ginásio de Fuchsia)',
  },
  'lgpe-cap-07': {
    src: marshBadgeImg,
    alt: 'Insígnia Marsh Badge (Ginásio de Saffron)',
  },
  'lgpe-cap-08': {
    src: volcanoBadgeImg,
    alt: 'Insígnia Volcano Badge (Ginásio de Cinnabar)',
  },
  'lgpe-cap-09': {
    src: earthBadgeImg,
    alt: 'Insígnia Earth Badge (Ginásio de Viridian)',
  },
  'bdsp-cap-01': {
    src: coalBadgeImg,
    alt: 'Insígnia Coal Badge (Ginásio de Oreburgh)',
  },
  'bdsp-cap-02': {
    src: forestBadgeImg,
    alt: 'Insígnia Forest Badge (Ginásio de Eterna)',
  },
  'bdsp-cap-04': {
    src: cobbleBadgeImg,
    alt: 'Insígnia Cobble Badge (Ginásio de Veilstone)',
  },
  'bdsp-cap-05': {
    src: fenBadgeImg,
    alt: 'Insígnia Fen Badge (Ginásio de Pastoria)',
  },
  'bdsp-cap-06': {
    src: relicBadgeImg,
    alt: 'Insígnia Relic Badge (Ginásio de Hearthome)',
  },
  'bdsp-cap-07': {
    src: mineBadgeImg,
    alt: 'Insígnia Mine Badge (Ginásio de Canalave)',
  },
  'bdsp-cap-08': {
    src: icicleBadgeImg,
    alt: 'Insígnia Icicle Badge (Ginásio de Snowpoint)',
  },
  'bdsp-cap-09': {
    src: beaconBadgeImg,
    alt: 'Insígnia Beacon Badge (Ginásio de Sunyshore)',
  },
  'xy-cap-02': {
    src: kalosBugBadgeImg,
    alt: 'Insígnia Bug Badge (Ginásio de Santalune)',
  },
  'xy-cap-03': {
    src: kalosCliffBadgeImg,
    alt: 'Insígnia Cliff Badge (Ginásio de Cyllage)',
  },
  'xy-cap-04': {
    src: kalosRumbleBadgeImg,
    alt: 'Insígnia Rumble Badge (Ginásio de Shalour)',
  },
  'xy-cap-05': {
    src: kalosPlantBadgeImg,
    alt: 'Insígnia Plant Badge (Ginásio de Coumarine)',
  },
  'xy-cap-06': {
    src: kalosVoltageBadgeImg,
    alt: 'Insígnia Voltage Badge (Ginásio de Lumiose)',
  },
  'xy-cap-07': {
    src: kalosFairyBadgeImg,
    alt: 'Insígnia Fairy Badge (Ginásio de Laverre)',
  },
  'xy-cap-08': {
    src: kalosPsychicBadgeImg,
    alt: 'Insígnia Psychic Badge (Ginásio de Anistar)',
  },
  'xy-cap-10': {
    src: kalosIcebergBadgeImg,
    alt: 'Insígnia Iceberg Badge (Ginásio de Snowbelle)',
  },
  'swsh-cap-02': {
    src: galarGrassBadgeImg,
    alt: 'Insígnia Grass Badge (Ginásio de Turffield)',
  },
  'swsh-cap-03': {
    src: galarWaterBadgeImg,
    alt: 'Insígnia Water Badge (Ginásio de Hulbury)',
  },
  'swsh-cap-04': {
    src: galarFireBadgeImg,
    alt: 'Insígnia Fire Badge (Ginásio de Motostoke)',
  },
  'swsh-cap-05:sword': {
    src: galarFightingBadgeImg,
    alt: 'Insígnia Fighting Badge (Ginásio de Stow-on-Side — Bea)',
    title: 'Fighting Badge (Bea)',
  },
  'swsh-cap-05:shield': {
    src: galarGhostBadgeImg,
    alt: 'Insígnia Ghost Badge (Ginásio de Stow-on-Side — Allister)',
    title: 'Ghost Badge (Allister)',
  },
  'swsh-cap-06': {
    src: galarFairyBadgeImg,
    alt: 'Insígnia Fairy Badge (Ginásio de Ballonlea — Opal)',
    title: 'Fairy Badge (Opal)',
  },
  'swsh-cap-07:sword': {
    src: galarRockBadgeImg,
    alt: 'Insígnia Rock Badge (Ginásio de Circhester — Gordie)',
    title: 'Rock Badge (Gordie)',
  },
  'swsh-cap-07:shield': {
    src: galarIceBadgeImg,
    alt: 'Insígnia Ice Badge (Ginásio de Circhester — Melony)',
    title: 'Ice Badge (Melony)',
  },
  'swsh-cap-08': {
    src: galarDarkBadgeImg,
    alt: 'Insígnia Dark Badge (Ginásio de Spikemuth — Piers)',
    title: 'Dark Badge (Piers)',
  },
  'swsh-cap-09': {
    src: galarDragonBadgeImg,
    alt: 'Insígnia Dragon Badge (Ginásio de Hammerlocke — Raihan)',
    title: 'Dragon Badge (Raihan)',
  },
  'sv-cap-01': {
    src: paldeaBugBadgeImg,
    alt: 'Insígnia Bug Badge (Ginásio de Cortondo — Katy)',
    title: 'Bug Badge (Katy)',
  },
  'sv-cap-02': {
    src: paldeaTitanRockBadgeImg,
    alt: 'Insígnia Rock Titan Badge (Titã Stony Cliff — Klawf)',
    title: 'Rock Titan Badge (Klawf)',
  },
  'sv-cap-03': {
    src: paldeaGrassBadgeImg,
    alt: 'Insígnia Grass Badge (Ginásio de Artazon — Brassius)',
    title: 'Grass Badge (Brassius)',
  },
  'sv-cap-04': {
    src: paldeaTitanFlyingBadgeImg,
    alt: 'Insígnia Flying Titan Badge (Titã Open Sky — Bombirdier)',
    title: 'Flying Titan Badge (Bombirdier)',
  },
  'sv-cap-05': {
    src: paldeaStarDarkBadgeImg,
    alt: 'Insígnia Dark Crew Badge (Team Star Segin Squad — Giacomo)',
    title: 'Dark Crew Badge (Giacomo)',
  },
  'sv-cap-06': {
    src: paldeaElectricBadgeImg,
    alt: 'Insígnia Electric Badge (Ginásio de Levincia — Iono)',
    title: 'Electric Badge (Iono)',
  },
  'sv-cap-07': {
    src: paldeaStarFireBadgeImg,
    alt: 'Insígnia Fire Crew Badge (Team Star Schedar Squad — Mela)',
    title: 'Fire Crew Badge (Mela)',
  },
  'sv-cap-08': {
    src: paldeaTitanSteelBadgeImg,
    alt: 'Insígnia Steel Titan Badge (Titã Lurking Steel — Orthworm)',
    title: 'Steel Titan Badge (Orthworm)',
  },
  'sv-cap-09': {
    src: paldeaWaterBadgeImg,
    alt: 'Insígnia Water Badge (Ginásio de Cascarrafa — Kofu)',
    title: 'Water Badge (Kofu)',
  },
  'sv-cap-10': {
    src: paldeaStarPoisonBadgeImg,
    alt: 'Insígnia Poison Crew Badge (Team Star Navi Squad — Atticus)',
    title: 'Poison Crew Badge (Atticus)',
  },
  'sv-cap-11': {
    src: paldeaNormalBadgeImg,
    alt: 'Insígnia Normal Badge (Ginásio de Medali — Larry)',
    title: 'Normal Badge (Larry)',
  },
  'sv-cap-12': {
    src: paldeaGhostBadgeImg,
    alt: 'Insígnia Ghost Badge (Ginásio de Montenevera — Ryme)',
    title: 'Ghost Badge (Ryme)',
  },
  'sv-cap-13:scarlet': {
    src: paldeaTitanGroundBadgeImg,
    alt: 'Insígnia Ground Titan Badge (Titã Quaking Earth — Great Tusk)',
    title: 'Ground Titan Badge (Great Tusk)',
  },
  'sv-cap-13:violet': {
    src: paldeaTitanGroundBadgeImg,
    alt: 'Insígnia Ground Titan Badge (Titã Quaking Earth — Iron Treads)',
    title: 'Ground Titan Badge (Iron Treads)',
  },
  'sv-cap-14': {
    src: paldeaPsychicBadgeImg,
    alt: 'Insígnia Psychic Badge (Ginásio de Alfornada — Tulip)',
    title: 'Psychic Badge (Tulip)',
  },
  'sv-cap-15': {
    src: paldeaIceBadgeImg,
    alt: 'Insígnia Ice Badge (Ginásio de Glaseado — Grusha)',
    title: 'Ice Badge (Grusha)',
  },
  'sv-cap-16': {
    src: paldeaStarFairyBadgeImg,
    alt: 'Insígnia Fairy Crew Badge (Team Star Ruchbah Squad — Ortega)',
    title: 'Fairy Crew Badge (Ortega)',
  },
  'sv-cap-17': {
    src: paldeaTitanDragonBadgeImg,
    alt: 'Insígnia Dragon Titan Badge (Titã False Dragon — Dondozo & Tatsugiri)',
    title: 'Dragon Titan Badge (Dondozo & Tatsugiri)',
  },
  'sv-cap-18': {
    src: paldeaStarFightingBadgeImg,
    alt: 'Insígnia Fighting Crew Badge (Team Star Caph Squad — Eri)',
    title: 'Fighting Crew Badge (Eri)',
  },
};

function getGymBadgeArt(chapterId: string, gameId: string): GymBadgeArt[] {
  const entry = GYM_BADGE_ART[`${chapterId}:${gameId}`] ?? GYM_BADGE_ART[chapterId];
  if (!entry) return [];
  return Array.isArray(entry) ? entry : [entry];
}

export default function WalkthroughView({
  activeGameId,
  raGameId,
  activeChapterId,
  onSelectChapter,
  starter,
  completedStepIds,
  onToggleStep,
  caughtPokemonIds,
  onToggleCaught,
  teamPokemonIds,
  manualAchievementIds,
  onToggleManualAchievement,
  liveData,
  showPokemonSprites,
  spriteStyle,
  compactMode = false,
  expertMode = false,
  floatingMapEnabled = false,
}: WalkthroughViewProps) {
  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const [achLang, setAchLang] = useState<'pt' | 'en'>('pt');
  const [captureFilter, setCaptureFilter] = useState<'todas' | 'prioritarias'>(
    'todas'
  );
  const [stepFilter, setStepFilter] = useState<
    'todos' | 'pendentes' | 'perdiveis'
  >('todos');
  const [isMapOpen, setIsMapOpen] = useState(false);
  const stepsCardRef = useRef<HTMLDivElement | null>(null);
  const chapterNavRef = useRef<HTMLDivElement | null>(null);
  const { isOpen, setOpen, toggle, setAll } = useCollapsibleSections(
    !compactMode,
    `pokeplatina:ui-collapse:walkthrough:${activeGameId}`
  );

  const isKantoMapAvailable = isKantoMapGame(activeGameId);
  const regionMap = isKantoMapAvailable ? null : getRegionMapForGame(activeGameId);
  const isMapAvailable = isKantoMapAvailable || regionMap !== null;
  const isRby = isRbyGame(activeGameId);
  const isGen6 = isGen6PlusGame(activeGameId);
  const isGs = isGoldSilverGame(activeGameId);
  const isCrystal = isCrystalGame(activeGameId);
  const isHgss = isHgssGame(activeGameId);
  const isEmerald = isEmeraldGame(activeGameId);
  const isRs = isRubySapphireGame(activeGameId);
  const isDp = isDiamondPearlGame(activeGameId);
  const isPlatinum = isPlatinumGame(activeGameId);
  const isBw = isBlackWhiteGame(activeGameId);
  const isBw2 = isBlackWhite2Game(activeGameId);
  const chapters = getChaptersForGame(activeGameId);

  const chapterIndex = Math.max(
    0,
    chapters.findIndex((c) => c.id === activeChapterId)
  );
  const chapter = chapters[chapterIndex] ?? chapters[0];
  const prevChapter = chapterIndex > 0 ? chapters[chapterIndex - 1] : null;
  const nextChapter =
    chapterIndex < chapters.length - 1 ? chapters[chapterIndex + 1] : null;

  const renderMapPanel = (minimal: boolean, onClose: () => void) => {
    const focusKey = `walkthrough-${activeGameId}-${chapter.id}`;

    if (isKantoMapAvailable) {
      const chNum = getKantoChapterNumberFromId(chapter.id) ?? '01';
      const seq =
        KANTO_CHAPTER_SEQUENCES[chNum] ?? KANTO_CHAPTER_SEQUENCES['01'];
      return (
        <KantoMapPanel
          activeGameId={activeGameId}
          caughtPokemonIds={caughtPokemonIds}
          trailNodeIds={seq.trail}
          trailLabel={seq.trailLabel}
          initialSelectedNodeId={seq.focusNodeId}
          activeChapterId={chapter.id}
          focusKey={focusKey}
          minimal={minimal}
          onClose={onClose}
          onNavigateToChapter={onSelectChapter}
        />
      );
    }

    if (regionMap) {
      const chNum = extractChapterNum(chapter.id);
      const seq = regionMap.getChapterSequence(activeGameId, chapter.id, chNum);
      return (
        <RegionMapPanel
          regionMap={regionMap}
          activeGameId={activeGameId}
          caughtPokemonIds={caughtPokemonIds}
          trailNodeIds={seq.trail}
          trailLabel={seq.trailLabel}
          initialSelectedNodeId={seq.focusNodeId}
          activeChapterId={chapter.id}
          focusKey={focusKey}
          minimal={minimal}
          onClose={onClose}
          onNavigateToChapter={onSelectChapter}
        />
      );
    }

    return null;
  };

  const teamSpecies = resolveTeamSpeciesList(activeGameId, teamPokemonIds);
  const starterPokemonId = STARTER_POKEMON_IDS[starter] ?? 1;
  const starterDisplayName = starter.charAt(0).toUpperCase() + starter.slice(1);

  let nextPendingChapter: {
    chapter: (typeof chapters)[number];
    step: (typeof chapters)[number]['steps'][number];
  } | null = null;
  for (const ch of chapters) {
    const nextStep = ch.steps.find((s) => !completedStepIds.includes(s.id));
    if (nextStep) {
      nextPendingChapter = { chapter: ch, step: nextStep };
      break;
    }
  }

  const jumpToNextPending = () => {
    if (!nextPendingChapter) return;
    if (nextPendingChapter.chapter.id !== chapter.id) {
      onSelectChapter(nextPendingChapter.chapter.id);
    }
    if (!isOpen('steps-card', true)) {
      toggle('steps-card', true);
    }
    window.requestAnimationFrame(() => {
      stepsCardRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  const builtinAchievements = getBuiltinAchievementsByGame(
    activeGameId,
    raGameId
  );

  const chapterAchievements = builtinAchievements.filter((ach) =>
    chapter.relatedAchievementIds.includes(ach.id.replace(/^(lg|ss)-/, ''))
  );

  const hasLiveAchievements =
    raGameId > 0 &&
    Boolean(liveData?.configured) &&
    liveData?.gameId === raGameId &&
    Array.isArray(liveData?.achievements) &&
    (liveData?.achievements?.length ?? 0) > 0;

  const isGameOnlyLive = Boolean(liveData?.gameOnly);

  const chapterLiveAchievements = hasLiveAchievements
    ? (liveData?.achievements ?? []).filter(
        (ach) =>
          inferChapterForLiveAchievement(
            ach.title,
            ach.description,
            isRby || isRs || isDp || isGs || isCrystal || isBw || isBw2
              ? activeGameId
              : isPlatinum
              ? 'platinum'
              : isEmerald
              ? 'emerald'
              : isHgss
          ) === chapter.id
      )
    : [];

  const starterSpecificNote = STARTER_EXTRA_ADVICE[starter]?.[chapter.id];
  const adaptedEncounters = chapter.keyEncounters.map((enc) =>
    adaptEncounterForGame(enc, activeGameId)
  );
  const priorityEncounters = adaptedEncounters.filter(
    (enc) => enc.priority !== 'recomendado'
  );
  const visibleEncounters =
    captureFilter === 'prioritarias' && priorityEncounters.length > 0
      ? priorityEncounters
      : adaptedEncounters;

  const chapterDoneCount = chapter.steps.filter((s) =>
    completedStepIds.includes(s.id)
  ).length;
  const missableStepsInChapter = chapter.steps.filter((s) => s.isMissable);
  const effectiveStepFilter =
    stepFilter === 'perdiveis' && missableStepsInChapter.length === 0
      ? 'todos'
      : stepFilter;
  const visibleSteps = chapter.steps.filter((s) => {
    if (effectiveStepFilter === 'pendentes') {
      return !completedStepIds.includes(s.id);
    }
    if (effectiveStepFilter === 'perdiveis') {
      return Boolean(s.isMissable);
    }
    return true;
  });
  const firstPendingStepInChapter = chapter.steps.find(
    (s) => !completedStepIds.includes(s.id)
  );

  const chapterCollapsibleIds = [
    'header-details',
    ...chapter.steps.map((s) => `step-${s.id}`),
    'gym',
    'captures',
    'achievements',
  ];

  const allStepDescIds = chapter.steps.map((s) => `step-${s.id}`);
  const anyStepDescOpen = chapter.steps.some((s) => {
    const isDone = completedStepIds.includes(s.id);
    return isOpen(`step-${s.id}`, !isDone && !compactMode);
  });

  return (
    <div
      className={`mx-auto max-w-[1360px] px-4 sm:px-6 ${
        compactMode ? 'py-4' : 'py-5 lg:py-7'
      }`}
    >
      {/* Mobile / Tablet Compact Chapter Picker */}
      <div
        className={`mb-4 lg:hidden p-3.5 ${
          isVibrant
            ? tokens.surfaces.card
            : 'rounded-2xl border border-slate-200/90 bg-white'
        }`}
      >
        <label
          htmlFor="mobile-chapter-select"
          className={`block text-xs mb-1.5 ${
            isVibrant ? 'font-bold text-slate-700' : 'font-medium text-slate-500'
          }`}
        >
          Capítulo ativo ({chapterIndex + 1} de {chapters.length})
        </label>
        <select
          id="mobile-chapter-select"
          value={chapter.id}
          onChange={(e) => onSelectChapter(e.target.value)}
          className={
            isVibrant
              ? tokens.controls.input
              : 'w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-red-600 focus:bg-white focus:outline-none'
          }
        >
          {chapters.map((ch) => {
            const done = ch.steps.filter((s) =>
              completedStepIds.includes(s.id)
            ).length;
            return (
              <option key={ch.id} value={ch.id}>
                Cap. {ch.number} — {ch.title} ({done}/{ch.steps.length})
              </option>
            );
          })}
        </select>
      </div>

      <div
        className={`grid grid-cols-1 lg:grid-cols-12 ${
          compactMode ? 'gap-4' : 'gap-6'
        }`}
      >
        {/* Desktop Sidebar Chapter Navigator */}
        <aside className="hidden lg:block lg:col-span-4 xl:col-span-3">
          <div
            className={`sticky top-20 overflow-hidden ${tokens.surfaces.card}`}
          >
            <div
              className={`flex items-center justify-between gap-2 ${
                tokens.surfaces.headerBand
              } ${compactMode ? 'px-4 py-3' : 'px-4 py-3.5'}`}
            >
              <h2 className="font-display text-sm font-bold tracking-tight text-slate-900">
                Capítulos da Jornada
              </h2>
              <span
                className={
                  isVibrant
                    ? 'rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono tabular-nums text-xs font-bold text-slate-700'
                    : 'font-mono tabular-nums text-xs text-slate-400'
                }
              >
                {chapters.length}
              </span>
            </div>

            <div className="max-h-[calc(100vh-8.5rem)] overflow-y-auto p-2 space-y-1">
              {chapters.map((ch) => {
                const isSelected = ch.id === chapter.id;
                const doneCount = ch.steps.filter((s) =>
                  completedStepIds.includes(s.id)
                ).length;
                const allDone = doneCount === ch.steps.length;
                const hasPendingMissable =
                  !allDone &&
                  (ch.missableAlerts.length > 0 ||
                    ch.steps.some(
                      (s) => s.isMissable && !completedStepIds.includes(s.id)
                    ));

                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => onSelectChapter(ch.id)}
                    className={`w-full text-left rounded-xl px-3 transition-all flex items-start justify-between gap-2.5 ${
                      compactMode ? 'py-2' : 'py-2.5'
                    } ${
                      isVibrant
                        ? isSelected
                          ? 'border-2 border-slate-900 bg-red-700 text-white shadow-[0_2px_0_0_#0F172A]'
                          : 'border border-transparent bg-white text-slate-700 hover:border-slate-200 hover:bg-slate-50/90'
                        : isSelected
                        ? 'border border-red-200/80 bg-red-50/70 text-slate-900'
                        : 'border border-transparent bg-white text-slate-700 hover:bg-slate-50/90'
                    }`}
                  >
                    <div className="min-w-0">
                      <div
                        className={`flex items-center gap-1.5 text-[11px] font-mono tabular-nums ${
                          isVibrant && isSelected
                            ? 'text-red-100'
                            : 'text-slate-500'
                        }`}
                      >
                        <span
                          className={
                            isSelected
                              ? isVibrant
                                ? 'text-white font-bold'
                                : 'text-red-700 font-semibold'
                              : ''
                          }
                        >
                          Cap. {ch.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{ch.recommendedLevelRange}</span>
                        {hasPendingMissable && (
                          <AlertTriangle
                            className={`h-3 w-3 shrink-0 ${
                              isVibrant && isSelected
                                ? 'text-amber-300'
                                : 'text-amber-600'
                            }`}
                            aria-label="Capítulo com alerta perdível pendente"
                          />
                        )}
                      </div>
                      <p
                        className={`mt-0.5 text-xs sm:text-[13px] font-semibold leading-snug ${
                          isSelected
                            ? isVibrant
                              ? 'text-white font-bold'
                              : 'text-red-800'
                            : 'text-slate-900'
                        }`}
                      >
                        {ch.title}
                      </p>
                    </div>
                    <span
                      className={`mt-0.5 font-mono tabular-nums text-xs shrink-0 ${
                        isSelected
                          ? isVibrant
                            ? 'text-white font-bold'
                            : 'text-red-700 font-semibold'
                          : allDone
                          ? 'text-emerald-700 font-semibold'
                          : 'text-slate-400'
                      }`}
                    >
                      {doneCount}/{ch.steps.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Main Chapter Content */}
        <div
          className={`lg:col-span-8 xl:col-span-9 ${
            compactMode ? 'space-y-3.5' : 'space-y-5'
          }`}
        >
          {/* Focused Chapter Header Card */}
          <div
            className={`${tokens.surfaces.card} ${
              compactMode ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex flex-col gap-2.5 xl:flex-row xl:items-center xl:justify-between">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={
                      isVibrant
                        ? 'rounded-full bg-red-700 px-3 py-0.5 font-mono text-[11px] font-bold text-white'
                        : 'rounded-md border border-red-200/70 bg-red-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-red-700'
                    }
                  >
                    Capítulo {chapter.number}
                  </span>
                  <span
                    className={
                      isVibrant
                        ? 'inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-800'
                        : 'inline-flex items-center gap-1 text-slate-500'
                    }
                  >
                    <Route
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isVibrant ? 'text-blue-600' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{chapter.regionArea}</span>
                  </span>
                  <span
                    className={
                      isVibrant
                        ? 'rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono tabular-nums text-[11px] font-semibold text-slate-700'
                        : 'rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 font-mono tabular-nums text-[11px] font-medium text-slate-600'
                    }
                  >
                    {chapter.recommendedLevelRange}
                  </span>
                  {chapter.missableAlerts.length > 0 &&
                    !isOpen('header-details') && (
                      <span
                        className={
                          isVibrant
                            ? 'inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900'
                            : 'inline-flex items-center gap-1 font-medium text-amber-800'
                        }
                      >
                        <AlertTriangle
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{chapter.missableAlerts.length} alerta perdível</span>
                      </span>
                    )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <div
                    className={
                      isVibrant
                        ? 'hidden sm:inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs text-slate-600'
                        : 'hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-500'
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setAll(chapterCollapsibleIds, true)}
                      className="font-semibold hover:text-slate-950 transition-colors"
                    >
                      Expandir
                    </button>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={() => setAll(chapterCollapsibleIds, false)}
                      className="font-semibold hover:text-slate-950 transition-colors"
                    >
                      Minimizar
                    </button>
                  </div>

                  {nextPendingChapter &&
                    nextPendingChapter.chapter.id !== chapter.id && (
                      <button
                        type="button"
                        onClick={jumpToNextPending}
                        className={
                          isVibrant
                            ? 'inline-flex items-center gap-1.5 rounded-full border-2 border-slate-900 bg-red-700 px-3.5 py-1.5 text-xs font-bold text-white shadow-[0_2px_0_0_#0F172A] hover:bg-red-800 transition-all whitespace-nowrap shrink-0'
                            : 'inline-flex items-center gap-1.5 rounded-full bg-red-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-red-800 transition-colors whitespace-nowrap shrink-0'
                        }
                      >
                        <span>
                          Próx. pendente (Cap. {nextPendingChapter.chapter.number})
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}

                  {isMapAvailable && (
                    <button
                      type="button"
                      onClick={() => setIsMapOpen((prev) => !prev)}
                      aria-expanded={isMapOpen}
                      className={
                        isVibrant
                          ? `inline-flex items-center gap-1.5 rounded-full border-2 border-slate-900 px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                              isMapOpen
                                ? 'bg-slate-900 text-white'
                                : 'bg-white text-slate-900 hover:bg-slate-50'
                            }`
                          : `inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                              isMapOpen
                                ? 'border-red-200 bg-red-50 text-red-700'
                                : 'border-slate-200/90 bg-white text-slate-700 hover:bg-slate-50'
                            }`
                      }
                    >
                      <MapIcon
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        {isMapOpen ? 'Ocultar mapa' : 'Ver rota no mapa'}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => toggle('header-details')}
                    aria-expanded={isOpen('header-details')}
                    className={
                      isVibrant
                        ? 'inline-flex items-center gap-1.5 rounded-full border-2 border-slate-900 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-900 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0'
                        : 'inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0'
                    }
                  >
                    <span>
                      {isOpen('header-details')
                        ? 'Ocultar resumo'
                        : expertMode
                        ? 'Resumo'
                        : 'Resumo e dicas'}
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-slate-500 transition-transform duration-200 ${
                        isOpen('header-details') ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>

              <h1 className={`[text-wrap:balance] ${tokens.typography.pageTitle}`}>
                {chapter.title}
              </h1>
            </div>

            {isOpen('header-details') && (
              <>
                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    isVibrant ? 'text-slate-700' : 'text-slate-600'
                  }`}
                >
                  {adaptBeginnerTextForGame(chapter.summary, activeGameId)}
                </p>

                {/* Beginner Guidance */}
                {!expertMode && (
                  <div
                    className={`mt-4 rounded-xl p-3.5 sm:p-4 ${
                      isVibrant
                        ? 'border-2 border-blue-200 bg-blue-50/60'
                        : 'border border-blue-200/70 bg-blue-50/50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="shrink-0">
                        {showPokemonSprites ? (
                          <PokemonSprite
                            pokemonId={starterPokemonId}
                            name={starterDisplayName}
                            enabled={showPokemonSprites}
                            styleMode={spriteStyle}
                            size="sm"
                            frameClassName={
                              isVibrant
                                ? 'border-2 border-blue-200 bg-white'
                                : 'border-blue-200/70 bg-white'
                            }
                          />
                        ) : (
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-200/70 bg-white text-blue-600">
                            <Info className="h-4 w-4" aria-hidden="true" />
                          </div>
                        )}
                      </div>
                      <div className="space-y-1 text-xs sm:text-sm leading-relaxed text-slate-700">
                        <p>
                          {adaptBeginnerTextForGame(
                            chapter.beginnerNote,
                            activeGameId
                          )}
                        </p>
                        {starterSpecificNote && (
                          <p className="font-semibold text-blue-700">
                            Seu inicial ({starterDisplayName}):{' '}
                            {adaptBeginnerTextForGame(
                              starterSpecificNote,
                              activeGameId
                            )}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Missable Alerts */}
                {chapter.missableAlerts.length > 0 && (
                  <div
                    className={`mt-3 rounded-xl p-3.5 sm:p-4 ${
                      isVibrant
                        ? 'border-2 border-amber-300 bg-amber-50/75'
                        : 'border border-amber-200/80 bg-amber-50/60'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertTriangle
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                        aria-hidden="true"
                      />
                      <div className="space-y-1 text-xs sm:text-sm text-amber-950">
                        <p className="font-bold text-amber-900">
                          Atenção: Pontos perdíveis
                        </p>
                        <ul className="space-y-1 text-amber-800">
                          {chapter.missableAlerts.map((alert, idx) => (
                            <li key={idx} className="leading-relaxed">
                              {alert}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {isMapOpen && renderMapPanel(false, () => setIsMapOpen(false))}

          {/* Checklist Steps */}
          <div
            ref={stepsCardRef}
            className={`scroll-mt-24 overflow-hidden ${tokens.surfaces.card}`}
          >
            <div
              className={`flex flex-col items-stretch gap-3 md:flex-row md:flex-wrap md:items-center md:justify-between ${
                tokens.surfaces.headerBand
              } ${compactMode ? 'px-4 py-3' : 'px-5 py-4 sm:px-6'}`}
            >
              <button
                type="button"
                onClick={() => toggle('steps-card', true)}
                aria-expanded={isOpen('steps-card', true)}
                className="inline-flex w-full md:w-auto items-center justify-between md:justify-start gap-3 text-left shrink-0 group rounded-lg select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1"
              >
                <div className="inline-flex items-center gap-3 min-w-0">
                  <div
                    className={
                      isVibrant
                        ? tokens.badges.iconWrapPrimary
                        : 'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600'
                    }
                  >
                    <ListChecks className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h2 className="font-display text-base font-bold text-slate-900 group-hover:text-red-700 transition-colors">
                        Passo a passo
                      </h2>
                      <ChevronDown
                        className={`hidden sm:inline-block h-4 w-4 text-slate-400 transition-transform duration-200 ${
                          isOpen('steps-card', true) ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="font-mono tabular-nums text-xs text-slate-500">
                      {chapterDoneCount} / {chapter.steps.length} concluídas
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`sm:hidden h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                    isOpen('steps-card', true) ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5">
                {!expertMode && isOpen('steps-card', true) && (
                  <button
                    type="button"
                    onClick={() => setAll(allStepDescIds, !anyStepDescOpen)}
                    className={`text-xs whitespace-nowrap transition-colors duration-150 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                      isVibrant
                        ? 'rounded-full border border-slate-300 bg-white px-3 py-1 font-semibold text-slate-700 hover:border-slate-900 hover:text-slate-950'
                        : 'rounded-md font-medium text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {anyStepDescOpen ? 'Minimizar detalhes' : 'Expandir detalhes'}
                  </button>
                )}

                {isOpen('steps-card', true) && (
                  <div
                    role="group"
                    aria-label="Filtrar passos do capítulo"
                    className={
                      isVibrant
                        ? `${tokens.controls.segmentedTrack} text-xs`
                        : 'inline-flex items-center gap-0.5 rounded-full border border-slate-200/90 bg-slate-50/90 p-1 text-xs'
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setStepFilter('todos')}
                      className={
                        isVibrant
                          ? `rounded-full border border-transparent px-3 py-1 font-bold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                              effectiveStepFilter === 'todos'
                                ? tokens.controls.segmentedActive
                                : tokens.controls.segmentedInactive
                            }`
                          : `rounded-full border px-3 py-1 font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                              effectiveStepFilter === 'todos'
                                ? 'bg-white text-slate-900 shadow-xs border-slate-200/70'
                                : 'border-transparent text-slate-600 hover:text-slate-900'
                            }`
                      }
                    >
                      Todos
                    </button>
                    <button
                      type="button"
                      onClick={() => setStepFilter('pendentes')}
                      className={
                        isVibrant
                          ? `rounded-full border border-transparent px-3 py-1 font-bold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                              effectiveStepFilter === 'pendentes'
                                ? tokens.controls.segmentedActiveAlt
                                : tokens.controls.segmentedInactive
                            }`
                          : `rounded-full border px-3 py-1 font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                              effectiveStepFilter === 'pendentes'
                                ? 'bg-white text-slate-900 shadow-xs border-slate-200/70'
                                : 'border-transparent text-slate-600 hover:text-slate-900'
                            }`
                      }
                    >
                      Pendentes
                    </button>
                    {missableStepsInChapter.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setStepFilter('perdiveis')}
                        className={
                          isVibrant
                            ? `rounded-full border border-transparent px-3 py-1 font-bold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                                effectiveStepFilter === 'perdiveis'
                                  ? 'bg-amber-400 text-slate-950 shadow-xs'
                                  : tokens.controls.segmentedInactive
                              }`
                            : `rounded-full border px-3 py-1 font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                                effectiveStepFilter === 'perdiveis'
                                  ? 'bg-white text-amber-800 shadow-xs border-amber-200/70'
                                  : 'border-transparent text-slate-600 hover:text-slate-900'
                              }`
                        }
                      >
                        Perdíveis ({missableStepsInChapter.length})
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>

            {isOpen('steps-card', true) && (
              <div className="divide-y divide-slate-100">
                {visibleSteps.length === 0 ? (
                  <div className="px-6 py-7 text-center space-y-2.5">
                    <p className="text-sm font-medium text-slate-700">
                      {effectiveStepFilter === 'pendentes'
                        ? 'Todos os passos deste capítulo já foram concluídos.'
                        : 'Nenhum passo encontrado para este filtro.'}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => setStepFilter('todos')}
                        className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors duration-150 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1"
                      >
                        Ver todos os passos
                      </button>
                      {nextPendingChapter &&
                        nextPendingChapter.chapter.id !== chapter.id && (
                          <button
                            type="button"
                            onClick={jumpToNextPending}
                            className="inline-flex items-center gap-1.5 rounded-full bg-red-700 px-4 py-1.5 text-xs font-semibold text-white hover:bg-red-800 transition-colors duration-150 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1"
                          >
                            <span>
                              Ir para Cap. {nextPendingChapter.chapter.number}
                            </span>
                            <ArrowRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </button>
                        )}
                    </div>
                  </div>
                ) : (
                  visibleSteps.map((step) => {
                    const index = chapter.steps.findIndex(
                      (s) => s.id === step.id
                    );
                    const checked = completedStepIds.includes(step.id);
                    const isNextStep = firstPendingStepInChapter?.id === step.id;
                    const stepDetailId = `step-${step.id}`;
                    const stepDefaultOpen = !checked && !compactMode;
                    const stepOpen = isOpen(stepDetailId, stepDefaultOpen);
                    const isCompactChecked = checked && !stepOpen;
                    const linkedAchievements = (step.achievementIds ?? [])
                      .map(
                        (achId) =>
                          chapterAchievements.find(
                            (ach) => ach.id.replace(/^(lg|ss)-/, '') === achId
                          ) ??
                          builtinAchievements.find(
                            (ach) => ach.id.replace(/^(lg|ss)-/, '') === achId
                          )
                      )
                      .filter(
                        (ach): ach is NonNullable<typeof ach> => Boolean(ach)
                      );
                    const hasLinkedAchievement = linkedAchievements.length > 0;
                    const linkedPoints = linkedAchievements.reduce(
                      (sum, ach) => sum + ach.points,
                      0
                    );
                    const linkedTooltip =
                      linkedAchievements.length > 0
                        ? `Conquista RetroAchievements: ${linkedAchievements
                            .map((ach) => `${ach.title} (${ach.points} pts)`)
                            .join(' · ')}`
                        : 'Conquista RetroAchievements';

                    const rowHighlightClass = step.isMissable && !checked
                      ? 'bg-amber-50/45 hover:bg-amber-50/70'
                      : isNextStep
                      ? 'bg-red-50/30 hover:bg-red-50/50'
                      : checked
                      ? 'bg-slate-50/40 hover:bg-slate-50/75'
                      : 'hover:bg-slate-50/60';

                    return (
                      <div
                        key={step.id}
                        className={`flex items-start gap-2 transition-colors ${rowHighlightClass}`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setOpen(stepDetailId, checked ? !compactMode : false);
                            onToggleStep(step.id);
                          }}
                          className={`flex-1 min-w-0 text-left flex items-start gap-3.5 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-600/70 ${
                            isCompactChecked
                              ? compactMode
                                ? expertMode
                                  ? 'px-4 py-2'
                                  : 'pl-4 py-2 pr-1'
                                : expertMode
                                ? 'px-6 py-2.5'
                                : 'pl-6 py-2.5 pr-1'
                              : compactMode
                              ? expertMode
                                ? 'px-4 py-2.5'
                                : 'pl-4 py-2.5 pr-1'
                              : expertMode
                              ? 'px-6 py-4'
                              : 'pl-6 py-4 pr-1'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-colors ${
                              isVibrant ? 'border-2' : 'border'
                            } ${
                              checked
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : isNextStep
                                ? isVibrant
                                  ? 'border-red-600 bg-white text-transparent'
                                  : 'border-red-500 bg-white text-transparent'
                                : isVibrant
                                ? 'border-slate-900/40 bg-white text-transparent'
                                : 'border-slate-300 bg-white text-transparent'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                          </span>

                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                              <span className="font-mono tabular-nums text-xs text-slate-400">
                                {String(index + 1).padStart(2, '0')}.
                              </span>
                              <span
                                className={`text-sm font-semibold ${
                                  checked
                                    ? 'text-slate-400 line-through'
                                    : 'text-slate-900'
                                }`}
                              >
                                {adaptBeginnerTextForGame(
                                  step.title,
                                  activeGameId
                                )}
                              </span>
                              {hasLinkedAchievement && (
                                <span
                                  title={linkedTooltip}
                                  aria-label={linkedTooltip}
                                  className={`${checked ? 'opacity-65' : ''} ${
                                    isVibrant
                                      ? 'inline-flex items-center gap-1 rounded-full border border-amber-400/80 bg-white px-2 py-0.5 text-[10px] font-bold text-amber-900'
                                      : 'inline-flex items-center gap-1 rounded-md border border-amber-200/70 bg-amber-50/70 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700'
                                  }`}
                                >
                                  <Trophy
                                    className="h-3 w-3 shrink-0 text-amber-600"
                                    aria-hidden="true"
                                  />
                                  <span className="font-mono tabular-nums">
                                    {linkedPoints > 0 ? `${linkedPoints}p` : 'RA'}
                                  </span>
                                </span>
                              )}
                              {isNextStep && (
                                <span
                                  className={
                                    isVibrant
                                      ? 'rounded-full bg-red-700 px-2.5 py-0.5 text-[11px] font-bold text-white'
                                      : 'rounded-md border border-red-200/70 bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700'
                                  }
                                >
                                  Próximo passo
                                </span>
                              )}
                              {step.isMissable && (
                                <span
                                  className={`${checked ? 'opacity-70' : ''} ${
                                    isVibrant
                                      ? 'inline-flex items-center gap-1 rounded-full border border-amber-400 bg-amber-300/90 px-2.5 py-0.5 text-[11px] font-bold text-slate-950'
                                      : 'inline-flex items-center gap-1 rounded-md border border-amber-200/80 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800'
                                  }`}
                                >
                                  <ShieldAlert
                                    className="h-3 w-3"
                                    aria-hidden="true"
                                  />
                                  <span>Perdível</span>
                                </span>
                              )}
                            </div>

                            {!expertMode && stepOpen && (
                              <>
                                <p
                                  className={`mt-1 text-xs sm:text-sm leading-relaxed ${
                                    checked ? 'text-slate-400' : 'text-slate-600'
                                  }`}
                                >
                                  {adaptBeginnerTextForGame(
                                    step.description,
                                    activeGameId
                                  )}
                                </p>
                                {step.isMissable && step.missableNote && (
                                  <p className="mt-1 text-xs font-semibold text-amber-800">
                                    {step.missableNote}
                                  </p>
                                )}
                              </>
                            )}
                          </div>
                        </button>

                        {!expertMode && (
                          <button
                            type="button"
                            onClick={() => toggle(stepDetailId, stepDefaultOpen)}
                            aria-expanded={stepOpen}
                            aria-label={`Alternar descrição de ${step.title}`}
                            className={`shrink-0 text-slate-400 hover:text-slate-700 transition-colors duration-150 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-600/70 ${
                              isCompactChecked
                                ? compactMode
                                  ? 'p-2 pr-4'
                                  : 'p-2.5 pr-6'
                                : compactMode
                                ? 'p-2.5 pr-4'
                                : 'p-4 pr-6'
                            }`}
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-200 ${
                                stepOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>

          {/* Gym / Boss Strategy */}
          {chapter.gymStrategy &&
            (() => {
              const specificBadges = getGymBadgeArt(chapter.id, activeGameId);
              const hasSpecificBadges = specificBadges.length > 0;
              const gymOpen = isOpen('gym');
              const teamMatchup = analyzeTeamAgainstGym(
                teamSpecies,
                chapter.gymStrategy,
                { isGen1: isRby, isGen6 }
              );
              const bossTeam = chapter.gymStrategy.teamPokemon ?? [];

              return (
                <div className={`overflow-hidden ${tokens.surfaces.card}`}>
                  <button
                    type="button"
                    onClick={() => toggle('gym')}
                    aria-expanded={gymOpen}
                    className={`w-full text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors ${
                      compactMode ? 'p-4' : 'px-5 py-4 sm:px-6'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span
                          className={
                            isVibrant
                              ? 'inline-flex items-center gap-1 rounded-full bg-red-700 px-2.5 py-0.5 text-[11px] font-bold text-white'
                              : 'inline-flex items-center gap-1.5 font-semibold text-red-700'
                          }
                        >
                          <Swords
                            className={`h-3.5 w-3.5 shrink-0 ${
                              isVibrant ? 'text-white' : 'text-red-600'
                            }`}
                            aria-hidden="true"
                          />
                          <span>Ginásio / Marco</span>
                        </span>
                        <span className="font-medium">
                          {chapter.gymStrategy.city}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900">
                        {chapter.gymStrategy.leader} —{' '}
                        {chapter.gymStrategy.badgeName}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-600 font-mono tabular-nums">
                        <span>Tipo: {chapter.gymStrategy.specialty}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          Cap Nv. {chapter.gymStrategy.recommendedLevel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Ás: {chapter.gymStrategy.acePokemon}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {hasSpecificBadges && (
                        <div className="flex items-center gap-1.5">
                          {specificBadges.map((badge) => (
                            <div
                              key={badge.alt}
                              className={`flex h-11 w-11 items-center justify-center p-1.5 ${tokens.achievements.badgeFrame}`}
                              title={badge.title ?? chapter.gymStrategy!.badgeName}
                            >
                              <Image
                                src={badge.src}
                                alt={badge.alt}
                                width={32}
                                height={32}
                                loading="lazy"
                                referrerPolicy="no-referrer"
                                className="h-7 w-7 object-contain"
                              />
                            </div>
                          ))}
                        </div>
                      )}
                      <ChevronDown
                        className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                          gymOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  {gymOpen && (
                    <div
                      className={`${
                        isVibrant
                          ? 'border-t-2 border-slate-900/10'
                          : 'border-t border-slate-100'
                      } ${
                        hasSpecificBadges
                          ? compactMode
                            ? 'p-4'
                            : 'p-5 sm:p-6'
                          : 'grid grid-cols-1 md:grid-cols-12 items-stretch'
                      }`}
                    >
                      <div
                        className={
                          hasSpecificBadges
                            ? ''
                            : compactMode
                            ? 'p-4 md:col-span-8'
                            : 'p-5 sm:p-6 md:col-span-8'
                        }
                      >
                        <div
                          className={`mb-3.5 flex flex-col items-start sm:flex-row sm:items-center sm:justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs ${
                            isVibrant
                              ? teamSpecies.length === 0
                                ? 'border-2 border-slate-200 bg-slate-50/90'
                                : teamMatchup.readinessStatus === 'strong'
                                ? 'border-2 border-emerald-300 bg-emerald-50/70'
                                : teamMatchup.readinessStatus === 'risky'
                                ? 'border-2 border-red-200 bg-red-50/60'
                                : 'border-2 border-slate-200 bg-slate-50/90'
                              : 'border border-slate-200/80 bg-slate-50/70'
                          }`}
                        >
                          {teamSpecies.length === 0 ? (
                            <span className="text-slate-600">
                              Nenhum Pokémon na sua equipe atual para comparar
                              contra este ginásio.
                            </span>
                          ) : (
                            <span className="text-slate-700 font-mono tabular-nums">
                              Sua equipe ({teamSpecies.length}/6):{' '}
                              <span
                                className={
                                  teamMatchup.readinessStatus === 'strong'
                                    ? 'font-bold text-emerald-700'
                                    : teamMatchup.readinessStatus === 'risky'
                                    ? 'font-bold text-red-700'
                                    : 'font-bold text-slate-900'
                                }
                              >
                                {teamMatchup.coveredEnemyCount}/
                                {teamMatchup.totalEnemyCount} oponentes cobertos
                                por STAB
                              </span>
                              {teamMatchup.criticalWeaknessCount > 0 && (
                                <span className="text-amber-800 font-bold">
                                  {' '}
                                  · {teamMatchup.criticalWeaknessCount}{' '}
                                  fraqueza(s) exposta(s)
                                </span>
                              )}
                            </span>
                          )}
                          <Link
                            href={`/guia?aba=time&ginasio=${chapter.id}`}
                            className="font-bold text-red-700 hover:text-red-800 whitespace-nowrap shrink-0"
                          >
                            Analisar no Time &amp; Tipos →
                          </Link>
                        </div>

                        {chapter.gymStrategy.teamPokemon &&
                          chapter.gymStrategy.teamPokemon.length > 0 && (
                            <div className="pb-3 border-b border-slate-100">
                              <PokemonInlinePreviewList
                                key={`gym-team-${chapter.id}-${activeGameId}`}
                                label="Equipe do Ginásio:"
                                items={bossTeam.map(
                                  (poke, idx): PokemonPreviewItem => {
                                    const pokeTypes = normalizeTypeList(
                                      poke.types
                                    );
                                    const pokeDef =
                                      pokeTypes.length > 0
                                        ? analyzeDefensiveMatchups(pokeTypes, {
                                            isGen1: isRby,
                                            isGen6,
                                          })
                                        : null;

                                    return {
                                      key: `${chapter.id}-${poke.pokemonId}-${idx}`,
                                      pokemonId: poke.pokemonId,
                                      name: poke.name,
                                      inlineSuffix: `(Nv. ${poke.level})`,
                                      subtitle:
                                        pokeTypes.length > 0
                                          ? `Nv. ${poke.level}`
                                          : `Nv. ${poke.level} · ${poke.types.join(
                                              ' / '
                                            )}`,
                                      subtitleBadges:
                                        pokeTypes.length > 0 ? (
                                          <>
                                            {pokeTypes.map((t) => (
                                              <PokemonTypeBadge
                                                key={`self-${t}`}
                                                type={t}
                                                size="xs"
                                              />
                                            ))}
                                          </>
                                        ) : undefined,
                                      summary: expertMode ? '' : poke.tip,
                                      extraLabel: poke.moves
                                        ? 'Golpes de destaque'
                                        : undefined,
                                      extraValue: poke.moves,
                                      detailContent: pokeDef ? (
                                        <div className="space-y-1.5 text-[11px]">
                                          {pokeDef.quadWeak.length > 0 && (
                                            <div className="flex flex-wrap items-center gap-1.5">
                                              <span className="w-20 shrink-0 font-mono font-bold text-red-700">
                                                4× Fraco
                                              </span>
                                              {pokeDef.quadWeak.map((t) => (
                                                <PokemonTypeBadge
                                                  key={`qw-${t}`}
                                                  type={t}
                                                  size="xs"
                                                />
                                              ))}
                                            </div>
                                          )}

                                          {pokeDef.weak.length > 0 && (
                                            <div className="flex flex-wrap items-center gap-1.5">
                                              <span className="w-20 shrink-0 font-mono font-semibold text-orange-800">
                                                2× Fraco
                                              </span>
                                              {pokeDef.weak.map((t) => (
                                                <PokemonTypeBadge
                                                  key={`w-${t}`}
                                                  type={t}
                                                  size="xs"
                                                />
                                              ))}
                                            </div>
                                          )}

                                          {pokeDef.resist.length > 0 && (
                                            <div className="flex flex-wrap items-center gap-1.5">
                                              <span className="w-20 shrink-0 font-mono font-semibold text-emerald-700">
                                                ½× Resiste
                                              </span>
                                              {pokeDef.resist.map((t) => (
                                                <PokemonTypeBadge
                                                  key={`r-${t}`}
                                                  type={t}
                                                  size="xs"
                                                />
                                              ))}
                                            </div>
                                          )}

                                          {pokeDef.quadResist.length > 0 && (
                                            <div className="flex flex-wrap items-center gap-1.5">
                                              <span className="w-20 shrink-0 font-mono font-semibold text-emerald-800">
                                                ¼× Resiste
                                              </span>
                                              {pokeDef.quadResist.map((t) => (
                                                <PokemonTypeBadge
                                                  key={`qr-${t}`}
                                                  type={t}
                                                  size="xs"
                                                />
                                              ))}
                                            </div>
                                          )}

                                          {pokeDef.immune.length > 0 && (
                                            <div className="flex flex-wrap items-center gap-1.5">
                                              <span className="w-20 shrink-0 font-mono font-semibold text-slate-600">
                                                0× Imune
                                              </span>
                                              {pokeDef.immune.map((t) => (
                                                <PokemonTypeBadge
                                                  key={`im-${t}`}
                                                  type={t}
                                                  size="xs"
                                                />
                                              ))}
                                            </div>
                                          )}
                                        </div>
                                      ) : undefined,
                                    };
                                  }
                                )}
                                showPokemonSprites={showPokemonSprites}
                                spriteStyle={spriteStyle}
                                variant="chips"
                                chipTone="red"
                                hintText={
                                  expertMode
                                    ? 'Toque em um Pokémon para ver sprite, golpes e fraquezas'
                                    : 'Toque em um Pokémon para ver sprite, golpes, dica e fraquezas'
                                }
                              />
                            </div>
                          )}

                        <p
                          className={`${
                            chapter.gymStrategy.teamPokemon?.length
                              ? 'mt-3'
                              : ''
                          } text-sm leading-relaxed text-slate-600`}
                        >
                          {adaptBeginnerTextForGame(
                            chapter.gymStrategy.tactic,
                            activeGameId
                          )}
                        </p>
                        {!expertMode && (
                          <p className="mt-3 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-700">
                            <span className="font-semibold text-slate-900">
                              Recomendados contra este líder:{' '}
                            </span>
                            {chapter.gymStrategy.beginnerCounters
                              .map((c) =>
                                adaptBeginnerTextForGame(c, activeGameId)
                              )
                              .join(' · ')}
                          </p>
                        )}
                      </div>

                      {!hasSpecificBadges && (
                        <div className="relative min-h-[150px] md:col-span-4 border-t md:border-t-0 md:border-l border-slate-200 bg-slate-900">
                          <Image
                            src={badgesImg}
                            alt="Estojo com as oito insígnias da Liga de Kanto"
                            fill
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover"
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })()}

          {/* Key Chapter Captures */}
          {adaptedEncounters.length > 0 && (
            <div className={`overflow-hidden ${tokens.surfaces.card}`}>
              <div
                className={`flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between ${
                  isOpen('captures') ? tokens.surfaces.headerBand : ''
                } ${compactMode ? 'px-4 py-3' : 'px-5 py-4 sm:px-6'}`}
              >
                <button
                  type="button"
                  onClick={() => toggle('captures')}
                  aria-expanded={isOpen('captures')}
                  className="flex w-full sm:flex-1 items-center justify-between gap-3 text-left min-w-0 group rounded-lg select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className={
                        isVibrant
                          ? tokens.badges.iconWrapBlue
                          : 'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600'
                      }
                    >
                      <CircleDot className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-red-700 transition-colors">
                        Capturas deste capítulo ({adaptedEncounters.length})
                      </h3>
                      {isOpen('captures') && (
                        <p className="mt-0.5 text-xs text-slate-500">
                          Inclui todas as espécies capturáveis e trocas desta
                          etapa para completar a Pokédex.
                        </p>
                      )}
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen('captures') ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen('captures') &&
                  priorityEncounters.length > 0 &&
                  priorityEncounters.length < adaptedEncounters.length && (
                    <div
                      role="group"
                      aria-label="Filtrar capturas do capítulo"
                      className={
                        isVibrant
                          ? `${tokens.controls.segmentedTrack} self-start sm:self-auto shrink-0 text-xs`
                          : 'inline-flex items-center gap-0.5 rounded-full border border-slate-200/90 bg-slate-50/90 p-1 self-start sm:self-auto shrink-0 text-xs'
                      }
                    >
                      <button
                        type="button"
                        onClick={() => setCaptureFilter('todas')}
                        className={
                          isVibrant
                            ? `rounded-full border border-transparent px-3 py-1 font-bold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                                captureFilter === 'todas'
                                  ? tokens.controls.segmentedActiveAlt
                                  : tokens.controls.segmentedInactive
                              }`
                            : `rounded-full border px-3 py-1 font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                                captureFilter === 'todas'
                                  ? 'bg-white text-slate-900 shadow-xs border-slate-200/70'
                                  : 'border-transparent text-slate-600 hover:text-slate-900'
                              }`
                        }
                      >
                        Todas ({adaptedEncounters.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setCaptureFilter('prioritarias')}
                        className={
                          isVibrant
                            ? `rounded-full border border-transparent px-3 py-1 font-bold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                                captureFilter === 'prioritarias'
                                  ? tokens.controls.segmentedActiveAlt
                                  : tokens.controls.segmentedInactive
                              }`
                            : `rounded-full border px-3 py-1 font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                                captureFilter === 'prioritarias'
                                  ? 'bg-white text-slate-900 shadow-xs border-slate-200/70'
                                  : 'border-transparent text-slate-600 hover:text-slate-900'
                              }`
                        }
                      >
                        Prioritárias ({priorityEncounters.length})
                      </button>
                    </div>
                  )}
              </div>

              {isOpen('captures') &&
                (isVibrant ? (
                  <div
                    className={`grid grid-cols-1 xl:grid-cols-2 ${
                      compactMode ? 'gap-2.5 p-3.5' : 'gap-3 p-4 sm:p-5'
                    }`}
                  >
                    {visibleEncounters.map((enc) => {
                      const isCaught = caughtPokemonIds.includes(enc.pokemonId);
                      const parsedTypes = normalizeTypeList(enc.types);
                      const isImportant =
                        enc.priority === 'lendario' ||
                        enc.priority === 'essencial';
                      const isRare = enc.priority === 'raro';

                      return (
                        <div
                          key={`vib-${chapter.id}-${enc.pokemonId}-${enc.location}`}
                          className={`flex flex-col justify-between gap-2 rounded-xl p-3 transition-colors ${
                            isCaught
                              ? 'border-2 border-emerald-700 bg-emerald-50/35'
                              : isImportant
                              ? 'border-2 border-red-300 bg-red-50/25'
                              : isRare
                              ? 'border-2 border-amber-400 bg-amber-50/40'
                              : 'border border-slate-200 bg-white'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2.5">
                            <div className="flex items-start gap-2.5 min-w-0">
                              <PokemonSprite
                                pokemonId={enc.pokemonId}
                                name={enc.name}
                                enabled={showPokemonSprites}
                                styleMode={spriteStyle}
                                size="sm"
                              />
                              <div className="min-w-0">
                                <div className="flex items-baseline gap-1.5">
                                  <span className="font-mono tabular-nums text-[11px] text-slate-400">
                                    #{String(enc.pokemonId).padStart(3, '0')}
                                  </span>
                                  <span className="font-display font-bold text-sm text-slate-900 truncate">
                                    {enc.name}
                                  </span>
                                </div>
                                <div className="mt-1 flex flex-wrap items-center gap-1">
                                  {parsedTypes.length > 0
                                    ? parsedTypes.map((t) => (
                                        <PokemonTypeBadge
                                          key={t}
                                          type={t}
                                          size="xs"
                                        />
                                      ))
                                    : enc.types.map((t) => (
                                        <span
                                          key={t}
                                          className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700"
                                        >
                                          {t}
                                        </span>
                                      ))}
                                  {enc.priority === 'lendario' && (
                                    <span className="rounded-md border border-amber-300 bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">
                                      Lendário
                                    </span>
                                  )}
                                  {enc.priority === 'essencial' && (
                                    <span className="rounded-md border border-red-200 bg-red-50 px-1.5 py-0.5 text-[10px] font-bold text-red-700">
                                      Essencial
                                    </span>
                                  )}
                                  {enc.priority === 'raro' && (
                                    <span className="rounded-md border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700">
                                      Raro
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => onToggleCaught(enc.pokemonId)}
                              className={`inline-flex items-center gap-1 rounded-full border-2 px-3.5 py-1 text-xs font-bold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                                isCaught
                                  ? 'border-emerald-800 bg-emerald-700 text-white hover:bg-emerald-800'
                                  : 'border-slate-900 bg-red-700 text-white hover:bg-red-800'
                              }`}
                            >
                              {isCaught && (
                                <Check
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                              )}
                              <span>{isCaught ? 'Capturado' : 'Capturar'}</span>
                            </button>
                          </div>

                          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2 rounded-lg border border-slate-200/80 bg-slate-50/90 px-2.5 py-1.5 text-[11px]">
                            <span className="font-medium text-slate-700 sm:truncate">
                              {enc.location} · {enc.method}
                            </span>
                            <span className="font-mono tabular-nums font-bold text-blue-700 whitespace-nowrap shrink-0">
                              {enc.levelRange} · {enc.rate}
                            </span>
                          </div>

                          {!expertMode && (
                            <p className="text-xs text-slate-600 leading-snug">
                              {enc.beginnerTip}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <>
                    {/* Mobile View */}
                    <div className="divide-y divide-slate-100 md:hidden">
                      {visibleEncounters.map((enc) => {
                        const isCaught = caughtPokemonIds.includes(enc.pokemonId);
                        const parsedTypes = normalizeTypeList(enc.types);

                        return (
                          <div
                            key={`mob-${chapter.id}-${enc.pokemonId}-${enc.location}`}
                            className={
                              compactMode ? 'p-3.5 space-y-2' : 'p-4 space-y-2.5'
                            }
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-start gap-3 min-w-0">
                                <PokemonSprite
                                  pokemonId={enc.pokemonId}
                                  name={enc.name}
                                  enabled={showPokemonSprites}
                                  styleMode={spriteStyle}
                                  size={compactMode ? 'sm' : 'md'}
                                />
                                <div className="min-w-0">
                                  <div className="flex items-baseline gap-1.5">
                                    <span className="font-mono tabular-nums text-xs text-slate-400">
                                      #{String(enc.pokemonId).padStart(3, '0')}
                                    </span>
                                    <span className="font-semibold text-sm text-slate-900 truncate">
                                      {enc.name}
                                    </span>
                                  </div>
                                  <div className="mt-1 flex flex-wrap items-center gap-1">
                                    {parsedTypes.length > 0
                                      ? parsedTypes.map((t) => (
                                          <PokemonTypeBadge
                                            key={t}
                                            type={t}
                                            size="xs"
                                          />
                                        ))
                                      : enc.types.map((t) => (
                                          <span
                                            key={t}
                                            className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700"
                                          >
                                            {t}
                                          </span>
                                        ))}
                                    {enc.priority === 'lendario' && (
                                      <span className="rounded-md border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                                        Lendário
                                      </span>
                                    )}
                                    {enc.priority === 'essencial' && (
                                      <span className="rounded-md border border-red-200 bg-red-50 px-1.5 py-0.5 text-[10px] font-semibold text-red-700">
                                        Essencial
                                      </span>
                                    )}
                                    {enc.priority === 'raro' && (
                                      <span className="rounded-md border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700">
                                        Raro
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => onToggleCaught(enc.pokemonId)}
                                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                                  isCaught
                                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                                    : 'border-slate-900 bg-slate-900 text-white hover:bg-slate-800'
                                }`}
                              >
                                {isCaught && (
                                  <Check
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                )}
                                <span>{isCaught ? 'Capturado' : 'Capturar'}</span>
                              </button>
                            </div>
                            <p className="text-xs text-slate-500 leading-snug">
                              {enc.location} · {enc.method} ·{' '}
                              <span className="font-mono tabular-nums text-slate-700">
                                {enc.levelRange}
                              </span>{' '}
                              ({enc.rate})
                            </p>
                            {!expertMode && (
                              <p className="text-xs text-slate-600 leading-relaxed">
                                {enc.beginnerTip}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Desktop Table View */}
                    <div className="hidden md:block overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-100 bg-white text-xs font-medium text-slate-400">
                            <th className="py-2.5 pl-6 pr-3 font-medium">
                              Pokémon
                            </th>
                            <th className="py-2.5 px-3 font-medium">
                              Local &amp; Método
                            </th>
                            <th className="py-2.5 px-3 font-medium">
                              Nível / Taxa
                            </th>
                            {!expertMode && (
                              <th className="py-2.5 px-3 font-medium">
                                Dica de captura
                              </th>
                            )}
                            <th className="py-2.5 pl-3 pr-6 text-right font-medium">
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm">
                          {visibleEncounters.map((enc) => {
                            const isCaught = caughtPokemonIds.includes(
                              enc.pokemonId
                            );
                            const parsedTypes = normalizeTypeList(enc.types);
                            const cellPad = compactMode ? 'py-2.5' : 'py-3.5';

                            return (
                              <tr
                                key={`${chapter.id}-${enc.pokemonId}-${enc.location}`}
                                className="hover:bg-slate-50/60 transition-colors"
                              >
                                <td className={`${cellPad} pl-6 pr-3 align-middle`}>
                                  <div className="flex items-center gap-3">
                                    <PokemonSprite
                                      pokemonId={enc.pokemonId}
                                      name={enc.name}
                                      enabled={showPokemonSprites}
                                      styleMode={spriteStyle}
                                      size={compactMode ? 'sm' : 'md'}
                                    />
                                    <div>
                                      <div className="flex items-baseline gap-1.5">
                                        <span className="font-mono tabular-nums text-xs text-slate-400">
                                          #{String(enc.pokemonId).padStart(3, '0')}
                                        </span>
                                        <span className="font-semibold text-sm text-slate-900">
                                          {enc.name}
                                        </span>
                                      </div>
                                      <div className="mt-1 flex flex-wrap items-center gap-1">
                                        {parsedTypes.length > 0
                                          ? parsedTypes.map((t) => (
                                              <PokemonTypeBadge
                                                key={t}
                                                type={t}
                                                size="xs"
                                              />
                                            ))
                                          : enc.types.map((t) => (
                                              <span
                                                key={t}
                                                className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700"
                                              >
                                                {t}
                                              </span>
                                            ))}
                                        {enc.priority === 'lendario' && (
                                          <span className="rounded-md border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                                            Lendário
                                          </span>
                                        )}
                                        {enc.priority === 'essencial' && (
                                          <span className="rounded-md border border-red-200 bg-red-50 px-1.5 py-0.5 text-[10px] font-semibold text-red-700">
                                            Essencial
                                          </span>
                                        )}
                                        {enc.priority === 'raro' && (
                                          <span className="rounded-md border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700">
                                            Raro
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                </td>
                                <td
                                  className={`${cellPad} px-3 align-middle text-slate-700`}
                                >
                                  <p className="font-semibold text-xs sm:text-sm text-slate-900">
                                    {enc.location}
                                  </p>
                                  <p className="text-xs text-slate-500">
                                    {enc.method}
                                  </p>
                                </td>
                                <td
                                  className={`${cellPad} px-3 align-middle font-mono tabular-nums text-xs whitespace-nowrap`}
                                >
                                  <p className="font-semibold text-slate-800">
                                    {enc.levelRange}
                                  </p>
                                  <p className="text-slate-500">{enc.rate}</p>
                                </td>
                                {!expertMode && (
                                  <td
                                    className={`${cellPad} px-3 align-middle text-xs leading-relaxed text-slate-600 max-w-xs`}
                                  >
                                    {enc.beginnerTip}
                                  </td>
                                )}
                                <td
                                  className={`${cellPad} pl-3 pr-6 align-middle text-right`}
                                >
                                  <button
                                    type="button"
                                    onClick={() => onToggleCaught(enc.pokemonId)}
                                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                                      isCaught
                                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                                        : 'border-slate-900 bg-slate-900 text-white hover:bg-slate-800'
                                    }`}
                                  >
                                    {isCaught && (
                                      <Check
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                      />
                                    )}
                                    <span>
                                      {isCaught ? 'Capturado' : 'Capturar'}
                                    </span>
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </>
                ))}
            </div>
          )}

          {/* Related Achievements (Live RA matched or Official Built-in Set) */}
          {(chapterLiveAchievements.length > 0 ||
            chapterAchievements.length > 0) && (
            <div className={`overflow-hidden ${tokens.surfaces.card}`}>
              <div
                className={`flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center sm:justify-between ${
                  isOpen('achievements') ? tokens.surfaces.headerBand : ''
                } ${compactMode ? 'px-4 py-3' : 'px-5 py-4 sm:px-6'}`}
              >
                <button
                  type="button"
                  onClick={() => toggle('achievements')}
                  aria-expanded={isOpen('achievements')}
                  className="flex w-full sm:flex-1 items-center justify-between gap-2 text-left min-w-0 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={
                        isVibrant
                          ? tokens.badges.iconWrapAmber
                          : 'flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600'
                      }
                    >
                      <Trophy className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 group-hover:text-red-700 transition-colors">
                      Conquistas relacionadas (
                      {hasLiveAchievements
                        ? chapterLiveAchievements.length
                        : chapterAchievements.length}
                      )
                    </h3>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen('achievements') ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                  {isOpen('achievements') && (
                    <div
                      role="group"
                      aria-label="Idioma das conquistas"
                      className={
                        isVibrant
                          ? `${tokens.controls.segmentedTrack} text-[11px]`
                          : 'inline-flex items-center gap-0.5 rounded-full border border-slate-200/90 bg-slate-50/90 p-0.5 text-[11px]'
                      }
                    >
                      <button
                        type="button"
                        onClick={() => setAchLang('pt')}
                        className={
                          isVibrant
                            ? `rounded-full border border-transparent px-2.5 py-0.5 font-bold transition-colors duration-150 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                                achLang === 'pt'
                                  ? 'bg-slate-900 text-white shadow-xs'
                                  : tokens.controls.segmentedInactive
                              }`
                            : `rounded-full border px-2.5 py-0.5 font-semibold transition-colors duration-150 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                                achLang === 'pt'
                                  ? 'bg-white text-slate-900 shadow-xs border-slate-200/70'
                                  : 'border-transparent text-slate-600 hover:text-slate-900'
                              }`
                        }
                      >
                        PT-BR
                      </button>
                      <button
                        type="button"
                        onClick={() => setAchLang('en')}
                        className={
                          isVibrant
                            ? `rounded-full border border-transparent px-2.5 py-0.5 font-bold transition-colors duration-150 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                                achLang === 'en'
                                  ? 'bg-slate-900 text-white shadow-xs'
                                  : tokens.controls.segmentedInactive
                              }`
                            : `rounded-full border px-2.5 py-0.5 font-semibold transition-colors duration-150 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                                achLang === 'en'
                                  ? 'bg-white text-slate-900 shadow-xs border-slate-200/70'
                                  : 'border-transparent text-slate-600 hover:text-slate-900'
                              }`
                        }
                      >
                        EN
                      </button>
                    </div>
                  )}
                  <Link
                    href="/conquistas"
                    className={`text-xs whitespace-nowrap shrink-0 ${
                      isVibrant
                        ? 'font-bold text-red-700 hover:text-red-800'
                        : 'font-semibold text-red-700 hover:text-red-800'
                    }`}
                  >
                    Ver todas
                  </Link>
                </div>
              </div>

              {isOpen('achievements') &&
                (hasLiveAchievements ? (
                  chapterLiveAchievements.length > 0 ? (
                    <div
                      className={
                        isVibrant
                          ? `grid grid-cols-1 xl:grid-cols-2 ${
                              compactMode ? 'gap-2.5 p-3.5' : 'gap-3 p-4 sm:p-5'
                            }`
                          : 'divide-y divide-slate-100'
                      }
                    >
                      {chapterLiveAchievements.map((ach) => {
                        const manualKey = `ra-${ach.id}`;
                        const isEarned = isGameOnlyLive
                          ? manualAchievementIds.includes(manualKey)
                          : Boolean(ach.dateEarned || ach.dateEarnedHardcore);
                        const isHardcore =
                          !isGameOnlyLive && Boolean(ach.dateEarnedHardcore);
                        const isMissable =
                          (ach.type ?? '').toLowerCase() === 'missable';
                        const isChallenge = isChallengeAchievement(
                          ach.title,
                          ach.description
                        );
                        const translated = resolveAchievementTranslation(
                          ach.title,
                          ach.description,
                          raGameId
                        );

                        const displayTitle =
                          achLang === 'pt' && translated
                            ? translated.titlePt
                            : ach.title;
                        const displayDesc =
                          achLang === 'pt' && translated
                            ? translated.descriptionPt
                            : ach.description;

                        return (
                          <div
                            key={ach.id}
                            className={`flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-3 ${
                              isVibrant
                                ? `rounded-xl p-3 ${
                                    isEarned
                                      ? 'border-2 border-emerald-700 bg-emerald-50/35'
                                      : 'border border-slate-200 bg-white'
                                  }`
                                : `${
                                    compactMode
                                      ? 'px-4 py-3'
                                      : 'px-5 py-3.5 sm:px-6'
                                  } ${isEarned ? 'bg-emerald-50/25' : ''}`
                            }`}
                          >
                            <div className="flex items-start gap-3 min-w-0">
                              <div
                                className={`relative h-10 w-10 shrink-0 overflow-hidden ${tokens.achievements.badgeFrame}`}
                              >
                                <Image
                                  src={ach.badgeUrl}
                                  alt={`Insígnia de ${displayTitle}`}
                                  width={40}
                                  height={40}
                                  unoptimized
                                  loading="lazy"
                                  referrerPolicy="no-referrer"
                                  className="h-10 w-10 object-cover"
                                />
                              </div>
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                  <span className="text-sm font-bold text-slate-900">
                                    {displayTitle}
                                  </span>
                                  <span className="text-xs font-mono tabular-nums text-slate-500">
                                    {ach.points} pts
                                  </span>
                                  {isChallenge && (
                                    <span
                                      className={
                                        isVibrant
                                          ? 'rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white'
                                          : 'rounded-md border border-indigo-200/80 bg-indigo-50 px-1.5 py-0.5 text-[11px] font-semibold text-indigo-700'
                                      }
                                    >
                                      Desafio
                                    </span>
                                  )}
                                  {isMissable && (
                                    <span
                                      className={
                                        isVibrant
                                          ? 'rounded-full border border-amber-400 bg-amber-300/90 px-2 py-0.5 text-[10px] font-bold text-slate-950'
                                          : 'rounded-md border border-amber-200/80 bg-amber-50 px-1.5 py-0.5 text-[11px] font-semibold text-amber-800'
                                      }
                                    >
                                      Perdível
                                    </span>
                                  )}
                                </div>
                                <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                                  {displayDesc}
                                </p>
                                {achLang === 'pt' &&
                                  translated &&
                                  translated.titlePt !== ach.title && (
                                    <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                                      RA: {ach.title}
                                    </p>
                                  )}
                              </div>
                            </div>

                            {isGameOnlyLive ? (
                              <button
                                type="button"
                                onClick={() =>
                                  onToggleManualAchievement(manualKey)
                                }
                                className={`self-end sm:self-start ${
                                  isVibrant
                                    ? `rounded-full border-2 px-3 py-1 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                                        isEarned
                                          ? 'border-emerald-800 bg-emerald-700 text-white hover:bg-emerald-800'
                                          : 'border-slate-900 bg-white text-slate-900 hover:bg-slate-100'
                                      }`
                                    : `rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                                        isEarned
                                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                                          : 'border border-slate-200/90 bg-white text-slate-700 hover:bg-slate-50'
                                      }`
                                }`}
                              >
                                {isEarned ? 'Desbloqueada' : 'Marcar'}
                              </button>
                            ) : (
                              <span
                                className={`self-end sm:self-start ${
                                  isVibrant
                                    ? `shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap ${
                                        isEarned
                                          ? 'bg-emerald-700 text-white'
                                          : 'border border-slate-200 bg-slate-50 text-slate-500'
                                      }`
                                    : `shrink-0 font-mono text-xs font-semibold ${
                                        isEarned
                                          ? 'text-emerald-700'
                                          : 'text-slate-400'
                                      }`
                                }`}
                              >
                                {isEarned
                                  ? isHardcore
                                    ? 'Hardcore'
                                    : 'Concluída'
                                  : 'Pendente'}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="px-6 py-4 text-xs text-slate-500">
                      Nenhuma conquista específica do set oficial do
                      RetroAchievements está vinculada diretamente a este
                      capítulo. Consulte &quot;Ver todas&quot; para acompanhar o
                      set completo.
                    </div>
                  )
                ) : (
                  <div
                    className={
                      isVibrant
                        ? `grid grid-cols-1 xl:grid-cols-2 ${
                            compactMode ? 'gap-2.5 p-3.5' : 'gap-3 p-4 sm:p-5'
                          }`
                        : 'divide-y divide-slate-100'
                    }
                  >
                    {chapterAchievements.map((ach) => {
                      const unlocked = manualAchievementIds.includes(ach.id);
                      const rawEnTitle =
                        activeGameId === 'leafgreen'
                          ? ach.raTitleEn.replace('FireRed', 'LeafGreen')
                          : ach.raTitleEn;
                      const displayTitle =
                        achLang === 'pt' ? ach.title : rawEnTitle;
                      const displayDesc =
                        achLang === 'pt'
                          ? ach.descriptionPt
                          : ach.descriptionEn;
                      const resolvedBadgeUrl = ach.badgeUrl
                        ? unlocked
                          ? ach.badgeUrl.replace('_lock.png', '.png')
                          : ach.badgeUrl
                        : null;

                      return (
                        <div
                          key={ach.id}
                          className={`flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-3 ${
                            isVibrant
                              ? `rounded-xl p-3 ${
                                  unlocked
                                    ? 'border-2 border-emerald-700 bg-emerald-50/35'
                                    : 'border border-slate-200 bg-white'
                                }`
                              : compactMode
                              ? 'px-4 py-3'
                              : 'px-5 py-3.5 sm:px-6'
                          }`}
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            {resolvedBadgeUrl && (
                              <div
                                className={`relative h-10 w-10 shrink-0 overflow-hidden ${tokens.achievements.badgeFrame}`}
                              >
                                <Image
                                  src={resolvedBadgeUrl}
                                  alt={`Insígnia de ${displayTitle}`}
                                  width={40}
                                  height={40}
                                  unoptimized
                                  loading="lazy"
                                  referrerPolicy="no-referrer"
                                  className="h-10 w-10 object-cover"
                                />
                              </div>
                            )}
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                <span className="text-sm font-bold text-slate-900">
                                  {displayTitle}
                                </span>
                                <span className="text-xs font-mono tabular-nums text-slate-500">
                                  {ach.points} pts
                                </span>
                                {ach.isChallenge && (
                                  <span
                                    className={
                                      isVibrant
                                        ? 'rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white'
                                        : 'rounded-md border border-indigo-200/80 bg-indigo-50 px-1.5 py-0.5 text-[11px] font-semibold text-indigo-700'
                                    }
                                  >
                                    Desafio Set Mode
                                  </span>
                                )}
                                {ach.isMissable && (
                                  <span
                                    className={
                                      isVibrant
                                        ? 'rounded-full border border-amber-400 bg-amber-300/90 px-2 py-0.5 text-[10px] font-bold text-slate-950'
                                        : 'rounded-md border border-amber-200/80 bg-amber-50 px-1.5 py-0.5 text-[11px] font-semibold text-amber-800'
                                    }
                                  >
                                    Perdível
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                                {displayDesc}
                              </p>
                              {(achLang === 'pt' || !expertMode) && (
                                <p className="mt-0.5 text-[11px] text-slate-500 leading-relaxed">
                                  {achLang === 'pt' && (
                                    <span className="font-mono text-slate-400 mr-2">
                                      RA: &quot;{rawEnTitle}&quot;
                                      {!expertMode ? ' ·' : ''}
                                    </span>
                                  )}
                                  {!expertMode && ach.beginnerTip}
                                </p>
                              )}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onToggleManualAchievement(ach.id)}
                            className={`self-end sm:self-start ${
                              isVibrant
                                ? `rounded-full border-2 px-3 py-1 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                                    unlocked
                                      ? 'border-emerald-800 bg-emerald-700 text-white hover:bg-emerald-800'
                                      : 'border-slate-900 bg-white text-slate-900 hover:bg-slate-100'
                                  }`
                                : `rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                                    unlocked
                                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                                      : 'border border-slate-200/90 bg-white text-slate-700 hover:bg-slate-50'
                                  }`
                            }`}
                          >
                            {unlocked ? 'Desbloqueada' : 'Marcar'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ))}
            </div>
          )}

          {/* Chapter Prev / Next Navigation */}
          <div
            ref={chapterNavRef}
            className="flex items-center justify-between gap-3 pt-1"
          >
            {prevChapter ? (
              <button
                type="button"
                onClick={() => onSelectChapter(prevChapter.id)}
                className={
                  isVibrant
                    ? `inline-flex items-center gap-1.5 min-w-0 ${tokens.controls.buttonOutline}`
                    : 'inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors min-w-0'
                }
              >
                <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">Cap. {prevChapter.number}</span>
              </button>
            ) : (
              <div />
            )}

            {nextChapter && (
              <button
                type="button"
                onClick={() => onSelectChapter(nextChapter.id)}
                className={
                  isVibrant
                    ? `inline-flex items-center gap-1.5 min-w-0 ${tokens.controls.buttonPrimary}`
                    : 'inline-flex items-center gap-1.5 rounded-full bg-red-700 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-red-800 transition-colors min-w-0 shadow-xs'
                }
              >
                <span className="truncate">
                  Próximo: Cap. {nextChapter.number}
                </span>
                <ChevronRight
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              </button>
            )}
          </div>
        </div>
      </div>

      {floatingMapEnabled && isMapAvailable && (
        <FloatingMapButton
          regionName={
            isKantoMapAvailable ? 'Kanto' : regionMap?.shortName ?? 'região'
          }
          avoidRef={chapterNavRef}
          renderMap={(onClose) => renderMapPanel(true, onClose)}
        />
      )}
    </div>
  );
}
