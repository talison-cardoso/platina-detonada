import { GameObjective, GameObjectiveCategory } from '@/lib/types';

export const XY_OBJECTIVE_CATEGORIES: GameObjectiveCategory[] = [
  'História',
  'Pokédex',
  'Lendários',
  'Batalha',
  'Coleção e extras',
];

export function getXyObjectives(gameId: string): GameObjective[] {
  const isY = gameId === 'y';
  const mascot = isY ? 'Yveltal' : 'Xerneas';
  const exclusiveStones = isY
    ? 'Charizardite Y, Mewtwonite Y, Heracronite, Houndoominite e Aggronite'
    : 'Charizardite X, Mewtwonite X, Pinsirite, Manectite e Tyranitarite';

  return [
    // História (5)
    {
      id: 'xy-obj-hist-gyms',
      title: 'Conquistar os 8 Ginásios de Kalos',
      description:
        'Derrote Viola, Grant, Korrina, Ramos, Clemont, Valerie, Olympia e Wulfric para reunir todas as insígnias.',
      category: 'História',
      version: 'ambas',
      chapterId: 'xy-cap-10',
      tip: 'A ordem dos ginásios é Santalune → Cyllage → Shalour → Coumarine → Lumiose → Laverre → Anistar → Snowbelle.',
    },
    {
      id: 'xy-obj-hist-flare',
      title: isY
        ? 'Derrotar a Team Flare e capturar Yveltal'
        : 'Derrotar a Team Flare e capturar Xerneas',
      description: `Infiltre-se no QG secreto em Geosenge Town, impeça o disparo da arma suprema de Lysandre e capture ${mascot} (Nv. 50).`,
      category: 'História',
      version: isY ? 'Y' : 'X',
      chapterId: 'xy-cap-08',
      tip: `Salve antes de enfrentar ${mascot} se quiser resetar Nature ou IVs. Use Dusk Ball ou Ultra Ball após enfraquecê-lo.`,
    },
    {
      id: 'xy-obj-hist-league',
      title: 'Vencer a Elite Four e a Campeã Diantha',
      description:
        'Supere Malva (Fogo), Siebold (Água), Wikstrom (Aço), Drasna (Dragão) e Diantha (Mega Gardevoir) na Liga Pokémon.',
      category: 'História',
      version: 'ambas',
      chapterId: 'xy-cap-11',
      tip: 'A ordem de desafio da Elite Four é livre. Leve golpes de Aço/Venenoso ou Fantasma para Mega Gardevoir.',
    },
    {
      id: 'xy-obj-hist-looker',
      title: 'Concluir os episódios do Looker Bureau',
      description:
        'Complete todos os casos de investigação com Looker, Emma e Mimi (Espurr) em Lumiose City após atualizar o Mega Ring.',
      category: 'História',
      version: 'ambas',
      chapterId: 'xy-cap-13',
      tip: 'Os episódios desbloqueiam após vencer o rival em Kiloude City e atualizar o Mega Ring no relógio solar de Anistar entre 20h e 21h.',
    },
    {
      id: 'xy-obj-hist-rival',
      title: 'Vencer a revanche do rival em Kiloude City',
      description:
        'Após uma vitória no Battle Maison, enfrente Calem/Serena ao norte de Kiloude City para ganhar a Absolite e liberar o upgrade do Mega Ring.',
      category: 'História',
      version: 'ambas',
      chapterId: 'xy-cap-12',
      tip: 'Vença ao menos 1 batalha no Battle Maison para fazer o rival aparecer perto do lago em Kiloude City.',
    },

    // Pokédex (5)
    {
      id: 'xy-obj-dex-central',
      title: 'Completar a Pokédex Central de Kalos (153)',
      description:
        'Registre todas as 153 espécies da seção Central Kalos (coroa de prata ao ver todos / coroa de ouro ao capturar todos).',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'xy-cap-12',
      tip: 'Use o Friend Safari em Kiloude City e a GTS para obter exclusivos da versão oposta e evoluções por troca.',
    },
    {
      id: 'xy-obj-dex-coastal',
      title: 'Completar a Pokédex Costeira de Kalos (153)',
      description:
        'Registre todas as 153 espécies da seção Coastal Kalos, incluindo fósseis e pescarias de Cyllage a Ambrette.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'xy-cap-12',
      tip: 'Clauncher/Clawitzer é exclusivo de X e Skrelp/Dragalge é exclusivo de Y — use trocas para concluir.',
    },
    {
      id: 'xy-obj-dex-mountain',
      title: 'Completar a Pokédex Montanha de Kalos (151)',
      description:
        'Registre todas as 151 espécies da seção Mountain Kalos, fechando os 457 registros regionais de Kalos.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'xy-cap-12',
      tip: 'A conclusão das 3 seções de Kalos rende o Oval Charm (aumenta a chance de ovos no Day Care).',
    },
    {
      id: 'xy-obj-dex-national',
      title: 'Completar a Pokédex Nacional e obter o Shiny Charm',
      description:
        'Complete os registros não-míticos da Pokédex Nacional e fale com o Prof. Sycamore em Lumiose para receber o Shiny Charm.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'xy-cap-12',
      tip: 'Pokémon míticos de evento (como Mew, Celebi, Jirachi, Diancie, Hoopa e Volcanion) não são obrigatórios para o Shiny Charm.',
    },
    {
      id: 'xy-obj-dex-megas',
      title: 'Registrar todas as Mega Evoluções na Pokédex',
      description:
        'Ative em batalha todas as Mega Evoluções disponíveis em X e Y (incluindo as formas X e Y de Charizard e Mewtwo via troca se desejar completar ambos os ícones).',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'xy-cap-12',
      tip: 'A Pokédex registra a forma Mega assim que você Mega Evolui o Pokémon durante uma batalha.',
    },

    // Lendários (3)
    {
      id: 'xy-obj-leg-zygarde',
      title: 'Capturar Zygarde na Terminus Cave',
      description:
        'Explore o nível mais profundo da Terminus Cave (acesso pela Rota 18) após entrar no Hall of Fame e capture Zygarde (Nv. 70).',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'xy-cap-14',
      tip: 'Zygarde (Dragão/Terra) é resistente a vários golpes — leve um falso-golpe (False Swipe) e Dusk Balls.',
    },
    {
      id: 'xy-obj-leg-mewtwo',
      title: 'Capturar Mewtwo na Unknown Dungeon',
      description:
        'Visite a caverna da Pokémon Village no pós-game para enfrentar e capturar Mewtwo (Nv. 70) e coletar sua Mega Stone.',
      category: 'Lendários',
      version: isY ? 'Y' : 'X',
      chapterId: 'xy-cap-14',
      tip: isY
        ? 'Em Pokémon Y, Mewtwo carrega a Mewtwonite Y (Mega Mewtwo Y: Psíquico puro).'
        : 'Em Pokémon X, Mewtwo carrega a Mewtwonite X (Mega Mewtwo X: Psíquico/Lutador).',
    },
    {
      id: 'xy-obj-leg-bird',
      title: 'Capturar o pássaro lendário errante',
      description:
        'Encontre a ave lendária errante de Kanto nos gramados de Kalos 10 a 11 vezes e depois capture-a no Sea Spirit’s Den (Baía de Azure).',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'xy-cap-14',
      tip: 'A espécie depende do inicial escolhido: Chespin → Articuno, Fennekin → Zapdos, Froakie → Moltres.',
    },

    // Batalha (3)
    {
      id: 'xy-obj-bat-maison',
      title: 'Derrotar as Chatelaines do Battle Maison (5 modos)',
      description:
        'Vença as 4 Battle Chatelaines — Nita, Evelyn, Dana e Morgan — nos modos Single, Double, Triple, Rotation e Multi (Normal e/ou Super).',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'xy-cap-15',
      tip: 'No modo Normal a Chatelaine aparece na 20ª vitória; nos modos Super, na 50ª vitória seguida (com trio de lendários!).',
    },
    {
      id: 'xy-obj-bat-chateau',
      title: 'Atingir o rank máximo no Battle Chateau',
      description:
        'Acumule vitórias na Rota 7 até subir de Baron/Baroness a Grand Duke (ou Grand Duchess), liberando Writs e revanches contra Líderes, Elite Four e Diantha.',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'xy-cap-15',
      tip: 'O Battle Chateau também é um dos melhores lugares de Kalos para farmar dinheiro (com Amulet Coin + Prize Money O-Power).',
    },
    {
      id: 'xy-obj-bat-special',
      title: 'Vencer Sky Trainers e Inverse Battles',
      description:
        'Derrote os Sky Trainers espalhados por Kalos (usando Pokémon Voadores ou com Levitate) e complete o desafio diário da Inverse Battle House na Rota 18.',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'xy-cap-15',
      tip: 'Em Inverse Battles todas as fraquezas e resistências são invertidas (e imunidades viram super efetivas!).',
    },

    // Coleção e extras (6)
    {
      id: 'xy-obj-col-megastones',
      title: isY
        ? 'Coletar todas as Mega Stones de Pokémon Y'
        : 'Coletar todas as Mega Stones de Pokémon X',
      description: `Reúna todas as Mega Stones da campanha e do pós-game (20h–21h após o upgrade do Mega Ring), incluindo as exclusivas: ${exclusiveStones}.`,
      category: 'Coleção e extras',
      version: isY ? 'Y' : 'X',
      chapterId: 'xy-cap-15',
      tip: 'Ajuste ou aguarde o horário entre 20:00 e 20:59 no relógio do 3DS para ver os pontos brilhantes de cada Mega Stone no mapa.',
    },
    {
      id: 'xy-obj-col-opowers',
      title: 'Desbloquear e maximizar todos os O-Powers',
      description:
        'Encontre Mr. Bonding pelos Pokémon Centers/Hotéis de Kalos para obter todos os 17 O-Powers (incluindo Hatching Power) e evolua-os até o Nível 3.',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'xy-cap-15',
      tip: 'O Hatching Power só é liberado no Café Introversion em Lumiose City após obter todos os outros 16 O-Powers e alcançar estilo máximo.',
    },
    {
      id: 'xy-obj-col-supertraining',
      title: 'Completar todo o Super Training',
      description:
        'Conclua todos os regimes de nível 1, 2 e 3 e também os Secret Super Training Regimes com um Pokémon totalmente treinado (EVs cheios).',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'xy-cap-15',
      tip: 'Os Secret Regimes também premiam com itens raros como Fire/Water/Leaf/Dawn/Dusk/Shiny Stones e Reset Bags.',
    },
    {
      id: 'xy-obj-col-style',
      title: 'Atingir o estilo máximo em Lumiose City',
      description:
        'Interaja com lojas, cafés, restaurantes, museus e táxis em Lumiose para maximizar sua reputação e liberar todos os descontos e exclusividades.',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'xy-cap-15',
      tip: 'O método mais rápido é comprar Premier Balls uma a uma (cerca de 100 compras separadas) na Poké Ball Boutique na Vernal Avenue.',
    },
    {
      id: 'xy-obj-col-berries',
      title: 'Cultivar todas as berries e mutações (Rota 7)',
      description:
        'Use a Berry Fields da Rota 7 para plantar, regar, fertilizar com Mulch e obter todas as mutações raras (incluindo Kee Berry e Maranga Berry).',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'xy-cap-15',
      tip: 'Plante espécies compatíveis lado a lado e use Surprise Mulch ou Boost Mulch para acelerar a chance de mutação.',
    },
    {
      id: 'xy-obj-col-restaurants',
      title: 'Dominar todos os restaurantes de Lumiose City',
      description:
        'Complete batalhas com perfeição (no número exato de turnos) em Restaurant Le Nah, Le Yeah, Le Wow e Sushi High Roller.',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'xy-cap-15',
      tip: 'O Restaurant Le Wow (3 estrelas) paga mais do que custa em Balm Mushrooms quando combinado com Amulet Coin e Prize Money O-Power.',
    },
  ];
}
