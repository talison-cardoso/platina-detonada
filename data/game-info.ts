export interface GameInfoDetails {
  generation: string;
  releaseJapan: string;
  releaseWest: string;
  region: string;
  badges: string;
  pokedex: string;
  developer: string;
  director: string;
  playtime: string;
  overview: string;
  highlights: string[];
  versionNotes: string;
  funFacts: string[];
}

export const GAME_INFO_BY_ID: Record<string, GameInfoDetails> = {
  red: {
    generation: '1ª Geração',
    releaseJapan: '27 fev 1996',
    releaseWest: '28 set 1998 (EUA) · 5 out 1999 (EU)',
    region: 'Kanto',
    badges: '8 Insígnias',
    pokedex: '151 Pokémon (Kanto)',
    developer: 'Game Freak',
    director: 'Satoshi Tajiri',
    playtime: '25–35h (Platina ~50h)',
    overview:
      'O ponto de partida de toda a franquia Pokémon no Game Boy original. Red apresentou a aventura clássica de Kanto, as batalhas por turnos e o sistema de trocas via Link Cable.',
    highlights: [
      'Apenas 15 tipos: Dark e Steel ainda não existem (Magnemite é Elétrico puro e Bite é Normal).',
      'Atributo Special unificado (não há separação entre Ataque Especial e Defesa Especial).',
      'Sem Abilities, Held Items, Running Shoes ou criação (breeding).',
      '9 trocas internas exclusivas e desafios clássicos no conjunto do RetroAchievements.',
    ],
    versionNotes:
      'Exclusivos selvagens de Red: Ekans/Arbok, Oddish/Gloom/Vileplume, Mankey/Primeape, Growlithe/Arcanine, Scyther e Electabuzz.',
    funFacts: [
      'No Japão, o par original foi lançado como Pocket Monsters Red & Green — Blue chegou meses depois como edição revisada.',
      'A taxa de acerto crítico na Geração 1 é calculada pela velocidade (Speed) base do Pokémon, tornando Persian e Jolteon verdadeiras máquinas de críticos.',
      'Mew foi inserido de última hora no cartucho pelo programador Shigeki Morimoto ocupando apenas 300 bytes de memória livre.',
    ],
  },
  blue: {
    generation: '1ª Geração',
    releaseJapan: '15 out 1996',
    releaseWest: '28 set 1998 (EUA) · 5 out 1999 (EU)',
    region: 'Kanto',
    badges: '8 Insígnias',
    pokedex: '151 Pokémon (Kanto)',
    developer: 'Game Freak',
    director: 'Satoshi Tajiri',
    playtime: '25–35h (Platina ~50h)',
    overview:
      'No Ocidente, Pokémon Blue combinou os gráficos e correções da edição especial japonesa Blue com a distribuição de exclusivos da versão Green original, com Blastoise na capa.',
    highlights: [
      'Mesmas regras clássicas da Gen 1: Special único, sem tipos Dark/Steel e sem Abilities.',
      'Mesmas 9 trocas internas de Red (incluindo Poliwhirl → Jynx em Cerulean).',
      'Preços próprios no Celadon Game Corner (como Abra por 150 fichas e Pinsir por 2.500).',
      'No RetroAchievements (#586), destaca-se pelos desafios de vencer líderes com times mono-tipo.',
    ],
    versionNotes:
      'Exclusivos selvagens de Blue: Sandshrew/Sandslash, Bellsprout/Weepinbell/Victreebel, Meowth/Persian, Vulpix/Ninetales, Pinsir e Magmar (já na Pokémon Mansion).',
    funFacts: [
      'A edição japonesa de Blue foi vendida originalmente apenas por pedido postal pela revista CoroCoro Comic antes de chegar às lojas.',
      'Os sprites usados em Red e Blue fora do Japão vieram exatamente da versão japonesa de Blue, muito mais detalhados que os de Red/Green originais.',
      'Junto com Red, ajudou a vender mais de 31 milhões de cópias mundialmente — o maior sucesso da história do Game Boy.',
    ],
  },
  yellow: {
    generation: '1ª Geração (Edição Especial)',
    releaseJapan: '12 set 1998',
    releaseWest: '19 out 1999 (EUA) · 16 jun 2000 (EU)',
    region: 'Kanto',
    badges: '8 Insígnias',
    pokedex: '151 Pokémon (Kanto)',
    developer: 'Game Freak',
    director: 'Satoshi Tajiri',
    playtime: '25–35h (Platina ~45h)',
    overview:
      'Edição especial inspirada no anime de Pokémon: você inicia com um Pikachu que segue fora da Pokébola, enfrenta Jessie e James da Equipe Rocket e pode conseguir todos os 3 iniciais de Kanto no mesmo save.',
    highlights: [
      'Pikachu inicial recusa evoluir com Thunder Stone e exibe emoções conforme a amizade.',
      'Bulbasaur (Cerulean), Charmander (Rota 24) e Squirtle (Vermilion) são presentes canônicos da história.',
      'O Eevee do Rival evolui para Jolteon, Flareon ou Vaporeon dependendo das suas 2 primeiras batalhas.',
      'Times de ginásios atualizados (Surge só com Raichu Nv. 28; Koga com 3 Venonats + Venomoth) e Nidoran com Double Kick no Nv. 12.',
    ],
    versionNotes:
      'Ausentes em Yellow (exigem troca com Red/Blue): Weedle/Kakuna/Beedrill, Ekans/Arbok, Raichu, Meowth/Persian, Koffing/Weezing, Jynx, Electabuzz e Magmar.',
    funFacts: [
      'Foi o primeiro jogo da série principal a mostrar um Pokémon acompanhando o treinador pelo mapa — ideia que retornaria anos depois em HeartGold/SoulSilver.',
      'O minigame secreto "Pikachu’s Beach" na casa da Rota 19 permite surfar com Pikachu, mas exigia um Pikachu sabendo Surf (originalmente de eventos ou Pokémon Stadium).',
      'As vozes de Pikachu dentro do jogo são pequenos clipes de áudio digitalizados da dubladora Ikue Otani no pequeno alto-falante do Game Boy.',
    ],
  },
  firered: {
    generation: '3ª Geração (Remake da 1ª)',
    releaseJapan: '29 jan 2004',
    releaseWest: '9 set 2004 (EUA) · 1 out 2004 (EU)',
    region: 'Kanto & Ilhas Sevii',
    badges: '8 Insígnias',
    pokedex: '151 (Kanto) · 386 (Nacional)',
    developer: 'Game Freak',
    director: 'Junichi Masuda',
    playtime: '30–40h (Platina ~65h)',
    overview:
      'Remake fiel de Pokémon Red para Game Boy Advance com gráficos coloridos, tipos Dark/Steel, Abilities, Running Shoes e o inédito arquipélago pós-game das Ilhas Sevii.',
    highlights: [
      'Apresentou o Help System (L/R), Fame Checker, Vs. Seeker (revanche contra treinadores) e Teachy TV.',
      'Pós-game expandido nas Ilhas Sevii (1 a 7) com Pokémon de Johto e revanche fortalecida da Elite Four.',
      'Um Cão Lendário errante (Entei, Raikou ou Suicune) aparece em Kanto conforme seu inicial escolhido.',
      'Mantém a divisão clássica da 3ª Geração: categoria Físico/Especial é definida pelo tipo do golpe.',
    ],
    versionNotes:
      'Exclusivos de FireRed: Ekans, Oddish, Psyduck, Growlithe, Shellder, Scyther, Electabuzz, Wooper, Murkrow, Qwilfish, Delibird, Skarmory e Deoxys (Attack Forme).',
    funFacts: [
      'Foi o primeiro jogo da linha principal a incluir o Wireless Adapter na caixa do cartucho, eliminando o uso do Link Cable para trocas locais.',
      'Mesmo sendo um remake de Kanto, impede a evolução de Golbat para Crobat (e outras evoluções de Johto) até você liberar a National Dex no pós-game.',
      'O tema musical e visual do início recria deliberadamente a sensação nostálgica do Game Boy antes da transição completa para cores vibrantes do GBA.',
    ],
  },
  leafgreen: {
    generation: '3ª Geração (Remake da 1ª)',
    releaseJapan: '29 jan 2004',
    releaseWest: '9 set 2004 (EUA) · 1 out 2004 (EU)',
    region: 'Kanto & Ilhas Sevii',
    badges: '8 Insígnias',
    pokedex: '151 (Kanto) · 386 (Nacional)',
    developer: 'Game Freak',
    director: 'Junichi Masuda',
    playtime: '30–40h (Platina ~65h)',
    overview:
      'Par oficial de FireRed e remake da versão japonesa Pokémon Green para GBA. Entrega a mesma campanha completa de Kanto e Ilhas Sevii com exclusivos próprios e conjunto próprio de conquistas.',
    highlights: [
      'Mesmas melhorias de qualidade de vida de FireRed: Running Shoes, Vs. Seeker e Ilhas Sevii.',
      'Preços diferenciados no Celadon Game Corner (como Porygon por 6.500 fichas em vez de 9.999).',
      'Um dos 3 Cães Lendários errantes aparece após concluir a missão de Ruby & Sapphire nas Sevii.',
      'No RetroAchievements (#788), possui 128 conquistas focadas em coleção, exploração e desafios extras.',
    ],
    versionNotes:
      'Exclusivos de LeafGreen: Sandshrew, Bellsprout, Slowpoke, Vulpix, Staryu, Magmar (no Mt. Ember!), Pinsir, Marill, Misdreavus, Sneasel, Remoraid, Mantine e Deoxys (Defense Forme).',
    funFacts: [
      'LeafGreen foi a primeira vez que o público ocidental recebeu oficialmente um título baseado no Pokémon Green original do Japão (que nunca saiu fora de lá em 1996).',
      'Diferente de Pokémon Blue no Game Boy, Magmar não fica na Pokémon Mansion em LeafGreen — ele foi realocado para os gramados do Mt. Ember na One Island.',
      'A tela título traz um Venusaur imponente em verde-folha, homenageando diretamente a capa clássica japonesa de 1996.',
    ],
  },
  ruby: {
    generation: '3ª Geração',
    releaseJapan: '21 nov 2002',
    releaseWest: '19 mar 2003 (EUA) · 25 jul 2003 (EU)',
    region: 'Hoenn',
    badges: '8 Insígnias',
    pokedex: '202 (Hoenn) · 386 (Nacional)',
    developer: 'Game Freak',
    director: 'Junichi Masuda',
    playtime: '30–40h (Platina ~70h)',
    overview:
      'Estreia de Hoenn no Game Boy Advance, trazendo a dupla Team Magma e o lendário Groudon. Foi um salto enorme na série, inaugurando Abilities, Natures e batalhas em dupla.',
    highlights: [
      'Introduziu Abilities (habilidades passivas), Natures (personalidades), Batalhas em Dupla (2v2), Contests e Secret Bases.',
      'Enfrenta a Team Magma (Maxie) para impedir o despertar descontrolado de Groudon.',
      'Wallace é o 8º Líder de Ginásio (Sootopolis) e Steven Stone é o Campeão da Liga Pokémon.',
      'Latios patrulha Hoenn aleatoriamente no pós-game (e Latias só via Eon Ticket).',
    ],
    versionNotes:
      'Exclusivos de Ruby: Seedot/Nuzleaf/Shiftry, Mawile, Zangoose, Solrock, Groudon e Latios errante.',
    funFacts: [
      'Ruby e Sapphire foram os primeiros jogos da série principal em que não era possível transferir Pokémon das gerações anteriores (Red/Blue/Gold/Silver).',
      'A região de Hoenn foi inspirada na ilha japonesa de Kyushu, girada em 90 graus para privilegiar viagens oceânicas.',
      'Os enigmas dos três Regis (Regirock, Regice e Registeel) utilizam escrita em Braille real no jogo — e o manual físico incluía a tabela de decodificação.',
    ],
  },
  sapphire: {
    generation: '3ª Geração',
    releaseJapan: '21 nov 2002',
    releaseWest: '19 mar 2003 (EUA) · 25 jul 2003 (EU)',
    region: 'Hoenn',
    badges: '8 Insígnias',
    pokedex: '202 (Hoenn) · 386 (Nacional)',
    developer: 'Game Freak',
    director: 'Junichi Masuda',
    playtime: '30–40h (Platina ~70h)',
    overview:
      'Contraparte azul de Ruby no Game Boy Advance: aqui a ameaça principal é a Team Aqua e o titã marinho Kyogre, em uma Hoenn repleta de ilhas, chuvas e rotas subaquáticas (Dive).',
    highlights: [
      'Inaugurou a mecânica de mergulho (HM Dive), climas dinâmicos nas rotas, Secret Bases e Pokémon Contests.',
      'Enfrenta a Team Aqua (Archie) na história principal para deter a tempestade eterna de Kyogre.',
      'Wallace lidera o 8º Ginásio (Sootopolis) e Steven Stone comanda a sala do Campeão.',
      'Latias vaga por Hoenn após o Hall da Fama.',
    ],
    versionNotes:
      'Exclusivos de Sapphire: Lotad/Lombre/Ludicolo, Sableye, Seviper, Lunatone, Kyogre e Latias errante.',
    funFacts: [
      'Em Ruby & Sapphire, um erro conhecido como "Berry Glitch" fazia o relógio interno congelar o crescimento das frutas após exatamente 366 dias — a Nintendo lançou um patch oficial via GameCube e FireRed/LeafGreen.',
      'A habilidade Drizzle de Kyogre tornou-o historicamente um dos lendários mais poderosos do cenário competitivo.',
      'Sableye (exclusivo de Sapphire) não possuía nenhuma fraqueza de tipo até a introdução do tipo Fada na 6ª Geração.',
    ],
  },
  emerald: {
    generation: '3ª Geração (Edição Definitiva)',
    releaseJapan: '16 set 2004',
    releaseWest: '1 mai 2005 (EUA) · 21 out 2005 (EU)',
    region: 'Hoenn & Battle Frontier',
    badges: '8 Insígnias + 7 Símbolos',
    pokedex: '202 (Hoenn) · 386 (Nacional)',
    developer: 'Game Freak',
    director: 'Shigeki Morimoto',
    playtime: '35–50h (Platina 100h+)',
    overview:
      'Considerada por muitos fãs o auge do Game Boy Advance: une as tramas da Team Magma e Team Aqua com Rayquaza no centro do clímax e adiciona a lendária Battle Frontier no pós-game.',
    highlights: [
      'Permite capturar Rayquaza, Groudon e Kyogre (além dos dois fósseis de Hoenn) no mesmo save!',
      'Introduziu a Battle Frontier com 7 instalações desafiadoras (Símbolos de Prata e Ouro).',
      'Sprites animados na entrada de cada batalha, revanche contra líderes de ginásio e área extra de Johto na Safari Zone.',
      'Juan assume o 8º Ginásio enquanto Wallace vira o Campeão da Liga (e Steven torna-se chefe secreto em Meteor Falls).',
    ],
    versionNotes:
      'Apesar de unir os lendários, alguns Pokémon clássicos de Hoenn ficam ausentes em Emerald: Surskit, Meditite, Roselia, Zangoose e Lunatone.',
    funFacts: [
      'No pós-game, a cor escolhida na pergunta da TV (RED ou BLUE) define se Latias ou Latios vagará por Hoenn.',
      'Emerald foi o primeiro jogo Pokémon a permitir efeitos fora de batalha para Abilities, como Flame Body acelerar a eclosão de ovos e Synchronize copiar a Nature de Pokémon selvagens.',
      'A famosa "Cloning Glitch" da Battle Tower de Emerald tornou-se um dos truques mais conhecidos da história dos jogos portáteis.',
    ],
  },
  heartgold: {
    generation: '4ª Geração (Remake da 2ª)',
    releaseJapan: '12 set 2009',
    releaseWest: '14 mar 2010 (EUA) · 26 mar 2010 (EU)',
    region: 'Johto & Kanto',
    badges: '16 Insígnias',
    pokedex: '256 (Johto) · 493 (Nacional)',
    developer: 'Game Freak',
    director: 'Shigeki Morimoto',
    playtime: '45–60h (Platina 90h+)',
    overview:
      'Remake aclamado de Pokémon Gold para Nintendo DS. Combina duas regiões inteiras (Johto e Kanto), divisão Físico/Especial, tela de toque impecável e qualquer um dos 493 Pokémon te seguindo fora da Pokébola.',
    highlights: [
      'Todos os 493 Pokémon disponíveis à época podem andar atrás do treinador pelo mapa.',
      '16 insígnias para conquistar (8 em Johto + 8 em Kanto) e a batalha lendária contra Red no topo do Mt. Silver.',
      'Interface com Running Shoes traváveis na tela de toque, Apricorns/Pokébolas artesanais do Kurt e Pokéathlon.',
      'Ambas as aves lendárias podem ser capturadas: Ho-Oh primeiro na Bell Tower (Nv. 45) e Lugia depois (Nv. 70).',
      'Compatível com o set oficial de Pokémon HeartGold (#7212) no RetroAchievements.',
    ],
    versionNotes:
      'Exclusivos de HeartGold: Mankey, Growlithe, Spinarak, Gligar, Mantine, Phanpy, Sableye, Baltoy, Latias e Kyogre (pós-game).',
    funFacts: [
      'Vinham acompanhados de fábrica pelo Pokéwalker, um pedômetro infravermelho que foi avaliado em estudos independentes como um dos pedômetros mais precisos do mercado.',
      'Foi a primeira e única vez que o sistema de 2 regiões completas (Johto + Kanto) foi refeito em um título de DS.',
      'Você recebe o clássico item "GB Sounds" em Celadon City para alternar toda a trilha sonora entre arranjos de DS e os bipes 8-bit originais de Game Boy Color.',
    ],
  },
  soulsilver: {
    generation: '4ª Geração (Remake da 2ª)',
    releaseJapan: '12 set 2009',
    releaseWest: '14 mar 2010 (EUA) · 26 mar 2010 (EU)',
    region: 'Johto & Kanto',
    badges: '16 Insígnias',
    pokedex: '256 (Johto) · 493 (Nacional)',
    developer: 'Game Freak',
    director: 'Shigeki Morimoto',
    playtime: '45–60h (Platina 90h+)',
    overview:
      'Remake de Pokémon Silver para Nintendo DS com Lugia em destaque. Entrega a mesma épica jornada dupla por Johto e Kanto, controles na tela de toque e seguidores animados no mapa.',
    highlights: [
      'Qualquer Pokémon do seu time pode acompanhar você fora da Pokébola com interações únicas.',
      '16 ginásios completos entre Johto e Kanto, Pokéathlon e revanche dos líderes no Fighting Dojo.',
      'Lugia surge primeiro nas Whirl Islands (Nv. 45) e Ho-Oh fica disponível depois na Bell Tower (Nv. 70).',
      'Compatível com o set dedicado de Pokémon SoulSilver (#39076) no RetroAchievements.',
    ],
    versionNotes:
      'Exclusivos de SoulSilver: Vulpix, Meowth, Ledyba, Delibird, Skarmory, Teddiursa, Mawile, Gulpin, Latios e Groudon (pós-game).',
    funFacts: [
      'SoulSilver e HeartGold usam a mesma engine evoluída de Platinum, tornando as batalhas mais fluidas e incorporando melhorias de menu de toda a 4ª Geração.',
      'Com a captura tanto de Kyogre (HG) quanto de Groudon (SS) e troca entre versões, era possível liberar Rayquaza na Embedded Tower.',
      'Mesmo com o lançamento do Nintendo 3DS e gerações seguintes, o par HGSS permanece consistentemente entre os jogos mais bem avaliados pelos fãs.',
    ],
  },
  diamond: {
    generation: '4ª Geração',
    releaseJapan: '28 set 2006',
    releaseWest: '22 abr 2007 (EUA) · 27 jul 2007 (EU)',
    region: 'Sinnoh',
    badges: '8 Insígnias',
    pokedex: '151 (Sinnoh) · 493 (Nacional)',
    developer: 'Game Freak',
    director: 'Junichi Masuda',
    playtime: '40–50h (Pós-game 75h+)',
    overview:
      'Estreia de Sinnoh no Nintendo DS com o lendário Dialga. Revolucionou o combate competitivo da série ao separar permanentemente ataques Físicos e Especiais de forma individual.',
    highlights: [
      'Introduziu a histórica divisão Físico/Especial por golpe (não mais pelo tipo).',
      'Apresentou o ciclo completo de dia/noite dinâmico, Underground e o primeiro sistema online global (GTS).',
      'Ordem original de ginásios (Maylene 3ª → Crasher Wake 4ª → Fantina 5ª) e Liga com Garchomp Nv. 66.',
      'Pós-game inclui Turnback Cave (Giratina Nv. 70), Stark Mountain (Heatran Nv. 70), Cresselia, Rotom e Eevee.',
      'Compatível com o set oficial de 121 conquistas do RetroAchievements (#9852).',
    ],
    versionNotes:
      'Exclusivos de Diamond: Cranidos/Rampardos (Skull Fossil), Stunky/Skuntank, Murkrow/Honchkrow, Scyther, Seel, Larvitar, Aron, Kecleon, Poochyena e Dialga.',
    funFacts: [
      'Foi o primeiro jogo da linha principal com suporte a Wi-Fi global (Nintendo Wi-Fi Connection) e chat por voz local.',
      'Muitos Pokémon clássicos de gerações antigas (como Magmar, Electabuzz, Rhydon e Togetic) ganharam novas evoluções em Sinnoh.',
    ],
  },
  pearl: {
    generation: '4ª Geração',
    releaseJapan: '28 set 2006',
    releaseWest: '22 abr 2007 (EUA) · 27 jul 2007 (EU)',
    region: 'Sinnoh',
    badges: '8 Insígnias',
    pokedex: '151 (Sinnoh) · 493 (Nacional)',
    developer: 'Game Freak',
    director: 'Junichi Masuda',
    playtime: '40–50h (Pós-game 75h+)',
    overview:
      'Versão irmã de Diamond para Nintendo DS estrelando Palkia, o Pokémon Espacial. Compartilha toda a jornada original de Sinnoh com exclusivos próprios, o Armor Fossil (Shieldon) e compatibilidade com o set oficial de 210 conquistas do RetroAchievements (#25369).',
    highlights: [
      'Estreia a divisão Físico/Especial por golpe, ciclo dia/noite e o Underground de Sinnoh.',
      'Palkia (Água/Dragão Nv. 47) no Spear Pillar com apenas duas fraquezas (Dragão e, em gerações futuras, Fada).',
      'Ordem original de ginásios (Maylene 3ª → Crasher Wake 4ª → Fantina 5ª) e Cynthia com Garchomp Nv. 66.',
      'Guia pronto para uso — basta adicionar a capa oficial depois.',
    ],
    versionNotes:
      'Exclusivos de Pearl: Shieldon/Bastiodon (Armor Fossil), Glameow/Purugly, Misdreavus/Mismagius, Pinsir, Slowpoke, Houndour, Spheal, Bagon, Stantler e Palkia.',
    funFacts: [
      'Pearl e Diamond venderam juntos mais de 17 milhões de cópias no Nintendo DS, tornando-se um dos maiores sucessos do portátil.',
      'Palkia é o único lendário principal da 4ª Geração do tipo Água/Dragão — uma combinação defensiva lendária na época.',
    ],
  },
  platinum: {
    generation: '4ª Geração (Edição Definitiva)',
    releaseJapan: '13 set 2008',
    releaseWest: '22 mar 2009 (EUA) · 22 mai 2009 (EU)',
    region: 'Sinnoh & Distortion World',
    badges: '8 Insígnias + Battle Frontier',
    pokedex: '210 (Sinnoh) · 493 (Nacional)',
    developer: 'Game Freak',
    director: 'Takeshi Kawachimaru',
    playtime: '40–55h (Em preparação)',
    overview:
      'Versão expandida e aprimorada de Diamond & Pearl para Nintendo DS. Introduz o icônico Distortion World com Giratina (Origin Forme), expande a Sinnoh Dex para 210 espécies e traz uma nova Battle Frontier.',
    highlights: [
      'Motor de batalha e Surf significativamente mais rápidos que Diamond & Pearl.',
      'Aventura exclusiva pelo Distortion World com física invertida e Giratina Origin Forme.',
      'Retorno da Battle Frontier com 5 instalações, Villa personalizável e revanche dos líderes no Battleground.',
      'Compatível com o set oficial de 101 conquistas do RetroAchievements (#11732).',
    ],
    versionNotes:
      'Reúne Dialga e Palkia no mesmo save (Spear Pillar), além de ambos os fósseis (Skull e Armor) e Eevee dado por Bebe em Hearthome.',
    funFacts: [
      'A gravidade alternativa e a perspectiva 3D do Distortion World tornaram-se um dos momentos técnicos mais marcantes do Nintendo DS.',
      'Platinum corrigiu a famosa falta de Pokémon de Fogo em Diamond & Pearl adicionando Houndour, Magmar e Flareon diretamente à Sinnoh Dex expandida.',
    ],
  },
  gold: {
    generation: '2ª Geração',
    releaseJapan: '21 nov 1999',
    releaseWest: '15 out 2000 (EUA) · 6 abr 2001 (EU)',
    region: 'Johto & Kanto',
    badges: '16 Insígnias',
    pokedex: '251 (Nacional)',
    developer: 'Game Freak',
    director: 'Satoshi Tajiri',
    playtime: '35–50h (Pós-game 70h+)',
    overview:
      'A lendária continuação da 1ª Geração no Game Boy Color. Estreia Johto com 100 novos Pokémon, tipos Noturno e Aço, ciclo dia/noite em tempo real e retorno completo a Kanto até o duelo final contra Red.',
    highlights: [
      'Apresentou os tipos Dark e Steel, Breeding (ovos), Held Items e o histórico relógio interno dia/noite.',
      'Após vencer a Liga de Johto, embarque no S.S. Aqua e conquiste as 8 insígnias clássicas de Kanto.',
      'Rainbow Wing em Johto libera Ho-Oh (Nv. 40); Silver Wing em Pewter City libera Lugia (Nv. 70).',
      'Compatível com o set oficial de 72 conquistas do RetroAchievements (#576).',
    ],
    versionNotes:
      'Exclusivos de Gold: Mankey/Primeape, Growlithe/Arcanine, Spinarak/Ariados, Gligar, Teddiursa/Ursaring e Mantine.',
    funFacts: [
      'Foi o primeiro jogo da franquia a permitir viajar entre duas regiões inteiras no mesmo cartucho.',
      'O programador Satoru Iwata ajudou a comprimir os gráficos de Gold & Silver para caberem com folga no cartucho de GBC, liberando espaço para Kanto!',
    ],
  },
  silver: {
    generation: '2ª Geração',
    releaseJapan: '21 nov 1999',
    releaseWest: '15 out 2000 (EUA) · 6 abr 2001 (EU)',
    region: 'Johto & Kanto',
    badges: '16 Insígnias',
    pokedex: '251 (Nacional)',
    developer: 'Game Freak',
    director: 'Satoshi Tajiri',
    playtime: '35–50h (Pós-game 70h+)',
    overview:
      'Versão irmã de Pokémon Gold para Game Boy Color estrelada por Lugia. Combina toda a campanha dupla de Johto e Kanto com exclusivos próprios (como Skarmory, Donphan e Ninetales) e o duelo épico contra Red no Mt. Silver.',
    highlights: [
      'Estreia os tipos Dark e Steel, ciclo dia/noite, dias da semana e a Time Capsule para trocas com a Gen 1.',
      'Silver Wing em Johto libera Lugia (Nv. 40) nas Whirl Islands; Rainbow Wing em Pewter libera Ho-Oh (Nv. 70).',
      'Traz exclusivos clássicos como Skarmory, Delibird, Phanpy/Donphan, Vulpix e Meowth.',
      'Compatível com o set oficial de 75 conquistas do RetroAchievements (#722).',
    ],
    versionNotes:
      'Exclusivos de Silver: Vulpix/Ninetales, Meowth/Persian, Ledyba/Ledian, Delibird, Phanpy/Donphan e Skarmory.',
    funFacts: [
      'Gold & Silver venderam juntos mais de 23 milhões de cópias, sendo o segundo par mais vendido da era Game Boy.',
      'Em Gold & Silver (diferente de Crystal), os três Cães Lendários (Raikou, Entei e Suicune) são todos errantes!',
    ],
  },
  crystal: {
    generation: '2ª Geração',
    releaseJapan: '14 dez 2000',
    releaseWest: '29 jul 2001 (EUA) · 2 nov 2001 (EU)',
    region: 'Johto & Kanto',
    badges: '16 Insígnias',
    pokedex: '251 (Nacional)',
    developer: 'Game Freak',
    director: 'Satoshi Tajiri',
    playtime: '40–60h (Pós-game 80h+)',
    overview:
      'A edição definitiva da 2ª Geração no Game Boy Color. Traz enredo expandido focado em Suicune e Eusine, estreia da protagonista feminina (Kris), sprites animados, Battle Tower, Move Tutor, Odd Egg e o duelo lendário contra Red.',
    highlights: [
      'Primeiro jogo da franquia com opção de jogar como protagonista feminina (Kris) e sprites animados em batalha.',
      'Estreia a Battle Tower (Rota 40), Odd Egg com alta chance Shiny, Move Tutor em Goldenrod e Buena’s Password.',
      'Suicune ganha encontro fixo (Nv. 40) na Tin Tower usando a Clear Bell; Lugia e Ho-Oh aparecem no Nv. 60.',
      'Compatível com o set oficial de 113 conquistas do RetroAchievements (#810).',
    ],
    versionNotes:
      'Reúne quase todos os exclusivos de Gold e Silver juntos, mas não possui Mareep, Girafarig, Remoraid, Vulpix e Mankey selvagens.',
    funFacts: [
      'Na versão internacional, o Odd Egg tem 14% de chance de chocar um bebê Pokémon Shiny — muito acima do padrão 1/8192!',
      'Foi o primeiro jogo da série principal a exibir o nome da rota/cidade em uma pequena placa ao entrar no local.',
    ],
  },
  black: {
    generation: '5ª Geração',
    releaseJapan: '18 set 2010',
    releaseWest: '6 mar 2011 (EUA) · 4 mar 2011 (EU)',
    region: 'Unova',
    badges: '8 Insígnias',
    pokedex: '156 (Unova)',
    developer: 'Game Freak',
    director: 'Junichi Masuda',
    playtime: '35–45h (Pós-game 70h+)',
    overview:
      'Estreia de Unova no Nintendo DS com 156 Pokémon inéditos até o pós-game, TMs de uso infinito, estações do ano e a trama marcante de N, Ghetsis e da Team Plasma.',
    highlights: [
      'Apenas Pokémon da 5ª Geração aparecem antes dos créditos finais.',
      'TMs agora têm uso infinito pela primeira vez na história da franquia.',
      'Black City (leste de Unova) traz batalhas diárias e loja de pedras e itens raros.',
      'Drayden lidera o 8º Ginásio (Opelucid City futurista) e Reshiram é capturado no Castelo de N.',
      'Compatível com o ID oficial do RetroAchievements (#3887 · 118 conquistas).',
    ],
    versionNotes:
      'Exclusivos de Black: Reshiram, Cottonee/Whimsicott, Gothita/Gothorita/Gothitelle, Vullaby/Mandibuzz, Tornadus, Black City e Drayden.',
    funFacts: [
      'Foi a primeira vez desde Red & Blue em 1996 que uma geração ofereceu um elenco 100% novo durante toda a história principal.',
      'Os gráficos usam sprites totalmente animados durante toda a batalha e ângulos de câmera 3D dinâmicos na Skyarrow Bridge e Castelia City.',
    ],
  },
  white: {
    generation: '5ª Geração',
    releaseJapan: '18 set 2010',
    releaseWest: '6 mar 2011 (EUA) · 4 mar 2011 (EU)',
    region: 'Unova',
    badges: '8 Insígnias',
    pokedex: '156 (Unova)',
    developer: 'Game Freak',
    director: 'Junichi Masuda',
    playtime: '35–45h (Pós-game 70h+)',
    overview:
      'Contraparte de Black no Nintendo DS estrelando Zekrom. Entrega a mesma campanha completa de Unova com 156 Pokémon inéditos, White Forest, Opelucid City tradicional e a líder Iris.',
    highlights: [
      'Elenco 100% novo de Unova durante toda a campanha principal.',
      'White Forest permite capturar dezenas de Pokémon clássicos de Kanto a Sinnoh no pós-game.',
      'Iris lidera o 8º Ginásio (Opelucid City tradicional) e Zekrom é capturado no Castelo de N.',
      'TMs infinitos, batalhas triplas/rotacionais e Battle Subway com Ingo e Emmet.',
      'Compatível com o ID oficial do RetroAchievements (#16211 · 73 conquistas).',
    ],
    versionNotes:
      'Exclusivos de White: Zekrom, Petilil/Lilligant, Solosis/Duosion/Reuniclus, Rufflet/Braviary, Thundurus, White Forest e Iris.',
    funFacts: [
      'O tema visual de White contrasta natureza e tradição com o estilo tecnológico e urbano de Black.',
      'Landorus só desperta no Abundant Shrine quando Tornadus (Black) e Thundurus (White) estão juntos na equipe.',
    ],
  },
  black2: {
    generation: '5ª Geração (Sequência)',
    releaseJapan: '23 jun 2012',
    releaseWest: '7 out 2012 (EUA) · 12 out 2012 (EU)',
    region: 'Unova (2 anos depois)',
    badges: '8 Insígnias',
    pokedex: '301 (Nova Unova Dex)',
    developer: 'Game Freak',
    director: 'Takao Unno',
    playtime: '40–50h (Pós-game 90h+)',
    overview:
      'Sequência direta de Pokémon Black no Nintendo DS, dois anos após a queda do Castelo de N. Traz nova rota inicial, 301 Pokémon na Unova Dex, Black Kyurem, Pokémon World Tournament, Black Tower e Challenge Mode.',
    highlights: [
      'Pokédex Regional expandida para 301 espécies com clássicos de Kanto a Sinnoh desde o começo (Riolu, Mareep, Magnemite, Eevee).',
      'Novos líderes de ginásio (Cheren, Roxie e Marlon) e Iris como Campeã da Liga Pokémon.',
      'Key System: desbloqueia Challenge Mode Key e Iron Key (Registeel) no Unova Link.',
      'Vencer Benga na Área 10 da Black Tower rende um Gible Shiny (Nv. 1)!',
      'Inclui dezenas de lendários pós-game: Zekrom, Kyurem, Latios, Cresselia, Heatran, Trio do Lago e Regis.',
      'Compatível com o ID oficial do RetroAchievements (#5853).',
    ],
    versionNotes:
      'Exclusivos de Black 2: Zekrom/Black Kyurem, Latios, Registeel (Iron Key), Magby, Buneary, Spoink, Heracross, Gothita, Vullaby, Cottonee, Gible Shiny e Black City/Tower.',
    funFacts: [
      'Foram as primeiras sequências numéricas diretas da série principal Pokémon, continuando a história do mesmo continente dois anos depois.',
      'O Pokémon World Tournament (PWT) permite enfrentar todos os líderes de ginásio e campeões das gerações 1 a 5!',
    ],
  },
  white2: {
    generation: '5ª Geração (Sequência)',
    releaseJapan: '23 jun 2012',
    releaseWest: '7 out 2012 (EUA) · 12 out 2012 (EU)',
    region: 'Unova (2 anos depois)',
    badges: '8 Insígnias',
    pokedex: '301 (Nova Unova Dex)',
    developer: 'Game Freak',
    director: 'Takao Unno',
    playtime: '40–50h (Pós-game 90h+)',
    overview:
      'Sequência direta de Pokémon White no Nintendo DS, dois anos depois da história original. Estrela White Kyurem, 301 Pokémon na Unova Dex, Pokémon World Tournament, White Treehollow e Easy Mode.',
    highlights: [
      'Pokédex Regional expandida para 301 espécies misturando Unova com favoritos de Kanto a Sinnoh desde o início.',
      'Novos líderes (Cheren, Roxie e Marlon), Pokéstar Studios e Iris como Campeã de Unova.',
      'Key System: desbloqueia Easy Mode Key e Iceberg Key (Regice) no Unova Link.',
      'Vencer Benga na Área 10 da White Treehollow rende um Dratini Shiny (Nv. 1)!',
      'Compatível com o ID oficial do RetroAchievements (#16197).',
    ],
    versionNotes:
      'Exclusivos de White 2: Reshiram/White Kyurem, Latias, Regice (Iceberg Key), Elekid, Skitty, Numel, Pinsir, Solosis, Rufflet, Petilil, Dratini Shiny e White Forest/Treehollow.',
    funFacts: [
      'A campanha de B2W2 permite capturar um Haxorus Shiny garantido (Nv. 60) na Nature Preserve após ver os 297 Pokémon da Unova Dex.',
      'Em White 2, a Rota 4 preserva ruínas antigas do deserto, enquanto em Black 2 ela se tornou uma área urbana moderna.',
    ],
  },
  x: {
    generation: '6ª Geração',
    releaseJapan: '12 out 2013',
    releaseWest: '12 out 2013 (Mundial)',
    region: 'Kalos',
    badges: '8 Insígnias + Objetivos & Marcos',
    pokedex: '457 (Kalos: Central, Costeira e Montanha)',
    developer: 'Game Freak',
    director: 'Junichi Masuda',
    playtime: '35–45h (Pós-game 70h+)',
    overview:
      'Estreia da série principal em 3D no Nintendo 3DS. Apresenta a região de Kalos, inspirada na França, o tipo Fada (Fairy), as Mega Evoluções, o lendário Xerneas e o modo de acompanhamento por Objetivos & Marcos.',
    highlights: [
      'Primeiro título da série principal com lançamento mundial simultâneo e gráficos totalmente em 3D.',
      'Introduz o tipo Fada (Fairy), as Mega Evoluções (Charizardite X, Mewtwonite X e outras) e o Super Training.',
      'Pokédex de Kalos dividida em 3 seções — Central (153), Costeira (153) e Montanha (151), totalizando 457 espécies.',
      'Pós-game completo com episódios do Looker em Lumiose City, Kiloude City, Battle Maison, Battle Chateau, Zygarde e Mewtwo.',
      'Este título não possui conquistas no RetroAchievements; o guia utiliza o checklist manual de Objetivos & Marcos.',
    ],
    versionNotes:
      'Exclusivos de Pokémon X: Xerneas, Swirlix/Slurpuff, Clauncher/Clawitzer, Staryu/Starmie, Pinsir, Houndour/Houndoom, Poochyena/Mightyena, Aron/Lairon/Aggron, Sawk, além das Mega Stones Charizardite X, Mewtwonite X, Pinsirite, Manectite e Tyranitarite. Fontes: Pokémon Mythology e Wiki de Pokémon.',
    funFacts: [
      'A ave lendária errante de Kanto muda conforme o inicial escolhido em Kalos: Chespin libera Articuno, Fennekin libera Zapdos e Froakie libera Moltres.',
      'O estilo máximo em Lumiose City libera descontos de táxi, novos cortes de cabelo e reduz drasticamente o preço das Mega Stones dos iniciais de Kanto no Stone Emporium.',
    ],
  },
  y: {
    generation: '6ª Geração',
    releaseJapan: '12 out 2013',
    releaseWest: '12 out 2013 (Mundial)',
    region: 'Kalos',
    badges: '8 Insígnias + Objetivos & Marcos',
    pokedex: '457 (Kalos: Central, Costeira e Montanha)',
    developer: 'Game Freak',
    director: 'Junichi Masuda',
    playtime: '35–45h (Pós-game 70h+)',
    overview:
      'Versão irmã de Pokémon X no Nintendo 3DS, estrelada por Yveltal. Entrega a mesma campanha completa por Kalos com exclusivos próprios, Mega Evoluções, tipo Fada e acompanhamento por Objetivos & Marcos.',
    highlights: [
      'Estreia mundial da 6ª Geração com visuais em 3D, personalização do treinador, O-Powers e Super Training.',
      'Yveltal (Noturno/Voador Nv. 50) no Team Flare Secret HQ com o golpe assinatura Oblivion Wing.',
      'Pokédex de Kalos dividida em 3 seções — Central (153), Costeira (153) e Montanha (151), totalizando 457 espécies.',
      'Pós-game completo com episódios do Looker, Battle Maison, Battle Chateau, Zygarde, Mewtwo e ave lendária errante.',
      'Este título não possui conquistas no RetroAchievements; o guia utiliza o checklist manual de Objetivos & Marcos.',
    ],
    versionNotes:
      'Exclusivos de Pokémon Y: Yveltal, Spritzee/Aromatisse, Skrelp/Dragalge, Shellder/Cloyster, Heracross, Electrike/Manectric, Purrloin/Liepard, Larvitar/Pupitar/Tyranitar, Throh, além das Mega Stones Charizardite Y, Mewtwonite Y, Heracronite, Houndoominite e Aggronite. Fontes: Pokémon Mythology e Wiki de Pokémon.',
    funFacts: [
      'A primeira versão de Pokémon Y mantém os lendários Xerneas/Yveltal com taxa de captura elevada na história para agilizar a sequência narrativa da base da Team Flare.',
      'No Battle Chateau de Kalos, é possível alcançar o título máximo de Grand Duke ou Grand Duchess e enfrentar os próprios Líderes de Ginásio, a Elite Four e a Campeã Diantha.',
    ],
  },
  omegaruby: {
    generation: '6ª Geração (Remake de Gen 3)',
    releaseJapan: '21 nov 2014',
    releaseWest: '21 nov 2014 (NA/AU) · 28 nov 2014 (EU)',
    region: 'Hoenn',
    badges: '8 Insígnias + Objetivos & Marcos',
    pokedex: '211 (Hoenn atualizada)',
    developer: 'Game Freak',
    director: 'Shigeru Ohmori',
    playtime: '30–40h (Pós-game 70h+)',
    overview:
      'Reimaginação em 3D de Pokémon Ruby no Nintendo 3DS: explore uma Hoenn renovada com Mega Evoluções, DexNav, Soaring sobre Mega Latios, Contest Spectacular, Secret Bases, o inédito Delta Episode (Rayquaza e Deoxys) e o lendário Primal Groudon.',
    highlights: [
      'Pokédex de Hoenn atualizada com 211 registros e novas Mega Evoluções (Mega Sceptile, Mega Swampert e Mega Metagross).',
      'Team Magma lidera a trama em torno de Primal Groudon (Terra/Fogo).',
      'Delta Episode no pós-game envolvendo Zinnia, Mega Rayquaza e Deoxys no espaço.',
      'DexNav, Soaring pelos céus, Mirage Spots com lendários de várias gerações e checklist de Objetivos & Marcos.',
    ],
    versionNotes:
      'Exclusivos de Pokémon Omega Ruby: Primal Groudon, Seedot/Nuzleaf/Shiftry, Mawile, Zangoose, Solrock, Latios (história), Ho-Oh, Palkia, Tornadus e Reshiram. Fontes: Pokémon Mythology e Wiki de Pokémon.',
    funFacts: [
      'Ao usar a Eon Flute no pós-game, você voa livremente pelo céu de Hoenn nas costas de Mega Latios para encontrar Mirage Spots diários.',
      'O Delta Episode é o primeiro arco pós-game principal a permitir a captura de um Pokémon mítico (Deoxys) diretamente na campanha sem depender de evento.',
    ],
  },
  alphasapphire: {
    generation: '6ª Geração (Remake de Gen 3)',
    releaseJapan: '21 nov 2014',
    releaseWest: '21 nov 2014 (NA/AU) · 28 nov 2014 (EU)',
    region: 'Hoenn',
    badges: '8 Insígnias + Objetivos & Marcos',
    pokedex: '211 (Hoenn atualizada)',
    developer: 'Game Freak',
    director: 'Shigeru Ohmori',
    playtime: '30–40h (Pós-game 70h+)',
    overview:
      'Reimaginação em 3D de Pokémon Sapphire no Nintendo 3DS: viva Hoenn com Mega Evoluções, DexNav, Soaring sobre Mega Latias, Contest Spectacular, Secret Bases, o inédito Delta Episode (Rayquaza e Deoxys) e o lendário Primal Kyogre.',
    highlights: [
      'Pokédex de Hoenn atualizada com 211 registros e novas Mega Evoluções (Mega Sceptile, Mega Swampert e Mega Metagross).',
      'Team Aqua lidera a trama em torno de Primal Kyogre (Água).',
      'Delta Episode no pós-game envolvendo Zinnia, Mega Rayquaza e Deoxys no espaço.',
      'DexNav, Soaring pelos céus, Mirage Spots com lendários de várias gerações e checklist de Objetivos & Marcos.',
    ],
    versionNotes:
      'Exclusivos de Pokémon Alpha Sapphire: Primal Kyogre, Lotad/Lombre/Ludicolo, Sableye, Seviper, Lunatone, Latias (história), Lugia, Dialga, Thundurus e Zekrom. Fontes: Pokémon Mythology e Wiki de Pokémon.',
    funFacts: [
      'Ao usar a Eon Flute no pós-game, você voa livremente pelo céu de Hoenn nas costas de Mega Latias para explorar Mirage Spots e portais lendários.',
      'O Delta Episode é o primeiro arco pós-game principal a permitir a captura de um Pokémon mítico (Deoxys) diretamente na campanha sem depender de evento.',
    ],
  },
  sun: {
    generation: '7ª Geração',
    releaseJapan: '18 nov 2016',
    releaseWest: '18 nov 2016 (NA/JP) · 23 nov 2016 (EU)',
    region: 'Alola',
    badges: '4 Ilhas / Provas & Kahunas + Objetivos & Marcos',
    pokedex: '302 (Alola)',
    developer: 'Game Freak',
    director: 'Shigeru Ohmori',
    playtime: '35–45h (Pós-game 70h+)',
    overview:
      'Aventura tropical no arquipélago de Alola no Nintendo 3DS. Substitui ginásios pelas Provas da Ilha e Kahunas, introduz formas regionais de Alola, Z-Moves, Ultra Beasts, Poké Ride (sem HMs!), Solgaleo e acompanhamento por Objetivos & Marcos.',
    highlights: [
      'Pokédex de Alola com 302 registros e as estreantes formas regionais de Alola.',
      'Horário normal alinhado ao relógio do console (12h à frente de Pokémon Moon).',
      'Trama envolvendo a Aether Foundation, Ultra Beasts e o lendário Solgaleo (Psíquico/Aço).',
      'Pós-game com missão do Looker, Battle Tree, Battle Royal Dome, Poké Pelago, Festival Plaza e Island Scan.',
    ],
    versionNotes:
      'Exclusivos de Pokémon Sun: Solgaleo, Passimian, Turtonator, Lycanroc forma Midday, Buzzwole e Kartana. Fontes: Pokémon Mythology e Wiki de Pokémon.',
    funFacts: [
      'Sun e Moon eliminaram os HMs pela primeira vez na série principal, substituindo-os pelo sistema Poké Ride.',
      'Ao evoluir Rockruff durante o dia em Sun ele vira Lycanroc Midday; à noite em Moon vira Lycanroc Midnight.',
    ],
  },
  moon: {
    generation: '7ª Geração',
    releaseJapan: '18 nov 2016',
    releaseWest: '18 nov 2016 (NA/JP) · 23 nov 2016 (EU)',
    region: 'Alola',
    badges: '4 Ilhas / Provas & Kahunas + Objetivos & Marcos',
    pokedex: '302 (Alola)',
    developer: 'Game Freak',
    director: 'Shigeru Ohmori',
    playtime: '35–45h (Pós-game 70h+)',
    overview:
      'Versão irmã de Pokémon Sun em Alola com o relógio deslocado em 12 horas (horário invertido!), estrelada por Lunala. Mesma campanha tropical com Provas, Kahunas, Z-Moves, formas de Alola, Ultra Beasts e Objetivos & Marcos.',
    highlights: [
      'Pokédex de Alola com 302 registros e as estreantes formas regionais de Alola.',
      'Horário do jogo invertido em 12 horas em relação ao relógio do 3DS (dia real = noite em Alola).',
      'Trama envolvendo a Aether Foundation, Ultra Beasts e o lendário Lunala (Psíquico/Fantasma).',
      'Pós-game com missão do Looker, Battle Tree, Battle Royal Dome, Poké Pelago, Festival Plaza e Island Scan.',
    ],
    versionNotes:
      'Exclusivos de Pokémon Moon: Lunala, Oranguru, Drampa, Lycanroc forma Midnight, Celesteela e Guzzlord. Fontes: Pokémon Mythology e Wiki de Pokémon.',
    funFacts: [
      'Por causa do horário invertido em 12 horas, jogar Pokémon Moon durante a tarde é equivalente à madrugada em Alola — facilitando evoluções noturnas!',
      'Após entrar no Hall of Fame, você pode atravessar a fenda do Altar of the Moone no horário invertido para obter um segundo Cosmog no Lake of the Sunne.',
    ],
  },
  ultrasun: {
    generation: '7ª Geração (Versão Expandida)',
    releaseJapan: '17 nov 2017',
    releaseWest: '17 nov 2017 (Mundial)',
    region: 'Alola',
    badges: '4 Ilhas / Provas & Kahunas + Objetivos & Marcos',
    pokedex: '403 (Alola expandida)',
    developer: 'Game Freak',
    director: 'Kazumasa Iwao',
    playtime: '40–50h (Pós-game 90h+)',
    overview:
      'Versão expandida de Pokémon Sun no Nintendo 3DS. Apresenta o Ultra Recon Squad, Ultra Megalopolis, Ultra Necrozma, Dusk Mane Necrozma, Mantine Surf, Totem Stickers, Battle Agency, episódio Team Rainbow Rocket e Pokédex de Alola ampliada para 403 registros.',
    highlights: [
      'Pokédex de Alola expandida para 403 registros, incluindo Poipole, Naganadel e Blacephalon.',
      'Horário normal alinhado ao relógio do console (12h à frente de Ultra Moon).',
      'Ultra Warp Ride permite caçar lendários de todas as gerações anteriores nos Ultra Wormholes.',
      'Episódio pós-game Team Rainbow Rocket reunindo todos os vilões clássicos liderados por Giovanni.',
    ],
    versionNotes:
      'Exclusivos de Pokémon Ultra Sun: Dusk Mane Necrozma (Solgaleo), Passimian, Turtonator, Lycanroc forma Midday, Buzzwole, Kartana e Blacephalon. Fontes: Pokémon Mythology e Wiki de Pokémon.',
    funFacts: [
      'Ultra Sun e Ultra Moon são os últimos jogos da série principal lançados para o Nintendo 3DS.',
      'É possível usar Mantine Surf entre as 4 ilhas de Alola para ganhar Battle Points (BP) e aprender golpes raros de Move Tutor.',
    ],
  },
  ultramoon: {
    generation: '7ª Geração (Versão Expandida)',
    releaseJapan: '17 nov 2017',
    releaseWest: '17 nov 2017 (Mundial)',
    region: 'Alola',
    badges: '4 Ilhas / Provas & Kahunas + Objetivos & Marcos',
    pokedex: '403 (Alola expandida)',
    developer: 'Game Freak',
    director: 'Kazumasa Iwao',
    playtime: '40–50h (Pós-game 90h+)',
    overview:
      'Versão expandida de Pokémon Moon no Nintendo 3DS com horário invertido em 12 horas! Traz Ultra Recon Squad, Ultra Megalopolis, Ultra Necrozma, Dawn Wings Necrozma, Mantine Surf, Totem Stickers, Battle Agency, episódio Team Rainbow Rocket e 403 registros na Pokédex.',
    highlights: [
      'Pokédex de Alola expandida para 403 registros, incluindo Poipole, Naganadel e Stakataka.',
      'Horário do jogo invertido em 12 horas em relação ao relógio do console.',
      'Ultra Warp Ride permite caçar lendários de todas as gerações anteriores nos Ultra Wormholes.',
      'Episódio pós-game Team Rainbow Rocket reunindo todos os vilões clássicos liderados por Giovanni.',
    ],
    versionNotes:
      'Exclusivos de Pokémon Ultra Moon: Dawn Wings Necrozma (Lunala), Oranguru, Drampa, Lycanroc forma Midnight, Celesteela, Guzzlord e Stakataka. Fontes: Pokémon Mythology e Wiki de Pokémon.',
    funFacts: [
      'Reunindo 100 Totem Stickers espalhados pelas 4 ilhas, Samson Oak presenteia você com versões gigantes (Totem-sized) de Pokémon exclusivos da versão!',
      'Na Battle Agency do Festival Plaza você pode atingir o Grade 50 usando Pokémon emprestados e vencer chefes de organizações vilãs.',
    ],
  },
  letsgopikachu: {
    generation: '7ª Geração (Remake de Yellow no Switch)',
    releaseJapan: '16 nov 2018',
    releaseWest: '16 nov 2018 (Mundial)',
    region: 'Kanto',
    badges: '8 Insígnias + Objetivos & Marcos',
    pokedex: '153 (Kanto + Meltan e Melmetal)',
    developer: 'Game Freak',
    director: 'Junichi Masuda',
    playtime: '25–35h (Pós-game 60h+)',
    overview:
      'Reimaginação de Pokémon Yellow no Nintendo Switch protagonizada por Pikachu como parceiro fixo. Traz encontros visíveis no mapa, mecânica de captura via Catch Combo, Mega Evoluções, formas de Alola, GO Park (Meltan/Melmetal) e acompanhamento por Objetivos & Marcos.',
    highlights: [
      'Pokédex de Kanto com 153 registros (#001 Bulbasaur a #151 Mew, além de #808 Meltan e #809 Melmetal).',
      'Pikachu parceiro recusa Thunder Stone, viaja fora da Pokébola e aprende movimentos exclusivos (Zippy Zap, Splishy Splash e Floaty Fall).',
      'Mega Evoluções disponíveis em Kanto (Charizard X/Y, Venusaur, Blastoise, Mewtwo X/Y e mais), além das formas regionais de Alola por trocas em Centros Pokémon.',
      'Pós-game completo com Mewtwo na Cerulean Cave, batalhas especiais contra Green, Blue e Red, revanches dos líderes e Master Trainers.',
    ],
    versionNotes:
      'Exclusivos de Pokémon Let’s Go, Pikachu!: Pikachu parceiro, Oddish/Gloom/Vileplume, Sandshrew/Sandslash (+ Alola), Growlithe/Arcanine, Grimer/Muk (+ Alola), Mankey/Primeape e Scyther. Fontes: Pokémon Mythology e Wiki de Pokémon.',
    funFacts: [
      'Os três iniciais clássicos de Kanto (Bulbasaur, Charmander e Squirtle) podem ser recebidos gratuitamente de NPCs ao atingir metas de capturas na Pokédex.',
      'Após derrotar 6 Master Trainers no pós-game, Red aparece do lado de fora do Indigo Plateau com uma equipe de nível 85.',
    ],
  },
  letsgoeevee: {
    generation: '7ª Geração (Remake de Yellow no Switch)',
    releaseJapan: '16 nov 2018',
    releaseWest: '16 nov 2018 (Mundial)',
    region: 'Kanto',
    badges: '8 Insígnias + Objetivos & Marcos',
    pokedex: '153 (Kanto + Meltan e Melmetal)',
    developer: 'Game Freak',
    director: 'Junichi Masuda',
    playtime: '25–35h (Pós-game 60h+)',
    overview:
      'Reimaginação de Pokémon Yellow no Nintendo Switch protagonizada por Eevee como parceiro fixo. Traz encontros visíveis no mapa, Catch Combo, Mega Evoluções, formas de Alola, GO Park (Meltan/Melmetal) e acompanhamento por Objetivos & Marcos.',
    highlights: [
      'Pokédex de Kanto com 153 registros (#001 Bulbasaur a #151 Mew, além de #808 Meltan e #809 Melmetal).',
      'Eevee parceiro recusa evolução e aprende 8 golpes secretos exclusivos cobrindo múltiplos tipos (Bouncy Bubble, Buzzy Buzz, Sizzly Slide, Glitzy Glow, Baddy Bad, Sappy Seed, Freezy Frost e Sparkly Swirl).',
      'Mega Evoluções disponíveis em Kanto, além das formas regionais de Alola obtidas com NPCs em Centros Pokémon.',
      'Pós-game completo com Mewtwo, Green, Blue, Red, revanches dos 8 Líderes de Ginásio e Master Trainers.',
    ],
    versionNotes:
      'Exclusivos de Pokémon Let’s Go, Eevee!: Eevee parceiro, Bellsprout/Weepinbell/Victreebel, Vulpix/Ninetales (+ Alola), Meowth/Persian (+ Alola), Ekans/Arbok, Koffing/Weezing e Pinsir. Fontes: Pokémon Mythology e Wiki de Pokémon.',
    funFacts: [
      'O parceiro Eevee possui status base elevados e acesso a 8 movimentos exclusivos de assinatura que aplicam efeitos extras como cura e barreiras.',
      'Conectando o Nintendo Switch ao Pokémon GO pelo GO Park em Fuchsia City, você recebe a Mystery Box para capturar Meltan e evoluir Melmetal.',
    ],
  },
  sword: {
    generation: '8ª Geração',
    releaseJapan: '15 nov 2019',
    releaseWest: '15 nov 2019 (Mundial)',
    region: 'Galar',
    badges: '8 Insígnias + Objetivos & Marcos',
    pokedex: '400 (Galar) + Isle of Armor & Crown Tundra',
    developer: 'Game Freak',
    director: 'Shigeru Ohmori',
    playtime: '30–40h (Com DLCs 80h+)',
    overview:
      'Estreia da 8ª Geração no Nintendo Switch em Galar, inspirada no Reino Unido. Traz a Wild Area com câmera livre, fenômeno Dynamax / Gigantamax, Copa dos Campeões contra Leon, Zacian e as expansões Isle of Armor e Crown Tundra.',
    highlights: [
      'Pokédex de Galar com 400 espécies e Shiny Charm no Hotel Ionia (Circhester), além das expansões Isle of Armor e Crown Tundra.',
      'Ginásios exclusivos de versão em Stow-on-Side (Bea — Lutador) e Circhester (Gordie — Pedra).',
      'Pós-game com Sordward e Shielbert, Zacian (Fada/Aço) no Tower Summit e Battle Tower em Wyndon.',
      'Expansões incluem Kubfu/Urshifu, Calyrex + Glastrier, Regis (Regidrago/Regigigas), Aves de Galar e Dynamax Adventures.',
    ],
    versionNotes:
      'Exclusivos principais de Pokémon Sword: Zacian, Sirfetch’d, Flapple, Stonjourner, Regidrago (escolha na Crown Tundra), Glastrier (escolha de cenoura), Deino, Jangmo-o e Darumaka de Galar. Fontes: Pokémon Mythology e Wiki de Pokémon.',
    funFacts: [
      'Foi o primeiro jogo principal de console de mesa da franquia a receber expansões digitais (Isle of Armor e Crown Tundra) em vez de uma terceira versão tradicional.',
      'Na Isle of Armor, 3 Max Mushrooms permitem preparar a Max Soup para dar fator Gigantamax até mesmo ao seu inicial de Galar!',
    ],
  },
  shield: {
    generation: '8ª Geração',
    releaseJapan: '15 nov 2019',
    releaseWest: '15 nov 2019 (Mundial)',
    region: 'Galar',
    badges: '8 Insígnias + Objetivos & Marcos',
    pokedex: '400 (Galar) + Isle of Armor & Crown Tundra',
    developer: 'Game Freak',
    director: 'Shigeru Ohmori',
    playtime: '30–40h (Com DLCs 80h+)',
    overview:
      'Versão irmã de Pokémon Sword no Nintendo Switch estrelada por Zamazenta. Explora Galar com Wild Area, Dynamax / Gigantamax, Copa dos Campeões e as expansões Isle of Armor e Crown Tundra.',
    highlights: [
      'Pokédex de Galar com 400 espécies e Shiny Charm no Hotel Ionia (Circhester), além das expansões Isle of Armor e Crown Tundra.',
      'Ginásios exclusivos de versão em Stow-on-Side (Allister — Fantasma) e Circhester (Melony — Gelo).',
      'Pós-game com Sordward e Shielbert, Zamazenta (Lutador/Aço) no Tower Summit e Battle Tower em Wyndon.',
      'Expansões incluem Kubfu/Urshifu, Calyrex + Spectrier, Regis (Regieleki/Regigigas), Aves de Galar e Dynamax Adventures.',
    ],
    versionNotes:
      'Exclusivos principais de Pokémon Shield: Zamazenta, Ponyta/Rapidash de Galar, Appletun, Eiscue, Regieleki (escolha na Crown Tundra), Spectrier (escolha de cenoura), Larvitar, Goomy e Corsola/Cursola de Galar. Fontes: Pokémon Mythology e Wiki de Pokémon.',
    funFacts: [
      'Allister e Melony trazem estádios e músicas próprias exclusivos de Pokémon Shield, além do rival Avery na Isle of Armor.',
      'Nas Dynamax Adventures do Max Lair a chance de encontrar um lendário Shiny sobe para 1 em 300 (ou 1 em 100 com Shiny Charm)!',
    ],
  },
  brilliantdiamond: {
    generation: '8ª Geração (Remake de Gen 4)',
    releaseJapan: '19 nov 2021',
    releaseWest: '19 nov 2021 (Mundial)',
    region: 'Sinnoh',
    badges: '8 Insígnias + Objetivos & Marcos',
    pokedex: '151 (Sinnoh) / 493 (Nacional)',
    developer: 'ILCA',
    director: 'Yuichi Ueda / Junichi Masuda',
    playtime: '35–45h (Nacional 85h+)',
    overview:
      'Remake fiel de Pokémon Diamond no Nintendo Switch estrelado por Dialga. Traz Sinnoh renovada com o Grand Underground repleto de Hideaways, Ramanas Park no pós-game, Super Contests, Battle Tower e liga competitiva contra Cynthia.',
    highlights: [
      'Sinnoh Dex clássica com 151 registros e National Pokédex completa até #493 Arceus.',
      'Grand Underground expandido com 18 biomas para capturar espécies raras desde cedo e minerar Mysterious Shards.',
      'Ramanas Park substitui o Pal Park com lendários de Kanto, Johto e Hoenn + Regigigas, Heatran, Cresselia e Giratina.',
      'Elite Four e Campeã Cynthia com times completos de IVs, EVs e Held Items competitivos (inclusive revanche Nv. 88)!',
    ],
    versionNotes:
      'Exclusivos principais de Pokémon Brilliant Diamond: Dialga, Cranidos/Rampardos, Murkrow/Honchkrow, Stunky/Skuntank, Scyther, Elekid, Larvitar e Cães Lendários + Ho-Oh no Ramanas Park. Fontes: Pokémon Mythology e Wiki de Pokémon.',
    funFacts: [
      'Em Floaroma Town você recebe Mew (com save de Let’s Go) e Jirachi (com save de Sword/Shield) gratuitamente.',
      'Caso já tenha capturado Arceus em Pokémon Legends: Arceus, a Azure Flute aparece em seu quarto em Twinleaf Town para invocar Arceus Nv. 80 em BDSP!',
    ],
  },
  shiningpearl: {
    generation: '8ª Geração (Remake de Gen 4)',
    releaseJapan: '19 nov 2021',
    releaseWest: '19 nov 2021 (Mundial)',
    region: 'Sinnoh',
    badges: '8 Insígnias + Objetivos & Marcos',
    pokedex: '151 (Sinnoh) / 493 (Nacional)',
    developer: 'ILCA',
    director: 'Yuichi Ueda / Junichi Masuda',
    playtime: '35–45h (Nacional 85h+)',
    overview:
      'Remake fiel de Pokémon Pearl no Nintendo Switch estrelado por Palkia. Inclui o Grand Underground expandido, Ramanas Park no pós-game, Super Contests, Battle Tower e a liga desafiadora contra Cynthia.',
    highlights: [
      'Sinnoh Dex clássica com 151 registros e National Pokédex completa com 493 espécies.',
      'Grand Underground expandido com biomas elementais para capturar Magby, Houndoom, Togepi e fósseis.',
      'Ramanas Park traz as Aves de Kanto e Lugia exclusivos da versão, além do Trio de Hoenn, Regis, Eon Duo e Mewtwo.',
      'Elite Four e Cynthia recebem revanches cada vez mais desafiadoras até o nível 88 após o evento da Stark Mountain.',
    ],
    versionNotes:
      'Exclusivos principais de Pokémon Shining Pearl: Palkia, Shieldon/Bastiodon, Misdreavus/Mismagius, Glameow/Purugly, Pinsir, Magby, Bagon e Articuno/Zapdos/Moltres + Lugia no Ramanas Park. Fontes: Pokémon Mythology e Wiki de Pokémon.',
    funFacts: [
      'Mesmo tendo a Sinnoh Dex de 151 espécies, os Hideaways do Grand Underground permitem montar equipes muito mais variadas (como Houndoom e Magmortar) logo após Eterna City.',
      'Você pode visitar a avó da Cynthia em Celestic Town após zerar para ganhar o registro "Seen" do lendário da versão oposta e destravar a National Dex sem depender de troca.',
    ],
  },
  legendsarceus: {
    generation: '8ª Geração (Hisui — Mundo Semiaberto)',
    releaseJapan: '28 jan 2022',
    releaseWest: '28 jan 2022 (Mundial)',
    region: 'Hisui (Sinnoh Antiga)',
    badges: 'Missões Principais, Nobres & 10 Estrelas',
    pokedex: '242 (Hisui)',
    developer: 'Game Freak',
    director: 'Kazumasa Iwao',
    playtime: '35–50h (Pokédex 100% 90h+)',
    overview:
      'Experiência revolucionária na antiga Sinnoh chamada Hisui: sem ginásios tradicionais, foca em captura furtiva em tempo real, pesquisa de Pokédex até Nv. 10, combates contra Pokémon Nobres, montarias e encontro definitivo com Arceus.',
    highlights: [
      'Pokédex de Hisui com 242 espécies incluindo evoluções inéditas (Wyrdeer, Kleavor, Ursaluna, Basculegion, Sneasler, Overqwil) e formas regionais.',
      'Sistema de estilos Agile e Strong nas batalhas, capturas furtivas pelas costas e chefes Nobres apaziguados com Balms.',
      'Pós-game inesquecível envolvendo Cogita, Volo e Giratina Origin, as 107 Wisps (Spiritomb), 28 Unowns e a batalha final contra Arceus.',
      'Atividades extras completas: Path of Solitude, Eternal Battle Reverie, Forças da Natureza com Enamorus e Rank 10 Estrelas.',
    ],
    versionNotes:
      'Versão única no Nintendo Switch (sem divisão em duas versões). Os três iniciais (Rowlet, Cyndaquil e Oshawott) ganham formas regionais exclusivas de Hisui na evolução final e os outros dois são recebidos gratuitamente no pós-jogo. Fontes: Pokémon Mythology e Wiki de Pokémon.',
    funFacts: [
      'As três evoluções finais dos iniciais homenageiam arqueiro samurai (Decidueye), xamã espiritual (Typhlosion) e rōnin (Samurott).',
      'Com Research Level 10 + Pokédex Perfeita + Shiny Charm + Massive Mass Outbreaks, a taxa de encontrar Pokémon Shiny pode passar de 1 em 130!',
    ],
  },
  scarlet: {
    generation: '9ª Geração',
    releaseJapan: '18 nov 2022',
    releaseWest: '18 nov 2022 (Mundial)',
    region: 'Paldea (+ Kitakami & Blueberry)',
    badges: '8 Ginásios + 5 Bases + 5 Titãs + Marcos',
    pokedex: '400 (Paldea) + Kitakami & Blueberry',
    developer: 'Game Freak',
    director: 'Shigeru Ohmori',
    playtime: '35–50h (Com DLCs 90h+)',
    overview:
      'Primeiro mundo aberto completo da série principal em Paldea no Nintendo Switch. Dividido em 3 campanhas simultâneas (Victory Road, Starfall Street e Path of Legends), culminando na Área Zero com Koraidon, Paradox do Passado e os DLCs The Hidden Treasure of Area Zero.',
    highlights: [
      'Mundo aberto livre com fenômeno Terastallization (18 tipos + Stellar Tera Type), Sandwich Picnics e montaria evolutiva Koraidon.',
      'Pokédex de Paldea com 400 espécies + Kitakami (200) + Blueberry Academy (240).',
      'Trama emocionante na Área Zero com Arven, Nemona, Penny e a Professora Sada.',
      'Pós-game completo com Tesouros da Ruína (32 estacas), The Teal Mask (Ogerpon), The Indigo Disk (Terapagos) e Mochi Mayhem (Pecharunt).',
    ],
    versionNotes:
      'Exclusivos principais de Pokémon Scarlet: Koraidon, Armarouge (Auspicious Armor), Stonjourner, Larvitar, Drifloon, Stunky, Deino, Skrelp, Oranguru, Tauros Blaze Breed e os Paradox do Passado (Great Tusk, Flutter Mane, Roaring Moon, Gouging Fire, Raging Bolt etc.). Fontes: Pokémon Mythology e Wiki de Pokémon.',
    funFacts: [
      'Os Paradox do Passado em Pokémon Scarlet remetem a ancestrais pré-históricos e possuem a habilidade Protosynthesis (ativada por Sol forte ou Booster Energy).',
      'No DLC The Indigo Disk você pode desbloquear todos os Pokémon iniciais de gerações anteriores no Terarium usando Blueberry Points (BP)!',
    ],
  },
  violet: {
    generation: '9ª Geração',
    releaseJapan: '18 nov 2022',
    releaseWest: '18 nov 2022 (Mundial)',
    region: 'Paldea (+ Kitakami & Blueberry)',
    badges: '8 Ginásios + 5 Bases + 5 Titãs + Marcos',
    pokedex: '400 (Paldea) + Kitakami & Blueberry',
    developer: 'Game Freak',
    director: 'Shigeru Ohmori',
    playtime: '35–50h (Com DLCs 90h+)',
    overview:
      'Versão irmã em mundo aberto de Paldea no Nintendo Switch protagonizada por Miraidon. Permite explorar livremente Victory Road, Starfall Street e Path of Legends antes de descer à Área Zero com os Paradox do Futuro e os DLCs The Hidden Treasure of Area Zero.',
    highlights: [
      'Mundo aberto livre com Terastallization, Auto-Battle (Let’s Go!) e montaria futurista Miraidon.',
      'Pokédex de Paldea com 400 espécies + Kitakami (200) + Blueberry Academy (240).',
      'Trama na Área Zero com Arven, Nemona, Penny e o Professor Turo.',
      'Pós-game completo com Tesouros da Ruína, Blueberry League (Kieran), Ogerpon, Terapagos e o epílogo Mochi Mayhem (Pecharunt).',
    ],
    versionNotes:
      'Exclusivos principais de Pokémon Violet: Miraidon, Ceruledge (Malicious Armor), Eiscue, Bagon, Misdreavus, Gulpin, Dreepy, Clauncher, Passimian, Tauros Aqua Breed e os Paradox do Futuro (Iron Treads, Iron Hands, Iron Valiant, Iron Boulder, Iron Crown etc.). Fontes: Pokémon Mythology e Wiki de Pokémon.',
    funFacts: [
      'Os Paradox do Futuro de Pokémon Violet carregam visuais cibernéticos e a habilidade Quark Drive (ativada por Electric Terrain ou Booster Energy).',
      'Vencer a Blueberry League em The Indigo Disk foca 100% em Double Battles estratégicas inspiradas no formato competitivo oficial (VGC)!',
    ],
  },
  legendsza: {
    generation: '9ª Geração (Legends)',
    releaseJapan: '16 out 2025',
    releaseWest: '16 out 2025 (Mundial)',
    region: 'Lumiose City (Kalos)',
    badges: 'Z-A Royale (Rank Z → A) + Marcos',
    pokedex: '232 (Lumiose) + Mega Dimension',
    developer: 'Game Freak',
    director: 'Haruka Tohno / Shigeru Ohmori',
    playtime: '30–45h (Com pós-jogo & DLC 70h+)',
    overview:
      'Ambientado integralmente em uma Lumiose City em pleno redesenvolvimento urbano no Nintendo Switch. Substitui os ginásios tradicionais pelo torneio noturno Z-A Royale (Rank Z ao Rank A), batalhas de ação em tempo real contra Rogue Mega Evolutions e a expansão Mega Dimension em Hyperspace Lumiose.',
    highlights: [
      'Combate em tempo real com mecânicas de esquiva, Mega Evoluções de volta (incluindo novas formas) e escalada do Rank Z até o Rank A no Z-A Royale.',
      'Pokédex de Lumiose com 232 registros (de Chikorita, Tepig e Totodile até Xerneas, Yveltal, Zygarde, Diancie e Mewtwo).',
      'Exploração vertical pelos 5 setores de Lumiose com Holo-vators, Roto-Glide e 100 Colorful Screws trocados por Canari Plushes.',
      'Pós-jogo completo com Wild Zone 20, Infinite Z-A Royale, Eternal Flower Floette e a DLC Mega Dimension com Hoopa.',
    ],
    versionNotes:
      'Versão única no Nintendo Switch (sem divisão em duas versões). Permite capturar Xerneas, Yveltal, Zygarde (10%, 50%, Completa e Mega), Diancie, Mewtwo e Eternal Flower Floette no mesmo save. Fontes: Pokémon Mythology e Wiki de Pokémon.',
    funFacts: [
      'Os três iniciais de Lumiose combinam Chikorita e Totodile (Johto) com Tepig (Unova) em uma mistura inédita fora de suas regiões de origem.',
      'As lutas contra Rogue Mega Evolutions misturam ação em tempo real inspirada em Legends: Arceus com o retorno completo das Mega Stones e da Mega Evolução.',
    ],
  },
};
