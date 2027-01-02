import { WalkthroughChapter } from '@/lib/types';

export function getXyChapters(gameId: string): WalkthroughChapter[] {
  const isY = gameId === 'y';
  const mascotName = isY ? 'Yveltal' : 'Xerneas';
  const mascotId = isY ? 717 : 716;
  const mascotTypes = isY ? ['Dark', 'Flying'] : ['Fairy'];
  const exclusiveFairy = isY
    ? { id: 682, name: 'Spritzee', types: ['Fairy'] }
    : { id: 684, name: 'Swirlix', types: ['Fairy'] };
  const exclusiveR10 = isY
    ? { id: 309, name: 'Electrike', types: ['Electric'] }
    : { id: 228, name: 'Houndour', types: ['Dark', 'Fire'] };
  const exclusiveFish = isY
    ? { id: 690, name: 'Skrelp', types: ['Poison', 'Water'] }
    : { id: 692, name: 'Clauncher', types: ['Water'] };
  const exclusiveStone = isY
    ? { id: 303, name: 'Mawile', types: ['Steel', 'Fairy'] }
    : { id: 302, name: 'Sableye', types: ['Dark', 'Ghost'] };
  const exclusiveBird = isY ? 'Purrloin' : 'Staryu';
  const exclusiveMewtwoStone = isY ? 'Mewtwonite Y' : 'Mewtwonite X';
  const exclusiveZardStone = isY ? 'Charizardite Y' : 'Charizardite X';
  const exclusivePinsir = isY
    ? { id: 214, name: 'Heracross', types: ['Bug', 'Fighting'] }
    : { id: 127, name: 'Pinsir', types: ['Bug'] };

  return [
    {
      id: 'xy-cap-01',
      number: '01',
      title: 'Vaniville Town, Aquacorde & Santalune Forest',
      regionArea: 'Vaniville Town → Aquacorde Town → Rotas 1–3',
      recommendedLevelRange: 'Nv. 5–11',
      summary:
        'Comece sua jornada em Kalos escolhendo Chespin, Fennekin ou Froakie em Aquacorde Town, enfrente Shauna, atravesse a Santalune Forest e chegue a Santalune City.',
      beginnerNote:
        'Fletchling (Rota 2) e Pikachu (Santalune Forest) são excelentes opções iniciais. Azurill e Dunsparce na Rota 3 ajudam contra diversos treinadores!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'xy-01-room',
          title: 'Trocar de roupa no quarto em Vaniville Town',
          description:
            'Interaja com o espelho no quarto e desça as escadas para falar com sua mãe.',
        },
        {
          id: 'xy-01-neighbors',
          title: 'Conhecer Calem/Serena e Shauna fora de casa',
          description:
            'Encontre seus vizinhos do lado de fora de Vaniville Town e siga para Aquacorde Town.',
        },
        {
          id: 'xy-01-starter',
          title: 'Escolher seu inicial em Aquacorde Town',
          description:
            'Receba Chespin (Planta), Fennekin (Fogo) ou Froakie (Água) com Tierno e Trevor, além da Pokédex e da carta para sua mãe.',
        },
        {
          id: 'xy-01-shauna',
          title: 'Derrotar Shauna na primeira batalha',
          description:
            'Shauna escolhe o inicial fraco contra o seu (Nv. 5). Aproveite para testar o golpe STAB inicial do seu parceiro.',
        },
        {
          id: 'xy-01-catch-tutorial',
          title: 'Assistir ao tutorial de captura na Rota 2',
          description:
            'Calem/Serena ensina a capturar Pokémon e entrega 10 Poké Balls.',
        },
        {
          id: 'xy-01-r2-catch',
          title: 'Capturar Fletchling na Rota 2',
          description:
            'Excelente reforço inicial — evolui para Talonflame (Fogo/Voador).',
        },
        {
          id: 'xy-01-forest',
          title: 'Atravessar a Santalune Forest',
          description:
            'Shauna cura seu time durante o trajeto pela floresta. Colete Antidote, Potion e Poké Ball escondidas entre as árvores.',
        },
        {
          id: 'xy-01-route3',
          title: 'Seguir pela Rota 3 até Santalune City',
          description:
            'Enfrente os treinadores iniciais (aproveite para capturar Azurill ou Bidoof se quiser reforço).',
        },
        {
          id: 'xy-01-skates',
          title: 'Pegar os Roller Skates em Santalune City',
          description:
            'Vença a patinadora em frente ao ginásio de Santalune para receber os Roller Skates.',
        },
        {
          id: 'xy-01-farfetchd',
          title: 'Conferir a troca rápida em Santalune (opcional)',
          description:
            'Na casa perto do Centro Pokémon há um NPC que troca um Bunnelby pelo Farfetch’d “Quacklin’” — que ganha bônus de EXP e já vem com golpes Voadores fortes contra Viola!',
        },
      ],
      keyEncounters: [
        { pokemonId: 661, name: 'Fletchling', types: ['Normal', 'Flying'], location: 'Rotas 2 e 3', method: 'Grama Alta', levelRange: 'Nv. 2–5', rate: '30%', beginnerTip: 'Evolui para Talonflame (Fogo/Voador) — essencial na campanha.', priority: 'essencial' },
        { pokemonId: 25, name: 'Pikachu', types: ['Electric'], location: 'Santalune Forest', method: 'Grama Alta', levelRange: 'Nv. 3–6', rate: '5%–10%', beginnerTip: 'Excelente contra o Vivillon de Viola.', priority: 'recomendado' },
        { pokemonId: 664, name: 'Scatterbug', types: ['Bug'], location: 'Rota 2 / Santalune Forest', method: 'Grama Alta', levelRange: 'Nv. 2–3', rate: '25%', beginnerTip: 'Evolui rápido para Vivillon (Nv. 12) com Compound Eyes + Sleep Powder.', priority: 'recomendado' },
        { pokemonId: 513, name: 'Pansear', types: ['Fire'], location: 'Santalune Forest', method: 'Grama Alta', levelRange: 'Nv. 4', rate: '10%', beginnerTip: 'Alternativa de Fogo inicial se começou com Chespin ou Froakie (há também Pansage e Panpour).', priority: 'recomendado' },
        { pokemonId: 298, name: 'Azurill', types: ['Normal', 'Fairy'], location: 'Rota 3', method: 'Grama Alta', levelRange: 'Nv. 5–7', rate: '20%', beginnerTip: 'Com Huge Power, Azumarill vira Água/Fada fortíssimo!', priority: 'essencial' },
        { pokemonId: 447, name: 'Riolu', types: ['Fighting'], location: 'Rota 22 (opcional oeste)', method: 'Grama Alta', levelRange: 'Nv. 6–7', rate: '5%', beginnerTip: 'Raro, mas acessível antes do 1º ginásio saindo a leste de Santalune!', priority: 'raro' },
      ],
    },
    {
      id: 'xy-cap-02',
      number: '02',
      title: '1º Ginásio: Santalune City (Viola)',
      regionArea: 'Santalune City → Rota 4 → Lumiose City',
      recommendedLevelRange: 'Nv. 10–16',
      summary:
        'Vença a líder fotógrafa Viola para conquistar a Bug Badge, receba o Exp. Share com Alexa e parta para a imensa Lumiose City onde o Prof. Sycamore entrega um inicial de Kanto com Mega Stone!',
      beginnerNote:
        'Fogo, Voador e Pedra resolvem o ginásio de Viola facilmente. Em Lumiose City, visite também o Café Soleil e as boutiques antes de sair para a Rota 5.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'xy-02-gym',
          title: 'Derrotar Viola no Santalune Gym',
          description:
            'Caminhe pelas teias de aranha para enfrentar a líder de tipo Inseto e receber a Bug Badge e o TM83 (Infestation).',
        },
        {
          id: 'xy-02-expshare',
          title: 'Receber o Exp. Share na saída norte',
          description:
            'Fale com Alexa (irmã de Viola) na passagem para a Rota 4 para ganhar o Exp. Share da 6ª Geração.',
        },
        {
          id: 'xy-02-route4',
          title: 'Explorar os jardins da Rota 4',
          description:
            'Derrote os jardineiros para ganhar dinheiro e capture Flabébé (Fada), Budew (evolui para Roserade!) e o raro Ralts (agora Psíquico/Fada!).',
        },
        {
          id: 'xy-02-lumiose-gate',
          title: 'Entrar em Lumiose City (Sina e Dexio)',
          description:
            'Conheça os assistentes do Prof. Sycamore no portão de Lumiose City.',
        },
        {
          id: 'xy-02-tm27',
          title: 'Pegar o TM27 (Return) em Lumiose City',
          description:
            'Entre na boutique próxima ao portão sul para receber o TM27 (Return) gratuitamente.',
        },
        {
          id: 'xy-02-sycamore',
          title: 'Visitar o Laboratório do Prof. Sycamore',
          description:
            `Batalhe contra Sycamore (ele usa os 3 iniciais de Kanto!) e escolha Bulbasaur, Charmander (com ${exclusiveZardStone}) ou Squirtle!`,
        },
        {
          id: 'xy-02-lysandre',
          title: 'Conhecer Lysandre no Café Soleil',
          description:
            'Assista à conversa entre Lysandre e Diantha no Café Soleil antes de pegar a saída noroeste rumo à Rota 5.',
        },
      ],
      keyEncounters: [
        { pokemonId: 280, name: 'Ralts', types: ['Psychic', 'Fairy'], location: 'Rota 4', method: 'Grama Alta', levelRange: 'Nv. 8', rate: '5%–10%', beginnerTip: 'Gardevoir é agora Psíquico/Fada com Mega Evolução.', priority: 'essencial' },
        { pokemonId: 669, name: 'Flabébé', types: ['Fairy'], location: 'Rota 4', method: 'Grama Alta', levelRange: 'Nv. 6–8', rate: '30%', beginnerTip: 'Tipo Fada confiável do início ao fim.', priority: 'essencial' },
        { pokemonId: 406, name: 'Budew', types: ['Grass', 'Poison'], location: 'Rota 4', method: 'Grama Alta', levelRange: 'Nv. 8', rate: '20%', beginnerTip: 'Evolui por felicidade de dia para Roselia e depois Roserade (Shiny Stone).', priority: 'recomendado' },
        { pokemonId: 415, name: 'Combee', types: ['Bug', 'Flying'], location: 'Rota 4', method: 'Grama Alta', levelRange: 'Nv. 6–8', rate: '15%', beginnerTip: 'Apenas fêmeas evoluem para Vespiquen.', priority: 'raro' },
        { pokemonId: 4, name: 'Charmander / Bulbasaur / Squirtle', types: ['Fire'], location: 'Lumiose City (Prof. Sycamore)', method: 'Presente / Fóssil', levelRange: 'Nv. 10', rate: 'Escolha 1', beginnerTip: `Já acompanha a Mega Stone correspondente (${exclusiveZardStone} se pegar Charmander).`, priority: 'essencial' },
      ],
      gymStrategy: {
        leader: 'Viola',
        city: 'Santalune City',
        badgeName: 'Bug Badge',
        specialty: 'Inseto (Bug)',
        recommendedLevel: 12,
        acePokemon: 'Vivillon (Nv. 12)',
        teamPokemon: [
          { pokemonId: 283, name: 'Surskit', level: 10, types: ['Bug', 'Water'], moves: 'Bubble, Quick Attack, Water Sport', tip: 'Cuidado com Bubble se começou com Fennekin.' },
          { pokemonId: 666, name: 'Vivillon', level: 12, types: ['Bug', 'Flying'], moves: 'Tackle, Harden, Infestation', tip: 'Cai rápido para golpes de Fogo, Voador ou Elétrico.' },
        ],
        beginnerCounters: ['Fletchling (Peck)', 'Fennekin (Ember)', 'Pikachu (Thunder Shock)'],
        tactic: 'Ataque primeiro com Voador/Fogo/Elétrico para evitar que Vivillon acumule Infestation.',
      },
    },
    {
      id: 'xy-cap-03',
      number: '03',
      title: 'Rotas 5–7, Parfum Palace & Cyllage City (Grant)',
      regionArea: 'Rotas 5–9 → Parfum Palace → Glittering Cave → Cyllage City',
      recommendedLevelRange: 'Nv. 16–26',
      summary:
        'Explore a Rota 5, capture Honedge na Rota 6, recupere a Poké Flute no Parfum Palace para acordar Snorlax, escolha seu fóssil na Glittering Cave e vença o 2º Ginásio.',
      beginnerNote:
        'O Battle Chateau na Rota 7 fica disponível aqui — excelente lugar para upar e ganhar dinheiro ao longo do jogo inteiro.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'xy-03-route5-6',
          title: 'Passar pelas Rotas 5 e 6 até Camphrier Town',
          description:
            'Conheça Korrina e seus Lucario na Rota 5 e enfrente Tierno no caminho.',
        },
        {
          id: 'xy-03-honedge',
          title: 'Capturar Honedge na grama alta lateral da Rota 6',
          description:
            'Aegislash é um dos Pokémon mais fortes de toda a campanha em Kalos.',
        },
        {
          id: 'xy-03-palace',
          title: 'Capturar o Furfrou perdido no jardim do Parfum Palace',
          description:
            'Resolva o puzzle com Shauna para recuperar o Furfrou e assistir aos fogos na sacada.',
        },
        {
          id: 'xy-03-pokeflute',
          title: 'Receber a Poké Flute e o HM01 (Cut) no Parfum Palace',
          description:
            'Após os fogos de artifício, receba a Poké Flute e o HM01 (Cut) do nobre.',
        },
        {
          id: 'xy-03-amuletcoin',
          title: 'Pegar o Amulet Coin no Parfum Palace',
          description:
            'Explore os quartos do andar superior para recolher o Amulet Coin (dobra dinheiro de batalhas!).',
        },
        {
          id: 'xy-03-snorlax',
          title: 'Acordar e enfrentar Snorlax na ponte da Rota 7',
          description:
            'Use a Poké Flute para liberar a passagem da Rota 7 e capture Snorlax (Nv. 15) — ótimo tanque para toda a aventura.',
        },
        {
          id: 'xy-03-berry-chateau',
          title: 'Desbloquear Berry Fields e Battle Chateau',
          description:
            'Na Rota 7, conheça a plantação de berries, o Day Care e entre no Battle Chateau para ganhar o título de Baron/Baroness.',
        },
        {
          id: 'xy-03-cave-rival',
          title: 'Vencer Tierno e Trevor em dupla e cruzar a Connecting Cave',
          description:
            'Lute ao lado do rival na Rota 7 e atravesse a caverna (Zubat/Axew) até Ambrette Town.',
        },
        {
          id: 'xy-03-oldrod',
          title: 'Pegar a Old Rod no Aquarium de Ambrette Town',
          description:
            'Converse com o pescador dentro do aquário para receber a Old Rod.',
        },
        {
          id: 'xy-03-fossil',
          title: 'Expulsar a Team Flare da Glittering Cave',
          description:
            'Na Rota 9 (montado em Rhyhorn), entre na Glittering Cave e derrote os recrutas da Team Flare.',
        },
        {
          id: 'xy-03-fossil-pick',
          title: 'Escolher Jaw Fossil (Tyrunt) ou Sail Fossil (Amaura)',
          description:
            'Pegue um dos fósseis no fundo da Glittering Cave e reviva no laboratório de Ambrette Town.',
        },
        {
          id: 'xy-03-route8-coast',
          title: 'Subir a Rota 8 costeira até Cyllage City',
          description:
            'Use a Old Rod / praias para capturar Inkay e Bagon/Absol no trajeto até Cyllage City.',
        },
        {
          id: 'xy-03-bike',
          title: 'Pegar a bicicleta grátis em Cyllage City',
          description:
            'Visite a loja de bicicletas de Cyllage para ganhar sua Bike gratuitamente.',
        },
        {
          id: 'xy-03-grant',
          title: 'Derrotar Grant no Cyllage Gym',
          description:
            'Escale as paredes rochosas do ginásio para conquistar a Cliff Badge e o TM39 (Rock Tomb).',
        },
      ],
      keyEncounters: [
        { pokemonId: 679, name: 'Honedge', types: ['Steel', 'Ghost'], location: 'Rota 6', method: 'Grama Alta', levelRange: 'Nv. 11–12', rate: '20%', beginnerTip: 'Aegislash é um dos Pokémon mais fortes de toda a geração.', priority: 'essencial' },
        { pokemonId: 143, name: 'Snorlax', types: ['Normal'], location: 'Ponte da Rota 7', method: 'Estático / Lendário', levelRange: 'Nv. 15', rate: '1x', beginnerTip: 'Tanque fantástico com Yawn e Body Slam.', priority: 'essencial' },
        { pokemonId: 610, name: 'Axew', types: ['Dragon'], location: 'Connecting Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 14–15', rate: '10%', beginnerTip: 'Haxorus tem Attack físico altíssimo!', priority: 'recomendado' },
        { pokemonId: 371, name: 'Bagon', types: ['Dragon'], location: 'Rota 8 (grama superior)', method: 'Grama Alta', levelRange: 'Nv. 13–15', rate: '5%', beginnerTip: 'Raro, mas vira o pseudo-lendário Salamence.', priority: 'raro' },
        { pokemonId: 686, name: 'Inkay', types: ['Dark', 'Psychic'], location: 'Rota 8', method: 'Grama Alta', levelRange: 'Nv. 14–16', rate: '20%', beginnerTip: 'Evolui para Malamar virando o console de cabeça para baixo no Nv. 30!', priority: 'recomendado' },
        { pokemonId: exclusiveFairy.id, name: exclusiveFairy.name, types: exclusiveFairy.types, location: 'Rota 7', method: 'Grama Alta', levelRange: 'Nv. 14', rate: '14%', beginnerTip: isY ? 'Exclusivo de Y.' : 'Exclusivo de X.', priority: 'raro' },
        { pokemonId: 696, name: 'Tyrunt / Amaura', types: ['Rock', 'Dragon'], location: 'Glittering Cave (Fóssil)', method: 'Presente / Fóssil', levelRange: 'Nv. 20', rate: 'Escolha 1', beginnerTip: 'Reviva em Ambrette Town.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Grant',
        city: 'Cyllage City',
        badgeName: 'Cliff Badge',
        specialty: 'Pedra (Rock)',
        recommendedLevel: 25,
        acePokemon: 'Tyrunt (Nv. 25)',
        teamPokemon: [
          { pokemonId: 698, name: 'Amaura', level: 25, types: ['Rock', 'Ice'], moves: 'Take Down, Thunder Wave, Rock Tomb, Aurora Beam', tip: 'Fraqueza 4x a Lutador e Aço (Honedge/Lucario/Bulbasaur).' },
          { pokemonId: 696, name: 'Tyrunt', level: 25, types: ['Rock', 'Dragon'], moves: 'Stomp, Bite, Rock Tomb, Charm', tip: 'Fraco a Fada, Gelo, Lutador, Terra e Aço.' },
        ],
        beginnerCounters: ['Chespin/Quilladin (Needle Arm)', 'Froakie/Frogadier (Water Pulse)', 'Honedge', 'Flabébé'],
        tactic: 'Use golpes Lutador ou Aço em Amaura (4x) e Fada/Água/Lutador em Tyrunt.',
      },
    },
    {
      id: 'xy-cap-04',
      number: '04',
      title: '3º Ginásio: Shalour City & Mega Evolução (Korrina)',
      regionArea: 'Rota 10 → Geosenge Town → Reflection Cave → Shalour City',
      recommendedLevelRange: 'Nv. 26–33',
      summary:
        'Passe pelos menires da Rota 10, atravesse a Reflection Cave, derrote Korrina no ginásio e suba a Tower of Mastery para receber o Mega Ring e um Lucario com Lucarionite!',
      beginnerNote:
        'Em Geosenge Town já é possível ver o misterioso monumento de pedras associado ao passado de Kalos. Na Reflection Cave, pegue a Alakazite apenas no pós-game (após upgrade do Mega Ring).',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'xy-04-route10',
          title: 'Atravessar a Rota 10 e Geosenge Town',
          description:
            `Capture Hawlucha, Eevee, Sigilyph e ${exclusiveR10.name} na Rota 10 e siga até Geosenge Town. Aproveite para enfrentar o recruta da Team Flare a oeste.`,
        },
        {
          id: 'xy-04-route11',
          title: 'Explorar a Rota 11 e Mirror Cave',
          description:
            'Pegue a Thunder Stone na Rota 11, capture Tyrunt/Staravia/Stunky e entre na Reflection Cave ao leste.',
        },
        {
          id: 'xy-04-reflection',
          title: 'Cruzar a Reflection Cave',
          description:
            `Use os reflexos nos espelhos para enxergar treinadores e itens ocultos até alcançar Shalour City. Captura destaque: ${exclusiveStone.name} e Roggenrola.`,
        },
        {
          id: 'xy-04-shalour-rival',
          title: 'Enfrentar Calem/Serena antes do ginásio',
          description:
            'Passe na Tower of Mastery para conhecer Gurkinn, o avô de Korrina, e vença a batalha rápida contra seu rival.',
        },
        {
          id: 'xy-04-korrina-gym',
          title: 'Derrotar Korrina no Shalour Gym',
          description:
            'Vença a líder Lutadora usando golpes Psíquicos, Fada ou Voadores para receber a Rumble Badge e o TM98 (Power-Up Punch).',
        },
        {
          id: 'xy-04-tower',
          title: 'Receber o Mega Ring e Lucario na Tower of Mastery',
          description:
            'Suba até o topo da torre, enfrente Korrina com Mega Lucario e receba o seu próprio Lucario segurando Lucarionite!',
        },
      ],
      keyEncounters: [
        { pokemonId: 701, name: 'Hawlucha', types: ['Fighting', 'Flying'], location: 'Rota 10', method: 'Grama Alta', levelRange: 'Nv. 19–21', rate: '15%', beginnerTip: 'Ótimo contra Korrina e muito rápido.', priority: 'essencial' },
        { pokemonId: 133, name: 'Eevee', types: ['Normal'], location: 'Rota 10 (flores)', method: 'Grama Alta', levelRange: 'Nv. 19–21', rate: '5%–20%', beginnerTip: 'Evolua para Sylveon (golpe Fada + amizade no Pokémon-Amie)!', priority: 'essencial' },
        { pokemonId: 448, name: 'Lucario', types: ['Fighting', 'Steel'], location: 'Tower of Mastery', method: 'Presente / Fóssil', levelRange: 'Nv. 32', rate: '1x', beginnerTip: 'Já vem com Lucarionite pronta para Mega Evoluir!', priority: 'essencial' },
        { pokemonId: exclusiveR10.id, name: exclusiveR10.name, types: exclusiveR10.types, location: 'Rota 10', method: 'Grama Alta', levelRange: 'Nv. 19–21', rate: '10%', beginnerTip: isY ? 'Exclusivo de Y.' : 'Exclusivo de X.', priority: 'raro' },
        { pokemonId: exclusiveStone.id, name: exclusiveStone.name, types: exclusiveStone.types, location: 'Reflection Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 21–23', rate: '10%', beginnerTip: isY ? 'Sableye/Mawile — ótimo contra Korrina!' : 'Imune a Lutador!', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Korrina',
        city: 'Shalour City',
        badgeName: 'Rumble Badge',
        specialty: 'Lutador (Fighting)',
        recommendedLevel: 32,
        acePokemon: 'Hawlucha (Nv. 32)',
        teamPokemon: [
          { pokemonId: 619, name: 'Mienfoo', level: 29, types: ['Fighting'], moves: 'Fake Out, Force Palm, Power-Up Punch', tip: 'Fraco a Voador, Psíquico e Fada.' },
          { pokemonId: 67, name: 'Machoke', level: 28, types: ['Fighting'], moves: 'Leer, Rock Tomb, Power-Up Punch', tip: 'Cuidado com Rock Tomb contra tipos Voador.' },
          { pokemonId: 701, name: 'Hawlucha', level: 32, types: ['Fighting', 'Flying'], moves: 'Flying Press, Hone Claws, Power-Up Punch', tip: 'Elétrico, Gelo, Fada e Psíquico derrubam rápido.' },
        ],
        beginnerCounters: ['Talonflame', 'Braixen/Delphox', 'Ralts/Kirlia/Gardevoir', 'Honedge'],
        tactic: 'Honedge é totalmente imune aos golpes Lutadores de Korrina (só cuidado com Rock Tomb).',
      },
    },
    {
      id: 'xy-cap-05',
      number: '05',
      title: '4º Ginásio: Coumarine City (Ramos)',
      regionArea: 'Rota 12 → Azure Bay → Coumarine City',
      recommendedLevelRange: 'Nv. 32–36',
      summary:
        'Receba um Lapras gratuito na saída da Rota 12, pegue o HM03 (Surf), explore Azure Bay, monte no Skiddo pelo rancho e vença o veterano Ramos no ginásio de Planta.',
      beginnerNote:
        'Em Coumarine City visite a estação de monotrilho para pegar o HM02 (Fly) com o Prof. Sycamore e a Good Rod no cais!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'xy-05-lapras',
          title: 'Receber Lapras na Rota 12',
          description:
            'Logo após o portão leste de Shalour City, um criador presenteia você com um Lapras (Nv. 30).',
        },
        {
          id: 'xy-05-surf',
          title: 'Receber o HM03 (Surf) de Calem/Serena',
          description:
            'Na Rota 12, receba o HM03 (Surf) do seu rival.',
        },
        {
          id: 'xy-05-azure',
          title: 'Explorar Azure Bay (Ampharosite + capturas)',
          description:
            'Use Surf ao norte da Rota 12 para falar com o velho que entrega a Ampharosite e capturar Slowpoke/Mantyke.',
        },
        {
          id: 'xy-05-coumarine-fly',
          title: 'Receber o HM02 (Fly) com Prof. Sycamore',
          description:
            'Fale com Sycamore perto da estação de monotrilho em Coumarine City.',
        },
        {
          id: 'xy-05-goodrod',
          title: 'Pegar a Good Rod no cais de Coumarine City',
          description:
            'Converse com o pescador na parte litorânea de Coumarine para receber a Good Rod.',
        },
        {
          id: 'xy-05-ramos',
          title: 'Derrotar Ramos no Coumarine Gym',
          description:
            'Use as cordas na grande árvore do ginásio até enfrentar Ramos e ganhar a Plant Badge e o TM86 (Grass Knot).',
        },
      ],
      keyEncounters: [
        { pokemonId: 131, name: 'Lapras', types: ['Water', 'Ice'], location: 'Rota 12 (presente)', method: 'Presente / Fóssil', levelRange: 'Nv. 30', rate: '1x', beginnerTip: 'Ótimo surfista e aprende Ice Beam.', priority: 'essencial' },
        { pokemonId: exclusiveFish.id, name: exclusiveFish.name, types: exclusiveFish.types, location: 'Cyllage / Ambrette (Good Rod)', method: 'Good Rod', levelRange: 'Nv. 25', rate: '35%', beginnerTip: isY ? 'Exclusivo de Y.' : 'Exclusivo de X.', priority: 'raro' },
        { pokemonId: 79, name: 'Slowpoke', types: ['Water', 'Psychic'], location: 'Rota 12 / Azure Bay', method: 'Surf', levelRange: 'Nv. 25–27', rate: '25%', beginnerTip: 'Ótimo tanque defensivo.', priority: 'recomendado' },
        { pokemonId: 214, name: exclusivePinsir.name, types: exclusivePinsir.types, location: 'Rota 12', method: 'Grama Alta', levelRange: 'Nv. 25–26', rate: '5%–10%', beginnerTip: isY ? 'Heracross (exclusivo de Y) tem Mega!' : 'Pinsir (exclusivo de X) tem Mega!', priority: 'raro' },
        { pokemonId: 672, name: 'Skiddo', types: ['Grass'], location: 'Rota 5 / Rota 12', method: 'Grama Alta', levelRange: 'Nv. 25–26', rate: '20%', beginnerTip: 'Evolui para o resistente Gogoat.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Ramos',
        city: 'Coumarine City',
        badgeName: 'Plant Badge',
        specialty: 'Planta (Grass)',
        recommendedLevel: 34,
        acePokemon: 'Gogoat (Nv. 34)',
        teamPokemon: [
          { pokemonId: 189, name: 'Jumpluff', level: 30, types: ['Grass', 'Flying'], moves: 'Leech Seed, Acrobatics, Grass Knot', tip: 'Fraqueza 4x a Gelo!' },
          { pokemonId: 70, name: 'Weepinbell', level: 31, types: ['Grass', 'Poison'], moves: 'Gastro Acid, Grass Knot, Acid', tip: 'Fogo, Voador e Psíquico vencem com facilidade.' },
          { pokemonId: 673, name: 'Gogoat', level: 34, types: ['Grass'], moves: 'Take Down, Bulldoze, Grass Knot', tip: 'Cuidado com Bulldoze se usar Fogo/Veneno.' },
        ],
        beginnerCounters: ['Talonflame', 'Charizard', 'Delphox', 'Lapras (Ice Beam/Aurora Beam)'],
        tactic: 'Voadores e Gelo atravessam o time inteiro de Ramos sem sofrer muito dano.',
      },
    },
    {
      id: 'xy-cap-06',
      number: '06',
      title: 'Usina de Kalos & 5º Ginásio: Lumiose City (Clemont)',
      regionArea: 'Rota 13 → Kalos Power Plant → Lumiose City',
      recommendedLevelRange: 'Nv. 35–40',
      summary:
        'Expulse a Team Flare da Usina de Kalos para restaurar a energia da metade norte de Lumiose City, suba a Prism Tower respondendo às perguntas de Bonnie e vença Clemont!',
      beginnerNote:
        'Na areia da Rota 13 você pode capturar Gible, Trapinch e Dugtrio — excelentes contra o ginásio de Clemont.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'xy-06-pass',
          title: 'Encontrar o Power Plant Pass na Rota 13',
          description:
            'Derrote o recruta da Team Flare no deserto e use o Dowsing Machine na pedra grande indicada para achar o passe de entrada da usina.',
        },
        {
          id: 'xy-06-powerplant',
          title: 'Derrotar a Team Flare na Kalos Power Plant',
          description:
            'Expulse os recrutas, a cientista Aliana e o administrador para restaurar a energia de Lumiose City e receber o Flame Charge (TM43).',
        },
        {
          id: 'xy-06-north-lumiose',
          title: 'Explorar a metade norte de Lumiose City',
          description:
            'Agora aberta: visite o Stone Emporium (Mega Stones de Kanto), o Hotel Richissime e a boutique chique.',
        },
        {
          id: 'xy-06-prism',
          title: 'Responder ao quiz na Prism Tower e vencer Clemont',
          description:
            'Suba os andares da torre acertando as silhuetas de Bonnie até o líder Elétrico Clemont para conquistar a Voltage Badge e o TM24 (Thunderbolt).',
        },
      ],
      keyEncounters: [
        { pokemonId: 443, name: 'Gible', types: ['Dragon', 'Ground'], location: 'Rota 13 (areia)', method: 'Grama Alta', levelRange: 'Nv. 26–28', rate: '20%', beginnerTip: 'Garchomp destrói o ginásio de Clemont!', priority: 'essencial' },
        { pokemonId: 328, name: 'Trapinch', types: ['Ground'], location: 'Rota 13 (areia)', method: 'Grama Alta', levelRange: 'Nv. 27–28', rate: '25%', beginnerTip: 'Evolui para Flygon (Terra/Dragão).', priority: 'recomendado' },
        { pokemonId: 51, name: 'Dugtrio', types: ['Ground'], location: 'Rota 13 (areia)', method: 'Grama Alta', levelRange: 'Nv. 26–28', rate: '20%', beginnerTip: 'Velocidade altíssima para anular Clemont.', priority: 'recomendado' },
        { pokemonId: 218, name: 'Slugma', types: ['Fire'], location: 'Rota 13', method: 'Rock Smash', levelRange: 'Nv. 26–28', rate: '15%', beginnerTip: 'Flame Body ajuda a chocar ovos duas vezes mais rápido!', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Clemont',
        city: 'Lumiose City',
        badgeName: 'Voltage Badge',
        specialty: 'Elétrico (Electric)',
        recommendedLevel: 37,
        acePokemon: 'Heliolisk (Nv. 37)',
        teamPokemon: [
          { pokemonId: 587, name: 'Emolga', level: 35, types: ['Electric', 'Flying'], moves: 'Quick Attack, Aerial Ace, Volt Switch', tip: 'Imune a Terra! Use Pedra ou Gelo.' },
          { pokemonId: 82, name: 'Magneton', level: 35, types: ['Electric', 'Steel'], moves: 'Electric Terrain, Mirror Shot, Thunderbolt', tip: 'Fraqueza 4x a Terra.' },
          { pokemonId: 695, name: 'Heliolisk', level: 37, types: ['Electric', 'Normal'], moves: 'Quick Attack, Grass Knot, Thunderbolt', tip: 'Fraco a Terra e Lutador.' },
        ],
        beginnerCounters: ['Gabite/Garchomp', 'Diggersby', 'Lucario', 'Nidoking/Nidoqueen'],
        tactic: 'Um Pokémon de Terra anula quase todos os ataques de Magneton e Heliolisk; use Pedra/Gelo em Emolga.',
      },
    },
    {
      id: 'xy-cap-07',
      number: '07',
      title: '6º Ginásio: Laverre City & Poké Ball Factory (Valerie)',
      regionArea: 'Rota 14 → Laverre City → Poké Ball Factory',
      recommendedLevelRange: 'Nv. 38–44',
      summary:
        'Atravesse o pântano da Rota 14 (lar de Goomy!), vença a primeira líder de ginásio do tipo Fada da história e liberte a Poké Ball Factory das mãos da Team Flare.',
      beginnerNote:
        'Na Poké Ball Factory você recebe uma Master Ball (e um Big Nugget). Guarde a Master Ball para Mewtwo ou o pássaro errante!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'xy-07-route14',
          title: 'Atravessar a Rota 14 e a casa mal-assombrada',
          description:
            'Explore o pântano em busca de Goomy (evolui para Goodra apenas com chuva no Nv. 50!), Haunter e Quagsire. Pegue também o TM61 (Will-O-Wisp).',
        },
        {
          id: 'xy-07-valerie',
          title: 'Derrotar Valerie no Laverre Gym',
          description:
            'Use os teleportadores da casa de bonecas para desafiar Valerie e receber a Fairy Badge e o TM99 (Dazzling Gleam).',
        },
        {
          id: 'xy-07-gengarite',
          title: 'Pegar a Gengarite em Laverre City',
          description:
            'Converse com a Hex Maniac perto do acesso norte de Laverre City para ganhar a Gengarite gratuitamente!',
        },
        {
          id: 'xy-07-factory',
          title: 'Libertar a Poké Ball Factory (Celosia e Bryony)',
          description:
            'Siga ao norte de Laverre City e vença as cientistas em batalha dupla ao lado do rival.',
        },
        {
          id: 'xy-07-masterball',
          title: 'Pegar a Master Ball com o presidente da Factory',
          description:
            'Após expulsar a Team Flare, fale com o presidente da Poké Ball Factory para escolher entre Master Ball e Big Nugget (escolha Master Ball!).',
        },
      ],
      keyEncounters: [
        { pokemonId: 704, name: 'Goomy', types: ['Dragon'], location: 'Rota 14', method: 'Grama Alta', levelRange: 'Nv. 30–32', rate: '15%', beginnerTip: 'Evolui para Sliggoo (Nv. 40) e Goodra (Nv. 50 na chuva!).', priority: 'essencial' },
        { pokemonId: 93, name: 'Haunter', types: ['Ghost', 'Poison'], location: 'Rota 14', method: 'Grama Alta', levelRange: 'Nv. 30–32', rate: '20%', beginnerTip: 'Use com a Gengarite obtida em Laverre City!', priority: 'recomendado' },
        { pokemonId: 195, name: 'Quagsire', types: ['Water', 'Ground'], location: 'Rota 14', method: 'Surf', levelRange: 'Nv. 30–32', rate: '30%', beginnerTip: 'Excelente muralha Água/Terra.', priority: 'recomendado' },
        { pokemonId: 618, name: 'Stunfisk', types: ['Ground', 'Electric'], location: 'Rota 14 (lagoa)', method: 'Surf', levelRange: 'Nv. 30–32', rate: '20%', beginnerTip: 'Única combinação Terra/Elétrico.', priority: 'raro' },
      ],
      gymStrategy: {
        leader: 'Valerie',
        city: 'Laverre City',
        badgeName: 'Fairy Badge',
        specialty: 'Fada (Fairy)',
        recommendedLevel: 42,
        acePokemon: 'Sylveon (Nv. 42)',
        teamPokemon: [
          { pokemonId: 303, name: 'Mawile', level: 38, types: ['Steel', 'Fairy'], moves: 'Crunch, Iron Defense, Feint Attack', tip: 'Fraco a Fogo e Terra.' },
          { pokemonId: 122, name: 'Mr. Mime', level: 39, types: ['Psychic', 'Fairy'], moves: 'Light Screen, Reflect, Dazzling Gleam', tip: 'Fraco a Veneno, Fantasma e Aço.' },
          { pokemonId: 700, name: 'Sylveon', level: 42, types: ['Fairy'], moves: 'Swift, Charm, Dazzling Gleam', tip: 'Ataques físicos de Aço ou Veneno derrubam rapidamente.' },
        ],
        beginnerCounters: ['Aegislash', 'Lucario (Flash Cannon/Meteor)', 'Venusaur (Sludge Bomb)', 'Talonflame'],
        tactic: 'Evite Dragões, Lutadores e Noturnos; prefira golpes de Aço e Veneno físicos.',
      },
    },
    {
      id: 'xy-cap-08',
      number: '08',
      title: 'Frost Cavern, 7º Ginásio (Olympia) & Team Flare HQ',
      regionArea: 'Rotas 15–17 → Frost Cavern → Anistar City → Lumiose → Geosenge',
      recommendedLevelRange: 'Nv. 44–52',
      summary:
        'Salve o Abomasnow na Frost Cavern, derrote Olympia em Anistar City, invada os Lysandre Labs em Lumiose e impeça a arma suprema em Geosenge Town — capturando o lendário da capa!',
      beginnerNote:
        `A captura de ${mascotName} é obrigatória para avançar na história. Salve antes se quiser buscar uma Nature específica! Não perca a Super Rod na Rota 16!`,
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'xy-08-r15-hotel',
          title: 'Explorar a Rota 15 e o Lost Hotel',
          description:
            'Capture Klefki, Pawniard e Litwick (ou Rotom nas lixeiras às terças!).',
        },
        {
          id: 'xy-08-superrod',
          title: 'Pegar a Super Rod na cabana da Rota 16',
          description:
            'Visite a casa do pescador na Rota 16 para receber a Super Rod.',
        },
        {
          id: 'xy-08-frost',
          title: 'Salvar Abomasnow na Frost Cavern',
          description:
            'Expulse Mable e a Team Flare da caverna gelada ao norte de Dendemille Town para ganhar a Abomasite. Capture Sneasel/Bergmite/Cryogonal!',
        },
        {
          id: 'xy-08-r17',
          title: 'Atravessar a Rota 17 montado em Mamoswine',
          description:
            'Use Mamoswine para quebrar as rochas de gelo até Anistar City (capture Delibird, Snover e Abomasnow).',
        },
        {
          id: 'xy-08-olympia',
          title: 'Derrotar Olympia no Anistar Gym',
          description:
            'Percorra o labirinto cósmico do ginásio Psíquico para obter a Psychic Badge e o TM04 (Calm Mind).',
        },
        {
          id: 'xy-08-labs',
          title: 'Invadir os Lysandre Labs (Lumiose City)',
          description:
            'Entre no Lysandre Café (Magenta Plaza), derrote os cientistas, encontre AZ e obtenha o Elevator Key.',
        },
        {
          id: 'xy-08-hq',
          title: `Invadir o QG em Geosenge e capturar ${mascotName} (Nv. 50)`,
          description:
            `Batalhe pela base subterrânea em Geosenge Town e capture ${mascotName} no núcleo da arma suprema.`,
        },
        {
          id: 'xy-08-lysandre-final',
          title: 'Derrotar Lysandre (Mega Gyarados) no QG de Geosenge',
          description:
            `Logo após capturar ${mascotName}, vença a batalha final contra Lysandre para encerrar a arma suprema.`,
        },
      ],
      keyEncounters: [
        { pokemonId: mascotId, name: mascotName, types: mascotTypes, location: 'Team Flare Secret HQ', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x (história)', beginnerTip: `Lendário exclusivo da capa de Pokémon ${isY ? 'Y' : 'X'}.`, priority: 'lendario' },
        { pokemonId: 707, name: 'Klefki', types: ['Steel', 'Fairy'], location: 'Rotas 15–16 / Lost Hotel', method: 'Grama Alta', levelRange: 'Nv. 35–37', rate: '15%', beginnerTip: 'Ótimo suporte defensivo com Prankster.', priority: 'essencial' },
        { pokemonId: 607, name: 'Litwick', types: ['Ghost', 'Fire'], location: 'Lost Hotel', method: 'Grama Alta', levelRange: 'Nv. 35–36', rate: '15%', beginnerTip: 'Evolui para Chandelure (Dusk Stone).', priority: 'essencial' },
        { pokemonId: 215, name: 'Sneasel', types: ['Dark', 'Ice'], location: 'Frost Cavern / Rota 17', method: 'Caverna / Subsolo', levelRange: 'Nv. 39–41', rate: '20%', beginnerTip: 'Weavile é ótimo contra Drasna e Diantha!', priority: 'essencial' },
        { pokemonId: 712, name: 'Bergmite', types: ['Ice'], location: 'Frost Cavern', method: 'Caverna / Subsolo', levelRange: 'Nv. 38–40', rate: '20%', beginnerTip: 'Evolui para Avalugg.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Olympia',
        city: 'Anistar City',
        badgeName: 'Psychic Badge',
        specialty: 'Psíquico (Psychic)',
        recommendedLevel: 48,
        acePokemon: 'Meowstic (Nv. 48)',
        teamPokemon: [
          { pokemonId: 561, name: 'Sigilyph', level: 44, types: ['Psychic', 'Flying'], moves: 'Air Slash, Psychic, Light Screen', tip: 'Fraco a Pedra, Gelo, Elétrico, Fantasma e Noturno.' },
          { pokemonId: 199, name: 'Slowking', level: 45, types: ['Water', 'Psychic'], moves: 'Power Gem, Yawn, Psychic', tip: 'Fraco a Planta, Elétrico, Inseto, Fantasma e Noturno.' },
          { pokemonId: 678, name: 'Meowstic', level: 48, types: ['Psychic'], moves: 'Fake Out, Shadow Ball, Psychic', tip: 'Noturno e Fantasma resolvem facilmente.' },
        ],
        beginnerCounters: ['Greninja (Dark Pulse)', 'Aegislash (Shadow Claw)', 'Yveltal / Zoroark', 'Sneasel'],
        tactic: 'Um bom Pokémon Noturno ou Fantasma derruba toda a equipe de Olympia.',
      },
    },
    {
      id: 'xy-cap-09',
      number: '09',
      title: 'Rotas 18–20, Pokémon Village & Terminus Cave',
      regionArea: 'Rota 18 → Couriway Town → Rota 19 → Snowbelle City → Winding Woods',
      recommendedLevelRange: 'Nv. 48–56',
      summary:
        'Explore o lado leste de Kalos, conheça a Inverse Battle House na Rota 18, vença Shauna/Tierno/Trevor na Rota 19, atravesse os Winding Woods até a Pokémon Village e traga Wulfric de volta ao ginásio.',
      beginnerNote:
        'Não perca Ditto e Zoroark na Pokémon Village! Também há um Banettite na Câmara de Lixo de Pokémon Village às quintas-feiras.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'xy-09-r18',
          title: 'Passar pela Rota 18 e Couriway Town',
          description:
            'Conheça a entrada da Terminus Cave (Zygarde só libera no pós-game), teste a Inverse Battle House e colete o TM01/TM19 nas trilhas.',
        },
        {
          id: 'xy-09-r19',
          title: 'Vencer os amigos na ponte da Rota 19',
          description:
            'Batalhe em sequência contra Shauna, Tierno e Trevor antes de entrar na gélida Snowbelle City.',
        },
        {
          id: 'xy-09-woods',
          title: 'Cruzar o labirinto dos Winding Woods',
          description:
            'Siga os troncos corretos até sair na Pokémon Village (capture Trevenant/Noctowl/Gothorita!).',
        },
        {
          id: 'xy-09-village',
          title: 'Encontrar Wulfric na Pokémon Village',
          description:
            'Converse com o 8º líder para convencê-lo a retornar a Snowbelle City e aproveite para capturar Ditto e Zoroark.',
        },
      ],
      keyEncounters: [
        { pokemonId: 132, name: 'Ditto', types: ['Normal'], location: 'Pokémon Village', method: 'Grama Alta', levelRange: 'Nv. 48–50', rate: '15%', beginnerTip: 'Essencial para breeding em Kalos.', priority: 'essencial' },
        { pokemonId: 571, name: 'Zoroark', types: ['Dark'], location: 'Pokémon Village', method: 'Grama Alta', levelRange: 'Nv. 48–50', rate: '15%', beginnerTip: 'Excelente ilusionista Sombrio contra Olympia/Diantha.', priority: 'recomendado' },
        { pokemonId: 709, name: 'Trevenant', types: ['Ghost', 'Grass'], location: 'Rota 20 (Winding Woods)', method: 'Grama Alta', levelRange: 'Nv. 47–49', rate: '10%', beginnerTip: 'Ótimo tipo Planta/Fantasma.', priority: 'recomendado' },
        { pokemonId: 28, name: 'Sandslash', types: ['Ground'], location: 'Rota 18 / Terminus Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 44–46', rate: '20%', beginnerTip: 'Bom atacante físico de Terra.', priority: 'recomendado' },
        { pokemonId: 306, name: exclusiveBird === 'Staryu' ? 'Lairon' : 'Pupitar', types: exclusiveBird === 'Staryu' ? ['Steel', 'Rock'] : ['Rock', 'Ground'], location: 'Terminus Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 45–47', rate: '10%', beginnerTip: 'Evolui para Aggron (X) ou Tyranitar (Y)!', priority: 'raro' },
      ],
    },
    {
      id: 'xy-cap-10',
      number: '10',
      title: '8º Ginásio: Snowbelle City (Wulfric)',
      regionArea: 'Snowbelle City',
      recommendedLevelRange: 'Nv. 55–59',
      summary:
        'Enfrente o líder Wulfric no ginásio gelado de Snowbelle City para completar as 8 insígnias de Kalos e liberar o acesso à Victory Road!',
      beginnerNote:
        'Golpes de Fogo e Lutador varrem toda a equipe de Wulfric — mas atenção a Freeze-Dry de Cryogonal contra tipo Água!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'xy-10-move-deleter',
          title: 'Visitar o Move Deleter e Move Reminder (opcional)',
          description:
            'Em Dendemille Town (um pouco antes) você pode relembrar golpes com Heart Scales — útil antes de enfrentar Wulfric e a Liga!',
        },
        {
          id: 'xy-10-puzzle',
          title: 'Resolver o puzzle de plataformas giratórias',
          description:
            'Pise nos botões coloridos para alinhar os corredores de gelo até chegar ao centro do ginásio.',
        },
        {
          id: 'xy-10-wulfric',
          title: 'Derrotar Wulfric no Snowbelle Gym',
          description:
            'Conquiste a Iceberg Badge e o TM13 (Ice Beam) para seguir à Rota 21.',
        },
      ],
      keyEncounters: [
        { pokemonId: 459, name: 'Snover', types: ['Grass', 'Ice'], location: 'Rota 17', method: 'Grama Alta', levelRange: 'Nv. 39–41', rate: '25%', beginnerTip: 'Combina bem com a Abomasite obtida na Frost Cavern.', priority: 'recomendado' },
        { pokemonId: 221, name: 'Piloswine', types: ['Ice', 'Ground'], location: 'Frost Cavern', method: 'Caverna / Subsolo', levelRange: 'Nv. 39–41', rate: '15%', beginnerTip: 'Evolui para Mamoswine aprendendo Ancient Power!', priority: 'essencial' },
        { pokemonId: 615, name: 'Cryogonal', types: ['Ice'], location: 'Frost Cavern', method: 'Caverna / Subsolo', levelRange: 'Nv. 39–41', rate: '10%', beginnerTip: 'Muito rápido com Freeze-Dry.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Wulfric',
        city: 'Snowbelle City',
        badgeName: 'Iceberg Badge',
        specialty: 'Gelo (Ice)',
        recommendedLevel: 59,
        acePokemon: 'Avalugg (Nv. 59)',
        teamPokemon: [
          { pokemonId: 460, name: 'Abomasnow', level: 56, types: ['Grass', 'Ice'], moves: 'Wood Hammer, Ice Shard, Energy Ball', tip: 'Fraqueza 4x a Fogo!' },
          { pokemonId: 615, name: 'Cryogonal', level: 55, types: ['Ice'], moves: 'Confuse Ray, Slash, Freeze-Dry, Flash Cannon', tip: 'Baixa defesa física; golpes Lutador/Fogo derrubam.' },
          { pokemonId: 713, name: 'Avalugg', level: 59, types: ['Ice'], moves: 'Avalanche, Crunch, Gyro Ball, Curse', tip: 'Defesa física altíssima; ataque pelo lado Especial (Flamethrower/Aura Sphere)!' },
        ],
        beginnerCounters: ['Delphox', 'Charizard', 'Talonflame', 'Lucario (Aura Sphere)'],
        tactic: 'Ataques especiais de Fogo e Lutador são imbatíveis contra Avalugg.',
      },
    },
    {
      id: 'xy-cap-11',
      number: '11',
      title: 'Victory Road & Liga Pokémon (Diantha)',
      regionArea: 'Rotas 21–22 → Victory Road → Pokémon League',
      recommendedLevelRange: 'Nv. 60–68',
      summary:
        'Atravesse a longa Victory Road (com direito a revanche do rival), enfrente Malva, Siebold, Wikstrom e Drasna em qualquer ordem e supere a Campeã Diantha e sua Mega Gardevoir!',
      beginnerNote:
        'Antes da Liga, abasteça-se de Full Restores e Revives. Todos os membros da Elite Four possuem 4 Pokémon (Nv. 63–65).',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'xy-11-r21',
          title: 'Explorar a Rota 21 e Rota 22 (Draco Meteor)',
          description:
            'Use Surf/Waterfall para achar o tutor de Draco Meteor na Rota 21 e capture Dratini/Scyther/Altaria!',
        },
        {
          id: 'xy-11-vr',
          title: 'Atravessar a Victory Road (TM02 e TM03)',
          description:
            'Leve Surf, Strength e Rock Smash e colete TM02 (Dragon Claw) e TM03 (Psyshock).',
        },
        {
          id: 'xy-11-vr-rival',
          title: 'Derrotar Calem/Serena na Victory Road',
          description:
            'No meio da travessia da Victory Road, vença a revanche contra seu rival.',
        },
        {
          id: 'xy-11-e4',
          title: 'Derrotar Malva (Fogo)',
          description:
            'Use golpes de Água ou Terra contra a integrante de Fogo da Elite Four.',
        },
        {
          id: 'xy-11-e4-siebold',
          title: 'Derrotar Siebold (Água)',
          description:
            'Use golpes Elétricos ou Planta contra o integrante de Água da Elite Four.',
        },
        {
          id: 'xy-11-e4-wikstrom',
          title: 'Derrotar Wikstrom (Aço)',
          description:
            'Use golpes de Fogo, Lutador ou Terra contra o integrante de Aço.',
        },
        {
          id: 'xy-11-e4-drasna',
          title: 'Derrotar Drasna (Dragão)',
          description:
            'Use golpes de Gelo ou Fada contra a integrante de Dragão.',
        },
        {
          id: 'xy-11-diantha',
          title: 'Derrotar a Campeã Diantha e entrar no Hall of Fame',
          description:
            'Supere Hawlucha, Tyrantrum, Aurorus, Gourgeist, Goodra e Mega Gardevoir (Nv. 68)!',
        },
      ],
      keyEncounters: [
        { pokemonId: 714, name: 'Noibat', types: ['Flying', 'Dragon'], location: 'Victory Road', method: 'Caverna / Subsolo', levelRange: 'Nv. 44–59', rate: '20%', beginnerTip: 'Evolui para o veloz Noivern no Nv. 48.', priority: 'recomendado' },
        { pokemonId: 635, name: 'Hydreigon', types: ['Dark', 'Dragon'], location: 'Victory Road (sombras)', method: 'Caverna / Subsolo', levelRange: 'Nv. 59', rate: '5%', beginnerTip: 'Excelente contra Drasna e Diantha (cuidado com Fada!).', priority: 'raro' },
        { pokemonId: 147, name: 'Dratini', types: ['Dragon'], location: 'Rota 21', method: 'Good Rod', levelRange: 'Nv. 40', rate: '15%', beginnerTip: 'Dragonite é fortíssimo no pós-game.', priority: 'raro' },
        { pokemonId: 123, name: 'Scyther', types: ['Bug', 'Flying'], location: 'Rota 21', method: 'Grama Alta', levelRange: 'Nv. 50–52', rate: '10%', beginnerTip: 'Evolui para Scizor (com Mega Stone pós-game!).', priority: 'recomendado' },
      ],
    },
    {
      id: 'xy-cap-12',
      number: '12',
      title: 'Pós-Game: Kiloude City, Rival & Upgrade do Mega Ring',
      regionArea: 'Lumiose Station → Kiloude City → Anistar City',
      recommendedLevelRange: 'Nv. 66–72',
      summary:
        'Receba o National Pokédex e o TMV Pass com o Prof. Sycamore, viaje para Kiloude City, faça ao menos uma batalha no Battle Maison, derrote o rival pela Absolite e atualize seu Mega Ring em Anistar!',
      beginnerNote:
        'Com o Mega Ring atualizado, as Mega Stones escondidas passam a brilhar pelo mapa todos os dias entre 20:00 e 20:59!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'xy-12-kiloude',
          title: 'Pegar o TMV Pass em Lumiose e ir a Kiloude City',
          description:
            'O Prof. Sycamore entrega o passe de trem em Lumiose Station e expande sua Pokédex.',
        },
        {
          id: 'xy-12-safari',
          title: 'Conhecer o Friend Safari em Kiloude City',
          description:
            'Cada amigo do 3DS libera uma área de Safari com 3 espécies (Hidden Abilities e IVs altos garantidos!).',
        },
        {
          id: 'xy-12-maison-one',
          title: 'Vencer 1 batalha no Battle Maison',
          description:
            'Isso libera o desafio do rival perto do lago ao norte de Kiloude City.',
        },
        {
          id: 'xy-12-rival',
          title: 'Derrotar o rival em Kiloude e pegar a Absolite',
          description:
            'O rival agora usa um time completo com Mega Absol!',
        },
        {
          id: 'xy-12-megaring',
          title: 'Atualizar o Mega Ring no relógio solar de Anistar',
          description:
            'Encontre Sycamore no Sundial de Anistar City para liberar todas as Mega Stones ocultas (20h–21h).',
        },
      ],
      keyEncounters: [
        { pokemonId: 132, name: 'Ditto (Friend Safari)', types: ['Normal'], location: 'Kiloude Friend Safari', method: 'Safari Zone', levelRange: 'Nv. 30', rate: 'Safari', beginnerTip: 'Pelo menos 2 IVs máximos garantidos!', priority: 'recomendado' },
      ],
    },
    {
      id: 'xy-cap-13',
      number: '13',
      title: 'Episódios do Looker Bureau (Lumiose City)',
      regionArea: 'Lumiose City (Looker Bureau)',
      recommendedLevelRange: 'Nv. 68–75',
      summary:
        'Atenda à ligação de Looker no Holo Caster e conclua toda a narrativa de investigação pós-game envolvendo Emma, Mimi (Espurr), os becos de Lumiose e o traje Essentia!',
      beginnerNote:
        'São 5 capítulos principais de investigação (mais o prólogo dos Looker Tickets). Uma das melhores histórias pós-game da série!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'xy-13-tickets',
          title: 'Coletar os 5 Looker Tickets em Lumiose City',
          description:
            'Prólogo que testa sua orientação pelos boulevards e estabelecimentos de Lumiose.',
        },
        {
          id: 'xy-13-case1-3',
          title: 'Concluir os casos 1 a 3 (becos, museu e estação)',
          description:
            'Ajude a jovem Emma e Mimi a derrotar os gangsters nos becos e investigue o roubo no Lumiose Museum.',
        },
        {
          id: 'xy-13-emma',
          title: 'Concluir os casos 4 e 5 nos Lysandre Labs',
          description:
            'Desmascare o projeto Essentia, vença Xerosic nos Lysandre Labs e presencie o desfecho emocionante de Looker e Emma!',
        },
      ],
      keyEncounters: [],
    },
    {
      id: 'xy-cap-14',
      number: '14',
      title: 'Caça aos Lendários: Zygarde, Mewtwo & Ave Errante',
      regionArea: 'Terminus Cave · Unknown Dungeon · Sea Spirit’s Den',
      recommendedLevelRange: 'Nv. 70',
      summary:
        'Capture os três encontros lendários disponíveis após o Hall of Fame: Zygarde (Terminus Cave), Mewtwo (Pokémon Village) e o pássaro lendário errante de Kanto.',
      beginnerNote:
        'A ave errante muda conforme seu inicial: Chespin → Articuno, Fennekin → Zapdos, Froakie → Moltres. Ela foge no início e precisa ser encontrada ~10–11 vezes antes de ir ao Sea Spirit’s Den!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'xy-14-zygarde',
          title: 'Capturar Zygarde (Nv. 70) na Terminus Cave',
          description:
            'Desça até o último andar subterrâneo pela Rota 18. Colete também as Orbs de Sinnoh (Adamant, Lustrous, Griseous) nas câmaras próximas.',
        },
        {
          id: 'xy-14-mewtwo',
          title: `Capturar Mewtwo (Nv. 70) e a ${exclusiveMewtwoStone}`,
          description:
            'Entre na Unknown Dungeon na Pokémon Village. Esta é uma excelente hora para usar a Master Ball se desejar.',
        },
        {
          id: 'xy-14-bird',
          title: 'Rastrear a ave errante até o Sea Spirit’s Den',
          description:
            'Use a área da Pokédex para rastrear os movimentos da ave por Kalos até ela se refugiar na caverna em Azure Bay.',
        },
      ],
      keyEncounters: [
        { pokemonId: 718, name: 'Zygarde', types: ['Dragon', 'Ground'], location: 'Terminus Cave', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Salve antes de batalhar; use Dusk Balls.', priority: 'lendario' },
        { pokemonId: 150, name: 'Mewtwo', types: ['Psychic'], location: 'Unknown Dungeon', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: `Vem com ${exclusiveMewtwoStone}.`, priority: 'lendario' },
        { pokemonId: 144, name: 'Articuno / Zapdos / Moltres', types: ['Ice', 'Flying'], location: 'Sea Spirit’s Den (Azure Bay)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x (conforme inicial)', beginnerTip: 'Chespin → Articuno, Fennekin → Zapdos, Froakie → Moltres.', priority: 'lendario' },
      ],
    },
    {
      id: 'xy-cap-15',
      number: '15',
      title: '100% Kalos: Battle Maison, Chateau, Mega Stones & Extras',
      regionArea: 'Kalos (Pós-Game Completo)',
      recommendedLevelRange: 'Nv. 50–100',
      summary:
        'Finalize seus Objetivos & Marcos derrotando as 4 Battle Chatelaines nos 5 modos do Battle Maison, alcançando Grand Duke/Duchess no Chateau, coletando todas as Mega Stones, O-Powers, berries/mutações e dominando os restaurantes de Lumiose.',
      beginnerNote:
        'Fontes de referência do guia de Kalos: Pokémon Mythology (pokemythology.net/detonados/detonado-x-y/) e Wiki de Pokémon.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        {
          id: 'xy-15-maison',
          title: 'Vencer Battle Maison — Modo Single (Nita)',
          description: 'Derrote Nita no modo Single do Battle Maison.',
        },
        {
          id: 'xy-15-maison-double',
          title: 'Vencer Battle Maison — Modo Double (Evelyn)',
          description: 'Derrote Evelyn no modo Double do Battle Maison.',
        },
        {
          id: 'xy-15-maison-triple',
          title: 'Vencer Battle Maison — Modo Triple (Dana)',
          description: 'Derrote Dana no modo Triple do Battle Maison.',
        },
        {
          id: 'xy-15-maison-rotation',
          title: 'Vencer Battle Maison — Modo Rotation (Morgan)',
          description: 'Derrote Morgan no modo Rotation do Battle Maison.',
        },
        {
          id: 'xy-15-maison-multi',
          title: 'Vencer Battle Maison — Modo Multi',
          description: 'Derrote a dupla de Chatelaines no modo Multi Battle.',
        },
        {
          id: 'xy-15-chateau',
          title: 'Alcançar Grand Duke / Grand Duchess no Battle Chateau',
          description:
            'Use Writs de convite e enfrente treinadores, Elite Four e Diantha na Rota 7.',
        },
        {
          id: 'xy-15-megastones',
          title: `Coletar todas as Mega Stones de Pokémon ${isY ? 'Y' : 'X'}`,
          description:
            'Visite cada ponto brilhante entre 20h e 21h e compre as Mega Stones dos iniciais de Kanto no Stone Emporium de Lumiose.',
        },
        {
          id: 'xy-15-extras',
          title: 'Finalizar O-Powers, Super Training, Estilo, Berries e Restaurantes',
          description:
            'Marque cada marco na aba "Marcos" conforme for concluindo os extras de Kalos.',
        },
      ],
      keyEncounters: [],
    },
  ];
}
