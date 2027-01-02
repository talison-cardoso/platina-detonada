import { WalkthroughChapter } from '@/lib/types';

export function getLgpeChapters(gameId: string): WalkthroughChapter[] {
  const isEevee = gameId === 'letsgoeevee';
  const partnerId = isEevee ? 133 : 25;
  const partnerName = isEevee ? 'Eevee' : 'Pikachu';
  const partnerTypes = isEevee ? ['Normal'] : ['Electric'];
  const earlyExclusive = isEevee
    ? { id: 69, name: 'Bellsprout', types: ['Grass', 'Poison'] }
    : { id: 43, name: 'Oddish', types: ['Grass', 'Poison'] };
  const route3Exclusive = isEevee
    ? { id: 23, name: 'Ekans', types: ['Poison'] }
    : { id: 27, name: 'Sandshrew', types: ['Ground'] };
  const fireExclusive = isEevee
    ? { id: 37, name: 'Vulpix', types: ['Fire'] }
    : { id: 58, name: 'Growlithe', types: ['Fire'] };
  const normalExclusive = isEevee
    ? { id: 52, name: 'Meowth', types: ['Normal'] }
    : { id: 56, name: 'Mankey', types: ['Fighting'] };
  const poisonExclusive = isEevee
    ? { id: 109, name: 'Koffing', types: ['Poison'] }
    : { id: 88, name: 'Grimer', types: ['Poison'] };
  const bugExclusive = isEevee
    ? { id: 127, name: 'Pinsir', types: ['Bug'] }
    : { id: 123, name: 'Scyther', types: ['Bug', 'Flying'] };
  const aceName = isEevee ? 'Flareon / Jolteon / Vaporeon (Nv. 57)' : 'Raichu (Nv. 57)';
  const aceId = isEevee ? 136 : 26;
  const aceTypes = isEevee ? ['Fire'] : ['Electric'];

  return [
    {
      id: 'lgpe-cap-01',
      number: '01',
      title: 'Pallet Town, Viridian Forest & 1º Ginásio (Brock)',
      regionArea: 'Pallet → Rota 1 → Viridian → Rota 2 → Viridian Forest → Pewter City',
      recommendedLevelRange: 'Nv. 5–14',
      summary: `Comece sua aventura ao lado de ${partnerName}, enfrente seu rival Trace, entregue o Parcel ao Prof. Carvalho, faça suas primeiras capturas em combo na Viridian Forest e vença Brock em Pewter City.`,
      beginnerNote: `Em Let’s Go não existem batalhas contra Pokémon selvagens (exceto estáticos/lendários): capturar aumenta o XP de todo o time! Capture ${earlyExclusive.name} na Viridian Forest e aproveite para pegar Bulbasaur selvagem raro (1%–5%, sobe com Catch Combo).`,
      missableAlerts: [],
      relatedAchievementIds: ['lgpe-obj-hist-gyms'],
      steps: [
        {
          id: 'lgpe-01-partner',
          title: `Receber ${partnerName} com o Prof. Carvalho`,
          description: `Seu parceiro ${partnerName} possui IVs máximos garantidos (31 em tudo), acompanha você fora da Pokébola e recusa evolução. Trace escolhe o parceiro oposto e dá suas primeiras dicas de batalha.`,
        },
        {
          id: 'lgpe-01-parcel',
          title: 'Buscar e entregar o Oak’s Parcel (50 Pokébolas)',
          description: 'Suba até o Poké Mart de Viridian City para buscar o Parcel e entregue-o ao Prof. Carvalho em Pallet Town.',
        },
        {
          id: 'lgpe-01-parcel-r22',
          title: 'Capturar Nidoran♂/Nidoran♀ na Rota 22 (opcional)',
          description: 'Ótima opção inicial que aprende Double Kick cedo contra Brock.',
        },
        {
          id: 'lgpe-01-forest',
          title: `Atravessar a Viridian Forest e capturar ${earlyExclusive.name}`,
          description: `Faça um pequeno Catch Combo de Caterpie/Weedle para ganhar Candies e XP e capture ${earlyExclusive.name} (exclusivo da versão).`,
        },
        {
          id: 'lgpe-01-forest-bulbasaur',
          title: 'Capturar Bulbasaur selvagem na Viridian Forest (opcional)',
          description: 'Spawn raro na floresta (chance sobe bastante com Catch Combo 11+).',
        },
        {
          id: 'lgpe-01-brock',
          title: 'Mostrar um tipo Planta/Água e vencer Brock',
          description: 'Em Pewter City visite o Museu (para pegar itens depois) e o ginásio: o assistente exige mostrar um Pokémon de Planta ou Água antes da luta. Derrote Geodude e Onix pela Boulder Badge e TM01 (Headbutt)!',
        },
      ],
      keyEncounters: [
        { pokemonId: partnerId, name: partnerName, types: partnerTypes, location: 'Pallet Town', method: 'Presente / Fóssil', levelRange: 'Nv. 5', rate: '1x Parceiro', beginnerTip: 'Fica no seu ombro/cabeça durante toda a jornada e aprende técnicas secretas.', priority: 'essencial' },
        { pokemonId: earlyExclusive.id, name: earlyExclusive.name, types: earlyExclusive.types, location: 'Viridian Forest', method: 'Grama Alta', levelRange: 'Nv. 4–6', rate: 'Comum', beginnerTip: isEevee ? 'Exclusivo de Let’s Go, Eevee! Aprende Vine Whip cedo.' : 'Exclusivo de Let’s Go, Pikachu! Ótimo contra Brock e Misty.', priority: 'essencial' },
        { pokemonId: 32, name: 'Nidoran♂', types: ['Poison'], location: 'Rota 22 / Rota 2', method: 'Grama Alta', levelRange: 'Nv. 3–6', rate: 'Comum', beginnerTip: 'Aprende Double Kick no Nv. 9 e evolui até Nidoking com Moon Stone.', priority: 'recomendado' },
        { pokemonId: 29, name: 'Nidoran♀', types: ['Poison'], location: 'Rota 22 / Rota 2', method: 'Grama Alta', levelRange: 'Nv. 3–6', rate: 'Comum', beginnerTip: 'Excelente alternativa física/defensiva até Nidoqueen.', priority: 'recomendado' },
        { pokemonId: 16, name: 'Pidgey', types: ['Normal', 'Flying'], location: 'Rotas 1 e 2 / Forest', method: 'Grama Alta', levelRange: 'Nv. 3–6', rate: 'Comum', beginnerTip: 'Evolui até Mega Pidgeot no pós-jogo.', priority: 'recomendado' },
        { pokemonId: 1, name: 'Bulbasaur (Selvagem)', types: ['Grass', 'Poison'], location: 'Viridian Forest', method: 'Grama Alta', levelRange: 'Nv. 3–6', rate: 'Spawn Raro', beginnerTip: 'Aparece mesmo sem combo, mas fica frequente com Catch Combo 11+.', priority: 'raro' },
      ],
      gymStrategy: {
        leader: 'Brock',
        city: 'Pewter City',
        badgeName: 'Boulder Badge',
        specialty: 'Pedra (Rock)',
        recommendedLevel: 12,
        acePokemon: 'Onix (Nv. 12)',
        teamPokemon: [
          { pokemonId: 74, name: 'Geodude', level: 11, types: ['Rock', 'Ground'], moves: 'Tackle, Defense Curl, Bide', tip: 'Fraqueza 4x a Água e Planta.' },
          { pokemonId: 95, name: 'Onix', level: 12, types: ['Rock', 'Ground'], moves: 'Tackle, Bind, Rock Throw, Headbutt', tip: 'Vine Whip / Absorb resolvem fácil.' },
        ],
        beginnerCounters: [earlyExclusive.name, 'Nidoran♂', 'Nidoran♀', 'Bulbasaur'],
        tactic: `Use ${earlyExclusive.name} com Vine Whip/Absorb ou o golpe Double Kick de Nidoran.`,
      },
    },
    {
      id: 'lgpe-cap-02',
      number: '02',
      title: 'Rotas 3–4, Mt. Moon, Cerulean & 2º Ginásio (Misty)',
      regionArea: 'Rotas 3–4 → Mt. Moon → Cerulean → Rotas 24–25',
      recommendedLevelRange: 'Nv. 14–21',
      summary:
        'Capture exclusivos e Charmander/Clefairy pelo caminho, derrote Jessie & James no Mt. Moon, escolha entre Helix ou Dome Fossil, receba Bulbasaur grátis em Cerulean, ajude Bill e conquiste a Cascade Badge de Misty.',
      beginnerNote:
        'Você pode comprar um Magikarp (500 moedas) no Centro Pokémon da Rota 4, ganhar Bulbasaur em Cerulean (com 30 capturas totais) e ensinar o primeiro golpe exclusivo do parceiro com o Move Tamer no Centro Pokémon de Cerulean!',
      missableAlerts: [],
      relatedAchievementIds: ['lgpe-obj-hist-gyms'],
      steps: [
        {
          id: 'lgpe-02-route3',
          title: `Capturar ${route3Exclusive.name} e ${normalExclusive.name} nas Rotas 3–4`,
          description: `Capture os exclusivos da versão e fique atento a Charmander selvagem pelo caminho.`,
        },
        {
          id: 'lgpe-02-route3-magikarp',
          title: 'Comprar Magikarp no Centro Pokémon da Rota 4 (opcional)',
          description: 'Custa 500 Pokédólares (Nv. 5) e evolui para Gyarados no Nv. 20!',
        },
        {
          id: 'lgpe-02-moon',
          title: 'Atravessar o Mt. Moon e derrotar Jessie e James',
          description: 'Procure Moon Stones escondidas no subsolo, capture Clefairy/Zubat/Geodude e vença a dupla Rocket.',
        },
        {
          id: 'lgpe-02-moon-fossil',
          title: 'Escolher Helix Fossil (Omanyte) ou Dome Fossil (Kabuto)',
          description: 'Derrote o cientista no fundo do Mt. Moon para ficar com um dos fósseis.',
        },
        {
          id: 'lgpe-02-cerulean',
          title: 'Receber Bulbasaur grátis em Cerulean (30 capturas)',
          description: 'Fale com a NPC na casa ao lado do Centro Pokémon de Cerulean.',
        },
        {
          id: 'lgpe-02-cerulean-rattata',
          title: 'Trocar por Alolan Rattata no Centro Pokémon de Cerulean',
          description: 'Primeira troca de forma regional de Alola no jogo.',
        },
        {
          id: 'lgpe-02-cerulean-bridge',
          title: 'Vencer Trace e os treinadores da Nugget Bridge',
          description: 'Suba pela Rota 24 para enfrentar seu rival e os 5 treinadores da ponte.',
        },
        {
          id: 'lgpe-02-cerulean-bill',
          title: 'Ajudar Bill no Sea Cottage e receber o S.S. Ticket',
          description: 'Conclua o evento na Rota 25 para liberar a entrada do S.S. Anne em Vermilion.',
        },
        {
          id: 'lgpe-02-tamer',
          title: `Ensinar golpe exclusivo ao ${partnerName} com o Move Tamer`,
          description: `Fale com o Move Tamer no Centro Pokémon de Cerulean para ensinar ${isEevee ? 'Bouncy Bubble / Buzzy Buzz / Sizzly Slide' : 'Zippy Zap'}.`,
        },
        {
          id: 'lgpe-02-tamer-dig',
          title: 'Pegar o TM10 (Dig) na casa invadida em Cerulean',
          description: 'Derrote o capanga do Team Rocket ao nordeste de Cerulean.',
        },
        {
          id: 'lgpe-02-misty',
          title: 'Derrotar Misty no Cerulean Gym',
          description: 'Exige um Pokémon Nv. 15+ na equipe para entrar. Vença Psyduck e Starmie para ganhar a Cascade Badge e o TM29 (Scald)!',
        },
      ],
      keyEncounters: [
        { pokemonId: route3Exclusive.id, name: route3Exclusive.name, types: route3Exclusive.types, location: 'Rotas 3 e 4', method: 'Grama Alta', levelRange: 'Nv. 6–10', rate: 'Comum', beginnerTip: isEevee ? 'Exclusivo de Let’s Go, Eevee!' : 'Exclusivo de Let’s Go, Pikachu! Bom contra Lt. Surge.', priority: 'recomendado' },
        { pokemonId: normalExclusive.id, name: normalExclusive.name, types: normalExclusive.types, location: 'Rotas 3–4 (Pikachu) / Rota 24–25 (Eevee)', method: 'Grama Alta', levelRange: 'Nv. 7–11', rate: 'Exclusivo', beginnerTip: isEevee ? 'Meowth é exclusivo de Eevee.' : 'Mankey é exclusivo de Pikachu e aprende Low Kick cedo.', priority: 'recomendado' },
        { pokemonId: 4, name: 'Charmander (Selvagem)', types: ['Fire'], location: 'Rotas 3 e 4', method: 'Grama Alta', levelRange: 'Nv. 7–11', rate: 'Spawn Raro', beginnerTip: 'Ótimo atacante especial e pode Mega Evoluir depois.', priority: 'raro' },
        { pokemonId: 35, name: 'Clefairy', types: ['Fairy'], location: 'Mt. Moon', method: 'Caverna / Subsolo', levelRange: 'Nv. 8–12', rate: 'Incomum', beginnerTip: 'Evolui com Moon Stone para Clefable (tipo Fada excelente).', priority: 'recomendado' },
        { pokemonId: 129, name: 'Magikarp', types: ['Water'], location: 'Centro Pokémon Rota 4', method: 'Presente / Fóssil', levelRange: 'Nv. 5', rate: '500₽', beginnerTip: 'Evolui para Gyarados no Nv. 20!', priority: 'recomendado' },
        { pokemonId: 1, name: 'Bulbasaur', types: ['Grass', 'Poison'], location: 'Cerulean City (presente)', method: 'Presente / Fóssil', levelRange: 'Nv. 12', rate: '30 capturas', beginnerTip: 'Ótimo contra Misty e Surge.', priority: 'essencial' },
        { pokemonId: 63, name: 'Abra', types: ['Psychic'], location: 'Rotas 5, 6, 7 e 24–25', method: 'Grama Alta', levelRange: 'Nv. 9–14', rate: 'Incomum', beginnerTip: 'Teleporta se demorar; chegue por trás no overworld!', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Misty',
        city: 'Cerulean City',
        badgeName: 'Cascade Badge',
        specialty: 'Água (Water)',
        recommendedLevel: 19,
        acePokemon: 'Starmie (Nv. 19)',
        teamPokemon: [
          { pokemonId: 54, name: 'Psyduck', level: 18, types: ['Water'], moves: 'Confusion, Water Pulse', tip: 'Fácil de vencer com Planta ou Elétrico.' },
          { pokemonId: 121, name: 'Starmie', level: 19, types: ['Water', 'Psychic'], moves: 'Swift, Psywave, Scald', tip: 'Cuidado com Psywave/Confusion se usar Veneno; Zippy Zap ou Buzzy Buzz brilham aqui.' },
        ],
        beginnerCounters: [partnerName, 'Bulbasaur', earlyExclusive.name],
        tactic: `Use ${isEevee ? 'Buzzy Buzz/Sappy Seed do Eevee' : 'Zippy Zap do Pikachu'} ou Bulbasaur.`,
      },
    },
    {
      id: 'lgpe-cap-03',
      number: '03',
      title: 'Vermilion City, S.S. Anne & 3º Ginásio (Lt. Surge)',
      regionArea: 'Rota 5–6 → Vermilion City → S.S. Anne → Diglett’s Cave',
      recommendedLevelRange: 'Nv. 20–27',
      summary:
        'Explore as Rotas 5 e 6 para capturar exclusivos e Charmander (presente na Rota 24), suba a bordo do S.S. Anne para aprender Chop Down, receba Squirtle em Vermilion e vença Lt. Surge.',
      beginnerNote: `Na Rota 24 (acima de Cerulean) há um treinador que dá Charmander grátis após 50 capturas! Em Vermilion também há troca por Alolan Geodude e um NPC que recompensa ${isEevee ? '5 Growlithe com um Persian' : '5 Meowth com um Arcanine'}!`,
      missableAlerts: [],
      relatedAchievementIds: ['lgpe-obj-hist-gyms'],
      steps: [
        {
          id: 'lgpe-03-route56',
          title: `Capturar ${fireExclusive.name} nas Rotas 5–6`,
          description: `Capture ${fireExclusive.name} (exclusivo da versão), Abra e Jigglypuff pelo caminho até Vermilion.`,
        },
        {
          id: 'lgpe-03-route56-charmander',
          title: 'Pegar Charmander grátis na Rota 24 (50 capturas)',
          description: 'Fale com o treinador no topo da Rota 24 quando atingir 50 capturas totais.',
        },
        {
          id: 'lgpe-03-ssanne',
          title: 'Subir a bordo do S.S. Anne e pegar Chop Down',
          description: 'Explore as cabines para pegar itens e batalhas, derrote o rival Trace no corredor e ajude o Capitão enjoado para que seu parceiro aprenda Chop Down (não ocupa slot de golpe!).',
        },
        {
          id: 'lgpe-03-squirtle',
          title: 'Receber Squirtle com Officer Jenny em Vermilion (60 capturas)',
          description: 'Fale com Officer Jenny após atingir 60 capturas totais para ganhar Squirtle (Nv. 16).',
        },
        {
          id: 'lgpe-03-squirtle-diglett',
          title: 'Atravessar a Diglett’s Cave e capturar Diglett/Dugtrio',
          description: 'Use Chop Down na saída leste de Vermilion para conseguir um ótimo tipo Terra contra Lt. Surge.',
        },
        {
          id: 'lgpe-03-surge',
          title: 'Derrotar Lt. Surge no Vermilion Gym',
          description: 'Resolva o puzzle das duas lixeiras e derrote Voltorb, Magnemite e Raichu para ganhar a Thunder Badge e TM36 (Thunderbolt)!',
        },
      ],
      keyEncounters: [
        { pokemonId: fireExclusive.id, name: fireExclusive.name, types: fireExclusive.types, location: 'Rotas 5–8', method: 'Grama Alta', levelRange: 'Nv. 12–18', rate: 'Comum', beginnerTip: isEevee ? 'Exclusivo de Eevee; evolui para Ninetales com Fire Stone.' : 'Exclusivo de Pikachu; evolui para Arcanine com Fire Stone.', priority: 'essencial' },
        { pokemonId: 4, name: 'Charmander (Presente)', types: ['Fire'], location: 'Rota 24', method: 'Presente / Fóssil', levelRange: 'Nv. 14', rate: '50 capturas', beginnerTip: 'Ótima opção garantida com bons IVs.', priority: 'recomendado' },
        { pokemonId: 7, name: 'Squirtle', types: ['Water'], location: 'Vermilion City', method: 'Presente / Fóssil', levelRange: 'Nv. 16', rate: '60 capturas', beginnerTip: 'Ótimo tanque de Água para a equipe.', priority: 'essencial' },
        { pokemonId: 50, name: 'Diglett', types: ['Ground'], location: "Diglett's Cave", method: 'Caverna / Subsolo', levelRange: 'Nv. 17–22', rate: 'Comum', beginnerTip: 'Imune a Elétrico; vence facilmente o ginásio de Vermilion.', priority: 'essencial' },
        { pokemonId: 39, name: 'Jigglypuff', types: ['Normal', 'Fairy'], location: 'Rotas 5–8', method: 'Grama Alta', levelRange: 'Nv. 12–16', rate: 'Comum', beginnerTip: 'Evolui com Moon Stone.', priority: 'recomendado' },
        { pokemonId: 74, name: 'Alolan Geodude', types: ['Rock', 'Electric'], location: 'Centro Pokémon Vermilion', method: 'Troca no Jogo', levelRange: 'Nv. 16', rate: 'Troca por Geodude', beginnerTip: 'Tipo Pedra/Elétrico exclusivo via troca.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Lt. Surge',
        city: 'Vermilion City',
        badgeName: 'Thunder Badge',
        specialty: 'Elétrico (Electric)',
        recommendedLevel: 26,
        acePokemon: 'Raichu (Nv. 26)',
        teamPokemon: [
          { pokemonId: 100, name: 'Voltorb', level: 25, types: ['Electric'], moves: 'Thunderbolt, Light Screen, Sonic Boom', tip: 'Pokémon de Terra anulam golpes Elétricos.' },
          { pokemonId: 81, name: 'Magnemite', level: 25, types: ['Electric', 'Steel'], moves: 'Thunderbolt, Sonic Boom, Flash Cannon', tip: 'Fraqueza 4x a Terra (Dig).' },
          { pokemonId: 26, name: 'Raichu', level: 26, types: ['Electric'], moves: 'Thunderbolt, Quick Attack, Double Kick', tip: 'Dugtrio ou Sandshrew resolvem rápido.' },
        ],
        beginnerCounters: ['Diglett', 'Dugtrio', 'Sandshrew'],
        tactic: 'Capture Diglett/Dugtrio na Diglett’s Cave para imunidade completa aos golpes Elétricos.',
      },
    },
    {
      id: 'lgpe-cap-04',
      number: '04',
      title: 'Rock Tunnel, Celadon City, Erika & Golpes Exclusivos',
      regionArea: 'Rota 9–10 → Rock Tunnel → Lavender → Rota 7–8 → Celadon',
      recommendedLevelRange: 'Nv. 27–35',
      summary:
        'Pegue Light Up na Rota 2 (através de Diglett’s Cave), cruze o Rock Tunnel, receba Sky Dash (Fly) em Celadon, compre pedras evolutivas na loja de departamentos e derrote Erika no 4º Ginásio.',
      beginnerNote: `No Centro Pokémon de Celadon o Move Tamer ensina mais golpes exclusivos ao ${partnerName} e outro NPC troca ${isEevee ? 'Vulpix por Alolan Vulpix' : 'Sandshrew por Alolan Sandshrew'}! No Dept. Store compre Fire/Water/Thunder/Leaf/Ice Stones.`,
      missableAlerts: [],
      relatedAchievementIds: ['lgpe-obj-hist-gyms', 'lgpe-obj-col-partnermoves'],
      steps: [
        {
          id: 'lgpe-04-lightup',
          title: 'Pegar a técnica Light Up na Rota 2',
          description: 'Volte por Diglett’s Cave e fale com o assistente do Prof. Carvalho (antigo Flash).',
        },
        {
          id: 'lgpe-04-lightup-tunnel',
          title: 'Cruzar o Rock Tunnel (Rotas 9–10)',
          description: 'Atravesse o túnel escuro até Lavender Town (aproveite para capturar Charmander, Kangaskhan, Rhyhorn e Machop!).',
        },
        {
          id: 'lgpe-04-lavender-r8',
          title: 'Passar por Lavender Town e Rota 8',
          description: 'Cure seu time em Lavender (troque Diglett por Alolan Diglett no Centro Pokémon), siga pela Rota 8 e use o Underground Path para chegar a Celadon City.',
        },
        {
          id: 'lgpe-04-moves',
          title: `Ensinar golpes exclusivos ao ${partnerName} em Celadon`,
          description: 'Fale com o Move Tamer no Centro Pokémon de Celadon (e aproveite o Dept. Store para pedras evolutivas).',
        },
        {
          id: 'lgpe-04-moves-skydash',
          title: 'Liberar Sky Dash com o homem dos balões',
          description: 'Fale com ele fora do Rocket Game Corner para desbloquear a viagem rápida.',
        },
        {
          id: 'lgpe-04-erika',
          title: 'Derrotar Erika no Celadon Gym',
          description: 'Mostre um Pokémon fofinho na entrada e vença Tangela, Weepinbell e Vileplume pela Rainbow Badge e TM53 (Mega Drain)!',
        },
      ],
      keyEncounters: [
        { pokemonId: 115, name: 'Kangaskhan', types: ['Normal'], location: 'Rock Tunnel', method: 'Caverna / Subsolo', levelRange: 'Nv. 18–22', rate: 'Raro', beginnerTip: 'Mega Kangaskhan é um dos Pokémon mais fortes do jogo!', priority: 'raro' },
        { pokemonId: 66, name: 'Machop', types: ['Fighting'], location: 'Rock Tunnel', method: 'Caverna / Subsolo', levelRange: 'Nv. 16–20', rate: 'Comum', beginnerTip: 'Excelente tipo Lutador físico.', priority: 'recomendado' },
        { pokemonId: 111, name: 'Rhyhorn', types: ['Ground', 'Rock'], location: 'Rock Tunnel', method: 'Caverna / Subsolo', levelRange: 'Nv. 17–21', rate: 'Comum', beginnerTip: 'Evolui para Rhydon e aprende Earthquake.', priority: 'recomendado' },
        { pokemonId: 133, name: 'Eevee (Selvagem)', types: ['Normal'], location: 'Rota 17', method: 'Grama Alta', levelRange: 'Nv. 30–35', rate: 'Raro', beginnerTip: 'Um Eevee selvagem pode evoluir com Water/Thunder/Fire Stone.', priority: 'recomendado' },
        { pokemonId: 137, name: 'Porygon', types: ['Normal'], location: 'Saffron City (depois da Silph)', method: 'Presente / Fóssil', levelRange: 'Nv. 34', rate: '1x', beginnerTip: 'Dica: já planeje pegar Porygon grátis em Saffron mais tarde.', priority: 'recomendado' },
        { pokemonId: isEevee ? 37 : 27, name: isEevee ? 'Alolan Vulpix' : 'Alolan Sandshrew', types: isEevee ? ['Ice'] : ['Ice', 'Steel'], location: 'Centro Pokémon Celadon', method: 'Troca no Jogo', levelRange: 'Nv. 27', rate: 'Troca ilimitada', beginnerTip: 'Ótimo tipo Gelo contra os Dragões de Lance!', priority: 'essencial' },
      ],
      gymStrategy: {
        leader: 'Erika',
        city: 'Celadon City',
        badgeName: 'Rainbow Badge',
        specialty: 'Planta (Grass)',
        recommendedLevel: 34,
        acePokemon: 'Vileplume (Nv. 34)',
        teamPokemon: [
          { pokemonId: 114, name: 'Tangela', level: 33, types: ['Grass'], moves: 'Mega Drain, Bind, Sleep Powder', tip: 'Fogo e Voador vencem rápido.' },
          { pokemonId: 70, name: 'Weepinbell', level: 33, types: ['Grass', 'Poison'], moves: 'Razor Leaf, Poison Jab', tip: 'Psíquico, Fogo e Voador são super efetivos.' },
          { pokemonId: 45, name: 'Vileplume', level: 34, types: ['Grass', 'Poison'], moves: 'Mega Drain, Moonblast, Toxic', tip: 'Atenção ao Moonblast de Fada!' },
        ],
        beginnerCounters: [fireExclusive.name, 'Charizard', 'Pidgeot', 'Alolan Vulpix/Ninetales'],
        tactic: `Use ${fireExclusive.name} ou o movimento exclusivo de Fogo/Voador do seu parceiro.`,
      },
    },
    {
      id: 'lgpe-cap-05',
      number: '05',
      title: 'Rocket Hideout & Pokémon Tower (Lavender Town)',
      regionArea: 'Celadon Game Corner → Subsolo Rocket → Pokémon Tower',
      recommendedLevelRange: 'Nv. 35–38',
      summary:
        'Invada o esconderijo subterrâneo da Team Rocket atrás do pôster do Game Corner, derrote Jessie, James, Archer e Giovanni pelo Silph Scope e liberte Mr. Fuji na Pokémon Tower.',
      beginnerNote:
        'No topo da Pokémon Tower você ganha a Poké Flute com Mr. Fuji para acordar Snorlax nas Rotas 12 e 16! Em Pokémon Tower aproveite para capturar Gastly, Haunter e Cubone.',
      missableAlerts: [],
      relatedAchievementIds: ['lgpe-obj-hist-rocket'],
      steps: [
        {
          id: 'lgpe-05-hideout',
          title: 'Pegar a Lift Key no Rocket Hideout (B4F)',
          description: 'Aperte o botão secreto atrás do pôster no Celadon Game Corner e passe pelos painéis de seta.',
        },
        {
          id: 'lgpe-05-hideout-jj',
          title: 'Derrotar Jessie e James no Rocket Hideout',
          description: 'Batalha dupla antes de enfrentar os líderes da base.',
        },
        {
          id: 'lgpe-05-hideout-giovanni',
          title: 'Vencer Archer e Giovanni pelo Silph Scope',
          description: 'Derrote Persian e Rhyhorn de Giovanni para recuperar o Silph Scope.',
        },
        {
          id: 'lgpe-05-silph-gear',
          title: 'Pegar a chave do elevador e explorar os quartos do B1F–B4F',
          description: 'Recolha TMs úteis (como Foul Play e Thunder Wave) e Golden Razz Berries escondidas antes de sair do esconderijo.',
        },
        {
          id: 'lgpe-05-tower',
          title: 'Subir a Pokémon Tower e resgatar Mr. Fuji',
          description: 'Identifique o espírito de Marowak com o Silph Scope, derrote os Rockets e Jessie & James no topo e receba a Poké Flute de Mr. Fuji!',
        },
      ],
      keyEncounters: [
        { pokemonId: 92, name: 'Gastly', types: ['Ghost', 'Poison'], location: 'Pokémon Tower', method: 'Interior / Prédio', levelRange: 'Nv. 22–28', rate: 'Comum', beginnerTip: 'Gengar possui Mega Evolução em Let’s Go!', priority: 'essencial' },
        { pokemonId: 104, name: 'Cubone', types: ['Ground'], location: 'Pokémon Tower', method: 'Interior / Prédio', levelRange: 'Nv. 22–28', rate: 'Comum', beginnerTip: 'Em Lavender um NPC troca por Alolan Marowak!', priority: 'recomendado' },
        { pokemonId: 105, name: 'Alolan Marowak', types: ['Fire', 'Ghost'], location: 'Centro Pokémon Lavender', method: 'Troca no Jogo', levelRange: 'Nv. 38', rate: 'Troca por Marowak', beginnerTip: 'Tipo Fogo/Fantasma raro e excelente.', priority: 'recomendado' },
        { pokemonId: 113, name: 'Chansey', types: ['Normal'], location: 'Rotas 5–11 / Pokémon Tower', method: 'Grama Alta', levelRange: 'Nv. 22–30', rate: 'Spawn Raro', beginnerTip: 'Ótima fonte de XP ao capturar em combo!', priority: 'raro' },
      ],
    },
    {
      id: 'lgpe-cap-06',
      number: '06',
      title: 'Rotas 12–18, Fuchsia City (Koga) & GO Park Complex',
      regionArea: 'Rotas 12/16 (Snorlax) → Rotas 13–15/17 → Fuchsia City → GO Park Complex',
      recommendedLevelRange: 'Nv. 38–44',
      summary:
        'Acorde e capture os dois Snorlax das rotas litorâneas, explore as Rotas 14–15 e a Rota 17 (Cycling Road), aprenda Sea Skim e Strong Push em Fuchsia, conheça o GO Park e derrote Koga.',
      beginnerNote:
        'A antiga Safari Zone virou o GO Park Complex, onde você conecta sua conta de Pokémon GO para transferir Pokémon e desbloquear Meltan e Melmetal! Também pegue o Move Tamer final no Centro Pokémon de Fuchsia.',
      missableAlerts: [],
      relatedAchievementIds: ['lgpe-obj-hist-gyms', 'lgpe-obj-leg-meltan'],
      steps: [
        {
          id: 'lgpe-06-snorlax',
          title: 'Acordar e capturar os dois Snorlax (Rotas 12 e 16)',
          description: 'Use a Poké Flute para acordar e derrotar/capturar ambos os Snorlax Nv. 34 (salve antes para garantir!).',
        },
        {
          id: 'lgpe-06-routes',
          title: `Explorar Rotas 13–15 e Rota 17 atrás de ${bugExclusive.name} e Eevee`,
          description: `Na rota costeira capture ${bugExclusive.name} (exclusivo), Ditto e Tauros/Kangaskhan; na Rota 17 procure Eevee selvagem e Ponyta/Rapidash.`,
        },
        {
          id: 'lgpe-06-techniques',
          title: 'Aprender Sea Skim na entrada do GO Park Complex',
          description: 'Fale com o surfista em Fuchsia City para desbloquear o antigo Surf.',
        },
        {
          id: 'lgpe-06-techniques-push',
          title: 'Devolver os Gold Teeth e aprender Strong Push',
          description: 'Pegue os dentes na praia após vencer Jessie & James e entregue na casa do Warden.',
        },
        {
          id: 'lgpe-06-koga',
          title: 'Derrotar Koga no Fuchsia Gym',
          description: 'Requisito: ter ao menos 50 espécies na Pokédex. Vença Weezing, Muk, Golbat e Venomoth pela Soul Badge e TM27 (Toxic)!',
        },
      ],
      keyEncounters: [
        { pokemonId: 143, name: 'Snorlax', types: ['Normal'], location: 'Rotas 12 e 16', method: 'Estático / Lendário', levelRange: 'Nv. 34', rate: '2x', beginnerTip: 'Tanque excelente para o time da Liga.', priority: 'essencial' },
        { pokemonId: bugExclusive.id, name: bugExclusive.name, types: bugExclusive.types, location: 'Rotas 14 e 15', method: 'Grama Alta', levelRange: 'Nv. 32–36', rate: 'Raro', beginnerTip: 'Exclusivo da versão nessas rotas.', priority: 'raro' },
        { pokemonId: 128, name: 'Tauros', types: ['Normal'], location: 'Rotas 14 e 15', method: 'Grama Alta', levelRange: 'Nv. 30–35', rate: 'Raro', beginnerTip: 'Rápido e forte atacante físico.', priority: 'recomendado' },
        { pokemonId: 132, name: 'Ditto', types: ['Normal'], location: 'Rotas 10 / Cerulean Cave', method: 'Grama Alta', levelRange: 'Nv. 30–35', rate: 'Raro', beginnerTip: 'Coleção importante para a Pokédex.', priority: 'recomendado' },
        { pokemonId: 133, name: 'Eevee (Selvagem)', types: ['Normal'], location: 'Rota 17', method: 'Grama Alta', levelRange: 'Nv. 32–35', rate: 'Incomum', beginnerTip: 'Capture vários para evoluir Vaporeon, Jolteon e Flareon!', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Koga',
        city: 'Fuchsia City',
        badgeName: 'Soul Badge',
        specialty: 'Venenoso (Poison)',
        recommendedLevel: 44,
        acePokemon: 'Venomoth (Nv. 44)',
        teamPokemon: [
          { pokemonId: 110, name: 'Weezing', level: 43, types: ['Poison'], moves: 'Sludge Bomb, Toxic, Explosion', tip: 'Em Let’s Go não existe Levitate/Abilities: Terra vence Weezing!' },
          { pokemonId: 89, name: 'Muk', level: 43, types: ['Poison'], moves: 'Sludge Bomb, Screech, Minimize', tip: 'Psíquico ou Terra rápido.' },
          { pokemonId: 49, name: 'Venomoth', level: 44, types: ['Bug', 'Poison'], moves: 'Psychic, Bug Buzz, Protect', tip: 'Fogo, Voador e Psíquico derrubam fácil.' },
        ],
        beginnerCounters: ['Alakazam', 'Kadabra', 'Dugtrio', 'Sandslash'],
        tactic: 'Sem Abilities em Let’s Go, ataques de Terra atingem Weezing normalmente!',
      },
    },
    {
      id: 'lgpe-cap-07',
      number: '07',
      title: 'Saffron City: Silph Co. & 6º Ginásio (Sabrina)',
      regionArea: 'Saffron City → Prédio Silph Co. → Dojo → Ginásio',
      recommendedLevelRange: 'Nv. 40–46',
      summary:
        'Liberte a Silph Co. da Team Rocket ao lado de Trace e Blue, ganhe um Lapras gratuito e a Master Ball, pegue Porygon, escolha Hitmonlee ou Hitmonchan no Fighting Dojo e derrote Sabrina.',
      beginnerNote:
        'No Centro Pokémon de Saffron há troca por Alolan Raichu! E na casa da Copycat (após pegar a Poké Doll) você recebe itens extras e TM.',
      missableAlerts: [],
      relatedAchievementIds: ['lgpe-obj-hist-rocket', 'lgpe-obj-hist-gyms'],
      steps: [
        {
          id: 'lgpe-07-dojo-porygon',
          title: 'Vencer o Fighting Dojo e escolher Hitmonlee ou Hitmonchan',
          description: 'Derrote o mestre do dojo em Saffron para receber seu lutador Nv. 30.',
        },
        {
          id: 'lgpe-07-dojo-porygon-gift',
          title: 'Pegar Porygon grátis em Saffron (após Silph Co.)',
          description: 'Fale com o cientista na entrada do Centro Pokémon de Saffron para receber Porygon Nv. 34.',
        },
        {
          id: 'lgpe-07-silph',
          title: 'Libertar a Silph Co. e receber Lapras (7F)',
          description: 'Pegue o Card Key no 5F, derrote Trace e fale com o funcionário no 7F.',
        },
        {
          id: 'lgpe-07-silph-giovanni',
          title: 'Derrotar Giovanni na Silph Co. e receber a Master Ball',
          description: 'Vença Jessie & James, Archer e Giovanni (11F) para salvar o presidente.',
        },
        {
          id: 'lgpe-07-sabrina',
          title: 'Derrotar Sabrina no Saffron Gym',
          description: 'Mostre um Pokémon Nv. 45+ para entrar e vença Mr. Mime (Psíquico/Fada), Slowbro, Jynx e Alakazam pela Marsh Badge e TM33 (Calm Mind)!',
        },
      ],
      keyEncounters: [
        { pokemonId: 131, name: 'Lapras', types: ['Water', 'Ice'], location: 'Silph Co. (7F)', method: 'Presente / Fóssil', levelRange: 'Nv. 34', rate: '1x', beginnerTip: 'Presente canônico essencial para derrotar os Dragões de Lance.', priority: 'essencial' },
        { pokemonId: 106, name: 'Hitmonlee', types: ['Fighting'], location: 'Fighting Dojo (Saffron)', method: 'Presente / Fóssil', levelRange: 'Nv. 30', rate: 'Escolha 1', beginnerTip: 'Ou escolha Hitmonchan; o outro pode ser capturado depois na Victory Road.', priority: 'recomendado' },
        { pokemonId: 107, name: 'Hitmonchan', types: ['Fighting'], location: 'Fighting Dojo (Saffron)', method: 'Presente / Fóssil', levelRange: 'Nv. 30', rate: 'Escolha 1', beginnerTip: 'Aprende os três punhos elementais!', priority: 'recomendado' },
        { pokemonId: 137, name: 'Porygon', types: ['Normal'], location: 'Saffron City (fora do Centro)', method: 'Presente / Fóssil', levelRange: 'Nv. 34', rate: '1x', beginnerTip: 'Presente único após liberar a Silph Co.', priority: 'recomendado' },
        { pokemonId: 26, name: 'Alolan Raichu', types: ['Electric', 'Psychic'], location: 'Centro Pokémon Saffron', method: 'Troca no Jogo', levelRange: 'Nv. 44', rate: 'Troca por Raichu', beginnerTip: 'Rápido e excelente atacante especial.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Sabrina',
        city: 'Saffron City',
        badgeName: 'Marsh Badge',
        specialty: 'Psíquico (Psychic)',
        recommendedLevel: 44,
        acePokemon: 'Alakazam (Nv. 44)',
        teamPokemon: [
          { pokemonId: 122, name: 'Mr. Mime', level: 43, types: ['Psychic', 'Fairy'], moves: 'Psychic, Light Screen, Dazzling Gleam', tip: 'Fraqueza a Aço e Veneno.' },
          { pokemonId: 65, name: 'Alakazam', level: 44, types: ['Psychic'], moves: 'Psychic, Shadow Ball, Calm Mind', tip: 'Defesa física muito baixa — Crunch ou Baddy Bad derrubam rápido!' },
        ],
        beginnerCounters: [isEevee ? 'Eevee (Baddy Bad)' : 'Pikachu (Crunch / Zippy Zap)', 'Gyarados', 'Gengar'],
        tactic: 'Ataques físicos Noturnos (Crunch, Sucker Punch, Baddy Bad) destroem Alakazam e Slowbro.',
      },
    },
    {
      id: 'lgpe-cap-08',
      number: '08',
      title: 'Seafoam Islands (Articuno), Cinnabar (Blaine) & Power Plant (Zapdos)',
      regionArea: 'Rota 19–20 (Seafoam) → Cinnabar → Rota 10 (Power Plant)',
      recommendedLevelRange: 'Nv. 44–50',
      summary:
        'Atravesse as águas do sul de Kanto para capturar Articuno (Nv. 50) nas Seafoam Islands, explore a Pokémon Mansion para pegar a Secret Key e exclusivos de Veneno, reviva fósseis em Cinnabar, vença Blaine e capture Zapdos na Power Plant!',
      beginnerNote: `Na Pokémon Mansion aparecem ${poisonExclusive.name} (exclusivo da versão) e Magmar! Em Cinnabar você troca por ${isEevee ? 'Alolan Meowth' : 'Alolan Grimer'} e revive Old Amber (Aerodactyl), Helix (Omanyte) ou Dome (Kabuto).`,
      missableAlerts: [],
      relatedAchievementIds: ['lgpe-obj-hist-gyms', 'lgpe-obj-leg-articuno', 'lgpe-obj-leg-zapdos'],
      steps: [
        {
          id: 'lgpe-08-seafoam',
          title: 'Capturar Dratini na Rota 10 (opcional)',
          description: 'Use Sea Skim na água ao norte de Rock Tunnel (spawn raro).',
        },
        {
          id: 'lgpe-08-seafoam-articuno',
          title: 'Capturar Articuno nas Seafoam Islands (Nv. 50)',
          description: 'Use Strong Push nos blocos sobre os buracos para bloquear a correnteza e vença Articuno em até 5 minutos.',
        },
        {
          id: 'lgpe-08-mansion',
          title: 'Pegar Old Amber e reviver fósseis em Cinnabar',
          description: 'Use Chop Down nos fundos do Museu de Pewter e reviva seus fósseis no Pokémon Lab de Cinnabar.',
        },
        {
          id: 'lgpe-08-mansion-key',
          title: 'Explorar a Pokémon Mansion e pegar a Secret Key',
          description: `Capture ${poisonExclusive.name}, aperte os interruptores das estátuas e pegue a chave do ginásio.`,
        },
        {
          id: 'lgpe-08-blaine',
          title: 'Derrotar Blaine no Cinnabar Gym',
          description: 'Responda o quiz para avançar sem lutar contra os treinadores (ou enfrente todos para XP) e vença Rapidash, Magmar e Arcanine pela Volcano Badge e TM46 (Fire Blast)!',
        },
        {
          id: 'lgpe-08-zapdos',
          title: 'Capturar Zapdos na Power Plant (Nv. 50)',
          description: 'Voe para a Rota 10, use Sea Skim para descer o rio até a Power Plant (capture Electabuzz, Magnemite e Voltorb) e vença/capture Zapdos no final da usina.',
        },
      ],
      keyEncounters: [
        { pokemonId: 144, name: 'Articuno', types: ['Ice', 'Flying'], location: 'Seafoam Islands', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Salve antes de interagir; vença usando Pedra/Fogo/Elétrico.', priority: 'lendario' },
        { pokemonId: 145, name: 'Zapdos', types: ['Electric', 'Flying'], location: 'Power Plant', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Golpes de Gelo e Pedra são excelentes para derrotá-lo rápido.', priority: 'lendario' },
        { pokemonId: poisonExclusive.id, name: poisonExclusive.name, types: poisonExclusive.types, location: 'Pokémon Mansion', method: 'Interior / Prédio', levelRange: 'Nv. 35–42', rate: 'Exclusivo', beginnerTip: isEevee ? 'Koffing é exclusivo de Eevee.' : 'Grimer é exclusivo de Pikachu.', priority: 'recomendado' },
        { pokemonId: 142, name: 'Aerodactyl', types: ['Rock', 'Flying'], location: 'Cinnabar Lab (Old Amber)', method: 'Presente / Fóssil', levelRange: 'Nv. 44', rate: '1x', beginnerTip: 'Muito rápido e com Mega Evolução!', priority: 'essencial' },
        { pokemonId: 138, name: 'Omanyte / Kabuto', types: ['Rock', 'Water'], location: 'Cinnabar Lab (Fóssil Mt. Moon)', method: 'Presente / Fóssil', levelRange: 'Nv. 44', rate: 'Escolha 1', beginnerTip: 'O outro fóssil pode ser achado depois em Cerulean Cave!', priority: 'recomendado' },
        { pokemonId: 147, name: 'Dratini', types: ['Dragon'], location: 'Rota 10 (Surf / Sea Skim)', method: 'Surf', levelRange: 'Nv. 30–36', rate: 'Raro', beginnerTip: 'Evolui para Dragonite no Nv. 55!', priority: 'raro' },
        { pokemonId: 120, name: 'Staryu', types: ['Water'], location: 'Rota 18 / 19 (Surf)', method: 'Surf', levelRange: 'Nv. 30–35', rate: 'Comum', beginnerTip: 'Evolui com Water Stone para Starmie (rápido e forte).', priority: 'recomendado' },
        { pokemonId: 72, name: 'Tentacool', types: ['Water', 'Poison'], location: 'Rotas 19 e 20', method: 'Surf', levelRange: 'Nv. 30–38', rate: 'Comum', beginnerTip: 'Evolui para Tentacruel com ótima defesa especial.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Blaine',
        city: 'Cinnabar Island',
        badgeName: 'Volcano Badge',
        specialty: 'Fogo (Fire)',
        recommendedLevel: 48,
        acePokemon: 'Arcanine (Nv. 48)',
        teamPokemon: [
          { pokemonId: 78, name: 'Rapidash', level: 47, types: ['Fire'], moves: 'Flare Blitz, Quick Attack, Will-O-Wisp', tip: 'Água, Terra e Pedra vencem rápido.' },
          { pokemonId: 59, name: 'Arcanine', level: 48, types: ['Fire'], moves: 'Flare Blitz, Crunch, Outrage', tip: 'Squirtle/Blastoise/Lapras ou Dugtrio resolvem fácil.' },
        ],
        beginnerCounters: ['Lapras', 'Blastoise', 'Starmie', 'Rhydon'],
        tactic: 'Ataques de Água e Terra derrubam todo o time de Blaine rapidamente.',
      },
    },
    {
      id: 'lgpe-cap-09',
      number: '09',
      title: 'Viridian City: 8º Ginásio (Giovanni) & Key Stone',
      regionArea: 'Viridian City (Ginásio) → Laboratório do Prof. Carvalho',
      recommendedLevelRange: 'Nv. 48–52',
      summary:
        'Volte a Viridian City para descobrir Giovanni como o último Líder de Ginásio, conquistar a Earth Badge e receber a Key Stone e Mega Stones dos iniciais de Kanto com Blue!',
      beginnerNote:
        'Logo após vencer o 8º Ginásio você ganha a Key Stone, Venusaurite, Charizardite X, Charizardite Y e Blastoisinite diretamente de Blue antes de ir para a Rota 22!',
      missableAlerts: [],
      relatedAchievementIds: ['lgpe-obj-hist-gyms', 'lgpe-obj-col-megastones'],
      steps: [
        {
          id: 'lgpe-09-giovanni',
          title: 'Derrotar Giovanni no Viridian Gym',
          description: 'Passe pelas esteiras giratórias e vença Dugtrio, Nidoqueen, Nidoking e Rhydon para conquistar a 8ª insígnia (Earth Badge) e o TM41 (Earthquake)!',
        },
        {
          id: 'lgpe-09-keystones',
          title: 'Receber a Key Stone e as primeiras Mega Stones com Blue',
          description: 'Fale com Blue no laboratório de Pallet/saída do ginásio para habilitar as Mega Evoluções antes de desafiar a Liga Pokémon.',
        },
        {
          id: 'lgpe-09-prep',
          title: 'Comprar itens finais e ajustar golpes para a Liga',
          description: 'Abasteça Full Restores, Revives e Max Potions. Ensine Ice Beam (em Seafoam) e Earthquake (TM41) aos membros do time.',
        },
      ],
      keyEncounters: [
        { pokemonId: 111, name: 'Rhyhorn', types: ['Ground', 'Rock'], location: 'Rock Tunnel / Victory Road', method: 'Caverna / Subsolo', levelRange: 'Nv. 42', rate: 'Comum', beginnerTip: 'Rhydon aprende Earthquake por TM!', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Giovanni',
        city: 'Viridian City',
        badgeName: 'Earth Badge',
        specialty: 'Terra (Ground)',
        recommendedLevel: 50,
        acePokemon: 'Rhydon (Nv. 50)',
        teamPokemon: [
          { pokemonId: 51, name: 'Dugtrio', level: 49, types: ['Ground'], moves: 'Earthquake, Sucker Punch', tip: 'Rápido, mas frágil a Água/Planta.' },
          { pokemonId: 34, name: 'Nidoking', level: 49, types: ['Poison', 'Ground'], moves: 'Earthquake, Poison Jab, Megahorn', tip: 'Cuidado com Megahorn em Psíquicos.' },
          { pokemonId: 112, name: 'Rhydon', level: 50, types: ['Ground', 'Rock'], moves: 'Earthquake, Rock Slide, Horn Drill', tip: 'Fraqueza 4x a Água e Planta!' },
        ],
        beginnerCounters: ['Lapras', 'Starmie', 'Venusaur', 'Blastoise'],
        tactic: 'Água e Planta varrem Dugtrio e Rhydon; use Mega Blastoise ou Mega Venusaur se quiser testar a Mega Evolução!',
      },
    },
    {
      id: 'lgpe-cap-10',
      number: '10',
      title: 'Victory Road (Moltres), Elite Four & Campeão Trace',
      regionArea: 'Rota 22 → Rota 23 → Victory Road → Indigo Plateau',
      recommendedLevelRange: 'Nv. 52–60',
      summary:
        'Enfrente Trace na Rota 22, atravesse os portões da Rota 23, capture Moltres (Nv. 50) dentro da Victory Road, vença Lorelei, Bruno, Agatha, Lance e o Campeão Trace para entrar no Hall of Fame.',
      beginnerNote: `Após entrar no Hall of Fame, um vendedor no Indigo Plateau passa a vender todas as demais Mega Stones (Alakazite, Gengarite, Gyaradosite, Kangaskhanite, Aerodactylite, Pinsirite, etc.).`,
      missableAlerts: [],
      relatedAchievementIds: ['lgpe-obj-hist-league', 'lgpe-obj-leg-moltres', 'lgpe-obj-col-megastones'],
      steps: [
        {
          id: 'lgpe-10-r22-r23',
          title: 'Vencer Trace na Rota 22 e cruzar a Rota 23',
          description: 'Derrote Trace antes do portão da Liga e apresente suas 8 insígnias nos portões da Rota 23 até a entrada da Victory Road.',
        },
        {
          id: 'lgpe-10-moltres',
          title: 'Capturar Moltres na Victory Road (Nv. 50)',
          description: 'Use Strong Push nos blocos sobre os botões e enfrente Moltres no 2º andar em até 5 minutos.',
        },
        {
          id: 'lgpe-10-moltres-hitmon',
          title: 'Capturar o outro Hitmon na Victory Road (opcional)',
          description: 'Spawn raro dentro da caverna para completar a Pokédex.',
        },
        {
          id: 'lgpe-10-e4',
          title: 'Elite Four: derrotar Lorelei (Gelo)',
          description: 'Use golpes Elétricos e Lutadores.',
        },
        {
          id: 'lgpe-10-e4-bruno',
          title: 'Elite Four: derrotar Bruno (Lutador)',
          description: 'Use golpes Psíquicos, Voadores e Fada.',
        },
        {
          id: 'lgpe-10-e4-agatha',
          title: 'Elite Four: derrotar Agatha (Fantasma)',
          description: 'Use golpes de Terra e Psíquicos (sem Abilities em LGPE!).',
        },
        {
          id: 'lgpe-10-e4-lance',
          title: 'Elite Four: derrotar Lance (Dragão)',
          description: 'Use golpes de Gelo e Fada.',
        },
        {
          id: 'lgpe-10-trace',
          title: 'Vencer o Campeão Trace e entrar no Hall of Fame',
          description: 'Trace usa Mega Pidgeot, Vileplume, Marowak, Rapidash, Slowbro e Jolteon/Raichu! Vença para zerar a campanha principal.',
        },
      ],
      keyEncounters: [
        { pokemonId: 146, name: 'Moltres', types: ['Fire', 'Flying'], location: 'Victory Road (2F)', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Salve antes de iniciar o desafio de 5 minutos!', priority: 'lendario' },
        { pokemonId: 106, name: 'Hitmonlee / Hitmonchan', types: ['Fighting'], location: 'Victory Road (Spawn Raro)', method: 'Caverna / Subsolo', levelRange: 'Nv. 42–46', rate: 'Spawn Raro', beginnerTip: 'Você pode capturar ambos na caverna para a Pokédex!', priority: 'raro' },
        { pokemonId: 95, name: 'Onix', types: ['Rock', 'Ground'], location: 'Victory Road', method: 'Caverna / Subsolo', levelRange: 'Nv. 42–46', rate: 'Comum', beginnerTip: 'Rápido e útil para preencher a Dex.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Campeão Trace',
        city: 'Indigo Plateau',
        badgeName: 'Campeão de Kanto',
        specialty: 'Time Balanceado + Mega Pidgeot',
        recommendedLevel: 57,
        acePokemon: aceName,
        teamPokemon: [
          { pokemonId: 18, name: 'Mega Pidgeot', level: 56, types: ['Normal', 'Flying'], moves: 'Air Slash, Heat Wave, U-turn', tip: 'Cuidado com Heat Wave em Planta/Inseto; Elétrico e Pedra vencem rápido.' },
          { pokemonId: 45, name: 'Vileplume', level: 56, types: ['Grass', 'Poison'], moves: 'Petal Dance, Sludge Bomb', tip: 'Fogo ou Psíquico.' },
          { pokemonId: 105, name: 'Marowak', level: 56, types: ['Ground'], moves: 'Bonemerang, Brick Break', tip: 'Água, Planta ou Gelo.' },
          { pokemonId: aceId, name: isEevee ? 'Jolteon / Raichu' : 'Raichu', level: 57, types: aceTypes, moves: 'Thunderbolt / Flare Blitz', tip: 'Terra resolve facilmente.' },
        ],
        beginnerCounters: [partnerName, 'Lapras', 'Snorlax', 'Mega Charizard/Blastoise'],
        tactic: 'Guarde sua Mega Evolução para conter o Mega Pidgeot de abertura ou o último Pokémon de Trace.',
      },
    },
    {
      id: 'lgpe-cap-11',
      number: '11',
      title: 'Pós-Game: Cerulean Cave (Mewtwo & Green), Blue, Red & Master Trainers',
      regionArea: 'Cerulean Cave → Ginásios (Revanches) → Indigo Plateau',
      recommendedLevelRange: 'Nv. 65–85',
      summary:
        'Explore a Cerulean Cave (também ótimo farm de fósseis diários e Chansey!) para capturar Mewtwo (Nv. 70), derrote Green pelas Mewtwonites X e Y, faça a revanche diária dos 8 Líderes (com Blue em Viridian), vença os Master Trainers e enfrente Red!',
      beginnerNote:
        'Na Cerulean Cave os cristais do 2F dão fósseis extras (Helix, Dome, Old Amber) e Golden Razz/Ultra Balls todos os dias! Após derrotar 6 Master Trainers quaisquer, Red surge na entrada do Indigo Plateau com time Nv. 85.',
      missableAlerts: [],
      relatedAchievementIds: [
        'lgpe-obj-hist-rematches',
        'lgpe-obj-leg-mewtwo',
        'lgpe-obj-bat-masters',
        'lgpe-obj-bat-legends',
      ],
      steps: [
        {
          id: 'lgpe-11-mewtwo',
          title: 'Capturar Mewtwo (Nv. 70) na Cerulean Cave',
          description: 'Entre pela Rota 24 e encontre Mewtwo no subsolo B1F (aproveite os itens e fósseis diários no 2F!).',
        },
        {
          id: 'lgpe-11-mewtwo-green',
          title: 'Derrotar Green na Cerulean Cave (Mewtwonite X e Y)',
          description: 'Vença Clefable, Gengar, Kangaskhan, Ninetales, Victreebel e Mega Blastoise.',
        },
        {
          id: 'lgpe-11-rematches',
          title: 'Vencer as revanches dos 8 Líderes (incluindo Blue em Viridian)',
          description: 'Cada líder agora possui time completo com Mega Evolução (Brock com Aerodactyl, Misty com Gyarados, Surge com Raichu, Sabrina com Mega Alakazam e Blue com Mega Charizard Y).',
        },
        {
          id: 'lgpe-11-birds-roaming',
          title: 'Procurar Aves Lendárias selvagens no céu (raríssimo)',
          description: 'Após virar Campeão e usar Sky Dash (Charizard/Dragonite/Aerodactyl), existe uma chance raríssima de encontrar Articuno, Zapdos e Moltres voando acima das rotas!',
        },
        {
          id: 'lgpe-11-red',
          title: 'Vencer ao menos 6 Master Trainers',
          description: 'Vença os duelos 1x1 (use Candies para maximizar os stats dos seus Pokémon) para desbloquear Red.',
        },
        {
          id: 'lgpe-11-red-battle',
          title: 'Derrotar Red no Indigo Plateau (Nv. 85)',
          description: 'Enfrente Pikachu, Machamp, Lapras, Snorlax, Venusaur e Mega Charizard X na entrada da Liga.',
        },
      ],
      keyEncounters: [
        { pokemonId: 150, name: 'Mewtwo', types: ['Psychic'], location: 'Cerulean Cave (B1F)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Use a Master Ball ou leve Noturno/Fantasma forte para derrubá-lo em até 5 minutos.', priority: 'lendario' },
        { pokemonId: 113, name: 'Chansey (Farm XP)', types: ['Normal'], location: 'Cerulean Cave (2F)', method: 'Caverna / Subsolo', levelRange: 'Nv. 55–57', rate: 'Comum em combo', beginnerTip: 'Melhor local do jogo para subir todo o time até o Nv. 100!', priority: 'essencial' },
        { pokemonId: 132, name: 'Ditto', types: ['Normal'], location: 'Cerulean Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 54–56', rate: 'Comum', beginnerTip: 'Ótimo para caçar Ditto com IVs perfeitos.', priority: 'recomendado' },
      ],
    },
    {
      id: 'lgpe-cap-12',
      number: '12',
      title: 'Pokédex 153 (Meltan/Melmetal), Alola Forms, Shiny Charm & Catch Combo',
      regionArea: 'GO Park (Fuchsia) → Centros Pokémon → Celadon Condominiums',
      recommendedLevelRange: 'Pós-Game',
      summary:
        'Complete a Pokédex de Kanto com 153 registros (incluindo Meltan e Melmetal via GO Park), faça todas as trocas regionais de Alola, compre todas as Mega Stones, conquiste o Shiny Charm em Celadon e domine o Catch Combo 31+.',
      beginnerNote: `Exclusivos de versão para completar #001–#150: em Pikachu faltam Bellsprout, Vulpix, Meowth, Ekans, Koffing e Pinsir; em Eevee faltam Oddish, Sandshrew, Growlithe, Grimer, Mankey e Scyther.`,
      missableAlerts: [],
      relatedAchievementIds: [
        'lgpe-obj-dex-kanto',
        'lgpe-obj-dex-shiny',
        'lgpe-obj-dex-alolan',
        'lgpe-obj-leg-meltan',
        'lgpe-obj-col-combo',
      ],
      steps: [
        {
          id: 'lgpe-12-alolan',
          title: 'Completar as trocas de formas de Alola nos Centros Pokémon',
          description: 'Cerulean (Rattata), Vermilion (Geodude), Lavender (Diglett), Celadon (Sandshrew/Vulpix), Fuchsia (Marowak), Saffron (Raichu), Indigo Plateau (Exeggutor) e Cinnabar (Grimer/Meowth).',
        },
        {
          id: 'lgpe-12-megastones',
          title: 'Comprar todas as Mega Stones restantes no Indigo Plateau',
          description: 'Fale com o NPC ao lado da mesa no lobby do Indigo Plateau para comprar todas as Mega Stones de Kanto.',
        },
        {
          id: 'lgpe-12-shinycharm',
          title: 'Pegar o Shiny Charm nos Celadon Condominiums (3º andar)',
          description: 'Com #001 a #150 registrados, fale com o diretor da Game Freak. Mew, Meltan e Melmetal não são exigidos para o Shiny Charm!',
        },
        {
          id: 'lgpe-12-meltan-combo',
          title: 'Transferir Meltan e Melmetal no GO Park Complex',
          description: 'Envie qualquer Pokémon do Pokémon GO para liberar a Mystery Box, evolua Meltan no GO (400 Candies) e transfira ambos para fechar 153/153!',
        },
        {
          id: 'lgpe-12-meltan-combo-31',
          title: 'Alcançar um Catch Combo de 31+',
          description: 'Maximiza a chance de Shiny e garante 4 IVs perfeitos nos spawns da espécie.',
        },
      ],
      keyEncounters: [
        { pokemonId: 808, name: 'Meltan', types: ['Steel'], location: 'GO Park Complex (Pokémon GO)', method: 'Presente / Fóssil', levelRange: 'Variável', rate: 'Mystery Box', beginnerTip: 'Número 152 da Pokédex de Let’s Go.', priority: 'lendario' },
        { pokemonId: 809, name: 'Melmetal', types: ['Steel'], location: 'GO Park Complex (Pokémon GO)', method: 'Presente / Fóssil', levelRange: 'Variável', rate: '400 Candies GO', beginnerTip: 'Número 153 da Pokédex de Let’s Go — evolua Meltan no Pokémon GO antes de transferir.', priority: 'lendario' },
      ],
    },
  ];
}
