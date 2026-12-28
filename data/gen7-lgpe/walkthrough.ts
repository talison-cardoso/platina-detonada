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
          title: 'Rota 1, Oak’s Parcel e Rota 22 (opcional)',
          description: 'Suba até o Poké Mart de Viridian City para buscar o Parcel do Prof. Carvalho, entregue-o em Pallet para ganhar 50 Pokébolas e capture Nidoran♂/Nidoran♀ na Rota 22 antes da floresta.',
        },
        {
          id: 'lgpe-01-forest',
          title: `Atravessar a Viridian Forest e capturar ${earlyExclusive.name}`,
          description: `Faça um pequeno Catch Combo de Caterpie/Weedle para ganhar Candies e XP, capture ${earlyExclusive.name} (exclusivo da versão) e fique atento a Bulbasaur selvagem na floresta.`,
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
          title: `Explorar Rotas 3 e 4 e capturar ${route3Exclusive.name}`,
          description: `Capture ${route3Exclusive.name} (exclusivo da versão), ${normalExclusive.name} e fique de olho em Charmander selvagem nas Rotas 3/4. No Centro Pokémon da Rota 4, o vendedor oferece Magikarp Nv. 5 por 500 Pokédólares.`,
        },
        {
          id: 'lgpe-02-moon',
          title: 'Atravessar o Mt. Moon e escolher seu fóssil',
          description: 'Procure Moon Stones escondidas no subsolo, capture Clefairy/Zubat/Geodude, derrote Jessie e James e escolha entre Helix Fossil (Omanyte) ou Dome Fossil (Kabuto).',
        },
        {
          id: 'lgpe-02-cerulean',
          title: 'Receber Bulbasaur, trocar Alolan Rattata e ajudar Bill',
          description: 'Fale com a NPC na casa ao lado do Centro Pokémon de Cerulean (30 capturas) para receber Bulbasaur, faça a troca de Alolan Rattata dentro do Centro Pokémon, vença Trace na Nugget Bridge e ajude Bill no Sea Cottage (Rota 25) para obter o S.S. Ticket.',
        },
        {
          id: 'lgpe-02-tamer',
          title: `Ensinar golpe exclusivo ao ${partnerName} e pegar Dig`,
          description: `Fale com o Move Tamer no Centro Pokémon de Cerulean para ensinar ${isEevee ? 'Bouncy Bubble / Buzzy Buzz / Sizzly Slide' : 'Zippy Zap'}. Na casa invadida pelo Team Rocket ao nordeste de Cerulean, vença o capanga para pegar o TM10 (Dig)!`,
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
          title: `Rotas 5–6: capturar ${fireExclusive.name} e visitar o Underground Path`,
          description: `Capture ${fireExclusive.name} (exclusivo da versão), Abra e Jigglypuff. Na Rota 24 lembre-se de buscar Charmander grátis se já tiver 50 capturas totais.`,
        },
        {
          id: 'lgpe-03-ssanne',
          title: 'Subir a bordo do S.S. Anne e pegar Chop Down',
          description: 'Explore as cabines para pegar itens e batalhas, derrote o rival Trace no corredor e ajude o Capitão enjoado para que seu parceiro aprenda Chop Down (não ocupa slot de golpe!).',
        },
        {
          id: 'lgpe-03-squirtle',
          title: 'Receber Squirtle em Vermilion e atravessar Diglett’s Cave',
          description: 'Fale com Officer Jenny após 60 capturas para ganhar Squirtle (Nv. 16). Use Chop Down na saída leste para entrar na Diglett’s Cave e capturar Diglett ou Dugtrio contra Lt. Surge.',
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
          title: 'Pegar Light Up na Rota 2 e cruzar o Rock Tunnel',
          description: 'Volte por Diglett’s Cave para ganhar a técnica Light Up (antigo Flash) com o assistente do Prof. Carvalho, volte para Cerulean, passe pela Rota 9–10 e atravesse o Rock Tunnel (capture Charmander, Kangaskhan, Rhyhorn e Machop!).',
        },
        {
          id: 'lgpe-04-lavender-r8',
          title: 'Passar por Lavender Town e Rota 8',
          description: 'Cure seu time em Lavender (troque Diglett por Alolan Diglett no Centro Pokémon), siga pela Rota 8 e use o Underground Path para chegar a Celadon City.',
        },
        {
          id: 'lgpe-04-moves',
          title: `Ensinar movimentos exclusivos do parceiro e pegar Sky Dash`,
          description: 'Converse com o homem dos balões fora do Rocket Game Corner para liberar Sky Dash (viagem rápida). No Centro Pokémon fale com o Tamer e aproveite o Dept. Store para evoluir Eevee, Growlithe/Vulpix ou Oddish/Bellsprout.',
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
          title: 'Vencer Giovanni no Rocket Hideout e pegar o Silph Scope',
          description: 'Aperte o botão secreto atrás do pôster no Celadon Game Corner, passe pelos painéis de seta, pegue o Lift Key (B4F), vença Jessie & James e derrote Archer e Giovanni (Persian, Rhyhorn) pelo Silph Scope.',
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
          title: 'Aprender Sea Skim e Strong Push em Fuchsia City',
          description: 'Aprenda Sea Skim (Surf) com o surfista na entrada do GO Park Complex e Strong Push (Strength) devolvendo os Gold Teeth (achados na praia de Fuchsia após Jessie & James) na casa do Warden.',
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
          title: 'Visitar o Fighting Dojo e pegar Porygon grátis',
          description: 'Vença o mestre do Fighting Dojo para escolher Hitmonlee ou Hitmonchan (Nv. 30). Depois da Silph Co., fale com o cientista na entrada do Centro Pokémon de Saffron para receber Porygon Nv. 34!',
        },
        {
          id: 'lgpe-07-silph',
          title: 'Libertar a Silph Co. e ganhar Lapras + Master Ball',
          description: 'Pegue o Card Key no 5F, derrote Trace, receba Lapras no 7F, vença Jessie & James, Archer e Giovanni (11F) para salvar o presidente e receber a Master Ball.',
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
          title: 'Capturar Dratini (Rota 10) e Articuno nas Seafoam Islands (Nv. 50)',
          description: 'Use Strong Push nos blocos sobre os buracos nas Seafoam Islands para bloquear a correnteza, vença Articuno em até 5 minutos e capture-o. Capture também Slowpoke, Seel e Dewgong.',
        },
        {
          id: 'lgpe-08-mansion',
          title: 'Reviver fósseis e explorar a Pokémon Mansion',
          description: `Pegue o Old Amber nos fundos do Museu de Pewter (usando Chop Down) e reviva todos os fósseis no Pokémon Lab de Cinnabar. Na Pokémon Mansion capture ${poisonExclusive.name}, aperte os interruptores das estátuas e pegue a Secret Key.`,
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
          title: 'Capturar Moltres e o outro Hitmon na Victory Road',
          description: 'Use Strong Push nos blocos sobre os botões para liberar a passagem, encontre Moltres (Nv. 50) no 2º andar e aproveite para pegar Hitmonlee/Hitmonchan e Onix/Graveler/Machoke.',
        },
        {
          id: 'lgpe-10-e4',
          title: 'Derrotar Lorelei, Bruno, Agatha e Lance',
          description: 'Leve Full Restores e Revives. Use Elétrico/Lutador em Lorelei (Gelo), Psíquico/Voador em Bruno (Lutador), Terra/Psíquico em Agatha (Fantasma/Venenoso) e Gelo/Fada em Lance (Dragão).',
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
          title: 'Capturar Mewtwo (Nv. 70) e vencer Green na Cerulean Cave',
          description: 'Entre na Cerulean Cave pela Rota 24, suba ao 2F para pegar itens diários (e fósseis!), vença/capture Mewtwo no B1F e depois enfrente Green (Clefable, Gengar, Kangaskhan, Ninetales, Victreebel e Mega Blastoise) pelas Mewtwonite X e Y.',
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
          title: 'Vencer os Master Trainers e desafiar Red no Indigo Plateau',
          description: 'Vença os duelos 1x1 dos Master Trainers (use Candies para maximizar os stats dos seus Pokémon) e depois derrote Red (Nv. 85: Pikachu, Machamp, Lapras, Snorlax, Venusaur e Mega Charizard X) no topo do Indigo Plateau.',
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
          title: 'Transferir Meltan/Melmetal no GO Park e treinar Catch Combo 31+',
          description: 'Envie qualquer Pokémon do Pokémon GO para liberar a Mystery Box, evolua Meltan no GO (400 Candies) e transfira ambos para fechar 153/153!',
        },
      ],
      keyEncounters: [
        { pokemonId: 808, name: 'Meltan', types: ['Steel'], location: 'GO Park Complex (Pokémon GO)', method: 'Presente / Fóssil', levelRange: 'Variável', rate: 'Mystery Box', beginnerTip: 'Número 152 da Pokédex de Let’s Go.', priority: 'lendario' },
        { pokemonId: 809, name: 'Melmetal', types: ['Steel'], location: 'GO Park Complex (Pokémon GO)', method: 'Presente / Fóssil', levelRange: 'Variável', rate: '400 Candies GO', beginnerTip: 'Número 153 da Pokédex de Let’s Go — evolua Meltan no Pokémon GO antes de transferir.', priority: 'lendario' },
      ],
    },
  ];
}
