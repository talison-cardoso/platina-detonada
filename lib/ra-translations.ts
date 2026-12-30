import { FIRERED_BUILTIN_ACHIEVEMENTS } from '@/data/gen1-frlg/achievements';
import {
  BLUE_BUILTIN_ACHIEVEMENTS,
  RED_BUILTIN_ACHIEVEMENTS,
  YELLOW_BUILTIN_ACHIEVEMENTS,
} from '@/data/gen1-rby/achievements';
import { getGsBuiltinAchievements } from '@/data/gen2-gs/achievements';
import { CRYSTAL_BUILTIN_ACHIEVEMENTS } from '@/data/gen2-crystal/achievements';
import {
  HGSS_BUILTIN_ACHIEVEMENTS,
  getHgssBuiltinAchievements,
} from '@/data/gen2-hgss/achievements';
import { EMERALD_BUILTIN_ACHIEVEMENTS } from '@/data/gen3-emerald/achievements';
import {
  RUBY_BUILTIN_ACHIEVEMENTS,
  SAPPHIRE_BUILTIN_ACHIEVEMENTS,
} from '@/data/gen3-rs/achievements';
import { getDpBuiltinAchievements } from '@/data/gen4-dp/achievements';
import { PLATINUM_BUILTIN_ACHIEVEMENTS } from '@/data/gen4-platinum/achievements';
import { getBwBuiltinAchievements } from '@/data/gen5-bw/achievements';
import { getB2w2BuiltinAchievements } from '@/data/gen5-b2w2/achievements';
import { AchievementTranslationEntry } from '@/lib/types';

function normalizeKey(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

const BUILTIN_RED_BY_EN_TITLE = new Map(
  RED_BUILTIN_ACHIEVEMENTS.map((ach) => [normalizeKey(ach.raTitleEn), ach])
);

const BUILTIN_BLUE_BY_EN_TITLE = new Map(
  BLUE_BUILTIN_ACHIEVEMENTS.map((ach) => [normalizeKey(ach.raTitleEn), ach])
);

const BUILTIN_YELLOW_BY_EN_TITLE = new Map(
  YELLOW_BUILTIN_ACHIEVEMENTS.map((ach) => [normalizeKey(ach.raTitleEn), ach])
);

const BUILTIN_FRLG_BY_EN_TITLE = new Map(
  FIRERED_BUILTIN_ACHIEVEMENTS.map((ach) => [normalizeKey(ach.raTitleEn), ach])
);

const GS_GOLD_BUILTIN_ACHIEVEMENTS = getGsBuiltinAchievements('gold', 576);
const GS_SILVER_BUILTIN_ACHIEVEMENTS = getGsBuiltinAchievements('silver', 722);

const BUILTIN_GOLD_BY_EN_TITLE = new Map(
  GS_GOLD_BUILTIN_ACHIEVEMENTS.map((ach) => [normalizeKey(ach.raTitleEn), ach])
);

const BUILTIN_SILVER_BY_EN_TITLE = new Map(
  GS_SILVER_BUILTIN_ACHIEVEMENTS.map((ach) => [normalizeKey(ach.raTitleEn), ach])
);

const BUILTIN_CRYSTAL_BY_EN_TITLE = new Map(
  CRYSTAL_BUILTIN_ACHIEVEMENTS.map((ach) => [normalizeKey(ach.raTitleEn), ach])
);

const BUILTIN_HGSS_BY_EN_TITLE = new Map(
  HGSS_BUILTIN_ACHIEVEMENTS.map((ach) => [normalizeKey(ach.raTitleEn), ach])
);

const HGSS_SOULSILVER_BUILTIN_ACHIEVEMENTS = getHgssBuiltinAchievements(
  'soulsilver',
  39076
);

const BUILTIN_SOULSILVER_BY_EN_TITLE = new Map(
  HGSS_SOULSILVER_BUILTIN_ACHIEVEMENTS.map((ach) => [
    normalizeKey(ach.raTitleEn),
    ach,
  ])
);

const BUILTIN_EMERALD_BY_EN_TITLE = new Map(
  EMERALD_BUILTIN_ACHIEVEMENTS.map((ach) => [normalizeKey(ach.raTitleEn), ach])
);

const BUILTIN_RUBY_BY_EN_TITLE = new Map(
  RUBY_BUILTIN_ACHIEVEMENTS.map((ach) => [normalizeKey(ach.raTitleEn), ach])
);

const BUILTIN_SAPPHIRE_BY_EN_TITLE = new Map(
  SAPPHIRE_BUILTIN_ACHIEVEMENTS.map((ach) => [normalizeKey(ach.raTitleEn), ach])
);

const DP_DIAMOND_BUILTIN_ACHIEVEMENTS = getDpBuiltinAchievements('diamond');
const DP_PEARL_BUILTIN_ACHIEVEMENTS = getDpBuiltinAchievements('pearl');

const BUILTIN_DIAMOND_BY_EN_TITLE = new Map(
  DP_DIAMOND_BUILTIN_ACHIEVEMENTS.map((ach) => [normalizeKey(ach.raTitleEn), ach])
);

const BUILTIN_PEARL_BY_EN_TITLE = new Map(
  DP_PEARL_BUILTIN_ACHIEVEMENTS.map((ach) => [normalizeKey(ach.raTitleEn), ach])
);

const BUILTIN_PLATINUM_BY_EN_TITLE = new Map(
  PLATINUM_BUILTIN_ACHIEVEMENTS.map((ach) => [normalizeKey(ach.raTitleEn), ach])
);

const BW_BLACK_BUILTIN_ACHIEVEMENTS = getBwBuiltinAchievements('black', 3887);
const BW_WHITE_BUILTIN_ACHIEVEMENTS = getBwBuiltinAchievements('white', 16211);

const BUILTIN_BLACK_BY_EN_TITLE = new Map(
  BW_BLACK_BUILTIN_ACHIEVEMENTS.map((ach) => [normalizeKey(ach.raTitleEn), ach])
);

const BUILTIN_WHITE_BY_EN_TITLE = new Map(
  BW_WHITE_BUILTIN_ACHIEVEMENTS.map((ach) => [normalizeKey(ach.raTitleEn), ach])
);

const B2W2_BLACK2_BUILTIN_ACHIEVEMENTS = getB2w2BuiltinAchievements('black2', 5853);
const B2W2_WHITE2_BUILTIN_ACHIEVEMENTS = getB2w2BuiltinAchievements('white2', 16197);

const BUILTIN_BLACK2_BY_EN_TITLE = new Map(
  B2W2_BLACK2_BUILTIN_ACHIEVEMENTS.map((ach) => [normalizeKey(ach.raTitleEn), ach])
);

const BUILTIN_WHITE2_BY_EN_TITLE = new Map(
  B2W2_WHITE2_BUILTIN_ACHIEVEMENTS.map((ach) => [normalizeKey(ach.raTitleEn), ach])
);

const BUILTIN_BY_EN_TITLE = new Map(
  [
    ...GS_GOLD_BUILTIN_ACHIEVEMENTS,
    ...GS_SILVER_BUILTIN_ACHIEVEMENTS,
    ...CRYSTAL_BUILTIN_ACHIEVEMENTS,
    ...RED_BUILTIN_ACHIEVEMENTS,
    ...BLUE_BUILTIN_ACHIEVEMENTS,
    ...YELLOW_BUILTIN_ACHIEVEMENTS,
    ...FIRERED_BUILTIN_ACHIEVEMENTS,
    ...HGSS_BUILTIN_ACHIEVEMENTS,
    ...HGSS_SOULSILVER_BUILTIN_ACHIEVEMENTS,
    ...EMERALD_BUILTIN_ACHIEVEMENTS,
    ...RUBY_BUILTIN_ACHIEVEMENTS,
    ...SAPPHIRE_BUILTIN_ACHIEVEMENTS,
    ...DP_DIAMOND_BUILTIN_ACHIEVEMENTS,
    ...DP_PEARL_BUILTIN_ACHIEVEMENTS,
    ...PLATINUM_BUILTIN_ACHIEVEMENTS,
    ...BW_BLACK_BUILTIN_ACHIEVEMENTS,
    ...BW_WHITE_BUILTIN_ACHIEVEMENTS,
    ...B2W2_BLACK2_BUILTIN_ACHIEVEMENTS,
    ...B2W2_WHITE2_BUILTIN_ACHIEVEMENTS,
  ].map((ach) => [normalizeKey(ach.raTitleEn), ach])
);

function getBuiltinByGameOrRaId(
  key: string,
  gameOrRaId?: string | number
) {
  if (gameOrRaId !== undefined) {
    const id = String(gameOrRaId).toLowerCase();
    if (id === '724' || id === 'red') return BUILTIN_RED_BY_EN_TITLE.get(key);
    if (id === '586' || id === 'blue') return BUILTIN_BLUE_BY_EN_TITLE.get(key);
    if (id === '723' || id === 'yellow') return BUILTIN_YELLOW_BY_EN_TITLE.get(key);
    if (id === '515' || id === '788' || id === 'firered' || id === 'leafgreen') {
      return BUILTIN_FRLG_BY_EN_TITLE.get(key);
    }
    if (id === '576' || id === 'gold') {
      return BUILTIN_GOLD_BY_EN_TITLE.get(key);
    }
    if (id === '722' || id === 'silver') {
      return BUILTIN_SILVER_BY_EN_TITLE.get(key);
    }
    if (id === '810' || id === 'crystal') {
      return BUILTIN_CRYSTAL_BY_EN_TITLE.get(key);
    }
    if (id === '7212' || id === 'heartgold' || id === 'hgss') {
      return BUILTIN_HGSS_BY_EN_TITLE.get(key);
    }
    if (id === '39076' || id === 'soulsilver') {
      return BUILTIN_SOULSILVER_BY_EN_TITLE.get(key);
    }
    if (id === '668' || id === 'emerald') {
      return BUILTIN_EMERALD_BY_EN_TITLE.get(key);
    }
    if (id === '790' || id === 'ruby') {
      return BUILTIN_RUBY_BY_EN_TITLE.get(key);
    }
    if (id === '791' || id === 'sapphire') {
      return BUILTIN_SAPPHIRE_BY_EN_TITLE.get(key);
    }
    if (id === '9852' || id === 'diamond') {
      return BUILTIN_DIAMOND_BY_EN_TITLE.get(key);
    }
    if (id === '25369' || id === 'pearl') {
      return BUILTIN_PEARL_BY_EN_TITLE.get(key);
    }
    if (id === '11732' || id === 'platinum') {
      return BUILTIN_PLATINUM_BY_EN_TITLE.get(key);
    }
    if (id === '3887' || id === 'black') {
      return BUILTIN_BLACK_BY_EN_TITLE.get(key);
    }
    if (id === '16211' || id === 'white') {
      return BUILTIN_WHITE_BY_EN_TITLE.get(key);
    }
    if (id === '5853' || id === 'black2') {
      return BUILTIN_BLACK2_BY_EN_TITLE.get(key);
    }
    if (id === '16197' || id === 'white2') {
      return BUILTIN_WHITE2_BY_EN_TITLE.get(key);
    }
  }
  return BUILTIN_BY_EN_TITLE.get(key);
}

const EXTRA_KNOWN_TRANSLATIONS: Record<
  string,
  { titlePt: string; descriptionPt: string }
> = {
  // Gen 1 (#515 FireRed / LeafGreen) extras
  'starting the journey': {
    titlePt: 'Começando a Jornada',
    descriptionPt: 'Escolha seu primeiro Pokémon e receba a Pokédex.',
  },
  'the master of psychic pokémon!': {
    titlePt: 'Mestra dos Pokémon Psíquicos!',
    descriptionPt: 'Derrote Sabrina e conquiste a Marsh Badge.',
  },
  'the mistress of psychic pokémon!': {
    titlePt: 'Mestra dos Pokémon Psíquicos!',
    descriptionPt: 'Derrote Sabrina e conquiste a Marsh Badge.',
  },
  'giving the jynx a whirl': {
    titlePt: 'Troca por Jynx (Cerulean City)',
    descriptionPt: 'Troque um Poliwhirl por uma Jynx em Cerulean City.',
  },
  'one-mon army i': {
    titlePt: 'Exército de Um Só I',
    descriptionPt: 'Derrote a primeira rodada da Elite Four com apenas 1 Pokémon.',
  },
  'one-mon army ii': {
    titlePt: 'Exército de Um Só II',
    descriptionPt: 'Derrote a segunda rodada da Elite Four com apenas 1 Pokémon.',
  },
  "gotta catch 'em all: firered!": {
    titlePt: 'Temos que Pegar! (FireRed)',
    descriptionPt: 'Capture todos os 170 Pokémon obtíveis nativamente.',
  },
  "gotta catch 'em all: leafgreen!": {
    titlePt: 'Temos que Pegar! (LeafGreen)',
    descriptionPt: 'Capture todos os 170 Pokémon obtíveis nativamente.',
  },
  'fame checker': {
    titlePt: 'Fame Checker Completo',
    descriptionPt: 'Complete todas as entradas de personagens no Fame Checker.',
  },
  'move tutor': {
    titlePt: 'Mestre dos Move Tutors',
    descriptionPt: 'Aprenda golpes com os Move Tutors espalhados por Kanto e Ilhas Sevii.',
  },
  'rigged slots': {
    titlePt: 'Caça-Níqueis Armados',
    descriptionPt: 'Detenha a Equipe Rocket em Celadon City.',
  },
  "one ball to catch 'em all": {
    titlePt: 'Uma Bola Para Pegar Todos',
    descriptionPt: 'Detenha a Equipe Rocket em Saffron City.',
  },
  'no tears, only dreams': {
    titlePt: 'Sem Lágrimas, Apenas Sonhos',
    descriptionPt: 'Resgate Lostelle na Three Island (Ilha 3).',
  },
  'helping hand': {
    titlePt: 'Mão Amiga',
    descriptionPt: 'Ajude Lorelei a deter a Equipe Rocket na Ilha 4.',
  },
  'resort gorgeous': {
    titlePt: 'Resort Magnífico',
    descriptionPt: 'Resgate Selphy na Ilha 5.',
  },
  'blasting off again': {
    titlePt: 'Decolando de Novo',
    descriptionPt: 'Detenha a Equipe Rocket no depósito deles na Ilha 5.',
  },
  'lucky egg': {
    titlePt: 'Ovo da Sorte (Chansey)',
    descriptionPt: 'Capture uma Chansey.',
  },
  molten: {
    titlePt: 'Incandescente (Moltres)',
    descriptionPt: 'Capture o lendário Moltres no Mt. Ember.',
  },
  'new and eggciting things': {
    titlePt: 'Novidades Empolgantes (Ovo de Togepi)',
    descriptionPt: 'Obtenha o Ovo com o ancião no Water Labyrinth (Ilha 5).',
  },
  'just trying to seel the deal': {
    titlePt: 'Fechando o Negócio (Seel)',
    descriptionPt: 'Troque um Ponyta por um Seel em Cinnabar Island.',
  },

  // Gen 2 HGSS (#7212) extra Kanto Set Mode challenges & Round 2
  'smashing rocks': {
    titlePt: 'Desafio de Brock (Set Mode Nv. ≤54)',
    descriptionPt: 'Derrote Brock no modo Set sem golpes super efetivos e sem Pokémon acima do nível 54.',
  },
  'like a cold shower': {
    titlePt: 'Desafio de Misty (Set Mode Nv. ≤54)',
    descriptionPt: 'Derrote Misty no modo Set sem golpes super efetivos e sem Pokémon acima do nível 54.',
  },
  'warning! blackout!': {
    titlePt: 'Desafio de Lt. Surge (Set Mode Nv. ≤53)',
    descriptionPt: 'Derrote Lt. Surge no modo Set sem golpes super efetivos e sem Pokémon acima do nível 53.',
  },
  'getting rid of the weeds': {
    titlePt: 'Desafio de Erika (Set Mode Nv. ≤56)',
    descriptionPt: 'Derrote Erika no modo Set sem golpes super efetivos e sem Pokémon acima do nível 56.',
  },
  'i am the next ninja master': {
    titlePt: 'Desafio de Janine (Set Mode Nv. ≤50)',
    descriptionPt: 'Derrote Janine no modo Set sem golpes super efetivos e sem Pokémon acima do nível 50.',
  },
  'lose your mind': {
    titlePt: 'Desafio de Sabrina (Set Mode Nv. ≤55)',
    descriptionPt: 'Derrote Sabrina no modo Set sem golpes super efetivos e sem Pokémon acima do nível 55.',
  },
  'here is another breakout': {
    titlePt: 'Desafio de Blaine (Set Mode Nv. ≤59)',
    descriptionPt: 'Derrote Blaine no modo Set sem golpes super efetivos e sem Pokémon acima do nível 59.',
  },
  'preparing to be the real champion': {
    titlePt: 'Desafio de Blue (Set Mode Nv. ≤60)',
    descriptionPt: 'Derrote Blue no modo Set sem golpes super efetivos e sem Pokémon acima do nível 60.',
  },
  'and the champion is...': {
    titlePt: 'Desafio da Liga — Rodada 2 (Set Mode Nv. ≤70)',
    descriptionPt: 'Vença a 2ª rodada da Elite Four e Campeão em uma única sessão no modo Set sem Pokémon acima do nível 70.',
  },

  // Gen 2 HGSS (#7212) Battle Frontier Prints
  'no wonder i never heard about you': {
    titlePt: 'Não É à Toa que Nunca Ouvi Falar de Você',
    descriptionPt: 'Obtenha a Silver Print (Estampa de Prata) da Battle Tower.',
  },
  'all my wishes came true': {
    titlePt: 'Todos os Meus Desejos se Realizaram',
    descriptionPt: 'Obtenha a Gold Print (Estampa de Ouro) da Battle Tower.',
  },
  'you should pay more attention to the battles': {
    titlePt: 'Preste Mais Atenção às Batalhas',
    descriptionPt: 'Obtenha a Silver Print (Estampa de Prata) da Battle Factory.',
  },
  'your cheats have no use': {
    titlePt: 'Suas Trapaças Não Têm Serventia',
    descriptionPt: 'Obtenha a Gold Print (Estampa de Ouro) da Battle Factory.',
  },
  'did you need to prepare for the loss?': {
    titlePt: 'Precisou se Preparar Para a Derrota?',
    descriptionPt: 'Obtenha a Silver Print (Estampa de Prata) do Battle Hall.',
  },
  'lord of the elements': {
    titlePt: 'Senhor dos Elementos',
    descriptionPt: 'Obtenha a Gold Print (Estampa de Ouro) do Battle Hall.',
  },
  "caitlin's disappointment": {
    titlePt: 'A Decepção de Caitlin',
    descriptionPt: 'Obtenha a Silver Print (Estampa de Prata) do Battle Castle.',
  },
  'a new position has been vacated': {
    titlePt: 'Um Novo Cargo Foi Desocupado',
    descriptionPt: 'Obtenha a Gold Print (Estampa de Ouro) do Battle Castle.',
  },
  'surprises from the game board': {
    titlePt: 'Surpresas do Tabuleiro',
    descriptionPt: 'Obtenha a Silver Print (Estampa de Prata) da Battle Arcade.',
  },
  'seems like you lost everything': {
    titlePt: 'Parece que Você Perdeu Tudo',
    descriptionPt: 'Obtenha a Gold Print (Estampa de Ouro) da Battle Arcade.',
  },

  // Gen 2 HGSS (#7212) Minigames & Pokéathlon
  'at least i can gamble here': {
    titlePt: 'Ao Menos Aqui Posso Apostar',
    descriptionPt: 'Ganhe um prêmio na raspadinha (Scratch-Off Card) combinando três Pokémon iguais.',
  },
  'novice team captain': {
    titlePt: 'Capitão de Equipe Novato',
    descriptionPt: 'Conquiste uma Estrela no Trainer Card superando todos os recordes normais nos minijogos do Pokéathlon.',
  },
  'without even jumping': {
    titlePt: 'Sem Nem Precisar Pular',
    descriptionPt: 'Conquiste uma Medalha de Salto (Jump Medal) no Pokéathlon Dome usando Diglett ou Dugtrio.',
  },

  // Gen 2 HGSS (#7212) Fighting Dojo Gym Leader Rematches
  'inside the hurricane': {
    titlePt: 'Dentro do Furacão (Revanche de Falkner)',
    descriptionPt: 'Derrote Falkner na revanche do Fighting Dojo em Saffron City.',
  },
  'no chance against my insect barrier': {
    titlePt: 'Sem Chance Contra Minha Barreira Inseto (Revanche de Bugsy)',
    descriptionPt: 'Derrote Bugsy na revanche do Fighting Dojo em Saffron City.',
  },
  'what did you say?': {
    titlePt: 'O Que Você Disse? (Revanche de Whitney)',
    descriptionPt: 'Derrote Whitney na revanche do Fighting Dojo em Saffron City.',
  },
  'i will ban you forever': {
    titlePt: 'Vou Banir Você Para Sempre (Revanche de Morty)',
    descriptionPt: 'Derrote Morty na revanche do Fighting Dojo em Saffron City.',
  },
  'now you have lost': {
    titlePt: 'Agora Você Perdeu (Revanche de Chuck)',
    descriptionPt: 'Derrote Chuck na revanche do Fighting Dojo em Saffron City.',
  },
  'feel my sword of destiny': {
    titlePt: 'Sinta Minha Espada do Destino (Revanche de Jasmine)',
    descriptionPt: 'Derrote Jasmine na revanche do Fighting Dojo em Saffron City.',
  },
  'i send you right into another ice age': {
    titlePt: 'De Volta à Era do Gelo (Revanche de Pryce)',
    descriptionPt: 'Derrote Pryce na revanche do Fighting Dojo em Saffron City.',
  },
  'everyone makes wrong decisions': {
    titlePt: 'Todos Cometem Erros (Revanche de Clair)',
    descriptionPt: 'Derrote Clair na revanche do Fighting Dojo em Saffron City.',
  },
  'fear my earthquake': {
    titlePt: 'Tema o Meu Terremoto (Revanche de Brock)',
    descriptionPt: 'Derrote Brock na revanche do Fighting Dojo em Saffron City.',
  },
  'i was confident about my win': {
    titlePt: 'Eu Estava Confiante na Vitória (Revanche de Misty)',
    descriptionPt: 'Derrote Misty na revanche do Fighting Dojo em Saffron City.',
  },
  'electric short circuit': {
    titlePt: 'Curto-Circuito Elétrico (Revanche de Lt. Surge)',
    descriptionPt: 'Derrote Lt. Surge na revanche do Fighting Dojo em Saffron City.',
  },
  'i am going hardcore': {
    titlePt: 'Indo com Tudo (Revanche de Erika)',
    descriptionPt: 'Derrote Erika na revanche do Fighting Dojo em Saffron City.',
  },
  "don't joke with the darkside": {
    titlePt: 'Não Brinque com as Sombras (Revanche de Janine)',
    descriptionPt: 'Derrote Janine na revanche do Fighting Dojo em Saffron City.',
  },
  'let me be the fortune teller': {
    titlePt: 'Deixe-me Ser a Vidente (Revanche de Sabrina)',
    descriptionPt: 'Derrote Sabrina na revanche do Fighting Dojo em Saffron City.',
  },
  'clog the volcano': {
    titlePt: 'Entupindo o Vulcão (Revanche de Blaine)',
    descriptionPt: 'Derrote Blaine na revanche do Fighting Dojo em Saffron City.',
  },
  'do i get your cheerleaders now?': {
    titlePt: 'Agora Eu Fico com a Sua Torcida? (Revanche de Blue)',
    descriptionPt: 'Derrote Blue na revanche do Fighting Dojo em Saffron City.',
  },
  'ultimate pokerush': {
    titlePt: 'Maratona Suprema dos Ginásios',
    descriptionPt: 'Derrote todos os 16 Líderes de Ginásio no Fighting Dojo em uma única sessão, sem sair do prédio.',
  },

  // Gen 2 HGSS (#7212) Legendaries
  'resurrected wanderers': {
    titlePt: 'Errantes Ressuscitados',
    descriptionPt: 'Capture as três Feras Lendárias: Raikou, Entei e Suicune.',
  },
  'spliced dna': {
    titlePt: 'DNA Recombinado (Mewtwo)',
    descriptionPt: 'Capture Mewtwo na Cerulean Cave sem usar a Master Ball.',
  },
  'three birds with three stones': {
    titlePt: 'Três Aves com Três Pedras',
    descriptionPt: 'Capture as três Aves Lendárias: Articuno, Zapdos e Moltres.',
  },
  'roaming lati@s': {
    titlePt: 'Lati@s Errante',
    descriptionPt: 'Capture Latias (ou Latios em SoulSilver) sem usar a Master Ball.',
  },
  'uncontrolled ancients': {
    titlePt: 'Anciões Descontrolados',
    descriptionPt: 'Capture Kyogre (ou Groudon em SoulSilver) sem usar a Master Ball.',
  },

  // Gen 2 HGSS (#7212) Collectibles, Trainers & Side Quests
  "kids shouldn't smoke": {
    titlePt: 'Coleção de Incensos',
    descriptionPt: 'Obtenha todos os tipos de Incenses disponíveis no jogo.',
  },
  "captain's collection": {
    titlePt: 'Coleção de Plates',
    descriptionPt: 'Obtenha todas as 16 Plates de tipo espalhadas pelo jogo.',
  },
  'ekans charmer': {
    titlePt: 'Encantador de Ekans (Flautas)',
    descriptionPt: 'Obtenha todas as flautas coloridas (Blue, Yellow, Red, Black e White Flute).',
  },
  'feels like an antique collection': {
    titlePt: 'Coleção de Antiguidades (TMs do Mapa)',
    descriptionPt: 'Colete todos os TMs encontrados pelo mapa do jogo.',
  },
  'johto hidden item finder': {
    titlePt: 'Caçador de Itens Ocultos de Johto',
    descriptionPt: 'Encontre e colete todos os itens ocultos da região de Johto.',
  },
  'kanto hidden item finder': {
    titlePt: 'Caçador de Itens Ocultos de Kanto',
    descriptionPt: 'Encontre e colete todos os itens ocultos da região de Kanto.',
  },
  'johto item gatherer': {
    titlePt: 'Coletor de Itens de Johto',
    descriptionPt: 'Colete todos os itens visíveis espalhados pela região de Johto.',
  },
  'kanto item gatherer': {
    titlePt: 'Coletor de Itens de Kanto',
    descriptionPt: 'Colete todos os itens visíveis espalhados pela região de Kanto.',
  },
  'johto master trainer': {
    titlePt: 'Mestre Treinador de Johto',
    descriptionPt: 'Batalhe contra todos os treinadores não perdíveis da região de Johto.',
  },
  'kanto master trainer': {
    titlePt: 'Mestre Treinador de Kanto',
    descriptionPt: 'Batalhe contra todos os treinadores não perdíveis da região de Kanto.',
  },
  'resistance is futile': {
    titlePt: 'A Resistência é Inútil',
    descriptionPt: 'Derrote a equipe final de todos os treinadores que aceitam revanche pelo Pokégear.',
  },
  'tough words': {
    titlePt: 'Palavras da Moda',
    descriptionPt: 'Aprenda todas as frases da moda (Trendy Phrases) com os moradores.',
  },
  'fashion guru': {
    titlePt: 'Guru da Moda',
    descriptionPt: 'Obtenha pelo menos um de cada acessório e plano de fundo disponíveis no jogo.',
  },
  'how to design a poké ball': {
    titlePt: 'Designer de Pokébolas',
    descriptionPt: 'Equipe oito selos (Seals) em uma única cápsula de Pokébola (Ball Capsule).',
  },
  'twinkle, twinkle, little ball': {
    titlePt: 'Brilha, Brilha, Pokébola',
    descriptionPt: 'Tenha todos os 77 selos (Seals) obtíveis guardados no Seal Case ao mesmo tempo.',
  },
  'my own pocket garden': {
    titlePt: 'Meu Próprio Jardim de Bolso',
    descriptionPt: 'Tenha todas as 43 Berries regulares disponíveis no seu Berry Pocket ao mesmo tempo.',
  },
  "cameron's personal model": {
    titlePt: 'Modelo Pessoal do Cameron',
    descriptionPt: 'Preencha o Álbum de Fotos no PC com 36 fotografias de locais diferentes.',
  },
  'relaxing and a cup of tea': {
    titlePt: 'Relaxando com uma Xícara de Chá',
    descriptionPt: 'Leve um Pokémon para receber uma massagem da Daisy em Pallet Town.',
  },
  'forget it, i will study entomology': {
    titlePt: 'Esquece, Vou Estudar Entomologia',
    descriptionPt: 'Capture um Pokémon no Bug-Catching Contest que alcance pelo menos 350 pontos.',
  },
  'gifted trainer': {
    titlePt: 'Treinador Presenteado',
    descriptionPt: 'Receba todos os Pokémon dados de presente no jogo (sem contar o Tentacool de emergência).',
  },
  'passionate trader': {
    titlePt: 'Negociador Apaixonado',
    descriptionPt: 'Conclua todas as 10 trocas com NPCs espalhados por Kanto e Johto.',
  },
  'ultimate copycat': {
    titlePt: 'Mestre do Sketch (Smeargle)',
    descriptionPt: 'Ensine quatro golpes de HM diferentes para um Smeargle usando Sketch.',
  },
  'collection trade': {
    titlePt: 'Troca de Colecionador',
    descriptionPt: 'Troque um fragmento (Shard) com um colecionador para receber três Berries em troca.',
  },
  'a bond that cannot be broken': {
    titlePt: 'Um Laço Inquebrável',
    descriptionPt: 'Colete cinco Shiny Leaves com o mesmo Pokémon e receba uma Leaf Crown.',
  },
  'how could something like that punch?': {
    titlePt: 'Como Algo Assim Consegue Socar?',
    descriptionPt: 'Mostre uma Chansey para a mulher na Rota 14 e receba o item Lucky Punch.',
  },
  'seems like a lucky day': {
    titlePt: 'Parece um Dia de Sorte',
    descriptionPt: 'Obtenha o item Lucky Egg segurado por uma Chansey selvagem.',
  },
  "primo's folder": {
    titlePt: 'Pasta do Primo (Papéis de Parede)',
    descriptionPt: 'Desbloqueie todos os papéis de parede secretos das Boxes no PC com o Primo em Violet City.',
  },
  'i reached the top just to see this!': {
    titlePt: 'Subi Até o Topo Só Para Ver Isso!',
    descriptionPt: 'Presencie o fenômeno climático raro Diamond Dust no topo do Mt. Silver.',
  },
  'big family': {
    titlePt: 'Grande Família (Irmãos da Semana)',
    descriptionPt: 'Obtenha os itens entregues por todos os 7 irmãos dos dias da semana (Week Siblings).',
  },
  "fulfilling an old man's wish": {
    titlePt: 'Realizando o Desejo de um Ancião',
    descriptionPt: 'Mostre todos os Pokémon pedidos e receba todas as pedras evolutivas do avô de Bill.',
  },
  'moonlight sonata': {
    titlePt: 'Sonata ao Luar (Dança das Clefairy)',
    descriptionPt: 'Assista à dança das Clefairy na praça do Mt. Moon na noite de segunda-feira.',
  },
  'double dragon': {
    titlePt: 'Dragão em Dobro',
    descriptionPt: 'Derrote Clair e Lance juntos em uma Batalha em Dupla na Dragon’s Den.',
  },
  'after all that training': {
    titlePt: 'Depois de Todo Esse Treino',
    descriptionPt: 'Derrote seu Rival no Indigo Plateau na revanche pós-game.',
  },

  // Gen 3 Pokémon Emerald (#668) extras
  'crush those berries': {
    titlePt: 'Esmagando Berries (Powder Jar)',
    descriptionPt: 'Receba o Powder Jar no mercado de Slateport City.',
  },
  "didn't see it coming": {
    titlePt: 'Não Vi Isso Chegando (BlackGlasses)',
    descriptionPt: 'Tente devolver os óculos perdidos perto de Rusturf Tunnel/Verdanturf.',
  },
  'lotad tower': {
    titlePt: 'Torre de Lotad (Lanette)',
    descriptionPt: 'Receba o boneco Lotad Doll de Lanette na Rota 114.',
  },
  'volcano baked': {
    titlePt: 'Assado no Vulcão (Lava Cookie)',
    descriptionPt: 'Compre uma Lava Cookie no topo do Mt. Chimney.',
  },
  'i found this rock and thought about you': {
    titlePt: 'Achei Essa Pedra e Lembrei de Você',
    descriptionPt: 'Devolva o Meteorito roubado ao Prof. Cozmo em Fallarbor Town (TM27 Return).',
  },
  'positively charged': {
    titlePt: 'Carga Positiva (Volbeat → Plusle)',
    descriptionPt: 'Troque um Volbeat por um Plusle em Fortree City.',
  },
  'right or left?': {
    titlePt: 'Direita ou Esquerda? (TM10 Hidden Power)',
    descriptionPt: 'Receba o TM10 Hidden Power vencendo o jogo de adivinhação em Fortree City.',
  },
  'wingull postal service': {
    titlePt: 'Serviço Postal Wingull (Mental Herb)',
    descriptionPt: 'Receba um Mental Herb em Mossdeep City após conferir o retorno do Wingull.',
  },
  'size matters': {
    titlePt: 'Tamanho Importa (Sootopolis)',
    descriptionPt: 'Bata os recordes de tamanho de ambos os irmãos em Sootopolis City (Barboach e Shroomish).',
  },
  'ferocious fiend': {
    titlePt: 'Fera Feroz (TM21 Frustration)',
    descriptionPt: 'Receba o TM21 Frustration mostrando um Pokémon de baixa amizade em Pacifidlog Town.',
  },
  'sale season': {
    titlePt: 'Temporada de Promoções (Lilycove)',
    descriptionPt: 'Compre algo de pelo menos 3.000 Pokédólares na liquidação do terraço do Lilycove Dept. Store.',
  },
  'go big or go home': {
    titlePt: 'Tudo ou Nada (Game Corner)',
    descriptionPt: 'Ganhe grande prêmio no Mauville Game Corner durante o dia especial anunciado na TV.',
  },
  'smoothest blocks you will ever see': {
    titlePt: 'Pokéblocks Perfeitos (Blend Master)',
    descriptionPt: 'Produza Pokéblocks junto com o Blend Master no Contest Hall de Lilycove.',
  },
  'breaking news!': {
    titlePt: 'Plantão de Notícias! (Gabby & Ty)',
    descriptionPt: 'Derrote os repórteres Gabby & Ty em sua equipe máxima.',
  },
  'a berry special gift': {
    titlePt: 'Um Presente Especial de Berries',
    descriptionPt: 'Receba as 4 Berries únicas da esposa do Berry Master falando as frases especiais.',
  },
  'thank you berry much': {
    titlePt: 'Muito Obrigado pelas Berries',
    descriptionPt: 'Receba todos os presentes diários de Berries em Hoenn (Berry Master, Sootopolis e Pretty Petal).',
  },
  'got the schmoves': {
    titlePt: 'Mestre dos Golpes (Move Tutors)',
    descriptionPt: 'Aprenda golpes com todos os Move Tutors de uso único espalhados por Hoenn.',
  },
  'reward by reputation': {
    titlePt: 'Recompensa pela Fama (4 BP)',
    descriptionPt: 'Receba 4 Battle Points (BP) de presente de Scott na Battle Frontier.',
  },
  'the house always wins': {
    titlePt: 'A Banca Sempre Vence (Aposta 15 BP)',
    descriptionPt: 'Aposte 15 BP em si mesmo com o NPC ao sul da Battle Pyramid e vença o desafio.',
  },
  'wax on, wax off': {
    titlePt: 'Mestre e Aprendiz',
    descriptionPt: 'Conclua o treinamento completo do seu aprendiz na Battle Tower.',
  },
  'not ready for sensei': {
    titlePt: 'Ainda Não Está Pronto (vs. Aprendiz)',
    descriptionPt: 'Enfrente e derrote seu aprendiz na Battle Tower.',
  },
  'extra training': {
    titlePt: 'Treino Extra (Dupla com Aprendiz)',
    descriptionPt: 'Faça dupla com seu aprendiz na Battle Tower.',
  },
  'trick master is fabulous': {
    titlePt: 'Trick House — Sala 1 (Perdível)',
    descriptionPt: 'Derrote todos os treinadores e pegue todos os itens do 1º enigma da Trick House.',
  },
  'trick master is smart': {
    titlePt: 'Trick House — Sala 2 (Perdível)',
    descriptionPt: 'Derrote todos os treinadores e pegue todos os itens do 2º enigma da Trick House.',
  },
  'trick master is coveted': {
    titlePt: 'Trick House — Sala 3 (Perdível)',
    descriptionPt: 'Derrote todos os treinadores e pegue todos os itens do 3º enigma da Trick House.',
  },
  'trick master is cool': {
    titlePt: 'Trick House — Sala 4 (Perdível)',
    descriptionPt: 'Derrote todos os treinadores e pegue todos os itens do 4º enigma da Trick House.',
  },
  'trick master is my life': {
    titlePt: 'Trick House — Sala 6 (Perdível)',
    descriptionPt: 'Derrote todos os treinadores e pegue todos os itens do 6º enigma da Trick House.',
  },
  'trick master is huggable': {
    titlePt: 'Trick House — Sala 7 (Perdível)',
    descriptionPt: 'Derrote todos os treinadores e pegue todos os itens do 7º enigma da Trick House.',
  },
  'trick master i love': {
    titlePt: 'Trick House — Sala 8 (Perdível)',
    descriptionPt: 'Derrote todos os treinadores e pegue todos os itens do 8º enigma da Trick House.',
  },
  'nugget of wisdom': {
    titlePt: 'Nugget Escondido da Trick House (Perdível)',
    descriptionPt: 'Pegue o Nugget oculto atrás do Trick Master após concluir o último desafio.',
  },
  'normal team games': {
    titlePt: 'Trainer Hill — Modo Normal',
    descriptionPt: 'Conclua uma Tag Match no modo Normal da Trainer Hill.',
  },
  'wide variety of opponents': {
    titlePt: 'Trainer Hill — Modo Variety',
    descriptionPt: 'Conclua uma Tag Match no modo Variety da Trainer Hill.',
  },
  'unique challenge': {
    titlePt: 'Trainer Hill — Modo Unique',
    descriptionPt: 'Conclua uma Tag Match no modo Unique da Trainer Hill.',
  },
  'taking on experts': {
    titlePt: 'Trainer Hill — Modo Expert',
    descriptionPt: 'Conclua uma Tag Match no modo Expert da Trainer Hill.',
  },
  'coolest of the bunch': {
    titlePt: 'Contest Master Rank: Coolness',
    descriptionPt: 'Vença um Concurso Pokémon no Rank Master na categoria Coolness (Carisma).',
  },
  'mirror mirror': {
    titlePt: 'Contest Master Rank: Beauty',
    descriptionPt: 'Vença um Concurso Pokémon no Rank Master na categoria Beauty (Beleza).',
  },
  'so kawaii': {
    titlePt: 'Contest Master Rank: Cuteness',
    descriptionPt: 'Vença um Concurso Pokémon no Rank Master na categoria Cuteness (Fofura).',
  },
  'sharpest tool in the shed': {
    titlePt: 'Contest Master Rank: Smartness',
    descriptionPt: 'Vença um Concurso Pokémon no Rank Master na categoria Smartness (Inteligência).',
  },
  'intimadating, right?': {
    titlePt: 'Contest Master Rank: Toughness',
    descriptionPt: 'Vença um Concurso Pokémon no Rank Master na categoria Toughness (Resistência).',
  },
  'intimidating, right?': {
    titlePt: 'Contest Master Rank: Toughness',
    descriptionPt: 'Vença um Concurso Pokémon no Rank Master na categoria Toughness (Resistência).',
  },
  'a rainbow of possibilities': {
    titlePt: 'Todos os Scarfs de Contest',
    descriptionPt: 'Receba todos os lenços coloridos mostrando Pokémon no máximo do atributo ao presidente do Fan Club.',
  },
  "oeuvre d'art": {
    titlePt: 'Obra de Arte (Glass Ornament)',
    descriptionPt: 'Preencha toda a nova exposição do Museu de Lilycove vencendo os Contests Master Rank com folga.',
  },
  'melodies of the ashen one': {
    titlePt: 'Todas as Flautas de Cinza (Rota 113)',
    descriptionPt: 'Obtenha e possua todas as Flautas trocando cinzas vulcânicas na Rota 113.',
  },
  'gifted kid': {
    titlePt: 'Todos os Itens de Presente de NPCs',
    descriptionPt: 'Receba todos os itens comuns entregues por NPCs ao longo de Hoenn.',
  },
  'eagle eye': {
    titlePt: 'Olho de Águia (Todos os Kecleon)',
    descriptionPt: 'Descubra e enfrente todos os Kecleon camuflados pelas rotas e cidades de Hoenn.',
  },
  'electrifying!': {
    titlePt: 'Eletrizante! (Pichu com Volt Tackle)',
    descriptionPt: 'Choque um Ovo de Pichu que saiba o golpe exclusivo Volt Tackle (use Light Ball ao cruzar).',
  },
  'iai mon': {
    titlePt: 'Corte Amplo 5×5 (Hyper Cutter + Cut)',
    descriptionPt: 'Corte um quadrado de grama 5×5 de uma vez usando Cut com um Pokémon que tenha Hyper Cutter.',
  },
  'martial arts have shortcuts': {
    titlePt: 'Roubando Black Belt (Black Belt Nob)',
    descriptionPt: 'Roube um item Black Belt de Black Belt Nob a partir de sua 4ª revanche (Rota 115).',
  },
  'get buggy with it': {
    titlePt: 'Roubando Silver Powder (Bug Maniac Jeffrey)',
    descriptionPt: 'Roube uma Silver Powder de Bug Maniac Jeffrey a partir de sua 4ª revanche (Rota 120).',
  },
  'three more for my greatsword': {
    titlePt: 'Roubando Dragon Fang (Dragon Tamer Nicolas)',
    descriptionPt: 'Roube um Dragon Fang de Dragon Tamer Nicolas a partir de sua 4ª revanche (Meteor Falls).',
  },
  'home away from home': {
    titlePt: 'Base Secreta Completa',
    descriptionPt: 'Mobilie todos os 16 espaços disponíveis na sua Secret Base.',
  },
  'no place like home': {
    titlePt: 'Quarto em Littleroot Completo',
    descriptionPt: 'Mobilie completamente o seu quarto em Littleroot Town.',
  },
  'furniture collector': {
    titlePt: 'Colecionador de Móveis (Mesas, Cadeiras e Plantas)',
    descriptionPt: 'Colete todas as mesas, cadeiras e plantas para Secret Base.',
  },
  'fun collector': {
    titlePt: 'Colecionador de Ornamentos e Pôsteres',
    descriptionPt: 'Colete todos os ornamentos e pôsteres (exceto a Tenda da cor que você não escolheu na Trick House).',
  },
  'comfort collector': {
    titlePt: 'Colecionador de Tapetes e Almofadas',
    descriptionPt: 'Colete todos os tapetes (Mats) e almofadas (Cushions) para Secret Base.',
  },
  'fren collector': {
    titlePt: 'Colecionador de Bonecos (Dolls)',
    descriptionPt: 'Colete todos os bonecos para Secret Base (excluindo Seedot e os 3 Regis).',
  },
  'exponential potential': {
    titlePt: 'Revanche Máxima: Wally',
    descriptionPt: 'Derrote a equipe mais forte de Wally na Victory Road.',
  },
  'a lesson in battles': {
    titlePt: 'Revanche Máxima: Roxanne',
    descriptionPt: 'Derrote a equipe mais forte de Roxanne via Match Call.',
  },
  'beach brawl': {
    titlePt: 'Revanche Máxima: Brawly',
    descriptionPt: 'Derrote a equipe mais forte de Brawly via Match Call.',
  },
  'ten thousand watts battle': {
    titlePt: 'Revanche Máxima: Wattson',
    descriptionPt: 'Derrote a equipe mais forte de Wattson via Match Call.',
  },
  'this fire is out of control': {
    titlePt: 'Revanche Máxima: Flannery',
    descriptionPt: 'Derrote a equipe mais forte de Flannery via Match Call.',
  },
  'beating up your dad is perfectly normal': {
    titlePt: 'Revanche Máxima: Norman',
    descriptionPt: 'Derrote a equipe mais forte de Norman via Match Call.',
  },
  'soar the skies': {
    titlePt: 'Revanche Máxima: Winona',
    descriptionPt: 'Derrote a equipe mais forte de Winona via Match Call.',
  },
  'otherworldly bond': {
    titlePt: 'Revanche Máxima: Tate & Liza',
    descriptionPt: 'Derrote a equipe mais forte de Tate & Liza via Match Call.',
  },
  'don juan': {
    titlePt: 'Revanche Máxima: Juan',
    descriptionPt: 'Derrote a equipe mais forte de Juan via Match Call.',
  },
  'little trainer big world - items': {
    titlePt: 'Littleroot, Oldale & Rotas 101–103 — Itens',
    descriptionPt: 'Encontre todos os itens e itens ocultos de Littleroot, Oldale e Rotas 101–103.',
  },
  'little trainer big world - trainers': {
    titlePt: 'Littleroot, Oldale & Rotas 101–103 — Treinadores',
    descriptionPt: 'Derrote todos os treinadores de Littleroot, Oldale e Rotas 101–103.',
  },
  'petals to the wind - items': {
    titlePt: 'Petalburg, Rotas 104–105 & Petalburg Woods — Itens',
    descriptionPt: 'Encontre todos os itens e itens ocultos em Petalburg, Rotas 104–105 e Petalburg Woods.',
  },
  'petals to the wind - trainers': {
    titlePt: 'Petalburg, Rotas 104–105 & Petalburg Woods — Treinadores',
    descriptionPt: 'Derrote todos os treinadores em Petalburg, Rotas 104–105 e Petalburg Woods.',
  },
  'learning to strive - items': {
    titlePt: 'Rustboro, Rotas 115–116 & Rusturf Tunnel — Itens',
    descriptionPt: 'Encontre todos os itens e itens ocultos em Rustboro, Rotas 115–116 e Rusturf Tunnel.',
  },
  'learning to strive - trainers': {
    titlePt: 'Rustboro, Rotas 115–116 & Rusturf Tunnel — Treinadores',
    descriptionPt: 'Derrote todos os treinadores em Rustboro, Rotas 115–116 e Rusturf Tunnel.',
  },
  'surfing shores - items': {
    titlePt: 'Dewford, Granite Cave, Rotas 106–108 & Abandoned Ship — Itens',
    descriptionPt: 'Encontre todos os itens e itens ocultos de Dewford, Granite Cave, Rotas 106–108 e Abandoned Ship.',
  },
  'surfing shores - trainers': {
    titlePt: 'Dewford, Granite Cave, Rotas 106–108 & Abandoned Ship — Treinadores',
    descriptionPt: 'Derrote todos os treinadores de Dewford, Granite Cave, Rotas 106–108 e Abandoned Ship.',
  },
  'by ship and by bike - items': {
    titlePt: 'Slateport & Rotas 109–110 — Itens',
    descriptionPt: 'Encontre todos os itens e itens ocultos em Slateport City e Rotas 109–110.',
  },
  'by ship and by bike - trainers': {
    titlePt: 'Slateport & Rotas 109–110 — Treinadores',
    descriptionPt: 'Derrote todos os treinadores em Slateport City e Rotas 109–110.',
  },
  'hoenn meridian - items': {
    titlePt: 'Mauville, Verdanturf, Rotas 117–118 & New Mauville — Itens',
    descriptionPt: 'Encontre todos os itens e itens ocultos em Mauville, Verdanturf, Rotas 117–118 e New Mauville.',
  },
  'hoenn meridian - trainers': {
    titlePt: 'Mauville, Verdanturf, Rotas 117–118 & New Mauville — Treinadores',
    descriptionPt: 'Derrote todos os treinadores em Mauville, Verdanturf, Rotas 117–118 e New Mauville.',
  },
  'hot, hotter, hottest - items': {
    titlePt: 'Lavaridge, Rotas 111–112, Fiery Path, Mt. Chimney & Jagged Pass — Itens',
    descriptionPt: 'Encontre todos os itens e itens ocultos em Lavaridge, Rotas 111–112, Fiery Path, Mt. Chimney e Jagged Pass.',
  },
  'hot, hotter, hottest - trainer': {
    titlePt: 'Lavaridge, Rotas 111–112, Fiery Path, Mt. Chimney & Jagged Pass — Treinadores',
    descriptionPt: 'Derrote todos os treinadores em Lavaridge, Rotas 111–112, Fiery Path, Mt. Chimney e Jagged Pass.',
  },
  'cinder path - items': {
    titlePt: 'Fallarbor, Rotas 113–114 & Meteor Falls — Itens',
    descriptionPt: 'Encontre todos os itens e itens ocultos em Fallarbor, Rotas 113–114 e Meteor Falls.',
  },
  'cinder path - trainers': {
    titlePt: 'Fallarbor, Rotas 113–114 & Meteor Falls — Treinadores',
    descriptionPt: 'Derrote todos os treinadores em Fallarbor, Rotas 113–114 e Meteor Falls.',
  },
  'welcome to the jungle - items': {
    titlePt: 'Fortree, Rotas 119–121 & Scorched Slab — Itens',
    descriptionPt: 'Encontre todos os itens e itens ocultos em Fortree, Rotas 119–121 e Scorched Slab.',
  },
  'welcome to the jungle - trainers': {
    titlePt: 'Fortree, Rotas 119–121 & Scorched Slab — Treinadores',
    descriptionPt: 'Derrote todos os treinadores em Fortree, Rotas 119–121 e Scorched Slab.',
  },
  'finisterre - items': {
    titlePt: 'Lilycove, Safari Zone, Mt. Pyre & Rotas 122–123 — Itens',
    descriptionPt: 'Encontre todos os itens e itens ocultos em Lilycove, Safari Zone, Mt. Pyre e Rotas 122–123.',
  },
  'finisterre - trainers': {
    titlePt: 'Lilycove, Safari Zone, Mt. Pyre & Rotas 122–123 — Treinadores',
    descriptionPt: 'Derrote todos os treinadores em Lilycove, Safari Zone, Mt. Pyre e Rotas 122–123.',
  },
  'too much water - items': {
    titlePt: 'Mossdeep, Rotas 124–125 & Shoal Cave — Itens',
    descriptionPt: 'Encontre todos os itens e itens ocultos em Mossdeep, Rotas 124–125 e Shoal Cave.',
  },
  'too much water - trainers': {
    titlePt: 'Mossdeep, Rotas 124–125 & Shoal Cave — Treinadores',
    descriptionPt: 'Derrote todos os treinadores em Mossdeep, Rotas 124–125 e Shoal Cave.',
  },
  'diving expedition - items': {
    titlePt: 'Sootopolis & Rotas 126–127 — Itens',
    descriptionPt: 'Encontre todos os itens e itens ocultos em Sootopolis City e Rotas 126–127.',
  },
  'diving expedition - trainers': {
    titlePt: 'Sootopolis & Rotas 126–127 — Treinadores',
    descriptionPt: 'Derrote todos os treinadores em Sootopolis City e Rotas 126–127.',
  },
  'end of the line - items': {
    titlePt: 'Ever Grande, Rotas 128–129 & Victory Road — Itens',
    descriptionPt: 'Encontre todos os itens e itens ocultos em Ever Grande, Rotas 128–129 e Victory Road.',
  },
  'end of the line - trainers': {
    titlePt: 'Ever Grande, Rotas 128–129 & Victory Road — Treinadores',
    descriptionPt: 'Derrote todos os treinadores em Ever Grande, Rotas 128–129 e Victory Road.',
  },
  'southern currents - items': {
    titlePt: 'Pacifidlog & Rotas 130–134 — Itens',
    descriptionPt: 'Encontre todos os itens e itens ocultos em Pacifidlog Town e Rotas 130–134.',
  },
  'southern currents - trainers': {
    titlePt: 'Pacifidlog & Rotas 130–134 — Treinadores',
    descriptionPt: 'Derrote todos os treinadores em Pacifidlog Town e Rotas 130–134.',
  },
  'beyond the end - items': {
    titlePt: 'S.S. Tidal & Battle Frontier — Itens',
    descriptionPt: 'Encontre todos os itens e itens ocultos no S.S. Tidal e na Battle Frontier.',
  },
  'beyond the end - trainers': {
    titlePt: 'S.S. Tidal & Battle Frontier — Treinadores',
    descriptionPt: 'Derrote todos os treinadores no S.S. Tidal e na Battle Frontier.',
  },

  // Gen 4 Pokémon Platinum (#11732) — curated verified RA entries
  'mine diamonds': {
    titlePt: 'Minerando Diamantes (Roark)',
    descriptionPt: 'Derrote Roark em Oreburgh City e conquiste a Coal Badge.',
  },
  'like clockwork': {
    titlePt: 'Como um Relógio (Gardenia)',
    descriptionPt: 'Derrote Gardenia em Eterna City e conquiste a Forest Badge.',
  },
  'gone to the gym': {
    titlePt: 'Direto para a Academia (Maylene)',
    descriptionPt: 'Derrote Maylene em Veilstone City e conquiste a Cobble Badge.',
  },
  'wrangling with wake': {
    titlePt: 'Emboscada com Wake (Crasher Wake)',
    descriptionPt: 'Derrote Crasher Wake em Pastoria City e conquiste a Fen Badge.',
  },
  'fear of the dark': {
    titlePt: 'Medo do Escuro (Fantina)',
    descriptionPt: 'Derrote Fantina em Hearthome City e conquiste a Relic Badge.',
  },
  'mine all day': {
    titlePt: 'Minerando o Dia Todo (Byron)',
    descriptionPt: 'Derrote Byron em Canalave City e conquiste a Mine Badge.',
  },
  'candice what?!': {
    titlePt: 'Candice o Quê?! (Candice)',
    descriptionPt: 'Derrote Candice em Snowpoint City e conquiste a Icicle Badge.',
  },
  'high voltage': {
    titlePt: 'Alta Voltagem (Volkner)',
    descriptionPt: 'Derrote Volkner em Sunyshore City e conquiste a Beacon Badge.',
  },
  'and the winner is...': {
    titlePt: 'E o Vencedor É... (Campeão de Sinnoh)',
    descriptionPt: 'Derrote a Elite Four e Cynthia na Liga Pokémon e torne-se o novo Campeão.',
  },
  'rematch of the century': {
    titlePt: 'Revanche do Século (Liga Pokémon)',
    descriptionPt: 'Torne-se Campeão da Liga Pokémon mais uma vez na revanche.',
  },
  'evolution methods not included!': {
    titlePt: 'Métodos de Evolução Não Inclusos!',
    descriptionPt: 'Obtenha um Eevee com Bebe em Hearthome City.',
  },
  'no gambling required': {
    titlePt: 'Sem Precisar Apostar (Porygon)',
    descriptionPt: 'Obtenha o Porygon gratuito em Veilstone City.',
  },
  'swamp advertising': {
    titlePt: 'Propaganda do Pântano (Croagunk)',
    descriptionPt: 'Faça um Croagunk rir de você no recorte de fotos em Pastoria City.',
  },
  'totally_not_a_virus.exe': {
    titlePt: 'Totally_not_a_virus.exe (Rotom)',
    descriptionPt: 'Capture Rotom interagindo com a TV assombrada na Old Chateau.',
  },
  'glutton for honey': {
    titlePt: 'Guloso por Mel (Munchlax)',
    descriptionPt: 'Capture um Munchlax em uma árvore de mel.',
  },
  'the embodiment of antimatter': {
    titlePt: 'A Personificação da Antimatéria (Giratina)',
    descriptionPt: 'Capture Giratina no fim do Distortion World após derrotar Cyrus ou na Turnback Cave.',
  },
  'time lord': {
    titlePt: 'Senhor do Tempo (Dialga)',
    descriptionPt: 'Capture Dialga interagindo com seu portal no topo do Spear Pillar.',
  },
  'infinite space': {
    titlePt: 'Espaço Infinito (Palkia)',
    descriptionPt: 'Capture Palkia interagindo com seu portal no topo do Spear Pillar.',
  },
  'knowledge is power': {
    titlePt: 'Conhecimento é Poder (Uxie)',
    descriptionPt: 'Capture Uxie na caverna do Lake Acuity.',
  },
  'emotional support': {
    titlePt: 'Apoio Emocional (Mesprit)',
    descriptionPt: 'Capture Mesprit após rastreá-lo pelo mapa de Sinnoh.',
  },
  'filled with determination': {
    titlePt: 'Cheio de Determinação (Azelf)',
    descriptionPt: 'Capture Azelf na caverna do Lake Valor.',
  },
  'throwdown with the lava dome!': {
    titlePt: 'Confronto no Domo de Lava! (Heatran)',
    descriptionPt: 'Capture Heatran na câmara mais profunda da Stark Mountain.',
  },
  'sweet dreams': {
    titlePt: 'Bons Sonhos (Cresselia)',
    descriptionPt: 'Capture Cresselia após rastreá-la pelo mapa de Sinnoh.',
  },
  'cold turkey': {
    titlePt: 'Peru Congelado (Articuno)',
    descriptionPt: 'Capture Articuno após rastreá-lo pelo mapa de Sinnoh.',
  },
  'an electrifying encounter': {
    titlePt: 'Um Encontro Eletrizante (Zapdos)',
    descriptionPt: 'Capture Zapdos após rastreá-lo pelo mapa de Sinnoh.',
  },
  'kanto fried chicken': {
    titlePt: 'Frango Frito de Kanto (Moltres)',
    descriptionPt: 'Capture Moltres após rastreá-lo pelo mapa de Sinnoh.',
  },
  'memory of registeel': {
    titlePt: 'Memória de Registeel',
    descriptionPt: 'Resolva o enigma de Registeel na caverna especial em Iron Island.',
  },
  'memory of regice': {
    titlePt: 'Memória de Regice',
    descriptionPt: 'Resolva o enigma de Regice na caverna especial em Mt. Coronet.',
  },
  'memory of regirock': {
    titlePt: 'Memória de Regirock',
    descriptionPt: 'Resolva o enigma de Regirock na caverna especial na Rota 228.',
  },
  'memory of regigigas': {
    titlePt: 'Memória de Regigigas',
    descriptionPt: 'Examine a estátua onde Regigigas dorme no Snowpoint Temple.',
  },
  'memory of spiritomb': {
    titlePt: 'Memória de Spiritomb',
    descriptionPt: 'Coloque a Odd Keystone na torre em ruínas (Hallowed Tower).',
  },
  'king for a day': {
    titlePt: 'Rei por um Dia (Battle Castle Ouro)',
    descriptionPt: 'Vença a revanche contra Castle Valet Darach e conquiste a Gold Print da Battle Castle.',
  },
  'gold rush': {
    titlePt: 'Corrida do Ouro (Battle Castle)',
    descriptionPt: 'Acumule pelo menos 1.500 C.P. de uma só vez na Battle Castle.',
  },
  'jack of all trades': {
    titlePt: 'Pau para Toda Obra (Battle Tower)',
    descriptionPt: 'Conquiste todas as Ribbons possíveis da Battle Tower em um único Pokémon e veja no Summary.',
  },
  'mysterious plates': {
    titlePt: 'Placas Misteriosas (Arceus)',
    descriptionPt: 'Obtenha todas as 16 Plates de Arceus pelo menos uma vez.',
  },
  'app enthusiast': {
    titlePt: 'Entusiasta de Apps (Pokétch)',
    descriptionPt: 'Obtenha todos os aplicativos possíveis do Pokétch.',
  },
  'secret squares': {
    titlePt: 'Quadrados Secretos (Subsolo)',
    descriptionPt: 'Colete pelo menos uma armadilha de cada tipo no inventário do Underground (exceto multiplayer e Digger Drill).',
  },
  'millions well spent': {
    titlePt: 'Milhões Bem Gastos (Villa)',
    descriptionPt: 'Compre todos os móveis para sua Villa na Resort Area.',
  },
  'footprints in the sand': {
    titlePt: 'Pegadas na Areia (Footprint Ribbon)',
    descriptionPt: 'Obtenha a Footprint Ribbon com o Mr. Footstep.',
  },
  'smogon approved': {
    titlePt: 'Aprovado pela Smogon (Effort Ribbon)',
    descriptionPt: 'Obtenha a Effort Ribbon na loja de selos em Sunyshore City.',
  },
  "sinnoh's got talent": {
    titlePt: 'Sinnoh Tem Talento (Contest Ribbons)',
    descriptionPt: 'Conquiste todas as Contest Ribbons em um único Pokémon e veja no Summary.',
  },
  'beauty queen': {
    titlePt: 'Rainha da Beleza (Acessórios)',
    descriptionPt: 'Obtenha pelo menos um de cada acessório possível baseado no seu Pokémon inicial.',
  },
  "gotta customize 'em all!": {
    titlePt: 'Temos que Personalizar Todos! (Selos)',
    descriptionPt: 'Obtenha um de cada Seal (exceto Liquid, Burst e Twinkle Seals).',
  },
  'shiny hunter': {
    titlePt: 'Caçador de Shinies',
    descriptionPt: 'Encontre e capture um Pokémon Shiny.',
  },
  "gotta catch 'em all - platinum": {
    titlePt: 'Temos que Pegar! (Platinum)',
    descriptionPt: 'Capture todos os 374 Pokémon obtíveis nativamente em Pokémon Platinum sem dispositivos externos.',
  },
};

export function getCuratedAchievementTranslation(
  title: string,
  gameOrRaId?: string | number
): AchievementTranslationEntry | null {
  const key = normalizeKey(title);
  const builtin = getBuiltinByGameOrRaId(key, gameOrRaId);
  if (builtin) {
    return {
      titlePt: builtin.title,
      descriptionPt: builtin.descriptionPt,
      source: 'builtin',
    };
  }

  const extra = EXTRA_KNOWN_TRANSLATIONS[key];
  if (extra) {
    return {
      titlePt: extra.titlePt,
      descriptionPt: extra.descriptionPt,
      source: 'builtin',
    };
  }

  return null;
}

export function translateByPattern(
  title: string,
  description: string,
  gameOrRaId?: string | number
): AchievementTranslationEntry | null {
  const curated = getCuratedAchievementTranslation(title, gameOrRaId);
  if (curated) {
    return curated;
  }

  const cleanDesc = description.trim();

  // Only match clean trade patterns with zero untranslated English clauses
  const tradeMatch = cleanDesc.match(
    /^Trade a ([A-Z][a-zA-Z0-9 .'-]+) for a ([A-Z][a-zA-Z0-9 .'-]+) (?:in|on) ([A-Z][a-zA-Z0-9 .'-]+)\.?$/
  );
  if (tradeMatch) {
    const [, giveMon, getMon, place] = tradeMatch;
    return {
      titlePt: `Troca: ${giveMon} por ${getMon}`,
      descriptionPt: `Troque um ${giveMon} por um ${getMon} em ${place}.`,
      source: 'pattern',
    };
  }

  // Gym Leader badges (e.g. "Defeat Roark in Oreburgh City and earn the Coal Badge.")
  const gymBadgeMatch = cleanDesc.match(
    /^Defeat ([A-Z][a-zA-Z .'-]+) in ([A-Z][a-zA-Z0-9 .'-]+) and earn the ([A-Z][a-zA-Z -]+ Badge)\.?$/
  );
  if (gymBadgeMatch) {
    const [, leader, city, badge] = gymBadgeMatch;
    return {
      titlePt: `${title} (${leader})`,
      descriptionPt: `Derrote ${leader} em ${city} e conquiste a ${badge}.`,
      source: 'pattern',
    };
  }

  // Battle Frontier Silver / Gold Prints
  const goldPrintMatch = cleanDesc.match(
    /^Rematch and defeat (?:[A-Za-z]+ ){0,2}([A-Z][a-zA-Z'-]+) and earn the (Battle [A-Z][a-zA-Z]+) Gold Print\.?$/
  );
  if (goldPrintMatch) {
    const [, brain, facility] = goldPrintMatch;
    return {
      titlePt: `${title} (${facility} — Ouro)`,
      descriptionPt: `Vença a revanche contra ${brain} e conquiste a Gold Print da ${facility}.`,
      source: 'pattern',
    };
  }

  const silverPrintMatch = cleanDesc.match(
    /^Defeat (?:[A-Za-z]+ ){0,2}([A-Z][a-zA-Z'-]+) and earn the (Battle [A-Z][a-zA-Z]+) Silver Print\.?$/
  );
  if (silverPrintMatch) {
    const [, brain, facility] = silverPrintMatch;
    return {
      titlePt: `${title} (${facility} — Prata)`,
      descriptionPt: `Derrote ${brain} e conquiste a Silver Print da ${facility}.`,
      source: 'pattern',
    };
  }

  // Roaming / cave legendary captures
  const trackCaptureMatch = cleanDesc.match(
    /^Capture ([A-Z][a-zA-Z0-9 .'-]+) after tracking it down\.?$/
  );
  if (trackCaptureMatch) {
    const [, pokemon] = trackCaptureMatch;
    return {
      titlePt: title,
      descriptionPt: `Capture ${pokemon} após rastreá-lo pelo mapa.`,
      source: 'pattern',
    };
  }

  const caveCaptureMatch = cleanDesc.match(
    /^Capture ([A-Z][a-zA-Z0-9 .'-]+) in the cave at ([A-Z][a-zA-Z0-9 .'-]+)\.?$/
  );
  if (caveCaptureMatch) {
    const [, pokemon, place] = caveCaptureMatch;
    return {
      titlePt: title,
      descriptionPt: `Capture ${pokemon} na caverna em ${place}.`,
      source: 'pattern',
    };
  }

  // Clean gift Pokémon pattern
  const giftFromMatch = cleanDesc.match(
    /^Obtain (?:a|an) ([A-Z][a-zA-Z0-9 .'-]+) from ([A-Z][a-zA-Z .'-]+) in ([A-Z][a-zA-Z0-9 .'-]+)\.?$/
  );
  if (giftFromMatch) {
    const [, target, person, place] = giftFromMatch;
    return {
      titlePt: title,
      descriptionPt: `Obtenha ${target} com ${person} em ${place}.`,
      source: 'pattern',
    };
  }

  // Clean Ribbon pattern
  const ribbonMatch = cleanDesc.match(
    /^Obtain (?:a|an) ([A-Z][a-zA-Z -]+ Ribbon) from ([A-Z][a-zA-Z0-9 .'-]+)\.?$/
  );
  if (ribbonMatch) {
    const [, ribbon, source] = ribbonMatch;
    return {
      titlePt: title,
      descriptionPt: `Obtenha a ${ribbon} com ${source}.`,
      source: 'pattern',
    };
  }

  // Regi puzzle pattern
  const puzzleMatch = cleanDesc.match(
    /^"?Solve"? ([A-Z][a-zA-Z]+)'s puzzle in a special cave (?:on|in) ([A-Z][a-zA-Z0-9 .'-]+)\.?$/
  );
  if (puzzleMatch) {
    const [, pokemon, place] = puzzleMatch;
    return {
      titlePt: title,
      descriptionPt: `Resolva o enigma de ${pokemon} em uma caverna especial em ${place}.`,
      source: 'pattern',
    };
  }

  if (/^Find and capture a Shiny Pok[eé]mon\.?$/i.test(cleanDesc)) {
    return {
      titlePt: 'Caçador de Shinies',
      descriptionPt: 'Encontre e capture um Pokémon Shiny.',
      source: 'pattern',
    };
  }

  // Unknown achievements return null so the original RetroAchievements text is displayed
  return null;
}

export function resolveAchievementTranslation(
  title: string,
  description: string,
  gameOrRaId?: string | number
): AchievementTranslationEntry | null {
  const curated = getCuratedAchievementTranslation(title, gameOrRaId);
  if (curated) {
    return curated;
  }

  return translateByPattern(title, description, gameOrRaId);
}

export function inferChapterForLiveAchievement(
  title: string,
  description: string,
  gameModeOrIsHgss: boolean | string | number = false
): string {
  const mode =
    typeof gameModeOrIsHgss === 'string'
      ? gameModeOrIsHgss.toLowerCase()
      : typeof gameModeOrIsHgss === 'number'
        ? String(gameModeOrIsHgss)
        : gameModeOrIsHgss
          ? 'hgss'
          : 'frlg';
  const isRed = mode === 'red' || mode === '724';
  const isBlue = mode === 'blue' || mode === '586';
  const isYellow = mode === 'yellow' || mode === '723';
  const isRby = isRed || isBlue || isYellow;
  const isGold = mode === 'gold' || mode === '576';
  const isSilver = mode === 'silver' || mode === '722';
  const isCrystal = mode === 'crystal' || mode === '810';
  const isGs = isGold || isSilver;
  const isSoulSilver = mode === 'soulsilver' || mode === '39076';
  const isHgss =
    mode === 'hgss' ||
    mode === 'heartgold' ||
    isSoulSilver ||
    mode === '7212';
  const isEmerald = mode === 'emerald';
  const isRuby = mode === 'ruby';
  const isSapphire = mode === 'sapphire';
  const isRs = isRuby || isSapphire;
  const isDiamond = mode === 'diamond' || mode === '9852';
  const isPearl = mode === 'pearl' || mode === '25369';
  const isDp = isDiamond || isPearl;
  const isPlatinum = mode === 'platinum' || mode === '11732';
  const isBlack = mode === 'black' || mode === '3887';
  const isWhite = mode === 'white' || mode === '16211';
  const isBlack2 = mode === 'black2' || mode === '5853';
  const isWhite2 = mode === 'white2' || mode === '16197';
  const key = normalizeKey(title);

  if (isRed) {
    const redBuiltin = BUILTIN_RED_BY_EN_TITLE.get(key);
    if (redBuiltin) return redBuiltin.chapterId;
  } else if (isBlue) {
    const blueBuiltin = BUILTIN_BLUE_BY_EN_TITLE.get(key);
    if (blueBuiltin) return blueBuiltin.chapterId;
  } else if (isYellow) {
    const yelBuiltin = BUILTIN_YELLOW_BY_EN_TITLE.get(key);
    if (yelBuiltin) return yelBuiltin.chapterId;
  } else if (isRuby) {
    const rbBuiltin = BUILTIN_RUBY_BY_EN_TITLE.get(key);
    if (rbBuiltin) return rbBuiltin.chapterId;
  } else if (isSapphire) {
    const spBuiltin = BUILTIN_SAPPHIRE_BY_EN_TITLE.get(key);
    if (spBuiltin) return spBuiltin.chapterId;
  } else if (isEmerald) {
    const emBuiltin = BUILTIN_EMERALD_BY_EN_TITLE.get(key);
    if (emBuiltin) return emBuiltin.chapterId;
  } else if (isGold) {
    const gldBuiltin = BUILTIN_GOLD_BY_EN_TITLE.get(key);
    if (gldBuiltin) return gldBuiltin.chapterId;
  } else if (isSilver) {
    const slvBuiltin = BUILTIN_SILVER_BY_EN_TITLE.get(key);
    if (slvBuiltin) return slvBuiltin.chapterId;
  } else if (isSoulSilver) {
    const ssBuiltin = BUILTIN_SOULSILVER_BY_EN_TITLE.get(key);
    if (ssBuiltin) return ssBuiltin.chapterId;
  } else if (isHgss) {
    const hgBuiltin = BUILTIN_HGSS_BY_EN_TITLE.get(key);
    if (hgBuiltin) return hgBuiltin.chapterId;
  } else if (isDiamond) {
    const dmBuiltin = BUILTIN_DIAMOND_BY_EN_TITLE.get(key);
    if (dmBuiltin) return dmBuiltin.chapterId;
  } else if (isPearl) {
    const plBuiltin = BUILTIN_PEARL_BY_EN_TITLE.get(key);
    if (plBuiltin) return plBuiltin.chapterId;
  } else if (isPlatinum) {
    const ptBuiltin = BUILTIN_PLATINUM_BY_EN_TITLE.get(key);
    if (ptBuiltin) return ptBuiltin.chapterId;
  } else if (isBlack) {
    const bkBuiltin = BUILTIN_BLACK_BY_EN_TITLE.get(key);
    if (bkBuiltin) return bkBuiltin.chapterId;
  } else if (isWhite) {
    const whBuiltin = BUILTIN_WHITE_BY_EN_TITLE.get(key);
    if (whBuiltin) return whBuiltin.chapterId;
  } else if (isBlack2) {
    const b2Builtin = BUILTIN_BLACK2_BY_EN_TITLE.get(key);
    if (b2Builtin) return b2Builtin.chapterId;
  } else if (isWhite2) {
    const w2Builtin = BUILTIN_WHITE2_BY_EN_TITLE.get(key);
    if (w2Builtin) return w2Builtin.chapterId;
  } else {
    const frBuiltin = BUILTIN_FRLG_BY_EN_TITLE.get(key);
    if (frBuiltin) return frBuiltin.chapterId;
  }

  const text = `${title} ${description}`.toLowerCase();

  if (isGs) {
    if (text.includes('rival') || text.includes('new bark') || text.includes('cherrygrove')) return 'gs-cap-01';
    if (text.includes('falkner') || text.includes('zephyr') || text.includes('violet') || text.includes('sprout') || text.includes('mystery egg') || text.includes('rock solid')) return 'gs-cap-02';
    if (text.includes('slowpoke') || text.includes('bugsy') || text.includes('hive') || text.includes('azalea')) return 'gs-cap-03';
    if (text.includes('whitney') || text.includes('plain badge') || text.includes('goldenrod') || text.includes('brawn over brains')) return 'gs-cap-04';
    if (text.includes('morty') || text.includes('fog badge') || text.includes('ecruteak')) return 'gs-cap-05';
    if (text.includes('chuck') || text.includes('storm badge') || text.includes('cianwood')) return 'gs-cap-06';
    if (text.includes('jasmine') || text.includes('mineral badge') || text.includes('olivine') || text.includes('crab for a pokeball')) return 'gs-cap-07';
    if (text.includes('pryce') || text.includes('glacier') || text.includes('mahogany') || text.includes('mahagony') || text.includes('gyarados')) return 'gs-cap-08';
    if (text.includes('radio tower') || text.includes('rocket radio')) return 'gs-cap-09';
    if (text.includes('ho-oh') || text.includes('sacred ash')) return isSilver ? 'gs-cap-14' : 'gs-cap-09';
    if (text.includes('lugia') || text.includes('whirlwind')) return isSilver ? 'gs-cap-09' : 'gs-cap-14';
    if (text.includes('clair') || text.includes('rising badge') || text.includes('blackthorn') || text.includes('dragon for a rock') || text.includes('raikou') || text.includes('entei') || text.includes('suicune') || text.includes('runaway trio')) return 'gs-cap-10';
    if (text.includes('elite') || text.includes('lance') || text.includes('unown') || text.includes('five chumps')) return 'gs-cap-11';
    if (text.includes('lt. surge') || text.includes('lt.surge') || text.includes('thunder badge') || text.includes('sabrina') || text.includes('marsh badge') || text.includes('erika') || text.includes('rainbow badge')) return 'gs-cap-12';
    if (text.includes('janine') || text.includes('soul badge') || text.includes('misty') || text.includes('cascade badge') || text.includes('power plant')) return 'gs-cap-13';
    if (text.includes('brock') || text.includes('boulder badge') || text.includes('snorlax') || text.includes('pewter') || text.includes('gloomy time')) return 'gs-cap-14';
    if (text.includes('blaine') || text.includes('volcano badge') || text.includes('blue') || text.includes('earth badge')) return 'gs-cap-15';
    return 'gs-cap-16';
  }

  if (isCrystal) {
    const builtinMatch = BUILTIN_CRYSTAL_BY_EN_TITLE.get(normalizeKey(title));
    if (builtinMatch) return builtinMatch.chapterId;
    if (text.includes('falkner') || text.includes('zephyr')) return 'cry-cap-02';
    if (text.includes('bugsy') || text.includes('hive') || text.includes('slowpoke')) return 'cry-cap-03';
    if (text.includes('whitney') || text.includes('plain') || text.includes('odd egg')) return 'cry-cap-04';
    if (text.includes('morty') || text.includes('fog') || text.includes('sudowoodo') || text.includes('burned tower')) return 'cry-cap-05';
    if (text.includes('chuck') || text.includes('storm') || text.includes('cianwood') || text.includes('shuckie')) return 'cry-cap-06';
    if (text.includes('jasmine') || text.includes('mineral') || text.includes('amphy')) return 'cry-cap-07';
    if (text.includes('pryce') || text.includes('glacier') || text.includes('mahogany') || text.includes('gyarados')) return 'cry-cap-08';
    if (text.includes('radio tower') || text.includes('suicune') || text.includes('buena')) return 'cry-cap-09';
    if (text.includes('clair') || text.includes('rising') || text.includes('dratini')) return 'cry-cap-10';
    if (text.includes('elite') || text.includes('lance')) return 'cry-cap-11';
    if (text.includes('lt. surge') || text.includes('thunder badge')) return 'cry-cap-12';
    if (text.includes('sabrina') || text.includes('marsh badge') || text.includes('copycat')) return 'cry-cap-13';
    if (text.includes('misty') || text.includes('cascade badge') || text.includes('power plant')) return 'cry-cap-14';
    if (text.includes('erika') || text.includes('rainbow badge')) return 'cry-cap-15';
    if (text.includes('janine') || text.includes('soul badge')) return 'cry-cap-16';
    if (text.includes('brock') || text.includes('boulder badge') || text.includes('snorlax')) return 'cry-cap-17';
    if (text.includes('blaine') || text.includes('volcano badge')) return 'cry-cap-18';
    if (text.includes('blue') || text.includes('earth badge') || text.includes('daisy')) return 'cry-cap-19';
    return 'cry-cap-20';
  }

  if (isDp) {
    if (text.includes('twinleaf') || text.includes('sandgem') || text.includes('poketch') || text.includes('pokétch') || text.includes('jubilife')) return 'dp-cap-01';
    if (text.includes('roark') || text.includes('coal badge') || text.includes('oreburgh')) return 'dp-cap-02';
    if (text.includes('gardenia') || text.includes('forest badge') || text.includes('windworks') || text.includes('eterna') || text.includes('drifloon')) return 'dp-cap-03';
    if (text.includes('maylene') || text.includes('cobble badge') || text.includes('happiny') || text.includes('solaceon') || text.includes('lost tower')) return 'dp-cap-04';
    if (text.includes('crasher wake') || text.includes('fen badge') || text.includes('pastoria') || text.includes('great marsh') || text.includes('defog')) return 'dp-cap-05';
    if (text.includes('fantina') || text.includes('relic badge') || text.includes('celestic') || text.includes('surf')) return 'dp-cap-06';
    if (text.includes('byron') || text.includes('mine badge') || text.includes('canalave') || text.includes('iron island') || text.includes('riolu')) return 'dp-cap-07';
    if (text.includes('candice') || text.includes('icicle badge') || text.includes('snowpoint city') || text.includes('rock climb') || text.includes('gible') || text.includes('wayward')) return 'dp-cap-08';
    if (text.includes('galactic hq') || text.includes('master ball') || text.includes('storage key')) return 'dp-cap-09';
    if (text.includes('dialga') || text.includes('palkia') || text.includes('spear pillar')) return 'dp-cap-10';
    if (text.includes('volkner') || text.includes('beacon badge') || text.includes('sunyshore') || text.includes('waterfall')) return 'dp-cap-11';
    if (text.includes('aaron') || text.includes('bertha') || text.includes('flint') || text.includes('lucian') || text.includes('cynthia') || text.includes('champion') || text.includes('hall of fame') || text.includes('victory road')) return 'dp-cap-12';
    return 'dp-cap-13';
  }

  if (isPlatinum) {
    if (text.includes('twinleaf') || text.includes('sandgem') || text.includes('poketch') || text.includes('pokétch') || text.includes('jubilife')) return 'pt-cap-01';
    if (text.includes('roark') || text.includes('coal badge') || text.includes('oreburgh')) return 'pt-cap-02';
    if (text.includes('gardenia') || text.includes('forest badge') || text.includes('windworks') || text.includes('eterna') || text.includes('rotom') || text.includes('drifloon')) return 'pt-cap-03';
    if (text.includes('fantina') || text.includes('relic badge') || text.includes('wayward') || text.includes('hearthome') || text.includes('gible') || text.includes('bebe')) return 'pt-cap-04';
    if (text.includes('maylene') || text.includes('cobble badge') || text.includes('solaceon') || text.includes('lost tower') || text.includes('porygon')) return 'pt-cap-05';
    if (text.includes('crasher wake') || text.includes('fen badge') || text.includes('pastoria') || text.includes('great marsh') || text.includes('defog')) return 'pt-cap-06';
    if (text.includes('byron') || text.includes('mine badge') || text.includes('canalave') || text.includes('iron island') || text.includes('celestic') || text.includes('riolu')) return 'pt-cap-07';
    if (text.includes('candice') || text.includes('icicle badge') || text.includes('snowpoint city') || text.includes('rock climb')) return 'pt-cap-08';
    if (text.includes('galactic hq') || text.includes('master ball') || text.includes('storage key')) return 'pt-cap-09';
    if (text.includes('distortion') || text.includes('giratina') || text.includes('spear pillar')) return 'pt-cap-10';
    if (text.includes('volkner') || text.includes('beacon badge') || text.includes('sunyshore') || text.includes('waterfall')) return 'pt-cap-11';
    if (text.includes('aaron') || text.includes('bertha') || text.includes('flint') || text.includes('lucian') || text.includes('cynthia') || text.includes('champion') || text.includes('hall of fame') || text.includes('victory road')) return 'pt-cap-12';
    return 'pt-cap-13';
  }

  if (isRby) {
    const p = isYellow ? 'yel' : 'rb';
    if (text.includes('brock') || text.includes('boulder')) return `${p}-cap-02`;
    if (text.includes('misty') || text.includes('cascade') || text.includes('mt. moon')) return `${p}-cap-03`;
    if (text.includes('surge') || text.includes('thunder badge') || text.includes('s.s. anne')) return `${p}-cap-04`;
    if (text.includes('erika') || text.includes('rainbow badge') || text.includes('rock tunnel')) return `${p}-cap-05`;
    if (text.includes('snorlax') || text.includes('hideout') || text.includes('tower')) return `${p}-cap-06`;
    if (text.includes('koga') || text.includes('soul badge') || text.includes('safari')) return `${p}-cap-07`;
    if (text.includes('sabrina') || text.includes('marsh badge') || text.includes('silph co')) return `${p}-cap-08`;
    if (text.includes('blaine') || text.includes('volcano badge') || text.includes('cinnabar')) return `${p}-cap-09`;
    if (text.includes('giovanni') || text.includes('earth badge') || text.includes('power plant')) return `${p}-cap-10`;
    return `${p}-cap-11`;
  }

  if (isRs) {
    if (text.includes('first time') || text.includes('roxanne') || text.includes('stone badge')) {
      return 'rs-cap-01';
    }
    if (text.includes('brawly') || text.includes('knuckle') || text.includes('dewford')) {
      return 'rs-cap-02';
    }
    if (
      text.includes('second time') ||
      text.includes('wattson') ||
      text.includes('dynamo') ||
      text.includes('azurill') ||
      text.includes('cycling road')
    ) {
      return 'rs-cap-03';
    }
    if (text.includes('mt. chimney') || text.includes('flannery') || text.includes('heat badge')) {
      return 'rs-cap-04';
    }
    if (
      text.includes('norman') ||
      text.includes('balance badge') ||
      text.includes('new mauville') ||
      text.includes('silver powder')
    ) {
      return 'rs-cap-05';
    }
    if (
      text.includes('weather institute') ||
      text.includes('third time') ||
      text.includes('winona') ||
      text.includes('feather badge') ||
      text.includes('feebas')
    ) {
      return 'rs-cap-06';
    }
    if (
      text.includes('fourth time') ||
      text.includes('master ball') ||
      text.includes('hideout') ||
      text.includes('black belt') ||
      text.includes('lottery')
    ) {
      return 'rs-cap-07';
    }
    if (
      text.includes('tate') ||
      text.includes('mind badge') ||
      text.includes('scanner') ||
      text.includes('shell bell') ||
      text.includes('seafloor')
    ) {
      return 'rs-cap-08';
    }
    if (
      text.includes('groudon') ||
      text.includes('kyogre') ||
      text.includes('red orb') ||
      text.includes('blue orb') ||
      text.includes('wallace') ||
      text.includes('rain badge') ||
      text.includes('competitive brothers')
    ) {
      return 'rs-cap-09';
    }
    if (
      text.includes('wally') ||
      text.includes('champion') ||
      text.includes('pokémon league') ||
      text.includes('pokemon league') ||
      text.includes('dragon fang')
    ) {
      return 'rs-cap-10';
    }
    if (
      text.includes('latios') ||
      text.includes('latias') ||
      text.includes('rayquaza') ||
      text.includes('regi') ||
      text.includes('stationary')
    ) {
      return 'rs-cap-11';
    }
    return 'rs-cap-12';
  }

  if (isEmerald) {
    if (
      text.includes('battle frontier') ||
      text.includes('battle tower') ||
      text.includes('battle pyramid') ||
      text.includes('symbol') ||
      text.includes('apprentice') ||
      text.includes('trick house') ||
      text.includes('trick master') ||
      text.includes('trainer hill') ||
      text.includes('master rank') ||
      text.includes('contest') ||
      text.includes('color scarf') ||
      text.includes('lilycove museum') ||
      text.includes('secret base') ||
      text.includes('littleroot town') && text.includes('furnish') ||
      text.includes('pichu') ||
      text.includes('scott') ||
      text.includes('s.s. tidal') ||
      text.includes('212 available')
    ) {
      return 'em-cap-13';
    }
    if (
      text.includes('birch') ||
      text.includes('oldale') ||
      text.includes('route 103') ||
      text.includes('wally in catching') ||
      text.includes('petalburg woods') ||
      text.includes('wailmer pail') ||
      text.includes('little trainer big world') ||
      text.includes('petals to the wind')
    ) {
      return 'em-cap-01';
    }
    if (
      text.includes('roxanne') ||
      text.includes('stone badge') ||
      text.includes('rustboro') ||
      text.includes('trainer school') ||
      text.includes('seedot') ||
      text.includes('pokénav') ||
      text.includes('pokenav') ||
      text.includes('learning to strive')
    ) {
      return 'em-cap-02';
    }
    if (
      text.includes('brawly') ||
      text.includes('knuckle') ||
      text.includes('dewford') ||
      text.includes('granite cave') ||
      text.includes('slateport') ||
      text.includes('surfing shores') ||
      text.includes('oceanic museum') ||
      text.includes('seashore house') ||
      text.includes('powder jar') ||
      text.includes('soothe bell') ||
      text.includes('letter to steven') ||
      text.includes('exp. share')
    ) {
      return 'em-cap-03';
    }
    if (
      text.includes('wattson') ||
      text.includes('dynamo') ||
      text.includes('route 110') ||
      text.includes('rydel') ||
      text.includes('coin case') ||
      text.includes('by ship and by bike') ||
      text.includes('hoenn meridian')
    ) {
      return 'em-cap-04';
    }
    if (
      text.includes('flannery') ||
      text.includes('heat badge') ||
      text.includes('lavaridge') ||
      text.includes('winstrate') ||
      text.includes('verdanturf') ||
      text.includes('fallarbor') ||
      text.includes('lanette') ||
      text.includes('cozmo') ||
      text.includes('mt. chimney') ||
      text.includes('jagged pass') ||
      text.includes('hot, hotter, hottest') ||
      text.includes('cinder path') ||
      text.includes('route 113') ||
      text.includes('lost glasses')
    ) {
      return 'em-cap-05';
    }
    if (
      text.includes('norman') ||
      text.includes('balance badge') ||
      text.includes('petalburg gym') ||
      text.includes('mirage tower') ||
      text.includes('new mauville') ||
      text.includes('defeating your dad')
    ) {
      return 'em-cap-06';
    }
    if (
      text.includes('winona') ||
      text.includes('feather badge') ||
      text.includes('fortree') ||
      text.includes('route 118') ||
      text.includes('route 119') ||
      text.includes('feebas') ||
      text.includes('weather institute') ||
      text.includes('devon scope') ||
      text.includes('welcome to the jungle') ||
      text.includes('plusle') ||
      text.includes('hidden power')
    ) {
      return 'em-cap-07';
    }
    if (
      text.includes('lilycove') ||
      text.includes('mt. pyre') ||
      text.includes('magma hideout') ||
      text.includes('aqua hideout') ||
      text.includes('finisterre') ||
      text.includes('blend master') ||
      text.includes('camouflaged')
    ) {
      return 'em-cap-08';
    }
    if (
      text.includes('tate and liza') ||
      text.includes('mind badge') ||
      text.includes('mossdeep') ||
      text.includes('space center') ||
      text.includes('shoal cave') ||
      text.includes('super rod') ||
      text.includes('wingull') ||
      text.includes('too much water')
    ) {
      return 'em-cap-09';
    }
    if (
      text.includes('juan') && !text.includes('strongest') ||
      text.includes('rain badge') ||
      text.includes('sootopolis') ||
      text.includes('seafloor') ||
      text.includes('sky pillar') ||
      text.includes('abandoned ship') ||
      text.includes('diving expedition') ||
      text.includes('hidden machine')
    ) {
      return 'em-cap-10';
    }
    if (
      text.includes('pacifidlog') ||
      text.includes('victory road') && !text.includes('strongest') ||
      text.includes('league champion') ||
      text.includes('southern currents') ||
      text.includes('end of the line')
    ) {
      return 'em-cap-11';
    }
    if (
      text.includes('steven stone') ||
      text.includes('strongest team') ||
      text.includes('latias') ||
      text.includes('groudon') ||
      text.includes('kyogre') ||
      text.includes('sealed chamber') ||
      text.includes('regi') ||
      text.includes('beldum') ||
      text.includes('fossil maniac') ||
      text.includes('4th rematch') ||
      text.includes('gabby & ty')
    ) {
      return 'em-cap-12';
    }
    return 'em-cap-13';
  }

  if (isHgss) {
    // Post-game rematches, Frontier, Pokéathlon, Mt. Silver, Round Two, Double Battle, Indigo Rival, and catch/collection challenges
    if (
      text.includes('fighting dojo') ||
      text.includes('round two') ||
      text.includes('battle tower') ||
      text.includes('battle factory') ||
      text.includes('battle hall') ||
      text.includes('battle castle') ||
      text.includes('battle arcade') ||
      text.includes('pokeathlon') ||
      text.includes('pokéathlon') ||
      text.includes('mt. silver') ||
      text.includes('defeat red') ||
      text.includes('double battle') ||
      text.includes('rival at indigo plateau')
    ) {
      return 'hgss-cap-15';
    }
    if (
      text.includes('from your mother') ||
      text.includes('new bark') ||
      text.includes('cherrygrove') ||
      text.includes('elm') ||
      text.includes('mystery egg')
    ) {
      return 'hgss-cap-01';
    }
    if (text.includes('falkner') || text.includes('zephyr') || text.includes('sprout tower')) {
      return 'hgss-cap-02';
    }
    if (
      text.includes('bugsy') ||
      text.includes('hive') ||
      text.includes('slowpoke well') ||
      text.includes('azalea') ||
      text.includes('unown') ||
      text.includes('alph') ||
      text.includes('apricorn')
    ) {
      return 'hgss-cap-03';
    }
    if (
      text.includes('whitney') ||
      text.includes('plain') ||
      text.includes('goldenrod tunnel') ||
      text.includes('haircut') ||
      text.includes('ilex') ||
      text.includes('radio card') ||
      text.includes('scratch-off')
    ) {
      return 'hgss-cap-04';
    }
    if (
      text.includes('morty') ||
      text.includes('fog badge') ||
      text.includes('ecruteak') ||
      text.includes('burned tower') ||
      text.includes('sudowoodo') ||
      text.includes('bug catching') ||
      text.includes('bug-catching')
    ) {
      return 'hgss-cap-05';
    }
    if (
      text.includes('chuck') ||
      text.includes('storm badge') ||
      text.includes('cianwood') ||
      text.includes('miltank') ||
      text.includes('moomoo')
    ) {
      return 'hgss-cap-06';
    }
    if (
      text.includes('jasmine') ||
      text.includes('mineral') ||
      text.includes('olivine') ||
      text.includes('tentacool') ||
      text.includes('safari')
    ) {
      return 'hgss-cap-07';
    }
    if (
      text.includes('pryce') ||
      text.includes('glacier') ||
      text.includes('mahogany') ||
      text.includes('lake of rage') ||
      text.includes('gyarados') ||
      text.includes('magikarp')
    ) {
      return 'hgss-cap-08';
    }
    if (
      text.includes('bargain shop') ||
      text.includes('lottery corner') ||
      text.includes('radio tower') ||
      text.includes('archer') ||
      text.includes('petrel')
    ) {
      return 'hgss-cap-09';
    }
    if (
      text.includes('catch ho-oh') ||
      text.includes('catch lugia') ||
      text.includes('kimono') ||
      text.includes('bell tower') ||
      text.includes('whirl islands')
    ) {
      return 'hgss-cap-11';
    }
    if (
      text.includes('clair') ||
      text.includes('rising') ||
      text.includes('blackthorn') ||
      text.includes("dragon's den") ||
      text.includes('ice path')
    ) {
      return 'hgss-cap-10';
    }
    if (
      text.includes('round one') ||
      text.includes('elite four') ||
      text.includes('hall of fame') ||
      text.includes('victory road')
    ) {
      return 'hgss-cap-12';
    }
    if (
      text.includes('s.s. aqua') ||
      text.includes('surge') ||
      text.includes('sabrina') ||
      text.includes('misty') ||
      text.includes('erika') ||
      text.includes('gb sounds') ||
      text.includes('power plant')
    ) {
      return 'hgss-cap-13';
    }
    if (
      text.includes('janine') ||
      text.includes('brock') ||
      text.includes('blaine') ||
      text.includes('defeat blue') ||
      text.includes('earth badge') ||
      text.includes('snorlax') ||
      text.includes('clefairy') ||
      text.includes('daisy') ||
      text.includes('route 14')
    ) {
      return 'hgss-cap-14';
    }
    return 'hgss-cap-15';
  }

  if (isBlack2 || isWhite2) {
    if (text.includes('aspertia') && text.includes('rival') || text.includes('floccesy') || text.includes('herdier')) {
      return 'b2w2-cap-01';
    }
    if (text.includes('cheren') || text.includes('basic badge')) return 'b2w2-cap-02';
    if (text.includes('roxie') || text.includes('toxic badge') || text.includes('virbank') || text.includes('pokestar') || text.includes('pokéstar')) return 'b2w2-cap-03';
    if (text.includes('burgh') || text.includes('insect badge') || text.includes('castelia')) return 'b2w2-cap-04';
    if (text.includes('elesa') || text.includes('bolt badge') || text.includes('nimbasa') || text.includes('desert resort') || text.includes('anville')) return 'b2w2-cap-05';
    if (text.includes('clay') || text.includes('quake badge') || text.includes('rood') || text.includes('zorua')) return 'b2w2-cap-06';
    if (text.includes('world tournament') || text.includes('pwt') || text.includes('relic passage') || text.includes('volcarona')) return 'b2w2-cap-07';
    if (text.includes('skyla') || text.includes('jet badge') || text.includes('mistralton') || text.includes('chargestone') || text.includes('celestial')) return 'b2w2-cap-08';
    if (text.includes('lentimas') || text.includes('strange house') || text.includes('lunar wing') || text.includes('cobalion')) return 'b2w2-cap-09';
    if (text.includes('drayden') || text.includes('legend badge') || text.includes('opelucid') || text.includes('virizion') || text.includes('zinzolin')) return 'b2w2-cap-10';
    if (text.includes('marlon') || text.includes('wave badge') || text.includes('humilau') || text.includes('marine tube') || text.includes('terrakion')) return 'b2w2-cap-11';
    if (text.includes('seaside cave') || text.includes('plasma frigate') || text.includes('shadow triad')) return 'b2w2-cap-12';
    if (text.includes('ghetsis') || text.includes('black kyurem') || text.includes('white kyurem')) return 'b2w2-cap-13';
    if (text.includes('victory road') || text.includes('route 23')) return 'b2w2-cap-14';
    if (text.includes('shauntal') || text.includes('grimsley') || text.includes('caitlin') || text.includes('marshal') || text.includes('champion iris') || text.includes('hall of fame')) return 'b2w2-cap-15';
    if (text.includes('reshiram') || text.includes('zekrom') || text.includes('kyurem') || text.includes('latios') || text.includes('latias') || text.includes('cresselia') || text.includes('uxie') || text.includes('mesprit') || text.includes('azelf') || text.includes('dreamyard') || text.includes('dragonspiral')) return 'b2w2-cap-16';
    if (text.includes('regi') || text.includes('heatran') || text.includes('alder') || text.includes('p2 lab') || text.includes('colress')) return 'b2w2-cap-17';
    return 'b2w2-cap-18';
  }

  if (
    text.includes("oak's lab") ||
    text.includes('parcel') ||
    text.includes('starter') ||
    text.includes('obtain the pokédex') ||
    text.includes('obtain the pokedex') ||
    text.includes('pallet')
  ) {
    return 'cap-01';
  }
  if (
    text.includes('brock') ||
    text.includes('boulder') ||
    (text.includes('route 22') && text.includes('optional'))
  ) {
    return 'cap-02';
  }
  if (
    text.includes('misty') ||
    text.includes('cascade') ||
    text.includes('mt. moon') ||
    text.includes('magikarp') ||
    text.includes('helix') ||
    text.includes('dome') ||
    text.includes('nugget bridge') ||
    text.includes('rival in cerulean')
  ) {
    return 'cap-03';
  }
  if (
    text.includes('surge') ||
    text.includes('thunder badge') ||
    text.includes('s.s. anne') ||
    text.includes('hm01') ||
    text.includes("farfetch'd") ||
    text.includes('route 5') ||
    text.includes('route 11')
  ) {
    return 'cap-04';
  }
  if (
    text.includes('erika') ||
    text.includes('rainbow badge') ||
    text.includes('eevee') ||
    text.includes('mr. mime')
  ) {
    return 'cap-05';
  }
  if (
    text.includes('silph scope') ||
    text.includes('hideout') ||
    text.includes('pokémon tower') ||
    text.includes('pokemon tower') ||
    text.includes('poké flute') ||
    text.includes('poke flute') ||
    text.includes('snorlax')
  ) {
    return 'cap-06';
  }
  if (
    text.includes('koga') ||
    text.includes('soul badge') ||
    text.includes('safari') ||
    text.includes('jynx') ||
    text.includes('lickitung')
  ) {
    return 'cap-07';
  }
  if (
    text.includes('sabrina') ||
    text.includes('marsh badge') ||
    text.includes('silph co') ||
    text.includes('rival in saffron') ||
    text.includes('dojo') ||
    text.includes('lapras') ||
    text.includes('master ball')
  ) {
    return 'cap-08';
  }
  if (
    text.includes('blaine') ||
    text.includes('volcano badge') ||
    text.includes('articuno') ||
    text.includes('seafoam') ||
    text.includes('cinnabar') ||
    text.includes('old amber') ||
    text.includes('tangela') ||
    text.includes('electrode') ||
    text.includes('seel') ||
    text.includes('aerodactyl')
  ) {
    return 'cap-09';
  }
  if (
    text.includes('giovanni') ||
    text.includes('earth badge') ||
    text.includes('moltres') ||
    text.includes('lostelle') ||
    text.includes('three island') ||
    text.includes('meteorite')
  ) {
    return 'cap-10';
  }
  if (
    text.includes('zapdos') ||
    text.includes('power plant') ||
    text.includes('way to the pokémon league') ||
    text.includes('way to the pokemon league') ||
    text.includes('first round') ||
    text.includes('round 1') ||
    text.includes('champ i') ||
    (text.includes('become the league champion') && !text.includes('again'))
  ) {
    return 'cap-11';
  }
  if (
    text.includes('mewtwo') ||
    text.includes('cerulean cave') ||
    text.includes('raikou') ||
    text.includes('entei') ||
    text.includes('suicune') ||
    text.includes('second round') ||
    text.includes('round 2') ||
    text.includes('again') ||
    text.includes('champ ii') ||
    text.includes('trainer tower') ||
    text.includes('lorelei') ||
    text.includes('selphy') ||
    text.includes('warehouse') ||
    text.includes('island 4') ||
    text.includes('island 5') ||
    text.includes('ruby') ||
    text.includes('sapphire') ||
    text.includes('national') ||
    text.includes('170') ||
    text.includes('150') ||
    text.includes('sevii')
  ) {
    return 'cap-12';
  }

  return 'cap-12';
}

export function isChallengeAchievement(title: string, description: string): boolean {
  const builtin = BUILTIN_BY_EN_TITLE.get(normalizeKey(title));
  if (builtin?.isChallenge) return true;
  const text = `${title} ${description}`.toLowerCase();
  return (
    text.includes('set mode') ||
    text.includes('or fewer') ||
    text.includes('at level') ||
    text.includes('only 1') ||
    text.includes('only one') ||
    text.includes('single pok') ||
    text.includes('without')
  );
}
