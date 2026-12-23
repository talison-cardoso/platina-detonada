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
  const aceName = isEevee ? 'Flareon / Jolteon / Vaporeon (Nv. 57)' : 'Raichu (Nv. 57)';
  const aceId = isEevee ? 136 : 26;
  const aceTypes = isEevee ? ['Fire'] : ['Electric'];

  return [
    {
      id: 'lgpe-cap-01',
      number: '01',
      title: 'Pallet Town, Viridian Forest & 1º Ginásio (Brock)',
      regionArea: 'Pallet → Viridian → Viridian Forest → Pewter City',
      recommendedLevelRange: 'Nv. 5–14',
      summary: `Comece sua aventura ao lado de ${partnerName}, derrote seu rival Trace, capture Pokémon na Viridian Forest para ganhar XP com capturas e vença Brock em Pewter City.`,
      beginnerNote: `Em Let’s Go não existem batalhas contra Pokémon selvagens (exceto estáticos/lendários): capturar aumenta o XP de todo o time! Pegue ${earlyExclusive.name} na Viridian Forest para vencer Brock.`,
      missableAlerts: [],
      relatedAchievementIds: ['lgpe-obj-hist-gyms'],
      steps: [
        {
          id: 'lgpe-01-partner',
          title: `Receber ${partnerName} com o Prof. Carvalho`,
          description: `Seu parceiro ${partnerName} possui IVs máximos garantidos (31 em tudo), acompanha você fora da Pokébola e recusa evolução.`,
        },
        {
          id: 'lgpe-01-forest',
          title: `Atravessar a Viridian Forest e capturar ${earlyExclusive.name}`,
          description: `Capture ${earlyExclusive.name} (exclusivo da versão) ou Nidoran para ter golpes de Planta/Lutador contra Brock.`,
        },
        {
          id: 'lgpe-01-brock',
          title: 'Mostrar um tipo Planta/Água e vencer Brock',
          description:
            'O assistente no ginásio exige que você mostre um Pokémon de Planta ou Água antes da luta. Derrote Geodude e Onix pela Boulder Badge!',
        },
      ],
      keyEncounters: [
        { pokemonId: partnerId, name: partnerName, types: partnerTypes, location: 'Pallet Town', method: 'Presente / Fóssil', levelRange: 'Nv. 5', rate: '1x Parceiro', beginnerTip: 'Fica no seu ombro/cabeça durante toda a jornada.', priority: 'essencial' },
        { pokemonId: earlyExclusive.id, name: earlyExclusive.name, types: earlyExclusive.types, location: 'Viridian Forest', method: 'Grama Alta', levelRange: 'Nv. 4–6', rate: 'Comum', beginnerTip: isEevee ? 'Exclusivo de Let’s Go, Eevee!' : 'Exclusivo de Let’s Go, Pikachu!', priority: 'essencial' },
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
        beginnerCounters: [earlyExclusive.name, 'Nidoran♂', 'Nidoran♀'],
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
        'Derrote Jessie & James pela primeira vez no Mt. Moon, escolha entre Helix ou Dome Fossil, receba Bulbasaur grátis em Cerulean, ajude Bill e conquiste a Cascade Badge de Misty.',
      beginnerNote:
        'Você ganha um Magikarp (500 moedas) no Centro Pokémon da Rota 4, Bulbasaur na casa ao lado do Centro Pokémon de Cerulean (com 30 capturas) e aprende o primeiro movimento exclusivo com o Tamer do Centro Pokémon!',
      missableAlerts: [],
      relatedAchievementIds: ['lgpe-obj-hist-gyms'],
      steps: [
        {
          id: 'lgpe-02-moon',
          title: 'Atravessar o Mt. Moon e escolher seu fóssil',
          description: `Capture ${route3Exclusive.name} nas Rotas 3–4, derrote Jessie e James no Mt. Moon e escolha o Helix Fossil (Omanyte) ou Dome Fossil (Kabuto).`,
        },
        {
          id: 'lgpe-02-cerulean',
          title: 'Receber Bulbasaur em Cerulean e ajudar Bill',
          description:
            'Pegue Bulbasaur após registrar 30 Pokémon, enfrente Trace na Nugget Bridge e visite o Sea Cottage na Rota 25 para ganhar o S.S. Ticket.',
        },
        {
          id: 'lgpe-02-misty',
          title: 'Derrotar Misty no Cerulean Gym',
          description:
            'Exige um Pokémon Nv. 15+ na equipe para entrar. Vença Psyduck e Starmie para ganhar a Cascade Badge e o TM29 (Scald)!',
        },
      ],
      keyEncounters: [
        { pokemonId: route3Exclusive.id, name: route3Exclusive.name, types: route3Exclusive.types, location: 'Rotas 3 e 4', method: 'Grama Alta', levelRange: 'Nv. 6–10', rate: 'Comum', beginnerTip: isEevee ? 'Exclusivo de Eevee.' : 'Exclusivo de Pikachu.', priority: 'recomendado' },
        { pokemonId: 1, name: 'Bulbasaur', types: ['Grass', 'Poison'], location: 'Cerulean City (presente)', method: 'Presente / Fóssil', levelRange: 'Nv. 12', rate: '30 capturas', beginnerTip: 'Ótimo contra Misty e Surge.', priority: 'essencial' },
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
        'Explore o navio S.S. Anne para aprender a Secret Technique Chop Down com o capitão, pegue Squirtle grátis com Officer Jenny (60 capturas) e vença o ginásio Elétrico de Lt. Surge.',
      beginnerNote: `Nas Rotas 5 e 6 capture ${fireExclusive.name} e ${normalExclusive.name} (exclusivos da sua versão). Em Vermilion, se você jogar Let’s Go Pikachu e levar 5 Meowth (por troca), ou jogar Eevee e tiver 5 Growlithe, um treinador perto do Centro Pokémon dá um Arcanine/Persian!`,
      missableAlerts: [],
      relatedAchievementIds: ['lgpe-obj-hist-gyms'],
      steps: [
        {
          id: 'lgpe-03-ssanne',
          title: 'Subir a bordo do S.S. Anne e pegar Chop Down',
          description:
            'Derrote o rival Trace no navio e ajude o Capitão a se recuperar para que seu parceiro aprenda Chop Down (não ocupa slot de golpe!).',
        },
        {
          id: 'lgpe-03-squirtle',
          title: 'Receber Squirtle em Vermilion e atravessar Diglett’s Cave',
          description:
            'Fale com Officer Jenny após 60 capturas e capture um Diglett/Dugtrio (ou Sandshrew no LGP) para enfrentar Lt. Surge.',
        },
        {
          id: 'lgpe-03-surge',
          title: 'Derrotar Lt. Surge no Vermilion Gym',
          description:
            'Resolva o puzzle das lixeiras e derrote Voltorb, Magnemite e Raichu para ganhar a Thunder Badge!',
        },
      ],
      keyEncounters: [
        { pokemonId: fireExclusive.id, name: fireExclusive.name, types: fireExclusive.types, location: 'Rotas 5–8', method: 'Grama Alta', levelRange: 'Nv. 12–18', rate: 'Comum', beginnerTip: isEevee ? 'Exclusivo de Eevee.' : 'Exclusivo de Pikachu.', priority: 'essencial' },
        { pokemonId: 7, name: 'Squirtle', types: ['Water'], location: 'Vermilion City', method: 'Presente / Fóssil', levelRange: 'Nv. 16', rate: '60 capturas', beginnerTip: 'Ótimo tanque de Água para a equipe.', priority: 'essencial' },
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
        'Aprender Light Up na Rota 2 (através de Diglett’s Cave), cruzar o Rock Tunnel, aprender Sky Dash (Fly) em Celadon, derrotar Erika no 4º Ginásio e visitar o Move Tutor do seu parceiro!',
      beginnerNote: `No Centro Pokémon de Celadon o Move Tutor (Tamer) ensina golpes avançados exclusivos ao seu parceiro ${partnerName} — e no Centro Pokémon também há troca de Alolan Sandshrew (LGP) / Alolan Vulpix (LGE)!`,
      missableAlerts: [],
      relatedAchievementIds: ['lgpe-obj-hist-gyms', 'lgpe-obj-col-partnermoves'],
      steps: [
        {
          id: 'lgpe-04-lightup',
          title: 'Pegar Light Up na Rota 2 e cruzar o Rock Tunnel',
          description:
            'Volte por Diglett’s Cave para ganhar a técnica Light Up (antigo Flash) com o assistente do Prof. Carvalho e atravesse o Rock Tunnel até Lavender e Celadon.',
        },
        {
          id: 'lgpe-04-moves',
          title: `Ensinar movimentos exclusivos do parceiro e pegar Sky Dash`,
          description:
            'Converse com o homem dos balões fora do Rocket Game Corner para liberar Sky Dash (viagem rápida) e fale com o Tamer nos Centros Pokémon de Cerulean, Celadon e Fuchsia!',
        },
        {
          id: 'lgpe-04-erika',
          title: 'Derrotar Erika no Celadon Gym',
          description:
            'Mostre um Pokémon fofinho na entrada e vença Tangela, Weepinbell e Vileplume pela Rainbow Badge!',
        },
      ],
      keyEncounters: [
        { pokemonId: 133, name: 'Eevee (comum)', types: ['Normal'], location: 'Celadon / Rota 17', method: 'Grama Alta', levelRange: 'Nv. 30', rate: 'Raro', beginnerTip: 'Um Eevee selvagem pode evoluir com Water/Thunder/Fire Stone.', priority: 'recomendado' },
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
        'No topo da Pokémon Tower você ganha a Poké Flute com Mr. Fuji para acordar Snorlax nas Rotas 12 e 16!',
      missableAlerts: [],
      relatedAchievementIds: ['lgpe-obj-hist-rocket'],
      steps: [
        {
          id: 'lgpe-05-hideout',
          title: 'Vencer Giovanni no Rocket Hideout e pegar o Silph Scope',
          description:
            'Aperte o botão secreto atrás do pôster no Celadon Game Corner, passe pelos painéis de seta e vença Archer e Giovanni (Persian, Rhyhorn).',
        },
        {
          id: 'lgpe-05-tower',
          title: 'Subir a Pokémon Tower e resgatar Mr. Fuji',
          description:
            'Identifique o espírito de Marowak com o Silph Scope, derrote Jessie e James no topo e receba a Poké Flute!',
        },
      ],
      keyEncounters: [
        { pokemonId: 92, name: 'Gastly', types: ['Ghost', 'Poison'], location: 'Pokémon Tower', method: 'Grama Alta', levelRange: 'Nv. 22–28', rate: 'Comum', beginnerTip: 'Gengar possui Mega Evolução em Let’s Go!', priority: 'essencial' },
        { pokemonId: 104, name: 'Cubone', types: ['Ground'], location: 'Pokémon Tower', method: 'Grama Alta', levelRange: 'Nv. 22–28', rate: 'Comum', beginnerTip: 'Em Lavender um NPC troca por Alolan Marowak em Fuchsia/Lavender!', priority: 'recomendado' },
      ],
    },
    {
      id: 'lgpe-cap-06',
      number: '06',
      title: 'Rotas 12–18, Fuchsia City (Koga) & GO Park Complex',
      regionArea: 'Rotas 12/16 (Snorlax) → Fuchsia City → GO Park Complex',
      recommendedLevelRange: 'Nv. 38–44',
      summary:
        'Acorde e capture os dois Snorlax das rotas litorâneas, chegue a Fuchsia City para aprender Sea Skim (Surf) e Strong Push (Strength), conheça o GO Park e derrote Koga.',
      beginnerNote:
        'A antiga Safari Zone virou o GO Park Complex, onde você conecta sua conta de Pokémon GO para transferir Pokémon e desbloquear Meltan e Melmetal!',
      missableAlerts: [],
      relatedAchievementIds: ['lgpe-obj-hist-gyms', 'lgpe-obj-leg-meltan'],
      steps: [
        {
          id: 'lgpe-06-snorlax',
          title: 'Capturar Snorlax e aprender Sea Skim & Strong Push',
          description:
            'Use a Poké Flute nas Rotas 12 e 16; em Fuchsia aprenda Sea Skim com o treinador da prancha na entrada do GO Park e Strong Push na casa do Warden após devolver os dentes dourados.',
        },
        {
          id: 'lgpe-06-koga',
          title: 'Derrotar Koga no Fuchsia Gym',
          description:
            'Requisito: ter ao menos 50 espécies na Pokédex. Vença Weezing, Muk, Golbat e Venomoth pela Soul Badge!',
        },
      ],
      keyEncounters: [
        { pokemonId: 143, name: 'Snorlax', types: ['Normal'], location: 'Rotas 12 e 16', method: 'Estático / Lendário', levelRange: 'Nv. 34', rate: '2x', beginnerTip: 'Tanque excelente para o time da Liga.', priority: 'essencial' },
        { pokemonId: isEevee ? 127 : 123, name: isEevee ? 'Pinsir' : 'Scyther', types: isEevee ? ['Bug'] : ['Bug', 'Flying'], location: 'Rotas 14 e 15', method: 'Grama Alta', levelRange: 'Nv. 32–36', rate: 'Raro', beginnerTip: 'Exclusivo da versão nessas rotas.', priority: 'raro' },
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
        'Liberte a Silph Co. da Team Rocket ao lado de Trace e Blue, ganhe um Lapras gratuito e a Master Ball, escolha Hitmonlee ou Hitmonchan no Fighting Dojo e derrote Sabrina.',
      beginnerNote:
        'No Centro Pokémon de Saffron há troca por Alolan Raichu! Lembre-se de visitar todos os três Move Tutors do parceiro para liberar todos os golpes exclusivos.',
      missableAlerts: [],
      relatedAchievementIds: ['lgpe-obj-hist-rocket', 'lgpe-obj-hist-gyms'],
      steps: [
        {
          id: 'lgpe-07-silph',
          title: 'Libertar a Silph Co. e ganhar a Master Ball',
          description:
            'Pegue o Card Key no 5F, derrote Trace, Jessie & James, Archer e Giovanni (11F) para salvar o presidente e receber a Master Ball.',
        },
        {
          id: 'lgpe-07-sabrina',
          title: 'Derrotar Sabrina no Saffron Gym',
          description:
            'Mostre um Pokémon Nv. 45+ para entrar e vença Mr. Mime (Psíquico/Fada), Slowbro, Jynx e Alakazam pela Marsh Badge!',
        },
      ],
      keyEncounters: [
        { pokemonId: 131, name: 'Lapras', types: ['Water', 'Ice'], location: 'Silph Co. (7F)', method: 'Presente / Fóssil', levelRange: 'Nv. 34', rate: '1x', beginnerTip: 'Presente canônico essencial para derrotar os Dragões de Lance.', priority: 'essencial' },
        { pokemonId: 106, name: 'Hitmonlee', types: ['Fighting'], location: 'Fighting Dojo (Saffron)', method: 'Presente / Fóssil', levelRange: 'Nv. 30', rate: 'Escolha 1', beginnerTip: 'Ou escolha Hitmonchan; o outro pode ser capturado depois na Victory Road.', priority: 'recomendado' },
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
        'Atravesse as águas do sul de Kanto para capturar Articuno (Nv. 50) nas Seafoam Islands, reviva fósseis em Cinnabar, vença Blaine no 7º Ginásio e capture Zapdos (Nv. 50) na Power Plant!',
      beginnerNote:
        'A Power Plant já está acessível assim que você aprende Sea Skim — aproveite o caminho antes da Liga para capturar Zapdos e Articuno.',
      missableAlerts: [],
      relatedAchievementIds: ['lgpe-obj-hist-gyms', 'lgpe-obj-leg-articuno', 'lgpe-obj-leg-zapdos'],
      steps: [
        {
          id: 'lgpe-08-articuno',
          title: 'Capturar Articuno nas Seafoam Islands (Nv. 50)',
          description:
            'Empurre as pedras nos buracos com Strong Push para bloquear a correnteza, vença Articuno em até 5 minutos e capture-o.',
        },
        {
          id: 'lgpe-08-blaine',
          title: 'Pegar a Secret Key na Pokémon Mansion e vencer Blaine',
          description:
            'Reviva seu fóssil (e o Old Amber pego nos fundos do Museu de Pewter!) no Pokémon Lab, ache a Secret Key na mansão e conquiste a Volcano Badge!',
        },
        {
          id: 'lgpe-08-zapdos',
          title: 'Capturar Zapdos na Power Plant (Nv. 50)',
          description:
            'Voe para a Rota 10, desça pelo rio com Sea Skim até a Power Plant e vença/capture Zapdos no final da usina.',
        },
      ],
      keyEncounters: [
        { pokemonId: 144, name: 'Articuno', types: ['Ice', 'Flying'], location: 'Seafoam Islands', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Salve antes de interagir; vença usando Pedra/Fogo/Elétrico.', priority: 'lendario' },
        { pokemonId: 145, name: 'Zapdos', types: ['Electric', 'Flying'], location: 'Power Plant', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Golpes de Gelo e Pedra são excelentes para derrotá-lo rápido.', priority: 'lendario' },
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
        'Volte a Viridian City para descobrir Giovanni como o último Líder de Ginásio, conquistar a Earth Badge e receber a Key Stone e Mega Stones dos iniciais com Blue!',
      beginnerNote:
        'Logo após vencer o 8º Ginásio você ganha a Key Stone, Venusaurite, Charizardite X, Charizardite Y e Blastoisinite diretamente de Blue antes de ir para a Rota 22!',
      missableAlerts: [],
      relatedAchievementIds: ['lgpe-obj-hist-gyms', 'lgpe-obj-col-megastones'],
      steps: [
        {
          id: 'lgpe-09-giovanni',
          title: 'Derrotar Giovanni no Viridian Gym',
          description:
            'Vença Dugtrio, Nidoqueen, Nidoking e Rhydon para conquistar a 8ª insígnia (Earth Badge) e o TM41 (Earthquake)!',
        },
        {
          id: 'lgpe-09-keystones',
          title: 'Receber a Key Stone e as primeiras Mega Stones com Blue',
          description:
            'Fale com Blue no laboratório de Pallet/saída do ginásio para habilitar as Mega Evoluções antes de desafiar a Liga Pokémon.',
        },
      ],
      keyEncounters: [
        { pokemonId: 111, name: 'Rhyhorn', types: ['Ground', 'Rock'], location: 'Rock Tunnel / Victory Road', method: 'Grama Alta', levelRange: 'Nv. 42', rate: 'Comum', beginnerTip: 'Rhydon aprende Earthquake por TM!', priority: 'recomendado' },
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
        'Enfrente Trace na Rota 22, capture Moltres (Nv. 50) dentro da Victory Road, compre as Mega Stones na loja do Indigo Plateau (pós-Liga) e vença Lorelei, Bruno, Agatha, Lance e o Campeão Trace.',
      beginnerNote: `Após entrar no Hall of Fame, um vendedor no Indigo Plateau passa a vender todas as demais Mega Stones (Alakazite, Gengarite, Gyaradosite, Kangaskhanite, Aerodactylite, Pinsirite, etc.).`,
      missableAlerts: [],
      relatedAchievementIds: ['lgpe-obj-hist-league', 'lgpe-obj-leg-moltres', 'lgpe-obj-col-megastones'],
      steps: [
        {
          id: 'lgpe-10-moltres',
          title: 'Capturar Moltres na Victory Road (Nv. 50)',
          description:
            'Use Strong Push nos blocos sobre os botões para liberar a passagem e encontre Moltres no 2º andar da caverna.',
        },
        {
          id: 'lgpe-10-e4',
          title: 'Derrotar Lorelei, Bruno, Agatha e Lance',
          description:
            'Leve Full Restores e Revives. Lance lidera com Seadra, Aerodactyl, Gyarados, Charizard e Dragonite.',
        },
        {
          id: 'lgpe-10-trace',
          title: 'Vencer o Campeão Trace e entrar no Hall of Fame',
          description:
            'Trace usa Mega Pidgeot, Vileplume, Marowak, Rapidash, Slowbro e Jolteon/Raichu! Vença para zerar a campanha principal.',
        },
      ],
      keyEncounters: [
        { pokemonId: 146, name: 'Moltres', types: ['Fire', 'Flying'], location: 'Victory Road (2F)', method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x', beginnerTip: 'Salve antes de iniciar o desafio de 5 minutos!', priority: 'lendario' },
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
        'Explore a Cerulean Cave para capturar Mewtwo (Nv. 70), derrote Green pelas Mewtwonites X e Y, faça a revanche diária dos 8 Líderes de Ginásio (com Blue em Viridian), vença os Master Trainers e enfrente Red!',
      beginnerNote:
        'Master Trainers aparecem depois da Liga com balão sobre a cabeça (1 por espécie). Após derrotar quaisquer 6 Master Trainers, Red surge na entrada do Indigo Plateau com time Nv. 85!',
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
          description:
            'Entre na Cerulean Cave pela Rota 24, vença/capture Mewtwo e em seguida batalhe contra Green (Clefable, Gengar, Kangaskhan, Ninetales, Victreebel e Mega Blastoise) pelas Mewtwonite X e Y.',
        },
        {
          id: 'lgpe-11-rematches',
          title: 'Vencer as revanches dos 8 Líderes (incluindo Blue em Viridian)',
          description:
            'Cada líder agora possui time completo com Mega Evolução (Brock com Aerodactyl, Misty com Gyarados, Surge com Electabuzz/Raichu, Sabrina com Mega Alakazam e Blue com Mega Charizard Y).',
        },
        {
          id: 'lgpe-11-red',
          title: 'Vencer os Master Trainers e desafiar Red no Indigo Plateau',
          description:
            'Vença os duelos 1x1 dos Master Trainers (use Candies para maximizar os stats dos seus Pokémon) e depois derrote Red (Nv. 85) no topo do Indigo Plateau.',
        },
      ],
      keyEncounters: [
        { pokemonId: 150, name: 'Mewtwo', types: ['Psychic'], location: 'Cerulean Cave (B1F)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Use a Master Ball ou leve Noturno/Fantasma forte para derrubá-lo em até 5 minutos.', priority: 'lendario' },
      ],
    },
    {
      id: 'lgpe-cap-12',
      number: '12',
      title: 'Pokédex 153 (Meltan/Melmetal), Alola Forms, Shiny Charm & Catch Combo',
      regionArea: 'GO Park (Fuchsia) → Centros Pokémon → Celadon Condominiums',
      recommendedLevelRange: 'Pós-Game',
      summary:
        'Complete a Pokédex de Kanto com 153 registros (incluindo Meltan e Melmetal via GO Park), faça todas as trocas regionais de Alola, conquiste o Shiny Charm em Celadon e domine o Catch Combo 31+.',
      beginnerNote: `Lembre-se dos exclusivos de versão para completar os 150 não-míticos: em Pikachu faltam Bellsprout, Vulpix, Meowth, Ekans, Koffing e Pinsir; em Eevee faltam Oddish, Sandshrew, Growlithe, Grimer, Mankey e Scyther.`,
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
          description:
            'Cerulean (Rattata), Vermilion (Geodude), Lavender (Diglett), Celadon (Sandshrew/Vulpix), Fuchsia (Marowak), Saffron (Raichu), Indigo Plateau (Exeggutor) e Cinnabar (Grimer/Meowth).',
        },
        {
          id: 'lgpe-12-shinycharm',
          title: 'Pegar o Shiny Charm nos Celadon Condominiums (3º andar)',
          description:
            'Com #001 a #150 registrados, fale com o diretor da Game Freak. Mew, Meltan e Melmetal não são exigidos para o Shiny Charm!',
        },
        {
          id: 'lgpe-12-meltan-combo',
          title: 'Transferir Meltan/Melmetal no GO Park e treinar Catch Combo 31+',
          description:
            'Envie qualquer Pokémon do Pokémon GO para liberar a Mystery Box, evolua Meltan no GO (400 Candies) e transfira ambos para fechar 153/153!',
        },
      ],
      keyEncounters: [
        { pokemonId: 808, name: 'Meltan', types: ['Steel'], location: 'GO Park Complex (Pokémon GO)', method: 'Presente / Fóssil', levelRange: 'Variável', rate: 'Mystery Box', beginnerTip: 'Número 152 da Pokédex de Let’s Go.', priority: 'lendario' },
        { pokemonId: 809, name: 'Melmetal', types: ['Steel'], location: 'GO Park Complex (Pokémon GO)', method: 'Presente / Fóssil', levelRange: 'Variável', rate: '400 Candies GO', beginnerTip: 'Número 153 da Pokédex de Let’s Go — evolua Meltan no Pokémon GO antes de transferir.', priority: 'lendario' },
      ],
    },
  ];
}
