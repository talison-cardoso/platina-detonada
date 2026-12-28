import { WalkthroughChapter } from '@/lib/types';

export function getSwshChapters(gameId: string): WalkthroughChapter[] {
  const isShield = gameId === 'shield';
  const coverName = isShield ? 'Zamazenta' : 'Zacian';
  const coverId = isShield ? 889 : 888;

  return [
    {
      id: 'swsh-cap-01',
      number: '01',
      title: 'Postwick, Slumbering Weald & Wild Area',
      regionArea: 'Postwick → Wedgehurst → Rotas 1–2 → Wild Area Sul → Motostoke',
      recommendedLevelRange: 'Nv. 5–16',
      summary:
        'Escolha entre Grookey, Scorbunny ou Sobble ao lado de Hop, encontre o lobo misterioso na neblina de Slumbering Weald, receba o Dynamax Band com Sonia e atravesse a parte sul da Wild Area até Motostoke.',
      beginnerNote:
        'Na Wild Area você encontra Pokémon muito mais fortes do que os da história — evite tentar capturar encontros "muito fortes" antes de ganhar as primeiras insígnias. Aproveite para coletar Watts (W) nos dens brilhantes e comprar TRs úteis!',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-gyms'],
      steps: [
        {
          id: 'swsh-01-starter',
          title: 'Escolher inicial com Leon em Postwick',
          description: 'Receba Grookey, Scorbunny ou Sobble, vença Hop na primeira batalha e siga para resgatar o Wooloo perdido em Slumbering Weald, onde encontra o lobo lendário na neblina.',
        },
        {
          id: 'swsh-01-wedgehurst',
          title: 'Rotas 1–2 e Laboratório da Professora Magnolia',
          description: 'Capture Rookidee, Wooloo e Yamper no caminho até Wedgehurst. Vença Hop no quintal da Professora Magnolia e receba o Dynamax Band!',
        },
        {
          id: 'swsh-01-wildarea',
          title: 'Atravessar a Wild Area Sul até Motostoke',
          description: 'Pegue a Wild Area Guide e Camping Gear, teste Max Raid Battles em Rolling Fields (ótimo para Candies de XP!) e siga para a estação de Motostoke.',
        },
        {
          id: 'swsh-01-ceremony',
          title: 'Inscrever-se na Gym Challenge em Motostoke',
          description: 'Enfrente o Team Yell no Budew Drop Inn, vença Bede no corredor do estádio e participe da Cerimônia de Abertura da Liga de Galar.',
        },
      ],
      keyEncounters: [
        { pokemonId: 821, name: 'Rookidee', types: ['Flying'], location: 'Rotas 1 e 2', method: 'Grama Alta', levelRange: 'Nv. 3–6', rate: 'Comum', beginnerTip: 'Excelente aliado voador para Milo e para toda a campanha (Corviknight)!', priority: 'essencial' },
        { pokemonId: 831, name: 'Wooloo', types: ['Normal'], location: 'Rota 1', method: 'Grama Alta', levelRange: 'Nv. 3–5', rate: 'Comum', beginnerTip: 'Tanque físico divertido para o início.', priority: 'recomendado' },
        { pokemonId: 835, name: 'Yamper', types: ['Electric'], location: 'Rota 2', method: 'Grama Alta', levelRange: 'Nv. 6–8', rate: 'Comum', beginnerTip: 'Evolui para Boltund; ótimo contra Nessa!', priority: 'recomendado' },
        { pokemonId: 833, name: 'Chewtle', types: ['Water'], location: 'Rota 2 / Wild Area', method: 'Grama Alta', levelRange: 'Nv. 6–10', rate: 'Comum', beginnerTip: 'Drednaw brilha contra Kabu e Leon!', priority: 'recomendado' },
        isShield
          ? { pokemonId: 270, name: 'Lotad', types: ['Water', 'Grass'], location: 'Rota 2 / Rolling Fields', method: 'Grama Alta', levelRange: 'Nv. 6–14', rate: 'Exclusivo Shield', beginnerTip: 'Ótimo contra Nessa e evoluível com Water Stone.', priority: 'recomendado' }
          : { pokemonId: 273, name: 'Seedot', types: ['Grass'], location: 'Rota 2 / Rolling Fields', method: 'Grama Alta', levelRange: 'Nv. 6–14', rate: 'Exclusivo Sword', beginnerTip: 'Ótimo contra Nessa e evoluível com Leaf Stone.', priority: 'recomendado' },
        { pokemonId: 827, name: 'Nickit', types: ['Dark'], location: 'Rotas 1 e 2', method: 'Grama Alta', levelRange: 'Nv. 3–6', rate: 'Comum', beginnerTip: 'Evolui para Thievul no Nv. 18.', priority: 'recomendado' },
      ],
    },
    {
      id: 'swsh-cap-02',
      number: '02',
      title: 'Rota 3, Galar Mine & 1º Ginásio (Milo)',
      regionArea: 'Motostoke → Rota 3 → Galar Mine → Rota 4 → Turffield',
      recommendedLevelRange: 'Nv. 16–22',
      summary:
        'Explore a Rota 3 em busca de Sizzlipede e Mudbray, enfrente Bede na Galar Mine, capture exclusivos na Rota 4 e conquiste a Grass Badge de Milo em Turffield Stadium.',
      beginnerNote:
        'Milo usa Eldegoss Dynamax Nv. 20 — Scorbunny, Rookidee ou Sizzlipede da Rota 3 resolvem facilmente. Aproveite a Rota 4 para capturar Galarian Meowth e Eevee/Pikachu!',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-gyms'],
      steps: [
        {
          id: 'swsh-02-r3',
          title: 'Explorar a Rota 3 atrás de Sizzlipede e Vulpix/Growlithe',
          description: `Capture ${isShield ? 'Growlithe' : 'Vulpix'} (exclusivo), Sizzlipede (raro na grama alta!) e Mudbray antes de entrar na mina.`,
        },
        {
          id: 'swsh-02-mine',
          title: 'Atravessar Galar Mine e vencer Bede',
          description: 'Explore a mina (capture Rolycoly, Drilbur, Diglett e Woobat), vença Bede e saia para a Rota 4 rumo a Turffield.',
        },
        {
          id: 'swsh-02-r4',
          title: 'Rota 4 e visita aos monólitos de Turffield',
          description: 'Capture Pikachu, Eevee, Galarian Meowth, Joltik ou Milcery na Rota 4 e examine o geoglifo em Turffield com Sonia.',
        },
        {
          id: 'swsh-02-milo',
          title: 'Derrotar Milo em Turffield Stadium',
          description: 'Complete a missão de pastorear Wooloo no estádio e vença Gossifleur e Eldegoss pela Grass Badge!',
        },
      ],
      keyEncounters: [
        { pokemonId: 850, name: 'Sizzlipede', types: ['Fire', 'Bug'], location: 'Rota 3', method: 'Grama Alta', levelRange: 'Nv. 10–14', rate: 'Raro', beginnerTip: 'Excelente opção de Fogo se você não escolheu Scorbunny!', priority: 'essencial' },
        isShield
          ? { pokemonId: 58, name: 'Growlithe', types: ['Fire'], location: 'Rota 3', method: 'Grama Alta', levelRange: 'Nv. 11–14', rate: 'Exclusivo Shield', beginnerTip: 'Exclusivo de Pokémon Shield (Arcanine com Fire Stone)!', priority: 'recomendado' }
          : { pokemonId: 37, name: 'Vulpix', types: ['Fire'], location: 'Rota 3', method: 'Grama Alta', levelRange: 'Nv. 11–14', rate: 'Exclusivo Sword', beginnerTip: 'Exclusivo de Pokémon Sword (Ninetales com Fire Stone)!', priority: 'recomendado' },
        { pokemonId: 837, name: 'Rolycoly', types: ['Rock'], location: 'Rota 3 / Galar Mine', method: 'Caverna / Subsolo', levelRange: 'Nv. 10–15', rate: 'Comum', beginnerTip: 'Evolui para Coalossal (Pedra/Fogo).', priority: 'recomendado' },
        { pokemonId: 529, name: 'Drilbur', types: ['Ground'], location: 'Galar Mine', method: 'Caverna / Subsolo', levelRange: 'Nv. 14–16', rate: 'Incomum', beginnerTip: 'Excadrill é um dos melhores atacantes de Galar!', priority: 'essencial' },
        { pokemonId: isShield ? 524 : 532, name: isShield ? 'Roggenrola' : 'Timburr', types: isShield ? ['Rock'] : ['Fighting'], location: 'Galar Mine', method: 'Caverna / Subsolo', levelRange: 'Nv. 14–16', rate: 'Comum', beginnerTip: 'Ótimo reforço físico.', priority: 'recomendado' },
        { pokemonId: 868, name: 'Milcery', types: ['Fairy'], location: 'Rota 4', method: 'Grama Alta', levelRange: 'Nv. 14–16', rate: 'Incomum', beginnerTip: 'Evolui para Alcremie girando o analógico com um Sweet!', priority: 'recomendado' },
        { pokemonId: 133, name: 'Eevee', types: ['Normal'], location: 'Rota 4', method: 'Grama Alta', levelRange: 'Nv. 13–15', rate: 'Raro', beginnerTip: 'Muito versátil para qualquer evolução.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Milo',
        city: 'Turffield',
        badgeName: 'Grass Badge',
        specialty: 'Planta (Grass)',
        recommendedLevel: 20,
        acePokemon: 'Eldegoss (Nv. 20)',
        teamPokemon: [
          { pokemonId: 829, name: 'Gossifleur', level: 19, types: ['Grass'], tip: 'Fraco a Fogo, Voador e Inseto.' },
          { pokemonId: 830, name: 'Eldegoss', level: 20, types: ['Grass'], tip: 'Use Dynamax com golpe de Fogo ou Voador.' },
        ],
        beginnerCounters: ['Scorbunny', 'Corvisquire', 'Sizzlipede'],
        tactic: 'Use Max Airstream de Corvisquire ou Max Flare de Raboot/Sizzlipede.',
      },
    },
    {
      id: 'swsh-cap-03',
      number: '03',
      title: 'Rota 5, Hulbury & 2º Ginásio (Nessa)',
      regionArea: 'Rota 5 → Hulbury Stadium',
      recommendedLevelRange: 'Nv. 22–26',
      summary:
        'Pegue o Toxel gratuito no Nursery da Rota 5, capture exclusivos como Applin e Swirlix/Spritzee, ganhe a Rotom Bike e vença o ginásio Aquático de Nessa em Hulbury.',
      beginnerNote:
        'No Day Care da Rota 5 uma treinadora entrega Toxel Nv. 1 de graça! Evolua-o para Toxtricity no Nv. 30. Também leve um Farfetch’d (Sword) se quiser evoluir Sirfetch’d dando 3 críticos em uma batalha!',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-gyms'],
      steps: [
        {
          id: 'swsh-03-toxel',
          title: 'Receber Toxel e enfrentar Team Yell na Rota 5',
          description: 'Explore a Rota 5 (capture Applin, Espurr e exclusivos), receba Toxel no Day Care, derrote os recrutas do Team Yell e ganhe a Rotom Bike na ponte.',
        },
        {
          id: 'swsh-03-hulbury',
          title: 'Explorar o porto e mercado de Hulbury',
          description: 'Encontre Rose e Oleana no restaurante, pegue a troca opcional de Meowth de Kanto no estádio (e o farol com itens) e fale com Nessa.',
        },
        {
          id: 'swsh-03-nessa',
          title: 'Vencer o puzzle de água e derrotar Nessa',
          description: 'Abra as comportas de água (vermelho/amarelo/azul) no estádio de Hulbury e vença Goldeen, Arrokuda e Drednaw Dynamax pela Water Badge!',
        },
      ],
      keyEncounters: [
        { pokemonId: 848, name: 'Toxel', types: ['Electric', 'Poison'], location: 'Rota 5 (Nursery)', method: 'Presente / Fóssil', levelRange: 'Nv. 1', rate: '1x', beginnerTip: 'Evolui para Toxtricity no Nv. 30 — excelente contra Nessa e Opal!', priority: 'essencial' },
        { pokemonId: 840, name: 'Applin', types: ['Grass', 'Dragon'], location: 'Rota 5', method: 'Grama Alta', levelRange: 'Nv. 16–18', rate: 'Raro', beginnerTip: isShield ? 'Evolui para Appletun com Sweet Apple (exclusivo Shield)!' : 'Evolui para Flapple com Tart Apple (exclusivo Sword)!', priority: 'essencial' },
        isShield
          ? { pokemonId: 682, name: 'Spritzee', types: ['Fairy'], location: 'Rota 5', method: 'Grama Alta', levelRange: 'Nv. 16–18', rate: 'Exclusivo Shield', beginnerTip: 'Exclusivo de Pokémon Shield.', priority: 'recomendado' }
          : { pokemonId: 684, name: 'Swirlix', types: ['Fairy'], location: 'Rota 5', method: 'Grama Alta', levelRange: 'Nv. 16–18', rate: 'Exclusivo Sword', beginnerTip: 'Exclusivo de Pokémon Sword.', priority: 'recomendado' },
        isShield
          ? { pokemonId: 271, name: 'Lombre', types: ['Water', 'Grass'], location: 'Rota 5', method: 'Grama Alta', levelRange: 'Nv. 16–19', rate: 'Exclusivo Shield', beginnerTip: 'Exclusivo Shield.', priority: 'recomendado' }
          : { pokemonId: 83, name: "Farfetch'd (Galar)", types: ['Fighting'], location: 'Rota 5', method: 'Grama Alta', levelRange: 'Nv. 19–21', rate: 'Exclusivo Sword', beginnerTip: 'Evolui para Sirfetch’d ao acertar 3 críticos em 1 luta!', priority: 'essencial' },
        { pokemonId: 759, name: 'Stufful', types: ['Normal', 'Fighting'], location: 'Rota 5', method: 'Grama Alta', levelRange: 'Nv. 16–19', rate: 'Incomum', beginnerTip: 'Bewear tem ataque físico muito alto.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Nessa',
        city: 'Hulbury',
        badgeName: 'Water Badge',
        specialty: 'Água (Water)',
        recommendedLevel: 24,
        acePokemon: 'Drednaw (Nv. 24)',
        teamPokemon: [
          { pokemonId: 118, name: 'Goldeen', level: 22, types: ['Water'], tip: 'Fácil de derrubar com Planta ou Elétrico.' },
          { pokemonId: 846, name: 'Arrokuda', level: 23, types: ['Water'], tip: 'Muito rápido, mas papel na defesa.' },
          { pokemonId: 834, name: 'Drednaw', level: 24, types: ['Water', 'Rock'], tip: 'Fraqueza 4x a Planta! Cuidado ao usar Elétrico porque tem golpes Pedra.' },
        ],
        beginnerCounters: ['Thwackey', 'Eldegoss', 'Lombre / Nuzleaf', 'Yamper'],
        tactic: 'Ataques de Planta liquidam Drednaw em 1 turno (4x dano)!',
      },
    },
    {
      id: 'swsh-cap-04',
      number: '04',
      title: 'Galar Mine No. 2, Motostoke & 3º Ginásio (Kabu)',
      regionArea: 'Galar Mine No. 2 → Motostoke Outskirts → Motostoke Stadium',
      recommendedLevelRange: 'Nv. 25–29',
      summary:
        'Atravesse a Galar Mine No. 2 capturando Shellos, Scraggy/Croagunk e Hattena/Impidimp, enfrente Bede e Hop, conheça Marnie e conquiste a Fire Badge de Kabu.',
      beginnerNote:
        'Na missão do estádio de Kabu, capture ou derrote Litwick/Vulpix/Sizzlipede para marcar 5 pontos — você pode capturar Sizzlipede ou Litwick aqui mesmo!',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-gyms'],
      steps: [
        {
          id: 'swsh-04-mine2',
          title: 'Passar pela Galar Mine No. 2',
          description: `Enfrente Bede e capture Shellos, Chewtle, Binacle, ${isShield ? 'Croagunk' : 'Scraggy'} e Noibat antes de chegar a Motostoke Outskirts.`,
        },
        {
          id: 'swsh-04-marnie',
          title: 'Batalha contra Marnie e jantar em Motostoke',
          description: 'Derrote o Team Yell e Marnie no Budew Drop Inn para encerrar a noite antes do 3º ginásio.',
        },
        {
          id: 'swsh-04-kabu',
          title: 'Vencer o desafio de captura e derrotar Kabu',
          description: 'Complete a pontuação de fogo no campo (aproveite para capturar Litwick!) e derrote Ninetales, Arcanine e Centiskorch Gigantamax.',
        },
      ],
      keyEncounters: [
        { pokemonId: 422, name: 'Shellos', types: ['Water'], location: 'Galar Mine No. 2', method: 'Caverna / Subsolo', levelRange: 'Nv. 20–24', rate: 'Comum', beginnerTip: 'Gastrodon (Água/Terra) bloqueia bem Kabu e Raihan!', priority: 'essencial' },
        isShield
          ? { pokemonId: 453, name: 'Croagunk', types: ['Poison', 'Fighting'], location: 'Galar Mine No. 2', method: 'Caverna / Subsolo', levelRange: 'Nv. 20–24', rate: 'Exclusivo Shield', beginnerTip: 'Exclusivo de Shield; bom contra Piers.', priority: 'recomendado' }
          : { pokemonId: 559, name: 'Scraggy', types: ['Dark', 'Fighting'], location: 'Motostoke Outskirts', method: 'Grama Alta', levelRange: 'Nv. 22–25', rate: 'Exclusivo Sword', beginnerTip: 'Exclusivo de Sword.', priority: 'recomendado' },
        { pokemonId: 607, name: 'Litwick', types: ['Ghost', 'Fire'], location: 'Motostoke Stadium (Desafio)', method: 'Estático / Lendário', levelRange: 'Nv. 25', rate: 'Desafio Kabu', beginnerTip: 'Chandelure é um atacante especial fantástico!', priority: 'recomendado' },
        { pokemonId: 856, name: 'Hatenna', types: ['Psychic'], location: 'Motostoke Outskirts', method: 'Grama Alta', levelRange: 'Nv. 21–24', rate: 'Incomum', beginnerTip: 'Evolui para Hatterene (Psíquico/Fada).', priority: 'recomendado' },
        { pokemonId: 714, name: 'Noibat', types: ['Flying', 'Dragon'], location: 'Galar Mine No. 2', method: 'Caverna / Subsolo', levelRange: 'Nv. 21–24', rate: 'Raro', beginnerTip: 'Evolui para Noivern no Nv. 48.', priority: 'raro' },
      ],
      gymStrategy: {
        leader: 'Kabu',
        city: 'Motostoke',
        badgeName: 'Fire Badge',
        specialty: 'Fogo (Fire)',
        recommendedLevel: 27,
        acePokemon: 'Centiskorch (Nv. 27)',
        teamPokemon: [
          { pokemonId: 38, name: 'Ninetales', level: 25, types: ['Fire'], tip: 'Cuidado com Will-O-Wisp.' },
          { pokemonId: 59, name: 'Arcanine', level: 25, types: ['Fire'], tip: 'Intimidate reduz seu Ataque físico.' },
          { pokemonId: 851, name: 'Centiskorch', level: 27, types: ['Fire', 'Bug'], tip: 'Fraqueza 4x a Pedra (Rock Tomb / Ancient Power)!' },
        ],
        beginnerCounters: ['Drizzile', 'Drednaw', 'Coalossal / Carkol'],
        tactic: 'Drednaw ou Carkol com golpes de Pedra derrubam Centiskorch Dynamax rapidamente.',
      },
    },
    {
      id: 'swsh-cap-05',
      number: '05',
      title: 'Hammerlocke, Rota 6 & 4º Ginásio (Bea / Allister)',
      regionArea: 'Wild Area Norte → Hammerlocke → Rota 6 → Stow-on-Side',
      recommendedLevelRange: 'Nv. 30–37',
      summary:
        'Atravesse a metade norte da Wild Area, visite o cofre de Hammerlocke, pegue os fósseis de Galar na Rota 6, derrote Hop e encare o 4º Ginásio exclusivo de versão em Stow-on-Side.',
      beginnerNote: isShield
        ? 'Em Pokémon Shield o 4º Líder é Allister (Fantasma) — leve ataques Noturnos ou Fantasmas e cuidado com o Gengar Gigantamax dele!'
        : 'Em Pokémon Sword a 4ª Líder é Bea (Lutador) — ataques Voadores e Psíquicos vencem fácil!',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-gyms'],
      steps: [
        {
          id: 'swsh-05-wildnorth',
          title: 'Cruzar a Wild Area Norte (Bridge Field / Dusty Bowl / Lake of Outrage)',
          description: 'Aproveite o novo limite de captura para pegar Ralts, Rotom (se chover), Mimikyu ou Axew nos lagos e penhascos ao norte.',
        },
        {
          id: 'swsh-05-hammerlocke',
          title: 'Visitar o cofre em Hammerlocke e a Rota 6',
          description: 'Entregue fósseis para Cara Liss na Rota 6 (Dracovish, Dracozolt, Arctozolt, Arctovish) e capture Galarian Yamask, Silicobra e Trapinch.',
        },
        {
          id: 'swsh-05-gym4',
          title: `Derrotar ${isShield ? 'Allister' : 'Bea'} em Stow-on-Side`,
          description: `Supere o desafio giratório do estádio e vença ${isShield ? 'Gengar (Ghost Badge)' : 'Machamp (Fighting Badge)'}. Depois veja Bede destruir o mural!`,
        },
      ],
      keyEncounters: [
        { pokemonId: 882, name: 'Dracovish', types: ['Water', 'Dragon'], location: 'Rota 6 (Cara Liss)', method: 'Presente / Fóssil', levelRange: 'Nv. 10', rate: 'Fóssil', beginnerTip: 'Junte Fossilized Fish + Drake — Fishious Rend é absurdamente forte!', priority: 'essencial' },
        { pokemonId: 880, name: 'Dracozolt', types: ['Electric', 'Dragon'], location: 'Rota 6 (Cara Liss)', method: 'Presente / Fóssil', levelRange: 'Nv. 10', rate: 'Fóssil', beginnerTip: 'Junte Fossilized Bird + Drake.', priority: 'recomendado' },
        { pokemonId: 562, name: 'Yamask (Galar)', types: ['Ground', 'Ghost'], location: 'Rota 6', method: 'Grama Alta', levelRange: 'Nv. 29–33', rate: 'Comum', beginnerTip: 'Evolui para Runerigus passando sob o arco de pedra em Dusty Bowl após tomar 49+ dano.', priority: 'recomendado' },
        { pokemonId: 843, name: 'Silicobra', types: ['Ground'], location: 'Rota 6', method: 'Grama Alta', levelRange: 'Nv. 28–32', rate: 'Comum', beginnerTip: 'Evolui para Sandaconda.', priority: 'recomendado' },
        { pokemonId: 328, name: 'Trapinch', types: ['Ground'], location: 'Rota 6', method: 'Grama Alta', levelRange: 'Nv. 29–33', rate: 'Raro', beginnerTip: 'Evolui para Flygon (Terra/Dragão).', priority: 'recomendado' },
        { pokemonId: 280, name: 'Ralts', types: ['Psychic', 'Fairy'], location: 'Wild Area (Rolling Fields)', method: 'Grama Alta', levelRange: 'Nv. 11–18', rate: 'Clima Nevoeiro', beginnerTip: 'Gardevoir é excelente contra Bea e Piers!', priority: 'recomendado' },
        isShield
          ? { pokemonId: 222, name: 'Corsola (Galar)', types: ['Ghost'], location: "Giant's Mirror (Nublado)", method: 'Grama Alta', levelRange: 'Nv. 28–36', rate: 'Exclusivo Shield', beginnerTip: 'Ótima opção exclusiva de Shield.', priority: 'raro' }
          : { pokemonId: 627, name: 'Rufflet', types: ['Normal', 'Flying'], location: 'Bridge Field', method: 'Grama Alta', levelRange: 'Nv. 28–36', rate: 'Exclusivo Sword', beginnerTip: 'Exclusivo de Sword (Braviary).', priority: 'recomendado' },
      ],
      gymStrategy: isShield
        ? {
            leader: 'Allister',
            city: 'Stow-on-Side',
            badgeName: 'Ghost Badge',
            specialty: 'Fantasma (Ghost)',
            recommendedLevel: 36,
            acePokemon: 'Gengar (Nv. 36)',
            teamPokemon: [
              { pokemonId: 562, name: 'Yamask (Galar)', level: 34, types: ['Ground', 'Ghost'], tip: 'Fraco a Água, Planta, Fantasma e Noturno.' },
              { pokemonId: 778, name: 'Mimikyu', level: 34, types: ['Ghost', 'Fairy'], tip: 'Quebre Disguise no 1º turno e finalize com Aço ou Fantasma.' },
              { pokemonId: 864, name: 'Cursola', level: 35, types: ['Ghost'], tip: 'Alta Sp. Def; ataque fisicamente!' },
              { pokemonId: 94, name: 'Gengar', level: 36, types: ['Ghost', 'Poison'], tip: 'Forma Gigantamax; golpe Terra ou Psíquico acerta duro!' },
            ],
            beginnerCounters: ['Corviknight', 'Thievul', 'Grimmsnarl', 'Gyarados (Crunch)'],
            tactic: 'Ataques Noturnos e Terra resolvem todo o time de Allister com segurança.',
          }
        : {
            leader: 'Bea',
            city: 'Stow-on-Side',
            badgeName: 'Fighting Badge',
            specialty: 'Lutador (Fighting)',
            recommendedLevel: 36,
            acePokemon: 'Machamp (Nv. 36)',
            teamPokemon: [
              { pokemonId: 237, name: 'Hitmontop', level: 34, types: ['Fighting'], tip: 'Intimidate na entrada.' },
              { pokemonId: 675, name: 'Pangoro', level: 34, types: ['Fighting', 'Dark'], tip: 'Fraqueza 4x a Fada!' },
              { pokemonId: 865, name: "Sirfetch'd", level: 35, types: ['Fighting'], tip: 'Ataque duro; derrube com Voador.' },
              { pokemonId: 68, name: 'Machamp', level: 36, types: ['Fighting'], tip: 'Gigantamax Chi Strike sobe taxa de crítico.' },
            ],
            beginnerCounters: ['Corviknight', 'Hatterene / Gardevoir', 'Toxtricity'],
            tactic: 'Max Airstream de Corviknight ou golpes Fada/Psíquicos varrem Bea.',
          },
    },
    {
      id: 'swsh-cap-06',
      number: '06',
      title: 'Glimwood Tangle, Ballonlea & 5º Ginásio (Opal)',
      regionArea: 'Glimwood Tangle → Ballonlea Stadium',
      recommendedLevelRange: 'Nv. 34–39',
      summary:
        'Atravesse a floresta brilhante de Glimwood Tangle atrás de Ponyta de Galar (Shield), Sinistea e Impidimp, e responda o quiz ao vivo de Opal para conquistar a Fairy Badge.',
      beginnerNote:
        'As perguntas no meio da batalha de Opal dão buffs ou debuffs de stats — responda sempre com bom humor (diga 16 anos para a idade dela e escolha "Pink" ou "Omelette"!). Em Ballonlea você também pode trocar um Cufant/Yamask de Unova com um garoto perto da entrada.',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-gyms'],
      steps: [
        {
          id: 'swsh-06-glimwood',
          title: 'Explorar Glimwood Tangle até Ballonlea',
          description: 'Use os cogumelos luminosos para iluminar o caminho, capture Sinistea/Hattrem/Impidimp (e Ponyta de Galar no Shield!) e enfrente Bede antes do estádio.',
        },
        {
          id: 'swsh-06-opal',
          title: 'Vencer Opal em Ballonlea (5º Ginásio)',
          description: 'Responda corretamente o quiz de Opal para receber bônus de stats e garantir a Fairy Badge contra Alcremie Gigantamax.',
        },
      ],
      keyEncounters: [
        isShield
          ? { pokemonId: 77, name: 'Ponyta (Galar)', types: ['Psychic'], location: 'Glimwood Tangle', method: 'Grama Alta', levelRange: 'Nv. 34–36', rate: 'Exclusivo Shield', beginnerTip: 'Exclusivo de Shield muito procurado — evolui para Rapidash Psíquico/Fada!', priority: 'essencial' }
          : { pokemonId: 859, name: 'Impidimp', types: ['Dark', 'Fairy'], location: 'Glimwood Tangle', method: 'Grama Alta', levelRange: 'Nv. 33–36', rate: 'Comum', beginnerTip: 'Evolui para Grimmsnarl, ótimo atacante Sombrio/Fada.', priority: 'essencial' },
        { pokemonId: 854, name: 'Sinistea', types: ['Ghost'], location: 'Glimwood Tangle', method: 'Grama Alta', levelRange: 'Nv. 34–36', rate: 'Incomum', beginnerTip: 'Evolui para Polteageist com Cracked/Chipped Pot.', priority: 'recomendado' },
        { pokemonId: 876, name: 'Indeedee', types: ['Psychic', 'Normal'], location: 'Glimwood Tangle / Lake of Outrage', method: 'Grama Alta', levelRange: 'Nv. 34–36', rate: 'Raro', beginnerTip: 'Forma macho no Sword, fêmea no Shield!', priority: 'raro' },
      ],
      gymStrategy: {
        leader: 'Opal',
        city: 'Ballonlea',
        badgeName: 'Fairy Badge',
        specialty: 'Fada (Fairy)',
        recommendedLevel: 38,
        acePokemon: 'Alcremie (Nv. 38)',
        teamPokemon: [
          { pokemonId: 110, name: 'Weezing (Galar)', level: 36, types: ['Poison', 'Fairy'], tip: 'Imune a Terra se tiver Levitate; use Psíquico ou Aço.' },
          { pokemonId: 303, name: 'Mawile', level: 36, types: ['Steel', 'Fairy'], tip: 'Fraco a Fogo e Terra.' },
          { pokemonId: 468, name: 'Togekiss', level: 37, types: ['Fairy', 'Flying'], tip: 'Fraco a Aço, Elétrico, Gelo e Pedra.' },
          { pokemonId: 869, name: 'Alcremie', level: 38, types: ['Fairy'], tip: 'Forma Gigantamax; golpes de Aço (Corviknight/Excadrill) e Veneno vencem rápido!' },
        ],
        beginnerCounters: ['Corviknight (Iron Head)', 'Excadrill', 'Toxtricity', 'Coalossal'],
        tactic: 'Ataques de Aço e Veneno dominam o ginásio de Ballonlea — responda certo ao quiz para ganhar +2 de stats!',
      },
    },
    {
      id: 'swsh-cap-07',
      number: '07',
      title: `Rotas 7–8, Circhester & 6º Ginásio (${isShield ? 'Melony' : 'Gordie'})`,
      regionArea: 'Rota 7 → Rota 8 (Ruínas e Steamdrift Way) → Circhester Stadium',
      recommendedLevelRange: 'Nv. 39–44',
      summary:
        'Siga pelas Rotas 7 e 8 até a cidade nevada de Circhester, capture exclusivos como Galarian Darumaka (Sword) ou Eiscue (Shield) e conquiste a 6ª insígnia exclusiva da sua versão.',
      beginnerNote: isShield
        ? 'Em Pokémon Shield a 6ª Líder é Melony (Gelo) — leve ataques Lutador, Fogo e Pedra e quebre o Aurora Veil de Lapras Gigantamax!'
        : 'Em Pokémon Sword o 6º Líder é Gordie (Pedra) — golpes de Água, Planta e Terra varrem rapidamente o time dele!',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-gyms'],
      steps: [
        {
          id: 'swsh-07-routes',
          title: 'Atravessar a Rota 7 e as Ruínas da Rota 8',
          description: 'Enfrente Hop na saída de Hammerlocke, passe pela ponte da Rota 7 (Karrablast, Shelmet, Corviknight) e explore as ruínas da Rota 8 e o caminho nevado de Steamdrift Way até Circhester.',
        },
        {
          id: 'swsh-06-gym6',
          title: `Vencer ${isShield ? 'Melony' : 'Gordie'} em Circhester (6º Ginásio)`,
          description: `Supere as armadilhas de gelo/pedra do estádio e conquiste a ${isShield ? 'Ice Badge (Lapras GMax)' : 'Rock Badge (Coalossal GMax)'}.`,
        },
      ],
      keyEncounters: [
        isShield
          ? { pokemonId: 875, name: 'Eiscue', types: ['Ice'], location: 'Rota 10 / Lake of Outrage', method: 'Grama Alta', levelRange: 'Nv. 40–46', rate: 'Exclusivo Shield', beginnerTip: 'Ótimo contra Flygon de Raihan.', priority: 'recomendado' }
          : { pokemonId: 554, name: 'Darumaka (Galar)', types: ['Ice'], location: 'Rota 8 (Steamdrift Way)', method: 'Grama Alta', levelRange: 'Nv. 39–41', rate: 'Exclusivo Sword', beginnerTip: 'Evolua com Ice Stone para Darmanitan de Galar (um dos mais fortes do jogo)!', priority: 'essencial' },
        { pokemonId: 872, name: 'Snom', types: ['Ice', 'Bug'], location: 'Rota 8 (Steamdrift Way)', method: 'Grama Alta', levelRange: 'Nv. 39–42', rate: 'Comum', beginnerTip: 'Evolui para Frosmoth com amizade à noite!', priority: 'recomendado' },
        { pokemonId: 878, name: 'Cufant', types: ['Steel'], location: 'Rota 8 / Bridge Field', method: 'Grama Alta', levelRange: 'Nv. 38–42', rate: 'Incomum', beginnerTip: 'Evolui para Copperajah.', priority: 'recomendado' },
        { pokemonId: 704, name: 'Goomy', types: ['Dragon'], location: 'Lake of Outrage (Chuva)', method: 'Grama Alta', levelRange: 'Nv. 50+', rate: 'Exclusivo Shield', beginnerTip: 'Dragão pseudo-lendário exclusivo de Shield!', priority: 'raro' },
      ],
      gymStrategy: isShield
        ? {
            leader: 'Melony',
            city: 'Circhester',
            badgeName: 'Ice Badge',
            specialty: 'Gelo (Ice)',
            recommendedLevel: 42,
            acePokemon: 'Lapras (Nv. 42)',
            teamPokemon: [
              { pokemonId: 873, name: 'Frosmoth', level: 40, types: ['Ice', 'Bug'], tip: 'Fraqueza 4x a Fogo e Pedra.' },
              { pokemonId: 555, name: 'Darmanitan (Galar)', level: 40, types: ['Ice'], tip: 'Poder físico imenso.' },
              { pokemonId: 875, name: 'Eiscue', level: 41, types: ['Ice'], tip: 'Use golpe especial para passar pela Ice Face!' },
              { pokemonId: 131, name: 'Lapras', level: 42, types: ['Water', 'Ice'], tip: 'GMax Resonance cria Aurora Veil; use Elétrico/Lutador!' },
            ],
            beginnerCounters: ['Cinderace', 'Toxtricity', 'Lucario', 'Coalossal'],
            tactic: 'Ataques Lutadores e Elétricos resolvem rapidamente Lapras e Eiscue.',
          }
        : {
            leader: 'Gordie',
            city: 'Circhester',
            badgeName: 'Rock Badge',
            specialty: 'Pedra (Rock)',
            recommendedLevel: 42,
            acePokemon: 'Coalossal (Nv. 42)',
            teamPokemon: [
              { pokemonId: 689, name: 'Barbaracle', level: 40, types: ['Rock', 'Water'], tip: 'Fraqueza 4x a Planta.' },
              { pokemonId: 213, name: 'Shuckle', level: 40, types: ['Bug', 'Rock'], tip: 'Defesas altíssimas.' },
              { pokemonId: 874, name: 'Stonjourner', level: 41, types: ['Rock'], tip: 'Fraco a especial de Água/Planta.' },
              { pokemonId: 839, name: 'Coalossal', level: 42, types: ['Rock', 'Fire'], tip: 'Fraqueza 4x a Água e Terra!' },
            ],
            beginnerCounters: ['Inteleon', 'Rillaboom', 'Dracovish', 'Gastrodon'],
            tactic: 'Água e Terra liquidam quase todo o time de Gordie (especialmente Coalossal).',
          },
    },
    {
      id: 'swsh-cap-08',
      number: '08',
      title: 'Rota 9, Spikemuth & 7º Ginásio (Piers)',
      regionArea: 'Rota 9 → Spikemuth (Dark Gym)',
      recommendedLevelRange: 'Nv. 44–47',
      summary:
        'Consiga o upgrade aquático da Rotom Bike na Rota 9, capture Mareanie, Clobbopus e exclusivos aquáticos, enfrente o Team Yell nos becos de Spikemuth e derrote Piers sem Dynamax pela Dark Badge.',
      beginnerNote:
        'Spikemuth não possui Power Spot — nenhum dos dois lados pode usar Dynamax aqui! Golpes de Fada (Moonblast/Play Rough) e Lutador vencem toda a equipe de Piers.',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-gyms'],
      steps: [
        {
          id: 'swsh-08-route9',
          title: 'Liberar o upgrade aquático da Bike na Rota 9',
          description: 'Ajude o doutor contra o Team Yell na entrada da Rota 9 para liberar a navegação na água! Agora você também pode visitar Lake of Outrage na Wild Area atrás de Dreepy e Eeveelutions.',
        },
        {
          id: 'swsh-08-spikemuth',
          title: 'Enfrentar Marnie e atravessar o beco de Spikemuth',
          description: 'Junte-se a Marnie nos fundos do estádio para vencer os recrutas do Team Yell no corredor até o palco de Piers.',
        },
        {
          id: 'swsh-07-piers',
          title: 'Vencer Piers em Spikemuth (7º Ginásio)',
          description: 'Derrote Scrafty, Malamar, Skuntank e Obstagoon sem usar Dynamax para conquistar a Dark Badge.',
        },
      ],
      keyEncounters: [
        { pokemonId: 852, name: 'Clobbopus', types: ['Fighting'], location: 'Rota 9 (Circhester Bay)', method: 'Grama Alta', levelRange: 'Nv. 39–43', rate: 'Comum', beginnerTip: 'Evolui para Grapploct ao aprender Taunt.', priority: 'recomendado' },
        { pokemonId: 747, name: 'Mareanie', types: ['Poison', 'Water'], location: 'Rota 9', method: 'Surf', levelRange: 'Nv. 39–42', rate: 'Incomum', beginnerTip: 'Toxapex é um dos melhores tanques defensivos!', priority: 'recomendado' },
        { pokemonId: 885, name: 'Dreepy', types: ['Dragon', 'Ghost'], location: 'Lake of Outrage (Wild Area)', method: 'Grama Alta', levelRange: 'Nv. 50–52', rate: 'Raro', beginnerTip: 'Pseudo-lendário de Galar! Dragapult é sensacional.', priority: 'essencial' },
        isShield
          ? { pokemonId: 875, name: 'Eiscue', types: ['Ice'], location: 'Rota 10 / Lake of Outrage', method: 'Grama Alta', levelRange: 'Nv. 44–52', rate: 'Exclusivo Shield', beginnerTip: 'Ótimo contra Flygon de Raihan.', priority: 'raro' }
          : { pokemonId: 874, name: 'Stonjourner', types: ['Rock'], location: 'Rota 10 / Lake of Outrage', method: 'Grama Alta', levelRange: 'Nv. 44–52', rate: 'Exclusivo Sword', beginnerTip: 'Exclusivo de Pokémon Sword.', priority: 'raro' },
      ],
      gymStrategy: {
        leader: 'Piers',
        city: 'Spikemuth',
        badgeName: 'Dark Badge',
        specialty: 'Noturno (Sem Dynamax)',
        recommendedLevel: 46,
        acePokemon: 'Obstagoon (Nv. 46)',
        teamPokemon: [
          { pokemonId: 560, name: 'Scrafty', level: 44, types: ['Dark', 'Fighting'], tip: 'Fraqueza 4x a Fada!' },
          { pokemonId: 687, name: 'Malamar', level: 45, types: ['Dark', 'Psychic'], tip: 'Fraqueza 4x a Inseto!' },
          { pokemonId: 435, name: 'Skuntank', level: 45, types: ['Poison', 'Dark'], tip: 'Fraco apenas a Terra!' },
          { pokemonId: 862, name: 'Obstagoon', level: 46, types: ['Dark', 'Normal'], tip: 'Fraqueza 4x a Lutador — cuidado com Obstruct!' },
        ],
        beginnerCounters: ['Grimmsnarl', 'Gardevoir / Hatterene', 'Lucario', 'Excadrill'],
        tactic: 'Combine golpes Fada (Scrafty), Inseto (Malamar), Terra (Skuntank) e Lutador (Obstagoon).',
      },
    },
    {
      id: 'swsh-cap-09',
      number: '09',
      title: 'Hammerlocke Stadium & 8º Ginásio (Raihan)',
      regionArea: 'Hammerlocke Vault → Hammerlocke Stadium → Rota 10',
      recommendedLevelRange: 'Nv. 46–52',
      summary:
        'Retorne a Hammerlocke para enfrentar as Double Battles climáticas do líder mais forte de Galar, Raihan, garantir sua 8ª insígnia e cruzar a nevasca da Rota 10 até Wyndon!',
      beginnerNote:
        'O ginásio de Raihan funciona em Batalhas em Dupla usando tempestade de areia — leve ataques de Gelo, Fada ou Terra em área como Earthquake/Dazzling Gleam e lembre-se de que Duraludon é Aço/Dragão.',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-gyms'],
      steps: [
        {
          id: 'swsh-09-vault',
          title: 'Investigar os eventos de Hammerlocke com Leon e Sonia',
          description: 'Converse com os líderes antes de entrar no estádio final da Gym Challenge.',
        },
        {
          id: 'swsh-07-raihan',
          title: 'Derrotar Raihan em Hammerlocke (8º Ginásio)',
          description: 'Vença Gigalith, Flygon, Sandaconda e Duraludon Gigantamax para receber a Dragon Badge e liberar Pokémon até Nv. 100!',
        },
        {
          id: 'swsh-09-route10',
          title: 'Atravessar a Rota 10 (White Hill Station) até Wyndon',
          description: 'Capture Duraludon, Snom, Eiscue/Stonjourner e Darumaka na nevasca da Rota 10 até a estação de Wyndon.',
        },
      ],
      keyEncounters: [
        { pokemonId: 884, name: 'Duraludon', types: ['Steel', 'Dragon'], location: 'Rota 10', method: 'Grama Alta', levelRange: 'Nv. 46–48', rate: 'Raro', beginnerTip: 'Ótimo tipo Aço/Dragão com poucas fraquezas.', priority: 'raro' },
        { pokemonId: 447, name: 'Riolu', types: ['Fighting'], location: "Giant's Cap (Neve)", method: 'Grama Alta', levelRange: 'Nv. 28–32', rate: 'Raro', beginnerTip: 'Evolui para Lucario com amizade de dia.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Raihan',
        city: 'Hammerlocke',
        badgeName: 'Dragon Badge',
        specialty: 'Dragão / Clima (Double Battle)',
        recommendedLevel: 48,
        acePokemon: 'Duraludon (Nv. 48)',
        teamPokemon: [
          { pokemonId: 526, name: 'Gigalith', level: 46, types: ['Rock'], tip: 'Invoca Sandstorm.' },
          { pokemonId: 330, name: 'Flygon', level: 47, types: ['Ground', 'Dragon'], tip: 'Fraqueza 4x a Gelo.' },
          { pokemonId: 844, name: 'Sandaconda', level: 46, types: ['Ground'], tip: 'Derrube com Água ou Planta.' },
          { pokemonId: 884, name: 'Duraludon', level: 48, types: ['Steel', 'Dragon'], tip: 'Não tem fraqueza a Fada ou Gelo; ataque com Lutador ou Terra!' },
        ],
        beginnerCounters: ['Excadrill', 'Gastrodon', 'Gardevoir / Hatterene', 'Urshifu / Lucario'],
        tactic: 'Ataque Duraludon com golpes Lutador ou Terra (únicas fraquezas dele).',
      },
    },
    {
      id: 'swsh-cap-10',
      number: '10',
      title: 'Rose Tower, Darkest Day & Eternatus',
      regionArea: 'Wyndon → Rose Tower → Slumbering Weald → Energy Plant',
      recommendedLevelRange: 'Nv. 52–60',
      summary:
        'Dispute as primeiras fases do torneio em Wyndon, resgate Leon na Rose Tower, impeça o plano do Chairman Rose em Hammerlocke e derrote Eternamax Eternatus ao lado de Zacian e Zamazenta.',
      beginnerNote:
        'Não é necessário gastar Master Ball em Eternatus — sua captura ao final da fase Eternamax é 100% garantida com qualquer Pokébola!',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-rose', 'swsh-obj-leg-eternatus'],
      steps: [
        {
          id: 'swsh-10-semis-early',
          title: 'Vencer Marnie e Hop nas semifinais em Wyndon',
          description: 'Antes do jantar com Leon, vença as lutas de abertura do estádio de Wyndon.',
        },
        {
          id: 'swsh-08-rose',
          title: 'Vencer Oleana e Chairman Rose',
          description: 'Suba a Rose Tower contra a Macro Cosmos (encontre Oleana no topo), busque a espada e escudo em Slumbering Weald e derrote o time de Aço do Chairman Rose no Energy Plant.',
        },
        {
          id: 'swsh-08-eternatus',
          title: 'Derrotar e capturar Eternatus (Nv. 60)',
          description: 'Use os golpes assinatura de Zacian e Zamazenta para quebrar os escudos de Eternamax Eternatus e capturá-lo com qualquer Pokébola.',
        },
      ],
      keyEncounters: [
        { pokemonId: 890, name: 'Eternatus', types: ['Poison', 'Dragon'], location: 'Energy Plant', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x Garantido', beginnerTip: 'Entra direto no time ou Box após os créditos do evento.', priority: 'lendario' },
      ],
    },
    {
      id: 'swsh-cap-11',
      number: '11',
      title: 'Copa dos Campeões & Campeão Leon em Wyndon',
      regionArea: 'Wyndon Stadium (Champion Cup)',
      recommendedLevelRange: 'Nv. 60–65',
      summary:
        'Supere a fase final da Copa dos Campeões (Bede, Nessa, Allister/Bea, Raihan) e derrote o Campeão Leon diante de toda Galar para entrar no Hall of Fame.',
      beginnerNote:
        'O Charizard de Leon (Nv. 65 Gigantamax) tem Max Overgrowth (Planta) e Max Rockfall (Pedra) — mantenha seu atacante de Pedra ou Água com boa defesa!',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-champion'],
      steps: [
        {
          id: 'swsh-09-semis',
          title: 'Vencer as chaves finais da Copa dos Campeões',
          description: 'Derrote Bede (agora Líder de Fada!), Nessa, Allister/Bea e Raihan até chegar à final contra Leon.',
        },
        {
          id: 'swsh-09-leon',
          title: 'Vencer o Campeão Leon (Nv. 62–65)',
          description: 'Supere Aegislash, Haxorus, Dragapult, Seismitoad/Mr. Rime/Rhyperior, o inicial oposto e Gigantamax Charizard!',
        },
      ],
      keyEncounters: [
        { pokemonId: 4, name: 'Charmander GMax (Presente)', types: ['Fire'], location: 'Casa do Leon (Postwick)', method: 'Presente / Fóssil', levelRange: 'Nv. 5', rate: '1x Pós-Liga', beginnerTip: 'Suba ao quarto de Leon após os créditos para receber um Charmander capaz de Gigantamax!', priority: 'essencial' },
      ],
      gymStrategy: {
        leader: 'Leon (Campeão)',
        city: 'Wyndon Stadium',
        badgeName: 'Hall of Fame de Galar',
        specialty: 'Equipe Mista + GMax Charizard',
        recommendedLevel: 65,
        acePokemon: 'Charizard Gigantamax (Nv. 65)',
        teamPokemon: [
          { pokemonId: 681, name: 'Aegislash', level: 62, types: ['Steel', 'Ghost'], tip: 'Ataque quando estiver em Blade Forme.' },
          { pokemonId: 887, name: 'Dragapult', level: 62, types: ['Dragon', 'Ghost'], tip: 'Muito rápido; Fada e Gelo resolvem.' },
          { pokemonId: 612, name: 'Haxorus', level: 63, types: ['Dragon'], tip: 'Cuidado com Outrage e Poison Jab.' },
          { pokemonId: 6, name: 'Charizard', level: 65, types: ['Fire', 'Flying'], tip: 'Fraqueza 4x a Pedra — Stone Edge / Max Rockfall finaliza!' },
        ],
        beginnerCounters: ['Eternatus', 'Drednaw / Coalossal', 'Corviknight', 'Dragapult'],
        tactic: 'Guarde seu Dynamax especificamente para conter o Gigantamax Charizard final de Leon.',
      },
    },
    {
      id: 'swsh-cap-12',
      number: '12',
      title: `Pós-Jogo: Sordward & Shielbert, ${coverName}, Shiny Charm & Battle Tower`,
      regionArea: 'Slumbering Weald → Estádios → Energy Plant → Battle Tower',
      recommendedLevelRange: 'Nv. 65–75',
      summary:
        'Enfrente Sordward e Shielbert pelos ginásios de Galar, capture Zacian/Zamazenta no Tower Summit, pegue Type: Null, conquiste a Battle Tower em Single/Double e feche os 400 registros da Galar Dex.',
      beginnerNote:
        'Não esqueça do Type: Null gratuito com a NPC à esquerda na recepção da Battle Tower (também entrega todos os Memories para Silvally)! E lembre-se dos exclusivos da versão para fechar os 400.',
      missableAlerts: [],
      relatedAchievementIds: [
        'swsh-obj-hist-postgame',
        'swsh-obj-dex-galar',
        'swsh-obj-dex-shiny',
        'swsh-obj-leg-cover',
        'swsh-obj-bat-single',
        'swsh-obj-bat-double',
      ],
      steps: [
        {
          id: 'swsh-10-twins',
          title: 'Derrotar Sordward e Shielbert nos estádios de Galar',
          description: 'Defenda os 7 estádios contra os Dynamax descontrolados junto com Hop, Piers e os Líderes até a luta final em Hammerlocke.',
        },
        {
          id: 'swsh-10-cover',
          title: `Capturar ${coverName} (Nv. 70) e pegar Rusted ${isShield ? 'Shield' : 'Sword'}`,
          description: `Vença no Tower Summit em Hammerlocke e capture ${coverName} para completar sua dupla real! Em seguida vença Hop em Slumbering Weald.`,
        },
        {
          id: 'swsh-10-tower',
          title: 'Vencer Leon na Battle Tower (Single e Double) e pegar Shiny Charm',
          description: 'Pegue Type: Null no lobby, suba ao Master Ball Tier em Wyndon (use times de aluguel se quiser!) e visite o Hotel Ionia em Circhester após atingir 400 na Galar Dex.',
        },
      ],
      keyEncounters: [
        { pokemonId: coverId, name: coverName, types: isShield ? ['Fighting'] : ['Fairy'], location: 'Tower Summit', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Salve antes e use sua Master Ball ou Heavy/Fast/Ultra Balls.', priority: 'lendario' },
        { pokemonId: 772, name: 'Type: Null', types: ['Normal'], location: 'Battle Tower (Wyndon)', method: 'Presente / Fóssil', levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Presente gratuito da funcionária na recepção!', priority: 'lendario' },
        isShield
          ? { pokemonId: 780, name: 'Drampa', types: ['Normal', 'Dragon'], location: 'Lake of Outrage (Trovoada)', method: 'Grama Alta', levelRange: 'Nv. 50–52', rate: 'Exclusivo Shield', beginnerTip: 'Um dos exclusivos mais difíceis da Galar Dex!', priority: 'raro' }
          : { pokemonId: 776, name: 'Turtonator', types: ['Fire', 'Dragon'], location: 'Lake of Outrage (Sol forte)', method: 'Grama Alta', levelRange: 'Nv. 50–52', rate: 'Exclusivo Sword', beginnerTip: 'Um dos exclusivos mais difíceis da Galar Dex!', priority: 'raro' },
        isShield
          ? { pokemonId: 246, name: 'Larvitar', types: ['Rock', 'Ground'], location: 'Lake of Outrage (Nublado)', method: 'Grama Alta', levelRange: 'Nv. 50–52', rate: 'Exclusivo Shield', beginnerTip: 'Pseudo-lendário exclusivo de Shield!', priority: 'raro' }
          : { pokemonId: 633, name: 'Deino', types: ['Dark', 'Dragon'], location: 'Lake of Outrage (Chuva)', method: 'Grama Alta', levelRange: 'Nv. 50–52', rate: 'Exclusivo Sword', beginnerTip: 'Pseudo-lendário exclusivo de Sword!', priority: 'raro' },
      ],
    },
    {
      id: 'swsh-cap-13',
      number: '13',
      title: 'DLC Parte I: The Isle of Armor (Kubfu, Urshifu & Max Soup)',
      regionArea: 'Armor Station → Master Dojo → Towers of Darkness / Waters',
      recommendedLevelRange: 'Nv. 60–75 (Pós-Jogo)',
      summary:
        'Treine no Master Dojo com Mustard, conquiste Kubfu, escolha entre Tower of Darkness ou Tower of Waters para evoluir em Urshifu, ache os 151 Digletts de Alola e complete os 211 registros da Armor Dex.',
      beginnerNote:
        'Os 3 Max Mushrooms para a Max Soup crescem no mapa de Warm-Up Tunnel, Courageous Cavern e Forest of Focus após derrotar 3+ Max Raids! Ao encontrar 100 Diglett de Alola você recebe o inicial de Alola do seu tipo (Rowlet/Litten/Popplio).',
      missableAlerts: [],
      relatedAchievementIds: [
        'swsh-obj-dex-armor',
        'swsh-obj-leg-urshifu',
        'swsh-obj-ext-armor',
        'swsh-obj-ext-collection',
      ],
      steps: [
        {
          id: 'swsh-11-dojo',
          title: 'Completar os 3 desafios de Mustard e pegar Kubfu',
          description: 'Derrote Klara (Sword) / Avery (Shield), persiga Slowpoke de Galar, junte Max Mushrooms, escolha GMax Bulbasaur ou Squirtle e conquiste Kubfu.',
        },
        {
          id: 'swsh-11-tower',
          title: 'Vencer Tower of Darkness ou Tower of Waters + Mustard final',
          description: 'Aumente a amizade de Kubfu nos mirantes, vença a torre escolhida (único Pokémon permitido!), evolua para Urshifu, destrave a Max Soup e derrote Mustard.',
        },
        {
          id: 'swsh-11-digletts',
          title: 'Encontrar todos os 151 Digletts de Alola e fechar a Armor Dex',
          description: 'Fale com o Hiker na ponte de Fields of Honor para resgatar formas de Alola a cada marco e entregue os 211 registros para o Mark Charm!',
        },
      ],
      keyEncounters: [
        { pokemonId: 891, name: 'Kubfu', types: ['Fighting'], location: 'Master Dojo', method: 'Estático / Lendário', levelRange: 'Nv. 10', rate: '1x', beginnerTip: 'Suba ao Nv. 70 antes de entrar na Torre escolhida!', priority: 'lendario' },
        { pokemonId: 892, name: 'Urshifu', types: ['Fighting', 'Dark'], location: 'Towers (Isle of Armor)', method: 'Estático / Lendário', levelRange: 'Nv. 70+', rate: '1x', beginnerTip: 'Ataques assinatura Wicked Blow e Surging Strikes sempre dão acerto crítico!', priority: 'lendario' },
        { pokemonId: 637, name: 'Volcarona', types: ['Bug', 'Fire'], location: 'Loop Lagoon (Sol)', method: 'Grama Alta', levelRange: 'Nv. 60', rate: 'Spawn Fixo', beginnerTip: 'Um dos melhores atacantes especiais do jogo.', priority: 'recomendado' },
        { pokemonId: 570, name: 'Zorua', types: ['Dark'], location: 'Forest of Focus', method: 'Grama Alta', levelRange: 'Nv. 60', rate: 'Incomum', beginnerTip: 'Fácil de achar na neblina da floresta.', priority: 'recomendado' },
        isShield
          ? { pokemonId: 690, name: 'Skrelp', types: ['Poison', 'Water'], location: 'Workout Sea', method: 'Surf', levelRange: 'Nv. 60', rate: 'Exclusivo Shield', beginnerTip: 'Exclusivo de Isle of Armor (Shield).', priority: 'recomendado' }
          : { pokemonId: 692, name: 'Clauncher', types: ['Water'], location: 'Workout Sea', method: 'Surf', levelRange: 'Nv. 60', rate: 'Exclusivo Sword', beginnerTip: 'Exclusivo de Isle of Armor (Sword).', priority: 'recomendado' },
      ],
    },
    {
      id: 'swsh-cap-14',
      number: '14',
      title: 'DLC Parte II: The Crown Tundra (Calyrex, Regis, Aves & Dynamax Adventures)',
      regionArea: 'Freezington → Crown Shrine → Max Lair → Ballimere Lake',
      recommendedLevelRange: 'Nv. 65–80+',
      summary:
        'Ajude Peony nas 4 expedições lendárias da Crown Tundra: Calyrex + Glastrier/Spectrier, todos os Regis (incluindo Regigigas), as 3 Aves de Galar, as Dynamax Adventures e o Galarian Star Tournament!',
      beginnerNote:
        'Concluir as 4 expedições de Peony (incluindo a Ultra Beast Necrozma e o encontro com Poipole) desbloqueia o Galarian Star Tournament em Wyndon Stadium! Em Ballimere Lake há também o trio Swords of Justice (Cobalion, Terrakion, Virizion e Keldeo secreto).',
      missableAlerts: [],
      relatedAchievementIds: [
        'swsh-obj-dex-tundra',
        'swsh-obj-leg-calyrex',
        'swsh-obj-leg-regis',
        'swsh-obj-leg-birds',
        'swsh-obj-leg-da',
        'swsh-obj-ext-tundra',
      ],
      steps: [
        {
          id: 'swsh-12-calyrex',
          title: 'Completar a lenda de Calyrex e seu cavalo lendário',
          description: 'Cultive a cenoura correspondente em Snowslide Slope (Glastrier) ou Old Cemetery (Spectrier) e capture Calyrex unido no Crown Shrine.',
        },
        {
          id: 'swsh-12-regis',
          title: 'Capturar Regirock, Regice, Registeel, Regieleki/Regidrago e Regigigas',
          description: 'Abra as ruínas pela Crown Tundra, escolha entre Regieleki ou Regidrago no Split-Decision Ruins e, com os 5 Regis na equipe, ative o Max Raid de Regigigas em Giant’s Bed!',
        },
        {
          id: 'swsh-12-birds-swords',
          title: 'Aves de Galar, Swords of Justice e Keldeo',
          description: 'Persiga Articuno de Galar (Snowslide Slope), Zapdos de Galar (Wild Area) e Moltres de Galar (Isle of Armor). Procure pegadas para Cobalion, Terrakion e Virizion — depois cozinhe Curry perto da panela de Ballimere Lake para Keldeo!',
        },
        {
          id: 'swsh-12-da-star',
          title: 'Dynamax Adventures (Max Lair) e Galarian Star Tournament',
          description: 'Capture todos os lendários anteriores em Max Lair (odds de Shiny incríveis!), mostre Necrozma a Peony, pegue Poipole grátis e vença o Galarian Star Tournament em Wyndon!',
        },
      ],
      keyEncounters: [
        { pokemonId: 898, name: 'Calyrex', types: ['Psychic', 'Grass'], location: 'Crown Shrine', method: 'Estático / Lendário', levelRange: 'Nv. 80', rate: '1x', beginnerTip: 'Shadow Rider (Spectrier) e Ice Rider (Glastrier) dominam a Battle Tower!', priority: 'lendario' },
        { pokemonId: 894, name: 'Regieleki', types: ['Electric'], location: 'Split-Decision Ruins', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: 'Escolha 1', beginnerTip: 'Ou escolha Regidrago; o outro vem por troca para liberar Regigigas!', priority: 'lendario' },
        { pokemonId: 895, name: 'Regidrago', types: ['Dragon'], location: 'Split-Decision Ruins', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: 'Escolha 1', beginnerTip: 'Excelente escolha para colecionar.', priority: 'lendario' },
        { pokemonId: 486, name: 'Regigigas', types: ['Normal'], location: "Giant's Bed (Raid)", method: 'Estático / Lendário', levelRange: 'Nv. 100', rate: '1x (5 Regis no time)', beginnerTip: 'Leve todos os 5 Regis na equipe para ativar a den inativa!', priority: 'lendario' },
        { pokemonId: 144, name: 'Articuno (Galar)', types: ['Psychic', 'Flying'], location: 'Snowslide Slope', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Escolha o clone verdadeiro para começar a batalha.', priority: 'lendario' },
        { pokemonId: 145, name: 'Zapdos (Galar)', types: ['Fighting', 'Flying'], location: 'Wild Area', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Persegue-o pela Wild Area até cansá-lo.', priority: 'lendario' },
        { pokemonId: 146, name: 'Moltres (Galar)', types: ['Dark', 'Flying'], location: 'Isle of Armor', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Intercepte seu voo na entrada de Armor Station.', priority: 'lendario' },
        { pokemonId: 374, name: 'Beldum', types: ['Steel', 'Psychic'], location: 'Snowslide Slope', method: 'Grama Alta', levelRange: 'Nv. 60–65', rate: 'Raro', beginnerTip: 'Taxa de captura baixa — leve Timer Balls!', priority: 'raro' },
        isShield
          ? { pokemonId: 443, name: 'Gible', types: ['Dragon', 'Ground'], location: 'Tunnel to the Top', method: 'Caverna / Subsolo', levelRange: 'Nv. 60–65', rate: 'Exclusivo Shield', beginnerTip: 'Exclusivo da Crown Tundra em Shield!', priority: 'raro' }
          : { pokemonId: 371, name: 'Bagon', types: ['Dragon'], location: 'Tunnel to the Top', method: 'Caverna / Subsolo', levelRange: 'Nv. 60–65', rate: 'Exclusivo Sword', beginnerTip: 'Exclusivo da Crown Tundra em Sword!', priority: 'raro' },
      ],
    },
  ];
}
