import { WalkthroughChapter } from '@/lib/types';

export const FIRERED_CHAPTERS: WalkthroughChapter[] = [
  {
    id: 'cap-01',
    number: '01',
    title: 'Escolha do Inicial',
    regionArea: 'Pallet Town → Viridian City',
    recommendedLevelRange: 'Nv. 5 – 8',
    summary:
      'Comece sua jornada retirando a Potion no PC do seu quarto, visite o laboratório do Prof. Oak, vença a primeira luta contra o Rival e entregue o Oak’s Parcel encontrado no Poké Mart de Viridian para liberar as Pokéballs e a Pokédex.',
    beginnerNote:
      'Para iniciantes que querem platinar sem sofrimento: Bulbasaur vence os dois primeiros ginásios (Brock e Misty) com facilidade. Squirtle é excelente e equilibrado. Se escolher Charmander, capture um Mankey na Rota 22 antes de enfrentar Brock!',
    missableAlerts: [
      'PERDÍVEL: A primeira batalha contra o Rival no laboratório conta para a conquista "I Choose You!" — pegue a Potion no PC do quarto antes de sair!',
      'Volte ao laboratório após entregar o Oak’s Parcel e converse com a irmã do Rival (Daisy) para pegar o Town Map.',
    ],
    steps: [
      {
        id: 'c1-s1',
        title: 'Pegue a Potion inicial no PC do seu quarto',
        description:
          'Antes de descer as escadas em Pallet Town, interaja com o computador para sacar 1 Potion gratuita.',
      },
      {
        id: 'c1-s1b',
        title: 'Escolha seu Pokémon inicial no laboratório do Prof. Oak',
        description:
          'Ande em direção à grama alta ao norte para ser levado ao laboratório e escolha entre Bulbasaur, Charmander ou Squirtle.',
      },
      {
        id: 'c1-s2',
        title: 'Vença a primeira batalha contra o Rival no laboratório',
        description:
          'Use a Potion sacada do PC se precisar ao enfrentar o inicial do Rival logo após escolher o seu.',
        isMissable: true,
        missableNote: 'Conquista perdível "I Choose You!" se perder essa batalha.',
        achievementIds: ['ach-starter'],
      },
      {
        id: 'c1-s3',
        title: 'Pegue a Potion grátis com o atendente na Rota 1',
        description:
          'Converse com o atendente do Poké Mart parado no meio da Rota 1 para ganhar 1 Potion gratuita.',
      },
      {
        id: 'c1-s3-b',
        title: 'Treine seu inicial até o Nv. 7 na grama alta da Rota 1',
        description:
          'Enfrente Pidgey e Rattata pelo caminho até Viridian para ganhar margem confortável antes do Rival na Rota 22.',
      },
      {
        id: 'c1-s3b',
        title: 'Retire o Oak’s Parcel no Poké Mart de Viridian City',
        description:
          'Entre na loja de Viridian City para receber automaticamente a encomenda destinada ao Prof. Oak.',
      },
      {
        id: 'c1-s4',
        title: 'Entregue o Oak’s Parcel e receba a Pokédex + 5 Pokéballs',
        description:
          'Retorne ao laboratório em Pallet Town para entregar a encomenda ao Prof. Oak e liberar as capturas.',
        achievementIds: ['ach-pokedex-start'],
      },
      {
        id: 'c1-s5',
        title: 'Pegue o Town Map com Daisy em Pallet Town',
        description:
          'Entre na casa do Rival (ao lado da sua) e fale com a irmã dele, Daisy, para ganhar o mapa de Kanto.',
      },
      {
        id: 'c1-s5b',
        title: 'Capture Pidgey na grama alta da Rota 1',
        description:
          'Agora com as Pokéballs liberadas, capture um Pidgey na Rota 1 para iniciar sua Pokédex.',
      },
      {
        id: 'c1-s5b-b',
        title: 'Capture Rattata na grama alta da Rota 1',
        description:
          'Capture um Rattata na grama alta da Rota 1 para somar mais uma entrada rápida na Pokédex.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 16,
        name: 'Pidgey',
        types: ['Normal', 'Flying'],
        location: 'Rota 1 & Rota 2',
        method: 'Grama Alta',
        levelRange: 'Nv. 2–5',
        rate: '45%',
        beginnerTip: 'Ótimo Pokémon inicial de voo para aprender Fly mais tarde e lidar com insetos na Viridian Forest.',
        priority: 'recomendado',
      },
      {
        pokemonId: 19,
        name: 'Rattata',
        types: ['Normal'],
        location: 'Rota 1 & Rota 22',
        method: 'Grama Alta',
        levelRange: 'Nv. 2–4',
        rate: '55%',
        beginnerTip: 'Capture logo após receber as 5 Pokéballs para somar entradas na Pokédex (Rattata + Raticate).',
        priority: 'essencial',
      },
    ],
    relatedAchievementIds: ['ach-starter', 'ach-pokedex-start'],
  },
  {
    id: 'cap-02',
    number: '02',
    title: '1º Ginásio: Pewter',
    regionArea: 'Viridian City → Pewter City',
    recommendedLevelRange: 'Nv. 9 – 14',
    summary:
      'Capture as espécies da Rota 22 (Rattata, Mankey, Spearow) e da Viridian Forest (Caterpie, Weedle, Pikachu), vença a luta opcional contra o Rival e conquiste a Boulder Badge contra Brock.',
    beginnerNote:
      'Na Rota 22 (oeste de Viridian) você captura Mankey (excelente contra Brock se escolheu Charmander) e Spearow (que será usado depois na troca por Farfetch’d em Vermilion!). Na Viridian Forest, capture Caterpie e Weedle para completar a Pokédex sem precisar voltar.',
    missableAlerts: [
      'PERDÍVEL: Enfrente e vença o Rival na Rota 22 ("Champ In The Making!") antes de conquistar a Boulder Badge! Essa batalha desaparece após derrotar Brock.',
      'DESAFIO SET MODE ("A Rocky Battle"): Mude Battle Style para SET nas opções e derrote Brock usando no máximo 2 Pokémon até o Nv. 14!',
    ],
    steps: [
      {
        id: 'c2-s1a',
        title: 'Capture Mankey na Rota 22',
        description:
          'Siga para o oeste de Viridian City e garanta Mankey — excelente contra Brock, especialmente se escolheu Charmander.',
      },
      {
        id: 'c2-s1a-b',
        title: 'Capture Spearow na Rota 22',
        description:
          'Capture um Spearow na Rota 22 (reserve para a troca por Farfetch’d em Vermilion City no Cap. 04).',
      },
      {
        id: 'c2-s1',
        title: 'Vença a batalha opcional contra o Rival na Rota 22',
        description:
          'Continue pela Rota 22 em direção ao portão da Liga para enfrentar e derrotar o Rival antes de desafiar Brock.',
        isMissable: true,
        missableNote: 'A luta opcional contra o Rival na Rota 22 some após vencer Brock ("Champ In The Making!").',
        achievementIds: ['ach-rival-r22'],
      },
      {
        id: 'c2-s2',
        title: 'Receba a Teachy TV ao norte de Viridian City',
        description:
          'Fale com o idoso no caminho norte de Viridian (após entregar a encomenda de Oak) para ganhar o item-chave Teachy TV.',
      },
      {
        id: 'c2-s2b',
        title: 'Estoque pelo menos 15 Pokéballs e 3 Antidotes',
        description:
          'Passe no Poké Mart de Viridian City antes de entrar na Viridian Forest para não ficar sem suprimentos contra envenenamento.',
      },
      {
        id: 'c2-s3',
        title: 'Capture Caterpie na Viridian Forest',
        description:
          'Capture Caterpie (ou Metapod direto) na floresta para adiantar a linha evolutiva até Butterfree.',
      },
      {
        id: 'c2-s3-b',
        title: 'Capture Weedle na Viridian Forest',
        description:
          'Capture Weedle (ou Kakuna direto) na floresta para adiantar a linha evolutiva até Beedrill.',
      },
      {
        id: 'c2-s3b',
        title: 'Capture um Pikachu na Viridian Forest',
        description:
          'Procure com paciência perto da entrada ou saída da floresta (5% de chance) — ajuda contra Misty e numa troca futura em Cinnabar.',
      },
      {
        id: 'c2-s4',
        title: 'Derrote Brock e conquiste a Boulder Badge',
        description:
          'Vença o 1º ginásio em Pewter City (Geodude Nv. 12 e Onix Nv. 14) pela Boulder Badge e a conquista "The Rock-Solid Trainer!".',
        achievementIds: ['ach-brock'],
      },
      {
        id: 'c2-s4-challenge',
        title: 'Desafio: Derrote Brock no modo Set (≤ 2 Pokémon, Nv ≤ 14)',
        description:
          'Para a conquista extra "A Rocky Battle", mude Battle Style para SET em Options antes da luta e vença Brock usando no máximo 2 Pokémon até o nível 14.',
        isMissable: true,
        missableNote: 'PERDÍVEL: se vencer Brock fora das regras (modo Switch, mais de 2 Pokémon ou acima do Nv. 14), esta conquista é perdida neste save.',
        achievementIds: ['ach-brock-challenge'],
      },
      {
        id: 'c2-s4b',
        title: 'Pegue os Running Shoes na saída leste de Pewter',
        description:
          'Ao seguir para a Rota 3 após vencer Brock, o assistente do Prof. Oak entregará automaticamente os Running Shoes.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 56,
        name: 'Mankey',
        types: ['Fighting'],
        location: 'Rota 22',
        method: 'Grama Alta',
        levelRange: 'Nv. 2–5',
        rate: '45%',
        beginnerTip: 'Indispensável se você escolheu Charmander. Treine até aprender Low Kick contra Brock.',
        priority: 'essencial',
      },
      {
        pokemonId: 21,
        name: 'Spearow',
        types: ['Normal', 'Flying'],
        location: 'Rota 22 & Rota 3',
        method: 'Grama Alta',
        levelRange: 'Nv. 3–7',
        rate: '10%–35%',
        beginnerTip: 'Essencial para a Pokédex e para a troca interna por Farfetch’d em Vermilion City (Cap. 04)!',
        priority: 'essencial',
      },
      {
        pokemonId: 10,
        name: 'Caterpie',
        types: ['Bug'],
        location: 'Viridian Forest & Rota 2',
        method: 'Grama Alta',
        levelRange: 'Nv. 3–5',
        rate: '40%',
        beginnerTip: 'Evolui rápido para Metapod (Nv. 7) e Butterfree (Nv. 10), que aprende Confusion e Sleep Powder.',
        priority: 'essencial',
      },
      {
        pokemonId: 13,
        name: 'Weedle',
        types: ['Bug', 'Poison'],
        location: 'Viridian Forest & Rota 2',
        method: 'Grama Alta',
        levelRange: 'Nv. 3–5',
        rate: '40%',
        beginnerTip: 'Capture agora para evoluir até Beedrill (Nv. 10) e somar 3 entradas na Pokédex.',
        priority: 'recomendado',
      },
      {
        pokemonId: 11,
        name: 'Metapod',
        types: ['Bug'],
        location: 'Viridian Forest',
        method: 'Grama Alta',
        levelRange: 'Nv. 4–6',
        rate: '5%',
        beginnerTip: 'Opcional se já evoluiu um Caterpie, mas poupa tempo capturando direto na floresta.',
        priority: 'recomendado',
      },
      {
        pokemonId: 14,
        name: 'Kakuna',
        types: ['Bug', 'Poison'],
        location: 'Viridian Forest',
        method: 'Grama Alta',
        levelRange: 'Nv. 4–6',
        rate: '5%',
        beginnerTip: 'Opcional se já evoluiu um Weedle; basta upar até Nv. 10 para virar Beedrill.',
        priority: 'recomendado',
      },
      {
        pokemonId: 25,
        name: 'Pikachu',
        types: ['Electric'],
        location: 'Viridian Forest',
        method: 'Grama Alta',
        levelRange: 'Nv. 3–5',
        rate: '5%',
        beginnerTip: 'Excelente contra Misty (2º ginásio) e futuramente para a troca de Raichu por Electrode em Cinnabar!',
        priority: 'raro',
      },
    ],
    gymStrategy: {
      leader: 'Brock',
      city: 'Pewter City',
      badgeName: 'Boulder Badge (Insígnia da Rocha)',
      specialty: 'Rock / Ground',
      recommendedLevel: 13,
      acePokemon: 'Onix (Nv. 14)',
      teamPokemon: [
        {
          pokemonId: 74,
          name: 'Geodude',
          level: 12,
          types: ['Rock', 'Ground'],
          moves: 'Tackle · Defense Curl',
          tip: 'Fraco 4x contra Planta e Água — use Vine Whip ou Water Gun para derrubar em 1 golpe.',
        },
        {
          pokemonId: 95,
          name: 'Onix',
          level: 14,
          types: ['Rock', 'Ground'],
          moves: 'Bind · Rock Tomb · Harden',
          tip: 'Tem defesa física altíssima, mas Sp. Def baixa! Ataque com golpes especiais de Água/Planta ou Low Kick (Mankey).',
        },
      ],
      beginnerCounters: ['Bulbasaur (Vine Whip)', 'Squirtle (Water Gun / Bubble)', 'Mankey (Low Kick)', 'Butterfree (Confusion)'],
      tactic:
        'Para a conquista "A Rocky Battle", ative Battle Style = SET nas opções e entre no ginásio com no máximo 2 Pokémon (ambos ≤ Nv. 14). Água, Planta ou Lutador vencem rápido.',
    },
    relatedAchievementIds: ['ach-rival-r22', 'ach-brock', 'ach-brock-challenge'],
  },
  {
    id: 'cap-03',
    number: '03',
    title: '2º Ginásio: Cerulean',
    regionArea: 'Rota 3 → Mt. Moon → Cerulean City',
    recommendedLevelRange: 'Nv. 15 – 21',
    summary:
      'Capture Jigglypuff, Nidoran♂/♀ e Ekans nas Rotas 3–4, compre o Magikarp no Centro Pokémon ($500), explore o Mt. Moon para capturar Geodude/Zubat/Paras/Clefairy e escolher seu fóssil, depois enfrente o Rival e Misty.',
    beginnerNote:
      'Antes de entrar no Mt. Moon, compre o Magikarp por $500 no Centro Pokémon — existe uma conquista específica ("Fishy Scam") para essa compra! Dentro da caverna, não saia sem capturar Paras (ótimo usuário de Cut + Spore) e Clefairy.',
    missableAlerts: [
      'PERDÍVEL ("Fishy Scam"): Compre o Magikarp de $500 no Centro Pokémon da Rota 4 antes de passar da área.',
      'A escolha entre Helix Fossil (Omanyte) e Dome Fossil (Kabuto) é única por save!',
      'DESAFIO SET MODE ("Stealing the Star"): Mude para Battle Style = SET e vença Misty com ≤ 2 Pokémon até Nv. 21!',
    ],
    steps: [
      {
        id: 'c3-s1a',
        title: 'Capture Jigglypuff na Rota 3',
        description:
          'Na grama alta da Rota 3 (logo após Pewter), capture Jigglypuff — Sing facilita capturas durante todo o jogo.',
      },
      {
        id: 'c3-s1a-b',
        title: 'Capture Nidoran♂ (ou Nidoran♀) na Rota 3',
        description:
          'Nidoran♂ tem 14% em FireRed. Nidoran♀ tem apenas 1% aqui — se não vier rápido, pegue via troca na Rota 5 ou na Safari Zone.',
      },
      {
        id: 'c3-s1',
        title: 'Compre o Magikarp de $500 no Centro Pokémon da Rota 4',
        description:
          'Converse com o vendedor à esquerda dentro do Centro Pokémon antes do Mt. Moon para garantir a conquista "Fishy Scam".',
        achievementIds: ['ach-magikarp'],
      },
      {
        id: 'c3-s2',
        title: 'Capture Zubat no Mt. Moon',
        description:
          'Bem comum na caverna; capture para a Pokédex (e futura evolução para Crobat no pós-game).',
      },
      {
        id: 'c3-s2-b',
        title: 'Capture Geodude no Mt. Moon',
        description:
          'Excelente opção de defesa contra Lt. Surge no 3º ginásio e para registrar a linha evolutiva.',
      },
      {
        id: 'c3-s2-c',
        title: 'Capture Paras no Mt. Moon',
        description:
          'Procure nos andares B1F e B2F — excelente Pokémon utilitário com Cut, Flash, Dig e Spore.',
      },
      {
        id: 'c3-s2-d',
        title: 'Capture Clefairy no Mt. Moon',
        description:
          'Mais comum nos andares inferiores (B1F/B2F). Pode vir segurando Moon Stone (5%).',
      },
      {
        id: 'c3-s2b',
        title: 'Colete a 1ª Moon Stone (visível) no Mt. Moon',
        description:
          'Pegue a Moon Stone visível em um dos túneis do andar B1F/1F do Mt. Moon.',
      },
      {
        id: 'c3-s2b-b',
        title: 'Colete a 2ª Moon Stone (oculta) no Mt. Moon',
        description:
          'Vasculhe a parede próxima à saída final no B2F para encontrar a Moon Stone escondida (use o Itemfinder depois se precisar).',
      },
      {
        id: 'c3-s3',
        title: 'Escolha entre Helix Fossil ou Dome Fossil ("Lord or Retainer")',
        description:
          'Derrote o Super Nerd no fim do Mt. Moon e pegue 1 dos 2 fósseis sobre a mesa.',
        isMissable: true,
        missableNote: 'Escolha permanente para a Pokédex deste arquivo.',
        achievementIds: ['ach-mt-moon'],
      },
      {
        id: 'c3-s3b',
        title: 'Capture Ekans na grama da Rota 4 (saída do Mt. Moon)',
        description:
          'Logo ao sair da caverna rumo a Cerulean, capture o exclusivo de FireRed na grama antes de pular os degraus.',
      },
      {
        id: 'c3-s4a',
        title: 'Vença seu Rival na ponte ao norte de Cerulean City',
        description:
          'Cure a equipe no Centro Pokémon e suba para a Nugget Bridge para derrotar o Rival ("Always Plodding Behind").',
        achievementIds: ['ach-cerulean-rival'],
      },
      {
        id: 'c3-s4',
        title: 'Derrote Misty e conquiste a Cascade Badge',
        description:
          'Vença o 2º ginásio em Cerulean City pela Cascade Badge e a conquista "The Tomboyish Mermaid!".',
        achievementIds: ['ach-misty'],
      },
      {
        id: 'c3-s4-challenge',
        title: 'Desafio: Derrote Misty no modo Set (≤ 2 Pokémon, Nv ≤ 21)',
        description:
          'Para a conquista extra "Stealing the Star", mude Battle Style para SET em Options e vença Misty usando no máximo 2 Pokémon até o nível 21.',
        isMissable: true,
        missableNote: 'PERDÍVEL: se vencer Misty fora das regras (modo Switch, mais de 2 Pokémon ou acima do Nv. 21), esta conquista é perdida neste save.',
        achievementIds: ['ach-misty-challenge'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 32,
        name: 'Nidoran♂',
        types: ['Poison'],
        location: 'Rota 3 (& Safari Zone)',
        method: 'Grama Alta',
        levelRange: 'Nv. 6–7',
        rate: '14%',
        beginnerTip: 'Em FireRed é comum na Rota 3 (14%), enquanto Nidoran♀ tem apenas 1%. Evolui para Nidoking com Moon Stone.',
        priority: 'recomendado',
      },
      {
        pokemonId: 29,
        name: 'Nidoran♀',
        types: ['Poison'],
        location: 'Rota 3 (& Safari Zone)',
        method: 'Grama Alta',
        levelRange: 'Nv. 6–7',
        rate: '1%',
        beginnerTip: 'Em FireRed tem apenas 1% na Rota 3! Se preferir não farmar aqui, capture na Safari Zone ou troque um Nidoran♂ por ela na Rota 5.',
        priority: 'raro',
      },
      {
        pokemonId: 39,
        name: 'Jigglypuff',
        types: ['Normal'],
        location: 'Rota 3',
        method: 'Grama Alta',
        levelRange: 'Nv. 3–7',
        rate: '10%',
        beginnerTip: 'Sing coloca selvagens para dormir, dobrando suas chances de captura durante todo o jogo.',
        priority: 'recomendado',
      },
      {
        pokemonId: 129,
        name: 'Magikarp',
        types: ['Water'],
        location: 'Centro Pokémon Rota 4',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 5',
        rate: '100% ($500)',
        beginnerTip: 'Gera a conquista "Fishy Scam" e evolui para Gyarados já no Nv. 20!',
        priority: 'essencial',
      },
      {
        pokemonId: 41,
        name: 'Zubat',
        types: ['Poison', 'Flying'],
        location: 'Mt. Moon',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 7–11',
        rate: '69%',
        beginnerTip: 'Capture para a Pokédex; no pós-game (após National Dex) Golbat evolui para Crobat.',
        priority: 'recomendado',
      },
      {
        pokemonId: 74,
        name: 'Geodude',
        types: ['Rock', 'Ground'],
        location: 'Mt. Moon',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 7–10',
        rate: '25%',
        beginnerTip: 'Será sua melhor defesa elétrica contra Lt. Surge no 3º ginásio.',
        priority: 'essencial',
      },
      {
        pokemonId: 46,
        name: 'Paras',
        types: ['Bug', 'Grass'],
        location: 'Mt. Moon (B1F / B2F)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 8–12',
        rate: '5%–100% (túneis B1F)',
        beginnerTip: 'Excelente Pokémon utilitário: aprende Cut, Flash, Dig e Spore (100% de precisão para dormir!).',
        priority: 'recomendado',
      },
      {
        pokemonId: 35,
        name: 'Clefairy',
        types: ['Normal'],
        location: 'Mt. Moon (B1F / B2F)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 8–12',
        rate: '6%',
        beginnerTip: 'Mais comum nos andares inferiores. Pode vir segurando Moon Stone (5%).',
        priority: 'raro',
      },
      {
        pokemonId: 23,
        name: 'Ekans',
        types: ['Poison'],
        location: 'Rota 4 (saída do Mt. Moon)',
        method: 'Grama Alta',
        levelRange: 'Nv. 6–12',
        rate: '25%',
        beginnerTip: 'Exclusivo de FireRed! Capture logo na saída do Mt. Moon para não precisar voltar depois.',
        priority: 'essencial',
      },
    ],
    gymStrategy: {
      leader: 'Misty',
      city: 'Cerulean City',
      badgeName: 'Cascade Badge (Insígnia da Cascata)',
      specialty: 'Water',
      recommendedLevel: 21,
      acePokemon: 'Starmie (Nv. 21)',
      teamPokemon: [
        {
          pokemonId: 120,
          name: 'Staryu',
          level: 18,
          types: ['Water'],
          moves: 'Water Pulse · Recover · Harden',
          tip: 'Aproveite este primeiro Pokémon para carregar buffs ou aplicar status antes da Starmie entrar.',
        },
        {
          pokemonId: 121,
          name: 'Starmie',
          level: 21,
          types: ['Water', 'Psychic'],
          moves: 'Water Pulse · Swift · Recover',
          tip: 'Muito rápida e causa confusão com Water Pulse. Use Ivysaur, Oddish/Bellsprout ou Pikachu com Thunder Wave!',
        },
      ],
      beginnerCounters: ['Ivysaur (Vine Whip / Razor Leaf)', 'Pikachu (ThunderShock / Thunder Wave)', 'Oddish (Rota 24)', 'Gyarados (Bite no Nv. 20)'],
      tactic:
        'Para a conquista "Stealing the Star", ative Battle Style = SET e vença Misty com até 2 Pokémon até Nv. 21. Passe na Nugget Bridge primeiro para pegar Oddish se não escolheu Bulbasaur!',
    },
    relatedAchievementIds: [
      'ach-magikarp',
      'ach-mt-moon',
      'ach-cerulean-rival',
      'ach-misty',
      'ach-misty-challenge',
    ],
  },
  {
    id: 'cap-04',
    number: '04',
    title: '3º Ginásio: Vermilion',
    regionArea: 'Rota 24–25 → Rotas 5–11 → Vermilion City',
    recommendedLevelRange: 'Nv. 21 – 26',
    summary:
      'Capture Oddish e Abra nas Rotas 24–25, ajude Bill, faça as trocas de Nidoran (Rota 5), Farfetch’d (Vermilion) e Nidorino/Nidorina (Rota 11), limpe o S.S. Anne e vença Lt. Surge.',
    beginnerNote:
      'Este capítulo é cheio de trocas que dão conquistas oficiais no RetroAchievements: leve um Spearow extra para Vermilion (Farfetch’d), um Nidoran♂ para a passagem da Rota 5 e um Nidorino para a guarita da Rota 11! Na Rota 24/25, capture Abra (leve pelo menos 2 — um para usar/evoluir e outro para trocar por Mr. Mime!).',
    missableAlerts: [
      'PERDÍVEL ("Smell Ya Later!"): Vença o Rival dentro do S.S. Anne! O navio parte PARA SEMPRE assim que você sai dele após pegar o HM01 Cut.',
      'DESAFIO SET MODE ("Dodging Thunderbolts"): Vença Lt. Surge no modo Set usando ≤ 3 Pokémon até o Nv. 24.',
    ],
    steps: [
      {
        id: 'c4-s1a',
        title: 'Vença os 5 treinadores da Nugget Bridge (Rota 24)',
        description:
          'Derrote a sequência na ponte ao norte de Cerulean para ganhar um Nugget (venda por $5.000) e abrir a Rota 25.',
      },
      {
        id: 'c4-s1b',
        title: 'Capture Oddish nas Rotas 24–25',
        description:
          'Exclusivo de FireRed; ótimo reforço para sua Pokédex e contra Misty se não escolheu Bulbasaur.',
      },
      {
        id: 'c4-s1b-b',
        title: 'Capture 2 Abra nas Rotas 24–25',
        description:
          'Use Sleep Powder/Sing ou Pokéball direto no 1º turno — um para evoluir como Kadabra/Alakazam e outro para trocar por Mr. Mime.',
      },
      {
        id: 'c4-s1',
        title: 'Ajude Bill na Sea Cottage (Rota 25) pelo S.S. Ticket',
        description:
          'Entre na casa no fim da Rota 25, use o PC para reverter a transformação de Bill e receba o ingresso do navio.',
      },
      {
        id: 'c4-s2a',
        title: 'Capture Meowth na grama da Rota 5 ou Rota 6',
        description:
          'Ótimo para a Pokédex e útil na equipe pela habilidade Pickup, que coleta itens grátis após batalhas.',
      },
      {
        id: 'c4-s2',
        title: 'Troque Nidoran♂ por Nidoran♀ na guarita da Rota 5',
        description:
          'Entre na passagem subterrânea da Rota 5/6 e fale com a menina para fazer a troca ("Baby Prince for a Baby Princess").',
        achievementIds: ['ach-trade-nidoran'],
      },
      {
        id: 'c4-s3a',
        title: 'Pegue a Old Rod em Vermilion City',
        description:
          'Fale com o pescador na casa imediatamente à esquerda do Centro Pokémon de Vermilion City.',
      },
      {
        id: 'c4-s3a-b',
        title: 'Pegue o Bike Voucher no Pokémon Fan Club de Vermilion',
        description:
          'Ouça toda a história do presidente do Pokémon Fan Club para receber o vale da Bicicleta grátis.',
      },
      {
        id: 'c4-s3',
        title: 'Troque um Spearow por Farfetch’d em Vermilion City',
        description:
          'Na casa ao lado do Centro Pokémon, troque seu Spearow pelo Farfetch’d pela conquista "The Far-Fetched Trade".',
        achievementIds: ['ach-trade-farfetchd'],
      },
      {
        id: 'c4-s3b',
        title: 'Capture um Drowzee na grama da Rota 11',
        description:
          'Siga para o leste de Vermilion City até a grama alta da Rota 11 e capture Drowzee para a Pokédex.',
      },
      {
        id: 'c4-s3c',
        title: 'Troque Nidorino por Nidorina na guarita da Rota 11',
        description:
          'Suba ao 2º andar da guarita no fim da Rota 11 para trocar um Nidorino (evoluído de Nidoran♂ no Nv. 16) por uma Nidorina ("Young King for a Young Queen").',
        achievementIds: ['ach-trade-nidorina'],
      },
      {
        id: 'c4-s4a',
        title: 'Vença seu Rival no convés do S.S. Anne',
        description:
          'Embarque no navio com o S.S. Ticket e derrote seu Rival antes de subir para falar com o Capitão.',
        isMissable: true,
        missableNote: 'Conquista "Smell Ya Later!" — o S.S. Anne parte para sempre ao sair após pegar Cut!',
        achievementIds: ['ach-ss-anne-rival'],
      },
      {
        id: 'c4-s4',
        title: 'Pegue o HM01 Cut com o Capitão do S.S. Anne',
        description:
          'Explore todas as cabines por itens antes de sair definitivamente do navio com o HM01 Cut em mãos.',
      },
      {
        id: 'c4-s4b',
        title: 'Capture um Diglett na Diglett’s Cave',
        description:
          'Entre na caverna na entrada da Rota 11 e capture um Diglett — ele é imune a ataques Elétricos e resolve Lt. Surge.',
      },
      {
        id: 'c4-s4c',
        title: 'Derrote Lt. Surge e conquiste a Thunder Badge',
        description:
          'Corte o arbusto até o ginásio de Vermilion e vença Lt. Surge pela Thunder Badge ("The Lightning American!").',
        achievementIds: ['ach-surge'],
      },
      {
        id: 'c4-s4c-challenge',
        title: 'Desafio: Derrote Lt. Surge no modo Set (≤ 3 Pokémon, Nv ≤ 24)',
        description:
          'Para a conquista extra "Dodging Thunderbolts", ative Battle Style = SET em Options e vença Lt. Surge com no máximo 3 Pokémon até o nível 24.',
        isMissable: true,
        missableNote: 'PERDÍVEL: se vencer Lt. Surge fora das regras (modo Switch, mais de 3 Pokémon ou acima do Nv. 24), esta conquista é perdida neste save.',
        achievementIds: ['ach-surge-challenge'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 43,
        name: 'Oddish',
        types: ['Grass', 'Poison'],
        location: 'Rotas 24, 25, 5 & 6',
        method: 'Grama Alta',
        levelRange: 'Nv. 12–14',
        rate: '25%',
        beginnerTip: 'Exclusivo de FireRed! Ótimo contra Misty se você não escolheu Bulbasaur.',
        priority: 'essencial',
      },
      {
        pokemonId: 63,
        name: 'Abra',
        types: ['Psychic'],
        location: 'Rotas 24 e 25',
        method: 'Grama Alta',
        levelRange: 'Nv. 8–12',
        rate: '15%',
        beginnerTip: 'Capture dois: um para treinar como Kadabra/Alakazam e outro para trocar por Mr. Mime na Rota 2!',
        priority: 'essencial',
      },
      {
        pokemonId: 52,
        name: 'Meowth',
        types: ['Normal'],
        location: 'Rotas 5, 6, 7 & 8',
        method: 'Grama Alta',
        levelRange: 'Nv. 10–16',
        rate: '25%',
        beginnerTip: 'A habilidade Pickup coleta Berries, Nuggets e Rare Candies grátis enquanto anda no time!',
        priority: 'recomendado',
      },
      {
        pokemonId: 83,
        name: "Farfetch'd",
        types: ['Normal', 'Flying'],
        location: 'Casa em Vermilion City',
        method: 'Troca no Jogo',
        levelRange: 'Mesmo nível do Spearow',
        rate: '100% (Por Spearow)',
        beginnerTip: 'Única forma de obter Farfetch’d! Libera a conquista "The Far-Fetched Trade" e aprende Cut + Fly.',
        priority: 'essencial',
      },
      {
        pokemonId: 96,
        name: 'Drowzee',
        types: ['Psychic'],
        location: 'Rota 11 (leste de Vermilion)',
        method: 'Grama Alta',
        levelRange: 'Nv. 11–15',
        rate: '25%',
        beginnerTip: 'Capture para a Pokédex (Hypno só aparece bem mais tarde na Berry Forest).',
        priority: 'recomendado',
      },
      {
        pokemonId: 50,
        name: 'Diglett',
        types: ['Ground'],
        location: "Diglett's Cave",
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 15–22',
        rate: '95%',
        beginnerTip: 'Imune a ataques Elétricos! Garante vitória fácil contra Lt. Surge no desafio Set Mode.',
        priority: 'essencial',
      },
      {
        pokemonId: 51,
        name: 'Dugtrio',
        types: ['Ground'],
        location: "Diglett's Cave",
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 29–31',
        rate: '5%',
        beginnerTip: 'Encontro raro (5%), mas se aparecer e você capturar, poupa o treino do Diglett!',
        priority: 'raro',
      },
    ],
    gymStrategy: {
      leader: 'Lt. Surge',
      city: 'Vermilion City',
      badgeName: 'Thunder Badge (Insígnia do Trovão)',
      specialty: 'Electric',
      recommendedLevel: 24,
      acePokemon: 'Raichu (Nv. 24)',
      teamPokemon: [
        {
          pokemonId: 100,
          name: 'Voltorb',
          level: 21,
          types: ['Electric'],
          moves: 'Shock Wave · SonicBoom · Screech',
          tip: 'Cuidado com SonicBoom (sempre tira 20 HP fixo) se usar Diglett com pouco HP.',
        },
        {
          pokemonId: 25,
          name: 'Pikachu',
          level: 18,
          types: ['Electric'],
          moves: 'Shock Wave · Thunder Wave · Double Team',
          tip: 'Imune a ataques Terra? Não! Diglett ou Geodude derrubam antes que ele use Double Team.',
        },
        {
          pokemonId: 26,
          name: 'Raichu',
          level: 24,
          types: ['Electric'],
          moves: 'Shock Wave · Quick Attack · Double Team',
          tip: 'Shock Wave nunca erra, mas não atinge o tipo Terra! Magnitude/Dig vence fácil.',
        },
      ],
      beginnerCounters: ['Diglett / Dugtrio (Magnitude / Dig)', 'Geodude / Graveler', 'Ivysaur (resiste Electric)'],
      tactic:
        'Para a conquista "Dodging Thunderbolts", ative Battle Style = SET e derrote Lt. Surge com ≤ 3 Pokémon até Nv. 24. Diglett sozinho resolve Raichu.',
    },
    relatedAchievementIds: [
      'ach-trade-farfetchd',
      'ach-trade-nidoran',
      'ach-trade-nidorina',
      'ach-ss-anne-rival',
      'ach-surge',
      'ach-surge-challenge',
    ],
  },
  {
    id: 'cap-05',
    number: '05',
    title: '4º Ginásio: Celadon',
    regionArea: 'Rota 2 → Rock Tunnel → Celadon City',
    recommendedLevelRange: 'Nv. 26 – 32',
    summary:
      'Volte pela Diglett’s Cave para pegar HM05 Flash e trocar um Abra por Mr. Mime na Rota 2, atravesse o Rock Tunnel (Voltorb, Machop, Onix), explore Celadon (Eevee, Growlithe, Game Corner) e derrote Erika.',
    beginnerNote:
      'Na volta pela Diglett’s Cave rumo à Rota 2, leve um Abra sobressalente e um Pokémon com Cut para cortar os arbustos até a casa do Mr. Mime — assim você pega o HM05 Flash e a conquista "The Odd Mime" na mesma viagem!',
    missableAlerts: [
      'Entre pela porta traseira da Celadon Mansion para pegar o Eevee gratuito ("Take Your Pick")!',
      'DESAFIO SET MODE ("Plants are no Problem"): Vença Erika no modo Set com ≤ 3 Pokémon até o Nv. 29!',
    ],
    steps: [
      {
        id: 'c5-s1a',
        title: 'Troque o Bike Voucher pela Bicycle em Cerulean City',
        description:
          'Visite a Bike Shop de Cerulean para pegar a Bicicleta grátis usando o vale que ganhou em Vermilion.',
      },
      {
        id: 'c5-s1b',
        title: 'Atravesse a Diglett’s Cave de volta à Rota 2',
        description:
          'Leve um Pokémon com Cut e um Abra sobressalente na equipe antes de atravessar a caverna rumo à Rota 2.',
      },
      {
        id: 'c5-s1b-b',
        title: 'Pegue o HM05 Flash na guarita da Rota 2',
        description:
          'Use Cut no arbusto ao sair da caverna e fale com o assistente do Prof. Oak na guarita (exige 10 espécies na Pokédex).',
      },
      {
        id: 'c5-s1',
        title: 'Troque um Abra por Mr. Mime na casa da Rota 2',
        description:
          'Logo acima da guarita do Flash, entregue um Abra ao NPC para ganhar Mr. Mime ("The Odd Mime").',
        achievementIds: ['ach-trade-mrmime'],
      },
      {
        id: 'c5-s2a',
        title: 'Capture Voltorb na grama da Rota 10',
        description:
          'Corte o arbusto a leste de Cerulean (Rota 9) e capture Voltorb na pequena grama antes da entrada do Rock Tunnel.',
      },
      {
        id: 'c5-s2',
        title: 'Atravesse o Rock Tunnel usando Flash',
        description:
          'Ilumine o interior do túnel com HM05 Flash para avançar da Rota 10 até Lavender Town.',
      },
      {
        id: 'c5-s2-b',
        title: 'Capture Machop no Rock Tunnel',
        description:
          'Aproveite os corredores do Rock Tunnel para garantir Machop para a Pokédex.',
      },
      {
        id: 'c5-s2-c',
        title: 'Capture Onix no Rock Tunnel',
        description:
          'Encontro raro (4%) dentro do Rock Tunnel; se preferir, ele também aparece mais forte depois na Victory Road.',
      },
      {
        id: 'c5-s3a',
        title: 'Pegue o Eevee gratuito no terraço da Celadon Mansion',
        description:
          'Entre pela porta traseira da mansão em Celadon e suba até o último andar para pegar Eevee ("Take Your Pick").',
        achievementIds: ['ach-eevee'],
      },
      {
        id: 'c5-s3b',
        title: 'Pegue o Tea no térreo da Celadon Mansion',
        description:
          'Fale com a senhora no térreo da mansão em Celadon para receber o Tea (necessário para liberar Saffron City).',
      },
      {
        id: 'c5-s3b-b',
        title: 'Pegue o Coin Case no restaurante de Celadon City',
        description:
          'Entre no restaurante ao sul de Celadon e converse com o cliente ao fundo para receber o Coin Case.',
      },
      {
        id: 'c5-s3',
        title: 'Pegue o HM02 Fly na casa escondida da Rota 16',
        description:
          'Corte o arbusto ao norte da saída oeste de Celadon (Rota 16) e siga até a casa isolada para ganhar HM02 Fly.',
      },
      {
        id: 'c5-s3-b',
        title: 'Capture Doduo na grama da Rota 16',
        description:
          'Antes de sair da Rota 16, capture um Doduo na grama alta (Dodrio é um dos melhores Voadores de Kanto).',
      },
      {
        id: 'c5-s4a',
        title: 'Capture Growlithe nas Rotas 7 ou 8',
        description:
          'Garanta o exclusivo de FireRed nos gramados ao redor de Celadon e Saffron (cuidado com Roar).',
      },
      {
        id: 'c5-s4a-b',
        title: 'Compre Pedras evolutivas no Celadon Dept. Store',
        description:
          'Passe no 4º andar da loja de departamentos para comprar Fire, Water, Thunder ou Leaf Stone conforme seu time e Pokédex.',
      },
      {
        id: 'c5-s4',
        title: 'Derrote Erika e conquiste a Rainbow Badge',
        description:
          'Corte o arbusto na frente do ginásio de Celadon e vença Erika pela Rainbow Badge ("The Nature-Loving Princess!").',
        achievementIds: ['ach-erika'],
      },
      {
        id: 'c5-s4-challenge',
        title: 'Desafio: Derrote Erika no modo Set (≤ 3 Pokémon, Nv ≤ 29)',
        description:
          'Para a conquista extra "Plants are no Problem", ative Battle Style = SET em Options e vença Erika com no máximo 3 Pokémon até o nível 29.',
        isMissable: true,
        missableNote: 'PERDÍVEL: se vencer Erika fora das regras (modo Switch, mais de 3 Pokémon ou acima do Nv. 29), esta conquista é perdida neste save.',
        achievementIds: ['ach-erika-challenge'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 122,
        name: 'Mr. Mime',
        types: ['Psychic'],
        location: 'Casa na Rota 2 (sul da Diglett’s Cave)',
        method: 'Troca no Jogo',
        levelRange: 'Mesmo nível do Abra',
        rate: '100% (Por Abra)',
        beginnerTip: 'Libera a conquista "The Odd Mime" e ganha 1.5x de XP por ser trocado!',
        priority: 'essencial',
      },
      {
        pokemonId: 100,
        name: 'Voltorb',
        types: ['Electric'],
        location: 'Rota 10 (entrada do Rock Tunnel)',
        method: 'Grama Alta',
        levelRange: 'Nv. 14–17',
        rate: '25%',
        beginnerTip: 'Capture aqui para não depender só da troca em Cinnabar ou dos mimics da Power Plant.',
        priority: 'recomendado',
      },
      {
        pokemonId: 66,
        name: 'Machop',
        types: ['Fighting'],
        location: 'Rock Tunnel',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 15–17',
        rate: '15%',
        beginnerTip: 'Apenas encontrado no Rock Tunnel, Mt. Ember e Victory Road — garanta um agora para a Pokédex.',
        priority: 'recomendado',
      },
      {
        pokemonId: 95,
        name: 'Onix',
        types: ['Rock', 'Ground'],
        location: 'Rock Tunnel',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 13–17',
        rate: '4%',
        beginnerTip: 'Encontro raro (4%) no Rock Tunnel; se preferir, aparece mais forte depois na Victory Road.',
        priority: 'raro',
      },
      {
        pokemonId: 133,
        name: 'Eevee',
        types: ['Normal'],
        location: 'Celadon Mansion (terraço)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 25',
        rate: '100% (Único)',
        beginnerTip: 'Libera a conquista "Take Your Pick". Vaporeon ou Jolteon são excelentes para o time principal!',
        priority: 'essencial',
      },
      {
        pokemonId: 58,
        name: 'Growlithe',
        types: ['Fire'],
        location: 'Rotas 7 e 8',
        method: 'Grama Alta',
        levelRange: 'Nv. 17–20',
        rate: '20%',
        beginnerTip: 'Exclusivo de FireRed! Cuidado com Roar para não encerrar a batalha.',
        priority: 'recomendado',
      },
      {
        pokemonId: 84,
        name: 'Doduo',
        types: ['Normal', 'Flying'],
        location: 'Rota 16, 17 e 18',
        method: 'Grama Alta',
        levelRange: 'Nv. 22–26',
        rate: '35%',
        beginnerTip: 'Dodrio é o Pokémon Voador não-lendário mais rápido e forte de Kanto!',
        priority: 'recomendado',
      },
      {
        pokemonId: 123,
        name: 'Scyther',
        types: ['Bug', 'Flying'],
        location: 'Celadon Game Corner',
        method: 'Game Corner',
        levelRange: 'Nv. 25',
        rate: '5.500 fichas',
        beginnerTip: 'Também aparece na Safari Zone depois caso não queira gastar fichas.',
        priority: 'raro',
      },
      {
        pokemonId: 137,
        name: 'Porygon',
        types: ['Normal'],
        location: 'Celadon Game Corner',
        method: 'Game Corner',
        levelRange: 'Nv. 26',
        rate: '9.999 fichas',
        beginnerTip: 'Única forma de obter Porygon! Junte dinheiro com VS Seeker/Nuggets ou jogue nos caça-níqueis.',
        priority: 'raro',
      },
    ],
    gymStrategy: {
      leader: 'Erika',
      city: 'Celadon City',
      badgeName: 'Rainbow Badge (Insígnia do Arco-Íris)',
      specialty: 'Grass',
      recommendedLevel: 29,
      acePokemon: 'Vileplume (Nv. 29)',
      teamPokemon: [
        {
          pokemonId: 71,
          name: 'Victreebel',
          level: 29,
          types: ['Grass', 'Poison'],
          moves: 'Giga Drain · Acid · Stun Spore',
          tip: 'Fogo, Voador e Psíquico derrubam rápido; leve Paralyz Heal para Stun Spore.',
        },
        {
          pokemonId: 114,
          name: 'Tangela',
          level: 24,
          types: ['Grass'],
          moves: 'Giga Drain · Ingrain · PoisonPowder',
          tip: 'Defesa física boa, mas Sp. Def baixa — ataques de Fogo ou Psíquico eliminam em 1 golpe.',
        },
        {
          pokemonId: 45,
          name: 'Vileplume',
          level: 29,
          types: ['Grass', 'Poison'],
          moves: 'Giga Drain · Petal Dance · Stun Spore',
          tip: 'Evite Pokémon de Água/Pedra contra Giga Drain; finalize com Charizard, Arcanine, Fearow ou Kadabra.',
        },
      ],
      beginnerCounters: ['Charizard / Growlithe / Flareon', 'Pidgeotto / Fearow / Doduo', 'Kadabra / Mr. Mime (Psybeam)'],
      tactic:
        'Para a conquista "Plants are no Problem", ative Battle Style = SET e vença com ≤ 3 Pokémon até Nv. 29.',
    },
    relatedAchievementIds: [
      'ach-trade-mrmime',
      'ach-eevee',
      'ach-erika',
      'ach-erika-challenge',
    ],
  },
  {
    id: 'cap-06',
    number: '06',
    title: 'Pokémon Tower & Snorlax',
    regionArea: 'Celadon → Lavender → Rotas 12–16',
    recommendedLevelRange: 'Nv. 30 – 36',
    summary:
      'Infiltre-se no Rocket Hideout sob o Game Corner pelo Silph Scope, enfrente o Rival e liberte a Pokémon Tower para ganhar a Poké Flute, depois acorde Snorlax e aproveite a Super Rod e a Good Rod pelas rotas costeiras.',
    beginnerNote:
      'Com a Poké Flute você acorda os Snorlax das Rotas 12 e 16! Na Rota 12 você também ganha a Super Rod com o pescador, abrindo as capturas de Poliwag (necessário para trocar por Jynx), Krabby, Horsea e Goldeen.',
    missableAlerts: [
      'PERDÍVEL ("Sleeping Roadblock"): Só existem 2 Snorlax no save inteiro (Rotas 12 e 16). Salve antes de tocar a Poké Flute!',
      'Pegue o Exp. Share no 2º andar da guarita da Rota 15 (exige 50 espécies na Pokédex).',
    ],
    steps: [
      {
        id: 'c6-s1-a',
        title: 'Pegue a Lift Key no B4F do Rocket Hideout',
        description:
          'Aperte o botão atrás do pôster do Game Corner de Celadon, desça até o B4F e vença o Rocket para recolher a Lift Key.',
      },
      {
        id: 'c6-s1',
        title: 'Derrote Giovanni no Rocket Hideout pelo Silph Scope',
        description:
          'Use o elevador até o B4F, derrote Giovanni e recolha o Silph Scope para revelar os fantasmas da Pokémon Tower.',
        achievementIds: ['ach-silph-scope'],
      },
      {
        id: 'c6-s2a',
        title: 'Vença seu Rival no 2º andar da Pokémon Tower',
        description:
          'Suba a torre em Lavender Town já preparado para enfrentar seu Rival logo nos primeiros lances de escada ("Make Them Faint!").',
        achievementIds: ['ach-tower-rival'],
      },
      {
        id: 'c6-s2-a',
        title: 'Capture Gastly na Pokémon Tower',
        description:
          'Muito comum nos andares intermediários da torre (85%) — excelente tipo Fantasma/Veneno para a equipe.',
      },
      {
        id: 'c6-s2-b',
        title: 'Capture Cubone na Pokémon Tower',
        description:
          'Encontro menos comum (9%) nos andares da torre; pode vir segurando Thick Club.',
      },
      {
        id: 'c6-s2',
        title: 'Derrote o espírito de Marowak no 6F da Pokémon Tower',
        description:
          'Com o Silph Scope na mochila, revele e derrote o fantasma no 6º andar para abrir a escada final.',
      },
      {
        id: 'c6-s2-c',
        title: 'Salve Mr. Fuji no topo e receba a Poké Flute',
        description:
          'Derrote os Rockets no 7º andar, fale com Mr. Fuji e visite a casa dele em Lavender para ganhar a Poké Flute.',
        achievementIds: ['ach-pokeflute'],
      },
      {
        id: 'c6-s3',
        title: 'Salve antes e capture Snorlax na Rota 12 ou 16',
        description:
          'Faça save manual diante de Snorlax antes de tocar a Poké Flute para garantir a captura (Nv. 30) pela conquista "Sleeping Roadblock".',
        isMissable: true,
        missableNote: 'Apenas 2 encontros únicos no jogo todo.',
        achievementIds: ['ach-snorlax'],
      },
      {
        id: 'c6-s4a',
        title: 'Pegue a Super Rod na casa do pescador na Rota 12',
        description:
          'Descendo as pontes de madeira ao sul de Lavender, entre na cabana para receber a melhor vara de pesca de Kanto.',
      },
      {
        id: 'c6-s4b',
        title: 'Pegue o Exp. Share na guarita da Rota 15 (2º andar)',
        description:
          'Fale com o assistente do Prof. Oak no 2º andar da guarita entre a Rota 15 e Fuchsia (exige 50 espécies registradas).',
      },
      {
        id: 'c6-s4',
        title: 'Capture 2 Venonat nas Rotas 13–15',
        description:
          'Garanta um para evoluir até Venomoth e outro reserva para trocar por Tangela no Cinnabar Lab.',
      },
      {
        id: 'c6-s4-b',
        title: 'Capture Ditto nas Rotas 13–15',
        description:
          'Indispensável para gerar ovos na Ilha 4 (iniciais, fósseis e Hitmons) no pós-game.',
      },
      {
        id: 'c6-s4c',
        title: 'Pesque Poliwag com a Super Rod',
        description:
          'Pesque nos lagos de Viridian, Rota 6 ou 22 — evolua para Poliwhirl (Nv. 25) para a troca por Jynx em Cerulean.',
      },
      {
        id: 'c6-s4c-b',
        title: 'Pesque Goldeen com a Good/Super Rod',
        description:
          'Comum nos lagos da Rota 6, Rota 24 ou Fuchsia para completar a linha evolutiva até Seaking.',
      },
      {
        id: 'c6-s4c-c',
        title: 'Pesque Krabby com a Good/Super Rod',
        description:
          'Fácil de encontrar em Vermilion Harbor ou Rota 12; evolui para Kingler no Nv. 28.',
      },
      {
        id: 'c6-s4c-d',
        title: 'Pesque Horsea com a Super Rod',
        description:
          'Pesque nas docas de Vermilion City ou nas águas costeiras da Rota 12 para registrar Seadra depois.',
      },
    ],
    keyEncounters: [
      {
        pokemonId: 92,
        name: 'Gastly',
        types: ['Ghost', 'Poison'],
        location: 'Pokémon Tower',
        method: 'Interior / Prédio',
        levelRange: 'Nv. 13–19',
        rate: '85%',
        beginnerTip: 'Imune a Normal e Fighting! Haunter também aparece nos andares superiores (6%–15%).',
        priority: 'recomendado',
      },
      {
        pokemonId: 104,
        name: 'Cubone',
        types: ['Ground'],
        location: 'Pokémon Tower',
        method: 'Interior / Prédio',
        levelRange: 'Nv. 15–19',
        rate: '9%',
        beginnerTip: 'Pode vir segurando Thick Club (5%), que dobra o ataque de Cubone/Marowak.',
        priority: 'raro',
      },
      {
        pokemonId: 143,
        name: 'Snorlax',
        types: ['Normal'],
        location: 'Rotas 12 e 16',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 30',
        rate: '2 encontros únicos',
        beginnerTip: 'Um dos melhores Pokémon da campanha! Libera a conquista "Sleeping Roadblock".',
        priority: 'essencial',
      },
      {
        pokemonId: 48,
        name: 'Venonat',
        types: ['Bug', 'Poison'],
        location: 'Rotas 12, 13, 14 & 15',
        method: 'Grama Alta',
        levelRange: 'Nv. 22–26',
        rate: '20%',
        beginnerTip: 'Capture 2: um para evoluir (Venomoth) e outro para trocar por Tangela em Cinnabar!',
        priority: 'essencial',
      },
      {
        pokemonId: 132,
        name: 'Ditto',
        types: ['Normal'],
        location: 'Rotas 13, 14 & 15',
        method: 'Grama Alta',
        levelRange: 'Nv. 23–25',
        rate: '5%–15%',
        beginnerTip: 'Indispensável para Breeding na Ilha 4 (gerar ovos de iniciais, Hitmons e fósseis!).',
        priority: 'essencial',
      },
      {
        pokemonId: 60,
        name: 'Poliwag',
        types: ['Water'],
        location: 'Rotas 6, 22, Viridian & Fuchsia (Lagos)',
        method: 'Super Rod',
        levelRange: 'Nv. 15–25',
        rate: '40%',
        beginnerTip: 'Pesque e evolua para Poliwhirl (Nv. 25) para trocar por Jynx em Cerulean City!',
        priority: 'essencial',
      },
      {
        pokemonId: 118,
        name: 'Goldeen',
        types: ['Water'],
        location: 'Rotas 6, 24, Fuchsia & Safari',
        method: 'Good Rod',
        levelRange: 'Nv. 5–15',
        rate: '40%',
        beginnerTip: 'Muito comum com Good Rod ou Super Rod para completar a família Seaking na Dex.',
        priority: 'recomendado',
      },
      {
        pokemonId: 98,
        name: 'Krabby',
        types: ['Water'],
        location: 'Vermilion City & Rota 12',
        method: 'Good Rod',
        levelRange: 'Nv. 5–15',
        rate: '40%–80%',
        beginnerTip: 'Fácil de pescar em Vermilion Harbor; evolui para Kingler no Nv. 28.',
        priority: 'recomendado',
      },
      {
        pokemonId: 116,
        name: 'Horsea',
        types: ['Water'],
        location: 'Vermilion, Rota 12, 19, 20 & 21',
        method: 'Super Rod',
        levelRange: 'Nv. 15–25',
        rate: '40%–80%',
        beginnerTip: 'Fácil de pescar nas docas de Vermilion ou mares ao sul com a Super Rod.',
        priority: 'recomendado',
      },
    ],
    relatedAchievementIds: [
      'ach-silph-scope',
      'ach-tower-rival',
      'ach-pokeflute',
      'ach-snorlax',
    ],
  },
  {
    id: 'cap-07',
    number: '07',
    title: '5º Ginásio: Fuchsia',
    regionArea: 'Fuchsia City → Safari Zone → Cerulean/Rota 18',
    recommendedLevelRange: 'Nv. 36 – 43',
    summary:
      'Pegue a Good Rod em Fuchsia, consiga HM03 Surf e HM04 Strength na Safari Zone, capture todos os raros exclusivos da Safari, realize as trocas por Jynx e Lickitung e conquiste a Soul Badge contra Koga.',
    beginnerNote:
      'Para completar a Pokédex de Kanto, garanta na Safari Zone: Exeggcute, Rhyhorn, Chansey, Kangaskhan, Tauros, Scyther (ou Pinsir em LG), Psyduck (ou Slowpoke em LG) e Dratini na água com Super Rod!',
    missableAlerts: [
      'DESAFIO SET MODE ("Don’t Get Poisoned"): Mude para Battle Style = SET e vença Koga usando ≤ 4 Pokémon até o Nv. 43!',
      'Em Fuchsia/Rota 18, troque um Golduck por Lickitung ("Long Lick of the Tongue") e em Cerulean troque Poliwhirl por Jynx ("Trying Not to Jynx Myself").',
    ],
    steps: [
      {
        id: 'c7-s1a',
        title: 'Pegue a Good Rod em Fuchsia City',
        description:
          'Entre na casa ao lado da lagoa em Fuchsia para falar com o pescador e ganhar a Good Rod.',
      },
      {
        id: 'c7-s1',
        title: 'Pegue os Gold Teeth no chão da Área 3 (Safari Zone)',
        description:
          'Siga Norte → Leste → Noroeste → Sul até a Área 3 para recolher os Gold Teeth próximos à Secret House.',
      },
      {
        id: 'c7-s1-b',
        title: 'Pegue o HM03 Surf na Secret House (Safari Zone)',
        description:
          'Entre na cabana no fundo da Área 3 para receber automaticamente o HM03 Surf.',
      },
      {
        id: 'c7-s1b',
        title: 'Entregue os Gold Teeth ao Warden pelo HM04 Strength',
        description:
          'Devolva a dentadura perdida ao diretor na casa em Fuchsia City para receber o HM04 Strength.',
      },
      {
        id: 'c7-s2',
        title: 'Capture Exeggcute na Safari Zone',
        description:
          'Encontrado na grama alta de todas as áreas da Safari Zone (20%). Evolui para Exeggutor com Leaf Stone.',
      },
      {
        id: 'c7-s2-b',
        title: 'Capture Rhyhorn na Safari Zone',
        description:
          'Encontrado na grama alta do centro e das Áreas 1–3 (20%). Evolui para Rhydon no Nv. 42.',
      },
      {
        id: 'c7-s2-c',
        title: 'Capture Chansey na Safari Zone',
        description:
          'Encontro raro (4%) na Área 2 e no Centro — jogue Safari Balls direto para tentar garantir.',
      },
      {
        id: 'c7-s2-d',
        title: 'Capture Kangaskhan na Safari Zone',
        description:
          'Encontro raro (4%) nas Áreas 1 e 3, especialmente no caminho da Secret House.',
      },
      {
        id: 'c7-s2-e',
        title: 'Capture Tauros na Safari Zone',
        description:
          'Encontro raro (4%) nas Áreas 2 e 3 — excelente atacante físico para a Liga.',
      },
      {
        id: 'c7-s2-f',
        title: 'Capture Scyther na Safari Zone',
        description:
          'Exclusivo de FireRed (pode ser capturado na Safari Zone ou comprado no Game Corner de Celadon).',
      },
      {
        id: 'c7-s2-g',
        title: 'Capture Psyduck usando Surf na Safari Zone',
        description:
          'Exclusivo de FireRed — evolua para Golduck (Nv. 33) para usar na troca por Lickitung na Rota 18.',
      },
      {
        id: 'c7-s2b',
        title: 'Pesque Dratini com a Super Rod nos lagos da Safari Zone',
        description:
          'Use a Super Rod dentro da Safari Zone para pescar Dratini facilmente sem gastar fichas no Game Corner.',
      },
      {
        id: 'c7-s3',
        title: 'Troque Poliwhirl por Jynx em Cerulean City',
        description:
          'Voe até Cerulean City e entregue um Poliwhirl na casa ao lado do Centro Pokémon ("Trying Not to Jynx Myself").',
        achievementIds: ['ach-trade-jynx'],
      },
      {
        id: 'c7-s3b',
        title: 'Troque Golduck por Lickitung na guarita da Rota 18',
        description:
          'A oeste de Fuchsia, suba ao 2º andar da guarita da Rota 18 e troque Golduck por Lickitung ("Long Lick of the Tongue").',
        achievementIds: ['ach-trade-lickitung'],
      },
      {
        id: 'c7-s4',
        title: 'Derrote Koga e conquiste a Soul Badge',
        description:
          'Navegue pelas paredes invisíveis no ginásio de Fuchsia e vença Koga pela Soul Badge ("The Poisonous Ninja Master!").',
        achievementIds: ['ach-koga'],
      },
      {
        id: 'c7-s4-challenge',
        title: 'Desafio: Derrote Koga no modo Set (≤ 4 Pokémon, Nv ≤ 43)',
        description:
          'Para a conquista extra "Don\'t Get Poisoned", ative Battle Style = SET em Options e vença Koga com no máximo 4 Pokémon até o nível 43.',
        isMissable: true,
        missableNote: 'PERDÍVEL: se vencer Koga fora das regras (modo Switch, mais de 4 Pokémon ou acima do Nv. 43), esta conquista é perdida neste save.',
        achievementIds: ['ach-koga-challenge'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 124,
        name: 'Jynx',
        types: ['Ice', 'Psychic'],
        location: 'Casa em Cerulean City',
        method: 'Troca no Jogo',
        levelRange: 'Mesmo nível do Poliwhirl',
        rate: '100% (Por Poliwhirl)',
        beginnerTip: 'Libera a conquista "Trying Not to Jynx Myself" e destrói Lance na Liga com Ice Punch/Ice Beam!',
        priority: 'essencial',
      },
      {
        pokemonId: 108,
        name: 'Lickitung',
        types: ['Normal'],
        location: 'Portão da Rota 18 (2º andar)',
        method: 'Troca no Jogo',
        levelRange: 'Mesmo nível do Golduck',
        rate: '100% (Por Golduck)',
        beginnerTip: 'Única forma de obter Lickitung! Libera a conquista "Long Lick of the Tongue".',
        priority: 'essencial',
      },
      {
        pokemonId: 102,
        name: 'Exeggcute',
        types: ['Grass', 'Psychic'],
        location: 'Safari Zone (Todas as áreas)',
        method: 'Grama Alta',
        levelRange: 'Nv. 23–27',
        rate: '20%',
        beginnerTip: 'Exclusivo da Safari Zone; evolui para Exeggutor com Leaf Stone.',
        priority: 'recomendado',
      },
      {
        pokemonId: 111,
        name: 'Rhyhorn',
        types: ['Ground', 'Rock'],
        location: 'Safari Zone (Centro / Áreas 1–3)',
        method: 'Grama Alta',
        levelRange: 'Nv. 20–26',
        rate: '20%',
        beginnerTip: 'Capture para evoluir até Rhydon (Nv. 42).',
        priority: 'recomendado',
      },
      {
        pokemonId: 113,
        name: 'Chansey',
        types: ['Normal'],
        location: 'Safari Zone (Área 2 / Centro)',
        method: 'Grama Alta',
        levelRange: 'Nv. 23–26',
        rate: '4%',
        beginnerTip: 'Difícil de capturar: jogue Safari Balls direto! Evolui para Blissey no pós-game (amizade).',
        priority: 'raro',
      },
      {
        pokemonId: 115,
        name: 'Kangaskhan',
        types: ['Normal'],
        location: 'Safari Zone (Área 1 / Área 3)',
        method: 'Grama Alta',
        levelRange: 'Nv. 25–28',
        rate: '4%',
        beginnerTip: 'Procure na Área 3 a caminho da Secret House do Surf.',
        priority: 'raro',
      },
      {
        pokemonId: 128,
        name: 'Tauros',
        types: ['Normal'],
        location: 'Safari Zone (Áreas 2 e 3)',
        method: 'Grama Alta',
        levelRange: 'Nv. 25–28',
        rate: '4%',
        beginnerTip: 'Atacante físico velocíssimo para a Liga e Pokédex.',
        priority: 'raro',
      },
      {
        pokemonId: 54,
        name: 'Psyduck',
        types: ['Water'],
        location: 'Safari Zone / Kanto (Surf)',
        method: 'Surf',
        levelRange: 'Nv. 20–40',
        rate: '100% Surf (FR)',
        beginnerTip: 'Exclusivo de FireRed! Evolui para Golduck no Nv. 33 (necessário para a troca do Lickitung).',
        priority: 'recomendado',
      },
      {
        pokemonId: 147,
        name: 'Dratini',
        types: ['Dragon'],
        location: 'Safari Zone (Lagos)',
        method: 'Super Rod',
        levelRange: 'Nv. 15–25',
        rate: '15%',
        beginnerTip: 'Na água da Safari com Super Rod é bem mais barato que o Game Corner!',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Koga',
      city: 'Fuchsia City',
      badgeName: 'Soul Badge (Insígnia da Alma)',
      specialty: 'Poison',
      recommendedLevel: 43,
      acePokemon: 'Weezing (Nv. 43)',
      teamPokemon: [
        {
          pokemonId: 109,
          name: 'Koffing',
          level: 37,
          types: ['Poison'],
          moves: 'Sludge · Smokescreen · Selfdestruct',
          tip: 'Tem Levitate (imune a Terra!) — use golpes Psíquicos ou especiais fortes para derrubar antes do Selfdestruct.',
        },
        {
          pokemonId: 89,
          name: 'Muk',
          level: 39,
          types: ['Poison'],
          moves: 'Sludge · Minimize · Acid Armor',
          tip: 'Se usar Minimize fica difícil de acertar; ataque com Psychic ou Earthquake no primeiro turno.',
        },
        {
          pokemonId: 109,
          name: 'Koffing',
          level: 37,
          types: ['Poison'],
          moves: 'Sludge · Toxic · Selfdestruct',
          tip: 'Segundo Koffing da equipe: finalize em 1 golpe Psíquico para não levar Toxic.',
        },
        {
          pokemonId: 110,
          name: 'Weezing',
          level: 43,
          types: ['Poison'],
          moves: 'Sludge · Toxic · Selfdestruct',
          tip: 'Muito resistente fisicamente e imune a Terra por Levitate! Psychic de Kadabra/Alakazam/Mr. Mime resolve rápido.',
        },
      ],
      beginnerCounters: ['Kadabra / Alakazam / Hypno / Mr. Mime', 'Dugtrio / Sandslash', 'Snorlax contra status'],
      tactic:
        'Para a conquista "Don’t Get Poisoned", ative Battle Style = SET e vença com ≤ 4 Pokémon até Nv. 43. Cuidado com Selfdestruct do Weezing!',
    },
    relatedAchievementIds: [
      'ach-trade-jynx',
      'ach-trade-lickitung',
      'ach-koga',
      'ach-koga-challenge',
    ],
  },
  {
    id: 'cap-08',
    number: '08',
    title: '6º Ginásio: Saffron',
    regionArea: 'Saffron City',
    recommendedLevelRange: 'Nv. 38 – 44',
    summary:
      'Entregue o Tea na guarita para entrar em Saffron City, vença o Mestre do Fighting Dojo ("Karate Master"), liberte a Silph Co. (vencendo o Rival, pegando Lapras e a Master Ball) e derrote Sabrina.',
    beginnerNote:
      'A Silph Co. concentra 4 conquistas de uma vez: derrotar o Mestre do Dojo ao lado, vencer o Rival no 7F ("Don’t Sweat It!"), pegar o Lapras ("The Transporter") e expulsar Giovanni no 11F ("Master of Silph Co.")!',
    missableAlerts: [
      'A escolha entre Hitmonlee e Hitmonchan no Fighting Dojo é única por save — você pode conseguir o outro depois cruzando com Ditto na Ilha 4.',
      'DESAFIO SET MODE ("Her Psychic Powers Are Not Strong Enough"): Vença Sabrina no modo Set com ≤ 4 Pokémon até o Nv. 43!',
    ],
    steps: [
      {
        id: 'c8-s1a',
        title: 'Entregue o Tea a um guarda para liberar Saffron City',
        description:
          'Fale com o guarda de qualquer uma das 4 guaritas ao redor de Saffron carregando o Tea da Celadon Mansion.',
      },
      {
        id: 'c8-s1',
        title: 'Vença o Fighting Dojo e escolha Hitmonlee ou Hitmonchan',
        description:
          'Derrote o Mestre ("Karate Master") no prédio à esquerda do ginásio para escolher um dos dois Lutadores.',
        isMissable: true,
        missableNote: 'Escolha única de presente por save (o outro só via Breed no pós-game).',
        achievementIds: ['ach-karate-master'],
      },
      {
        id: 'c8-s2a',
        title: 'Pegue a Card Key no 5º andar da Silph Co.',
        description:
          'Use o teletransporte no corredor sul do 5F, dê a volta pelo Rocket e pegue a Card Key para abrir todas as portas trancadas.',
      },
      {
        id: 'c8-s2',
        title: 'Derrote seu Rival no 7º andar da Silph Co.',
        description:
          'Use o teleporte no 3F (canto esquerdo) para chegar diretamente à sala do seu Rival no 7F ("Don’t Sweat It!").',
        achievementIds: ['ach-saffron-rival'],
      },
      {
        id: 'c8-s2b',
        title: 'Receba o Lapras Nv. 25 na mesma sala do 7º andar',
        description:
          'Logo após vencer seu Rival, converse com o funcionário da Silph Co. na sala para ganhar Lapras ("The Transporter").',
        achievementIds: ['ach-lapras'],
      },
      {
        id: 'c8-s3',
        title: 'Derrote Giovanni no 11F da Silph Co.',
        description:
          'Pegue o teleporte na sala do Lapras para chegar ao 11F e expulse Giovanni ("Master of Silph Co.").',
        achievementIds: ['ach-silph-co'],
      },
      {
        id: 'c8-s3-b',
        title: 'Receba a Master Ball com o presidente da Silph Co.',
        description:
          'Logo após vencer Giovanni no 11F, fale com o presidente na mesma sala para ganhar a única Master Ball do jogo.',
        isMissable: true,
        missableNote: 'Guarde a Master Ball para o Cão Lendário errante no pós-game!',
      },
      {
        id: 'c8-s4',
        title: 'Derrote Sabrina e conquiste a Marsh Badge',
        description:
          'Use golpes Físicos fortes para vencer Sabrina no ginásio de Saffron pela Marsh Badge ("The Mistress of Psychic Pokemon!").',
        achievementIds: ['ach-sabrina'],
      },
      {
        id: 'c8-s4-challenge',
        title: 'Desafio: Derrote Sabrina no modo Set (≤ 4 Pokémon, Nv ≤ 43)',
        description:
          'Para a conquista extra "Her Psychic Powers Are Not Strong Enough", ative Battle Style = SET em Options e vença Sabrina com no máximo 4 Pokémon até o nível 43.',
        isMissable: true,
        missableNote: 'PERDÍVEL: se vencer Sabrina fora das regras (modo Switch, mais de 4 Pokémon ou acima do Nv. 43), esta conquista é perdida neste save.',
        achievementIds: ['ach-sabrina-challenge'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 131,
        name: 'Lapras',
        types: ['Water', 'Ice'],
        location: 'Silph Co. 7F',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 25',
        rate: '100% (Único)',
        beginnerTip: 'Libera a conquista "The Transporter". Um dos melhores Pokémon contra a Elite Four!',
        priority: 'essencial',
      },
      {
        pokemonId: 106,
        name: 'Hitmonlee',
        types: ['Fighting'],
        location: 'Saffron Fighting Dojo',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 25',
        rate: 'Escolha única',
        beginnerTip: 'Ou escolha Hitmonchan (#107). Você poderá gerar Tyrogue com Ditto no pós-game.',
        priority: 'essencial',
      },
      {
        pokemonId: 107,
        name: 'Hitmonchan',
        types: ['Fighting'],
        location: 'Saffron Fighting Dojo',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 25',
        rate: 'Escolha alternativa',
        beginnerTip: 'Alternativa ao Hitmonlee caso prefira os socos elementais.',
        priority: 'raro',
      },
    ],
    gymStrategy: {
      leader: 'Sabrina',
      city: 'Saffron City',
      badgeName: 'Marsh Badge (Insígnia do Pântano)',
      specialty: 'Psychic',
      recommendedLevel: 43,
      acePokemon: 'Alakazam (Nv. 43)',
      teamPokemon: [
        {
          pokemonId: 64,
          name: 'Kadabra',
          level: 38,
          types: ['Psychic'],
          moves: 'Psybeam · Reflect · Recover',
          tip: 'Defesa física baixíssima! Ataque com golpes físicos normais ou Bite/Shadow Ball.',
        },
        {
          pokemonId: 122,
          name: 'Mr. Mime',
          level: 37,
          types: ['Psychic'],
          moves: 'Psychic · Barrier · Baton Pass',
          tip: 'Use Shadow Ball (Snorlax) ou golpes físicos antes que passe Barrier adiante.',
        },
        {
          pokemonId: 49,
          name: 'Venomoth',
          level: 38,
          types: ['Bug', 'Poison'],
          moves: 'Psybeam · Leech Life · Supersonic',
          tip: 'Único membro não-Psíquico — cai rápido para Fogo, Voador, Pedra ou Psíquico.',
        },
        {
          pokemonId: 65,
          name: 'Alakazam',
          level: 43,
          types: ['Psychic'],
          moves: 'Psychic · Calm Mind · Recover',
          tip: 'Não deixe usar Calm Mind! Tanque com Snorlax (Shadow Ball) ou finalize com ExtremeSpeed/golpes físicos rápidos.',
        },
      ],
      beginnerCounters: ['Snorlax (Shadow Ball / Body Slam)', 'Gyarados / Jolteon (golpes físicos)', 'Arcanine (ExtremeSpeed / Bite)'],
      tactic:
        'Para a conquista "Her Psychic Powers Are Not Strong Enough", ative Battle Style = SET e vença com ≤ 4 Pokémon até Nv. 43 usando golpes físicos.',
    },
    relatedAchievementIds: [
      'ach-karate-master',
      'ach-saffron-rival',
      'ach-lapras',
      'ach-silph-co',
      'ach-sabrina',
      'ach-sabrina-challenge',
    ],
  },
  {
    id: 'cap-09',
    number: '09',
    title: '7º Ginásio: Cinnabar',
    regionArea: 'Rotas 19–21 → Seafoam Islands → Cinnabar Island',
    recommendedLevelRange: 'Nv. 44 – 48',
    summary:
      'Pegue o Old Amber em Pewter, surfe pelas Rotas 19–21 até Seafoam Islands (Articuno, Seel, Shellder), faça as 3 trocas de Cinnabar Lab (Seel, Tangela, Electrode), reviva seus fósseis, pegue a Secret Key na Pokémon Mansion (Koffing, Grimer) e derrote Blaine.',
    beginnerNote:
      'Em Cinnabar Island existe um laboratório cheio de conquistas fáceis: na sala da frente há 3 NPCs que fazem trocas (Ponyta→Seel, Venonat→Tangela, Raichu→Electrode) e na 3ª sala o cientista revive seu fóssil do Mt. Moon e o Old Amber!',
    missableAlerts: [
      'PERDÍVEL ("Frozen Solid"): Salve o jogo na frente de Articuno (Nv. 50) em Seafoam Islands antes de interagir!',
      'DESAFIO SET MODE ("When You’re Hot, You’re Hot"): Vença Blaine no modo Set com ≤ 4 Pokémon até Nv. 47!',
    ],
    steps: [
      {
        id: 'c9-s1',
        title: 'Pegue o Old Amber atrás do Museu de Pewter City',
        description:
          'Use HM01 Cut no arbusto ao lado direito do museu em Pewter e fale com o cientista ("An Extinct Flying Type").',
        achievementIds: ['ach-old-amber'],
      },
      {
        id: 'c9-s2a',
        title: 'Capture Tentacool usando Surf nas Rotas 19–21',
        description:
          'Muito comum (95%) ao surfar ao sul de Fuchsia ou de Pallet Town; evolui para Tentacruel no Nv. 30.',
      },
      {
        id: 'c9-s2a-b',
        title: 'Capture Seel nas Seafoam Islands',
        description:
          'Encontrado facilmente nos túneis gelados das Seafoam Islands a caminho de Articuno.',
      },
      {
        id: 'c9-s2a-c',
        title: 'Pesque Shellder com a Super Rod',
        description:
          'Exclusivo de FireRed — pesque em Seafoam, Cinnabar ou Vermilion e evolua com Water Stone.',
      },
      {
        id: 'c9-s2',
        title: 'Capture Articuno (Nv. 50) no fundo das Seafoam Islands',
        description:
          'Empurre as pedras nos buracos com Strength para parar a correnteza, salve na frente de Articuno e capture-o ("Frozen Solid").',
        isMissable: true,
        missableNote: 'Encontro único lendário — salve antes de interagir!',
        achievementIds: ['ach-articuno'],
      },
      {
        id: 'c9-s3a',
        title: 'Reviva o Old Amber (Aerodactyl) no Cinnabar Lab',
        description:
          'Entregue o Old Amber ao cientista na 3ª sala do laboratório de Cinnabar e saia/entre para receber Aerodactyl.',
      },
      {
        id: 'c9-s3a-b',
        title: 'Reviva o Helix ou Dome Fossil no Cinnabar Lab',
        description:
          'Entregue o fóssil escolhido no Mt. Moon ao mesmo cientista na 3ª sala para reviver Omanyte ou Kabuto.',
      },
      {
        id: 'c9-s3',
        title: 'Troque Ponyta por Seel no Cinnabar Lab',
        description:
          'Na 1ª sala do laboratório, troque uma Ponyta (capturada no Mt. Ember/Ilha 1) pelo Seel.',
        achievementIds: ['ach-trade-seel'],
      },
      {
        id: 'c9-s3-b',
        title: 'Troque Venonat por Tangela no Cinnabar Lab',
        description:
          'Na 1ª sala do laboratório, troque seu Venonat sobressalente pela Tangela ("Tangled Mess").',
        achievementIds: ['ach-trade-tangela'],
      },
      {
        id: 'c9-s3-c',
        title: 'Troque Raichu por Electrode no Cinnabar Lab',
        description:
          'Na 1ª sala do laboratório, troque um Raichu pelo Electrode para liberar a conquista correspondente.',
        achievementIds: ['ach-trade-electrode'],
      },
      {
        id: 'c9-s4a',
        title: 'Capture Koffing na Pokémon Mansion',
        description:
          'Explore os salões em ruínas de Cinnabar Island — único local selvagem de Koffing e Weezing em Kanto.',
      },
      {
        id: 'c9-s4a-b',
        title: 'Capture Grimer na Pokémon Mansion',
        description:
          'Capture Grimer nos salões da mansão em Cinnabar (ou surfando na lagoa de Celadon City).',
      },
      {
        id: 'c9-s4b',
        title: 'Pegue a Secret Key no porão da Pokémon Mansion',
        description:
          'Ative as alavancas nas estátuas para abrir as portas e colete a Secret Key no fim do subsolo para destrancar o ginásio.',
      },
      {
        id: 'c9-s4',
        title: 'Derrote Blaine e conquiste a Volcano Badge',
        description:
          'Use ataques de Água ou Terra para vencer Blaine em Cinnabar Island pela Volcano Badge ("The Hotheaded Quiz Master!").',
        achievementIds: ['ach-blaine'],
      },
      {
        id: 'c9-s4-challenge',
        title: 'Desafio: Derrote Blaine no modo Set (≤ 4 Pokémon, Nv ≤ 47)',
        description:
          'Para a conquista extra "When You\'re Hot, You\'re Hot", ative Battle Style = SET em Options e vença Blaine com no máximo 4 Pokémon até o nível 47.',
        isMissable: true,
        missableNote: 'PERDÍVEL: se vencer Blaine fora das regras (modo Switch, mais de 4 Pokémon ou acima do Nv. 47), esta conquista é perdida neste save.',
        achievementIds: ['ach-blaine-challenge'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 72,
        name: 'Tentacool',
        types: ['Water', 'Poison'],
        location: 'Rotas 19, 20 & 21',
        method: 'Surf',
        levelRange: 'Nv. 5–40',
        rate: '95%',
        beginnerTip: 'Muito comum no mar; evolui para Tentacruel no Nv. 30.',
        priority: 'recomendado',
      },
      {
        pokemonId: 86,
        name: 'Seel',
        types: ['Water'],
        location: 'Seafoam Islands / Troca em Cinnabar',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 28–34',
        rate: '50%',
        beginnerTip: 'Faça também a troca de Ponyta por Seel no Cinnabar Lab pela conquista oficial.',
        priority: 'recomendado',
      },
      {
        pokemonId: 90,
        name: 'Shellder',
        types: ['Water'],
        location: 'Vermilion, Seafoam & Cinnabar',
        method: 'Super Rod',
        levelRange: 'Nv. 15–25',
        rate: '40%',
        beginnerTip: 'Exclusivo de FireRed! Evolui para Cloyster com Water Stone.',
        priority: 'recomendado',
      },
      {
        pokemonId: 109,
        name: 'Koffing',
        types: ['Poison'],
        location: 'Pokémon Mansion (Cinnabar)',
        method: 'Interior / Prédio',
        levelRange: 'Nv. 28–34',
        rate: '30%',
        beginnerTip: 'Único local onde Koffing e Weezing aparecem selvagens em Kanto.',
        priority: 'recomendado',
      },
      {
        pokemonId: 88,
        name: 'Grimer',
        types: ['Poison'],
        location: 'Pokémon Mansion (Cinnabar)',
        method: 'Interior / Prédio',
        levelRange: 'Nv. 28–34',
        rate: '15%',
        beginnerTip: 'Capture na Pokémon Mansion ou surfando na água de Celadon City.',
        priority: 'recomendado',
      },
      {
        pokemonId: 114,
        name: 'Tangela',
        types: ['Grass'],
        location: 'Rota 21 (sul de Pallet) / Troca Cinnabar',
        method: 'Troca no Jogo',
        levelRange: 'Nv. 20–30',
        rate: '100% (ou Grama Rota 21)',
        beginnerTip: 'Troque um Venonat no Cinnabar Lab pela conquista "Tangled Mess" (ou capture na Rota 21).',
        priority: 'essencial',
      },
      {
        pokemonId: 144,
        name: 'Articuno',
        types: ['Ice', 'Flying'],
        location: 'Seafoam Islands B4F',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 50',
        rate: 'Encontro único',
        beginnerTip: 'Leve 30+ Ultra Balls, salve na frente e use Thunder Wave ou Sleep Powder.',
        priority: 'lendario',
      },
      {
        pokemonId: 142,
        name: 'Aerodactyl',
        types: ['Rock', 'Flying'],
        location: 'Cinnabar Lab (Old Amber)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 5',
        rate: '100% (Único)',
        beginnerTip: 'Pegue o Old Amber no Museu de Pewter cortando a árvore lateral.',
        priority: 'essencial',
      },
      {
        pokemonId: 138,
        name: 'Omanyte',
        types: ['Rock', 'Water'],
        location: 'Cinnabar Lab (Helix Fossil)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 5',
        rate: 'Escolha do Mt. Moon',
        beginnerTip: 'Ou reviva Kabuto (#140) caso tenha escolhido o Dome Fossil no Mt. Moon.',
        priority: 'recomendado',
      },
      {
        pokemonId: 140,
        name: 'Kabuto',
        types: ['Rock', 'Water'],
        location: 'Cinnabar Lab (Dome Fossil)',
        method: 'Presente / Fóssil',
        levelRange: 'Nv. 5',
        rate: 'Escolha alternativa',
        beginnerTip: 'Alternativa ao Omanyte caso tenha escolhido o Dome Fossil no Mt. Moon.',
        priority: 'raro',
      },
    ],
    gymStrategy: {
      leader: 'Blaine',
      city: 'Cinnabar Island',
      badgeName: 'Volcano Badge (Insígnia do Vulcão)',
      specialty: 'Fire',
      recommendedLevel: 47,
      acePokemon: 'Arcanine (Nv. 47)',
      teamPokemon: [
        {
          pokemonId: 58,
          name: 'Growlithe',
          level: 42,
          types: ['Fire'],
          moves: 'Fire Blast · Take Down · Bite',
          tip: 'Fácil de derrotar com Surf ou Earthquake.',
        },
        {
          pokemonId: 77,
          name: 'Ponyta',
          level: 40,
          types: ['Fire'],
          moves: 'Fire Blast · Stomp · Fire Spin',
          tip: 'Qualquer golpe forte de Água ou Terra elimina em 1 turno.',
        },
        {
          pokemonId: 78,
          name: 'Rapidash',
          level: 42,
          types: ['Fire'],
          moves: 'Fire Blast · Stomp · Bounce',
          tip: 'Bem rápida; evite usar Pokémon lentos de Pedra sem resistência especial contra Fire Blast.',
        },
        {
          pokemonId: 59,
          name: 'Arcanine',
          level: 47,
          types: ['Fire'],
          moves: 'Fire Blast · ExtremeSpeed · Take Down',
          tip: 'Tem Intimidate (reduz Attack) e ExtremeSpeed prioritário — use Surf especial com Blastoise, Lapras ou Vaporeon!',
        },
      ],
      beginnerCounters: ['Blastoise / Vaporeon / Lapras (Surf)', 'Dugtrio / Nidoking / Rhydon (Earthquake / Dig)'],
      tactic:
        'Para a conquista "When You’re Hot, You’re Hot", ative Battle Style = SET e vença com ≤ 4 Pokémon até Nv. 47.',
    },
    relatedAchievementIds: [
      'ach-old-amber',
      'ach-trade-seel',
      'ach-trade-tangela',
      'ach-trade-electrode',
      'ach-articuno',
      'ach-blaine',
      'ach-blaine-challenge',
    ],
  },
  {
    id: 'cap-10',
    number: '10',
    title: '8º Ginásio: Viridian',
    regionArea: 'One, Two & Three Island → Viridian City',
    recommendedLevelRange: 'Nv. 46 – 52',
    summary:
      'Viaje com Bill para as Ilhas Sevii 1–3, resgate Lostelle na Berry Forest ("No Tears, Only Dreams."), suba o Mt. Ember para capturar Ponyta e Moltres e retorne a Kanto para conquistar a 8ª insígnia contra Giovanni.',
    beginnerNote:
      'No Mt. Ember (Ilha 1) você também captura Ponyta (reserve uma extra para trocar por Seel em Cinnabar!). Em LeafGreen, a base do Mt. Ember também abriga o exclusivo Magmar. Não esqueça de conversar com o idoso nas fontes termais (Ember Spa) para pegar o HM06 Rock Smash.',
    missableAlerts: [
      'PERDÍVEL ("Moltres"): Salve na frente de Moltres (Nv. 50) no topo do Mt. Ember antes de iniciar a batalha!',
      'DESAFIO SET MODE ("Well Grounded"): Mude para Battle Style = SET e vença Giovanni com ≤ 5 Pokémon até Nv. 50!',
    ],
    steps: [
      {
        id: 'c10-s1',
        title: 'Viaje com Bill para a Ilha 1 (Tri-Pass)',
        description:
          'Saindo do ginásio de Blaine, aceite o convite de Bill e receba o Tri-Pass para navegar entre as Ilhas 1, 2 e 3.',
      },
      {
        id: 'c10-s1-b',
        title: 'Pegue o Meteorite com Celio na Ilha 1',
        description:
          'No Centro Pokémon da Ilha 1, converse com Celio ao lado da máquina grande para receber o Meteorite.',
      },
      {
        id: 'c10-s2a',
        title: 'Vença os motoqueiros na praça da Ilha 3',
        description:
          'Expulse a gangue de motoqueiros na entrada da Three Island para liberar o caminho até a Berry Forest.',
      },
      {
        id: 'c10-s2a-b',
        title: 'Capture Hypno na Berry Forest (Ilha 3)',
        description:
          'Procure na grama da Berry Forest (10%) antes da clareira final para registrar Hypno diretamente.',
      },
      {
        id: 'c10-s2',
        title: 'Resgate Lostelle na Berry Forest (Ilha 3)',
        description:
          'Enfrente o Hypno da história no fundo da floresta ("No Tears, Only Dreams.") para resgatar Lostelle.',
        achievementIds: ['ach-lostelle'],
      },
      {
        id: 'c10-s2-b',
        title: 'Entregue o Meteorite no Game Corner da Ilha 2',
        description:
          'Volte à Ilha 2, entregue o Meteorite ao pai de Lostelle no Game Corner e receba uma Moon Stone.',
      },
      {
        id: 'c10-s3a',
        title: 'Pegue o HM06 Rock Smash no Ember Spa (Ilha 1)',
        description:
          'Suba a Kindle Road na Ilha 1, entre nas fontes termais e converse com o idoso próximo à parede norte.',
      },
      {
        id: 'c10-s3a-b',
        title: 'Capture 2 Ponyta na Kindle Road / Mt. Ember',
        description:
          'Reserve uma Ponyta para evoluir em Rapidash (Nv. 40) e outra extra para trocar por Seel no Cinnabar Lab.',
      },
      {
        id: 'c10-s3',
        title: 'Suba o Mt. Ember, salve antes e capture Moltres (Nv. 50)',
        description:
          'Use Strength e Rock Smash até o cume do Mt. Ember, salve o jogo e capture o pássaro lendário de Fogo.',
        isMissable: true,
        missableNote: 'Lendário único — salve antes!',
        achievementIds: ['ach-moltres'],
      },
      {
        id: 'c10-s4',
        title: 'Retorne a Viridian City e derrote Giovanni pela Earth Badge',
        description:
          'Voe para Viridian City e derrote Giovanni no 8º ginásio pela Earth Badge ("The Self-Proclaimed Strongest Trainer!").',
        achievementIds: ['ach-giovanni'],
      },
      {
        id: 'c10-s4-challenge',
        title: 'Desafio: Derrote Giovanni no modo Set (≤ 5 Pokémon, Nv ≤ 50)',
        description:
          'Para a conquista extra "Well Grounded", ative Battle Style = SET em Options e vença Giovanni com no máximo 5 Pokémon até o nível 50.',
        isMissable: true,
        missableNote: 'PERDÍVEL: se vencer Giovanni fora das regras (modo Switch, mais de 5 Pokémon ou acima do Nv. 50), esta conquista é perdida neste save.',
        achievementIds: ['ach-giovanni-challenge'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 146,
        name: 'Moltres',
        types: ['Fire', 'Flying'],
        location: 'Mt. Ember Summit (Ilha 1)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 50',
        rate: 'Encontro único',
        beginnerTip: 'Moltres foi movido da Victory Road para o Mt. Ember em FireRed/LeafGreen!',
        priority: 'lendario',
      },
      {
        pokemonId: 77,
        name: 'Ponyta',
        types: ['Fire'],
        location: 'Mt. Ember / Kindle Road (Ilha 1)',
        method: 'Grama Alta',
        levelRange: 'Nv. 31–37',
        rate: '30%',
        beginnerTip: 'Capture 2: uma para evoluir em Rapidash (Nv. 40) e outra para a troca por Seel em Cinnabar!',
        priority: 'essencial',
      },
      {
        pokemonId: 97,
        name: 'Hypno',
        types: ['Psychic'],
        location: 'Berry Forest (Ilha 3)',
        method: 'Grama Alta',
        levelRange: 'Nv. 30–37',
        rate: '10%',
        beginnerTip: 'Aparece na grama da Berry Forest além do encontro da história com Lostelle.',
        priority: 'recomendado',
      },
    ],
    gymStrategy: {
      leader: 'Giovanni',
      city: 'Viridian City',
      badgeName: 'Earth Badge (Insígnia da Terra)',
      specialty: 'Ground',
      recommendedLevel: 50,
      acePokemon: 'Rhyhorn (Nv. 45/50) & Nidoking',
      teamPokemon: [
        {
          pokemonId: 111,
          name: 'Rhyhorn',
          level: 45,
          types: ['Ground', 'Rock'],
          moves: 'Earthquake · Rock Blast · Scary Face',
          tip: 'Fraco 4x contra Água e Planta! Surf ou Razor Leaf derruba imediatamente.',
        },
        {
          pokemonId: 51,
          name: 'Dugtrio',
          level: 42,
          types: ['Ground'],
          moves: 'Earthquake · Slash · Sand-Attack',
          tip: 'Muito rápido, mas frágil — um Surf ou Ice Beam resolve antes que use Sand-Attack.',
        },
        {
          pokemonId: 31,
          name: 'Nidoqueen',
          level: 44,
          types: ['Poison', 'Ground'],
          moves: 'Earthquake · Body Slam · Double Kick',
          tip: 'Veneno/Terra toma 2x de Água, Gelo, Terra e Psíquico.',
        },
        {
          pokemonId: 34,
          name: 'Nidoking',
          level: 45,
          types: ['Poison', 'Ground'],
          moves: 'Earthquake · Megahorn · Thrash',
          tip: 'Cuidado com Megahorn se usar Alakazam ou Venusaur! Prefira Surf ou Ice Beam.',
        },
        {
          pokemonId: 111,
          name: 'Rhyhorn',
          level: 50,
          types: ['Ground', 'Rock'],
          moves: 'Earthquake · Rock Blast · Take Down',
          tip: 'Mesma fraqueza 4x a Água/Planta do primeiro Rhyhorn — finalize com Surf.',
        },
      ],
      beginnerCounters: ['Blastoise / Lapras / Vaporeon (Surf)', 'Venusaur (Razor Leaf)', 'Alakazam (Psychic nos Nidos)'],
      tactic:
        'Para a conquista "Well Grounded", ative Battle Style = SET e vença com ≤ 5 Pokémon até Nv. 50.',
    },
    relatedAchievementIds: [
      'ach-lostelle',
      'ach-moltres',
      'ach-giovanni',
      'ach-giovanni-challenge',
    ],
  },
  {
    id: 'cap-11',
    number: '11',
    title: 'Liga Pokémon (Elite 4)',
    regionArea: 'Rota 10 → Rota 22–23 → Indigo Plateau',
    recommendedLevelRange: 'Nv. 52 – 60',
    summary:
      'Navegue com Surf até a Power Plant para capturar Magnemite, Electabuzz e Zapdos (Nv. 50), vença seu Rival na Rota 22 ("A Warm-Up!"), atravesse a Victory Road e conquiste o Hall of Fame contra a Elite Four.',
    beginnerNote:
      'Atenção à conquista "Solo Mastery": derrotar a Elite Four (Round 1) usando apenas 1 Pokémon na party vale 25 pontos! Você pode tentar depois após terminar o jogo caso não tenha liberado o Round 2 ainda — mas lembre-se que após entregar Ruby e Sapphire a Celio, a Liga muda para o Round 2 para sempre!',
    missableAlerts: [
      'PERDÍVEL ("Zapped"): Salve na frente de Zapdos (Nv. 50) no fundo da Power Plant antes de interagir!',
      'PERDÍVEL ("Solo Mastery"): Conclua a Elite Four com apenas 1 Pokémon na equipe ANTES de restaurar a máquina de Celio (pois depois a Liga vira Round 2 permanentemente!).',
    ],
    steps: [
      {
        id: 'c11-s1a',
        title: 'Capture Magnemite na Power Plant',
        description:
          'Use Surf ao lado do Centro Pokémon da Rota 10 para entrar na usina e capturar Magnemite (35%).',
      },
      {
        id: 'c11-s1a-b',
        title: 'Capture Magneton na Power Plant',
        description:
          'Capture Magneton (10%) dentro da Power Plant para poupar evolução na Pokédex.',
      },
      {
        id: 'c11-s1a-c',
        title: 'Capture Electabuzz na Power Plant',
        description:
          'Exclusivo de FireRed (5%) dentro da Power Plant — em LeafGreen o exclusivo equivalente é Magmar no Mt. Ember.',
      },
      {
        id: 'c11-s1',
        title: 'Salve antes e capture Zapdos (Nv. 50) na Power Plant',
        description:
          'No fim da usina, salve o jogo diante de Zapdos e capture-o pela conquista "Zapped".',
        isMissable: true,
        missableNote: 'Lendário único — salve antes da batalha!',
        achievementIds: ['ach-zapdos'],
      },
      {
        id: 'c11-s2',
        title: 'Vença a batalha na Rota 22 contra o Rival ("A Warm-Up!")',
        description:
          'Siga para o oeste de Viridian City, vença seu rival e mostre as 8 Insígnias nos portões da Rota 23.',
        achievementIds: ['ach-rival-league'],
      },
      {
        id: 'c11-s3',
        title: 'Atravesse a Victory Road usando Strength',
        description:
          'Empurre as pedras sobre os botões brancos no chão até alcançar o Centro Pokémon/Loja do Indigo Plateau.',
      },
      {
        id: 'c11-s4',
        title: 'Derrote a Elite Four e o Campeão ("The Real Champ I")',
        description:
          'Estoque Full Restores e Revives e enfrente Lorelei, Bruno, Agatha, Lance e seu Rival Campeão em sequência.',
        achievementIds: ['ach-champion'],
      },
      {
        id: 'c11-s4b',
        title: 'Vença a Elite Four Round 1 com apenas 1 Pokémon ("Solo Mastery")',
        description:
          'Conclua o desafio antes de entregar Ruby e Sapphire no pós-game, pois depois a Liga muda permanentemente para o Round 2!',
        isMissable: true,
        missableNote: 'Perdível após liberar a máquina do Celio (Round 2)!',
        achievementIds: ['ach-solo-e4-1'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 145,
        name: 'Zapdos',
        types: ['Electric', 'Flying'],
        location: 'Power Plant',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 50',
        rate: 'Encontro único',
        beginnerTip: 'Excelente contra Lorelei e o Campeão! Libera a conquista "Zapped".',
        priority: 'lendario',
      },
      {
        pokemonId: 81,
        name: 'Magnemite',
        types: ['Electric', 'Steel'],
        location: 'Power Plant',
        method: 'Interior / Prédio',
        levelRange: 'Nv. 22–26',
        rate: '35%',
        beginnerTip: 'Único local onde Magnemite e Magneton selvagens aparecem em Kanto.',
        priority: 'recomendado',
      },
      {
        pokemonId: 82,
        name: 'Magneton',
        types: ['Electric', 'Steel'],
        location: 'Power Plant & Cerulean Cave',
        method: 'Interior / Prédio',
        levelRange: 'Nv. 31–35',
        rate: '10%',
        beginnerTip: 'Capture direto aqui para economizar evolução.',
        priority: 'raro',
      },
      {
        pokemonId: 125,
        name: 'Electabuzz',
        types: ['Electric'],
        location: 'Power Plant',
        method: 'Interior / Prédio',
        levelRange: 'Nv. 32–35',
        rate: '5%',
        beginnerTip: 'Exclusivo de Pokémon FireRed! Não aparece em LeafGreen.',
        priority: 'raro',
      },
    ],
    gymStrategy: {
      leader: 'Elite Four + Campeão',
      city: 'Indigo Plateau',
      badgeName: 'Hall of Fame (Campeão de Kanto)',
      specialty: 'Misto (Ice / Fighting / Ghost / Dragon)',
      recommendedLevel: 55,
      acePokemon: 'Inicial do Rival (Nv. 63)',
      teamPokemon: [
        {
          pokemonId: 131,
          name: 'Lapras',
          level: 54,
          types: ['Water', 'Ice'],
          moves: 'Lorelei · Ice Beam · Surf · Confuse Ray',
          tip: 'Principal ameaça da Lorelei: use Thunderbolt (Zapdos/Jolteon/Raichu) ou Brick Break.',
        },
        {
          pokemonId: 68,
          name: 'Machamp',
          level: 56,
          types: ['Fighting'],
          moves: 'Bruno · Cross Chop · Rock Tomb',
          tip: 'Ás do Bruno: Psychic ou golpes Voadores eliminam rápido antes do Cross Chop.',
        },
        {
          pokemonId: 94,
          name: 'Gengar',
          level: 58,
          types: ['Ghost', 'Poison'],
          moves: 'Agatha · Shadow Ball · Sludge Bomb · Hypnosis',
          tip: 'Ás da Agatha: muito rápido, mas cai facilmente para Psychic ou Earthquake (não tem Levitate? Em Gen 3 TEM Levitate — use Psychic ou Snorlax!).',
        },
        {
          pokemonId: 149,
          name: 'Dragonite',
          level: 60,
          types: ['Dragon', 'Flying'],
          moves: 'Lance · Outrage · Hyper Beam · Safeguard',
          tip: 'Ás do Lance: fraqueza 4x a Gelo! Ice Beam de Lapras/Starmie/Vaporeon vence em 1 golpe.',
        },
        {
          pokemonId: 65,
          name: 'Alakazam',
          level: 57,
          types: ['Psychic'],
          moves: 'Campeão Rival · Psychic · Future Sight',
          tip: 'Na luta final contra o Rival, use ataques Físicos pesados (Snorlax/Gyarados) no Alakazam e guarde Elétrico/Gelo para Pidgeot/Gyarados/Inicial.',
        },
      ],
      beginnerCounters: ['Zapdos (Thunderbolt)', 'Lapras / Vaporeon (Surf + Ice Beam)', 'Alakazam / Kadabra (Psychic)', 'Snorlax (Shadow Ball / Body Slam)'],
      tactic:
        'Use Thunderbolt em Lorelei, Psychic em Bruno e Agatha, Ice Beam em Lance e gerencie as fraquezas contra o Rival. Para "Solo Mastery", vença com apenas 1 Pokémon (ex: Starmie/Zapdos Nv. 75+).',
    },
    relatedAchievementIds: [
      'ach-zapdos',
      'ach-rival-league',
      'ach-champion',
      'ach-solo-e4-1',
    ],
  },
  {
    id: 'cap-12',
    number: '12',
    title: 'Pós-Game: Sevii & Mewtwo',
    regionArea: 'Ilhas Sevii 4–7 → Cerulean Cave → Kanto',
    recommendedLevelRange: 'Nv. 55 – 85',
    summary:
      'Pegue a National Dex (60 espécies), ajude Lorelei na Ilha 4, resgate Selphy e invada o Rocket Warehouse na Ilha 5, explore as espécies de Johto nas Ilhas 4–7, capture Mewtwo e o Cão Lendário, vença os 4 modos da Trainer Tower, complete a revanche da Liga e registre todos os 170 obtíveis!',
    beginnerNote:
      'Nas Ilhas Sevii moram os Pokémon de Johto necessários para completar os 170 obtíveis nativamente ("Gotta Catch ‘em All"): Dunsparce, Slugma, Swinub, Corsola, Togepi, Sentret, Hoppip, Ledyba, Spinarak, Natu, Yanma, Wobbuffet, Heracross, Phanpy, Larvitar, Unown e os exclusivos de versão (Wooper/Marill, Murkrow/Misdreavus, Delibird/Sneasel, Qwilfish/Remoraid e Skarmory/Mantine)!',
    missableAlerts: [
      'CRÍTICO ("The Legendary Beasts"): Raikou (Squirtle) e Entei (Bulbasaur) possuem Roar — se usarem contra você, somem do save PARA SEMPRE! Use a Master Ball no Turno 1!',
      'Salve na frente de Mewtwo (Nv. 70) na Cerulean Cave antes de batalhar!',
    ],
    steps: [
      {
        id: 'c12-s1a',
        title: 'Registre 60 Pokémon e receba a National Dex com Prof. Oak',
        description:
          'Após vencer a Liga, fale com o Prof. Oak em Pallet Town tendo ao menos 60 capturas registradas na Pokédex.',
      },
      {
        id: 'c12-s1',
        title: 'Pegue a Ruby no túnel lateral do Mt. Ember (Ilha 1)',
        description:
          'Explore o novo túnel aberto pelos Rockets na base do Mt. Ember e colete a Ruby no subsolo.',
      },
      {
        id: 'c12-s1-b',
        title: 'Entregue a Ruby a Celio e receba o Rainbow Pass',
        description:
          'Leve a Ruby ao Centro Pokémon da Ilha 1 para liberar a navegação às Ilhas 4, 5, 6 e 7.',
      },
      {
        id: 'c12-s2a',
        title: 'Ilha 4: Ajude Lorelei na Icefall Cave',
        description:
          'Entre na caverna congelada da Ilha 4 e derrote os Rockets ao lado de Lorelei ("Helping Hand.").',
        achievementIds: ['ach-lorelei'],
      },
      {
        id: 'c12-s2a-b',
        title: 'Ilha 4: Capture Swinub na Icefall Cave',
        description:
          'Aproveite a visita à Icefall Cave para capturar Swinub (30%).',
      },
      {
        id: 'c12-s2a-c',
        title: 'Ilha 4: Capture Delibird na Icefall Cave',
        description:
          'Exclusivo de FireRed (10%) dentro da Icefall Cave — em LeafGreen o equivalente é Sneasel.',
      },
      {
        id: 'c12-s2a-d',
        title: 'Ilha 4: Capture Wooper (Surf) na Icefall Cave',
        description:
          'Exclusivo de FireRed (40%) surfando na Icefall Cave — em LeafGreen aparece Marill.',
      },
      {
        id: 'c12-s2b',
        title: 'Ilha 5: Pegue o Ovo de Togepi no Water Labyrinth',
        description:
          'Navegue a oeste da Ilha 5 levando 1 vaga no time e um Pokémon com alta amizade na liderança para ganhar o Ovo de Togepi.',
      },
      {
        id: 'c12-s2-a',
        title: 'Ilha 5: Capture Murkrow na Lost Cave',
        description:
          'Exclusivo de FireRed (10%) dentro da Lost Cave — em LeafGreen o equivalente é Misdreavus.',
      },
      {
        id: 'c12-s2',
        title: 'Ilha 5: Resgate Selphy no Resort Gorgeous',
        description:
          'Atravesse a Lost Cave ao norte do Water Labyrinth até o fundo para resgatar Selphy ("Resort Gorgeous.").',
        achievementIds: ['ach-selphy'],
      },
      {
        id: 'c12-s2c',
        title: 'Ilha 6: Pegue a Sapphire na Dotted Hole',
        description:
          'Use Cut na porta selada da Dotted Hole (Ruin Valley) e desça o puzzle para encontrar a Sapphire.',
      },
      {
        id: 'c12-s2c-b',
        title: 'Ilha 5: Feche o Rocket Warehouse e recupere a Sapphire',
        description:
          'Use a senha do cientista para invadir o depósito da Equipe Rocket na Ilha 5 e recuperar a pedra roubada.',
        achievementIds: ['ach-warehouse'],
      },
      {
        id: 'c12-s2c-c',
        title: 'Entregue a Sapphire a Celio na Ilha 1',
        description:
          'Finalize a restauração da máquina de trocas de Celio (atenção: isso muda a Liga para o Round 2 para sempre!).',
      },
      {
        id: 'c12-s3a',
        title: 'Ilha 6: Capture Heracross no Pattern Bush',
        description:
          'Procure nos gramados do Pattern Bush (10%) na Ilha 6 — um dos melhores Inseto/Lutador de Johto.',
      },
      {
        id: 'c12-s3a-b',
        title: 'Ilha 7: Capture Larvitar no Sevault Canyon',
        description:
          'Encontro raro (5%) no Sevault Canyon — evolui para Tyranitar no Nv. 55.',
      },
      {
        id: 'c12-s3a-c',
        title: 'Ilha 7: Capture Skarmory no Sevault Canyon',
        description:
          'Exclusivo de FireRed (5%) no Sevault Canyon — em LeafGreen o equivalente é Mantine.',
      },
      {
        id: 'c12-s3a-d',
        title: 'Ilha 7: Resolva a Tanoby Key e capture Unown',
        description:
          'Empurre as pedras na Tanoby Key (Sevault Canyon) e capture um Unown nas Tanoby Chambers ao sul.',
      },
      {
        id: 'c12-s3',
        title: 'Trainer Tower (Ilha 7): Vença o modo Single',
        description:
          'Complete os 8 andares da Trainer Tower no desafio Single.',
        achievementIds: ['ach-tower-single'],
      },
      {
        id: 'c12-s3-b',
        title: 'Trainer Tower (Ilha 7): Vença o modo Double',
        description:
          'Complete os 8 andares da Trainer Tower no desafio Double.',
        achievementIds: ['ach-tower-double'],
      },
      {
        id: 'c12-s3-c',
        title: 'Trainer Tower (Ilha 7): Vença o modo Knockout',
        description:
          'Complete os 8 andares da Trainer Tower no desafio Knockout.',
        achievementIds: ['ach-tower-knockout'],
      },
      {
        id: 'c12-s3-d',
        title: 'Trainer Tower (Ilha 7): Vença o modo Mixed',
        description:
          'Complete os 8 andares da Trainer Tower no desafio Mixed.',
        achievementIds: ['ach-tower-mixed'],
      },
      {
        id: 'c12-s4a',
        title: 'Capture Mewtwo (Nv. 70) na Cerulean Cave',
        description:
          'Entre na caverna em Cerulean, salve diante de Mewtwo no subsolo B1F e capture-o ("Psyched!").',
        isMissable: true,
        missableNote: 'Encontro único lendário — salve antes!',
        achievementIds: ['ach-mewtwo'],
      },
      {
        id: 'c12-s4',
        title: 'Capture o Cão Lendário errante com a Master Ball',
        description:
          'Encontre Raikou, Entei ou Suicune nos gramados de Kanto e use a Master Ball imediatamente no Turno 1 ("The Legendary Beasts").',
        isMissable: true,
        missableNote: 'Master Ball obrigatória no Turno 1 para evitar que Raikou/Entei usem Roar e sumam para sempre!',
        achievementIds: ['ach-roaming-beast'],
      },
      {
        id: 'c12-s5a',
        title: 'Vença a Revanche da Liga (Round 2 Normal)',
        description:
          'Derrote a Elite Four e o Campeão aprimorados após entregar Ruby e Sapphire ("The Real Champ II").',
        achievementIds: ['ach-champion-2'],
      },
      {
        id: 'c12-s5a-b',
        title: 'Vença a Revanche da Liga com 1 Pokémon (Solo Round 2)',
        description:
          'Repita a revanche da Elite Four usando apenas 1 Pokémon na equipe ("The True Solo Master").',
        achievementIds: ['ach-solo-e4-2'],
      },
      {
        id: 'c12-s5',
        title: 'Use o Day Care da Ilha 4 + Ditto para completar 170 na Pokédex',
        description:
          'Gere ovos das linhas evolutivas que faltam (iniciais, fósseis, Hitmons e bebês) até atingir todos os 170 obtíveis.',
        achievementIds: ['ach-pokedex-170'],
      },
    ],
    keyEncounters: [
      {
        pokemonId: 150,
        name: 'Mewtwo',
        types: ['Psychic'],
        location: 'Cerulean Cave B1F',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 70',
        rate: 'Encontro único',
        beginnerTip: 'Mewtwo usa Recover! Paralyze ou Sleep + Timer Balls (vendidas na Ilha 2) funcionam muito bem.',
        priority: 'lendario',
      },
      {
        pokemonId: 243,
        name: 'Raikou / Entei / Suicune',
        types: ['Electric', 'Fire', 'Water'],
        location: 'Gramados de Kanto (Aleatório)',
        method: 'Estático / Lendário',
        levelRange: 'Nv. 50',
        rate: 'Errante (Depende do inicial)',
        beginnerTip: 'Squirtle → Raikou | Bulbasaur → Entei | Charmander → Suicune. Use a Master Ball no 1º turno!',
        priority: 'lendario',
      },
      {
        pokemonId: 206,
        name: 'Dunsparce',
        types: ['Normal'],
        location: 'Three Isle Port (Caverna — Ilha 3)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 5–30',
        rate: '100% (Túnel pós-Liga)',
        beginnerTip: 'Entre na caverna à direita do porto da Ilha 3 após vencer a Liga.',
        priority: 'recomendado',
      },
      {
        pokemonId: 218,
        name: 'Slugma',
        types: ['Fire'],
        location: 'Mt. Ember (Túneis da Ruby — Ilha 1)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 35–42',
        rate: '35%',
        beginnerTip: 'Aparece na área interna do Mt. Ember; Flame Body agiliza chocar ovos!',
        priority: 'recomendado',
      },
      {
        pokemonId: 175,
        name: 'Togepi',
        types: ['Normal'],
        location: 'Water Labyrinth (Ilha 5)',
        method: 'Presente / Fóssil',
        levelRange: 'Ovo (Nv. 5)',
        rate: '100% (Com espaço na party)',
        beginnerTip: 'Fale com o Gentleman usando um Pokémon com alta amizade na frente da party para receber o Ovo!',
        priority: 'essencial',
      },
      {
        pokemonId: 161,
        name: 'Sentret',
        types: ['Normal'],
        location: 'Five Isle Meadow / Water Path (Ilhas 5–6)',
        method: 'Grama Alta',
        levelRange: 'Nv. 10–15',
        rate: '30%',
        beginnerTip: 'Espécie de Johto acessível em ambas as versões para os 170 obtíveis.',
        priority: 'recomendado',
      },
      {
        pokemonId: 187,
        name: 'Hoppip',
        types: ['Grass', 'Flying'],
        location: 'Five Isle Meadow / Memorial Pillar / Water Path',
        method: 'Grama Alta',
        levelRange: 'Nv. 10–16',
        rate: '30%',
        beginnerTip: 'Comum nos gramados ao redor das Ilhas 5 e 6.',
        priority: 'recomendado',
      },
      {
        pokemonId: 198,
        name: 'Murkrow',
        types: ['Dark', 'Flying'],
        location: 'Lost Cave (Ilha 5)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 40–50',
        rate: '10%',
        beginnerTip: 'Exclusivo de FireRed! (Em LeafGreen o exclusivo da Lost Cave é Misdreavus).',
        priority: 'raro',
      },
      {
        pokemonId: 220,
        name: 'Swinub',
        types: ['Ice', 'Ground'],
        location: 'Icefall Cave (Ilha 4)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 30–35',
        rate: '30%',
        beginnerTip: 'Capture enquanto explora as salas de gelo da Ilha 4.',
        priority: 'recomendado',
      },
      {
        pokemonId: 194,
        name: 'Wooper',
        types: ['Water', 'Ground'],
        location: 'Icefall Cave (Ilha 4) / Ruin Valley (Ilha 6)',
        method: 'Surf',
        levelRange: 'Nv. 20–35',
        rate: '40%',
        beginnerTip: 'Exclusivo de FireRed! (Em LeafGreen aparece Marill nesses locais).',
        priority: 'recomendado',
      },
      {
        pokemonId: 225,
        name: 'Delibird',
        types: ['Ice', 'Flying'],
        location: 'Icefall Cave (Ilha 4)',
        method: 'Caverna / Subsolo',
        levelRange: 'Nv. 44–50',
        rate: '10%',
        beginnerTip: 'Exclusivo de FireRed! (Em LeafGreen o exclusivo aqui é Sneasel).',
        priority: 'raro',
      },
      {
        pokemonId: 211,
        name: 'Qwilfish',
        types: ['Water', 'Poison'],
        location: 'Ilhas Sevii (Águas da Ilha 4–7)',
        method: 'Super Rod',
        levelRange: 'Nv. 25–35',
        rate: '15%',
        beginnerTip: 'Exclusivo de FireRed! (Em LeafGreen você pesca Remoraid).',
        priority: 'recomendado',
      },
      {
        pokemonId: 222,
        name: 'Corsola',
        types: ['Water', 'Rock'],
        location: 'Resort Gorgeous / Water Path / Tanoby Ruins',
        method: 'Super Rod',
        levelRange: 'Nv. 25–35',
        rate: '5%–15%',
        beginnerTip: 'Pesque com a Super Rod nas águas externas das Ilhas 5, 6 e 7.',
        priority: 'raro',
      },
      {
        pokemonId: 165,
        name: 'Ledyba',
        types: ['Bug', 'Flying'],
        location: 'Pattern Bush (Ilha 6)',
        method: 'Grama Alta',
        levelRange: 'Nv. 21–24',
        rate: '15%',
        beginnerTip: 'Capture nos gramados do Pattern Bush na Ilha 6.',
        priority: 'recomendado',
      },
      {
        pokemonId: 167,
        name: 'Spinarak',
        types: ['Bug', 'Poison'],
        location: 'Pattern Bush (Ilha 6)',
        method: 'Grama Alta',
        levelRange: 'Nv. 21–24',
        rate: '15%',
        beginnerTip: 'Capture nos gramados do Pattern Bush junto de Ledyba e Heracross.',
        priority: 'recomendado',
      },
      {
        pokemonId: 214,
        name: 'Heracross',
        types: ['Bug', 'Fighting'],
        location: 'Pattern Bush (Ilha 6)',
        method: 'Grama Alta',
        levelRange: 'Nv. 21–24',
        rate: '10%',
        beginnerTip: 'Um dos Pokémon de Johto mais fortes disponíveis no pós-game das Ilhas Sevii!',
        priority: 'recomendado',
      },
      {
        pokemonId: 177,
        name: 'Natu',
        types: ['Psychic', 'Flying'],
        location: 'Ruin Valley (Ilha 6)',
        method: 'Grama Alta',
        levelRange: 'Nv. 20–24',
        rate: '20%',
        beginnerTip: 'Aparece na grama do vale antes da Dotted Hole na Ilha 6.',
        priority: 'recomendado',
      },
      {
        pokemonId: 193,
        name: 'Yanma',
        types: ['Bug', 'Flying'],
        location: 'Ruin Valley (Ilha 6)',
        method: 'Grama Alta',
        levelRange: 'Nv. 20–24',
        rate: '5%',
        beginnerTip: 'Encontro raro no Ruin Valley da Ilha 6.',
        priority: 'raro',
      },
      {
        pokemonId: 202,
        name: 'Wobbuffet',
        types: ['Psychic'],
        location: 'Ruin Valley (Ilha 6) & Cerulean Cave',
        method: 'Grama Alta',
        levelRange: 'Nv. 20–64',
        rate: '5%–15%',
        beginnerTip: 'A habilidade Shadow Tag impede fuga — leve ataques fortes ou Ultra/Timer Balls.',
        priority: 'raro',
      },
      {
        pokemonId: 227,
        name: 'Skarmory',
        types: ['Steel', 'Flying'],
        location: 'Sevault Canyon (Ilha 7)',
        method: 'Grama Alta',
        levelRange: 'Nv. 44–50',
        rate: '5%',
        beginnerTip: 'Exclusivo de FireRed! (Em LeafGreen aparece Mantine surfando em Tanoby Ruins).',
        priority: 'raro',
      },
      {
        pokemonId: 231,
        name: 'Phanpy',
        types: ['Ground'],
        location: 'Sevault Canyon (Ilha 7)',
        method: 'Grama Alta',
        levelRange: 'Nv. 20–26',
        rate: '5%',
        beginnerTip: 'Encontro raro no Sevault Canyon rumo às Tanoby Ruins.',
        priority: 'raro',
      },
      {
        pokemonId: 246,
        name: 'Larvitar',
        types: ['Rock', 'Ground'],
        location: 'Sevault Canyon (Ilha 7)',
        method: 'Grama Alta',
        levelRange: 'Nv. 15–20',
        rate: '5%',
        beginnerTip: 'Evolui para Tyranitar no Nv. 55! Excelente para a revanche da Liga.',
        priority: 'raro',
      },
      {
        pokemonId: 201,
        name: 'Unown',
        types: ['Psychic'],
        location: 'Tanoby Chambers (Ilha 7)',
        method: 'Grama Alta',
        levelRange: 'Nv. 25',
        rate: '100%',
        beginnerTip: 'Resolva o puzzle das pedras na Tanoby Key (Sevault Canyon) antes para liberar os Unown nas 7 câmaras.',
        priority: 'raro',
      },
    ],
    relatedAchievementIds: [
      'ach-lorelei',
      'ach-selphy',
      'ach-warehouse',
      'ach-mewtwo',
      'ach-roaming-beast',
      'ach-tower-single',
      'ach-tower-double',
      'ach-tower-knockout',
      'ach-tower-mixed',
      'ach-champion-2',
      'ach-solo-e4-2',
      'ach-pokedex-170',
    ],
  },
];
