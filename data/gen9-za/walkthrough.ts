import { WalkthroughChapter } from '@/lib/types';

export function getZaChapters(): WalkthroughChapter[] {
  return [
    {
      id: 'za-cap-01',
      number: '01',
      title: 'Chegada a Lumiose City, Hotel Z & Inicial da Team MZ',
      regionArea: 'Estação de Lumiose → Hotel Z → Setor Vert → Wild Zones 1–2',
      recommendedLevelRange: 'Nv. 5–14',
      summary:
        'Chegue a Lumiose durante o plano de redesenvolvimento urbano, escolha Chikorita, Tepig ou Totodile ao lado de Urbain/Taunie, junte-se à Team MZ no Hotel Z e dê seus primeiros passos no Z-A Royale (Ranks Z→Y→X).',
      beginnerNote:
        'Legends: Z-A não usa ginásios tradicionais: sua progressão percorre 42 Missões Principais combinando subidas de Rank no Z-A Royale noturno (contra treinadores como Canari, Ivor, Jacinthe e Vinnie) com investigações das 20 Wild Zones e lutas de ação contra Rogue Mega Pokémon.',
      missableAlerts: [],
      relatedAchievementIds: ['za-obj-hist-main', 'za-obj-bat-ranka'],
      steps: [
        {
          id: 'za-01-starter',
          title: 'Escolher Chikorita, Tepig ou Totodile e entrar na Team MZ',
          description: 'Conheça AZ, Lida e Urbain/Taunie no Hotel Z e registre suas primeiras espécies na Pokédex de Lumiose (meta: 232 registros).',
        },
        {
          id: 'za-01-royale-z',
          title: 'Completar as primeiras capturas nas Wild Zones 1–2 e iniciar o Rank Z',
          description: 'Capture Fletchling, Mareep, Budew, Binacle e Staryu nas Wild Zones iniciais e familiarize-se com o combate em tempo real nas zonas de batalha noturnas.',
        },
        {
          id: 'za-01-mable-intro',
          title: 'Conhecer o laboratório de Mable e as primeiras Side Missions',
          description: 'Ative os primeiros pedidos de pesquisa de Mable (que dão o Shiny Charm no fim!) e complete as primeiras Side Missions em Setor Vert.',
        },
      ],
      keyEncounters: [
        { pokemonId: 661, name: 'Fletchling', types: ['Normal', 'Flying'], location: 'Wild Zone 1', method: 'Grama Alta', levelRange: 'Nv. 3–7', rate: 'Comum', beginnerTip: 'Fletchinder/Talonflame ajuda muito nas primeiras Rogue Megas de Inseto e Planta.', priority: 'essencial' },
        { pokemonId: 179, name: 'Mareep', types: ['Electric'], location: 'Wild Zone 1', method: 'Grama Alta', levelRange: 'Nv. 5–9', rate: 'Comum', beginnerTip: 'Ampharos ganha Mega Evolução Elétrico/Dragão para o meio do jogo!', priority: 'essencial' },
        { pokemonId: 172, name: 'Pichu', types: ['Electric'], location: 'Wild Zone 1', method: 'Grama Alta', levelRange: 'Nv. 4–7', rate: 'Incomum', beginnerTip: 'Evolui para Pikachu e Raichu.', priority: 'recomendado' },
        { pokemonId: 406, name: 'Budew', types: ['Grass', 'Poison'], location: 'Wild Zone 2', method: 'Grama Alta', levelRange: 'Nv. 5–9', rate: 'Comum', beginnerTip: 'Evolui para Roserade (excelente atacante especial).', priority: 'recomendado' },
        { pokemonId: 120, name: 'Staryu', types: ['Water'], location: 'Wild Zone 2 (Água)', method: 'Surf', levelRange: 'Nv. 7–11', rate: 'Incomum', beginnerTip: 'Evolui para Starmie (que possui Mega Evolução em Z-A!).', priority: 'recomendado' },
        { pokemonId: 129, name: 'Magikarp', types: ['Water'], location: 'Wild Zone 2', method: 'Surf', levelRange: 'Nv. 6–10', rate: 'Comum', beginnerTip: 'Evolui para Mega Gyarados no Nv. 20!', priority: 'essencial' },
      ],
    },
    {
      id: 'za-cap-02',
      number: '02',
      title: 'Z-A Royale (Ranks Y–V) & Primeiras Rogue Mega Evoluções',
      regionArea: 'Setor Vert → Setor Bleu → Wild Zones 3–5',
      recommendedLevelRange: 'Nv. 15–24',
      summary:
        'Desbloqueie sua Mega Ring, vença as primeiras partidas de promoção do Z-A Royale, visite a Racine Construction para trocar Colorful Screws por Canari Plushes e contenha as primeiras Rogue Megas (Slowbro, Camerupt e Victreebel).',
      beginnerNote:
        'Fique atento ao ritmo das Rogue Megas: esquive dos ataques carregados em área para abrir brechas e atacar com sua própria Mega Evolução ou golpes supereficazes. Na Wild Zone 4 à noite aparece Honedge!',
      missableAlerts: [],
      relatedAchievementIds: ['za-obj-hist-main', 'za-obj-ext-collectibles', 'za-obj-ext-megastones'],
      steps: [
        {
          id: 'za-02-plushes',
          title: 'Visitar a Racine Construction e trocar Colorful Screws',
          description: 'Pegue os primeiros Colorful Screws nos andaimes do Setor Vert e ative o Red Canari Plush (bônus de EXP) e outros upgrades úteis.',
        },
        {
          id: 'za-02-wz3-5',
          title: 'Explorar as Wild Zones 3, 4 e 5',
          description: 'Capture Pancham, Flabébé, Skiddo e Espurr (WZ 3), Gastly e Honedge à noite (WZ 4), Abra, Electrike e Venipede (WZ 5).',
        },
        {
          id: 'za-02-rogue-early',
          title: 'Acalmar Slowbro, Victreebel e Camerupt Rogue Mega',
          description: 'Vença os primeiros surtos de Mega Energia usando cobertura de Planta/Elétrico, Fogo/Psíquico e Água/Terra.',
        },
      ],
      keyEncounters: [
        { pokemonId: 92, name: 'Gastly', types: ['Ghost', 'Poison'], location: 'Wild Zone 4 (Noite)', method: 'Grama Alta', levelRange: 'Nv. 12–16', rate: 'Comum', beginnerTip: 'Mega Gengar tem Special Attack absurdo e cobre Slowbro e várias batalhas difíceis.', priority: 'essencial' },
        { pokemonId: 679, name: 'Honedge', types: ['Steel', 'Ghost'], location: 'Wild Zone 4', method: 'Grama Alta', levelRange: 'Nv. 13–17', rate: 'Incomum', beginnerTip: 'Aegislash é um dos melhores Pokémon de Kalos!', priority: 'essencial' },
        { pokemonId: 672, name: 'Skiddo', types: ['Grass'], location: 'Wild Zone 3', method: 'Grama Alta', levelRange: 'Nv. 10–14', rate: 'Comum', beginnerTip: 'Bom atacante de Planta para o início.', priority: 'recomendado' },
        { pokemonId: 674, name: 'Pancham', types: ['Fighting'], location: 'Wild Zone 3', method: 'Grama Alta', levelRange: 'Nv. 11–15', rate: 'Incomum', beginnerTip: 'Evolui para Pangoro (Lutador/Noturno) se tiver um Noturno no time.', priority: 'recomendado' },
        { pokemonId: 63, name: 'Abra', types: ['Psychic'], location: 'Wild Zone 5', method: 'Grama Alta', levelRange: 'Nv. 14–18', rate: 'Incomum', beginnerTip: 'Evolui até Mega Alakazam!', priority: 'recomendado' },
        { pokemonId: 543, name: 'Venipede', types: ['Bug', 'Poison'], location: 'Wild Zone 5', method: 'Grama Alta', levelRange: 'Nv. 14–18', rate: 'Comum', beginnerTip: 'Scolipede é muito rápido com boa presença ofensiva.', priority: 'recomendado' },
        { pokemonId: 133, name: 'Eevee', types: ['Normal'], location: 'Setores Vert e Bleu (parques)', method: 'Grama Alta', levelRange: 'Nv. 12–18', rate: 'Incomum', beginnerTip: 'Sylveon ou Umbreon dão ótima sustentação contra Dragões e chefes de Rank.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Rogue Mega Slowbro / Victreebel / Camerupt',
        city: 'Wild Zones 3–5 · Lumiose',
        badgeName: 'Primeiros Surtos Rogue Mega',
        specialty: 'Água/Psíquico · Planta/Veneno · Fogo/Terra',
        recommendedLevel: 22,
        acePokemon: 'Rogue Mega Camerupt (Nv. 23)',
        teamPokemon: [
          { pokemonId: 80, name: 'Mega Slowbro', level: 20, types: ['Water', 'Psychic'], tip: 'Fraco a Elétrico, Planta, Fantasma e Noturno.' },
          { pokemonId: 71, name: 'Mega Victreebel', level: 21, types: ['Grass', 'Poison'], tip: 'Fraco a Fogo, Voador, Gelo e Psíquico.' },
          { pokemonId: 323, name: 'Mega Camerupt', level: 23, types: ['Fire', 'Ground'], tip: 'Fraqueza 4x a Água! Esquive das erupções de magma.' },
        ],
        beginnerCounters: ['Mareep / Flaaffy', 'Fletchinder', 'Staryu / Gyarados', 'Gastly'],
        tactic: 'Ataque à distância enquanto recua da área vermelha e aproveite quando a Rogue Mega ficar atordoada.',
      },
    },
    {
      id: 'za-cap-03',
      number: '03',
      title: 'Setores Magenta & Rouge: Rogue Beedrill, Hawlucha & Banette',
      regionArea: 'Setor Magenta → Setor Rouge → Wild Zones 6–9',
      recommendedLevelRange: 'Nv. 25–34',
      summary:
        'Avance pelas Wild Zones centrais e periféricas (Gible aparece na WZ 8!), realize as Side Missions desbloqueadas na cidade, acumule Mega Shards quebrando cristais rosas e contenha Beedrill, Hawlucha e Banette Rogue Mega.',
      beginnerNote:
        'Quebre todos os cristais de Mega Shards que encontrar nas ruas e telhados para trocar por Mega Stones extras na Quasartico Inc. Na Wild Zone 9 aparecem Sableye, Mawile e Carbink!',
      missableAlerts: [],
      relatedAchievementIds: ['za-obj-hist-main', 'za-obj-ext-sidemissions', 'za-obj-ext-megastones'],
      steps: [
        {
          id: 'za-03-shards',
          title: 'Coletar Mega Shards e ampliar o repertório na Quasartico Inc.',
          description: 'Troque fragmentos por pedras de Mega Evolução para fortalecer seu time principal e enfrente os treinadores de promoção do Z-A Royale (Canari / Ivor).',
        },
        {
          id: 'za-03-wz6-9',
          title: 'Explorar as Wild Zones 6, 7, 8 e 9',
          description: 'Capture Houndour/Swablu/Buneary (WZ 6), Hippopotas/Vanillite/Audino (WZ 7), Gible/Drilbur/Sandile (WZ 8) e Sableye/Mawile/Carbink (WZ 9).',
        },
        {
          id: 'za-03-rogue-mid1',
          title: 'Derrotar Rogue Mega Beedrill, Hawlucha e Banette',
          description: 'Use golpes de Fogo/Voador contra Beedrill, Fada/Voador contra Hawlucha e Sombrio/Fantasma contra Banette.',
        },
      ],
      keyEncounters: [
        { pokemonId: 280, name: 'Ralts', types: ['Psychic', 'Fairy'], location: 'Setor Magenta / Wild Zones 6–7', method: 'Grama Alta', levelRange: 'Nv. 18–24', rate: 'Incomum', beginnerTip: 'Gardevoir/Gallade Mega dominam Hawlucha e vários oponentes do Z-A Royale!', priority: 'essencial' },
        { pokemonId: 443, name: 'Gible', types: ['Dragon', 'Ground'], location: 'Wild Zone 8', method: 'Grama Alta', levelRange: 'Nv. 22–28', rate: 'Incomum', beginnerTip: 'Mega Garchomp já disponível bem cedo em Z-A!', priority: 'essencial' },
        { pokemonId: 529, name: 'Drilbur', types: ['Ground'], location: 'Wild Zone 8', method: 'Grama Alta', levelRange: 'Nv. 20–26', rate: 'Comum', beginnerTip: 'Excadrill é excelente contra Pokémon Elétricos, Venenosos e Aço.', priority: 'recomendado' },
        { pokemonId: 551, name: 'Sandile', types: ['Ground', 'Dark'], location: 'Wild Zone 8', method: 'Grama Alta', levelRange: 'Nv. 20–26', rate: 'Comum', beginnerTip: 'Krookodile tem Intimidate e cobre Fantasmas e Psíquicos.', priority: 'recomendado' },
        { pokemonId: 228, name: 'Houndour', types: ['Dark', 'Fire'], location: 'Wild Zone 6', method: 'Grama Alta', levelRange: 'Nv. 19–25', rate: 'Comum', beginnerTip: 'Houndoom ganha Mega Evolução.', priority: 'recomendado' },
        { pokemonId: 303, name: 'Mawile', types: ['Steel', 'Fairy'], location: 'Wild Zone 9', method: 'Grama Alta', levelRange: 'Nv. 24–29', rate: 'Incomum', beginnerTip: 'Mega Mawile tem Huge Power (ataque físico monstruoso!).', priority: 'essencial' },
        { pokemonId: 302, name: 'Sableye', types: ['Dark', 'Ghost'], location: 'Wild Zone 9', method: 'Grama Alta', levelRange: 'Nv. 24–29', rate: 'Incomum', beginnerTip: 'Também possui Mega Evolução.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Rogue Mega Beedrill / Hawlucha / Banette',
        city: 'Wild Zones 6–9 · Lumiose',
        badgeName: 'Surtos Centrais Rogue Mega',
        specialty: 'Inseto/Veneno · Lutador/Voador · Fantasma',
        recommendedLevel: 32,
        acePokemon: 'Rogue Mega Hawlucha (Nv. 33)',
        teamPokemon: [
          { pokemonId: 15, name: 'Mega Beedrill', level: 29, types: ['Bug', 'Poison'], tip: 'Rápido, mas frágil a Fogo, Voador, Psíquico e Pedra.' },
          { pokemonId: 701, name: 'Mega Hawlucha', level: 33, types: ['Fighting', 'Flying'], tip: 'Fraco a Fada, Voador, Elétrico, Psíquico e Gelo.' },
          { pokemonId: 354, name: 'Mega Banette', level: 32, types: ['Ghost'], tip: 'Use Noturno ou Fantasma rápido.' },
        ],
        beginnerCounters: ['Gardevoir / Kirlia', 'Talonflame', 'Krookodile', 'Gengar'],
        tactic: 'Leve cobertura Fada/Voador para lidar com Hawlucha e Noturno/Terra contra Banette e Beedrill.',
      },
    },
    {
      id: 'za-cap-04',
      number: '04',
      title: 'Rank E no Z-A Royale, Roto-Glide & Rogue Mawile / Barbaracle',
      regionArea: 'Setor Jaune → Telhados de Lumiose → Wild Zones 10–12',
      recommendedLevelRange: 'Nv. 35–42',
      summary:
        'Chegue ao Rank E no Z-A Royale para ganhar o Roto-Glide de Urbain/Taunie, liberando telhados altos, novos Holo-vators e dezenas de Colorful Screws antes inacessíveis, enquanto enfrenta Mawile e Barbaracle Rogue Mega.',
      beginnerNote:
        'Com o Roto-Glide (segure A no ar após saltar), revisite os setores anteriores para pegar Colorful Screws em andaimes suspensos e evoluir seus Canari Plushes!',
      missableAlerts: [],
      relatedAchievementIds: ['za-obj-bat-ranka', 'za-obj-ext-collectibles'],
      steps: [
        {
          id: 'za-04-rotoglide',
          title: 'Alcançar o Rank E e receber o Roto-Glide',
          description: 'Vença a promoção para Rank E e use o impulso aéreo para alcançar telhados e passagens elevadas.',
        },
        {
          id: 'za-04-wz10-12',
          title: 'Explorar as Wild Zones 10, 11 e 12',
          description: 'Capture Slowpoke/Carvanha/Tynamo (WZ 10), Furfrou/Inkay/Clauncher (WZ 11) e Snorunt/Snover/Bergmite (WZ 12).',
        },
        {
          id: 'za-04-rogue-mid2',
          title: 'Acalmar Rogue Mega Mawile e Barbaracle',
          description: 'Leve Fogo/Terra contra Mega Mawile (Aço/Fada) e Planta/Lutador contra Mega Barbaracle.',
        },
      ],
      keyEncounters: [
        { pokemonId: 359, name: 'Absol', types: ['Dark'], location: 'Telhados do Setor Rouge / Wild Zone 11', method: 'Grama Alta', levelRange: 'Nv. 30–36', rate: 'Incomum', beginnerTip: 'Ótimo atacante rápido Noturno e peça clássica de Mega Evolução.', priority: 'recomendado' },
        { pokemonId: 692, name: 'Clauncher', types: ['Water'], location: 'Wild Zone 11', method: 'Surf', levelRange: 'Nv. 30–36', rate: 'Incomum', beginnerTip: 'Clawitzer tem Mega Launcher com cobertura enorme!', priority: 'recomendado' },
        { pokemonId: 686, name: 'Inkay', types: ['Dark', 'Psychic'], location: 'Wild Zone 11', method: 'Grama Alta', levelRange: 'Nv. 30–35', rate: 'Incomum', beginnerTip: 'Evolui para Malamar (que ganha Mega em Z-A!).', priority: 'recomendado' },
        { pokemonId: 361, name: 'Snorunt', types: ['Ice'], location: 'Wild Zone 12', method: 'Grama Alta', levelRange: 'Nv. 32–38', rate: 'Incomum', beginnerTip: 'Fêmea evolui para Froslass com Dawn Stone; macho para Glalie!', priority: 'recomendado' },
        { pokemonId: 459, name: 'Snover', types: ['Grass', 'Ice'], location: 'Wild Zone 12', method: 'Grama Alta', levelRange: 'Nv. 32–38', rate: 'Comum', beginnerTip: 'Mega Abomasnow ajuda contra Dragões e Terra.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Rogue Mega Mawile & Barbaracle',
        city: 'Wild Zones 10–12 · Lumiose',
        badgeName: 'Rank E + Surtos Rogue Mega',
        specialty: 'Aço/Fada · Pedra/Água',
        recommendedLevel: 40,
        acePokemon: 'Rogue Mega Barbaracle (Nv. 41)',
        teamPokemon: [
          { pokemonId: 303, name: 'Mega Mawile', level: 39, types: ['Steel', 'Fairy'], tip: 'Cuidado com Play Rough/Iron Head — Fogo e Terra são super efetivos!' },
          { pokemonId: 689, name: 'Mega Barbaracle', level: 41, types: ['Rock', 'Water'], tip: 'Fraqueza 4x a Planta! Também fraco a Elétrico e Lutador.' },
        ],
        beginnerCounters: ['Excadrill', 'Gabite / Garchomp', 'Meganium / Roserade', 'Ampharos'],
        tactic: 'Ataques de Terra punem Mawile com segurança; ataques de Planta liquidam Barbaracle rapidamente.',
      },
    },
    {
      id: 'za-cap-05',
      number: '05',
      title: 'Ranks D–C em Lumiose: Rogue Ampharos, Froslass & Altaria',
      regionArea: 'Wild Zones 13–16 → Canais e Avenidas Centrais',
      recommendedLevelRange: 'Nv. 43–52',
      summary:
        'Aumente sua pontuação nas zonas de batalha noturnas rumo aos Ranks D e C (desafiando Jacinthe/Vinnie), explore as WZ 13–16 (incluindo Froakie na WZ 16!) e enfrente o trio elementar de Rogue Megas: Ampharos, Froslass e Altaria.',
      beginnerNote:
        'Mega Altaria torna-se Dragão/Fada — tenha ataques de Gelo, Veneno ou Aço prontos na bolsa e na equipe.',
      missableAlerts: [],
      relatedAchievementIds: ['za-obj-hist-main', 'za-obj-bat-ranka'],
      steps: [
        {
          id: 'za-05-ranks-dc',
          title: 'Conquistar os Ranks D e C no Z-A Royale',
          description: 'Derrote os treinadores de promoção e complete os bônus de zona noturna para acelerar sua escalada.',
        },
        {
          id: 'za-05-wz13-16',
          title: 'Explorar as Wild Zones 13 a 16 (Scyther, Aron, Larvitar e Froakie)',
          description: 'Capture Scyther (noite)/Pinsir/Heracross (WZ 13), Onix/Aron/Helioptile (WZ 14), Larvitar/Noibat (WZ 15) e Froakie/Falinks (WZ 16)!',
        },
        {
          id: 'za-05-rogue-trio',
          title: 'Vencer Rogue Mega Ampharos, Froslass e Altaria',
          description: 'Use Terra contra Ampharos, Fogo/Pedra/Aço contra Froslass e Aço/Gelo contra Altaria.',
        },
      ],
      keyEncounters: [
        { pokemonId: 656, name: 'Froakie', types: ['Water'], location: 'Wild Zone 16', method: 'Grama Alta', levelRange: 'Nv. 40–45', rate: 'Raro', beginnerTip: 'Greninja é extremamente rápido e versátil!', priority: 'essencial' },
        { pokemonId: 123, name: 'Scyther', types: ['Bug', 'Flying'], location: 'Wild Zone 13 (Noite)', method: 'Grama Alta', levelRange: 'Nv. 38–43', rate: 'Incomum', beginnerTip: 'Evolui para Mega Scizor com Metal Coat!', priority: 'recomendado' },
        { pokemonId: 214, name: 'Heracross', types: ['Bug', 'Fighting'], location: 'Wild Zone 13', method: 'Grama Alta', levelRange: 'Nv. 38–44', rate: 'Incomum', beginnerTip: 'Mega Heracross tem ataque físico lendário.', priority: 'recomendado' },
        { pokemonId: 304, name: 'Aron', types: ['Steel', 'Rock'], location: 'Wild Zone 14', method: 'Grama Alta', levelRange: 'Nv. 39–44', rate: 'Comum', beginnerTip: 'Mega Aggron é uma fortaleza física.', priority: 'recomendado' },
        { pokemonId: 246, name: 'Larvitar', types: ['Rock', 'Ground'], location: 'Wild Zone 15', method: 'Grama Alta', levelRange: 'Nv. 42–48', rate: 'Raro', beginnerTip: 'Tyranitar cobre Voador, Fogo e Fantasma no clímax.', priority: 'essencial' },
        { pokemonId: 714, name: 'Noibat', types: ['Flying', 'Dragon'], location: 'Wild Zone 15', method: 'Grama Alta', levelRange: 'Nv. 40–45', rate: 'Incomum', beginnerTip: 'Noivern é veloz e útil contra Dragões.', priority: 'recomendado' },
        { pokemonId: 870, name: 'Falinks', types: ['Fighting'], location: 'Wild Zone 16', method: 'Grama Alta', levelRange: 'Nv. 40–46', rate: 'Incomum', beginnerTip: 'No Retreat deixa ele surpreendentemente forte.', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Rogue Mega Ampharos / Froslass / Altaria',
        city: 'Wild Zones 13–16 · Lumiose',
        badgeName: 'Surtos Avançados Rogue Mega',
        specialty: 'Elétrico/Dragão · Gelo/Fantasma · Dragão/Fada',
        recommendedLevel: 50,
        acePokemon: 'Rogue Mega Altaria (Nv. 51)',
        teamPokemon: [
          { pokemonId: 181, name: 'Mega Ampharos', level: 47, types: ['Electric', 'Dragon'], tip: 'Fraco a Terra, Gelo, Fada e Dragão.' },
          { pokemonId: 478, name: 'Mega Froslass', level: 49, types: ['Ice', 'Ghost'], tip: 'Fraco a Fogo, Pedra, Aço, Fantasma e Noturno.' },
          { pokemonId: 334, name: 'Mega Altaria', level: 51, types: ['Dragon', 'Fairy'], tip: 'Aço, Gelo, Veneno e Fada super efetivos!' },
        ],
        beginnerCounters: ['Excadrill', 'Garchomp', 'Metagross / Scizor', 'Tyranitar'],
        tactic: 'Um tipo Aço/Terra (como Excadrill) domina facilmente os três chefes desse trio.',
      },
    },
    {
      id: 'za-cap-06',
      number: '06',
      title: 'Rank B & Retas Finais: Rogue Venusaur, Dragonite, Tyranitar & Starmie',
      regionArea: 'Wild Zones 17–19 → Perímetro de Centrico Plaza',
      recommendedLevelRange: 'Nv. 53–64',
      summary:
        'Atinja o Rank B enfrentando treinadores de alto nível, capture os iniciais de Kalos restantes (Chespin na WZ 17 e Fennekin na WZ 18!), Bagon e Drampa, e contenha os avançados Rogue Mega Venusaur, Dragonite, Tyranitar e Starmie antes do clímax da cidade.',
      beginnerNote:
        'Mega Tyranitar e Mega Dragonite têm poder massivo — abuse de Lutador (4x em Tyranitar) e Gelo/Fada (em Dragonite).',
      missableAlerts: [],
      relatedAchievementIds: ['za-obj-hist-main', 'za-obj-ext-megastones'],
      steps: [
        {
          id: 'za-06-rank-b',
          title: 'Subir ao Rank B e completar a base de Mega Stones',
          description: 'Invista suas Mega Shards na Quasartico Inc. e visite o Stone Emporium para equipar todo o seu time.',
        },
        {
          id: 'za-06-wz17-19',
          title: 'Explorar Wild Zones 17, 18 e 19 (Chespin, Fennekin, Bagon, Drampa)',
          description: 'Capture Chespin/Skarmory/Klefki (WZ 17), Fennekin/Bagon/Salamence (WZ 18) e Cleffa/Kangaskhan/Eevee/Drampa (WZ 19)!',
        },
        {
          id: 'za-06-rogue-late',
          title: 'Derrotar Venusaur, Dragonite, Tyranitar e Starmie Rogue Mega',
          description: 'Enfrente os quatro chefes finais de surto antes da convocação para a Prism Tower.',
        },
      ],
      keyEncounters: [
        { pokemonId: 650, name: 'Chespin', types: ['Grass'], location: 'Wild Zone 17', method: 'Grama Alta', levelRange: 'Nv. 46–52', rate: 'Raro', beginnerTip: 'Chesnaught é ótimo tanque contra Pedra e Terra.', priority: 'recomendado' },
        { pokemonId: 653, name: 'Fennekin', types: ['Fire'], location: 'Wild Zone 18', method: 'Grama Alta', levelRange: 'Nv. 48–54', rate: 'Raro', beginnerTip: 'Delphox completa o trio inicial de Kalos!', priority: 'recomendado' },
        { pokemonId: 371, name: 'Bagon', types: ['Dragon'], location: 'Wild Zone 18', method: 'Grama Alta', levelRange: 'Nv. 46–54', rate: 'Raro', beginnerTip: 'Mega Salamence oferece altíssima velocidade e dano físico.', priority: 'essencial' },
        { pokemonId: 227, name: 'Skarmory', types: ['Steel', 'Flying'], location: 'Wild Zone 17 (Dia)', method: 'Grama Alta', levelRange: 'Nv. 47–53', rate: 'Incomum', beginnerTip: 'Excelente parede física defensiva.', priority: 'recomendado' },
        { pokemonId: 780, name: 'Drampa', types: ['Normal', 'Dragon'], location: 'Wild Zone 19', method: 'Grama Alta', levelRange: 'Nv. 50–55', rate: 'Raro', beginnerTip: 'Bom atacante especial contra fantasmas.', priority: 'raro' },
        { pokemonId: 115, name: 'Kangaskhan', types: ['Normal'], location: 'Wild Zone 19', method: 'Grama Alta', levelRange: 'Nv. 49–54', rate: 'Incomum', beginnerTip: 'Mega Kangaskhan é brutal no Z-A Royale!', priority: 'recomendado' },
      ],
      gymStrategy: {
        leader: 'Rogue Mega Venusaur / Dragonite / Tyranitar / Starmie',
        city: 'Wild Zones 17–19 · Lumiose',
        badgeName: 'Surtos Finais pré-Prism Tower',
        specialty: 'Planta · Dragão · Pedra/Noturno · Água/Psíquico',
        recommendedLevel: 62,
        acePokemon: 'Rogue Mega Tyranitar (Nv. 63)',
        teamPokemon: [
          { pokemonId: 3, name: 'Mega Venusaur', level: 58, types: ['Grass', 'Poison'], tip: 'Thick Fat reduz Fogo/Gelo — use Psíquico ou Voador!' },
          { pokemonId: 149, name: 'Mega Dragonite', level: 61, types: ['Dragon', 'Flying'], tip: 'Fraqueza 4x a Gelo; Fada também brilha.' },
          { pokemonId: 248, name: 'Mega Tyranitar', level: 63, types: ['Rock', 'Dark'], tip: 'Fraqueza 4x a Lutador!' },
          { pokemonId: 121, name: 'Mega Starmie', level: 60, types: ['Water', 'Psychic'], tip: 'Elétrico, Planta, Fantasma e Noturno.' },
        ],
        beginnerCounters: ['Mega Gardevoir', 'Lucario / Heracross', 'Garchomp', 'Talonflame'],
        tactic: 'Prepare um atacante Lutador dedicado para Tyranitar e Psíquico/Voador para passar por Thick Fat de Venusaur.',
      },
    },
    {
      id: 'za-cap-07',
      number: '07',
      title: 'Rank A no Z-A Royale & Clímax na Prism Tower (Ange / Zygarde)',
      regionArea: 'Centrico Plaza → Prism Tower (Missões 36–38)',
      recommendedLevelRange: 'Nv. 65–74',
      summary:
        'Chegue ao topo absoluto do Z-A Royale (Rank A), enfrente Urbain/Taunie em Centrico Plaza pelo direito de subir a Prism Tower com Eternal Flower Floette e resolva a crise de Mega Energia ao lado de Zygarde até os créditos!',
      beginnerNote:
        'Seu rival terá os outros dois iniciais e Mega Evolução na batalha de Centrico Plaza — cure totalmente sua equipe e ajuste os golpes antes de iniciar a Missão 36.',
      missableAlerts: [],
      relatedAchievementIds: ['za-obj-hist-main', 'za-obj-bat-ranka'],
      steps: [
        {
          id: 'za-07-rival-plaza',
          title: 'Alcançar Rank A e vencer Urbain/Taunie em Centrico Plaza',
          description: 'Supere a última partida de classificação e o duelo contra o líder da Team MZ diante da Prism Tower.',
        },
        {
          id: 'za-07-prism-climax',
          title: 'Concluir a Missão 38 (The Future of Lumiose City)',
          description: 'Enfrente a crise de Ange na Prism Tower ao lado de Eternal Flower Floette e Zygarde para encerrar a história principal.',
        },
      ],
      keyEncounters: [],
      gymStrategy: {
        leader: 'Urbain / Taunie & Crise de Ange (Prism Tower)',
        city: 'Centrico Plaza → Prism Tower',
        badgeName: 'Rank A · Z-A Royale',
        specialty: 'Time Completo + Eternal Flower Floette',
        recommendedLevel: 70,
        acePokemon: 'Ange Floette (Nv. 70+)',
        teamPokemon: [
          { pokemonId: 670, name: 'Eternal Flower Floette', level: 70, types: ['Fairy'], moves: 'Light of Ruin, Moonblast', tip: 'Fraca a Aço e Veneno — cuidado com o dano massivo de Light of Ruin!' },
        ],
        beginnerCounters: ['Excadrill / Metagross', 'Gengar', 'Mega Gardevoir', 'Garchomp'],
        tactic: 'Guarde itens de cura e mantenha um tipo Aço saudável para a fase de clímax na torre.',
      },
    },
    {
      id: 'za-cap-08',
      number: '08',
      title: 'Pós-Jogo: Wild Zone 20, Infinite Z-A Royale, Xerneas & Yveltal',
      regionArea: 'Hotel Z → Centrico Plaza (WZ 20) → Wild Zones 3, 5, 9 e 11',
      recommendedLevelRange: 'Nv. 70–80',
      summary:
        'Recolha o Lucario de Korrina/AZ no Hotel Z (com a Judge Function), libere a Wild Zone 20 (com todos os iniciais de Kanto e de Z-A!), inicie o Infinite Z-A Royale e complete as missões paralelas de Xerneas (Missão 40) e Yveltal (Missão 41).',
      beginnerNote:
        'Na Missão 40 (Mable) você derrota ou captura Alpha Steelix (WZ 3), Alpha Gallade (WZ 5) e Alpha Pangoro (WZ 9) antes de Xerneas aparecer na Wild Zone 11!',
      missableAlerts: [],
      relatedAchievementIds: ['za-obj-hist-postgame', 'za-obj-leg-xerneas', 'za-obj-leg-yveltal', 'za-obj-ext-sidemissions'],
      steps: [
        {
          id: 'za-08-wz20',
          title: 'Pegar Lucario no Hotel Z e abrir a Wild Zone 20',
          description: 'Habilite a avaliação de IVs, visite Centrico Plaza (capture Bulbasaur, Charmander, Squirtle, Chikorita, Tepig, Totodile e Dragalge!) e complete sua primeira luta no Infinite Z-A Royale.',
        },
        {
          id: 'za-08-xerneas-yveltal',
          title: 'Concluir as Missões 40 (Xerneas) e 41 (Yveltal)',
          description: 'Investigue os pedidos de Mable e do Nouveau Café/Quasartico Inc. para capturar ambos os lendários de Kalos.',
        },
      ],
      keyEncounters: [
        { pokemonId: 716, name: 'Xerneas', types: ['Fairy'], location: 'Wild Zone 11 (Missão 40)', method: 'Estático / Lendário', levelRange: 'Nv. 75', rate: '1x', beginnerTip: 'Se desmaiar sem querer, você volta direto para antes do encontro — leve Aço/Veneno e Ultra Balls!', priority: 'lendario' },
        { pokemonId: 717, name: 'Yveltal', types: ['Dark', 'Flying'], location: 'Lumiose Hotspot (Missão 41)', method: 'Estático / Lendário', levelRange: 'Nv. 75', rate: '1x', beginnerTip: 'Prepare ataques Elétricos, Pedra ou Fada para conter Oblivion Wing.', priority: 'lendario' },
        { pokemonId: 448, name: 'Lucario (Presente)', types: ['Fighting', 'Steel'], location: 'Hotel Z / Wild Zone 20', method: 'Presente / Fóssil', levelRange: 'Nv. 60+', rate: '1x Pós-Jogo', beginnerTip: 'Receba no Hotel Z logo após os créditos!', priority: 'essencial' },
        { pokemonId: 1, name: 'Bulbasaur / Charmander / Squirtle', types: ['Grass', 'Poison'], location: 'Wild Zone 20', method: 'Grama Alta', levelRange: 'Nv. 60–65', rate: 'Incomum', beginnerTip: 'Todos os 3 iniciais de Kanto ficam capturáveis na WZ 20!', priority: 'recomendado' },
        { pokemonId: 152, name: 'Chikorita / Tepig / Totodile', types: ['Grass'], location: 'Wild Zone 20', method: 'Grama Alta', levelRange: 'Nv. 60–65', rate: 'Incomum', beginnerTip: 'Complete o trio inicial de Z-A na mesma zona!', priority: 'recomendado' },
        { pokemonId: 691, name: 'Dragalge', types: ['Poison', 'Dragon'], location: 'Wild Zone 20', method: 'Surf', levelRange: 'Nv. 60–65', rate: 'Incomum', beginnerTip: 'Ótimo tipo Veneno/Dragão contra Fadas.', priority: 'recomendado' },
      ],
    },
    {
      id: 'za-cap-09',
      number: '09',
      title: 'Duelo com L, Zygarde 100%, Floette, Diancie, Mewtwo & Shiny Charm',
      regionArea: 'Hotel Z → Infinite Z-A Royale → Laboratório da Mable',
      recommendedLevelRange: 'Nv. 80–90',
      summary:
        'Com Xerneas e Yveltal capturados, derrote L no Hotel Z, enfrente Zygarde em múltiplas fases até sua captura, alcance 15 vitórias no Infinite Royale por Eternal Flower Floette, capture Diancie e Mewtwo e conclua as 232 entradas da Pokédex.',
      beginnerNote:
        'Zygarde tem fraqueza 4x a Gelo, mas muda de fase (10% → 50% → 100% → Mega Zygarde!) com grande barra de HP — mantenha ataques especiais de Gelo e itens de cura prontos.',
      missableAlerts: [],
      relatedAchievementIds: ['za-obj-leg-zygarde', 'za-obj-leg-diancie-mewtwo', 'za-obj-leg-floette', 'za-obj-bat-rematches', 'za-obj-dex-lumiose', 'za-obj-dex-shinycharm'],
      steps: [
        {
          id: 'za-09-zygarde',
          title: 'Vencer L e capturar Zygarde (Formas e Mega)',
          description: 'Derrote a equipe Nv. 80+ de L no Hotel Z e conclua a batalha final pelo guardião do equilíbrio.',
        },
        {
          id: 'za-09-dex-legends',
          title: 'Obter Eternal Flower Floette, Diancie, Mewtwo e Shiny Charm',
          description: 'Complete as 15 vitórias no Infinite Royale, finalize as missões secundárias de Diancie/Mewtwo e pegue o Shiny Charm com a Mable.',
        },
      ],
      keyEncounters: [
        { pokemonId: 718, name: 'Zygarde', types: ['Dragon', 'Ground'], location: 'Missão Pós-Jogo após L', method: 'Estático / Lendário', levelRange: 'Nv. 80+', rate: '1x', beginnerTip: 'Libera as formas 10%, 50%, Completa e Mega Zygarde.', priority: 'lendario' },
        { pokemonId: 719, name: 'Diancie', types: ['Rock', 'Fairy'], location: 'Missão Pós-Jogo de Lumiose', method: 'Estático / Lendário', levelRange: 'Nv. 75', rate: '1x', beginnerTip: 'Entrada #231 da Pokédex de Lumiose (junto da Diancite).', priority: 'lendario' },
        { pokemonId: 150, name: 'Mewtwo', types: ['Psychic'], location: 'Missão Pós-Jogo de Lumiose', method: 'Estático / Lendário', levelRange: 'Nv. 80', rate: '1x', beginnerTip: 'Entrada #232 final da Pokédex de Lumiose (acesso a Mega X e Y).', priority: 'lendario' },
      ],
      gymStrategy: {
        leader: 'Zygarde (10% → 50% → Completa → Mega)',
        city: 'Lumiose City · Pós-Jogo',
        badgeName: 'Guardião de Kalos',
        specialty: 'Dragão / Terra (Múltiplas Fases)',
        recommendedLevel: 85,
        acePokemon: 'Mega Zygarde (Nv. 85+)',
        teamPokemon: [
          { pokemonId: 718, name: 'Zygarde', level: 85, types: ['Dragon', 'Ground'], moves: 'Thousand Arrows, Core Enforcer, Land’s Wrath', tip: 'Fraqueza 4x a Gelo! Fada e Dragão também ajudam, mas cuidado com Thousand Arrows acertando Voadores.' },
        ],
        beginnerCounters: ['Mega Froslass', 'Mega Abomasnow', 'Mega Gardevoir', 'Xerneas'],
        tactic: 'Mantenha Pokémon de Gelo/Fada prontos com Max Revives entre as transformações de Zygarde.',
      },
    },
    {
      id: 'za-cap-10',
      number: '10',
      title: 'DLC Mega Dimension: Hyperspace Lumiose, Hoopa & Novas Megas',
      regionArea: 'Hotel Z → Hyperspace Wild Zones (1★ a 5★)',
      recommendedLevelRange: 'Nv. 100–200',
      summary:
        'Explore a expansão Mega Dimension preparando donuts especiais com Ansha e Hoopa para abrir fendas em Hyperspace Lumiose, concluir pesquisas de 1 a 5 estrelas, conquistar novas Mega Stones (Absolite Z, Raichunite X/Y, Lucarionite Z) e enfrentar formas Primal!',
      beginnerNote:
        'As zonas Hyperspace têm limite de tempo e inimigos acima do nível 100 — leve Pokémon no Nv. 100 com EVs/IVs ajustados e complete as tarefas rápidas para abrir a Bonus Ball.',
      missableAlerts: [],
      relatedAchievementIds: ['za-obj-ext-megadimension'],
      steps: [
        {
          id: 'za-10-donuts',
          title: 'Preparar donuts com Ansha/Hoopa e limpar zonas 1★–3★',
          description: 'Conclua as primeiras Hyperspace Missions para obter Absolite Z, Staraptite e descobrir espécies raras dimensionais.',
        },
        {
          id: 'za-10-primal',
          title: 'Dominar Hyperspace 4★–5★, Mega Stones Z e Primal Groudon/Kyogre',
          description: 'Complete as missões de maior nível (Heatranite, Darkranite, Red/Blue Orbs, Raichunite X/Y e Lucarionite Z).',
        },
      ],
      keyEncounters: [
        { pokemonId: 720, name: 'Hoopa', types: ['Psychic', 'Ghost'], location: 'DLC Mega Dimension (Hotel Z / Hyperspace)', method: 'Estático / Lendário', levelRange: 'Nv. 80+', rate: 'DLC', beginnerTip: 'Chave narrativa da expansão Hyperspace Lumiose ao lado de Ansha.', priority: 'lendario' },
        { pokemonId: 383, name: 'Groudon', types: ['Ground'], location: 'Hyperspace Mission 13 (Red Orb)', method: 'Estático / Lendário', levelRange: 'Nv. 100+', rate: 'DLC', beginnerTip: 'Red Orb ativa a forma Primal Groudon na expansão.', priority: 'lendario' },
        { pokemonId: 382, name: 'Kyogre', types: ['Water'], location: 'Hyperspace Mission 14 (Blue Orb)', method: 'Estático / Lendário', levelRange: 'Nv. 100+', rate: 'DLC', beginnerTip: 'Blue Orb ativa a forma Primal Kyogre na expansão.', priority: 'lendario' },
      ],
    },
  ];
}
