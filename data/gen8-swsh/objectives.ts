import { GameObjective, GameObjectiveCategory } from '@/lib/types';

export const SWSH_OBJECTIVE_CATEGORIES: GameObjectiveCategory[] = [
  'História',
  'Pokédex',
  'Lendários',
  'Batalha',
  'Conteúdo extra',
];

export function getSwshObjectives(gameId: string): GameObjective[] {
  const isShield = gameId === 'shield';
  const coverName = isShield ? 'Zamazenta' : 'Zacian';
  const horseName = isShield ? 'Spectrier' : 'Glastrier';
  const horseBiome = isShield ? 'Old Cemetery' : 'Snowslide Slope';
  const gymDiff = isShield
    ? 'Allister (Fantasma em Stow-on-Side) e Melony (Gelo em Circhester)'
    : 'Bea (Lutador em Stow-on-Side) e Gordie (Pedra em Circhester)';
  const regisDiff = isShield ? 'Regieleki' : 'Regidrago';
  const exclList = isShield
    ? 'Ponyta de Galar, Appletun, Eiscue, Corsola de Galar, Larvitar e Goomy'
    : 'Sirfetch’d, Flapple, Stonjourner, Darumaka de Galar, Deino e Jangmo-o';

  return [
    // História (4)
    {
      id: 'swsh-obj-hist-gyms',
      title: 'Conquistar os 8 Ginásios de Galar',
      description: `Vença Milo, Nessa, Kabu, ${gymDiff}, Piers e Raihan para reunir todas as 8 insígnias e entrar na Copa dos Campeões.`,
      category: 'História',
      version: isShield ? 'Shield' : 'Sword',
      chapterId: 'swsh-cap-07',
      tip: 'Stow-on-Side (4º) e Circhester (6º) mudam conforme a versão! Piers (Spikemuth) não utiliza Dynamax.',
    },
    {
      id: 'swsh-obj-hist-rose',
      title: 'Impedir o Chairman Rose e derrotar Eternatus',
      description:
        'Suba a Rose Tower, enfrente Chairman Rose no Energy Plant em Hammerlocke e derrote Eternamax Eternatus ao lado de Hop, Zacian e Zamazenta.',
      category: 'História',
      version: 'ambas',
      chapterId: 'swsh-cap-08',
      tip: 'Eternatus (Nv. 60) tem captura 100% garantida na segunda fase da batalha — use qualquer Pokébola que combinar!',
    },
    {
      id: 'swsh-obj-hist-champion',
      title: 'Vencer a Copa dos Campeões e o Campeão Leon',
      description:
        'Derrote Marnie, Bede, os Líderes das semifinais e supere o invicto Campeão Leon (Gigantamax Charizard) em Wyndon Stadium.',
      category: 'História',
      version: 'ambas',
      chapterId: 'swsh-cap-09',
      tip: 'O time de Leon inclui Aegislash, Dragapult, Haxorus, o inicial com vantagem sobre o seu e Gigantamax Charizard Nv. 65.',
    },
    {
      id: 'swsh-obj-hist-postgame',
      title: 'Completar o pós-jogo com Sordward e Shielbert',
      description:
        'Enfrente Sordward e Shielbert pelos estádios de Galar após os créditos, derrote os Pokémon Dynamax enlouquecidos e capture o lendário da capa no Tower Summit.',
      category: 'História',
      version: 'ambas',
      chapterId: 'swsh-cap-10',
      tip: 'Ao terminar esta história em Slumbering Weald e no Energy Plant, Hop recebe o outro lobo e você ganha a Master Ball + acesso à captura de Zacian/Zamazenta.',
    },

    // Pokédex (4)
    {
      id: 'swsh-obj-dex-galar',
      title: 'Completar a Pokédex de Galar (400 registros)',
      description: `Registre todas as 400 espécies da Pokédex principal de Galar (#001 Grookey a #400 Eternatus). Exclusivos principais: ${exclList}.`,
      category: 'Pokédex',
      version: isShield ? 'Shield' : 'Sword',
      chapterId: 'swsh-cap-10',
      tip: 'Use Max Raid Battles na Wild Area e trocas exclusivas para evoluções por troca segurando item (Slurpuff, Aromatisse, Rhyperior, Escavalier/Accelgor).',
    },
    {
      id: 'swsh-obj-dex-shiny',
      title: 'Obter o Shiny Charm no Hotel Ionia (Circhester)',
      description:
        'Com os 400 registros da Galar Dex concluídos, fale com o diretor da Game Freak no 2º andar à esquerda do Hotel Ionia em Circhester.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'swsh-cap-10',
      tip: 'Na sala anterior, o mesmo hotel também entrega o Catching Charm logo após a Liga — ótimo antes de começar a caçar os restantes.',
    },
    {
      id: 'swsh-obj-dex-armor',
      title: 'Completar a Pokédex da Isle of Armor (211 registros)',
      description:
        'Registre todas as 211 espécies nativas de Isle of Armor (#001 Slowpoke de Galar a #211 Zarude/Kubfu — 210 sem míticos) para ganhar o Mark Charm.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'swsh-cap-11',
      tip: 'Fale com a pesquisadora na estação de trem da Isle of Armor ao atingir 210 registros (Zarude não é obrigatório para o diploma nem para o Mark Charm).',
    },
    {
      id: 'swsh-obj-dex-tundra',
      title: 'Completar a Pokédex da Crown Tundra (210 registros)',
      description:
        'Registre todas as 210 espécies catalogadas em Crown Tundra (incluindo Calyrex, o cavalo escolhido e os novos Regis).',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'swsh-cap-12',
      tip: 'Você recebe a recompensa de conclusão falando com a pesquisadora em Freezington ao completar os 210 registros.',
    },

    // Lendários (7)
    {
      id: 'swsh-obj-leg-cover',
      title: `Capturar ${coverName} no Tower Summit`,
      description: `Complete o pós-jogo de Sordward e Shielbert para enfrentar e capturar ${coverName} (com a Rusted ${isShield ? 'Shield' : 'Sword'} em seguida).`,
      category: 'Lendários',
      version: isShield ? 'Shield' : 'Sword',
      chapterId: 'swsh-cap-10',
      tip: `${coverName} fica no Nv. 70 no topo da Tower Summit em Hammerlocke. Equipe a Rusted ${isShield ? 'Shield' : 'Sword'} após a captura para ativar a forma Crowned!`,
    },
    {
      id: 'swsh-obj-leg-eternatus',
      title: 'Capturar Eternatus no Energy Plant',
      description:
        'Derrote Eternamax Eternatus durante o clímax da Liga Pokémon e realize a captura garantida para integrá-lo à equipe.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'swsh-cap-08',
      tip: 'O golpe exclusivo Dynamax Cannon causa o dobro de dano em Pokémon Dynamax — excelente para Max Raids!',
    },
    {
      id: 'swsh-obj-leg-urshifu',
      title: 'Treinar Kubfu e evoluí-lo para Urshifu',
      description:
        'Conclua os 3 desafios do Master Dojo na Isle of Armor, crie amizade com Kubfu visitando mirantes e vença a Tower of Darkness (Single Strike) ou Tower of Waters (Rapid Strike).',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'swsh-cap-11',
      tip: 'A escolha da torre é permanente por save: Dark = Sombrio/Lutador (Wicked Blow), Waters = Água/Lutador (Surging Strikes).',
    },
    {
      id: 'swsh-obj-leg-calyrex',
      title: `Unir e capturar Calyrex + ${horseName}`,
      description: `Siga a lenda do Rei das Colheitas em Freezington, plante cenouras no ${horseBiome} e capture Calyrex montado em ${horseName} no Crown Shrine.`,
      category: 'Lendários',
      version: isShield ? 'Shield' : 'Sword',
      chapterId: 'swsh-cap-12',
      tip: 'Iceberg/Snowslide Slope gera Iceroot Carrot (Glastrier); Old Cemetery gera Shaderoot Carrot (Spectrier). A captura captura ambos de uma só vez!',
    },
    {
      id: 'swsh-obj-leg-regis',
      title: `Capturar os 5 Regis (trio clássico, ${regisDiff} e Regigigas)`,
      description: `Resolva os enigmas dos templos da Crown Tundra para Regirock, Regice, Registeel e escolha no templo Split-Decision Ruins (${regisDiff} em destaque, podendo alternar), depois desperte Regigigas em uma Raid secreta.`,
      category: 'Lendários',
      version: isShield ? 'Shield' : 'Sword',
      chapterId: 'swsh-cap-12',
      tip: 'Regieleki e Regidrago não são travados por versão no código do jogo, mas cada save escolhe apenas um; com os 5 Regis na equipe, interaja com a Raid Den inativa de Giant’s Bed para enfrentar Regigigas Nv. 100!',
    },
    {
      id: 'swsh-obj-leg-birds',
      title: 'Capturar as 3 Aves Lendárias de Galar',
      description:
        'Encontre Dyna Tree Hill em Ballimere Lake e persiga Galarian Articuno (Crown Tundra), Galarian Zapdos (Wild Area) e Galarian Moltres (Isle of Armor).',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'swsh-cap-12',
      tip: 'Zapdos foge pela Wild Area de bicicleta (dá para interceptar por frente), Articuno cria ilusões em Snowslide Slope (salve antes!) e Moltres voa pela estação da Isle of Armor.',
    },
    {
      id: 'swsh-obj-leg-da',
      title: 'Capturar os lendários exclusivos nas Dynamax Adventures',
      description:
        'Participe de expedições no Max Lair (Crown Tundra) com Pokémon alugados para capturar lendários clássicos (chance Shiny de 1/300 ou 1/100 com Shiny Charm!).',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'swsh-cap-12',
      tip: 'Você só descobre se o lendário é Shiny na tela final de resumo — se não for, NÃO o escolha para poder tentar novamente a rota!',
    },

    // Batalha (2)
    {
      id: 'swsh-obj-bat-single',
      title: 'Vencer Leon na Battle Tower em formato Single',
      description:
        'Suba os ranks da Battle Tower (Wyndon) no modo Single Battle até alcançar o Master Ball Tier derrotando o Boss Leon.',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'swsh-cap-10',
      tip: 'Zacian, Eternatus e Dracovish/Urshifu liberam vitórias rápidas mesmo sem breeding competitivo; o Judge Function é liberado ao chegar no Rank 4 (Poké Ball Tier)!',
    },
    {
      id: 'swsh-obj-bat-double',
      title: 'Vencer Leon na Battle Tower em formato Double',
      description:
        'Alcance o Master Ball Tier no modo Double Battle na Battle Tower de Wyndon derrotando Leon em dupla.',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'swsh-cap-10',
      tip: 'Você pode pegar um Time Alugado gratuito com os NPCs ao lado da recepção caso queira vencer rápido no modo Double.',
    },

    // Conteúdo extra (3)
    {
      id: 'swsh-obj-ext-armor',
      title: 'Concluir a campanha The Isle of Armor (Master Mustard)',
      description:
        'Chegue à estação de Armor, derrote Klara (Sword) ou Avery (Shield), complete os 3 testes do dojo, evolua Kubfu e vença a batalha final contra Mustard com Urshifu Gigantamax.',
      category: 'Conteúdo extra',
      version: 'ambas',
      chapterId: 'swsh-cap-11',
      tip: 'Você ganha também um Bulbasaur ou Squirtle com fator Gigantamax grátis no dojo e libera a Max Soup após vencer a torre!',
    },
    {
      id: 'swsh-obj-ext-tundra',
      title: 'Concluir as 4 expedições de Peony na Crown Tundra',
      description:
        'Complete as 4 pistas lendárias do diário de Peony (Calyrex e o cavalo, os Gigantes Regis, as Aves de Galar e o segredo Ultra Beast das Dynamax Adventures) até o desfecho do Galarian Star Tournament.',
      category: 'Conteúdo extra',
      version: 'ambas',
      chapterId: 'swsh-cap-12',
      tip: 'Ao concluir os 3 capítulos principais da Crown Tundra e o caso da Ultra Beast (Necrozma + Ultra Beasts), você desbloqueia o Galarian Star Tournament em Wyndon!',
    },
    {
      id: 'swsh-obj-ext-collection',
      title: 'Desbloquear todas as formas Gigantamax (Max Soup) & Galarian Star Tournament',
      description:
        'Use a Max Soup no Master Dojo para dar fator Gigantamax ao seu inicial e time principal, vença o Galarian Star Tournament em Wyndon e colete Digletts perdidos / Curry Dex.',
      category: 'Conteúdo extra',
      version: 'ambas',
      chapterId: 'swsh-cap-11',
      tip: 'Encontrar todos os 150 Alolan Digletts na Isle of Armor recompensa com um Alolan Starter perfeito/Shiny-locked em cada marca e formas de Alola raras.',
    },
  ];
}
