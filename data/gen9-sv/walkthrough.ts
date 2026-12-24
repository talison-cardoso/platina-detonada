import { WalkthroughChapter } from '@/lib/types';

export function getSvChapters(gameId: string): WalkthroughChapter[] {
  const isViolet = gameId === 'violet';
  const coverName = isViolet ? 'Miraidon' : 'Koraidon';
  const coverId = isViolet ? 1008 : 1007;

  return [
    {
      id: 'sv-cap-01',
      number: '01',
      title: 'Cabo Poco, Mesagoza & Os Primeiros Ginásios (Katy & Brassius)',
      regionArea: 'Cabo Poco → Mesagoza → Cortondo (1º) → Artazon (2º)',
      recommendedLevelRange: 'Nv. 5–18',
      summary:
        'Escolha Sprigatito, Fuecoco ou Quaxly, salve Koraidon/Miraidon na gruta marinha, chegue à Academia em Mesagoza para iniciar o Treasure Hunt e vença Katy (Inseto) e Brassius (Planta).',
      beginnerNote:
        'Paldea não possui ajuste automático de nível — siga sempre os objetivos de menor nível primeiro: Katy (Nv. 15) à esquerda de Mesagoza, depois Brassius (Nv. 17) a leste!',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-gyms'],
      steps: [
        {
          id: 'sv-01-intro',
          title: 'Iniciar o Treasure Hunt em Mesagoza',
          description: 'Resgate o lendário de capa na Inlet Grotto, enfrente Nemona e desbloqueie as 3 rotas do mapa aberto.',
        },
        {
          id: 'sv-01-katy-brassius',
          title: 'Vencer Katy (Cortondo) e Brassius (Artazon)',
          description: 'Empurre a oliva gigante de Cortondo e encontre os 10 Sunflora de Artazon pelas 2 primeiras insígnias.',
        },
      ],
      keyEncounters: [
        { pokemonId: 932, name: 'Nacli', types: ['Rock'], location: 'South Province', method: 'Grama Alta', levelRange: 'Nv. 10–15', rate: 'Comum', beginnerTip: 'Ótimo contra Katy (Teddiursa Tera Inseto) e Mela!', priority: 'essencial' },
      ],
      gymStrategy: {
        leader: 'Brassius (2º Ginásio)',
        city: 'Artazon',
        badgeName: 'Grass Badge',
        specialty: 'Planta (Terra: Sudowoodo)',
        recommendedLevel: 17,
        acePokemon: 'Sudowoodo (Nv. 17 · Tera Planta)',
        teamPokemon: [
          { pokemonId: 548, name: 'Petilil', level: 16, types: ['Grass'], tip: 'Fraco a Fogo e Voador.' },
          { pokemonId: 928, name: 'Smoliv', level: 16, types: ['Grass', 'Normal'], tip: 'Fogo/Voador resolvem.' },
          { pokemonId: 185, name: 'Sudowoodo', level: 17, types: ['Rock'], tip: 'Terastalliza para Planta — troque seu golpe de Água para Fogo/Voador na hora!' },
        ],
        beginnerCounters: ['Crocalor', 'Fletchinder', 'Lokix'],
        tactic: 'Lembre que Sudowoodo vira tipo Planta puro ao Terastallizar (“Truleewoodo”)!',
      },
    },
    {
      id: 'sv-cap-02',
      number: '02',
      title: 'Titã Klawf, Base Segin (Giacomo) & 3º Ginásio (Iono em Levincia)',
      regionArea: 'South Province Area 3 → West Province Area 1 → Levincia',
      recommendedLevelRange: 'Nv. 16–25',
      summary:
        'Derrote o Titã Stony Cliff (Klawf) para ganhar Dash com Koraidon/Miraidon, invada a Base Segin de Giacomo (Noturno) e vença Iono em Levincia!',
      beginnerNote:
        'Pegue a armadura do Charcadet em Zapapico mais tarde e derrote Klawf (Nv. 16) cedo — correr rápido muda completamente a exploração do mapa.',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-gyms', 'sv-obj-hist-teamstar', 'sv-obj-hist-titans'],
      steps: [
        {
          id: 'sv-02-klawf',
          title: 'Vencer Titã Klawf e Base Noturna de Giacomo',
          description: 'Libere o Dash de montaria e derrote o Segin Starmobile (Nv. 21) com golpes Lutador.',
        },
        {
          id: 'sv-02-iono',
          title: 'Vencer Iono em Levincia (3º Ginásio)',
          description: 'Encontre Mr. Walksabout no esconde-esconde e vença o Mismagius Tera Elétrico (sem fraquezas por ter Levitate!).',
        },
      ],
      keyEncounters: [
        { pokemonId: 957, name: 'Tinkatink', types: ['Fairy', 'Steel'], location: 'Ruínas de South/East Province', method: 'Grama Alta', levelRange: 'Nv. 14–18', rate: 'Comum', beginnerTip: 'Fada/Aço fantástico contra Team Star e Dragões!', priority: 'essencial' },
      ],
      gymStrategy: {
        leader: 'Iono',
        city: 'Levincia',
        badgeName: 'Electric Badge',
        specialty: 'Elétrico (Tera Mismagius)',
        recommendedLevel: 24,
        acePokemon: 'Mismagius (Nv. 24 · Tera Elétrico)',
        teamPokemon: [
          { pokemonId: 940, name: 'Wattrel', level: 23, types: ['Electric', 'Flying'], tip: 'Fraco a Pedra e Gelo.' },
          { pokemonId: 939, name: 'Bellibolt', level: 23, types: ['Electric'], tip: 'Use Terra.' },
          { pokemonId: 429, name: 'Mismagius', level: 24, types: ['Ghost'], tip: 'Tera Elétrico + Levitate anula Terra! Ataque com golpes neutros fortes ou Mold Breaker (Tinkatuff)!' },
        ],
        beginnerCounters: ['Clodsire', 'Tinkatuff', 'Crocalor / Floragato'],
        tactic: 'Mismagius Tera Elétrico tem Levitate e ZERO fraquezas — vença com poder bruto neutro!',
      },
    },
    {
      id: 'sv-cap-03',
      number: '03',
      title: 'Titã Bombirdier (Surf), Base Schedar (Mela) & 4º Ginásio (Kofu)',
      regionArea: 'West Province → East Province Area 2 → Cascarrafa',
      recommendedLevelRange: 'Nv. 21–31',
      summary:
        'Vença o Titã Open Sky (Bombirdier) para nadar sobre lagos e mares, derrote a base de Fogo de Mela (Nv. 27) e recupere a carteira de Kofu em Porto Marinada pelo 4º Ginásio.',
      beginnerNote:
        'Aproveite a visita a Porto Marinada (leilão) para conferir itens raros e capturar Magikarp/Veluza se precisar.',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-gyms', 'sv-obj-hist-teamstar', 'sv-obj-hist-titans'],
      steps: [
        {
          id: 'sv-03-bombirdier-mela',
          title: 'Vencer Bombirdier (Surf) e Base de Fogo de Mela',
          description: 'Derrote Bombirdier (Voador/Noturno Nv. 20) e o Schedar Starmobile com Água ou Terra!',
        },
        {
          id: 'sv-03-kofu',
          title: 'Vencer o leilão de Porto Marinada e Kofu (4º Ginásio)',
          description: 'Devolva a carteira a Kofu e derrote Veluza, Wugtrio e Crabominable Tera Água.',
        },
      ],
      keyEncounters: [],
      gymStrategy: {
        leader: 'Kofu',
        city: 'Cascarrafa',
        badgeName: 'Water Badge',
        specialty: 'Água (Water)',
        recommendedLevel: 30,
        acePokemon: 'Crabominable (Nv. 30 · Tera Água)',
        teamPokemon: [
          { pokemonId: 976, name: 'Veluza', level: 29, types: ['Water', 'Psychic'], tip: 'Fraco a Planta, Elétrico e Noturno.' },
          { pokemonId: 961, name: 'Wugtrio', level: 29, types: ['Water'], tip: 'Defesa baixa.' },
          { pokemonId: 740, name: 'Crabominable', level: 30, types: ['Fighting', 'Ice'], tip: 'Tera Água remove suas 5 fraquezas originais — use Planta ou Elétrico!' },
        ],
        beginnerCounters: ['Floragato', 'Kilowattrel / Pawmo', 'Bellibolt'],
        tactic: 'Planta e Elétrico derrubam os três Pokémon de Kofu em sequência.',
      },
    },
    {
      id: 'sv-cap-04',
      number: '04',
      title: 'Titã Orthworm (High Jump), Base Navi (Atticus) & 5º Ginásio (Larry)',
      regionArea: 'East Province Area 3 → Tagtree Thicket → Medali',
      recommendedLevelRange: 'Nv. 28–37',
      summary:
        'Vença o Titã Orthworm (Nv. 28) para liberar o Salto Alto, limpe a Base Venenosa de Atticus em Tagtree Thicket (Nv. 33) e peça o prato secreto em Medali contra Larry (5º Ginásio)!',
      beginnerNote:
        'A resposta do pedido secreto no Treasure Eatery em Medali é: Grilled Rice Balls, porção Média, assado com Fire Blast, com limão!',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-gyms', 'sv-obj-hist-teamstar', 'sv-obj-hist-titans'],
      steps: [
        {
          id: 'sv-04-orthworm-atticus',
          title: 'Vencer Orthworm (High Jump) e Atticus (Base Veneno)',
          description: 'Derrote Orthworm (cuidado: Earth Eater o cura de golpes Terra!) e o Navi Starmobile Venenoso usando golpes Psíquicos ou Terra.',
        },
        {
          id: 'sv-04-larry',
          title: 'Resolver o pedido de Medali e derrotar Larry (5º)',
          description: 'Vença Komala, Dudunsparce e Staraptor Tera Normal usando golpes Lutadores!',
        },
      ],
      keyEncounters: [],
      gymStrategy: {
        leader: 'Larry',
        city: 'Medali',
        badgeName: 'Normal Badge',
        specialty: 'Normal (Tera Staraptor)',
        recommendedLevel: 36,
        acePokemon: 'Staraptor (Nv. 36 · Tera Normal)',
        teamPokemon: [
          { pokemonId: 775, name: 'Komala', level: 35, types: ['Normal'], tip: 'Imune a status por Comatose.' },
          { pokemonId: 982, name: 'Dudunsparce', level: 35, types: ['Normal'], tip: 'Sabe Hyper Drill.' },
          { pokemonId: 398, name: 'Staraptor', level: 36, types: ['Normal', 'Flying'], tip: 'Tera Normal perde a fraqueza Elétrico/Gelo e ganha Facade STAB absurdo — use Lutador ou Pedra!' },
        ],
        beginnerCounters: ['Annihilape', 'Quaquaval', 'Lucario', 'Garganacl'],
        tactic: 'Ataques Lutadores destroem o time inteiro (só cuidado com Aerial Ace antes de Staraptor Terastallizar).',
      },
    },
    {
      id: 'sv-cap-05',
      number: '05',
      title: '6º Ginásio (Ryme), 7º Ginásio (Tulip) & 8º Ginásio (Grusha)',
      regionArea: 'Montenevera → Alfornada → Glaseado Mountain',
      recommendedLevelRange: 'Nv. 41–49',
      summary:
        'Domine as batalhas em dupla musicais de Ryme (Fantasma), supere a psicoterapeuta Tulip em Alfornada (Psíquico) e vença o esquiador Grusha em Glaseado (Gelo) para conquistar as 8 insígnias!',
      beginnerNote:
        'Para chegar rápido a Alfornada, passe pela caverna Alfornada Cavern ao sudoeste de Cortondo após ter High Jump/Surf.',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-gyms'],
      steps: [
        {
          id: 'sv-05-ryme-tulip',
          title: 'Vencer Ryme (Double Battle) e Tulip (Psíquico)',
          description: 'Use ataques Noturnos e Fantasmas em ambos os ginásios (cuidado com Florges Tera Psíquico de Tulip!).',
        },
        {
          id: 'sv-05-grusha',
          title: 'Descer a pista de neve e vencer Grusha (8º Ginásio)',
          description: 'Derrote Frosmoth, Beartic, Cetitan e Altaria Tera Gelo usando Fogo, Lutador ou Aço!',
        },
      ],
      keyEncounters: [
        { pokemonId: 996, name: 'Frigibax', types: ['Dragon', 'Ice'], location: 'Glaseado Mountain', method: 'Grama Alta', levelRange: 'Nv. 35–42', rate: 'Incomum', beginnerTip: 'Evolua para Baxcalibur antes da Elite Four!', priority: 'essencial' },
      ],
      gymStrategy: {
        leader: 'Grusha',
        city: 'Glaseado Mountain',
        badgeName: 'Ice Badge',
        specialty: 'Gelo (Tera Altaria)',
        recommendedLevel: 48,
        acePokemon: 'Altaria (Nv. 48 · Tera Gelo)',
        teamPokemon: [
          { pokemonId: 873, name: 'Frosmoth', level: 47, types: ['Ice', 'Bug'], tip: 'Fraqueza 4x a Fogo e Pedra.' },
          { pokemonId: 614, name: 'Beartic', level: 47, types: ['Ice'], tip: 'Tem Aqua Jet.' },
          { pokemonId: 975, name: 'Cetitan', level: 47, types: ['Ice'], tip: 'HP enorme.' },
          { pokemonId: 334, name: 'Altaria', level: 48, types: ['Dragon', 'Flying'], tip: 'Tera Gelo recebe 2x de Fogo, Lutador, Pedra e Aço!' },
        ],
        beginnerCounters: ['Skeledirge', 'Armarouge / Ceruledge', 'Tinkaton', 'Garganacl'],
        tactic: 'Skeledirge com Torch Song e Tinkaton Gigaton Hammer varrem Grusha.',
      },
    },
    {
      id: 'sv-cap-06',
      number: '06',
      title: 'Titãs Finais (Quaking Earth & Dondozo) + Duelo contra Arven',
      regionArea: 'Asado Desert → Casseroya Lake → Poco Path Lighthouse',
      recommendedLevelRange: 'Nv. 45–63',
      summary: `Derrote ${isViolet ? 'Iron Treads' : 'Great Tusk'} no deserto para liberar Glide e o falso dragão Dondozo/Tatsugiri em Casseroya Lake para liberar Climb, depois enfrente Arven no farol!`,
      beginnerNote:
        'A batalha contra Arven no Poco Path Lighthouse chega ao Nv. 63 (Mabosstiff) — leve seu time no mínimo em Nv. 56–60 antes de entrar no farol.',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-titans'],
      steps: [
        {
          id: 'sv-06-titans',
          title: 'Vencer o Titã do Deserto e Dondozo + Tatsugiri',
          description: 'Libere Planagem (Glide) e Escalada (Climb) em Koraidon/Miraidon para explorar 100% do mapa de Paldea!',
        },
        {
          id: 'sv-06-arven',
          title: 'Curar Mabosstiff e derrotar Arven no farol',
          description: 'Vença os 6 Pokémon de Arven (Greedent, Cloyster, Scovillain, Toedscruel, Garganacl e Mabosstiff Tera Noturno) para concluir Path of Legends!',
        },
      ],
      keyEncounters: [],
    },
    {
      id: 'sv-cap-07',
      number: '07',
      title: 'Bases Finais Team Star (Ortega, Eri) & Cassiopeia (Penny)',
      regionArea: 'North Province Area 3 → Area 2 → Mesagoza Courtyard',
      recommendedLevelRange: 'Nv. 50–63',
      summary:
        'Infiltre-se na Base Ruchbah de Ortega (Fada) e na temida Base Caph de Eri (Lutador Nv. 56), enfrente o Diretor Clavell e encerre Starfall Street contra Penny à noite!',
      beginnerNote:
        'A Base Caph de Eri tem o maior salto de nível da rota Team Star (Annihilape, Lucario, Passimian, Toxicroak e Caph Starmobile Lutador Nv. 56)!',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-teamstar'],
      steps: [
        {
          id: 'sv-07-ortega-eri',
          title: 'Derrotar Ortega (Fada) e Eri (Lutador)',
          description: 'Use Aço/Veneno contra Ortega e Voador/Psíquico/Fada contra o temido time Nv. 56 de Eri.',
        },
        {
          id: 'sv-07-penny',
          title: 'Enfrentar Clavell e derrotar Penny (Cassiopeia)',
          description: 'Supere todas as Eeveelutions de Penny (Umbreon, Vaporeon, Jolteon, Flareon, Leafeon e Sylveon Tera Fada Nv. 63)!',
        },
      ],
      keyEncounters: [],
    },
    {
      id: 'sv-cap-08',
      number: '08',
      title: 'Elite Four, La Primera Geeta & Rival Nemona (Victory Road)',
      regionArea: 'Pokémon League → Mesagoza Plaza',
      recommendedLevelRange: 'Nv. 58–66',
      summary:
        'Passe na entrevista inicial de Rika, supere a Elite Four completa em sequência (Rika, Poppy, Larry e Hassel), derrote a Campeã Geeta e celebre contra Nemona em Mesagoza.',
      beginnerNote:
        'O Glimmora final de Geeta (Nv. 62) espalha Toxic Spikes ao tomar golpe físico e tem fraqueza 4x a Terra!',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-gyms'],
      steps: [
        {
          id: 'sv-08-e4',
          title: 'Passar na entrevista e vencer a Elite Four de Paldea',
          description: 'Derrote Rika (Terra), Poppy (Aço), Larry (Voador) e Hassel (Dragão) levando variedade de cobertura e itens de cura.',
        },
        {
          id: 'sv-08-geeta-nemona',
          title: 'Derrotar Geeta e o duelo final de Nemona',
          description: 'Conquiste o título de Campeão e enfrente o time completo da Nemona na praça de Mesagoza antes da descida à cratera!',
        },
      ],
      keyEncounters: [],
      gymStrategy: {
        leader: 'Geeta (La Primera)',
        city: 'Pokémon League',
        badgeName: 'Champion Rank de Paldea',
        specialty: 'Equipe Mista + Tera Glimmora',
        recommendedLevel: 63,
        acePokemon: 'Glimmora (Nv. 62 · Tera Pedra)',
        teamPokemon: [
          { pokemonId: 956, name: 'Espathra', level: 61, types: ['Psychic'], tip: 'Fraco a Noturno e Fantasma.' },
          { pokemonId: 983, name: 'Kingambit', level: 61, types: ['Dark', 'Steel'], tip: 'Fraqueza 4x a Lutador.' },
          { pokemonId: 970, name: 'Glimmora', level: 62, types: ['Rock', 'Poison'], tip: 'Toxic Debris ativa em golpes físicos; use golpe Especial de Terra ou Aço/Água!' },
        ],
        beginnerCounters: ['Skeledirge', 'Quaquaval', 'Garchomp / Clodsire', 'Tinkaton'],
        tactic: 'Earth Power / Surf derruba Glimmora sem ativar Toxic Spikes!',
      },
    },
    {
      id: 'sv-cap-09',
      number: '09',
      title: `Área Zero (The Way Home), Professor ${isViolet ? 'Turo' : 'Sada'} & 2º ${coverName}`,
      regionArea: 'Zero Gate → Área Zero (Stations 1–4) → Zero Lab',
      recommendedLevelRange: 'Nv. 60–72',
      summary: `Explore a Grande Cratera de Paldea com seus três amigos, desligue as 4 estações defendidas por Paradox ${isViolet ? 'do Futuro' : 'do Passado'}, enfrente a IA do Professor e capture o 2º ${coverName} no pós-créditos!`,
      beginnerNote: `Após os créditos você libera o modo Batalha de ${coverName} na equipe (basta clicar nele na Party) e pode voltar à rampa traseira da Zero Lab para capturar um 2º exemplar Nv. 72!`,
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-hist-areazero', 'sv-obj-leg-cover'],
      steps: [
        {
          id: 'sv-09-stations',
          title: 'Desativar as 4 Research Stations na Área Zero',
          description: 'Explore os platôs e cavernas capturando os Pokémon Paradox exclusivos da sua versão até alcançar o laboratório no fundo.',
        },
        {
          id: 'sv-09-professor',
          title: `Vencer a IA de ${isViolet ? 'Turo' : 'Sada'} e o segundo ${coverName}`,
          description: `Derrote a equipe completa de Paradox Nv. 66–67, supere a trava de Pokébolas com o seu próprio ${coverName} e capture o exemplar extra no pós-jogo!`,
        },
      ],
      keyEncounters: [
        { pokemonId: coverId, name: `${coverName} (2º)`, types: isViolet ? ['Electric', 'Dragon'] : ['Fighting', 'Dragon'], location: 'Zero Lab (Rampa Traseira)', method: 'Estático / Lendário', levelRange: 'Nv. 72', rate: '1x', beginnerTip: 'Ótimo para usar em Raids ou trocar pela outra versão!', priority: 'lendario' },
      ],
    },
    {
      id: 'sv-cap-10',
      number: '10',
      title: 'Pós-Jogo Paldea: Tesouros da Ruína, Revanches, Ace Tournament & Shiny Charm',
      regionArea: '4 Santuários de Paldea → Ginásios → Naranja / Uva Academy',
      recommendedLevelRange: 'Nv. 65–75',
      summary:
        'Arranque as 32 estacas pelos penhascos para libertar Wo-Chien, Chien-Pao, Ting-Lu e Chi-Yu, faça as revanches dos 8 Líderes, vença o Academy Ace Tournament e complete os 400 de Paldea!',
      beginnerNote:
        'Vencer o Academy Ace Tournament uma primeira vez destrava as Tera Raids de 5★ e 6★ — essenciais para farmar Herba Mystica e Ability Patches!',
      missableAlerts: [],
      relatedAchievementIds: [
        'sv-obj-hist-rematches',
        'sv-obj-dex-paldea',
        'sv-obj-dex-shiny',
        'sv-obj-leg-ruin',
      ],
      steps: [
        {
          id: 'sv-10-ruin',
          title: 'Arrancar as 32 estacas e capturar os 4 Tesouros da Ruína',
          description: 'Assista às aulas da prof. Raifort se quiser os pontos no mapa e capture os quatro lendários Nv. 60.',
        },
        {
          id: 'sv-10-paldea-complete',
          title: 'Vencer revanches, Ace Tournament e pegar o Shiny Charm',
          description: 'Visite todos os ginásios pela Geeta, vença o torneio da Academia e mostre os 400 registros de Paldea para Jacq!',
        },
      ],
      keyEncounters: [
        { pokemonId: 1004, name: 'Chi-Yu', types: ['Dark', 'Fire'], location: 'Firescourge Shrine', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: 'Excelente atacante especial para Tera Raids e torneios.', priority: 'lendario' },
      ],
    },
    {
      id: 'sv-cap-11',
      number: '11',
      title: 'DLC Parte I: The Teal Mask (Kitakami, Ogerpon & Bloodmoon)',
      regionArea: 'Mossui Town → Oni Mountain → Timeless Woods',
      recommendedLevelRange: 'Nv. 55–75 (Pós-Área Zero)',
      summary:
        'Viaje a Kitakami com Carmine e Kieran, enfrente os Loyal Three para recuperar as máscaras de Ogerpon, capture Bloodmoon Ursaluna com Perrin (150 Kitakami Dex) e complete os 200 registros!',
      beginnerNote:
        'No dia seguinte aos créditos de Kitakami, volte ao Kitakami Hall, Crystal Pool e Paradise Barrens para capturar Okidogi, Munkidori e Fezandipiti!',
      missableAlerts: [],
      relatedAchievementIds: ['sv-obj-dex-kitakami', 'sv-obj-leg-ogerpon', 'sv-obj-ext-teal'],
      steps: [
        {
          id: 'sv-11-ogerpon',
          title: 'Completar The Teal Mask e capturar Ogerpon (4 Máscaras)',
          description: 'Supere os testes das 3 placas, enfrente o trio em Oni Mountain e capture Ogerpon garantido no topo.',
        },
        {
          id: 'sv-11-loyal-urs',
          title: 'Capturar Loyal Three, Ursaluna Bloodmoon e fechar 200 de Kitakami',
          description: 'Tire as 10 fotos em Timeless Woods para Perrin (150 na Dex) e capture os 3 retentores lendários no Nv. 70.',
        },
      ],
      keyEncounters: [
        { pokemonId: 1017, name: 'Ogerpon', types: ['Grass'], location: 'Oni Mountain', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x Garantido', beginnerTip: 'Muda tipo e habilidade conforme a máscara equipada!', priority: 'lendario' },
      ],
    },
    {
      id: 'sv-cap-12',
      number: '12',
      title: 'DLC Parte II: The Indigo Disk (Blueberry League, Terapagos & Pecharunt)',
      regionArea: 'Blueberry Academy Terarium → Underdepths Área Zero → Loyalty Plaza',
      recommendedLevelRange: 'Nv. 75–88',
      summary:
        'Enfrente a BB Elite Four e o Campeão Kieran em Double Battles competitivas, desça às profundezas da Área Zero por Terapagos, libere os Biomas/Snacksworth via BBQs e conclua o epílogo Mochi Mayhem com Pecharunt!',
      beginnerNote:
        'Para iniciar o epílogo Mochi Mayhem após zerar ambos os DLCs e o Ace Tournament, resgate a Mythical Pecha Berry via Mystery Gift (Internet) e clique no enfeite da loja Peachy’s em Mossui Town!',
      missableAlerts: [],
      relatedAchievementIds: [
        'sv-obj-dex-blueberry',
        'sv-obj-leg-terapagos',
        'sv-obj-leg-pecharunt',
        'sv-obj-bat-bb',
        'sv-obj-bat-bbq',
        'sv-obj-ext-indigo',
        'sv-obj-ext-mochi',
      ],
      steps: [
        {
          id: 'sv-12-bbleague',
          title: 'Vencer Crispin, Amarys, Lacey, Drayton e Campeão Kieran',
          description: 'Monte um time de Double Battles Nv. 80–85 com boa sinergia para conquistar a Blueberry League.',
        },
        {
          id: 'sv-12-terapagos-mochi',
          title: 'Capturar Terapagos, Paradox de Perrin e Pecharunt (Mochi Mayhem)',
          description: 'Conclua a expedição final dos Underdepths, feche os 240 da Blueberry Dex, faça BBQs para os biomas/Snacksworth e finalize Mochi Mayhem em Kitakami!',
        },
      ],
      keyEncounters: [
        { pokemonId: 1024, name: 'Terapagos', types: ['Normal'], location: 'Underdepths Área Zero', method: 'Estático / Lendário', levelRange: 'Nv. 85', rate: '1x Garantido', beginnerTip: 'Tera Forma Stellar e captura 100% garantida!', priority: 'lendario' },
        { pokemonId: 1025, name: 'Pecharunt', types: ['Poison', 'Ghost'], location: 'Kitakami (Mochi Mayhem)', method: 'Estático / Lendário', levelRange: 'Nv. 88', rate: '1x Epílogo', beginnerTip: 'Requer Mythical Pecha Berry grátis via Mystery Gift!', priority: 'lendario' },
      ],
    },
  ];
}
