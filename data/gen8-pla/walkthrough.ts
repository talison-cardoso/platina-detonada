import { WalkthroughChapter } from '@/lib/types';

export function getPlaChapters(): WalkthroughChapter[] {
  return [
    {
      id: 'pla-cap-01',
      number: '01',
      title: 'Prólogo em Jubilife Village & Rank 1 no Galaxy Team',
      regionArea: 'Prelude Beach → Jubilife Village → Obsidian Fieldlands (Aspiration Hill)',
      recommendedLevelRange: 'Nv. 5–12',
      summary:
        'Acorde nas terras antigas de Hisui com o Arc Phone, escolha Rowlet, Cyndaquil ou Oshawott com o Prof. Laventon, passe no exame de captura da Survey Corps e alcance o 1º Star Rank.',
      beginnerNote:
        'Legends: Arceus não tem ginásios: seu avanço depende de completar tarefas de pesquisa na Pokédex (capturas furtivas, golpes vistos, evoluções) para subir de Star Rank e liberar novas regiões e Pokébolas!',
      missableAlerts: [],
      relatedAchievementIds: ['pla-obj-hist-main'],
      steps: [
        {
          id: 'pla-01-intro',
          title: 'Escolher Rowlet, Cyndaquil ou Oshawott na praia',
          description: 'Receba seu inicial com o Prof. Laventon ao chegar em Hisui.',
        },
        {
          id: 'pla-01-intro-exam',
          title: 'Capturar Bidoof, Starly e Shinx no exame da Survey Corps',
          description: 'Conclua o teste inicial da Capitã Cyllene para entrar na equipe.',
        },
        {
          id: 'pla-01-rank1',
          title: 'Aprender Craft e reportar pesquisas ao Prof. Laventon',
          description: 'Fale com o professor em Fieldlands Camp para desbloquear Heavy Balls.',
        },
        {
          id: 'pla-01-rank1-star',
          title: 'Alcançar o 1º Star Rank no Galaxy Team',
          description: 'Libera novas receitas e o avanço pela história principal.',
        },
        {
          id: 'pla-01-fieldlands-prep',
          title: 'Capturar Eevee, Buizel e Chimchar perto da ponte inicial',
          description: 'Ainda em Obsidian Fieldlands, procure Eevee perto de Horseshoe Plains e Chimchar (via Request) ou Shinx/Starly/Budew para montar sua base de equipe!',
        },
      ],
      keyEncounters: [
        { pokemonId: 899, name: 'Wyrdeer', types: ['Normal', 'Psychic'], location: 'Obsidian Fieldlands (Stantler)', method: 'Grama Alta', levelRange: 'Nv. 21+', rate: 'Evolução de Hisui', beginnerTip: 'Use Psyshield Bash no estilo Agile 20x em Stantler para evoluir!', priority: 'recomendado' },
        { pokemonId: 403, name: 'Shinx', types: ['Electric'], location: 'Aspiration Hill', method: 'Grama Alta', levelRange: 'Nv. 3–7', rate: 'Comum', beginnerTip: 'Ótimo atacante Elétrico para o início.', priority: 'recomendado' },
        { pokemonId: 396, name: 'Starly', types: ['Normal', 'Flying'], location: 'Aspiration Hill / Horseshoe Plains', method: 'Grama Alta', levelRange: 'Nv. 2–6', rate: 'Comum', beginnerTip: 'Staraptor é excelente contra Lilligant de Hisui!', priority: 'essencial' },
        { pokemonId: 133, name: 'Eevee', types: ['Normal'], location: 'Horseshoe Plains', method: 'Grama Alta', levelRange: 'Nv. 5–9', rate: 'Raro', beginnerTip: 'Aproxime-se agachado na grama para não espantá-lo!', priority: 'raro' },
        { pokemonId: 406, name: 'Budew', types: ['Grass', 'Poison'], location: 'Floaro Gardens', method: 'Grama Alta', levelRange: 'Nv. 4–8', rate: 'Comum', beginnerTip: 'Roserade ajuda muito em Obsidian e Cobalt Coastlands.', priority: 'recomendado' },
      ],
    },
    {
      id: 'pla-cap-02',
      number: '02',
      title: 'Missão 7: Wyrdeer & Acalmar o Noble Kleavor (Obsidian Fieldlands)',
      regionArea: 'Deertrack Path → Heights Camp → Ramanas Island → Grandtree Arena',
      recommendedLevelRange: 'Nv. 14–22',
      summary:
        'Receba a montaria Wyrdeer com a Warden Mai, vença Lian na ponte de Deertrack Heights, explore Sandgem Flats (Scyther!) e enfrente o Noble Kleavor arremessando Forest Balms na Grandtree Arena.',
      beginnerNote:
        'Esquive (botão Y) na direção lateral quando Kleavor avançar para deixá-lo tonto nas árvores/paredes e abrir a janela de batalha Pokémon! Antes do chefe, visite Ramanas Island (ponte de pedra) para capturar Chimchar/Alpha Infernape depois.',
      missableAlerts: [],
      relatedAchievementIds: ['pla-obj-hist-main'],
      steps: [
        {
          id: 'pla-02-wyrdeer',
          title: 'Desbloquear Wyrdeer e atravessar Obsidian Fieldlands',
          description: 'Vença o Munchlax da Warden Mai em Deertrack Heights para liberar a montaria terrestre Wyrdeer e desbloqueie o Heights Camp.',
        },
        {
          id: 'pla-02-lian-scyther',
          title: 'Vencer Lian na Grandtree Arena',
          description: 'Derrote o Goomy de Lian (Nv. 15) e receba a receita dos Forest Balms.',
        },
        {
          id: 'pla-02-lian-scyther-catch',
          title: 'Capturar Scyther ao redor da Grandtree Arena (opcional)',
          description: 'Evolui para Kleavor (Black Augurite) ou Scizor (Metal Coat).',
        },
        {
          id: 'pla-02-kleavor',
          title: 'Acalmar o frenesi de Kleavor (Noble 1)',
          description: 'Enfrente Kleavor (Inseto/Pedra Nv. 18) com ataques de Água, Pedra ou Aço e acerte Forest Balms até acalmá-lo.',
        },
      ],
      keyEncounters: [
        { pokemonId: 900, name: 'Kleavor', types: ['Bug', 'Rock'], location: 'Grandtree Arena (Scyther + Black Augurite)', method: 'Grama Alta', levelRange: 'Nv. 18+', rate: 'Item de Graveler', beginnerTip: 'Ótimo atacante físico de Inseto/Pedra! Dropa Black Augurite de Graveler.', priority: 'essencial' },
        { pokemonId: 123, name: 'Scyther', types: ['Bug', 'Flying'], location: 'Grandtree Arena / Fieldlands', method: 'Grama Alta', levelRange: 'Nv. 14–18', rate: 'Incomum', beginnerTip: 'Evolui para Kleavor (Black Augurite) ou Scizor (Metal Coat)!', priority: 'essencial' },
        { pokemonId: 390, name: 'Chimchar', types: ['Fire'], location: 'Deertrack Heights (Request) / Ramanas Island', method: 'Grama Alta', levelRange: 'Nv. 10–14', rate: 'Raro', beginnerTip: 'Excelente opção de Fogo se você escolheu Rowlet ou Oshawott.', priority: 'recomendado' },
        { pokemonId: 215, name: 'Sneasel (Johto)', types: ['Dark', 'Ice'], location: 'Time-Space Distortion (Fieldlands)', method: 'Grama Alta', levelRange: 'Nv. 20+', rate: 'Distortion', beginnerTip: 'Distortions em Fieldlands trazem também Magnemite/Porygon/Jolteon!', priority: 'raro' },
      ],
      gymStrategy: {
        leader: 'Noble Kleavor (Lord of the Woods)',
        city: 'Grandtree Arena · Obsidian Fieldlands',
        badgeName: 'Forest Plate',
        specialty: 'Inseto / Pedra (Bug / Rock)',
        recommendedLevel: 18,
        acePokemon: 'Kleavor (Nv. 18)',
        teamPokemon: [
          { pokemonId: 900, name: 'Kleavor', level: 18, types: ['Bug', 'Rock'], moves: 'Stealth Rock, Air Slash, Silver Wind', tip: 'Fraco a Água, Pedra e Aço. Esquive das investidas para que ele bata no tronco e fique vulnerável!' },
        ],
        beginnerCounters: ['Dewott', 'Buizel / Floatzel', 'Gastrodon', 'Geodude / Graveler'],
        tactic: 'Jogue Forest Balms após cada esquiva lateral; mande um tipo Água quando Kleavor ficar atordoado.',
      },
    },
    {
      id: 'pla-cap-03',
      number: '03',
      title: 'Missão 8: Crimson Mirelands, Ursaluna & Noble Lilligant de Hisui',
      regionArea: 'Crimson Mirelands → Solaceon Ruins → Holm of Trials → Brava Arena',
      recommendedLevelRange: 'Nv. 24–33',
      summary:
        'Alcance o Star Rank 2 para abrir Crimson Mirelands, ajude Calaba e Arezu a libertar a montaria farejadora Ursaluna, derrote os bandidos Miss Fortune e acalme a Noble Lilligant de Hisui.',
      beginnerNote:
        'Lilligant de Hisui é Planta/Lutador (fraqueza 4x a Voador!). Staravia, Crobat ou Togetic liquidam a luta quando ela fica atordoada. Aproveite o pântano para capturar Ursaring, Goomy e Petilil!',
      missableAlerts: [],
      relatedAchievementIds: ['pla-obj-hist-main'],
      steps: [
        {
          id: 'pla-03-ursaluna',
          title: 'Vencer Calaba e os Bandits Miss Fortune nas Solaceon Ruins',
          description: 'Recupere o fragmento roubado para avançar a história em Crimson Mirelands.',
        },
        {
          id: 'pla-03-ursaluna-mount',
          title: 'Desbloquear a montaria farejadora Ursaluna',
          description: 'Permite localizar Peat Blocks e tesouros enterrados por toda Hisui.',
        },
        {
          id: 'pla-03-holm',
          title: 'Capturar Petilil, Teddiursa/Ursaring e Goomy no pântano',
          description: 'Use Ursaluna para desenterrar o Wall Fragment perto de Brava Arena e aproveite a área de Holm of Trials para capturar Goomy (evolui para Goodra de Hisui — Aço/Dragão!).',
        },
        {
          id: 'pla-03-lilligant',
          title: 'Acalmar Lilligant de Hisui (Noble 2)',
          description: 'Pule as ondas de choque na Brava Arena e finalize a luta com golpes Voadores (4x dano)!',
        },
      ],
      keyEncounters: [
        { pokemonId: 901, name: 'Ursaluna', types: ['Ground', 'Normal'], location: 'Crimson Mirelands (Ursaring + Peat Block Lua Cheia)', method: 'Grama Alta', levelRange: 'Nv. 30+', rate: 'Evolução de Hisui', beginnerTip: 'Use Ursaluna montaria para achar Peat Block e evolua numa noite de Lua Cheia!', priority: 'essencial' },
        { pokemonId: 704, name: 'Goomy', types: ['Dragon'], location: 'Holm of Trials (Mirelands)', method: 'Grama Alta', levelRange: 'Nv. 24–28', rate: 'Incomum', beginnerTip: 'Goodra de Hisui (Aço/Dragão) é um dos melhores tanques de todo o jogo!', priority: 'essencial' },
        { pokemonId: 549, name: 'Lilligant (Hisui)', types: ['Grass', 'Fighting'], location: 'Holm of Trials (Petilil + Sun Stone)', method: 'Grama Alta', levelRange: 'Nv. 25+', rate: 'Comum', beginnerTip: 'Rápida e poderosa com Victory Dance!', priority: 'recomendado' },
        { pokemonId: 393, name: 'Piplup', types: ['Water'], location: 'Cobalt Coastlands (Islespy Shore)', method: 'Grama Alta', levelRange: 'Nv. 25+', rate: 'Dica próxima área', beginnerTip: 'Já fique atento quando abrir o próximo mapa!', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Noble Lilligant (Lady of the Ridge)',
        city: 'Brava Arena · Crimson Mirelands',
        badgeName: 'Meadow Plate',
        specialty: 'Planta / Lutador (Grass / Fighting)',
        recommendedLevel: 30,
        acePokemon: 'Lilligant de Hisui (Nv. 30)',
        teamPokemon: [
          { pokemonId: 549, name: 'Lilligant (Hisui)', level: 30, types: ['Grass', 'Fighting'], moves: 'Leaf Blade, Energy Ball, Drain Punch', tip: 'Fraqueza 4x a Voador! Preste atenção no ritmo dos saltos.' },
        ],
        beginnerCounters: ['Staravia / Staraptor', 'Crobat', 'Togetic / Togekiss', 'Quilava'],
        tactic: 'Esquive na direção do som de cada salto/onda e use um ataque Voador forte para tirar enorme vida de Lilligant.',
      },
    },
    {
      id: 'pla-cap-04',
      number: '04',
      title: 'Missão 10: Cobalt Coastlands, Basculegion & Noble Arcanine de Hisui',
      regionArea: 'Cobalt Coastlands → Veilstone Cape → Crossing Slope → Firespit Island',
      recommendedLevelRange: 'Nv. 34–44',
      summary:
        'Alcance o Rank 3 para explorar Cobalt Coastlands, navegue pelas águas com a montaria Basculegion, capture Growlithe/Qwilfish de Hisui e Piplup, vença os Miss Fortune e acalme o imenso Noble Arcanine de Hisui.',
      beginnerNote:
        'Arcanine de Hisui é Fogo/Pedra (fraqueza 4x a Água e Terra!). Use Basculegion, Samurott, Floatzel ou Gastrodon após atordoá-lo.',
      missableAlerts: [],
      relatedAchievementIds: ['pla-obj-hist-main'],
      steps: [
        {
          id: 'pla-04-basculegion',
          title: 'Conseguir o alimento favorito de Basculegion',
          description: 'Ajude Iscan em Veilstone Cape capturando um Dusclops (noite) e libere Basculegion para surfar, pular e arremessar Pokébolas sobre o mar.',
        },
        {
          id: 'pla-04-coast-captures',
          title: 'Capturar Growlithe ou Qwilfish de Hisui (opcional)',
          description: 'Growlithe fica em Windbreak Stand e Qwilfish perto de Tranquility Cove.',
        },
        {
          id: 'pla-04-coast-piplup',
          title: 'Capturar Piplup em Islespy Shore (opcional)',
          description: 'Spawn raro na costa — aproxime-se agachado ou com Stealth Spray.',
        },
        {
          id: 'pla-04-arcanine',
          title: 'Acalmar Arcanine de Hisui (Noble 3)',
          description: 'Vença Palina/Miss Fortune, cuidado com as barreiras de fogo em cruz na Firespit Island e acerte Balms no tempo entre os saltos para interromper o golpe máximo.',
        },
      ],
      keyEncounters: [
        { pokemonId: 902, name: 'Basculegion', types: ['Water', 'Ghost'], location: 'Islespy Shore', method: 'Surf', levelRange: 'Nv. 30+', rate: '294 dano recuo sem desmaiar', beginnerTip: 'Basculin White-Striped foge muito rápido — use Stealth Spray e Feather Balls!', priority: 'essencial' },
        { pokemonId: 58, name: 'Growlithe (Hisui)', types: ['Fire', 'Rock'], location: 'Windbreak Stand', method: 'Grama Alta', levelRange: 'Nv. 28–34', rate: 'Incomum', beginnerTip: 'Evolui para Arcanine de Hisui com Fire Stone!', priority: 'essencial' },
        { pokemonId: 904, name: 'Overqwil', types: ['Dark', 'Poison'], location: 'Tranquility Cove (Qwilfish de Hisui)', method: 'Surf', levelRange: 'Nv. 30+', rate: 'Barb Barrage (Strong) 20x', beginnerTip: 'Única fraqueza é Terra — excelente tanque!', priority: 'recomendado' },
        { pokemonId: 393, name: 'Piplup', types: ['Water'], location: 'Islespy Shore', method: 'Grama Alta', levelRange: 'Nv. 25–30', rate: 'Raro', beginnerTip: 'Ótima opção para completar os iniciais de Sinnoh.', priority: 'raro' },
      ],
      gymStrategy: {
        leader: 'Noble Arcanine (Lord of the Isles)',
        city: 'Firespit Island · Cobalt Coastlands',
        badgeName: 'Flame Plate',
        specialty: 'Fogo / Pedra (Fire / Rock)',
        recommendedLevel: 36,
        acePokemon: 'Arcanine de Hisui (Nv. 36)',
        teamPokemon: [
          { pokemonId: 59, name: 'Arcanine (Hisui)', level: 36, types: ['Fire', 'Rock'], moves: 'Rock Slide, Flame Charge, Crunch', tip: 'Fraqueza 4x a Água e Terra! Lance Balms enquanto ele carrega o ataque de fogo ao redor da arena.' },
        ],
        beginnerCounters: ['Samurott (Hisui)', 'Basculegion', 'Gastrodon', 'Ursaluna'],
        tactic: 'Encha-o de Balms durante o carregamento central para abrir uma grande janela de batalha com ataques de Água ou Terra.',
      },
    },
    {
      id: 'pla-cap-05',
      number: '05',
      title: 'Missão 11: Coronet Highlands, Sneasler & Noble Electrode de Hisui',
      regionArea: 'Coronet Highlands → Wayward Cave → Celestica Trail → Moonview Arena',
      recommendedLevelRange: 'Nv. 43–52',
      summary:
        'Suba as montanhas com a montaria escaladora Sneasler, encontre Ingo no Wayward Cave, habilite os 28 Unowns no caderno, capture Gible/Sneasel-Hisui/Rotom e acalme o veloz Noble Electrode de Hisui.',
      beginnerNote:
        'Electrode de Hisui é Elétrico/Planta (Nv. 46) — Fogo, Gelo e Veneno batem super efetivo! Fique de olho em Time-Space Distortions em Coronet Highlands para capturar Shieldon e Cranidos (exclusivos de Distortion!).',
      missableAlerts: [],
      relatedAchievementIds: ['pla-obj-hist-main', 'pla-obj-ext-unown'],
      steps: [
        {
          id: 'pla-05-sneasler',
          title: 'Liberar Sneasler em Coronet Highlands',
          description: 'Atravesse a Wayward Cave de Hisui ao lado de Ingo para conquistar a mochila de escalada do Sneasler e habilitar o Summit Camp.',
        },
        {
          id: 'pla-05-highlands-rare',
          title: 'Capturar Sneasel de Hisui em Celestica Trail (opcional)',
          description: 'Evolui para Sneasler usando Razor Claw durante o dia!',
        },
        {
          id: 'pla-05-highlands-gible',
          title: 'Capturar Gible em Clamberclaw Cliffs (opcional)',
          description: 'Garchomp é excelente para o pós-jogo e a luta contra Volo.',
        },
        {
          id: 'pla-05-highlands-rotom',
          title: 'Capturar Rotom em Sacred Plaza (opcional)',
          description: 'Procure-o escondido nas caixas de madeira da praça.',
        },
        {
          id: 'pla-05-electrode',
          title: 'Acalmar Electrode de Hisui (Noble 4)',
          description: 'Corra em círculos para fugir dos Voltorbs teleguiados e da onda de energia antes de acertar Balms após a explosão de Electrode.',
        },
      ],
      keyEncounters: [
        { pokemonId: 903, name: 'Sneasler', types: ['Fighting', 'Poison'], location: 'Celestica Trail (Sneasel Hisui + Razor Claw Dia)', method: 'Grama Alta', levelRange: 'Nv. 36+', rate: 'Comum', beginnerTip: 'Excelente velocidade e Dire Claw venenoso.', priority: 'essencial' },
        { pokemonId: 443, name: 'Gible', types: ['Dragon', 'Ground'], location: 'Clamberclaw Cliffs', method: 'Grama Alta', levelRange: 'Nv. 34–38', rate: 'Incomum', beginnerTip: 'Garchomp é excelente para o pós-jogo e Volo!', priority: 'essencial' },
        { pokemonId: 479, name: 'Rotom', types: ['Electric', 'Ghost'], location: 'Sacred Plaza', method: 'Grama Alta', levelRange: 'Nv. 35–40', rate: 'Incomum', beginnerTip: 'Compre os aparelhos do Ginter em Jubilife para mudar a forma!', priority: 'recomendado' },
        { pokemonId: 408, name: 'Cranidos / Shieldon', types: ['Rock'], location: 'Time-Space Distortion (Highlands)', method: 'Grama Alta', levelRange: 'Nv. 40+', rate: 'Distortion Rara', beginnerTip: 'Único lugar para capturar ambos os fósseis em Hisui!', priority: 'raro' },
      ],
      gymStrategy: {
        leader: 'Noble Electrode (Lord of the Hollow)',
        city: 'Moonview Arena · Coronet Highlands',
        badgeName: 'Zap Plate',
        specialty: 'Elétrico / Planta (Electric / Grass)',
        recommendedLevel: 46,
        acePokemon: 'Electrode de Hisui (Nv. 46)',
        teamPokemon: [
          { pokemonId: 101, name: 'Electrode (Hisui)', level: 46, types: ['Electric', 'Grass'], moves: 'Self-Destruct, Chloroblast, Thunderbolt', tip: 'Fraco a Fogo, Gelo, Veneno e Inseto. Aproveite a brecha logo após ele explodir!' },
        ],
        beginnerCounters: ['Typhlosion (Hisui)', 'Arcanine (Hisui)', 'Sneasler', 'Weavile / Mamoswine'],
        tactic: 'Corra lateralmente sem parar até a explosão elétrica azul; logo depois use Fogo ou Veneno.',
      },
    },
    {
      id: 'pla-cap-06',
      number: '06',
      title: 'Missão 12: Alabaster Icelands, Braviary & Noble Avalugg de Hisui',
      regionArea: 'Alabaster Icelands → Snowpoint Temple → Bonechill Wastes → Icepeak Arena',
      recommendedLevelRange: 'Nv. 52–60',
      summary:
        'Sobrevoe Hisui de ponta a ponta com a montaria Braviary de Hisui, capture Zorua de Hisui (uma das estrelas da região!), Riolu e Rufflet, acalme o colossal Noble Avalugg (Nv. 56) e use o voo para caçar as 107 Wisps!',
      beginnerNote:
        'Avalugg de Hisui é Gelo/Pedra (fraqueza 4x a Aço e Lutador!) — Sneasler, Lucario ou Goodra de Hisui resolvem instantaneamente.',
      missableAlerts: [],
      relatedAchievementIds: ['pla-obj-hist-main', 'pla-obj-ext-wisps'],
      steps: [
        {
          id: 'pla-06-braviary',
          title: 'Vencer Sabi no Snowpoint Temple',
          description: 'Resolva os enigmas de estátuas dos Regis e derrote a guardiã.',
        },
        {
          id: 'pla-06-braviary-mount',
          title: 'Desbloquear a montaria voadora Braviary de Hisui',
          description: 'Facilita muito coletar as 107 Wisps e os 28 Unowns restantes!',
        },
        {
          id: 'pla-06-zorua-riolu',
          title: 'Capturar Zorua de Hisui em Bonechill Wastes (opcional)',
          description: 'Encontrado nos túneis subterrâneos de gelo (Normal/Fantasma!).',
        },
        {
          id: 'pla-06-zorua-riolu-catch',
          title: 'Capturar Riolu em Icebound Falls (opcional)',
          description: 'Evolui para Lucario com amizade durante o dia.',
        },
        {
          id: 'pla-06-zorua-rufflet',
          title: 'Capturar Rufflet em Heart’s Crag (opcional)',
          description: 'Evolui para Braviary de Hisui no Nv. 54.',
        },
        {
          id: 'pla-06-avalugg',
          title: 'Acalmar o gigante Avalugg de Hisui (Noble 5)',
          description: 'Esquive das rajadas de gelo laterais na Icepeak Arena e acalme o último dos 5 Nobres.',
        },
      ],
      keyEncounters: [
        { pokemonId: 570, name: 'Zorua (Hisui)', types: ['Normal', 'Ghost'], location: 'Bonechill Wastes (Subsolo)', method: 'Caverna / Subsolo', levelRange: 'Nv. 26–30', rate: 'Comum', beginnerTip: 'Zoroark de Hisui tem apenas 1 fraqueza (Noturno)!', priority: 'essencial' },
        { pokemonId: 628, name: 'Braviary (Hisui)', types: ['Psychic', 'Flying'], location: 'Heart’s Crag (Rufflet Nv. 54)', method: 'Grama Alta', levelRange: 'Nv. 54+', rate: 'Comum', beginnerTip: 'Atacante especial excelente!', priority: 'recomendado' },
        { pokemonId: 447, name: 'Riolu', types: ['Fighting'], location: 'Icebound Falls', method: 'Grama Alta', levelRange: 'Nv. 30–35', rate: 'Incomum', beginnerTip: 'Evolui para Lucario com amizade de dia.', priority: 'recomendado' },
        { pokemonId: 713, name: 'Avalugg (Hisui)', types: ['Ice', 'Rock'], location: 'Icepeak Arena (Bergmite)', method: 'Grama Alta', levelRange: 'Nv. 37+', rate: 'Evolução', beginnerTip: 'Bergmite evolui no Nv. 37 em Hisui.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Noble Avalugg (Lord of the Tundra)',
        city: 'Icepeak Arena · Alabaster Icelands',
        badgeName: 'Icicle Plate',
        specialty: 'Gelo / Pedra (Ice / Rock)',
        recommendedLevel: 56,
        acePokemon: 'Avalugg de Hisui (Nv. 56)',
        teamPokemon: [
          { pokemonId: 713, name: 'Avalugg (Hisui)', level: 56, types: ['Ice', 'Rock'], moves: 'Mountain Gale, Ice Beam, Crunch', tip: 'Fraqueza 4x a Aço e Lutador! Cuidado com o feixe central.' },
        ],
        beginnerCounters: ['Sneasler', 'Lucario', 'Goodra (Hisui)', 'Lilligant (Hisui)'],
        tactic: 'Esquive dos cacos de gelo nas laterais da arena estreita e mande Close Combat/Flash Cannon quando abrir a batalha.',
      },
    },
    {
      id: 'pla-cap-07',
      number: '07',
      title: 'Missões 13–18: Fenda no Céu, Red Chain, Dialga & Palkia',
      regionArea: 'Lagos de Hisui → Shrouded Ruins → Temple of Sinnoh',
      recommendedLevelRange: 'Nv. 60–68',
      summary:
        'Sobreviva à expulsão de Jubilife com Volo e Cogita, forje a Red Chain nos três lagos, escolha ajudar Adaman (Diamond) ou Irida (Pearl), derrote Kamado e enfrente Dialga e Palkia (Forma Origin) no Temple of Sinnoh!',
      beginnerNote:
        'Leve bastante Ultra Balls e Revives antes de subir o Temple of Sinnoh — além do lendário escolhido primeiro, você enfrenta o segundo na Forma Origin com mecânica de ação + Balms!',
      missableAlerts: [],
      relatedAchievementIds: ['pla-obj-hist-main', 'pla-obj-leg-origin'],
      steps: [
        {
          id: 'pla-07-chain',
          title: 'Superar a prova de Uxie (Lago Acuity)',
          description: 'Responda o enigma dos olhos: 6, 0, 1, 3, 1.',
        },
        {
          id: 'pla-07-chain-mesprit',
          title: 'Superar a prova de Mesprit (Lago Verity)',
          description: 'Responda às perguntas do guardião para obter sua parte da corrente.',
        },
        {
          id: 'pla-07-chain-azelf',
          title: 'Superar a prova de Azelf e forjar a Red Chain',
          description: 'Acerte Azelf com Balms/Sticky Globs no Lago Valor para concluir a corrente.',
        },
        {
          id: 'pla-07-kamado',
          title: 'Vencer Beni no Mt. Coronet',
          description: 'Primeira batalha antes de alcançar o Comandante.',
        },
        {
          id: 'pla-07-kamado-battle',
          title: 'Derrotar o Comandante Kamado',
          description: 'Enfrente Braviary, Golem, Clefable e Snorlax (Nv. 59–61).',
        },
        {
          id: 'pla-07-temple',
          title: 'Capturar o primeiro lendário (Dialga ou Palkia)',
          description: 'Enfrente o dragão escolhido em combate normal no Temple of Sinnoh.',
        },
        {
          id: 'pla-07-temple-origin',
          title: 'Derrotar e capturar o segundo lendário (Forma Origin)',
          description: 'Use Balms e a Origin Ball no topo do templo para subir os créditos!',
        },
      ],
      keyEncounters: [
        { pokemonId: 483, name: 'Dialga', types: ['Steel', 'Dragon'], location: 'Temple of Sinnoh', method: 'Estático / Lendário', levelRange: 'Nv. 65', rate: '1x', beginnerTip: 'Pegue o Adamant Crystal com Adaman depois!', priority: 'lendario' },
        { pokemonId: 484, name: 'Palkia', types: ['Water', 'Dragon'], location: 'Temple of Sinnoh', method: 'Estático / Lendário', levelRange: 'Nv. 65', rate: '1x', beginnerTip: 'Pegue o Lustrous Globe com Irida depois!', priority: 'lendario' },
      ],
    },
    {
      id: 'pla-cap-08',
      number: '08',
      title: 'Pós-Jogo (Missões 19–26): Todas as Plates, Volo & Giratina',
      regionArea: 'Lagos → Firespit → Moonview → Snowpoint Temple → Temple of Sinnoh → Turnback Cave',
      recommendedLevelRange: 'Nv. 68–76',
      summary:
        'Aceite a busca pelas Plates restantes com Cogita para capturar o Trio do Lago, Heatran, Cresselia e Regigigas — culminando no duelo épico contra Volo + 2 formas de Giratina e captura na Turnback Cave!',
      beginnerNote:
        'Volo usa 6 Pokémon Nv. 68 (Spiritomb, Roserade, Togekiss, Lucario, Arcanine-Hisui e Garchomp) e logo em seguida você enfrenta Giratina Altered (Nv. 70) + Giratina Origin (Nv. 70) SEM cura entre fases! Leve Cresselia (Lunar Blessing cura HP!), Goodra-Hisui, Ursaluna e Max Revives!',
      missableAlerts: [],
      relatedAchievementIds: [
        'pla-obj-hist-volo',
        'pla-obj-leg-trio',
        'pla-obj-leg-heatran',
        'pla-obj-leg-cresselia',
        'pla-obj-leg-regigigas',
      ],
      steps: [
        {
          id: 'pla-08-plates',
          title: 'Capturar Uxie, Mesprit e Azelf nos lagos de Hisui',
          description: 'Conclua a missão pós-jogo dos três guardiões dos lagos.',
        },
        {
          id: 'pla-08-plates-heatran',
          title: 'Capturar Heatran (Lava Dome Sanctuary)',
          description: 'Use Sticky Globs ou bolas de lama para quebrar o escudo.',
        },
        {
          id: 'pla-08-plates-cresselia',
          title: 'Capturar Cresselia (Moonview Arena)',
          description: 'Acalme o lendário — Lunar Blessing ajuda muito contra Volo!',
        },
        {
          id: 'pla-08-plates-regigigas',
          title: 'Capturar Regigigas (Snowpoint Temple B5F)',
          description: 'Leve as 3 Plates dos Regis (Icicle, Stone, Iron).',
        },
        {
          id: 'pla-08-volo',
          title: 'Vencer Volo + Giratina (3 fases) no Temple of Sinnoh',
          description: 'Supere os 6 Pokémon de Volo e as 2 formas de Giratina sem cura entre elas!',
        },
        {
          id: 'pla-08-volo-turnback',
          title: 'Capturar Giratina na Turnback Cave (Missão 26)',
          description: 'Localizada em Cobalt Coastlands — vem com o Griseous Core.',
        },
      ],
      keyEncounters: [
        { pokemonId: 487, name: 'Giratina', types: ['Ghost', 'Dragon'], location: 'Turnback Cave (Cobalt Coastlands)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Vem com o Griseous Core para alternar à forma Origin.', priority: 'lendario' },
        { pokemonId: 485, name: 'Heatran', types: ['Fire', 'Steel'], location: 'Lava Dome Sanctuary', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Jogue Sticky Globs ou bolas de lama para quebrar o escudo!', priority: 'lendario' },
        { pokemonId: 488, name: 'Cresselia', types: ['Psychic'], location: 'Moonview Arena', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Lunar Blessing torna ela incrível contra Volo!', priority: 'lendario' },
        { pokemonId: 486, name: 'Regigigas', types: ['Normal'], location: 'Snowpoint Temple (B5F)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Leve as 3 Plates dos Regis (Icicle, Stone, Iron)!', priority: 'lendario' },
        { pokemonId: 480, name: 'Uxie / Mesprit / Azelf', types: ['Psychic'], location: 'Lagos de Hisui', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x cada', beginnerTip: 'Salve antes de iniciar cada captura.', priority: 'lendario' },
      ],
      gymStrategy: {
        leader: 'Volo + Giratina (3 Fases)',
        city: 'Temple of Sinnoh',
        badgeName: 'Spooky Plate',
        specialty: 'Equipe de 6 + Giratina Altered/Origin',
        recommendedLevel: 72,
        acePokemon: 'Giratina Origin (Nv. 70)',
        teamPokemon: [
          { pokemonId: 442, name: 'Spiritomb', level: 68, types: ['Ghost', 'Dark'], tip: 'Única fraqueza é Fada (Moonblast/Play Rough).' },
          { pokemonId: 445, name: 'Garchomp', level: 68, types: ['Dragon', 'Ground'], tip: 'Gelo ou Fada resolve antes do Earth Power!' },
          { pokemonId: 468, name: 'Togekiss', level: 68, types: ['Fairy', 'Flying'], tip: 'Aço, Elétrico ou Gelo batem forte.' },
          { pokemonId: 487, name: 'Giratina', level: 70, types: ['Ghost', 'Dragon'], tip: 'Tem 2 vidas (Altered → Origin) sem cura entre elas — use Fada/Gelo/Noturno!' },
        ],
        beginnerCounters: ['Cresselia (Lunar Blessing)', 'Goodra (Hisui)', 'Ursaluna', 'Weavile / Togekiss'],
        tactic: 'Economize seus Pokémon de Fada/Gelo para Garchomp e Giratina; use Cresselia para curar o time e gastar turnos com segurança.',
      },
    },
    {
      id: 'pla-cap-09',
      number: '09',
      title: 'Missão 27: Forças da Natureza (Enamorus), Pokédex 242, Shiny Charm & Arceus',
      regionArea: 'Hisui → Scarlet Bog → Hall of Origin → Manaphy/Shaymin/Darkrai',
      recommendedLevelRange: 'Nv. 70–80',
      summary:
        'Capture Tornadus, Thundurus, Landorus e Enamorus (Request #94), busque os míticos opcionais (Manaphy/Phione, Shaymin, Darkrai), reúna as 107 Wisps (Spiritomb), alcance 237 não-míticos + Research 10 para o Shiny Charm e enfrente Arceus!',
      beginnerNote:
        'Dica para o Request #94: use Stealth Spray + Smoke Bombs para se aproximar dos 4 gênios sem levar tornados e quebre os escudos com Jet Balls ou Sticky Globs! Para o Request de Manaphy, leve Mantyke, Buizel e Overqwil no time ao passar no arco da praia de Cobalt Coastlands à noite!',
      missableAlerts: [],
      relatedAchievementIds: [
        'pla-obj-hist-arceus',
        'pla-obj-dex-hisui',
        'pla-obj-dex-research10',
        'pla-obj-leg-forces',
        'pla-obj-leg-arceus',
        'pla-obj-ext-rank',
      ],
      steps: [
        {
          id: 'pla-09-forces',
          title: 'Request #94: capturar Tornadus (Alabaster Icelands)',
          description: 'Aparece durante nevasca em Bonechill Wastes.',
        },
        {
          id: 'pla-09-forces-thundurus',
          title: 'Request #94: capturar Thundurus (Cobalt Coastlands)',
          description: 'Aparece durante tempestade em Sand’s Reach.',
        },
        {
          id: 'pla-09-forces-landorus',
          title: 'Request #94: capturar Landorus (Obsidian Fieldlands)',
          description: 'Localizado em Ramanas Island.',
        },
        {
          id: 'pla-09-forces-enamorus',
          title: 'Request #94: capturar Enamorus (Scarlet Bog)',
          description: 'Liberado após atingir Research 10 nos 3 gênios anteriores.',
        },
        {
          id: 'pla-09-mythicals',
          title: 'Coletar as 107 Wisps e capturar Spiritomb',
          description: 'Entregue todas para Vessa em Jubilife Village.',
        },
        {
          id: 'pla-09-mythicals-manaphy',
          title: 'Capturar Manaphy e Phione (Request #66)',
          description: 'Leve Buizel, Mantyke e Overqwil sob o arco da praia ao entardecer!',
        },
        {
          id: 'pla-09-mythicals-bonus',
          title: 'Capturar Shaymin/Darkrai (opcional — bônus de save)',
          description: 'Shaymin exige save de Sword/Shield; Darkrai exige save de BDSP.',
        },
        {
          id: 'pla-09-arceus',
          title: 'Alcançar 237 espécies e vencer Arceus (Hall of Origin)',
          description: 'Suba a escada celeste com a Azure Flute para conquistar a Legend Plate!',
        },
        {
          id: 'pla-09-arceus-charm',
          title: 'Atingir Research 10 em toda a Hisui Dex e pegar Shiny Charm',
          description: 'Entregue a pesquisa completa ao Prof. Laventon em Jubilife.',
        },
      ],
      keyEncounters: [
        { pokemonId: 493, name: 'Arceus', types: ['Normal'], location: 'Hall of Origin', method: 'Estático / Lendário', levelRange: 'Nv. 75', rate: '1x', beginnerTip: 'Traz a exclusiva Legend Plate que sempre muda para o tipo super efetivo!', priority: 'lendario' },
        { pokemonId: 641, name: 'Tornadus', types: ['Flying'], location: 'Bonechill Wastes (Nevasca)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Quebre o escudo com 3 Jet Balls/Sticky Globs.', priority: 'lendario' },
        { pokemonId: 642, name: 'Thundurus', types: ['Electric', 'Flying'], location: 'Sand’s Reach (Tempestade)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Use Basculegion para pular e jogar bolas.', priority: 'lendario' },
        { pokemonId: 645, name: 'Landorus', types: ['Ground', 'Flying'], location: 'Ramanas Island', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Leve Smoke Bombs!', priority: 'lendario' },
        { pokemonId: 905, name: 'Enamorus', types: ['Fairy', 'Flying'], location: 'Scarlet Bog', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Aparece após completar Research 10 nos 3 anteriores.', priority: 'lendario' },
        { pokemonId: 442, name: 'Spiritomb', types: ['Ghost', 'Dark'], location: 'Shrouded Ruins (107 Wisps)', method: 'Estático / Lendário', levelRange: 'Nv. 60', rate: '1x', beginnerTip: 'Depois da captura ele pode reaparecer raro em Shrouded Ruins!', priority: 'raro' },
        { pokemonId: 490, name: 'Manaphy', types: ['Water'], location: 'Seaside Hollow (Request #66)', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x (+3 Phione)', beginnerTip: 'Leve Buizel, Mantyke e Overqwil sob o arco no mar ao entardecer!', priority: 'lendario' },
        { pokemonId: 492, name: 'Shaymin / Darkrai', types: ['Grass'], location: 'Floaro Gardens / Clamberclaw', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: 'Bônus Save SwSh / BDSP', beginnerTip: 'Shaymin exige save de Sword/Shield; Darkrai exige save de BDSP.', priority: 'lendario' },
      ],
      gymStrategy: {
        leader: 'Arceus (The Original One)',
        city: 'Hall of Origin · Temple of Sinnoh',
        badgeName: 'Legend Plate',
        specialty: 'Todos os Tipos (Balm Boss)',
        recommendedLevel: 75,
        acePokemon: 'Arceus (Nv. 75)',
        teamPokemon: [
          { pokemonId: 493, name: 'Arceus', level: 75, types: ['Normal'], moves: 'Judgment, Recover, Calm Mind', tip: 'Muda de tipo para ter vantagem — foque em esquivar bem das ondas e usar a opção de manter progresso caso caia!' },
        ],
        beginnerCounters: ['Ursaluna', 'Goodra (Hisui)', 'Cresselia', 'Garchomp'],
        tactic: 'Leve Survival Charms vendidos em Jubilife para aguentar mais golpes na fase de ação!',
      },
    },
    {
      id: 'pla-cap-10',
      number: '10',
      title: '100% em Hisui: Path of Solitude, Eternal Battle Reverie & Requests',
      regionArea: 'Jubilife Training Grounds → Dormitório → Toda Hisui',
      recommendedLevelRange: 'Nv. 75–100',
      summary:
        'Finalize os 122 Requests secundários (incluindo os Massive Mass Outbreaks do Daybreak), colete todos os 28 Unowns, vença as revanches de Ingo/Wardens, domine o Path of Solitude e alcance 50+ lutas na Eternal Battle Reverie!',
      beginnerNote:
        'Guarde Grit Rocks ao liberar espécies no ranque de pesquisa — usar Effort Levels 10 facilita imensamente cada Path of Solitude!',
      missableAlerts: [],
      relatedAchievementIds: [
        'pla-obj-dex-perfect',
        'pla-obj-bat-solitude',
        'pla-obj-bat-reverie',
        'pla-obj-ext-requests',
      ],
      steps: [
        {
          id: 'pla-10-requests',
          title: 'Finalizar todos os 122 Requests secundários',
          description: 'Conclua cada pedido do quadro de Jubilife e dos NPCs de Hisui.',
        },
        {
          id: 'pla-10-requests-mmo',
          title: 'Concluir Massive Mass Outbreaks e aperfeiçoar a Pokédex',
          description: 'Use Aguav Berries com Munchlax e preencha os selos brilhantes das espécies.',
        },
        {
          id: 'pla-10-battles',
          title: 'Completar os desafios do Path of Solitude',
          description: 'Desafie o dojo com cada espécie solicitada (use Effort Levels 10!).',
        },
        {
          id: 'pla-10-battles-rematches',
          title: 'Vencer as revanches de Ingo e dos Wardens',
          description: 'Enfrente os treinadores aprimorados no Training Grounds.',
        },
        {
          id: 'pla-10-battles-reverie',
          title: 'Alcançar 50+ lutas na Eternal Battle Reverie',
          description: 'Durma na cama do seu quarto em Jubilife para iniciar as hordas de Arceus.',
        },
      ],
      keyEncounters: [
        { pokemonId: 201, name: 'Unown (28 formas)', types: ['Psychic'], location: 'Toda Hisui (incluindo Jubilife)', method: 'Estático / Lendário', levelRange: 'Nv. 15–50', rate: '28x', beginnerTip: 'Após capturar os 28, Alphas Unown começam a aparecer em Solaceon Ruins!', priority: 'raro' },
      ],
    },
  ];
}
