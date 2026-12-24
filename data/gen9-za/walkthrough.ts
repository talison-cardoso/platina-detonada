import { WalkthroughChapter } from '@/lib/types';

export function getZaChapters(): WalkthroughChapter[] {
  return [
    {
      id: 'za-cap-01',
      number: '01',
      title: 'Chegada a Lumiose City, Hotel Z & Inicial da Team MZ',
      regionArea: 'Estação de Lumiose → Hotel Z → Setor Vert → Wild Zones 1–2',
      recommendedLevelRange: 'Nv. 5–14',
      summary:
        'Chegue a Lumiose durante o plano de redesenvolvimento urbano, escolha Chikorita, Tepig ou Totodile ao lado de Urbain/Taunie, junte-se à Team MZ no Hotel Z e dê seus primeiros passos no Z-A Royale (Rank Z).',
      beginnerNote:
        'Legends: Z-A não usa ginásios tradicionais: sua progressão combina subidas de Rank no Z-A Royale noturno com investigações das Wild Zones e lutas de ação contra Rogue Mega Pokémon.',
      missableAlerts: [],
      relatedAchievementIds: ['za-obj-hist-main', 'za-obj-bat-ranka'],
      steps: [
        {
          id: 'za-01-starter',
          title: 'Escolher Chikorita, Tepig ou Totodile e entrar na Team MZ',
          description: 'Conheça AZ, Lida e Urbain/Taunie no Hotel Z e registre suas primeiras espécies na Pokédex de Lumiose.',
        },
        {
          id: 'za-01-royale-z',
          title: 'Completar as primeiras capturas nas Wild Zones 1–2 e iniciar o Rank Z',
          description: 'Familiarize-se com o combate em tempo real nas zonas de batalha noturnas para avançar aos Ranks Y e X.',
        },
      ],
      keyEncounters: [
        { pokemonId: 661, name: 'Fletchling', types: ['Normal', 'Flying'], location: 'Wild Zone 1 / Setor Vert', method: 'Grama Alta', levelRange: 'Nv. 3–7', rate: 'Comum', beginnerTip: 'Fletchinder/Talonflame ajuda muito nas primeiras Rogue Megas de Inseto e Planta.', priority: 'essencial' },
        { pokemonId: 179, name: 'Mareep', types: ['Electric'], location: 'Wild Zone 1–2', method: 'Grama Alta', levelRange: 'Nv. 5–9', rate: 'Comum', beginnerTip: 'Ampharos ganha Mega Evolução Elétrico/Dragão para o meio do jogo!', priority: 'recomendado' },
      ],
    },
    {
      id: 'za-cap-02',
      number: '02',
      title: 'Z-A Royale (Ranks Y–V) & Primeiras Rogue Mega Evoluções',
      regionArea: 'Setor Vert → Setor Bleu → Wild Zones 3–5',
      recommendedLevelRange: 'Nv. 15–24',
      summary:
        'Desbloqueie sua Mega Ring, vença as primeiras partidas de promoção do Z-A Royale, visite a Racine Construction para trocar Colorful Screws por Canari Plushes e contenha as primeiras Rogue Megas (Slowbro, Camerupt e Victreebel).',
      beginnerNote:
        'Fique atento ao ritmo das Rogue Megas: esquive dos ataques carregados em área para abrir brechas e atacar com sua própria Mega Evolução ou golpes supereficazes.',
      missableAlerts: [],
      relatedAchievementIds: ['za-obj-hist-main', 'za-obj-ext-collectibles', 'za-obj-ext-megastones'],
      steps: [
        {
          id: 'za-02-plushes',
          title: 'Visitar a Racine Construction e trocar Colorful Screws',
          description: 'Pegue os primeiros Colorful Screws nos andaimes do Setor Vert e ative o Red Canari Plush (bônus de EXP).',
        },
        {
          id: 'za-02-rogue-early',
          title: 'Acalmar Slowbro, Victreebel e Camerupt Rogue Mega',
          description: 'Vença os primeiros surtos de Mega Energia usando cobertura de Planta/Elétrico e Água/Terra.',
        },
      ],
      keyEncounters: [
        { pokemonId: 92, name: 'Gastly', types: ['Ghost', 'Poison'], location: 'Wild Zone 4 (Noite)', method: 'Grama Alta', levelRange: 'Nv. 12–16', rate: 'Comum', beginnerTip: 'Mega Gengar tem Special Attack absurdo e cobre Slowbro e várias batalhas difíceis.', priority: 'essencial' },
        { pokemonId: 133, name: 'Eevee', types: ['Normal'], location: 'Setores Vert e Bleu (parques)', method: 'Grama Alta', levelRange: 'Nv. 12–18', rate: 'Incomum', beginnerTip: 'Sylveon ou Umbreon dão ótima sustentação contra Dragões e chefes de Rank.', priority: 'recomendado' },
      ],
    },
    {
      id: 'za-cap-03',
      number: '03',
      title: 'Setores Magenta & Rouge: Rogue Beedrill, Hawlucha & Banette',
      regionArea: 'Setor Magenta → Setor Rouge → Wild Zones 6–9',
      recommendedLevelRange: 'Nv. 25–34',
      summary:
        'Avance pelas Wild Zones centrais e periféricas, realize as Side Missions desbloqueadas na cidade, acumule Mega Shards quebrando cristais rosas e contenha Beedrill, Hawlucha e Banette Rogue Mega.',
      beginnerNote:
        'Quebre todos os cristais de Mega Shards que encontrar nas ruas e telhados para trocar por Mega Stones extras na Quasartico Inc.',
      missableAlerts: [],
      relatedAchievementIds: ['za-obj-hist-main', 'za-obj-ext-sidemissions', 'za-obj-ext-megastones'],
      steps: [
        {
          id: 'za-03-shards',
          title: 'Coletar Mega Shards e ampliar o repertório na Quasartico Inc.',
          description: 'Troque fragmentos por pedras de Mega Evolução para fortalecer seu time principal.',
        },
        {
          id: 'za-03-rogue-mid1',
          title: 'Derrotar Rogue Mega Beedrill, Hawlucha e Banette',
          description: 'Use golpes de Fogo/Voador contra Beedrill, Fada/Voador contra Hawlucha e Sombrio/Fantasma contra Banette.',
        },
      ],
      keyEncounters: [
        { pokemonId: 280, name: 'Ralts', types: ['Psychic', 'Fairy'], location: 'Setor Magenta / Wild Zones 6–7', method: 'Grama Alta', levelRange: 'Nv. 18–24', rate: 'Incomum', beginnerTip: 'Gardevoir/Gallade Mega dominam Hawlucha e vários oponentes do Z-A Royale!', priority: 'essencial' },
        { pokemonId: 529, name: 'Drilbur', types: ['Ground'], location: 'Wild Zone 8', method: 'Grama Alta', levelRange: 'Nv. 20–26', rate: 'Comum', beginnerTip: 'Excadrill é excelente contra Pokémon Elétricos, Venenosos e Aço.', priority: 'recomendado' },
      ],
    },
    {
      id: 'za-cap-04',
      number: '04',
      title: 'Rank E no Z-A Royale, Roto-Glide & Rogue Mawile / Barbaracle',
      regionArea: 'Setor Jaune → Telhados de Lumiose → Wild Zones 10–12',
      recommendedLevelRange: 'Nv. 35–42',
      summary:
        'Chegue ao Rank E no Z-A Royale para ganhar o Roto-Glide de Urbain, liberando telhados altos, novos Holo-vators e dezenas de Colorful Screws antes inacessíveis, enquanto enfrenta Mawile e Barbaracle Rogue Mega.',
      beginnerNote:
        'Com o Roto-Glide (segure A no ar após saltar), revisite os setores anteriores para pegar Colorful Screws em andaimes suspensos e evoluir seus Canari Plushes.',
      missableAlerts: [],
      relatedAchievementIds: ['za-obj-bat-ranka', 'za-obj-ext-collectibles'],
      steps: [
        {
          id: 'za-04-rotoglide',
          title: 'Alcançar o Rank E e receber o Roto-Glide',
          description: 'Vença a promoção para Rank E e use o impulso aéreo para alcançar telhados e passagens elevadas.',
        },
        {
          id: 'za-04-rogue-mid2',
          title: 'Acalmar Rogue Mega Mawile e Barbaracle',
          description: 'Leve Fogo/Terra contra Mega Mawile (Aço/Fada) e Planta/Lutador contra Mega Barbaracle.',
        },
      ],
      keyEncounters: [
        { pokemonId: 359, name: 'Absol', types: ['Dark'], location: 'Telhados do Setor Rouge / Wild Zone 11', method: 'Grama Alta', levelRange: 'Nv. 30–36', rate: 'Incomum', beginnerTip: 'Ótimo atacante rápido Noturno e peça clássica de Mega Evolução.', priority: 'recomendado' },
      ],
    },
    {
      id: 'za-cap-05',
      number: '05',
      title: 'Ranks D–C em Lumiose: Rogue Ampharos, Froslass & Altaria',
      regionArea: 'Wild Zones 13–16 → Canais e Avenidas Centrais',
      recommendedLevelRange: 'Nv. 43–52',
      summary:
        'Aumente sua pontuação nas zonas de batalha noturnas rumo aos Ranks D e C, enfrente o trio elementar de Rogue Megas (Ampharos, Froslass e Altaria) e reforce a equipe com pseudo-lendários disponíveis.',
      beginnerNote:
        'Mega Altaria torna-se Dragão/Fada — tenha ataques de Gelo, Veneno ou Aço prontos na bolsa e na equipe.',
      missableAlerts: [],
      relatedAchievementIds: ['za-obj-hist-main', 'za-obj-bat-ranka'],
      steps: [
        {
          id: 'za-05-ranks-dc',
          title: 'Conquistar os Ranks D e C no Z-A Royale',
          description: 'Derrote os treinadores de promoção e complete os bônus de zona noturna para acelerar sua escalada.',
        },
        {
          id: 'za-05-rogue-trio',
          title: 'Vencer Rogue Mega Ampharos, Froslass e Altaria',
          description: 'Use Terra contra Ampharos, Fogo/Pedra/Aço contra Froslass e Aço/Gelo contra Altaria.',
        },
      ],
      keyEncounters: [
        { pokemonId: 443, name: 'Gible', types: ['Dragon', 'Ground'], location: 'Wild Zone 14–15', method: 'Grama Alta', levelRange: 'Nv. 38–44', rate: 'Raro', beginnerTip: 'Mega Garchomp brilha contra oponentes finais e chefes Elétricos/Fogo.', priority: 'essencial' },
        { pokemonId: 371, name: 'Bagon', types: ['Dragon'], location: 'Wild Zone 15–16', method: 'Grama Alta', levelRange: 'Nv. 40–46', rate: 'Raro', beginnerTip: 'Mega Salamence oferece altíssima velocidade e dano físico.', priority: 'recomendado' },
      ],
    },
    {
      id: 'za-cap-06',
      number: '06',
      title: 'Rank B & Retas Finais: Rogue Venusaur, Dragonite, Tyranitar & Starmie',
      regionArea: 'Wild Zones 17–19 → Perímetro de Centrico Plaza',
      recommendedLevelRange: 'Nv. 53–64',
      summary:
        'Atinja o Rank B enfrentando treinadores de alto nível, obtenha as Mega Stones restantes nas lojas e conte os avançados Rogue Mega Venusaur, Dragonite, Tyranitar e Starmie antes do clímax da cidade.',
      beginnerNote:
        'Mega Tyranitar e Mega Dragonite têm poder massivo — abuse de Lutador (4x em Tyranitar) e Gelo/Fada (em Dragonite).',
      missableAlerts: [],
      relatedAchievementIds: ['za-obj-hist-main', 'za-obj-ext-megastones'],
      steps: [
        {
          id: 'za-06-rank-b',
          title: 'Subir ao Rank B e completar a base de Mega Stones',
          description: 'Invista suas Mega Shards na Quasartico Inc. e visite o Stone Emporium para equipar todo o seu time.',
        },
        {
          id: 'za-06-rogue-late',
          title: 'Derrotar Venusaur, Dragonite, Tyranitar e Starmie Rogue Mega',
          description: 'Enfrente os quatro chefes finais de surto antes da convocação para a Prism Tower.',
        },
      ],
      keyEncounters: [
        { pokemonId: 246, name: 'Larvitar', types: ['Rock', 'Ground'], location: 'Wild Zone 17–18', method: 'Grama Alta', levelRange: 'Nv. 45–52', rate: 'Raro', beginnerTip: 'Tyranitar cobre Voador, Fogo e Fantasma no clímax.', priority: 'recomendado' },
        { pokemonId: 374, name: 'Beldum', types: ['Steel', 'Psychic'], location: 'Wild Zone 18–19', method: 'Grama Alta', levelRange: 'Nv. 48–54', rate: 'Raro', beginnerTip: 'Mega Metagross é fantástico para os duelos contra Fada e Gelo no pós-jogo.', priority: 'essencial' },
      ],
    },
    {
      id: 'za-cap-07',
      number: '07',
      title: 'Rank A no Z-A Royale & Clímax na Prism Tower (Ange / Zygarde)',
      regionArea: 'Centrico Plaza → Prism Tower (Missões 36–38)',
      recommendedLevelRange: 'Nv. 65–74',
      summary:
        'Chegue ao topo absoluto do Z-A Royale (Rank A), enfrente Urbain/Taunie em Centrico Plaza pelo direito de subir a Prism Tower com Eternal Flower Floette e resolva a crise de Mega Energia ao lado de Zygarde até os créditos.',
      beginnerNote:
        'Seu rival terá os outros dois iniciais e Mega Evolução na batalha de Centrico Plaza — cure totalmente sua equipe e ajuste os golpes antes de iniciar a Missão 36.',
      missableAlerts: [],
      relatedAchievementIds: ['za-obj-hist-main', 'za-obj-bat-ranka'],
      steps: [
        {
          id: 'za-07-rival-plaza',
          title: 'Alcançar Rank A e vencer Urbain/Taunie em Centrico Plaza',
          description: 'Supere a última partida de classificação e o duelo contra o líder da Team MZ diante da Prism Tower.',
        },
        {
          id: 'za-07-prism-climax',
          title: 'Concluir a Missão 38 (The Future of Lumiose City)',
          description: 'Enfrente a crise de Ange na Prism Tower ao lado de Floette e Zygarde para encerrar a história principal.',
        },
      ],
      keyEncounters: [],
    },
    {
      id: 'za-cap-08',
      number: '08',
      title: 'Pós-Jogo: Wild Zone 20, Infinite Z-A Royale, Xerneas & Yveltal',
      regionArea: 'Hotel Z → Centrico Plaza (WZ 20) → Wild Zones 3, 5, 9 e 11',
      recommendedLevelRange: 'Nv. 70–80',
      summary:
        'Recolha o Lucario de Korrina/AZ no Hotel Z (com a Judge Function), libere a Wild Zone 20, inicie o Infinite Z-A Royale e complete as missões paralelas de Xerneas (Missão 40) e Yveltal (Missão 41).',
      beginnerNote:
        'Na Missão 40 (Mable) você derrota ou captura Alpha Steelix (WZ 3), Alpha Gallade (WZ 5) e Alpha Pangoro (WZ 9) antes de Xerneas aparecer na Wild Zone 11!',
      missableAlerts: [],
      relatedAchievementIds: ['za-obj-hist-postgame', 'za-obj-leg-xerneas', 'za-obj-leg-yveltal', 'za-obj-ext-sidemissions'],
      steps: [
        {
          id: 'za-08-wz20',
          title: 'Pegar Lucario no Hotel Z e abrir a Wild Zone 20',
          description: 'Habilite a avaliação de IVs, visite Centrico Plaza e complete sua primeira luta no Infinite Z-A Royale.',
        },
        {
          id: 'za-08-xerneas-yveltal',
          title: 'Concluir as Missões 40 (Xerneas) e 41 (Yveltal)',
          description: 'Investigue os pedidos de Mable e do Nouveau Café/Quasartico Inc. para capturar ambos os lendários de Kalos.',
        },
      ],
      keyEncounters: [
        { pokemonId: 716, name: 'Xerneas', types: ['Fairy'], location: 'Wild Zone 11 (Missão 40)', method: 'Estático / Lendário', levelRange: 'Nv. 75', rate: '1x', beginnerTip: 'Se desmaiar sem querer, você volta direto para antes do encontro — leve Aço/Veneno e Ultra Balls!', priority: 'essencial' },
        { pokemonId: 717, name: 'Yveltal', types: ['Dark', 'Flying'], location: 'Lumiose Hotspot (Missão 41)', method: 'Estático / Lendário', levelRange: 'Nv. 75', rate: '1x', beginnerTip: 'Prepare ataques Elétricos, Pedra ou Fada para conter Oblivion Wing.', priority: 'essencial' },
      ],
    },
    {
      id: 'za-cap-09',
      number: '09',
      title: 'Duelo com L, Zygarde 100%, Floette, Diancie, Mewtwo & Shiny Charm',
      regionArea: 'Hotel Z → Infinite Z-A Royale → Laboratório da Mable',
      recommendedLevelRange: 'Nv. 80–90',
      summary:
        'Com Xerneas e Yveltal capturados, derrote L no Hotel Z, enfrente Zygarde em múltiplas fases até sua captura, alcance 15 vitórias no Infinite Royale por Eternal Flower Floette, capture Diancie e Mewtwo e conclua as 232 entradas da Pokédex.',
      beginnerNote:
        'Zygarde tem fraqueza 4x a Gelo, mas muda de fase com grande barra de HP — mantenha ataques especiais de Gelo e itens de cura prontos.',
      missableAlerts: [],
      relatedAchievementIds: ['za-obj-leg-zygarde', 'za-obj-leg-diancie-mewtwo', 'za-obj-leg-floette', 'za-obj-bat-rematches', 'za-obj-dex-lumiose', 'za-obj-dex-shinycharm'],
      steps: [
        {
          id: 'za-09-zygarde',
          title: 'Vencer L e capturar Zygarde (Formas e Mega)',
          description: 'Derrote a equipe Nv. 80+ de L no Hotel Z e conclua a batalha final pelo guardião do equilíbrio.',
        },
        {
          id: 'za-09-dex-legends',
          title: 'Obter Eternal Flower Floette, Diancie, Mewtwo e Shiny Charm',
          description: 'Complete as 15 vitórias no Infinite Royale, finalize as missões secundárias de Diancie/Mewtwo e pegue o Shiny Charm com a Mable.',
        },
      ],
      keyEncounters: [
        { pokemonId: 718, name: 'Zygarde', types: ['Dragon', 'Ground'], location: 'Missão Pós-Jogo após L', method: 'Estático / Lendário', levelRange: 'Nv. 80+', rate: '1x', beginnerTip: 'Libera as formas 10%, 50%, Completa e Mega Zygarde.', priority: 'essencial' },
        { pokemonId: 719, name: 'Diancie', types: ['Rock', 'Fairy'], location: 'Missão Pós-Jogo de Lumiose', method: 'Estático / Lendário', levelRange: 'Nv. 75', rate: '1x', beginnerTip: 'Entrada #231 da Pokédex de Lumiose (junto da Diancite).', priority: 'raro' },
        { pokemonId: 150, name: 'Mewtwo', types: ['Psychic'], location: 'Missão Pós-Jogo de Lumiose', method: 'Estático / Lendário', levelRange: 'Nv. 80', rate: '1x', beginnerTip: 'Entrada #232 final da Pokédex de Lumiose (acesso a Mega X e Y).', priority: 'raro' },
      ],
    },
    {
      id: 'za-cap-10',
      number: '10',
      title: 'DLC Mega Dimension: Hyperspace Lumiose, Hoopa & Novas Megas',
      regionArea: 'Hotel Z → Hyperspace Wild Zones (1★ a 5★)',
      recommendedLevelRange: 'Nv. 100–200',
      summary:
        'Explore a expansão Mega Dimension preparando donuts especiais com Ansha e Hoopa para abrir fendas em Hyperspace Lumiose, concluir pesquisas de 1 a 5 estrelas, conquistar novas Mega Stones (Absolite Z, Raichunite X/Y, Lucarionite Z) e enfrentar formas Primal.',
      beginnerNote:
        'As zonas Hyperspace têm limite de tempo e inimigos acima do nível 100 — leve Pokémon no Nv. 100 com EVs/IVs ajustados e complete as tarefas rápidas para abrir a Bonus Ball.',
      missableAlerts: [],
      relatedAchievementIds: ['za-obj-ext-megadimension'],
      steps: [
        {
          id: 'za-10-donuts',
          title: 'Preparar donuts com Ansha/Hoopa e limpar zonas 1★–3★',
          description: 'Conclua as primeiras Hyperspace Missions para obter Absolite Z, Staraptite e descobrir espécies raras dimensionais.',
        },
        {
          id: 'za-10-primal',
          title: 'Dominar Hyperspace 4★–5★, Mega Stones Z e Primal Groudon/Kyogre',
          description: 'Complete as missões de maior nível (Heatranite, Darkranite, Red/Blue Orbs, Raichunite X/Y e Lucarionite Z).',
        },
      ],
      keyEncounters: [
        { pokemonId: 720, name: 'Hoopa', types: ['Psychic', 'Ghost'], location: 'DLC Mega Dimension (Hotel Z / Hyperspace)', method: 'Estático / Lendário', levelRange: 'Nv. 80+', rate: 'DLC', beginnerTip: 'Chave narrativa da expansão Hyperspace Lumiose ao lado de Ansha.', priority: 'essencial' },
        { pokemonId: 383, name: 'Groudon', types: ['Ground'], location: 'Hyperspace Mission 13 (Red Orb)', method: 'Estático / Lendário', levelRange: 'Nv. 100+', rate: 'DLC', beginnerTip: 'Red Orb ativa a forma Primal Groudon na expansão.', priority: 'raro' },
        { pokemonId: 382, name: 'Kyogre', types: ['Water'], location: 'Hyperspace Mission 14 (Blue Orb)', method: 'Estático / Lendário', levelRange: 'Nv. 100+', rate: 'DLC', beginnerTip: 'Blue Orb ativa a forma Primal Kyogre na expansão.', priority: 'raro' },
      ],
    },
  ];
}
