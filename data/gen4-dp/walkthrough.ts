import { WalkthroughChapter } from '@/lib/types';

export function getDpChapters(gameId: string): WalkthroughChapter[] {
  const isPearl = gameId === 'pearl';
  const mascot = isPearl ? 'Palkia' : 'Dialga';
  const mascotId = isPearl ? 484 : 483;
  const mascotTypes: string[] = isPearl
    ? ['Water', 'Dragon']
    : ['Steel', 'Dragon'];
  const mascotOrb = isPearl ? 'Lustrous Orb' : 'Adamant Orb';
  const fossilName = isPearl ? 'Armor Fossil' : 'Skull Fossil';
  const fossilPoke = isPearl ? 'Shieldon' : 'Cranidos';
  const fossilId = isPearl ? 410 : 408;
  const fossilTypes: string[] = isPearl ? ['Rock', 'Steel'] : ['Rock'];
  const forestExcl = isPearl ? 'Misdreavus' : 'Murkrow';
  const forestExclId = isPearl ? 200 : 198;
  const forestExclTypes: string[] = isPearl
    ? ['Ghost']
    : ['Dark', 'Flying'];

  return [
    {
      id: 'dp-cap-01',
      number: '01',
      title: 'Twinleaf, Lago Verity & Jubilife City',
      regionArea: 'Twinleaf Town → Sandgem → Jubilife City',
      recommendedLevelRange: 'Nv. 5 – 10',
      summary:
        'Comece sua jornada em Twinleaf Town, escolha seu inicial no Lago Verity, receba a Pokédex do Prof. Rowan em Sandgem Town, pegue o Pokétch em Jubilife City e derrote Barry na saída para a Rota 203.',
      beginnerNote:
        'Em Diamond & Pearl há escassez de tipos Fogo na Dex original de 151 espécies: Chimchar é o inicial mais prático da campanha. Se preferir Turtwig ou Piplup, capture uma Ponyta mais adiante!',
      missableAlerts: [
        'Converse com o pescador no portão oeste de Jubilife City (ligação com a Rota 218) para garantir a Old Rod.',
        'Fale com sua mãe após pegar a Pokédex para receber o Journal.',
      ],
      steps: [
        {
          id: 'dp-c1-s1',
          title: 'Assista ao noticiário na TV do seu quarto em Twinleaf',
          description:
            'Inicie a aventura assistindo à reportagem sobre o Gyarados vermelho.',
        },
        {
          id: 'dp-c1-s2',
          title: 'Desça para conversar com sua mãe',
          description:
            'Ela avisa que seu amigo Barry passou procurando por você.',
        },
        {
          id: 'dp-c1-s3',
          title: 'Visite a casa de Barry ao noroeste de Twinleaf Town',
          description:
            'Encontre Barry na porta e suba ao quarto dele para iniciar a ida ao lago.',
        },
        {
          id: 'dp-c1-s4',
          title: 'Siga com Barry pela Rota 201 até o Lago Verity',
          description:
            'Lá você vê o Prof. Rowan e sua assistente deixarem a maleta para trás.',
        },
        {
          id: 'dp-c1-s5',
          title: 'Escolha Turtwig, Chimchar ou Piplup na maleta',
          description:
            'Ao serem atacados por dois Starly Nv. 2, escolha seu parceiro inicial para vencer a batalha.',
        achievementIds: ['dp-ach-starter'],
        },
        {
          id: 'dp-c1-s6',
          title: 'Receba a Pokédex com o Prof. Rowan em Sandgem Town',
          description:
            'Retorne à Rota 201 e siga ao leste até o laboratório de Rowan para receber a Pokédex.',
        achievementIds: ['dp-ach-pokedex'],
        },
        {
          id: 'dp-c1-s7',
          title: 'Pegue os Running Shoes com sua mãe em Twinleaf',
          description:
            'Volte rapidamente a Twinleaf Town para liberar a corrida (segure B).',
        },
        {
          id: 'dp-c1-s8',
          title: 'Receba o Parcel da mãe de Barry',
          description:
            'Ela pede para você entregar o pacote ao filho dela em Jubilife City.',
        },
        {
          id: 'dp-c1-s9',
          title: 'Assista à demonstração de captura na Rota 202',
          description:
            'Encontre Lucas/Dawn ao norte de Sandgem para ganhar 5 Poké Balls grátis.',
        },
        {
          id: 'dp-c1-s10',
          title: 'Capture um Starly na Rota 202',
          description:
            'Evolui para Staraptor (Nv. 34), excelente voador para toda a campanha.',
        },
        {
          id: 'dp-c1-s10b',
          title: 'Capture um Shinx na Rota 202',
          description:
            'Prefira um com a habilidade Intimidate para reduzir o ataque inimigo.',
        },
        {
          id: 'dp-c1-s11',
          title: 'Entregue o Parcel para Barry na Trainers’ School de Jubilife',
          description: 'Ao entregar o pacote você recebe o Town Map.',
        },
        {
          id: 'dp-c1-s12',
          title: 'Responda os 3 palhaços de Jubilife City',
          description:
            'Colete os 3 cupons espalhados pela cidade (responda "Yes" para cada pergunta).',
        },
        {
          id: 'dp-c1-s13',
          title: 'Receba o relógio Pokétch com o presidente da Pokétch Co.',
          description:
            'Entregue os 3 cupons ao homem no centro de Jubilife para ganhar o Pokétch.',
        },
        {
          id: 'dp-c1-s14',
          title: 'Pegue a Old Rod no portão oeste de Jubilife City',
          description:
            'Fale com o pescador na passagem para a Rota 218 para receber sua primeira vara de pesca.',
        },
        {
          id: 'dp-c1-s15',
          title: 'Derrote Barry na saída leste rumo à Rota 203',
          description:
            'Cure sua equipe antes; Barry usa Starly Nv. 7 e o inicial com vantagem de tipo no Nv. 9.',
        },
      ],
      keyEncounters: [
        {
          pokemonId: 396,
          name: 'Starly',
          types: ['Normal', 'Flying'],
          location: 'Rotas 201, 202 e 203',
          method: 'Grama Alta',
          levelRange: 'Nv. 2–5',
          rate: '35%–40%',
          beginnerTip:
            'Evolui para Staraptor (Nv. 34), um dos melhores Pokémon da região.',
          priority: 'essencial',
        },
        {
          pokemonId: 403,
          name: 'Shinx',
          types: ['Electric'],
          location: 'Rotas 202 e 203',
          method: 'Grama Alta',
          levelRange: 'Nv. 3–4',
          rate: '15%–30%',
          beginnerTip: 'Prefira um com a habilidade Intimidate.',
          priority: 'essencial',
        },
        {
          pokemonId: 399,
          name: 'Bidoof',
          types: ['Normal'],
          location: 'Rotas 201 e 202',
          method: 'Grama Alta',
          levelRange: 'Nv. 2–4',
          rate: '30%',
          beginnerTip: 'Bibarel aprende até 6 HMs diferentes em Diamond & Pearl.',
          priority: 'recomendado',
        },
      ],
      relatedAchievementIds: ['dp-ach-starter', 'dp-ach-pokedex'],
    },
    {
      id: 'dp-cap-02',
      number: '02',
      title: 'Oreburgh City & 1ª Insígnia (Roark)',
      regionArea: 'Rota 203 → Oreburgh Gate → Oreburgh Mine',
      recommendedLevelRange: 'Nv. 11 – 15',
      summary:
        'Atravesse o Oreburgh Gate, pegue a HM06 Rock Smash, encontre Roark na mina ao sul e derrote o Líder de Pedra para conquistar a Coal Badge.',
      beginnerNote:
        'Roark é fraco a Água, Planta e Lutador. Se escolheu Chimchar, evolua-o para Monferno no Nv. 14 para aprender Mach Punch!',
      missableAlerts: [
        'Em Oreburgh City você pode trocar um Machop (capturado na Rota 207) por um Abra dentro do prédio ao sul do Centro Pokémon.',
      ],
      steps: [
        {
          id: 'dp-c2-s1',
          title: 'Atravesse a Rota 203 derrotando os treinadores',
          description:
            'Aproveite para evoluir seu inicial próximo ao Nv. 12–14.',
        },
        {
          id: 'dp-c2-s2',
          title: 'Receba a HM06 Rock Smash ao entrar em Oreburgh Gate',
          description:
            'O Hiker logo na entrada da caverna entrega a HM (pode ser usada após vencer Roark).',
        },
        {
          id: 'dp-c2-s3',
          title: 'Capture um Geodude ou Machop se quiser apoio físico',
          description:
            'Machop aparece na grama da Rota 207 (norte de Oreburgh) e Geodude na mina.',
        },
        {
          id: 'dp-c2-s4',
          title: 'Troque um Machop por Abra em Oreburgh City (opcional)',
          description:
            'Excelente atalho para obter Kadabra/Alakazam sem sofrer com Teleport selvagem.',
        },
        {
          id: 'dp-c2-s5',
          title: 'Desça até o fundo de Oreburgh Mine e fale com Roark',
          description:
            'Mostre que sabe quebrar pedras e ele retornará ao ginásio da cidade.',
        },
        {
          id: 'dp-c2-s6',
          title: 'Derrote Roark no ginásio de Oreburgh City',
          description:
            'Vença Geodude (Nv. 12), Onix (Nv. 12) e Cranidos (Nv. 14) para conquistar a Coal Badge e TM76 Stealth Rock.',
        achievementIds: ['dp-ach-coal-badge'],
        },
      ],
      gymStrategy: {
        leader: 'Roark',
        city: 'Oreburgh City',
        badgeName: 'Coal Badge',
        specialty: 'Pedra (Rock)',
        recommendedLevel: 14,
        acePokemon: 'Cranidos Nv. 14',
        beginnerCounters: [
          'Piplup (Bubble)',
          'Turtwig (Absorb)',
          'Monferno (Mach Punch)',
          'Machop (Low Kick)',
        ],
        teamPokemon: [
          {
            pokemonId: 74,
            name: 'Geodude',
            level: 12,
            types: ['Rock', 'Ground'],
            moves: 'Rock Throw, Defense Curl',
            tip: 'Fraqueza 4x a Água e Planta.',
          },
          {
            pokemonId: 95,
            name: 'Onix',
            level: 12,
            types: ['Rock', 'Ground'],
            moves: 'Bind, Rock Throw, Screech',
            tip: 'Mesma fraqueza 4x a Água e Planta.',
          },
          {
            pokemonId: 408,
            name: 'Cranidos',
            level: 14,
            types: ['Rock'],
            moves: 'Headbutt, Leer, Focus Energy, Pursuit',
            tip: 'Cuidado com o alto Ataque físico de Headbutt — use golpes rápidos ou especiais.',
          },
        ],
        tactic:
          'Piplup (Bubble), Turtwig (Absorb) e Monferno (Mach Punch Nv. 14) vencem todo o ginásio com extrema tranquilidade.',
      },
      keyEncounters: [
        {
          pokemonId: 66,
          name: 'Machop',
          types: ['Fighting'],
          location: 'Rota 207 & Oreburgh Mine',
          method: 'Grama Alta',
          levelRange: 'Nv. 5–7',
          rate: '20%',
          beginnerTip: 'Excelente opção para vencer Roark ou trocar por Abra.',
          priority: 'recomendado',
        },
        {
          pokemonId: 63,
          name: 'Abra',
          types: ['Psychic'],
          location: 'Troca em Oreburgh City (por Machop)',
          method: 'Troca no Jogo',
          levelRange: 'Nv. 5',
          rate: '100% (Troca)',
          beginnerTip: 'Tem natureza favorável e ganha bônus de EXP.',
          priority: 'recomendado',
        },
      ],
      relatedAchievementIds: ['dp-ach-coal-badge'],
    },
    {
      id: 'dp-cap-03',
      number: '03',
      title: 'Valley Windworks, Eterna & 2ª Insígnia (Gardenia)',
      regionArea: 'Rota 204 → Floaroma → Eterna Forest → Eterna City',
      recommendedLevelRange: 'Nv. 16 – 23',
      summary:
        'Derrote a Equipe Galactic em Floaroma Meadow e Valley Windworks, atravesse a Eterna Forest com Cheryl, vença Gardenia pela Forest Badge e resgate o dono da Bike Shop.',
      beginnerNote:
        'Diferente de Platinum, em Diamond & Pearl Cynthia NÃO entrega Ovo de Togepi aqui. Em compensação, à noite você pode capturar seu exclusivo (Murkrow em Diamond / Misdreavus em Pearl) na Eterna Forest!',
      missableAlerts: [
        'Após expulsar Mars do Valley Windworks, Drifloon (Nv. 22) aparece do lado de fora toda sexta-feira.',
        'Visite o Underground Man em Eterna City para pegar o Explorer Kit e escavar o fóssil exclusivo da sua versão.',
      ],
      steps: [
        {
          id: 'dp-c3-s1',
          title:
            'Volte a Jubilife City e derrote os recrutas Galactic com Lucas/Dawn',
          description:
            'Suba para a saída norte após ajudar o Prof. Rowan para liberar a Rota 204.',
        },
        {
          id: 'dp-c3-s2',
          title: 'Atravesse a Rota 204 até Floaroma Town',
          description:
            'Use Rock Smash dentro do Ravaged Path para seguir em frente.',
        },
        {
          id: 'dp-c3-s3',
          title: 'Derrote os recrutas Galactic em Floaroma Meadow',
          description:
            'Entre pela passagem noroeste de Floaroma Town e enfrente a dupla Galactic.',
        },
        {
          id: 'dp-c3-s3-key',
          title: 'Recupere a Works Key em Floaroma Meadow',
          description:
            'Após vencer os recrutas, pegue a Works Key para abrir o Valley Windworks.',
        },
        {
          id: 'dp-c3-s4',
          title: 'Vença a Comandante Mars no Valley Windworks',
          description:
            'Cuidado com Purugly Nv. 16 (Fake Out e Scratch fortes); use golpes Lutador ou Pedra.',
        },
        {
          id: 'dp-c3-s5',
          title: 'Atravesse a Eterna Forest escoltando Cheryl',
          description:
            'Cheryl cura sua equipe após cada batalha — excelente local para treinar e capturar exclusivos à noite.',
        },
        {
          id: 'dp-c3-s6',
          title: 'Capture Buizel ou Shellos na Rota 205 (opcional)',
          description:
            'Ótimas opções de Água caso não tenha começado com Piplup.',
        },
        {
          id: 'dp-c3-s7',
          title: 'Receba a HM01 Cut com Cynthia em Eterna City',
          description:
            'Ela aparece em frente à estátua de Dialga/Palkia na entrada leste da cidade.',
        },
        {
          id: 'dp-c3-s8',
          title: 'Pegue o Explorer Kit com o Underground Man em Eterna City',
          description: `Permite descer ao Underground e escavar o ${fossilName} (→ ${fossilPoke}) exclusivo da sua versão.`,
        },
        {
          id: 'dp-c3-s9',
          title: 'Derrote Gardenia no ginásio de Eterna City',
          description:
            'Vença Cherubi (Nv. 19), Turtwig (Nv. 19) e Roserade (Nv. 22) para conquistar a Forest Badge e TM86 Grass Knot.',
        achievementIds: ['dp-ach-forest-badge'],
        },
        {
          id: 'dp-c3-s10',
          title: 'Derrote a Comandante Jupiter no prédio Galactic de Eterna',
          description:
            'Use Cut nas árvores da entrada; leve cobertura contra Skuntank Nv. 20 (Night Slash e Poison Gas).',
        achievementIds: ['dp-ach-jupiter-eterna'],
        },
        {
          id: 'dp-c3-s11',
          title: 'Retire sua Bicycle grátis na Bike Shop de Eterna City',
          description:
            'O dono agradece pelo resgate dando a bicicleta para descer a Cycling Road.',
        },
      ],
      gymStrategy: {
        leader: 'Gardenia',
        city: 'Eterna City',
        badgeName: 'Forest Badge',
        specialty: 'Planta (Grass)',
        recommendedLevel: 22,
        acePokemon: 'Roserade Nv. 22',
        beginnerCounters: [
          'Monferno (Flame Wheel)',
          'Staravia (Wing Attack)',
          'Ponyta (Ember/Flame Wheel)',
          'Golbat (Wing Attack)',
        ],
        teamPokemon: [
          {
            pokemonId: 420,
            name: 'Cherubi',
            level: 19,
            types: ['Grass'],
            moves: 'Growth, Leech Seed, Magical Leaf, Tackle',
            tip: 'Cuidado com Leech Seed; derrube rápido com Voador ou Fogo.',
          },
          {
            pokemonId: 387,
            name: 'Turtwig',
            level: 19,
            types: ['Grass'],
            moves: 'Withdraw, Razor Leaf, Curse, Bite',
            tip: 'Prefira golpes especiais se usar Withdraw.',
          },
          {
            pokemonId: 407,
            name: 'Roserade',
            level: 22,
            types: ['Grass', 'Poison'],
            moves: 'Grass Knot, Stun Spore, Poison Sting, Magical Leaf',
            tip: 'Pokémon mais rápido e perigoso; Monferno ou Staravia (Wing Attack) vencem bem.',
          },
        ],
        tactic:
          'Staravia com Wing Attack ou Monferno com Flame Wheel resolvem facilmente Cherubi, Turtwig e Roserade.',
      },
      keyEncounters: [
        {
          pokemonId: forestExclId,
          name: forestExcl,
          types: forestExclTypes,
          location: 'Eterna Forest (Noite)',
          method: 'Grama Alta',
          levelRange: 'Nv. 10–12',
          rate: isPearl ? 'Exclusivo Pearl' : 'Exclusivo Diamond',
          beginnerTip: isPearl
            ? 'Evolui para Mismagius com Dusk Stone!'
            : 'Evolui para Honchkrow com Dusk Stone!',
          priority: 'essencial',
        },
        {
          pokemonId: fossilId,
          name: fossilPoke,
          types: fossilTypes,
          location: `Oreburgh Museum (${fossilName})`,
          method: 'Presente / Fóssil',
          levelRange: 'Nv. 20',
          rate: isPearl ? 'Exclusivo Pearl' : 'Exclusivo Diamond',
          beginnerTip: `Escavado no Underground em ${isPearl ? 'Pearl' : 'Diamond'}.`,
          priority: 'raro',
        },
        {
          pokemonId: 425,
          name: 'Drifloon',
          types: ['Ghost', 'Flying'],
          location: 'Valley Windworks (Sextas)',
          method: 'Estático / Lendário',
          levelRange: 'Nv. 22',
          rate: '1x/semana',
          beginnerTip: 'Ótimo Fantasma/Voador com bom HP.',
          priority: 'raro',
        },
      ],
      relatedAchievementIds: ['dp-ach-forest-badge', 'dp-ach-jupiter-eterna'],
    },
    {
      id: 'dp-cap-04',
      number: '04',
      title: 'Cycling Road, Hearthome & 3ª Insígnia (Maylene)',
      regionArea: 'Rota 206 → Hearthome → Solaceon → Veilstone City',
      recommendedLevelRange: 'Nv. 24 – 31',
      summary:
        'Desça a Cycling Road, pegue o Ovo de Happiny em Hearthome (Fantina ainda não está no ginásio!), passe por Solaceon e Lost Tower até Veilstone para conquistar a 3ª insígnia com Maylene.',
      beginnerNote:
        'Em Diamond & Pearl a ordem do meio do jogo muda: Maylene é a 3ª Líder, Crasher Wake é o 4º e Fantina só retorna como 5ª! Além disso, o porão secreto da Wayward Cave (Gible) só abre depois da 6ª insígnia (Strength).',
      missableAlerts: [
        'Converse com o Hiker no portão leste de Hearthome City com 1 espaço livre na equipe para ganhar o Ovo de Happiny.',
        'Capture Ponyta na Rota 206/207/210 se você não escolheu Chimchar — é o único Fogo selvagem de D/P antes do pós-game!',
      ],
      steps: [
        {
          id: 'dp-c4-s1',
          title: 'Desça a Cycling Road pela Rota 206',
          description:
            'Aproveite para capturar Ponyta na grama embaixo da ponte se precisar de um tipo Fogo.',
        },
        {
          id: 'dp-c4-s2',
          title: 'Atravesse Mt. Coronet (parte sul) até a Rota 208',
          description:
            'Um misterioso homem de cabelo azul (Cyrus) aparece rapidamente falando do espaço e tempo.',
        },
        {
          id: 'dp-c4-s3',
          title: 'Receba o Ovo de Happiny no portão leste de Hearthome City',
          description:
            'Exclusivo de Diamond & Pearl! Fale com o Hiker tendo um espaço livre no time.',
        achievementIds: ['dp-ach-happiny-egg'],
        },
        {
          id: 'dp-c4-s4',
          title: 'Derrote Barry na saída leste de Hearthome City',
          description:
            'Time dele já inclui Starly/Staravia, Buizel/Ponyta/Roselia e o inicial evoluído no Nv. 20–21.',
        },
        {
          id: 'dp-c4-s5',
          title: 'Visite Solaceon Ruins (Rota 209) se quiser os Unown ou itens',
          description: 'Em Solaceon Town também fica o Pokémon Day Care.',
        },
        {
          id: 'dp-c4-s6',
          title: 'Suba a Lost Tower (Rota 209) para pegar a HM04 Strength',
          description:
            'Fale com as senhoras no topo da torre para receber Strength (usável após a 6ª insígnia).',
        },
        {
          id: 'dp-c4-s7',
          title: 'Atravesse as Rotas 210 e 215 até Veilstone City',
          description:
            'Você pode passar na Department Store de Veilstone para comprar TMs e itens úteis.',
        },
        {
          id: 'dp-c4-s8',
          title: 'Resolva o puzzle das paredes deslizantes no ginásio de Veilstone',
          description:
            'Empurre os painéis vermelhos de baixo para cima para abrir caminho até Maylene.',
        },
        {
          id: 'dp-c4-s9',
          title: 'Derrote Maylene para conquistar a Cobble Badge (3ª Insígnia)',
          description:
            'Vença Meditite (Nv. 27), Machoke (Nv. 27) e Lucario (Nv. 30) para ganhar a insígnia e TM60 Drain Punch.',
        achievementIds: ['dp-ach-cobble-badge'],
        },
      ],
      gymStrategy: {
        leader: 'Maylene',
        city: 'Veilstone City',
        badgeName: 'Cobble Badge',
        specialty: 'Lutador (Fighting)',
        recommendedLevel: 30,
        acePokemon: 'Lucario Nv. 30',
        beginnerCounters: [
          'Staravia (Wing Attack)',
          'Kadabra (Confusion/Psybeam)',
          'Monferno (Flame Wheel)',
          'Gastrodon (Mud Bomb)',
        ],
        teamPokemon: [
          {
            pokemonId: 307,
            name: 'Meditite',
            level: 27,
            types: ['Fighting', 'Psychic'],
            moves: 'Drain Punch, Confusion, Rock Tomb, Detect',
            tip: 'Use Voador ou Fantasma.',
          },
          {
            pokemonId: 67,
            name: 'Machoke',
            level: 27,
            types: ['Fighting'],
            moves: 'Brick Break, Rock Tomb, Leer, Focus Energy',
            tip: 'Cuidado com Rock Tomb se estiver de Voador.',
          },
          {
            pokemonId: 448,
            name: 'Lucario',
            level: 30,
            types: ['Fighting', 'Steel'],
            moves: 'Drain Punch, Bone Rush, Metal Claw, Force Palm',
            tip: 'Aço anula fraqueza a Psíquico e Voador — use Fogo, Lutador ou Terra!',
          },
        ],
        tactic:
          'Staravia e Kadabra vencem Meditite e Machoke; Monferno, Ponyta ou um tipo Terra cuidam rapidamente de Lucario.',
      },
      keyEncounters: [
        {
          pokemonId: 440,
          name: 'Happiny',
          types: ['Normal'],
          location: 'Hearthome City (Hiker — portão leste)',
          method: 'Presente / Fóssil',
          levelRange: 'Nv. 1',
          rate: '100% (Único)',
          beginnerTip: 'Evolui para Chansey segurando Oval Stone de dia.',
          priority: 'recomendado',
        },
        {
          pokemonId: 77,
          name: 'Ponyta',
          types: ['Fire'],
          location: 'Rotas 206, 207, 210 e 214',
          method: 'Grama Alta',
          levelRange: 'Nv. 16–20',
          rate: '20%',
          beginnerTip: 'Único Pokémon de Fogo selvagem da campanha em D/P!',
          priority: 'essencial',
        },
      ],
      relatedAchievementIds: ['dp-ach-happiny-egg', 'dp-ach-cobble-badge'],
    },
    {
      id: 'dp-cap-05',
      number: '05',
      title: 'Pastoria City & 4ª Insígnia (Crasher Wake)',
      regionArea: 'Veilstone → Rota 214 → Valor Lakefront → Pastoria City',
      recommendedLevelRange: 'Nv. 31 – 37',
      summary:
        'Ajude Lucas/Dawn a recuperar a Pokédex em Veilstone, desça até Pastoria City, garanta HM05 Defog no Great Marsh e derrote Crasher Wake para conquistar a 4ª insígnia.',
      beginnerNote:
        'Em D/P Crasher Wake é o 4º Líder (níveis 33–37). Luxray, Roserade e golpes de Planta/Elétrico facilitam muito contra Gyarados, Quagsire e Floatzel!',
      missableAlerts: [
        'Entre no Great Marsh e converse com o homem de cabelo verde logo à direita da entrada para receber a HM05 Defog.',
        'Após vencer Wake, fale com o recruta Galactic perto do Great Marsh para iniciar a perseguição que libera Fantina!',
      ],
      steps: [
        {
          id: 'dp-c5-s1',
          title:
            'Recupere a Pokédex de Lucas/Dawn contra a Equipe Galactic em Veilstone',
          description:
            'Batalha em dupla ao sul do centro de Veilstone antes de seguir pela Rota 214.',
        },
        {
          id: 'dp-c5-s2',
          title: 'Pegue a HM02 Fly dentro do Galactic Warehouse em Veilstone',
          description: 'Está logo na entrada do armazém ao noroeste da cidade.',
        },
        {
          id: 'dp-c5-s3',
          title: 'Desça pela Rota 214 e Valor Lakefront até a Rota 213',
          description:
            'Aproveite os treinadores para chegar próximo ao Nv. 33–36.',
        },
        {
          id: 'dp-c5-s4',
          title: 'Entre no Great Marsh e pegue a HM05 Defog',
          description:
            'Um NPC logo após entrar na área direita entrega a HM.',
        },
        {
          id: 'dp-c5-s5',
          title: 'Derrote Crasher Wake no ginásio de Pastoria City',
          description:
            'Vença Gyarados (Nv. 33), Quagsire (Nv. 34) e Floatzel (Nv. 37) para conquistar a Fen Badge e TM55 Brine.',
        achievementIds: ['dp-ach-fen-badge'],
        },
        {
          id: 'dp-c5-s6',
          title: 'Persiga o recruta Galactic de Pastoria até Valor Lakefront',
          description:
            'Fale com ele ao norte do ginásio, vença-o perto do hotel e receba a SecretPotion de Cynthia!',
        },
      ],
      gymStrategy: {
        leader: 'Crasher Wake',
        city: 'Pastoria City',
        badgeName: 'Fen Badge',
        specialty: 'Água (Water)',
        recommendedLevel: 37,
        acePokemon: 'Floatzel Nv. 37',
        beginnerCounters: [
          'Luxray (Spark)',
          'Roserade (Magical Leaf)',
          'Torterra (Razor Leaf)',
          'Pikachu (Thunderbolt)',
        ],
        teamPokemon: [
          {
            pokemonId: 130,
            name: 'Gyarados',
            level: 33,
            types: ['Water', 'Flying'],
            moves: 'Swagger, Dragon Rage, Brine, Bite',
            tip: 'Fraqueza 4x a Elétrico.',
          },
          {
            pokemonId: 195,
            name: 'Quagsire',
            level: 34,
            types: ['Water', 'Ground'],
            moves: 'Mud Bomb, Slam, Water Pulse, Yawn',
            tip: 'Imune a Elétrico — use Planta (4x efetivo)!',
          },
          {
            pokemonId: 419,
            name: 'Floatzel',
            level: 37,
            types: ['Water'],
            moves: 'Aqua Jet, Brine, Crunch, Ice Fang',
            tip: 'Cuidado com Ice Fang contra tipos Planta.',
          },
        ],
        tactic:
          'Luxray/Pikachu derrotam Gyarados e Floatzel; Roserade ou Torterra derrubam Quagsire em um golpe.',
      },
      keyEncounters: [
        {
          pokemonId: 451,
          name: 'Skorupi',
          types: ['Poison', 'Bug'],
          location: 'Great Marsh',
          method: 'Safari Zone',
          levelRange: 'Nv. 20–26',
          rate: 'Diário',
          beginnerTip: 'Evolui para Drapion (Nv. 40).',
          priority: 'recomendado',
        },
        {
          pokemonId: 453,
          name: 'Croagunk',
          types: ['Poison', 'Fighting'],
          location: 'Great Marsh',
          method: 'Safari Zone',
          levelRange: 'Nv. 20–26',
          rate: 'Diário',
          beginnerTip: 'Dry Skin ajuda muito contra Água.',
          priority: 'recomendado',
        },
      ],
      relatedAchievementIds: ['dp-ach-fen-badge'],
    },
    {
      id: 'dp-cap-06',
      number: '06',
      title: 'Celestic Town & 5ª Insígnia (Fantina)',
      regionArea: 'Rota 210 → Celestic Town → Hearthome City',
      recommendedLevelRange: 'Nv. 37 – 42',
      summary:
        'Use a SecretPotion nos Psyduck da Rota 210, proteja as ruínas de Celestic Town para receber HM03 Surf e enfim retorne a Hearthome City para enfrentar Fantina pela 5ª insígnia.',
      beginnerNote:
        'Atenção: em Diamond & Pearl Fantina é MUITO mais forte que em Platinum! Ela usa Drifblim Nv. 36, Gengar Nv. 39 e Mismagius Nv. 42.',
      missableAlerts: [
        'As perguntas do ginásio de Hearthome são contas simples — se quiser evitar treinadores, acerte as portas corretas.',
        'Após vencer Fantina você já pode usar HM03 Surf para ir a Canalave City.',
      ],
      steps: [
        {
          id: 'dp-c6-s1',
          title: 'Use a SecretPotion nos Psyduck da Rota 210 Norte',
          description:
            'Cure a dor de cabeça dos Psyduck que bloqueiam a passagem ao norte na Rota 210.',
        },
        {
          id: 'dp-c6-s1-charm',
          title: 'Pegue o Old Charm com Cynthia na Rota 210',
          description:
            'Logo após liberar a rota, receba o Old Charm de Cynthia para entregar à avó dela em Celestic Town.',
        },
        {
          id: 'dp-c6-s2',
          title: 'Use HM05 Defog na neblina até chegar em Celestic Town',
          description: 'Siga para oeste pela montanha até a cidade histórica.',
        },
        {
          id: 'dp-c6-s3',
          title: 'Derrote Cyrus dentro das ruínas de Celestic Town',
          description:
            'Ele usa Sneasel (Nv. 25), Golbat (Nv. 25) e Murkrow (Nv. 27).',
        },
        {
          id: 'dp-c6-s4',
          title: 'Receba a HM03 Surf com a avó de Cynthia',
          description:
            'Entregue o Old Charm após examinar a pintura dos lendários na caverna.',
        },
        {
          id: 'dp-c6-s5',
          title: 'Voe de volta para Hearthome City',
          description: 'Agora Fantina finalmente voltou ao seu ginásio!',
        },
        {
          id: 'dp-c6-s6',
          title: 'Derrote Fantina para conquistar a Relic Badge (5ª Insígnia)',
          description:
            'Vença Drifblim (Nv. 36), Gengar (Nv. 39) e Mismagius (Nv. 42) para ganhar a insígnia e TM65 Shadow Claw.',
        achievementIds: ['dp-ach-relic-badge'],
        },
      ],
      gymStrategy: {
        leader: 'Fantina',
        city: 'Hearthome City',
        badgeName: 'Relic Badge',
        specialty: 'Fantasma (Ghost)',
        recommendedLevel: 42,
        acePokemon: 'Mismagius Nv. 42',
        beginnerCounters: [
          'Luxray (Crunch/Bite)',
          'Gyarados (Bite)',
          'Skuntank / Honchkrow',
          'Mismagius (Shadow Ball)',
        ],
        teamPokemon: [
          {
            pokemonId: 426,
            name: 'Drifblim',
            level: 36,
            types: ['Ghost', 'Flying'],
            moves: 'Silver Wind, Strength, Will-O-Wisp, Ominous Wind',
            tip: 'Cuidado com Will-O-Wisp em atacantes físicos.',
          },
          {
            pokemonId: 94,
            name: 'Gengar',
            level: 39,
            types: ['Ghost', 'Poison'],
            moves: 'Shadow Ball, Sucker Punch, Confuse Ray, Dark Pulse',
            tip: 'Muito rápido e perigoso — ataques Sombrio/Psíquico ajudam.',
          },
          {
            pokemonId: 429,
            name: 'Mismagius',
            level: 42,
            types: ['Ghost'],
            moves: 'Psybeam, Shadow Ball, Magical Leaf, Confuse Ray',
            tip: 'Cuidado com Magical Leaf contra tipos Água/Terra.',
          },
        ],
        tactic:
          'Pokémon Sombrio (Luxray com Crunch/Bite, Honchkrow, Skuntank) ou Gyarados com Bite superam bem os três fantasmas.',
      },
      keyEncounters: [
        {
          pokemonId: isPearl ? 431 : 434,
          name: isPearl ? 'Glameow' : 'Stunky',
          types: isPearl ? ['Normal'] : ['Poison', 'Dark'],
          location: isPearl ? 'Rotas 218 e 222' : 'Rotas 206, 214 e 221',
          method: 'Grama Alta',
          levelRange: 'Nv. 18–29',
          rate: isPearl ? 'Exclusivo Pearl' : 'Exclusivo Diamond',
          beginnerTip: isPearl
            ? 'Exclusivo de Pearl; evolui no Nv. 38.'
            : 'Skuntank tem apenas 1 fraqueza (Terra) e vence Fantina!',
          priority: 'raro',
        },
      ],
      relatedAchievementIds: ['dp-ach-relic-badge'],
    },
    {
      id: 'dp-cap-07',
      number: '07',
      title: 'Iron Island, Canalave & 6ª Insígnia (Byron)',
      regionArea: 'Rota 218 → Canalave City → Iron Island',
      recommendedLevelRange: 'Nv. 38 – 43',
      summary:
        'Use Surf a oeste de Jubilife até Canalave City, treine em Iron Island com Riley para receber o Ovo de Riolu e derrote Byron para liberar Strength fora de batalha.',
      beginnerNote:
        'A 6ª insígnia (Mine Badge) é o grande marco em Diamond & Pearl porque libera HM04 Strength — permitindo finalmente entrar no porão secreto da Wayward Cave para pegar Gible!',
      missableAlerts: [
        'Deixe 1 espaço livre na equipe ao terminar Iron Island para pegar o Ovo de Riolu.',
        'Não esqueça a Shiny Stone escondida no final do subsolo de Iron Island.',
      ],
      steps: [
        {
          id: 'dp-c7-s1-rod',
          title: 'Pegue a Good Rod no início da Rota 218',
          description: 'Fale com o pescador na saída oeste de Jubilife City (Rota 218) para receber a Good Rod.',
        },
        {
          id: 'dp-c7-s1',
          title: 'Use Surf na Rota 218 até Canalave City',
          description: 'Atravesse o canal a oeste de Jubilife usando Surf até chegar em Canalave City.',
        },
        {
          id: 'dp-c7-s2',
          title: 'Derrote Barry na ponte de Canalave City',
          description: 'Time dele já está entre Nv. 31 e 35.',
        },
        {
          id: 'dp-c7-s3',
          title: 'Pegue o barco no porto até Iron Island',
          description:
            'Local excelente para evoluir seus Pokémon antes do ginásio.',
        },
        {
          id: 'dp-c7-s4',
          title: 'Explore Iron Island com Riley e derrote os recrutas Galactic',
          description:
            'Riley usa Lucario Nv. 34 e cura sua equipe após cada luta.',
        },
        {
          id: 'dp-c7-s5',
          title: 'Receba o Ovo de Riolu com Riley em Iron Island',
          description:
            'Deixe um espaço livre na equipe para receber o Ovo de Riolu após vencer os recrutas Galactic.',
        achievementIds: ['dp-ach-riolu-egg'],
        },
        {
          id: 'dp-c7-s5-stone',
          title: 'Colete a Shiny Stone antes de sair de Iron Island',
          description:
            'Suba pelo elevador próximo à saída da caverna e pegue a Shiny Stone no canto da sala.',
        },
        {
          id: 'dp-c7-s6',
          title: 'Derrote Byron no ginásio de Canalave City',
          description:
            'Vença Bronzor (Nv. 37), Steelix (Nv. 38) e Bastiodon (Nv. 41) para conquistar a Mine Badge e TM91 Flash Cannon.',
        achievementIds: ['dp-ach-mine-badge'],
        },
        {
          id: 'dp-c7-s7',
          title: 'Suba ao último andar da biblioteca de Canalave City',
          description:
            'Após a reunião com Prof. Rowan, um tremor sacode Lake Valor — o clímax da Equipe Galactic começa!',
        },
      ],
      gymStrategy: {
        leader: 'Byron',
        city: 'Canalave City',
        badgeName: 'Mine Badge',
        specialty: 'Aço (Steel)',
        recommendedLevel: 41,
        acePokemon: 'Bastiodon Nv. 41',
        beginnerCounters: [
          'Infernape (Fogo/Lutador)',
          'Rapidash (Fire Blast/Flame Wheel)',
          'Gastrodon (Surf/Mud Bomb)',
          'Gyarados (Surf/Aqua Tail)',
        ],
        teamPokemon: [
          {
            pokemonId: 436,
            name: 'Bronzor',
            level: 37,
            types: ['Steel', 'Psychic'],
            moves: 'Confuse Ray, Gyro Ball, Extrasensory, Safeguard',
            tip: 'Use Fogo (Levitate evita Terra).',
          },
          {
            pokemonId: 208,
            name: 'Steelix',
            level: 38,
            types: ['Steel', 'Ground'],
            moves: 'Sandstorm, Rock Throw, Iron Tail, Screech',
            tip: 'Defesa física enorme; use ataques especiais de Água ou Fogo.',
          },
          {
            pokemonId: 411,
            name: 'Bastiodon',
            level: 41,
            types: ['Rock', 'Steel'],
            moves: 'Metal Burst, Stone Edge, Iron Defense, Taunt',
            tip: 'Fraqueza 4x a Lutador e Terra!',
          },
        ],
        tactic:
          'Infernape (Fogo/Lutador), Rapidash, Gastrodon ou Gyarados derrotam Byron rapidamente.',
      },
      keyEncounters: [
        {
          pokemonId: 447,
          name: 'Riolu',
          types: ['Fighting'],
          location: 'Iron Island (Ovo de Riley)',
          method: 'Presente / Fóssil',
          levelRange: 'Nv. 1',
          rate: '100% (Único)',
          beginnerTip: 'Evolui para Lucario por felicidade durante o dia.',
          priority: 'essencial',
        },
      ],
      relatedAchievementIds: ['dp-ach-riolu-egg', 'dp-ach-mine-badge'],
    },
    {
      id: 'dp-cap-08',
      number: '08',
      title: 'Wayward Cave (Gible), Lagos & 7ª Insígnia (Candice)',
      regionArea:
        'Wayward Cave Secreta → Lake Valor/Verity → Rotas 216–217 → Snowpoint',
      recommendedLevelRange: 'Nv. 40 – 45',
      summary:
        'Com Strength liberado, capture Gible e pegue a TM26 Earthquake na Wayward Cave secreta! Depois enfrente Saturn e Mars nos lagos, cruze a nevasca das Rotas 216–217 e vença Candice.',
      beginnerNote:
        'Na Rota 217 a nevasca é intensa, mas contém a HM08 Rock Climb (atrás da cabana com o Hiker). Não esqueça de capturar Sneasel ou Snover contra Cynthia!',
      missableAlerts: [
        'Em D/P a entrada secreta da Wayward Cave fica exatamente sob a Cycling Road (Rota 206), escondida atrás da estrutura.',
        'Lembre-se de usar a TM26 Earthquake encontrada no fundo da caverna com sabedoria (ex.: Garchomp ou Torterra).',
      ],
      steps: [
        {
          id: 'dp-c8-s1',
          title: 'Use HM04 Strength no porão secreto da Wayward Cave (Rota 206)',
          description:
            'Empurre as pedras na entrada escondida sob a Cycling Road.',
        },
        {
          id: 'dp-c8-s2',
          title: 'Capture Gible no fundo da Wayward Cave secreta',
          description:
            'Gible surge no Nv. 15–17 e evolui para o poderoso Garchomp no Nv. 48.',
        achievementIds: ['dp-ach-gible'],
        },
        {
          id: 'dp-c8-s2b',
          title: 'Pegue a TM26 Earthquake na Wayward Cave secreta',
          description: 'Encontre a TM no fundo da caverna antes de sair.',
        },
        {
          id: 'dp-c8-s3',
          title: 'Derrote Comandante Saturn em Lake Valor',
          description:
            'Kadabra (Nv. 35), Bronzor (Nv. 35) e Toxicroak (Nv. 37).',
        },
        {
          id: 'dp-c8-s4',
          title: 'Derrote Comandante Mars em Lake Verity',
          description: 'Golbat (Nv. 37), Bronzor (Nv. 37) e Purugly (Nv. 39).',
        },
        {
          id: 'dp-c8-s5',
          title: 'Atravesse Mt. Coronet até as Rotas nevadas 216 e 217',
          description:
            'Saia pela saída ao norte de Celestic Town / oeste de Oreburgh usando Strength.',
        },
        {
          id: 'dp-c8-s6',
          title: 'Pegue a HM08 Rock Climb na Rota 217',
          description: 'Item escondido na neve ao lado da casa a oeste.',
        },
        {
          id: 'dp-c8-s7',
          title: 'Capture um Sneasel (ou Snover) na Rota 216/217',
          description:
            'Ótima cobertura de Gelo para enfrentar o Garchomp de Cynthia depois!',
        },
        {
          id: 'dp-c8-s8',
          title: 'Derrote Candice no ginásio de Snowpoint City',
          description:
            'Deslize no gelo quebrando todas as bolas de neve e vença Sneasel (Nv. 40), Piloswine (Nv. 40), Abomasnow (Nv. 42) e Froslass (Nv. 44).',
        achievementIds: ['dp-ach-icicle-badge'],
        },
      ],
      gymStrategy: {
        leader: 'Candice',
        city: 'Snowpoint City',
        badgeName: 'Icicle Badge',
        specialty: 'Gelo (Ice)',
        recommendedLevel: 44,
        acePokemon: 'Froslass Nv. 44',
        beginnerCounters: [
          'Infernape (Flare Blitz/Close Combat)',
          'Rapidash (Fire Blast)',
          'Lucario (Aura Sphere)',
          'Staraptor (Close Combat)',
        ],
        teamPokemon: [
          {
            pokemonId: 215,
            name: 'Sneasel',
            level: 40,
            types: ['Dark', 'Ice'],
            moves: 'Feint Attack, Screech, Ice Punch, Slash',
            tip: 'Fraqueza 4x a Lutador.',
          },
          {
            pokemonId: 221,
            name: 'Piloswine',
            level: 40,
            types: ['Ice', 'Ground'],
            moves: 'Earthquake, Ice Fang, Avalanche, Stone Edge',
            tip: 'Use Água, Planta ou Fogo especial.',
          },
          {
            pokemonId: 460,
            name: 'Abomasnow',
            level: 42,
            types: ['Grass', 'Ice'],
            moves: 'Avalanche, Wood Hammer, Water Pulse, Ingrain',
            tip: 'Fraqueza 4x a Fogo.',
          },
          {
            pokemonId: 478,
            name: 'Froslass',
            level: 44,
            types: ['Ice', 'Ghost'],
            moves: 'Double Team, Psychic, Ice Shard, Blizzard',
            tip: 'Em D/P ela já tem Blizzard + Double Team — derrube antes que aumente evasão!',
          },
        ],
        tactic:
          'Infernape, Rapidash e Lucario derrubam o ginásio de Candice com extrema facilidade.',
      },
      keyEncounters: [
        {
          pokemonId: 443,
          name: 'Gible',
          types: ['Dragon', 'Ground'],
          location: 'Wayward Cave Secreta (requer Strength)',
          method: 'Caverna / Subsolo',
          levelRange: 'Nv. 15–17',
          rate: '20%',
          beginnerTip:
            'Evolui para Garchomp (Nv. 48), um dos Pokémon mais fortes da série!',
          priority: 'essencial',
        },
        {
          pokemonId: 215,
          name: 'Sneasel',
          types: ['Dark', 'Ice'],
          location: 'Rotas 216–217 & Lake Acuity',
          method: 'Grama Alta',
          levelRange: 'Nv. 32–36',
          rate: '25%',
          beginnerTip: 'Evolui para Weavile com Razor Claw à noite.',
          priority: 'essencial',
        },
      ],
      relatedAchievementIds: ['dp-ach-gible', 'dp-ach-icicle-badge'],
    },
    {
      id: 'dp-cap-09',
      number: '09',
      title: 'Lake Acuity & Invasão ao HQ da Equipe Galactic',
      regionArea: 'Lake Acuity → Veilstone Galactic HQ',
      recommendedLevelRange: 'Nv. 43 – 47',
      summary:
        'Testemunhe a derrota de Barry em Lake Acuity, obtenha a Storage Key e invada o quartel-general da Equipe Galactic em Veilstone para enfrentar Cyrus (ganhar a Master Ball) e libertar o Trio dos Lagos.',
      beginnerNote:
        'Guarde a Master Ball para Mesprit ou Cresselia — ambos fogem no primeiro turno de batalha!',
      missableAlerts: [
        'Pegue a Master Ball com Cyrus após derrotá-lo — é a única garantida sem sorte na loteria de Jubilife.',
      ],
      steps: [
        {
          id: 'dp-c9-s1',
          title: 'Visite Lake Acuity após vencer Candice',
          description:
            'Encontre Barry e a Comandante Jupiter antes de voar para Veilstone City.',
        },
        {
          id: 'dp-c9-s2',
          title: 'Pegue a Storage Key com o recruta na frente do Galactic HQ',
          description:
            'Fale com o recruta à direita do prédio principal até ele derrubar a chave.',
        },
        {
          id: 'dp-c9-s3',
          title: 'Entre no armazém noroeste e pegue a Galactic Key',
          description:
            'Use a Storage Key para percorrer o túnel subterrâneo e pegar a chave definitiva.',
        },
        {
          id: 'dp-c9-s4',
          title: 'Derrote Cyrus no topo do HQ da Equipe Galactic',
          description:
            'Ele usa Murkrow (Nv. 40), Golbat (Nv. 40) e Weavile (Nv. 43).',
        achievementIds: ['dp-ach-galactic-hq'],
        },
        {
          id: 'dp-c9-s4-mb',
          title: 'Receba a Master Ball com Cyrus no HQ da Equipe Galactic',
          description:
            'Após derrotar Cyrus em seu escritório, converse com ele para receber a Master Ball.',
        },
        {
          id: 'dp-c9-s5',
          title: 'Derrote Saturn no laboratório do Galactic HQ',
          description:
            'Enfrente Kadabra, Bronzor e Toxicroak (Nv. 40) na sala dos tanques.',
        },
        {
          id: 'dp-c9-s5-trio',
          title: 'Aperte o botão vermelho para libertar Uxie, Mesprit e Azelf',
          description:
            'Após vencer Saturn, interaja com o painel para soltar o trio dos lagos.',
        },
      ],
      keyEncounters: [],
      relatedAchievementIds: ['dp-ach-galactic-hq'],
    },
    {
      id: 'dp-cap-10',
      number: '10',
      title: `Mt. Coronet & Spear Pillar (${mascot})`,
      regionArea: 'Mt. Coronet → Spear Pillar',
      recommendedLevelRange: 'Nv. 45 – 50',
      summary: `Escale o Mt. Coronet até o topo (Spear Pillar), derrote Mars, Jupiter e Cyrus em sequência épica e enfrente/capture ${mascot} Nv. 47!`,
      beginnerNote: `Em Diamond & Pearl NÃO existe Distortion World: o clímax da história termina aqui no Spear Pillar com ${mascot} Nv. 47. Não esqueça de pegar o ${mascotOrb} logo atrás após a luta!`,
      missableAlerts: [
        `Leve Dusk Balls ou Timer Balls para capturar ${mascot} sem gastar a Master Ball.`,
        `Após a batalha contra ${mascot}, pegue o ${mascotOrb} atrás do local onde ele estava.`,
      ],
      steps: [
        {
          id: 'dp-c10-s1',
          title: 'Entre na base do Mt. Coronet pela Rota 207 (leste de Oreburgh)',
          description:
            'Leve um Pokémon com Surf, Strength, Rock Smash e Rock Climb.',
        },
        {
          id: 'dp-c10-s2',
          title:
            'Escale o interior e a parte externa nevada até o Spear Pillar',
          description:
            'Em caso de dúvida, procure as escadas para cima e saia para as seções de neve.',
        },
        {
          id: 'dp-c10-s3',
          title: 'Derrote Mars e Jupiter em dupla ao lado de Barry',
          description: 'Munchlax e companhia ajudam bastante na batalha 2v2.',
        },
        {
          id: 'dp-c10-s4',
          title: 'Derrote o Líder Cyrus no Spear Pillar',
          description:
            'Ele usa Honchkrow (Nv. 45), Gyarados (Nv. 45), Crobat (Nv. 46) e Weavile (Nv. 48).',
        },
        {
          id: 'dp-c10-s5',
          title: `Enfrente e capture ${mascot} Nv. 47`,
          description: isPearl
            ? 'Mascote Água/Dragão exclusivo de Pearl — ótimo para a Liga!'
            : 'Mascote Aço/Dragão exclusivo de Diamond — ótimo para a Liga!',
        },
        {
          id: 'dp-c10-s6',
          title: `Pegue o ${mascotOrb} no fundo do Spear Pillar`,
          description: `Fortalece os golpes assinatura de ${mascot} em 20%!`,
        achievementIds: ['dp-ach-mascot'],
        },
      ],
      keyEncounters: [
        {
          pokemonId: mascotId,
          name: mascot,
          types: mascotTypes,
          location: 'Spear Pillar',
          method: 'Estático / Lendário',
          levelRange: 'Nv. 47',
          rate: '100% (Único)',
          beginnerTip: `Lendário exclusivo de ${isPearl ? 'Pearl' : 'Diamond'} — excelente contra a Liga!`,
          priority: 'lendario',
        },
      ],
      relatedAchievementIds: ['dp-ach-mascot'],
    },
    {
      id: 'dp-cap-11',
      number: '11',
      title: 'Sunyshore City & 8ª Insígnia (Volkner)',
      regionArea: 'Rota 222 → Sunyshore City',
      recommendedLevelRange: 'Nv. 47 – 52',
      summary:
        'A passagem leste de Valor Lakefront agora está liberada! Siga pela Rota 222 até Sunyshore City, desperte Volkner no farol e conquiste a 8ª e última insígnia (Beacon Badge).',
      beginnerNote:
        'Em D/P Volkner tem apenas 2 tipos Elétrico (Raichu e Luxray), além de Ambipom e Octillery! Leve Garchomp, Torterra ou Gastrodon com Earthquake.',
      missableAlerts: [
        'Não esqueça de falar com Jasmine na praia ao norte de Sunyshore para pegar a HM07 Waterfall.',
      ],
      steps: [
        {
          id: 'dp-c11-s1',
          title: 'Atravesse a Rota 222 até Sunyshore City',
          description: 'Em Pearl você pode capturar Glameow/Purugly nesta rota.',
        },
        {
          id: 'dp-c11-s2',
          title: 'Encontre Volkner no topo do farol de Sunyshore',
          description:
            'Ele está entediado por falta de oponentes e decide voltar ao ginásio.',
        },
        {
          id: 'dp-c11-s3',
          title: 'Resolva o puzzle das engrenagens no ginásio de Sunyshore',
          description:
            'Pise nos botões verdes e azuis para girar as pontes até Volkner.',
        },
        {
          id: 'dp-c11-s4',
          title: 'Derrote Volkner para conquistar a Beacon Badge (8ª Insígnia)',
          description:
            'Vença Raichu (Nv. 46), Ambipom (Nv. 47), Octillery (Nv. 47) e Luxray (Nv. 49) para ganhar a insígnia e TM57 Charge Beam.',
        achievementIds: ['dp-ach-beacon-badge'],
        },
        {
          id: 'dp-c11-s5',
          title: 'Receba a HM07 Waterfall com Jasmine na praia norte',
          description: 'Obrigatória para subir a cachoeira rumo à Victory Road.',
        },
      ],
      gymStrategy: {
        leader: 'Volkner',
        city: 'Sunyshore City',
        badgeName: 'Beacon Badge',
        specialty: 'Elétrico (Electric)',
        recommendedLevel: 49,
        acePokemon: 'Luxray Nv. 49',
        beginnerCounters: [
          'Garchomp (Earthquake)',
          'Torterra (Earthquake)',
          'Gastrodon (Earthquake)',
          'Luxray / Roserade (contra Octillery)',
        ],
        teamPokemon: [
          {
            pokemonId: 26,
            name: 'Raichu',
            level: 46,
            types: ['Electric'],
            moves: 'Thunderbolt, Quick Attack, Focus Blast, Iron Tail',
            tip: 'Fraqueza a Terra.',
          },
          {
            pokemonId: 424,
            name: 'Ambipom',
            level: 47,
            types: ['Normal'],
            moves: 'Agility, Baton Pass, Last Resort, Double Hit',
            tip: 'Tente derrubar antes que use Baton Pass.',
          },
          {
            pokemonId: 224,
            name: 'Octillery',
            level: 47,
            types: ['Water'],
            moves: 'Octazooka, Bullet Seed, Charge Beam, Hyper Beam',
            tip: 'Use Elétrico ou Planta.',
          },
          {
            pokemonId: 405,
            name: 'Luxray',
            level: 49,
            types: ['Electric'],
            moves: 'Thunder Fang, Ice Fang, Crunch, Fire Fang',
            tip: 'Cuidado com Ice Fang em dragões/Terra!',
          },
        ],
        tactic:
          'Garchomp (Earthquake) derrota Raichu e Luxray; Lutador vence Ambipom; Elétrico/Planta vencem Octillery.',
      },
      keyEncounters: [],
      relatedAchievementIds: ['dp-ach-beacon-badge'],
    },
    {
      id: 'dp-cap-12',
      number: '12',
      title: 'Victory Road, Elite Four & Campeã Cynthia',
      regionArea: 'Rota 223 → Victory Road → Liga Pokémon',
      recommendedLevelRange: 'Nv. 55 – 66',
      summary:
        'Suba a cachoeira da Rota 223, atravesse a Victory Road, vença Barry na porta da Liga e supere os 4 membros da Elite Four (Aaron, Bertha, Flint e Lucian) mais a temida Campeã Cynthia (Garchomp Nv. 66!).',
      beginnerNote:
        'Os níveis da Liga de Diamond & Pearl são MUITO mais altos que Platinum! O ideal é entrar com equipe entre Nv. 56 e 62, bastante Full Restore/Revive e golpe de Gelo para Garchomp.',
      missableAlerts: [
        'Salve antes de entrar na Liga e leve cobertura de Gelo rápida exclusivamente para o Garchomp Nv. 66 de Cynthia.',
      ],
      steps: [
        {
          id: 'dp-c12-s1',
          title: 'Use Surf e Waterfall na Rota 223 até a Victory Road',
          description:
            'Compre estoque de Ultra Balls, Full Restores e Revives no Centro Pokémon.',
        },
        {
          id: 'dp-c12-s2',
          title: 'Atravesse a Victory Road usando Rock Climb, Strength e Surf',
          description: 'Prepare-se: o rival espera logo na saída da caverna!',
        },
        {
          id: 'dp-c12-s3',
          title: 'Derrote Barry na entrada da Liga Pokémon',
          description:
            'Staraptor, Snorlax, Heracross, Rapidash/Floatzel/Roserade e inicial no Nv. 51–53.',
        },
        {
          id: 'dp-c12-s4',
          title:
            'Vença Aaron (Inseto) — Dustox, Beautifly, Vespiquen, Heracross e Drapion',
          description: 'Drapion é o mais alto (Nv. 57 — fraco apenas a Terra).',
        },
        {
          id: 'dp-c12-s5',
          title:
            'Vença Bertha (Terra) — Quagsire, Sudowoodo, Golem, Whiscash e Hippowdon',
          description:
            'Leve Água e Planta (Hippowdon Nv. 59 ativa tempestade de areia).',
        },
        {
          id: 'dp-c12-s6',
          title:
            'Vença Flint (Fogo) — Rapidash, Steelix, Drifblim, Lopunny e Infernape',
          description:
            'Em D/P Flint só tem 2 tipos Fogo! Cuidado com Earthquake e Flare Blitz de Infernape Nv. 61.',
        },
        {
          id: 'dp-c12-s7',
          title:
            'Vença Lucian (Psíquico) — Mr. Mime, Girafarig, Medicham, Alakazam e Bronzong',
          description:
            'Use golpes Sombrio, Fantasma e Fogo (contra Bronzong Nv. 63).',
        },
        {
          id: 'dp-c12-s8',
          title: 'Derrote a Campeã Cynthia para entrar no Hall of Fame',
          description:
            'Time em D/P: Spiritomb (61), Roserade (60), Gastrodon (60), Lucario (63), Milotic (63) e Garchomp (66)!',
        achievementIds: ['dp-ach-cynthia'],
        },
      ],
      gymStrategy: {
        leader: 'Cynthia',
        city: 'Liga Pokémon de Sinnoh',
        badgeName: 'Sinnoh Champion',
        specialty: 'Variado',
        recommendedLevel: 62,
        acePokemon: 'Garchomp Nv. 66',
        beginnerCounters: [
          'Weavile (Ice Punch)',
          'Abomasnow (Blizzard/Wood Hammer)',
          'Empoleon (Ice Beam/Surf)',
          'Garchomp (Dragon Claw/Earthquake)',
        ],
        teamPokemon: [
          {
            pokemonId: 442,
            name: 'Spiritomb',
            level: 61,
            types: ['Ghost', 'Dark'],
            moves: 'Dark Pulse, Psychic, Silver Wind, Embargo',
            tip: 'Não possui fraquezas em D/P — use seus golpes mais fortes.',
          },
          {
            pokemonId: 407,
            name: 'Roserade',
            level: 60,
            types: ['Grass', 'Poison'],
            moves: 'Energy Ball, Sludge Bomb, Shadow Ball, Extrasensory',
            tip: 'Derrube rápido com Fogo, Voador ou Gelo.',
          },
          {
            pokemonId: 423,
            name: 'Gastrodon',
            level: 60,
            types: ['Water', 'Ground'],
            moves: 'Muddy Water, Earthquake, Stone Edge, Sludge Bomb',
            tip: 'Em D/P Gastrodon ocupa o lugar de Togekiss — fraqueza 4x a Planta!',
          },
          {
            pokemonId: 448,
            name: 'Lucario',
            level: 63,
            types: ['Fighting', 'Steel'],
            moves: 'Aura Sphere, Dragon Pulse, Psychic, Earthquake',
            tip: 'Ataques de Fogo, Lutador ou Terra rápidos.',
          },
          {
            pokemonId: 350,
            name: 'Milotic',
            level: 63,
            types: ['Water'],
            moves: 'Surf, Ice Beam, Mirror Coat, Aqua Ring',
            tip: 'Use Elétrico ou Planta físico para evitar Mirror Coat.',
          },
          {
            pokemonId: 445,
            name: 'Garchomp',
            level: 66,
            types: ['Dragon', 'Ground'],
            moves: 'Earthquake, Dragon Rush, Brick Break, Giga Impact',
            tip: 'O terror de D/P! Fraqueza 4x a Gelo (Weavile, Abomasnow ou Ice Beam).',
          },
        ],
        tactic:
          'Guarde um Pokémon com golpe de Gelo rápido (ex.: Weavile com Ice Punch ou usuário de Ice Beam) exclusivamente para Garchomp Nv. 66.',
      },
      keyEncounters: [],
      relatedAchievementIds: ['dp-ach-cynthia'],
    },
    {
      id: 'dp-cap-13',
      number: '13',
      title: 'Pós-Game: National Dex, Giratina, Heatran & Rotom',
      regionArea:
        'Turnback Cave → Stark Mountain → Battle Park → Snowpoint Temple',
      recommendedLevelRange: 'Nv. 60 – 75',
      summary:
        'Veja todos os 151 Pokémon de Sinnoh (incluindo o livro de Celestic e o livro de Manaphy na Pokémon Mansion) para receber a National Dex, ganhe Eevee de Bebe, capture Rotom na Old Chateau e desafie Giratina, Heatran, Cresselia, Spiritomb e Regigigas!',
      beginnerNote:
        'Em Diamond & Pearl todos os grandes lendários do pós-game aparecem no Nv. 70 (Giratina em Altered Forme, Heatran e Regigigas). Além disso, você só acessa Rotom e Eevee depois da National Dex!',
      missableAlerts: [
        'Leve Dusk Balls para cavernas/noite e reserve a Master Ball para Mesprit ou Cresselia (ambos fogem no turno 1!).',
      ],
      steps: [
        {
          id: 'dp-c13-s1',
          title: `Examine o livro na mansão de Celestic Town (visto: ${isPearl ? 'Dialga' : 'Palkia'})`,
          description:
            'A avó de Cynthia mostra a foto do mascote oposto para registrar na Sinnoh Dex.',
        },
        {
          id: 'dp-c13-s1b',
          title: 'Examine o livro na Pokémon Mansion (Rota 212) para ver Manaphy',
          description:
            'Fica no escritório do Sr. Backlot; registra Manaphy (#151) como visto.',
        },
        {
          id: 'dp-c13-s2',
          title: 'Receba a National Pokédex com Prof. Rowan e Oak em Sandgem',
          description:
            'Desbloqueia a Battle Zone, Pal Park, Poké Radar, Eevee e Rotom!',
        achievementIds: ['dp-ach-national-dex'],
        },
        {
          id: 'dp-c13-s3',
          title: 'Receba Eevee Nv. 5 com Bebe em Hearthome City',
          description:
            'Em D/P ela só entrega o Eevee após obter a National Dex.',
        },
        {
          id: 'dp-c13-s4',
          title: 'Capture Rotom Nv. 15 na Old Chateau (20h às 04h)',
          description:
            'Interaja com a TV brilhando no segundo andar da mansão na Eterna Forest.',
        achievementIds: ['dp-ach-rotom-dp'],
        },
        {
          id: 'dp-c13-s5',
          title: 'Capture Uxie (Nv. 50) em Lake Acuity',
          description:
            'Muito defensivo — leve Dusk Balls e golpes de sono ou paralisia.',
        },
        {
          id: 'dp-c13-s5b',
          title: 'Capture Azelf (Nv. 50) em Lake Valor',
          description:
            'Cuidado com Nasty Plot — enfraqueça rapidamente antes de arremessar Dusk/Ultra Balls.',
        },
        {
          id: 'dp-c13-s6',
          title: 'Liberte Mesprit em Lake Verity',
          description:
            'Interaja com Mesprit na caverna de Lake Verity para liberá-lo por Sinnoh e rastreá-lo pelo Marking Map.',
        },
        {
          id: 'dp-c13-s7',
          title: 'Vá à Fullmoon Island e libere Cresselia',
          description:
            'Fale com a mãe do garoto e o marinheiro em Canalave para navegar até Fullmoon Island e liberar Cresselia (errante Nv. 50).',
        achievementIds: ['dp-ach-cresselia'],
        },
        {
          id: 'dp-c13-s7-wing',
          title: 'Pegue a Lunar Wing e cure o garoto em Canalave',
          description:
            'Recolha a pena deixada por Cresselia na ilha e volte a Canalave para curar o pesadelo do garoto.',
        },
        {
          id: 'dp-c13-s8',
          title: 'Desvende a Turnback Cave (Rota 214) e capture Giratina Nv. 70',
          description:
            'Encontre os 3 pilares em menos de 30 salas para encarar Giratina (Altered Forme).',
        achievementIds: ['dp-ach-giratina'],
        },
        {
          id: 'dp-c13-s9',
          title: 'Explore Stark Mountain com Buck até a Magma Stone',
          description:
            'Percorra o interior de Stark Mountain ao lado de Buck e pegue a Magma Stone.',
        },
        {
          id: 'dp-c13-s9-heatran',
          title: 'Devolva a Magma Stone e capture Heatran (Nv. 70)',
          description:
            'Fale com Buck na Survival Area e retorne ao fundo de Stark Mountain para enfrentar Heatran.',
        achievementIds: ['dp-ach-heatran'],
        },
        {
          id: 'dp-c13-s10',
          title: 'Capture Spiritomb Nv. 25 na Hallowed Tower (Rota 209)',
          description:
            'Insira a Odd Keystone e fale com 32 jogadores no Underground.',
        achievementIds: ['dp-ach-spiritomb'],
        },
        {
          id: 'dp-c13-s11',
          title:
            'Desça Snowpoint Temple com os 3 Regis e capture Regigigas Nv. 70',
          description:
            'Exige transferir Regirock, Regice e Registeel (GBA) via Pal Park.',
        achievementIds: ['dp-ach-regigigas'],
        },
      ],
      keyEncounters: [
        {
          pokemonId: 487,
          name: 'Giratina',
          types: ['Ghost', 'Dragon'],
          location: 'Turnback Cave',
          method: 'Estático / Lendário',
          levelRange: 'Nv. 70',
          rate: '100% (Único)',
          beginnerTip: 'Altered Forme em Diamond & Pearl — leve Dusk Balls!',
          priority: 'lendario',
        },
        {
          pokemonId: 485,
          name: 'Heatran',
          types: ['Fire', 'Steel'],
          location: 'Stark Mountain',
          method: 'Estático / Lendário',
          levelRange: 'Nv. 70',
          rate: '100% (Único)',
          beginnerTip: 'Nv. 70 em D/P! Fraqueza 4x a Terra.',
          priority: 'lendario',
        },
        {
          pokemonId: 486,
          name: 'Regigigas',
          types: ['Normal'],
          location: 'Snowpoint Temple',
          method: 'Estático / Lendário',
          levelRange: 'Nv. 70',
          rate: 'Requer 3 Regis',
          beginnerTip: 'Nv. 70 em D/P (requer Pal Park).',
          priority: 'lendario',
        },
        {
          pokemonId: 479,
          name: 'Rotom',
          types: ['Electric', 'Ghost'],
          location: 'Old Chateau (20h–04h)',
          method: 'Estático / Lendário',
          levelRange: 'Nv. 15',
          rate: '100% (Único)',
          beginnerTip: 'Só disponível após a National Dex em D/P.',
          priority: 'raro',
        },
      ],
      relatedAchievementIds: [
        'dp-ach-national-dex',
        'dp-ach-giratina',
        'dp-ach-heatran',
        'dp-ach-cresselia',
        'dp-ach-rotom-dp',
        'dp-ach-spiritomb',
        'dp-ach-regigigas',
      ],
    },
  ];
}
