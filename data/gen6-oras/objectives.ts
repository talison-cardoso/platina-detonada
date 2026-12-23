import { GameObjective, GameObjectiveCategory } from '@/lib/types';

export const ORAS_OBJECTIVE_CATEGORIES: GameObjectiveCategory[] = [
  'História',
  'Pokédex',
  'Lendários',
  'Batalha',
  'Coleção e extras',
];

export function getOrasObjectives(gameId: string): GameObjective[] {
  const isAs = gameId === 'alphasapphire';
  const team = isAs ? 'Team Aqua' : 'Team Magma';
  const mascot = isAs ? 'Primal Kyogre' : 'Primal Groudon';
  const orb = isAs ? 'Blue Orb' : 'Red Orb';
  const storyLati = isAs ? 'Latias' : 'Latios';
  const ticketLati = isAs ? 'Latios' : 'Latias';
  const versionMirage = isAs
    ? 'Lugia, Dialga, Thundurus e Zekrom'
    : 'Ho-Oh, Palkia, Tornadus e Reshiram';

  return [
    // História (4)
    {
      id: 'oras-obj-hist-gyms',
      title: 'Conquistar os 8 Ginásios de Hoenn',
      description:
        'Derrote Roxanne, Brawly, Wattson, Flannery, Norman, Winona, Tate & Liza e Wallace para reunir todas as insígnias.',
      category: 'História',
      version: 'ambas',
      chapterId: 'oras-cap-09',
      tip: 'A ordem dos ginásios é Rustboro → Dewford → Mauville → Lavaridge → Petalburg → Fortree → Mossdeep → Sootopolis.',
    },
    {
      id: 'oras-obj-hist-primal',
      title: isAs
        ? 'Derrotar a Team Aqua e enfrentar Primal Kyogre'
        : 'Derrotar a Team Magma e enfrentar Primal Groudon',
      description: `Impeça o plano da ${team} na Cave of Origin em Sootopolis City, testemunhe a Primal Reversion e capture ${mascot} (Nv. 45).`,
      category: 'História',
      version: isAs ? 'AS' : 'OR',
      chapterId: 'oras-cap-08',
      tip: `Salve antes de descer à Cave of Origin. Se derrotar ${mascot} por engano, ele retorna após vencer a Liga Pokémon! O item ${orb} libera a forma Primal.`,
    },
    {
      id: 'oras-obj-hist-league',
      title: 'Vencer a Elite Four e o Campeão Steven',
      description:
        'Supere Sidney (Noturno), Phoebe (Fantasma), Glacia (Gelo), Drake (Dragão) e o Campeão Steven (Mega Metagross) em Ever Grande City.',
      category: 'História',
      version: 'ambas',
      chapterId: 'oras-cap-10',
      tip: 'Fogo, Terra e Lutador são ótimos contra a maioria do time de Steven (Metagross, Skarmory, Aggron e Cradily).',
    },
    {
      id: 'oras-obj-hist-delta',
      title: 'Concluir o Delta Episode (Rayquaza e Deoxys)',
      description:
        'Acompanhe Zinnia pelos eventos pós-game, desperte e capture Rayquaza (Nv. 70) no Sky Pillar, use sua Mega Evolução e capture Deoxys (Nv. 80) no espaço.',
      category: 'História',
      version: 'ambas',
      chapterId: 'oras-cap-11',
      tip: 'Se você derrotar Deoxys na batalha espacial, ele reaparece no topo do Sky Pillar após vencer a Elite Four novamente.',
    },

    // Pokédex (3)
    {
      id: 'oras-obj-dex-hoenn',
      title: 'Completar a Pokédex de Hoenn (211)',
      description:
        'Registre todas as 211 espécies da Hoenn Pokédex atualizada (incluindo pré-evoluções e evoluções introduzidas em Sinnoh) para ganhar o Oval Charm.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'oras-cap-12',
      tip: 'Troque os exclusivos de versão (Seedot/Mawile/Zangoose/Solrock no OR; Lotad/Sableye/Seviper/Lunatone no AS) e use o DexNav para evoluções e Egg Moves.',
    },
    {
      id: 'oras-obj-dex-national',
      title: 'Completar a Pokédex Nacional e obter o Shiny Charm',
      description:
        'Complete os registros não-míticos da Pokédex Nacional (incluindo espécies dos Mirage Spots) e fale com o Prof. Birch em Littleroot Town para receber o Shiny Charm.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'oras-cap-12',
      tip: 'Pokémon míticos de evento (como Mew, Celebi, Jirachi, Deoxys, Diancie, Hoopa e Volcanion) não são obrigatórios para o Shiny Charm.',
    },
    {
      id: 'oras-obj-dex-megas',
      title: 'Registrar todas as Mega Evoluções na Pokédex',
      description:
        'Mega Evolua em batalha todas as Mega Evoluções disponíveis em Hoenn (incluindo Mega Rayquaza, Mega Latios/Latias, Mega Metagross e os 3 iniciais).',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'oras-cap-12',
      tip: 'O registro da Mega Evolução (e das formas Primal Groudon/Kyogre) fica gravado na Pokédex ao ativar em batalha.',
    },

    // Lendários (4)
    {
      id: 'oras-obj-leg-regis',
      title: 'Capturar os Regis e Regigigas',
      description:
        'Resolva o enigma em Braille na Sealed Chamber (com Relicanth e Wailord), capture Regirock, Regice e Registeel e depois acorde Regigigas na Island Cave.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'oras-cap-13',
      tip: 'Para Regigigas, vá durante o dia à Island Cave com os 3 Regis na equipe e Regice apelidado segurando um item gelado (Never-Melt Ice, Casteliacone, Icy Rock ou Snowball).',
    },
    {
      id: 'oras-obj-leg-eons',
      title: isAs
        ? 'Capturar Latias (história) e Latios (Eon Ticket)'
        : 'Capturar Latios (história) e Latias (Eon Ticket)',
      description: `Receba ${storyLati} gratuitamente na Southern Island durante a história e capture ${ticketLati} retornando à ilha com o Eon Ticket.`,
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'oras-cap-06',
      tip: 'O Eon Ticket é obtido via StreetPass (ou evento) e permite capturar o segundo membro da dupla Eon holding Soul Dew.',
    },
    {
      id: 'oras-obj-leg-mirage',
      title: 'Capturar os lendários dos portais Mirage',
      description: `Use Soaring para encontrar os Mirage Spots lendários (trios de Johto, Sinnoh e Unova, além dos exclusivos da versão: ${versionMirage}).`,
      category: 'Lendários',
      version: isAs ? 'AS' : 'OR',
      chapterId: 'oras-cap-13',
      tip: 'Muitos portais exigem requisitos na equipe (ex.: dois Pokémon em amizade máxima, Nv. 100, Castform ou trio do mesmo jogo).',
    },
    {
      id: 'oras-obj-leg-cresselia',
      title: 'Capturar Cresselia na Crescent Isle',
      description:
        'Quando a Crescent Isle surgir como Mirage Spot ao sul de Ever Grande City enquanto você usa Soaring, pouse e capture Cresselia (Nv. 50).',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'oras-cap-13',
      tip: 'A Crescent Isle tem aparição aleatória diária; conectar à internet (PSS) aumenta o número de Mirage Spots disponíveis por dia.',
    },

    // Batalha (2)
    {
      id: 'oras-obj-bat-maison',
      title: 'Derrotar as Chatelaines do Battle Maison (5 modos)',
      description:
        'Vença Nita, Evelyn, Dana e Morgan no Battle Resort nos modos Single, Double, Triple, Rotation e Multi (Normal e/ou Super).',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'oras-cap-14',
      tip: 'No modo Normal as Chatelaines aparecem na 20ª vitória consecutiva; nos modos Super, na 50ª vitória seguida.',
    },
    {
      id: 'oras-obj-bat-contests',
      title: 'Atingir rank máximo nos Contest Spectacular (5 categorias)',
      description:
        'Conquiste o Master Rank em Coolness, Beauty, Cuteness, Cleverness e Toughness em Slateport/Lilycove para derrotar Lisia e liberar a Lucarionite.',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'oras-cap-14',
      tip: 'Alimente seu Pokémon com Pokéblocks + (Rainbow Pokéblocks) sem limite de sheen em ORAS — basta maximizar o stat da categoria antes de competir!',
    },

    // Coleção e extras (5)
    {
      id: 'oras-obj-col-megastones',
      title: isAs
        ? 'Coletar todas as Mega Stones de Alpha Sapphire'
        : 'Coletar todas as Mega Stones de Omega Ruby',
      description:
        'Reúna todas as Mega Stones espalhadas por Hoenn durante a campanha e pós-game (incluindo Garchompite, Lucarionite, Beedrillite e pedras exclusivas de iniciais).',
      category: 'Coleção e extras',
      version: isAs ? 'AS' : 'OR',
      chapterId: 'oras-cap-14',
      tip: 'A Garchompite exige Platinum Rank nas Secret Bases (1.000 bandeiras) e a Lucarionite vem após vencer todos os Master Rank Contests!',
    },
    {
      id: 'oras-obj-col-dexnav',
      title: 'Maximizar o DexNav (Research Level)',
      description:
        'Eleve o nível de pesquisa do DexNav ao máximo (ou complete coroas de platina em rotas favoritas) para achar Hidden Abilities, Egg Moves e Shiny Chains.',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'oras-cap-14',
      tip: 'Use Repel e foque em uma rota por vez; ao registrar todas as espécies da rota no DexNav você ganha a coroa de platina dela.',
    },
    {
      id: 'oras-obj-col-secretbase',
      title: 'Alcançar a bandeira platina na Super-Secret Base',
      description:
        'Colete 1.000 bandeiras visitando Secret Bases de outros jogadores (QR Code / StreetPass / PSS) para conquistar a Platinum Flag e a Garchompite.',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'oras-cap-14',
      tip: 'Recrute jogadores para sua própria Secret Base como Secret Pals — ao conversar com eles você recebe todas as bandeiras coletadas naquele dia.',
    },
    {
      id: 'oras-obj-col-berries',
      title: 'Cultivar todas as berries e mutações em Hoenn',
      description:
        'Utilize os campos de solo fértil de Hoenn (especialmente na Rota 123 / Berry Master) para coletar e cultivar todas as berries disponíveis e raras.',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'oras-cap-14',
      tip: 'Visite diariamente a casa do Berry Master na Rota 123 e a loja de flores Pretty Petal na Rota 104 para receber berries raras.',
    },
    {
      id: 'oras-obj-col-miragespots',
      title: 'Capturar ao menos um Pokémon em cada Mirage Spot',
      description:
        'Explore Mirage Islands, Caves, Forests e Mountains usando Soaring para capturar os Pokémon exclusivos que só aparecem nesses locais.',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'oras-cap-14',
      tip: 'Leve um Pokémon com Sweet Scent ou use o DexNav em cada Mirage Spot para conferir rapidamente todas as espécies disponíveis antes de sair.',
    },
  ];
}
