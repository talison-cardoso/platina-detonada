import { StarterId } from '@/lib/types';

export const STARTER_EXTRA_ADVICE: Record<StarterId, Record<string, string>> = {
  bulbasaur: {
    'cap-01': 'Vantagem natural nos 2 primeiros ginásios (Brock e Misty).',
    'cap-02':
      'Aprende Vine Whip no Nv. 13, vencendo Geodude e Onix de Brock com 1 golpe.',
    'cap-03':
      'Ivysaur resiste aos golpes de Água da Misty e finaliza Starmie com Razor Leaf.',
    'rb-cap-01': 'Vantagem natural em Kanto: vence Brock e Misty com tranquilidade.',
    'rb-cap-02':
      'Aprende Vine Whip no Nv. 13 e derrota Geodude e Onix de Brock com facilidade.',
    'rb-cap-03':
      'Ivysaur resiste a Water Gun/Bubblebeam de Misty e finaliza Starmie com Razor Leaf.',
  },
  charmander: {
    'cap-01':
      'Use a Rota 1 para pegar Nv. 7 antes de enfrentar o Rival na Rota 22.',
    'cap-02':
      'Capture Mankey na Rota 22 (Low Kick / Karate Chop) ou evolua até Metal Claw (Nv. 13) antes de Brock.',
    'cap-03':
      'Capture Oddish na Rota 24 ou Pikachu na Viridian Forest antes de desafiar Misty.',
    'rb-cap-01':
      'Treine na Rota 1 até Nv. 7–8 antes do Rival na Rota 22 (em Red/Blue não há Metal Claw nem Mankey cedo!).',
    'rb-cap-02':
      'Sem Metal Claw na Gen 1: use Ember (Special de Geodude/Onix é baixo!) ou capture Caterpie na Viridian Forest → Butterfree (Confusion Nv. 12).',
    'rb-cap-03':
      'Capture Pikachu na Viridian Forest ou Oddish (Red) / Bellsprout (Blue) nas Rotas 24–25 antes de Misty.',
  },
  squirtle: {
    'cap-01':
      'Escolha equilibrada: resolve Brock fácil e aprende Bite cedo para fantasmas.',
    'cap-02':
      'Water Gun / Bubble derruba Brock no Nv. 12–13 sem necessidade de capturas extras.',
    'cap-03':
      'Capture Oddish ou Pikachu para lidar com a Starmie da Misty com folga.',
    'rb-cap-01':
      'Escolha equilibrada para Gen 1: vence Brock fácil e aprende Surf + Ice Beam para a Liga.',
    'rb-cap-02':
      'Bubble (Nv. 8) e Water Gun (Nv. 15) derrotam Brock no Nv. 12–14 sem sufoco.',
    'rb-cap-03':
      'Capture Pikachu na Viridian Forest ou Oddish (Red) / Bellsprout (Blue) antes de enfrentar Misty.',
  },
  pikachu: {
    'yel-cap-01':
      'Capture Mankey na Rota 22 (Low Kick Nv. 9) ou Nidoran♂ (Double Kick Nv. 12 em Yellow!) antes de Brock — Pikachu não acerta Geodude/Onix.',
    'yel-cap-02':
      'Use Mankey ou Nidoran♂ contra Brock. Mantenha Pikachu vivo para acumular amizade visando pegar Bulbasaur em Cerulean!',
    'yel-cap-03':
      'Pikachu destrói Misty com Thundershock/Thunderbolt (Nv. 26) e com amizade alta libera Bulbasaur grátis em Cerulean.',
    'yel-cap-04':
      'Lt. Surge usa um único Raichu Nv. 28 em Yellow! Leve Dig (TM28) ou Dugtrio da Diglett’s Cave para vencer facilmente.',
  },
  chikorita: {
    'hgss-cap-01':
      'Capture Geodude na Dark Cave e Mareep na Rota 32 cedo para compensar as fraquezas iniciais de Chikorita.',
    'hgss-cap-02':
      'Troque um Bellsprout pelo Onix "Rocky" em Violet City — ele vence Falkner sem que Bayleef sofra.',
    'hgss-cap-03':
      'Evite colocar Bayleef contra o Scyther do Bugsy! Deixe Onix, Geodude ou Noctowl resolverem.',
    'hgss-cap-04':
      'Bayleef aprende Synthesis e Reflect, ótimos para aguentar o Stomp da Miltank da Whitney.',
  },
  cyndaquil: {
    'hgss-cap-01':
      'Melhor inicial de Johto: treine até Ember (Nv. 10) na Rota 30 para facilitar Violet e Sprout Tower.',
    'hgss-cap-02':
      'Sprout Tower é feita de Bellsprouts — aproveite para evoluir Cyndaquil para Quilava no Nv. 14!',
    'hgss-cap-03':
      'Quilava com Flame Wheel derrota todo o time do Bugsy, inclusive Scyther.',
    'hgss-cap-04':
      'Capture um Heracross com Headbutt ou use Geodude para evitar o Rollout da Miltank da Whitney.',
  },
  totodile: {
    'hgss-cap-01':
      'Totodile aprende Rage e Water Gun cedo, limpando a Rota 30 com velocidade.',
    'hgss-cap-02':
      'Use Totodile na rota até Nv. 13 e combine com Geodude ou Mareep contra o Pidgeotto do Falkner.',
    'hgss-cap-03':
      'Evolua para Croconaw no Nv. 18! Ele aprende Bite e ajuda a enfrentar o Rival logo em seguida.',
    'hgss-cap-04':
      'Croconaw aguenta bem os golpes da Whitney e aprende Ice Fang no Nv. 21 para o futuro.',
  },
  treecko: {
    'em-cap-01':
      'Aprende Absorb no Nv. 6 para vencer fácil Roxanne; capture Taillow para enfrentar Brawly.',
    'em-cap-02':
      'Grovyle no Nv. 16 ganha Leaf Blade depois (Nv. 29), mas já limpa Roxanne com Absorb.',
    'em-cap-04':
      'Cuidado com o Rival (Combusken) e os Pokémon de Aço do Wattson — leve Marshtomp/Geodude ou Makuhita.',
    'rs-cap-01':
      'Aprende Absorb no Nv. 6 e vence Geodude e Nosepass de Roxanne com facilidade.',
    'rs-cap-03':
      'Cuidado com o Rival (Combusken) na Rota 110 e o Magneton de Wattson — leve Makuhita ou Geodude.',
    'rs-cap-09':
      'Sceptile com Leaf Blade derrota Wallace (8º Líder) com tranquilidade — cuidado apenas com o Ice Beam da Milotic!',
  },
  torchic: {
    'em-cap-01':
      'Capture Lotad (Rota 102) ou Shroomish (Petalburg Woods) cedo para vencer o ginásio de Pedra.',
    'em-cap-02':
      'Evolua Torchic até o Nv. 16 antes de desafiar Roxanne — Combusken ganha Double Kick e resolve a luta!',
    'em-cap-04':
      'Combusken derrota o Magneton do Wattson com Double Kick, mas precisa de parceiro contra Água.',
    'rs-cap-01':
      'Evolua Torchic até o Nv. 16 para aprender Double Kick (Combusken) ou capture Shroomish/Seedot/Lotad para Roxanne.',
    'rs-cap-03':
      'Combusken derrota o Magneton de Wattson com Double Kick; tenha Shroomish ou Seedot/Lotad contra o Marshtomp do Rival.',
    'rs-cap-10':
      'Blaziken (Fogo/Lutador) é excelente na Liga: derruba Sidney, Glacia e o time de Aço do Campeão Steven Stone!',
  },
  mudkip: {
    'em-cap-01':
      'Melhor inicial de Hoenn: vence o 1º Ginásio de forma automática com Water Gun no Nv. 10.',
    'em-cap-04':
      'Marshtomp (Nv. 16) vira Água/Terra e aprende Mud Shot, solando todo o Ginásio Elétrico de Wattson!',
    'em-cap-05':
      'Marshtomp também domina os Pokémon de Fogo/Terra da Flannery com folga.',
    'rs-cap-01':
      'Melhor inicial de Hoenn: aprende Water Gun (Nv. 10) e vence Roxanne automaticamente.',
    'rs-cap-03':
      'Marshtomp (Nv. 16) ganha tipo Terra e Mud Shot para varrer todo o ginásio Elétrico de Wattson!',
    'rs-cap-04':
      'Marshtomp também domina a Team Magma/Aqua no Mt. Chimney e os Pokémon de Fogo da Flannery.',
    'rs-cap-10':
      'Swampert (Earthquake + Surf + Ice Beam) ajuda muito contra Drake e o Metagross do Campeão Steven Stone.',
  },
  turtwig: {
    'pt-cap-01': 'Turtwig aguenta muito dano físico e derrota Roark facilmente.',
    'pt-cap-02': 'Use Absorb para vencer Geodude, Onix e Cranidos em Oreburgh.',
    'pt-cap-06': 'Torterra (Earthquake + Razor Leaf) domina Crasher Wake, inclusive o Quagsire!',
    'pt-cap-11': 'Torterra vence Volkner com Earthquake — cuidado com o Ice Fang do Luxray.',
    'dp-cap-01': 'Turtwig aguenta muito dano físico e derrota Roark facilmente.',
    'dp-cap-02': 'Use Absorb para vencer Geodude, Onix e Cranidos em Oreburgh.',
    'dp-cap-05': 'Torterra (Earthquake + Razor Leaf) domina Crasher Wake (4º), inclusive o Quagsire!',
    'dp-cap-11': 'Torterra vence Volkner com Earthquake — cuidado com o Ice Fang do Luxray.',
  },
  chimchar: {
    'pt-cap-01': 'Melhor inicial de Sinnoh: evolua para Monferno (Nv. 14) antes de Roark!',
    'pt-cap-02': 'Mach Punch (Nv. 14) derrota todo o ginásio de Roark.',
    'pt-cap-03': 'Flame Wheel e Mach Punch varrem Gardenia e a Equipe Galactic.',
    'pt-cap-07': 'Infernape (Fogo/Lutador) destrói Byron com facilidade.',
    'pt-cap-08': 'Infernape vence Candice — tome cuidado com Froslass se estiver em nível baixo.',
    'dp-cap-01': 'Melhor inicial de D/P pela falta de tipos Fogo: evolua para Monferno (Nv. 14)!',
    'dp-cap-02': 'Mach Punch (Nv. 14) derrota todo o ginásio de Roark.',
    'dp-cap-03': 'Flame Wheel e Mach Punch varrem Gardenia e a Equipe Galactic.',
    'dp-cap-04': 'Monferno tem vantagem crucial contra o Lucario de Maylene (3ª)!',
    'dp-cap-07': 'Infernape (Fogo/Lutador) destrói Byron com facilidade.',
    'dp-cap-08': 'Infernape vence Candice — derrube Froslass rápido antes de Double Team.',
  },
  piplup: {
    'pt-cap-01': 'Piplup vence Roark facilmente com Bubble e vira Água/Aço no Nv. 36.',
    'pt-cap-02': 'Bubble derrota Geodude, Onix e Cranidos em poucos turnos.',
    'pt-cap-03': 'Capture um Starly e evolua para Staravia antes de enfrentar Gardenia!',
    'pt-cap-12': 'Empoleon com Ice Beam e Surf é excelente contra Bertha, Flint e o Garchomp de Cynthia.',
    'dp-cap-01': 'Piplup vence Roark facilmente com Bubble — planeje pegar Ponyta mais tarde!',
    'dp-cap-02': 'Bubble derrota Geodude, Onix e Cranidos em poucos turnos.',
    'dp-cap-03': 'Capture um Starly e evolua para Staravia antes de enfrentar Gardenia!',
    'dp-cap-12': 'Empoleon com Ice Beam e Surf é excelente contra Bertha, Flint e o Garchomp de Cynthia.',
  },
  snivy: {
    'bw-cap-02': 'Pegue o Panpour gratuito no Dreamyard para vencer o Pansear de Chili com facilidade.',
    'bw-cap-04': 'Leve Darumaka ou Tranquill contra Burgh, já que Planta sofre diante de Insetos!',
    'bw-cap-06': 'Servine/Serperior derruba o Palpitoad de Clay em um único golpe de Planta.',
    'b2w2-cap-03': 'Capture Magnemite no Virbank Complex — Planta sofre muito contra Roxie!',
    'b2w2-cap-04': 'Capture Growlithe ou Zubat antes de desafiar Burgh em Castelia.',
    'b2w2-cap-06': 'Servine/Serperior domina Krokorok e Sandslash no ginásio de Clay.',
    'b2w2-cap-11': 'Serperior vence Carracosta (4x) e Wailord de Marlon com tranquilidade!',
  },
  tepig: {
    'bw-cap-02': 'Pegue o Pansage gratuito no Dreamyard para vencer o Panpour de Cress.',
    'bw-cap-03': 'Pignite aprende golpe Lutador cedo — perfeito para derrubar Herdier e Watchog de Lenora!',
    'bw-cap-04': 'Pignite domina o ginásio de Burgh (Whirlipede e Leavanny).',
    'bw-cap-09': 'Emboar (Fogo/Lutador) varre o ginásio de Gelo de Brycen.',
    'b2w2-cap-02': 'Tepig evolui para Pignite (Fogo/Lutador) no Nv. 17 e facilita muito contra Cheren!',
    'b2w2-cap-04': 'Pignite atropela Swadloon e Leavanny de Burgh.',
    'b2w2-cap-06': 'Atenção ao Bulldoze de Clay — leve um Pokémon de Água ou Planta de apoio.',
  },
  oshawott: {
    'bw-cap-02': 'Pegue o Pansear gratuito no Dreamyard para derrotar o Pansage de Cilan.',
    'bw-cap-06': 'Dewott/Samurott resolve Krokorok e Excadrill de Clay com ataques de Água.',
    'bw-cap-10': 'Samurott pode aprender Ice Beam/Blizzard para ajudar contra os Dragões de Opelucid.',
    'b2w2-cap-06': 'Dewott/Samurott derruba Krokorok, Sandslash e Excadrill de Clay com facilidade!',
    'b2w2-cap-10': 'Ensine Ice Beam a Samurott para ajudar contra Drayden e Iris.',
  },
  chespin: {
    'xy-cap-03': 'Quilladin aprende Needle Arm e domina Grant no ginásio de Pedra.',
    'xy-cap-14': 'Por escolher Chespin, sua ave lendária errante será Articuno (Gelo/Voador)!',
  },
  fennekin: {
    'xy-cap-02': 'Ember facilita muito o 1º ginásio contra Viola (Inseto).',
    'xy-cap-04': 'Braixen/Delphox (Fogo/Psíquico) derruba Korrina e Wulfric com tranquilidade.',
    'xy-cap-14': 'Por escolher Fennekin, sua ave lendária errante será Zapdos (Elétrico/Voador)!',
  },
  froakie: {
    'xy-cap-03': 'Water Pulse ajuda bastante contra os Pokémon de Pedra de Grant.',
    'xy-cap-08': 'Greninja (Água/Noturno) é perfeito contra o ginásio Psíquico de Olympia!',
    'xy-cap-14': 'Por escolher Froakie, sua ave lendária errante será Moltres (Fogo/Voador)!',
  },
  rowlet: {
    'sm-cap-02': 'Rowlet/Dartrix facilita muito as provas de Lana (Água) e Olivia (Pedra)!',
    'sm-cap-07': 'Decidueye (Planta/Fantasma) ganha ótimo alcance com Spirit Shackle.',
  },
  litten: {
    'sm-cap-02': 'Torracat atropela a prova de Planta de Mallow (Totem Lurantis).',
    'sm-cap-04': 'Incineroar (Fogo/Noturno) ajuda bastante contra Mimikyu e Acerola!',
  },
  popplio: {
    'sm-cap-01': 'Popplio/Brionne facilita bastante contra Hala e a prova de Kiawe!',
    'sm-cap-07': 'Primarina (Água/Fada) é excelente contra o Totem Kommo-o no Vast Poni Canyon!',
  },
  eevee: {
    'lgpe-cap-04': 'Visite o Tamer nos Centros Pokémon de Cerulean, Celadon e Fuchsia para ensinar os 8 golpes exclusivos do Eevee!',
  },
  grookey: {
    'swsh-cap-03': 'Thwackey domina o ginásio Aquático de Nessa em Hulbury com ataques de Planta.',
    'swsh-cap-07': 'Rillaboom (Drum Beating) também ajuda bastante contra Gordie (Pedra) em Sword.',
  },
  scorbunny: {
    'swsh-cap-02': 'Raboot facilita muito o 1º ginásio contra Milo (Planta) em Turffield!',
    'swsh-cap-07': 'Cinderace (Pyro Ball) resolve Melony (Gelo) em Shield e garante ótimo dano neutro na Liga.',
  },
  sobble: {
    'swsh-cap-04': 'Drizzile resolve o ginásio de Fogo de Kabu em Motostoke com ataques de Água.',
    'swsh-cap-07': 'Inteleon (Snipe Shot) derrota facilmente os Pokémon de Pedra de Gordie em Sword.',
  },
  sprigatito: {
    'sv-cap-02': 'Sprigatito/Floragato derrota o Titã Klawf em South Province Area 3 com facilidade!',
    'sv-cap-09': 'Floragato derruba facilmente o ginásio Aquático de Kofu em Cascarrafa!',
    'sv-cap-12': 'Meowscarada (Planta/Noturno) domina Ryme em Montenevera com golpes Noturnos e Flower Trick!',
  },
  fuecoco: {
    'sv-cap-01': 'Fuecoco atropela Katy (Inseto) em Cortondo logo no início do Treasure Hunt!',
    'sv-cap-08': 'Crocalor vence facilmente o Titã Orthworm (Aço) — lembre que Terra o cura por Earth Eater!',
    'sv-cap-15': 'Skeledirge (Fogo/Fantasma) com Torch Song varre Grusha em Glaseado e brilha na Área Zero.',
  },
  quaxly: {
    'sv-cap-02': 'Quaxly/Quaxwell facilita contra o Titã Klawf (Pedra) logo cedo!',
    'sv-cap-07': 'Quaxwell ajuda na base de Fogo da Team Star (Mela) — leve também Terra/Pedra por causa de Drought.',
    'sv-cap-11': 'Quaquaval (Água/Lutador) derrota Larry (Normal) e acumula velocidade com Aqua Step.',
  },
};

export const STARTER_POKEMON_IDS: Record<StarterId, number> = {
  bulbasaur: 1,
  charmander: 4,
  squirtle: 7,
  pikachu: 25,
  chikorita: 152,
  cyndaquil: 155,
  totodile: 158,
  treecko: 252,
  torchic: 255,
  mudkip: 258,
  turtwig: 387,
  chimchar: 390,
  piplup: 393,
  snivy: 495,
  tepig: 498,
  oshawott: 501,
  chespin: 650,
  fennekin: 653,
  froakie: 656,
  rowlet: 722,
  litten: 725,
  popplio: 728,
  eevee: 133,
  grookey: 810,
  scorbunny: 813,
  sobble: 816,
  sprigatito: 906,
  fuecoco: 909,
  quaxly: 912,
};
