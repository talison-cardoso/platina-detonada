import { WalkthroughChapter } from '@/lib/types';

export function getPlaChapters(): WalkthroughChapter[] {
  return [
    {
      id: 'pla-cap-01',
      number: '01',
      title: 'Prólogo em Jubilife Village & Rank 1 no Galaxy Team',
      regionArea: 'Prelude Beach → Jubilife Village → Obsidian Fieldlands',
      recommendedLevelRange: 'Nv. 5–12',
      summary:
        'Acorde nas terras antigas de Hisui com o Arc Phone, escolha Rowlet, Cyndaquil ou Oshawott com o Prof. Laventon e passe no teste inicial de captura para entrar na Survey Corps.',
      beginnerNote:
        'Legends: Arceus não tem ginásios: seu avanço depende de completar missões de pesquisa na Pokédex para subir de Star Rank e desbloquear novas regiões e itens.',
      missableAlerts: [],
      relatedAchievementIds: ['pla-obj-hist-main'],
      steps: [
        {
          id: 'pla-01-intro',
          title: 'Escolher inicial e ingressar na Survey Corps',
          description: 'Escolha Rowlet, Cyndaquil ou Oshawott na praia, conheça a Capitã Cyllene e capture Bidoof, Starly e Shinx para o exame inicial.',
        },
        {
          id: 'pla-01-rank1',
          title: 'Alcançar o 1º Star Rank e conhecer o Training Grounds',
          description: 'Reporte suas primeiras páginas ao Prof. Laventon em Fieldlands Camp para desbloquear Heavy Balls e o ranque 1.',
        },
      ],
      keyEncounters: [
        { pokemonId: 899, name: 'Wyrdeer', types: ['Normal', 'Psychic'], location: 'Obsidian Fieldlands (Stantler)', method: 'Grama Alta', levelRange: 'Nv. 21+', rate: 'Evolução de Hisui', beginnerTip: 'Pegue um Stantler cedo para liberar Wyrdeer na Pokédex depois.', priority: 'recomendado' },
      ],
    },
    {
      id: 'pla-cap-02',
      number: '02',
      title: 'Missão 7: Wyrdeer & Acalmar o Noble Kleavor (Obsidian Fieldlands)',
      regionArea: 'Deertrack Path → Heights Camp → Grandtree Arena',
      recommendedLevelRange: 'Nv. 14–22',
      summary:
        'Receba a montaria Wyrdeer com a Warden Mai, vença sua primeira luta contra Lian/Kleavor e enfrente o Noble Kleavor arremessando Forest Balms na Grandtree Arena.',
      beginnerNote:
        'Esquive (botão Y) na direção lateral quando Kleavor avançar para deixá-lo tonto nas árvores/paredes e abrir a janela de batalha Pokémon!',
      missableAlerts: [],
      relatedAchievementIds: ['pla-obj-hist-main'],
      steps: [
        {
          id: 'pla-02-wyrdeer',
          title: 'Desbloquear Wyrdeer e atravessar Obsidian Fieldlands',
          description: 'Vença o Munchlax da Warden Mai em Deertrack Heights para liberar a montaria terrestre Wyrdeer.',
        },
        {
          id: 'pla-02-kleavor',
          title: 'Acalmar o frenesi de Kleavor (Noble 1)',
          description: 'Enfrente Kleavor (Inseto/Pedra Nv. 18) com ataques de Água ou Pedra e acerte Forest Balms até acalmá-lo.',
        },
      ],
      keyEncounters: [
        { pokemonId: 900, name: 'Kleavor', types: ['Bug', 'Rock'], location: 'Grandtree Arena / Obsidian Fieldlands', method: 'Grama Alta', levelRange: 'Nv. 18+', rate: 'Black Augurite em Scyther', beginnerTip: 'Ótimo atacante físico de Inseto/Pedra!', priority: 'essencial' },
      ],
    },
    {
      id: 'pla-cap-03',
      number: '03',
      title: 'Missão 8: Crimson Mirelands, Ursaluna & Noble Lilligant de Hisui',
      regionArea: 'Crimson Mirelands → Solaceon Ruins → Brava Arena',
      recommendedLevelRange: 'Nv. 24–33',
      summary:
        'Alcance o Rank 2 para abrir Crimson Mirelands, ajude Calaba a libertar a montaria farejadora Ursaluna e acalme a Noble Lilligant de Hisui com ataques de Voador/Fogo.',
      beginnerNote:
        'Lilligant de Hisui é Planta/Lutador (fraqueza 4x a Voador!). Staravia, Crobat ou Togetic liquidam a luta quando ela fica atordoada.',
      missableAlerts: [],
      relatedAchievementIds: ['pla-obj-hist-main'],
      steps: [
        {
          id: 'pla-03-ursaluna',
          title: 'Recuperar o fragmento de pedra nas Solaceon Ruins e obter Ursaluna',
          description: 'Vença os Bandits Miss Fortune na ruína e conquiste a montaria farejadora Ursaluna para encontrar tesouros enterrados.',
        },
        {
          id: 'pla-03-lilligant',
          title: 'Acalmar Lilligant de Hisui (Noble 2)',
          description: 'Pule as ondas de choque na Brava Arena e finalize a luta com golpes Voadores (4x dano)!',
        },
      ],
      keyEncounters: [
        { pokemonId: 901, name: 'Ursaluna', types: ['Ground', 'Normal'], location: 'Crimson Mirelands (Ursaring + Peat Block Lua Cheia)', method: 'Grama Alta', levelRange: 'Nv. 30+', rate: 'Evolução de Hisui', beginnerTip: 'Ursaluna é um dos Pokémon mais fortes para toda a história!', priority: 'essencial' },
      ],
    },
    {
      id: 'pla-cap-04',
      number: '04',
      title: 'Missão 10: Cobalt Coastlands, Basculegion & Noble Arcanine de Hisui',
      regionArea: 'Cobalt Coastlands → Veilstone Cape → Firespit Island',
      recommendedLevelRange: 'Nv. 34–44',
      summary:
        'Navegue pelas águas com a montaria Basculegion, vença os Miss Fortune na Firespit Island e acalme o imenso Noble Arcanine de Hisui.',
      beginnerNote:
        'Arcanine de Hisui é Fogo/Pedra (fraqueza 4x a Água e Terra!). Use Basculegion ou Samurott/Floatzel/Gastrodon após atordoá-lo.',
      missableAlerts: [],
      relatedAchievementIds: ['pla-obj-hist-main'],
      steps: [
        {
          id: 'pla-04-basculegion',
          title: 'Conseguir o alimento favorito de Basculegion',
          description: 'Ajude Iscan em Veilstone Cape e libere Basculegion para surfar e arremessar Pokébolas sobre o mar.',
        },
        {
          id: 'pla-04-arcanine',
          title: 'Acalmar Arcanine de Hisui (Noble 3)',
          description: 'Cuidado com as barreiras de fogo na Firespit Island — acerte Balms no tempo entre os saltos para interromper o golpe máximo.',
        },
      ],
      keyEncounters: [
        { pokemonId: 902, name: 'Basculegion', types: ['Water', 'Ghost'], location: 'Islespy Shore', method: 'Surf', levelRange: 'Nv. 30+', rate: '294 dano recuo sem desmaiar', beginnerTip: 'Basculin White-Striped foge muito rápido — use Stealth Spray e Feather Balls!', priority: 'essencial' },
      ],
    },
    {
      id: 'pla-cap-05',
      number: '05',
      title: 'Missão 11: Coronet Highlands, Sneasler & Noble Electrode de Hisui',
      regionArea: 'Coronet Highlands → Moonview Arena → Unown Research',
      recommendedLevelRange: 'Nv. 43–52',
      summary:
        'Suba as montanhas com a montaria escaladora Sneasler, encontre Ingo no Wayward Cave, habilite os 28 Unowns no caderno e acalme o veloz Noble Electrode de Hisui.',
      beginnerNote:
        'Electrode de Hisui é Elétrico/Planta (Nv. 46) — Fogo, Gelo e Veneno batem super efetivo!',
      missableAlerts: [],
      relatedAchievementIds: ['pla-obj-hist-main', 'pla-obj-ext-unown'],
      steps: [
        {
          id: 'pla-05-sneasler',
          title: 'Liberar Sneasler em Coronet Highlands',
          description: 'Atravesse a Wayward Cave de Hisui ao lado de Ingo para conquistar a mochila de escalada do Sneasler.',
        },
        {
          id: 'pla-05-electrode',
          title: 'Acalmar Electrode de Hisui (Noble 4)',
          description: 'Corra em círculos para fugir dos Voltorbs teleguiados antes de acertar Balms após a explosão de Electrode.',
        },
      ],
      keyEncounters: [
        { pokemonId: 903, name: 'Sneasler', types: ['Fighting', 'Poison'], location: 'Celestica Trail (Sneasel Hisui + Razor Claw Dia)', method: 'Grama Alta', levelRange: 'Nv. 36+', rate: 'Comum', beginnerTip: 'Excelente velocidade e Dire Claw venenoso.', priority: 'essencial' },
      ],
    },
    {
      id: 'pla-cap-06',
      number: '06',
      title: 'Missão 12: Alabaster Icelands, Braviary & Noble Avalugg de Hisui',
      regionArea: 'Alabaster Icelands → Bonechill Wastes → Icepeak Arena → 107 Wisps',
      recommendedLevelRange: 'Nv. 52–60',
      summary:
        'Sobrevoe Hisui de ponta a ponta com a montaria Braviary de Hisui, acalme o colossal Noble Avalugg (Nv. 56) e aproveite o voo para caçar as 107 Wisps!',
      beginnerNote:
        'Avalugg de Hisui é Gelo/Pedra (fraqueza 4x a Aço e Lutador!) — Sneasler, Lucario ou Goodra de Hisui resolvem instantaneamente.',
      missableAlerts: [],
      relatedAchievementIds: ['pla-obj-hist-main', 'pla-obj-ext-wisps'],
      steps: [
        {
          id: 'pla-06-braviary',
          title: 'Vencer Sabi no Snowpoint Temple e liberar Braviary',
          description: 'Passe pelo teste de Sabi para desbloquear o voo livre que facilita pegar quase todas as 107 Wisps e Unowns!',
        },
        {
          id: 'pla-06-avalugg',
          title: 'Acalmar o gigante Avalugg de Hisui (Noble 5)',
          description: 'Esquive das rajadas de gelo laterais na Icepeak Arena e acalme o último dos 5 Nobres.',
        },
      ],
      keyEncounters: [
        { pokemonId: 570, name: 'Zorua (Hisui)', types: ['Normal', 'Ghost'], location: 'Bonechill Wastes (Subsolo)', method: 'Grama Alta', levelRange: 'Nv. 26–30', rate: 'Comum', beginnerTip: 'Um dos melhores Pokémon exclusivos de Hisui.', priority: 'essencial' },
      ],
    },
    {
      id: 'pla-cap-07',
      number: '07',
      title: 'Missões 13–18: Fenda no Céu, Red Chain, Dialga & Palkia',
      regionArea: 'Lagos de Hisui → Shrouded Ruins → Temple of Sinnoh',
      recommendedLevelRange: 'Nv. 60–68',
      summary:
        'Enfrente a expulsão de Jubilife com Volo e Cogita, forje a Red Chain nos três lagos, derrote Kamado e enfrente Dialga e Palkia (forma Origin) no Temple of Sinnoh!',
      beginnerNote:
        'Leve bastante Ultra Balls e Revives antes de subir o Temple of Sinnoh — além do lendário escolhido primeiro, você enfrenta o segundo na Forma Origin com mecânica de ação + Balms!',
      missableAlerts: [],
      relatedAchievementIds: ['pla-obj-hist-main', 'pla-obj-leg-origin'],
      steps: [
        {
          id: 'pla-07-chain',
          title: 'Superar as provas de Uxie, Mesprit e Azelf pelos 3 lagos',
          description: 'Responda o enigma de Uxie (6, 0, 1, 3, 1 — número de olhos!), resista aos testes e forje a Red Chain.',
        },
        {
          id: 'pla-07-temple',
          title: 'Derrotar Kamado e capturar Dialga + Palkia',
          description: 'Capture o primeiro dragão em combate normal e enfrente o segundo na Forma Origin usando Origin Balls para subir os créditos!',
        },
      ],
      keyEncounters: [
        { pokemonId: 483, name: 'Dialga / Palkia', types: ['Steel', 'Dragon'], location: 'Temple of Sinnoh', method: 'Estático / Lendário', levelRange: 'Nv. 65', rate: '1x cada', beginnerTip: 'Pegue Adamant Crystal e Lustrous Globe com Adaman e Irida depois!', priority: 'lendario' },
      ],
    },
    {
      id: 'pla-cap-08',
      number: '08',
      title: 'Pós-Jogo (Missões 19–26): Todas as Plates, Volo & Giratina',
      regionArea: 'Lagos → Firespit → Moonview → Snowpoint Temple → Temple of Sinnoh',
      recommendedLevelRange: 'Nv. 68–76',
      summary:
        'Aceite a busca pelas Plates com Cogita para capturar o Trio do Lago, Heatran, Cresselia e Regigigas — culminando no duelo épico contra Volo + Giratina e Turnback Cave!',
      beginnerNote:
        'Volo usa 6 Pokémon Nv. 68 e logo em seguida você enfrenta Giratina Altered (Nv. 70) + Giratina Origin (Nv. 70) SEM cura entre fases! Leve Cresselia, Goodra-Hisui, Ursaluna e Max Revives!',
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
          title: 'Capturar Azelf, Uxie, Mesprit, Heatran, Cresselia e Regigigas',
          description: 'Conclua as Missões 21 a 25 para reunir todas as Plates de Arceus.',
        },
        {
          id: 'pla-08-volo',
          title: 'Vencer Volo + Giratina e capturar Giratina na Turnback Cave',
          description: 'Supere as 8 derrotas seguidas no Temple of Sinnoh e finalize capturando Giratina (Missão 26) na Turnback Cave!',
        },
      ],
      keyEncounters: [
        { pokemonId: 487, name: 'Giratina', types: ['Ghost', 'Dragon'], location: 'Turnback Cave (Cobalt Coastlands)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Vem com o Griseous Core para alternar à forma Origin.', priority: 'lendario' },
      ],
    },
    {
      id: 'pla-cap-09',
      number: '09',
      title: 'Missão 27: Forças da Natureza (Enamorus), Pokédex 242, Shiny Charm & Arceus',
      regionArea: 'Hisui → Scarlet Bog → Temple of Sinnoh (Hall of Origin)',
      recommendedLevelRange: 'Nv. 70–80',
      summary:
        'Capture Tornadus, Thundurus, Landorus e Enamorus (Request #94), alcance os 237 não-míticos + Research 10 em toda a Dex para o Shiny Charm, e toque a Azure Flute diante de Arceus!',
      beginnerNote:
        'Dica para o Request #94: use Stealth Spray + Smoke Bombs para se aproximar dos 4 gênios sem levar tornados e quebre os escudos com Jet Balls ou Sticky Globs!',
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
          title: 'Capturar Tornadus, Thundurus, Landorus e Enamorus',
          description: 'Aceite o pedido de Cogita, capture os três em seus climas específicos, chegue a Research 10 neles e capture Enamorus no Scarlet Bog.',
        },
        {
          id: 'pla-09-arceus',
          title: 'Completar 237 capturas, vencer Arceus e pegar o Shiny Charm',
          description: 'Suba a escada celeste com a Azure Flute, vença a batalha final de Arceus e chegue ao Nv. 10 de Pesquisa em toda a Hisui Dex!',
        },
      ],
      keyEncounters: [
        { pokemonId: 493, name: 'Arceus', types: ['Normal'], location: 'Hall of Origin', method: 'Estático / Lendário', levelRange: 'Nv. 75', rate: '1x', beginnerTip: 'Traz a exclusiva Legend Plate!', priority: 'lendario' },
      ],
    },
    {
      id: 'pla-cap-10',
      number: '10',
      title: '100% em Hisui: Path of Solitude, Eternal Battle Reverie & Requests',
      regionArea: 'Jubilife Training Grounds → Dormitório → Toda Hisui',
      recommendedLevelRange: 'Nv. 75–100',
      summary:
        'Finalize os 122 Requests secundários (inclusive Massive Mass Outbreaks do Daybreak), vença as revanches de Ingo/Wardens, Path of Solitude e alcance 50+ lutas na Eternal Battle Reverie!',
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
          title: 'Finalizar todos os Requests e evoluir a Pokédex para Perfeita',
          description: 'Conclua todos os pedidos secundários e preencha os selos de Pokébola brilhante das espécies favoritas.',
        },
        {
          id: 'pla-10-battles',
          title: 'Conquistar Path of Solitude, Revanches e Eternal Battle Reverie',
          description: 'Desafie o dojo com cada espécie solicitada e enfrente as hordas infinitas de Arceus ao dormir na cama do quarto.',
        },
      ],
      keyEncounters: [],
    },
  ];
}
