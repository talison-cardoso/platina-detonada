import { RouteGuideArea } from '@/lib/types';

export function getBwRouteAreas(gameId: string): RouteGuideArea[] {
  const isWhite = gameId === 'white';
  const exclusivePlant = isWhite
    ? { id: 548, name: 'Petilil', tip: 'Exclusivo selvagem de White (troca interna em Nacrene disponível).' }
    : { id: 546, name: 'Cottonee', tip: 'Exclusivo selvagem de Black (troca interna em Nacrene disponível).' };
  const exclusivePsy = isWhite
    ? { id: 577, name: 'Solosis', tip: 'Exclusivo de Pokémon White; excelente atacante especial com Magic Guard.' }
    : { id: 574, name: 'Gothita', tip: 'Exclusivo de Pokémon Black; bom suporte e defesa especial.' };
  const exclusiveBird = isWhite
    ? { id: 627, name: 'Rufflet', types: ['Normal', 'Flying'], tip: 'Exclusivo de White; evolui para Braviary no Nv. 54.' }
    : { id: 629, name: 'Vullaby', types: ['Dark', 'Flying'], tip: 'Exclusivo de Black; evolui para Mandibuzz no Nv. 54.' };
  const roaming = isWhite
    ? { id: 642, name: 'Thundurus', types: ['Electric', 'Flying'], tip: 'Exclusivo errante de White (Rota 7 pós-game).' }
    : { id: 641, name: 'Tornadus', types: ['Flying'], tip: 'Exclusivo errante de Black (Rota 7 pós-game).' };
  const mascot = isWhite
    ? { id: 644, name: 'Zekrom', types: ['Dragon', 'Electric'], tip: 'Mascote obrigatório de Pokémon White.' }
    : { id: 643, name: 'Reshiram', types: ['Dragon', 'Fire'], tip: 'Mascote obrigatório de Pokémon Black.' };

  return [
    {
      id: 'bw-area-early',
      name: 'Rotas 1–3 & Dreamyard',
      regionGroup: 'Início de Unova',
      unlockedAfter: 'Início da jornada',
      description: 'Primeiras rotas de Unova entre Nuvema Town, Accumula Town, Striaton City e Nacrene City.',
      catchAdvice: 'Lillipup é uma das melhores capturas iniciais; aproveite Audino nas gramas que se mexem para upar rápido!',
      encounters: [
        { pokemonId: 504, name: 'Patrat', types: ['Normal'], location: 'Rotas 1 e 2', method: 'Grama Alta', levelRange: 'Nv. 2–5', rate: '50%', beginnerTip: 'Bom suporte inicial com Hypnosis e HMs.', priority: 'recomendado' },
        { pokemonId: 506, name: 'Lillipup', types: ['Normal'], location: 'Rotas 1 e 2', method: 'Grama Alta', levelRange: 'Nv. 2–5', rate: '50%', beginnerTip: 'Evolui para Stoutland, excelente parceiro.', priority: 'essencial' },
        { pokemonId: 509, name: 'Purrloin', types: ['Dark'], location: 'Rota 2', method: 'Grama Alta', levelRange: 'Nv. 4–6', rate: '20%', beginnerTip: 'Noturno rápido no começo do jogo.', priority: 'recomendado' },
        { pokemonId: 531, name: 'Audino', types: ['Normal'], location: 'Rotas 1–3 (Shaking)', method: 'Grama Alta', levelRange: 'Nv. 4–12', rate: '100% (Shaking)', beginnerTip: 'Maior fonte de XP do jogo inteiro.', priority: 'essencial' },
        { pokemonId: 511, name: 'Pansage', types: ['Grass'], location: 'Dreamyard (presente p/ Tepig)', method: 'Presente / Fóssil', levelRange: 'Nv. 10', rate: 'Presente', beginnerTip: 'Vence Panpour do líder Cress.', priority: 'essencial' },
        { pokemonId: 513, name: 'Pansear', types: ['Fire'], location: 'Dreamyard (presente p/ Oshawott)', method: 'Presente / Fóssil', levelRange: 'Nv. 10', rate: 'Presente', beginnerTip: 'Vence Pansage do líder Cilan.', priority: 'essencial' },
        { pokemonId: 515, name: 'Panpour', types: ['Water'], location: 'Dreamyard (presente p/ Snivy)', method: 'Presente / Fóssil', levelRange: 'Nv. 10', rate: 'Presente', beginnerTip: 'Vence Pansear do líder Chili.', priority: 'essencial' },
        { pokemonId: 517, name: 'Munna', types: ['Psychic'], location: 'Dreamyard', method: 'Grama Alta', levelRange: 'Nv. 8–10', rate: '20%', beginnerTip: 'Evolui com Moon Stone para Musharna.', priority: 'recomendado' },
        { pokemonId: 519, name: 'Pidove', types: ['Normal', 'Flying'], location: 'Rota 3', method: 'Grama Alta', levelRange: 'Nv. 8–11', rate: '20%', beginnerTip: 'Voador inicial prático para Fly.', priority: 'recomendado' },
        { pokemonId: 522, name: 'Blitzle', types: ['Electric'], location: 'Rota 3', method: 'Grama Alta', levelRange: 'Nv. 8–11', rate: '25%', beginnerTip: 'Elétrico rápido e ofensivo.', priority: 'recomendado' },
      ],
    },
    {
      id: 'bw-area-wellspring-pinwheel',
      name: 'Wellspring Cave & Pinwheel Forest',
      regionGroup: 'Início de Unova',
      unlockedAfter: 'Trio Badge (Striaton)',
      description: 'Primeira caverna e primeira grande floresta de Unova, com tipos Pedra, Lutador e Inseto essenciais.',
      catchAdvice: 'Capture Roggenrola (contra Lenora) e Timburr/Throh/Sawk fora de Pinwheel Forest!',
      encounters: [
        { pokemonId: 524, name: 'Roggenrola', types: ['Rock'], location: 'Wellspring Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 10–13', rate: '50%', beginnerTip: 'Ótimo tanque físico contra Normal/Voador.', priority: 'essencial' },
        { pokemonId: 527, name: 'Woobat', types: ['Psychic', 'Flying'], location: 'Wellspring Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 10–13', rate: '50%', beginnerTip: 'Evolui por amizade para Swoobat.', priority: 'recomendado' },
        { pokemonId: 532, name: 'Timburr', types: ['Fighting'], location: 'Pinwheel Forest (exterior)', method: 'Grama Alta', levelRange: 'Nv. 12–15', rate: '20%', beginnerTip: 'Evolui para Gurdurr e Conkeldurr.', priority: 'essencial' },
        { pokemonId: 535, name: 'Tympole', types: ['Water'], location: 'Pinwheel Forest (exterior)', method: 'Grama Alta', levelRange: 'Nv. 12–15', rate: '20%', beginnerTip: 'Evolui para Água/Terra (Seismitoad).', priority: 'recomendado' },
        { pokemonId: 538, name: 'Throh', types: ['Fighting'], location: 'Pinwheel Forest (exterior)', method: 'Grama Alta', levelRange: 'Nv. 12–15', rate: isWhite ? '15%' : '5% (Shaking)', beginnerTip: 'Lutador defensivo mais comum em White.', priority: 'recomendado' },
        { pokemonId: 539, name: 'Sawk', types: ['Fighting'], location: 'Pinwheel Forest (exterior)', method: 'Grama Alta', levelRange: 'Nv. 12–15', rate: isWhite ? '5% (Shaking)' : '15%', beginnerTip: 'Lutador rápido mais comum em Black.', priority: 'recomendado' },
        { pokemonId: 540, name: 'Sewaddle', types: ['Bug', 'Grass'], location: 'Pinwheel Forest (interior)', method: 'Grama Alta', levelRange: 'Nv. 14–17', rate: '35%', beginnerTip: 'Evolui para Leavanny com amizade.', priority: 'recomendado' },
        { pokemonId: 543, name: 'Venipede', types: ['Bug', 'Poison'], location: 'Pinwheel Forest (interior)', method: 'Grama Alta', levelRange: 'Nv. 14–17', rate: '20%', beginnerTip: 'Evolui para Scolipede no Nv. 30.', priority: 'recomendado' },
        { pokemonId: exclusivePlant.id, name: exclusivePlant.name, types: ['Grass'], location: 'Pinwheel Forest (interior)', method: 'Grama Alta', levelRange: 'Nv. 14–17', rate: '20%', beginnerTip: exclusivePlant.tip, priority: 'raro' },
      ],
    },
    {
      id: 'bw-area-desert',
      name: 'Rota 4, Desert Resort & Relic Castle',
      regionGroup: 'Centro de Unova',
      unlockedAfter: 'Insect Badge (Castelia)',
      description: 'Deserto arenoso ao norte de Castelia cheio de Pokémon de altíssima qualidade para a campanha.',
      catchAdvice: 'Sandile, Darumaka e Scraggy estão entre os melhores Pokémon de toda a Geração 5!',
      encounters: [
        { pokemonId: 551, name: 'Sandile', types: ['Ground', 'Dark'], location: 'Rota 4 / Desert Resort', method: 'Grama Alta', levelRange: 'Nv. 16–22', rate: '25%', beginnerTip: 'Evolui para Krookodile no Nv. 40.', priority: 'essencial' },
        { pokemonId: 554, name: 'Darumaka', types: ['Fire'], location: 'Rota 4 / Desert Resort', method: 'Grama Alta', levelRange: 'Nv. 16–22', rate: '25%', beginnerTip: 'Evolui para Darmanitan no Nv. 35.', priority: 'essencial' },
        { pokemonId: 559, name: 'Scraggy', types: ['Dark', 'Fighting'], location: 'Rota 4 / Desert Resort', method: 'Grama Alta', levelRange: 'Nv. 16–21', rate: '20%', beginnerTip: 'Espetacular contra a Elite Four.', priority: 'essencial' },
        { pokemonId: 556, name: 'Maractus', types: ['Grass'], location: 'Desert Resort', method: 'Grama Alta', levelRange: 'Nv. 19–21', rate: '15%', beginnerTip: 'Especialista Planta defensivo.', priority: 'recomendado' },
        { pokemonId: 557, name: 'Dwebble', types: ['Bug', 'Rock'], location: 'Desert Resort', method: 'Grama Alta', levelRange: 'Nv. 19–21', rate: '20%', beginnerTip: 'Muito bom contra os Emolgas de Elesa.', priority: 'recomendado' },
        { pokemonId: 561, name: 'Sigilyph', types: ['Psychic', 'Flying'], location: 'Desert Resort', method: 'Grama Alta', levelRange: 'Nv. 19–21', rate: '10%', beginnerTip: 'Rápido e fortíssimo em Special Attack.', priority: 'raro' },
        { pokemonId: 562, name: 'Yamask', types: ['Ghost'], location: 'Relic Castle', method: 'Interior / Prédio', levelRange: 'Nv. 19–22', rate: '50%', beginnerTip: 'Evolui para Cofagrigus (tanque físico).', priority: 'recomendado' },
        { pokemonId: 564, name: 'Tirtouga', types: ['Water', 'Rock'], location: 'Relic Castle (Cover Fossil)', method: 'Presente / Fóssil', levelRange: 'Nv. 25', rate: 'Escolha', beginnerTip: 'Reviva no Museu de Nacrene City.', priority: 'raro' },
        { pokemonId: 566, name: 'Archen', types: ['Rock', 'Flying'], location: 'Relic Castle (Plume Fossil)', method: 'Presente / Fóssil', levelRange: 'Nv. 25', rate: 'Escolha', beginnerTip: 'Reviva no Museu de Nacrene City.', priority: 'raro' },
      ],
    },
    {
      id: 'bw-area-mid',
      name: 'Rotas 5–6, Driftveil & Chargestone Cave',
      regionGroup: 'Centro de Unova',
      unlockedAfter: 'Bolt Badge (Nimbasa)',
      description: 'Coração industrial e elétrico de Unova, lar de Joltik, Ferroseed, Drilbur e exclusivas Psíquicas.',
      catchAdvice: 'Joltik e Ferroseed transformam qualquer equipe! Use as nuvens de poeira em Chargestone para achar Drilbur.',
      encounters: [
        { pokemonId: exclusivePsy.id, name: exclusivePsy.name, types: ['Psychic'], location: 'Rota 5', method: 'Grama Alta', levelRange: 'Nv. 19–22', rate: '20%', beginnerTip: exclusivePsy.tip, priority: 'essencial' },
        { pokemonId: 568, name: 'Trubbish', types: ['Poison'], location: 'Rota 5 / 16', method: 'Grama Alta', levelRange: 'Nv. 19–22', rate: '20%', beginnerTip: 'Evolui para Garbodor no Nv. 36.', priority: 'recomendado' },
        { pokemonId: 572, name: 'Minccino', types: ['Normal'], location: 'Rota 5 / Cold Storage', method: 'Grama Alta', levelRange: 'Nv. 19–23', rate: '20%', beginnerTip: 'Evolui com Shiny Stone.', priority: 'recomendado' },
        { pokemonId: 580, name: 'Ducklett', types: ['Water', 'Flying'], location: 'Driftveil Drawbridge', method: 'Grama Alta', levelRange: 'Nv. 22–25', rate: '30% (sombra)', beginnerTip: 'Aprende Surf e Fly.', priority: 'recomendado' },
        { pokemonId: 582, name: 'Vanillite', types: ['Ice'], location: 'Cold Storage', method: 'Grama Alta', levelRange: 'Nv. 21–24', rate: '25%', beginnerTip: 'Ótimo tipo Gelo contra o 8º ginásio.', priority: 'recomendado' },
        { pokemonId: 585, name: 'Deerling', types: ['Normal', 'Grass'], location: 'Rota 6 / 7', method: 'Grama Alta', levelRange: 'Nv. 22–27', rate: '25%', beginnerTip: 'Muda de forma conforme a estação do ano!', priority: 'recomendado' },
        { pokemonId: 595, name: 'Joltik', types: ['Bug', 'Electric'], location: 'Chargestone Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 24–27', rate: '29%', beginnerTip: 'Evolui para Galvantula (Compound Eyes + Thunder).', priority: 'essencial' },
        { pokemonId: 597, name: 'Ferroseed', types: ['Grass', 'Steel'], location: 'Chargestone Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 24–27', rate: '20%', beginnerTip: 'Um dos melhores tanques da série.', priority: 'essencial' },
        { pokemonId: 599, name: 'Klink', types: ['Steel'], location: 'Chargestone Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 24–27', rate: '29%', beginnerTip: 'Aprende Shift Gear quando evolui.', priority: 'recomendado' },
        { pokemonId: 529, name: 'Drilbur', types: ['Ground'], location: 'Chargestone Cave (poeira)', method: 'Caverna / Subsolo', levelRange: 'Nv. 24–27', rate: '50% (poeira)', beginnerTip: 'Evolui para o incrível Excadrill.', priority: 'essencial' },
        { pokemonId: 602, name: 'Tynamo', types: ['Electric'], location: 'Chargestone Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 25–27', rate: '2%–8%', beginnerTip: 'Raro, mas Eelektross não tem fraquezas!', priority: 'raro' },
      ],
    },
    {
      id: 'bw-area-north',
      name: 'Celestial Tower, Twist Mt. & Dragonspiral Tower',
      regionGroup: 'Norte de Unova',
      unlockedAfter: 'Quake Badge (Driftveil)',
      description: 'Torres espirituais e cavernas geladas do norte onde surgem Litwick, Axew, Cubchoo e Golett.',
      catchAdvice: 'Capture Litwick (100% no 1º andar da Celestial Tower) e Axew na Mistralton Cave!',
      encounters: [
        { pokemonId: 607, name: 'Litwick', types: ['Ghost', 'Fire'], location: 'Celestial Tower', method: 'Interior / Prédio', levelRange: 'Nv. 26–29', rate: '100% (1º andar)', beginnerTip: 'Evolui para Chandelure com Dusk Stone.', priority: 'essencial' },
        { pokemonId: 605, name: 'Elgyem', types: ['Psychic'], location: 'Celestial Tower (andares altos)', method: 'Interior / Prédio', levelRange: 'Nv. 27–29', rate: '20%', beginnerTip: 'Bom atacante especial Psíquico.', priority: 'recomendado' },
        { pokemonId: 610, name: 'Axew', types: ['Dragon'], location: 'Mistralton Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 30–31', rate: '20%', beginnerTip: 'Evolui para Haxorus (Ataque gigante!).', priority: 'essencial' },
        { pokemonId: 613, name: 'Cubchoo', types: ['Ice'], location: 'Twist Mountain', method: 'Caverna / Subsolo', levelRange: 'Nv. 28–31', rate: '25%', beginnerTip: 'Evolui para Beartic no Nv. 37.', priority: 'recomendado' },
        { pokemonId: 615, name: 'Cryogonal', types: ['Ice'], location: 'Twist Mountain', method: 'Caverna / Subsolo', levelRange: 'Nv. 28–31', rate: '5%', beginnerTip: 'Raro e muito veloz.', priority: 'raro' },
        { pokemonId: 618, name: 'Stunfisk', types: ['Ground', 'Electric'], location: 'Icirrus City (Surf/poças)', method: 'Surf', levelRange: 'Nv. 30–35', rate: '30%', beginnerTip: 'Tipagem única Terra/Elétrico.', priority: 'recomendado' },
        { pokemonId: 622, name: 'Golett', types: ['Ground', 'Ghost'], location: 'Dragonspiral Tower', method: 'Interior / Prédio', levelRange: 'Nv. 30–33', rate: '40%', beginnerTip: 'Evolui para Golurk (aprende Fly!).', priority: 'recomendado' },
        { pokemonId: 621, name: 'Druddigon', types: ['Dragon'], location: 'Dragonspiral Tower', method: 'Interior / Prédio', levelRange: 'Nv. 30–33', rate: '20%', beginnerTip: 'Dragão puro com Rough Skin.', priority: 'recomendado' },
        { pokemonId: 616, name: 'Shelmet', types: ['Bug'], location: 'Rota 8 / Moor of Icirrus', method: 'Grama Alta', levelRange: 'Nv. 30–33', rate: '20%', beginnerTip: 'Evolui em troca por Karrablast.', priority: 'recomendado' },
        { pokemonId: 588, name: 'Karrablast', types: ['Bug'], location: 'Rota 6 / 11', method: 'Grama Alta', levelRange: 'Nv. 22–47', rate: '20%', beginnerTip: 'Evolui para Escavalier trocando por Shelmet.', priority: 'recomendado' },
      ],
    },
    {
      id: 'bw-area-end',
      name: 'Rotas 9–10 & Victory Road',
      regionGroup: 'Reta Final da Liga',
      unlockedAfter: 'Freeze Badge (Icirrus)',
      description: 'As rotas finais que levam até a Liga Pokémon, repletas de Dragões, Noturnos e Aço.',
      catchAdvice: 'Deino evolui tarde (Nv. 64), mas Pawniard, Mienfoo e Durant ajudam imediatamente!',
      encounters: [
        { pokemonId: 624, name: 'Pawniard', types: ['Dark', 'Steel'], location: 'Rota 9 / 11', method: 'Grama Alta', levelRange: 'Nv. 31–48', rate: '20%', beginnerTip: 'Evolui para Bisharp no Nv. 52.', priority: 'recomendado' },
        { pokemonId: 626, name: 'Bouffalant', types: ['Normal'], location: 'Rota 10', method: 'Grama Alta', levelRange: 'Nv. 34–38', rate: '20%', beginnerTip: 'Atacante físico muito resistente.', priority: 'recomendado' },
        { pokemonId: exclusiveBird.id, name: exclusiveBird.name, types: exclusiveBird.types, location: 'Rota 10 / Victory Road', method: 'Grama Alta', levelRange: 'Nv. 34–40', rate: '20%', beginnerTip: exclusiveBird.tip, priority: 'raro' },
        { pokemonId: 619, name: 'Mienfoo', types: ['Fighting'], location: 'Victory Road / Rota 14', method: 'Caverna / Subsolo', levelRange: 'Nv. 37–49', rate: '20%', beginnerTip: 'Evolui para o veloz Mienshao.', priority: 'recomendado' },
        { pokemonId: 631, name: 'Heatmor', types: ['Fire'], location: 'Victory Road', method: 'Caverna / Subsolo', levelRange: 'Nv. 37–40', rate: '15%', beginnerTip: 'Fogo puro da reta final.', priority: 'recomendado' },
        { pokemonId: 632, name: 'Durant', types: ['Bug', 'Steel'], location: 'Victory Road', method: 'Caverna / Subsolo', levelRange: 'Nv. 37–41', rate: '20%', beginnerTip: 'Rápido e excelente contra Psíquico/Noturno.', priority: 'recomendado' },
        { pokemonId: 633, name: 'Deino', types: ['Dark', 'Dragon'], location: 'Victory Road', method: 'Caverna / Subsolo', levelRange: 'Nv. 38–40', rate: '20%', beginnerTip: 'Evolui para Hydreigon (Nv. 64).', priority: 'raro' },
      ],
    },
    {
      id: 'bw-area-legend',
      name: 'Lendários & Pós-Game de Unova',
      regionGroup: 'Lendários & Pós-Game',
      unlockedAfter: 'História principal / Surf',
      description: 'Espécies raras, os três Espadachins da Justiça, os Gênios do Clima, Kyurem e Volcarona.',
      catchAdvice: 'Salve sempre antes de iniciar qualquer batalha estática! Use Timer Ball e Dusk Ball à noite/caverna.',
      encounters: [
        { pokemonId: 636, name: 'Larvesta', types: ['Bug', 'Fire'], location: 'Rota 18 (Ovo)', method: 'Presente / Fóssil', levelRange: 'Nv. 1', rate: '1x', beginnerTip: 'Presente de um ranger na casa da Rota 18.', priority: 'raro' },
        { pokemonId: 637, name: 'Volcarona', types: ['Bug', 'Fire'], location: 'Relic Castle (subsolo)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Pós-game; acessível após prender o sábio Ryoku.', priority: 'lendario' },
        { pokemonId: 638, name: 'Cobalion', types: ['Steel', 'Fighting'], location: 'Mistralton Cave', method: 'Estático / Lendário', levelRange: 'Nv. 42', rate: '1x', beginnerTip: 'Primeiro do trio; libera Terrakion e Virizion.', priority: 'lendario' },
        { pokemonId: 639, name: 'Terrakion', types: ['Rock', 'Fighting'], location: 'Victory Road', method: 'Estático / Lendário', levelRange: 'Nv. 42', rate: '1x', beginnerTip: 'Requer visitar Cobalion antes.', priority: 'lendario' },
        { pokemonId: 640, name: 'Virizion', types: ['Grass', 'Fighting'], location: 'Pinwheel Forest', method: 'Estático / Lendário', levelRange: 'Nv. 42', rate: '1x', beginnerTip: 'Requer visitar Cobalion antes.', priority: 'lendario' },
        { pokemonId: mascot.id, name: mascot.name, types: mascot.types, location: 'Castelo de N', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x (história)', beginnerTip: mascot.tip, priority: 'lendario' },
        { pokemonId: roaming.id, name: roaming.name, types: roaming.types, location: 'Unova (errante)', method: 'Estático / Lendário', levelRange: 'Nv. 40', rate: 'Errante', beginnerTip: roaming.tip, priority: 'lendario' },
        { pokemonId: 645, name: 'Landorus', types: ['Ground', 'Flying'], location: 'Abundant Shrine', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Exige Tornadus + Thundurus juntos na equipe.', priority: 'lendario' },
        { pokemonId: 646, name: 'Kyurem', types: ['Dragon', 'Ice'], location: 'Giant Chasm', method: 'Estático / Lendário', levelRange: 'Nv. 75', rate: '1x', beginnerTip: 'Na clareira central congelada no pós-game.', priority: 'lendario' },
      ],
    },
  ];
}
