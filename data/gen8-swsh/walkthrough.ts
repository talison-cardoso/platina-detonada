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
      regionArea: 'Postwick → Wedgehurst → Rotas 1–2 → Wild Area Sul',
      recommendedLevelRange: 'Nv. 5–16',
      summary:
        'Escolha entre Grookey, Scorbunny ou Sobble ao lado de Hop, encontre o lobo misterioso na neblina de Slumbering Weald e chegue de trem até a Wild Area de Galar.',
      beginnerNote:
        'Na Wild Area você encontra Pokémon muito mais fortes do que os da história — evite tentar capturar encontros "muito fortes" antes de ganhar as primeiras insígnias.',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-gyms'],
      steps: [
        {
          id: 'swsh-01-starter',
          title: 'Escolher inicial com Leon em Postwick',
          description: 'Receba Grookey, Scorbunny ou Sobble e o Dynamax Band após encontrar o lobo lendário em Slumbering Weald.',
        },
        {
          id: 'swsh-01-wildarea',
          title: 'Atravessar a Wild Area até Motostoke',
          description: 'Pegue a Dynamax Band com a Sonia, teste Max Raid Battles em Rolling Fields e chegue à estação de Motostoke para o cadastro na Gym Challenge.',
        },
      ],
      keyEncounters: [
        {
          pokemonId: 821,
          name: 'Rookidee',
          types: ['Flying'],
          location: 'Rotas 1 e 2',
          method: 'Grama Alta',
          levelRange: 'Nv. 3–6',
          rate: 'Comum',
          beginnerTip: 'Excelente aliado voador para Milo e para toda a campanha (Corviknight)!',
          priority: 'essencial',
        },
      ],
    },
    {
      id: 'swsh-cap-02',
      number: '02',
      title: 'Rota 3, Galar Mine & 1º Ginásio (Milo)',
      regionArea: 'Motostoke → Rota 3 → Galar Mine → Rota 4 → Turffield',
      recommendedLevelRange: 'Nv. 16–22',
      summary:
        'Enfrente Bede na Galar Mine, capture exclusivos na Rota 4/Rolling Fields e conquiste a Grass Badge de Milo em Turffield Stadium.',
      beginnerNote:
        'Milo usa Eldegoss Gigantamax/Dynamax Nv. 20 — Scorbunny, Rookidee ou Sizzlipede da Rota 3 resolvem facilmente.',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-gyms'],
      steps: [
        {
          id: 'swsh-02-mine',
          title: 'Atravessar Galar Mine e vencer Bede',
          description: 'Explore a mina (capture Rolycoly e Diglett) e saia para a Rota 4 rumo a Turffield.',
        },
        {
          id: 'swsh-02-milo',
          title: 'Derrotar Milo em Turffield Stadium',
          description: 'Complete a missão de pastorear Wooloo no estádio e vença Gossifleur e Eldegoss.',
        },
      ],
      keyEncounters: [
        isShield
          ? { pokemonId: 270, name: 'Lotad', types: ['Water', 'Grass'], location: 'Rota 2 / Wild Area (Chuva)', method: 'Grama Alta', levelRange: 'Nv. 6–14', rate: 'Exclusivo Shield', beginnerTip: 'Ótimo contra Nessa!', priority: 'recomendado' }
          : { pokemonId: 273, name: 'Seedot', types: ['Grass'], location: 'Rota 2 / Wild Area', method: 'Grama Alta', levelRange: 'Nv. 6–14', rate: 'Exclusivo Sword', beginnerTip: 'Ótimo contra Nessa!', priority: 'recomendado' },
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
        'Pegue o Toxel gratuito no Nursery da Rota 5, ganhe o Tart/Sweet Apple em Hammerlocke depois e vença o ginásio Aquático de Nessa.',
      beginnerNote:
        'No Day Care da Rota 5 uma treinadora entrega Toxel Nv. 1 de graça! Evolua-o para Toxtricity no Nv. 30.',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-gyms'],
      steps: [
        {
          id: 'swsh-03-toxel',
          title: 'Receber Toxel e enfrentar Team Yell na Rota 5',
          description: 'Derrote os recrutas do Team Yell, ganhe a Rotom Bike e siga para Hulbury.',
        },
        {
          id: 'swsh-03-nessa',
          title: 'Vencer o puzzle de água e derrotar Nessa',
          description: 'Abra as barreiras de água no estádio de Hulbury e vença Drednaw Dynamax pela Water Badge.',
        },
      ],
      keyEncounters: [
        { pokemonId: 848, name: 'Toxel', types: ['Electric', 'Poison'], location: 'Rota 5 (Nursery)', method: 'Presente / Fóssil', levelRange: 'Nv. 1', rate: '1x', beginnerTip: 'Ótimo atacante Elétrico para Nessa.', priority: 'essencial' },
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
        'Encontre Marnie em Motostoke, atravesse a Galar Mine No. 2 ao lado de Bede e conquiste a Fire Badge de Kabu.',
      beginnerNote:
        'Na missão do estádio de Kabu, capture ou derrote Litwick/Vulpix/Sizzlipede para marcar 5 pontos — você pode capturar Sizzlipede aqui se ainda não tiver um!',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-gyms'],
      steps: [
        {
          id: 'swsh-04-mine2',
          title: 'Passar pela Galar Mine No. 2',
          description: 'Enfrente Bede e capture Chewtle/Shellos/Croagunk (Shield) antes de retornar a Motostoke.',
        },
        {
          id: 'swsh-04-kabu',
          title: 'Vencer o desafio e derrotar Kabu',
          description: 'Complete a pontuação de fogo no campo e derrote Ninetales, Arcanine e Centiskorch.',
        },
      ],
      keyEncounters: [
        { pokemonId: 422, name: 'Shellos', types: ['Water'], location: 'Galar Mine No. 2', method: 'Grama Alta', levelRange: 'Nv. 20–24', rate: 'Comum', beginnerTip: 'Gastrodon (Água/Terra) bloqueia bem Kabu e Raihan!', priority: 'recomendado' },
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
        'Explore Hammerlocke (fósseis da Rota 6), derrote Hop e encare o 4º Ginásio exclusivo de versão em Stow-on-Side.',
      beginnerNote: isShield
        ? 'Em Pokémon Shield o 4º Líder é Allister (Fantasma) — leve ataques Noturnos ou Fantasmas e cuidado com o Gengar Gigantamax dele!'
        : 'Em Pokémon Sword a 4ª Líder é Bea (Lutador) — ataques Voadores e Psíquicos vencem fácil!',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-gyms'],
      steps: [
        {
          id: 'swsh-05-hammerlocke',
          title: 'Visitar o cofre em Hammerlocke e a Rota 6',
          description: 'Entregue fósseis para Cara Liss na Rota 6 e prepare o time contra o líder exclusivo da versão.',
        },
        {
          id: 'swsh-05-gym4',
          title: `Derrotar ${isShield ? 'Allister' : 'Bea'} em Stow-on-Side`,
          description: `Supere o desafio giratório do estádio e vença ${isShield ? 'Gengar (Ghost Badge)' : 'Machamp (Fighting Badge)'}.`,
        },
      ],
      keyEncounters: [
        { pokemonId: 882, name: 'Dracovish', types: ['Water', 'Dragon'], location: 'Rota 6 (Cara Liss)', method: 'Presente / Fóssil', levelRange: 'Nv. 10', rate: 'Fóssil', beginnerTip: 'Junte Fossilized Fish + Drake para criar Dracovish!', priority: 'essencial' },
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
        'Atravesse a floresta brilhante de Glimwood Tangle, capture exclusivos em Ballonlea e responda o quiz ao vivo de Opal para conquistar a Fairy Badge.',
      beginnerNote:
        'As perguntas no meio da batalha de Opal dão buffs ou debuffs de stats — responda sempre com bom humor (diga 16 anos para a idade dela e escolha "Pink" ou "Omelette"!).',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-gyms'],
      steps: [
        {
          id: 'swsh-06-glimwood',
          title: 'Explorar Glimwood Tangle até Ballonlea',
          description: 'Atravesse a floresta iluminada por cogumelos, enfrente Bede pelo caminho e cure o time em Ballonlea.',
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
          : { pokemonId: 859, name: 'Impidimp', types: ['Dark', 'Fairy'], location: 'Glimwood Tangle', method: 'Grama Alta', levelRange: 'Nv. 33–36', rate: 'Comum', beginnerTip: 'Evolui para Grimmsnarl, ótimo atacante Sombrio/Fada.', priority: 'recomendado' },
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
      regionArea: 'Rota 7 → Rota 8 → Circhester Stadium',
      recommendedLevelRange: 'Nv. 39–44',
      summary:
        'Siga pelas Rotas 7 e 8 até a cidade nevada de Circhester, enfrente Hop e conquiste a 6ª insígnia exclusiva da sua versão.',
      beginnerNote: isShield
        ? 'Em Pokémon Shield a 6ª Líder é Melony (Gelo) — leve ataques Lutador, Fogo e Pedra e quebre o Aurora Veil de Lapras Gigantamax!'
        : 'Em Pokémon Sword o 6º Líder é Gordie (Pedra) — golpes de Água, Planta e Terra varrem rapidamente o time dele!',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-gyms'],
      steps: [
        {
          id: 'swsh-07-routes',
          title: 'Atravessar as Rotas 7 e 8 até Circhester',
          description: 'Explore as ruínas da Rota 8, capture exclusivos da região nevada e chegue ao estádio de Circhester.',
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
          : { pokemonId: 554, name: 'Darumaka (Galar)', types: ['Ice'], location: 'Rota 8', method: 'Grama Alta', levelRange: 'Nv. 39–41', rate: 'Exclusivo Sword', beginnerTip: 'Evolua com Ice Stone para Darmanitan de Galar!', priority: 'essencial' },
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
        'Consiga o upgrade aquático da Rotom Bike na Rota 9, enfrente o Team Yell nos becos de Spikemuth e derrote Piers sem Dynamax pela Dark Badge.',
      beginnerNote:
        'Spikemuth não possui Power Spot — nenhum dos dois lados pode usar Dynamax aqui! Golpes de Fada (Moonblast/Play Rough) e Lutador vencem toda a equipe de Piers.',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-gyms'],
      steps: [
        {
          id: 'swsh-08-route9',
          title: 'Liberar o upgrade aquático da Bike na Rota 9',
          description: 'Ajude o doutor contra o Team Yell na entrada da Rota 9 para atravessar as águas até Spikemuth.',
        },
        {
          id: 'swsh-07-piers',
          title: 'Vencer Piers em Spikemuth (7º Ginásio)',
          description: 'Derrote Scrafty, Malamar, Skuntank e Obstagoon sem usar Dynamax para conquistar a Dark Badge.',
        },
      ],
      keyEncounters: [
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
      regionArea: 'Hammerlocke Vault → Hammerlocke Stadium',
      recommendedLevelRange: 'Nv. 46–50',
      summary:
        'Retorne a Hammerlocke para enfrentar as Double Battles climáticas do líder mais forte de Galar, Raihan, e garantir sua 8ª e última insígnia!',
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
          description: 'Vença Gigalith, Flygon, Sandaconda e Duraludon Gigantamax para receber a Dragon Badge!',
        },
      ],
      keyEncounters: [],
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
        'Resgate Leon na Rose Tower, impeça o plano do Chairman Rose em Hammerlocke e derrote Eternamax Eternatus ao lado de Zacian e Zamazenta.',
      beginnerNote:
        'Não é necessário gastar Master Ball em Eternatus — sua captura ao final da fase Eternamax é 100% garantida com qualquer Pokébola!',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-rose', 'swsh-obj-leg-eternatus'],
      steps: [
        {
          id: 'swsh-08-rose',
          title: 'Vencer Oleana e Chairman Rose',
          description: 'Suba a Rose Tower contra a Macro Cosmos e derrote o time de Aço do Chairman Rose no Energy Plant.',
        },
        {
          id: 'swsh-08-eternatus',
          title: 'Derrotar e capturar Eternatus (Nv. 60)',
          description: 'Use os golpes assinatura de Zacian e Zamazenta para quebrar os escudos de Eternamax Eternatus e capturá-lo.',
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
        'Supere as quartas, semifinais (Nessa, Allister/Bea, Raihan) e derrote o Campeão Leon diante de toda Galar para entrar no Hall of Fame.',
      beginnerNote:
        'O Charizard de Leon (Nv. 65 Gigantamax) tem Max Overgrowth (Planta) e Max Rockfall (Pedra) — mantenha seu atacante de Pedra ou Água com boa defesa!',
      missableAlerts: [],
      relatedAchievementIds: ['swsh-obj-hist-champion'],
      steps: [
        {
          id: 'swsh-09-semis',
          title: 'Vencer as chaves da Copa dos Campeões',
          description: 'Derrote Marnie, Hop, Bede e os líderes classificados até chegar à final contra Leon.',
        },
        {
          id: 'swsh-09-leon',
          title: 'Vencer o Campeão Leon (Nv. 62–65)',
          description: 'Supere Aegislash, Haxorus, Dragapult, Seismitoad/Mr. Rime/Rhyperior, o inicial oposto e Gigantamax Charizard!',
        },
      ],
      keyEncounters: [],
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
        'Enfrente Sordward e Shielbert pelos ginásios de Galar, capture Zacian/Zamazenta no Tower Summit, conquiste a Battle Tower em Single/Double e feche os 400 registros da Galar Dex.',
      beginnerNote:
        'Não esqueça do Type: Null gratuito com a NPC à esquerda na recepção da Battle Tower!',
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
          description: 'Defenda os 7 estádios contra os Dynamax descontrolados junto com Hop, Piers e os Líderes.',
        },
        {
          id: 'swsh-10-cover',
          title: `Capturar ${coverName} (Nv. 70) e pegar Rusted ${isShield ? 'Shield' : 'Sword'}`,
          description: `Vença no Tower Summit em Hammerlocke e capture ${coverName} para completar sua dupla real!`,
        },
        {
          id: 'swsh-10-tower',
          title: 'Vencer Leon na Battle Tower (Single e Double) e pegar Shiny Charm',
          description: 'Suba ao Master Ball Tier em Wyndon e visite o Hotel Ionia em Circhester após atingir 400 na Galar Dex.',
        },
      ],
      keyEncounters: [
        { pokemonId: coverId, name: coverName, types: isShield ? ['Fighting'] : ['Fairy'], location: 'Tower Summit', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Salve antes e use sua Master Ball ou Heavy/Fast/Ultra Balls.', priority: 'lendario' },
      ],
    },
    {
      id: 'swsh-cap-13',
      number: '13',
      title: 'DLC Parte I: The Isle of Armor (Kubfu, Urshifu & Max Soup)',
      regionArea: 'Armor Station → Master Dojo → Towers of Darkness / Waters',
      recommendedLevelRange: 'Nv. 60–75 (Pós-Jogo)',
      summary:
        'Treine no Master Dojo com Mustard, conquiste Kubfu, escolha entre Tower of Darkness ou Tower of Waters para evoluir em Urshifu e complete os 211 registros da Armor Dex.',
      beginnerNote:
        'Os 3 Max Mushrooms para a Max Soup crescem no mapa de Warm-Up Tunnel, Courageous Cavern e Forest of Focus após derrotar 3+ Max Raids!',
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
          description: 'Derrote Klara/Avery, escolha GMax Bulbasaur ou Squirtle e crie amizade com Kubfu nos mirantes da ilha.',
        },
        {
          id: 'swsh-11-tower',
          title: 'Vencer Tower of Darkness ou Tower of Waters + Mustard final',
          description: 'Evolua Kubfu para Urshifu, destrave a Max Soup e complete os 210–211 registros da Isle of Armor Dex.',
        },
      ],
      keyEncounters: [
        { pokemonId: 892, name: 'Urshifu', types: ['Fighting', 'Dark'], location: 'Towers (Isle of Armor)', method: 'Estático / Lendário', levelRange: 'Nv. 70+', rate: '1x', beginnerTip: 'Ataques assinatura Wicked Blow e Surging Strikes sempre dão acerto crítico!', priority: 'lendario' },
      ],
    },
    {
      id: 'swsh-cap-14',
      number: '14',
      title: 'DLC Parte II: The Crown Tundra (Calyrex, Regis, Aves & Dynamax Adventures)',
      regionArea: 'Freezington → Crown Shrine → Max Lair → Ballimere Lake',
      recommendedLevelRange: 'Nv. 65–80+',
      summary:
        'Ajude Peony nas 4 expedições lendárias da Crown Tundra: Calyrex + Glastrier/Spectrier, todos os Regis (incluindo Regigigas), as 3 Aves de Galar e as Dynamax Adventures.',
      beginnerNote:
        'Concluir as 4 expedições de Peony desbloqueia o Galarian Star Tournament em Wyndon Stadium!',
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
          title: 'Capturar todos os Regis, as 3 Aves de Galar e Necrozma no Max Lair',
          description: 'Abra as ruínas de Regirock/Regice/Registeel/Regieleki ou Regidrago, persiga Articuno/Zapdos/Moltres de Galar e encerre a missão da Ultra Beast nas Dynamax Adventures.',
        },
      ],
      keyEncounters: [
        { pokemonId: 898, name: 'Calyrex', types: ['Psychic', 'Grass'], location: 'Crown Shrine', method: 'Estático / Lendário', levelRange: 'Nv. 80', rate: '1x', beginnerTip: 'Shadow Rider (Spectrier) e Ice Rider (Glastrier) dominam a Battle Tower e o Galarian Star Tournament!', priority: 'lendario' },
      ],
    },
  ];
}
