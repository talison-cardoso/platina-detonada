import { RouteGuideArea } from '@/lib/types';

export function getXyRouteAreas(gameId: string): RouteGuideArea[] {
  const isY = gameId === 'y';

  const exclusiveFairy = isY
    ? {
        id: 682,
        name: 'Spritzee',
        types: ['Fairy'],
        location: 'Rota 7',
        rate: '14%',
        tip: 'Exclusivo de Pokémon Y. Evolui para Aromatisse trocando com Sachet.',
      }
    : {
        id: 684,
        name: 'Swirlix',
        types: ['Fairy'],
        location: 'Rota 7',
        rate: '14%',
        tip: 'Exclusivo de Pokémon X. Evolui para Slurpuff trocando com Whipped Dream.',
      };

  const exclusiveFish = isY
    ? {
        id: 690,
        name: 'Skrelp',
        types: ['Poison', 'Water'],
        location: 'Cyllage / Ambrette (Good Rod)',
        rate: '35%',
        tip: 'Exclusivo de Pokémon Y. Evolui para Dragalge (Venenoso/Dragão) no Nv. 48.',
      }
    : {
        id: 692,
        name: 'Clauncher',
        types: ['Water'],
        location: 'Cyllage / Ambrette (Good Rod)',
        rate: '35%',
        tip: 'Exclusivo de Pokémon X. Evolui para Clawitzer (Mega Launcher!) no Nv. 37.',
      };

  const exclusiveBug = isY
    ? {
        id: 214,
        name: 'Heracross',
        types: ['Bug', 'Fighting'],
        location: 'Rota 12',
        rate: '10%',
        tip: 'Exclusivo de Pokémon Y (Heracronite na Santalune Forest no pós-game).',
      }
    : {
        id: 127,
        name: 'Pinsir',
        types: ['Bug'],
        location: 'Rota 12',
        rate: '10%',
        tip: 'Exclusivo de Pokémon X (Pinsirite na Santalune Forest no pós-game).',
      };

  const exclusiveR10 = isY
    ? {
        id: 309,
        name: 'Electrike',
        types: ['Electric'],
        location: 'Rota 10',
        rate: '10%',
        tip: 'Exclusivo de Pokémon Y. Excelente Elétrico rápido (Manectite é exclusiva de X!).',
      }
    : {
        id: 228,
        name: 'Houndour',
        types: ['Dark', 'Fire'],
        location: 'Rota 10',
        rate: '10%',
        tip: 'Exclusivo de Pokémon X. Ótimo atacante especial Noturno/Fogo (Houndoominite é exclusiva de Y!).',
      };

  const exclusiveFighter = isY
    ? {
        id: 538,
        name: 'Throh',
        types: ['Fighting'],
        location: 'Rota 11',
        rate: '10%',
        tip: 'Exclusivo de Pokémon Y. Lutador resistente com Storm Throw.',
      }
    : {
        id: 539,
        name: 'Sawk',
        types: ['Fighting'],
        location: 'Rota 11',
        rate: '10%',
        tip: 'Exclusivo de Pokémon X. Lutador veloz e físico com Sturdy.',
      };

  const exclusiveShellStar = isY
    ? {
        id: 90,
        name: 'Shellder',
        types: ['Water'],
        location: 'Rota 8 (Good Rod)',
        rate: '35%',
        tip: 'Exclusivo de Pokémon Y. Evolui com Water Stone para Cloyster.',
      }
    : {
        id: 120,
        name: 'Staryu',
        types: ['Water'],
        location: 'Rota 8 (Good Rod)',
        rate: '35%',
        tip: 'Exclusivo de Pokémon X. Evolui com Water Stone para Starmie.',
      };

  const exclusiveCave = isY
    ? {
        id: 246,
        name: 'Larvitar',
        types: ['Rock', 'Ground'],
        location: 'Terminus Cave',
        rate: '20%',
        tip: 'Exclusivo de Pokémon Y. Evolui para Tyranitar (Tyranitarite é exclusiva de X!).',
      }
    : {
        id: 304,
        name: 'Aron',
        types: ['Steel', 'Rock'],
        location: 'Terminus Cave',
        rate: '20%',
        tip: 'Exclusivo de Pokémon X. Evolui para Aggron (Aggronite é exclusiva de Y!).',
      };

  const mascot = isY
    ? {
        id: 717,
        name: 'Yveltal',
        types: ['Dark', 'Flying'],
        location: 'Team Flare Secret HQ (Geosenge)',
        tip: 'Lendário exclusivo da capa de Pokémon Y. Usa Oblivion Wing.',
      }
    : {
        id: 716,
        name: 'Xerneas',
        types: ['Fairy'],
        location: 'Team Flare Secret HQ (Geosenge)',
        tip: 'Lendário exclusivo da capa de Pokémon X. Usa Geomancy e Moonblast.',
      };

  return [
    {
      id: 'xy-area-central-early',
      name: 'Rotas 1–4 & Santalune Forest',
      regionGroup: 'Kalos Central',
      unlockedAfter: 'Início da jornada',
      description:
        'Primeiras rotas de Kalos ligando Aquacorde Town, Santalune City e Lumiose City. Excelente variedade de tipos já no começo.',
      catchAdvice:
        'Fletchling, Ralts e Scatterbug aparecem logo no início; em Santalune Forest também surge Pikachu (com Light Ball rara)!',
      encounters: [
        { pokemonId: 659, name: 'Bunnelby', types: ['Normal'], location: 'Rotas 2 e 3', method: 'Grama Alta', levelRange: 'Nv. 2–5', rate: '40%', beginnerTip: 'Bom HM slave e Diggersby ganha tipo Terra ao evoluir.', priority: 'recomendado' },
        { pokemonId: 661, name: 'Fletchling', types: ['Normal', 'Flying'], location: 'Rotas 2 e 3', method: 'Grama Alta', levelRange: 'Nv. 2–5', rate: '30%', beginnerTip: 'Evolui para Talonflame (Fogo/Voador), um dos melhores da campanha!', priority: 'essencial' },
        { pokemonId: 664, name: 'Scatterbug', types: ['Bug'], location: 'Santalune Forest', method: 'Grama Alta', levelRange: 'Nv. 2–3', rate: '35%', beginnerTip: 'Evolui para Vivillon (Compound Eyes + Sleep Powder).', priority: 'recomendado' },
        { pokemonId: 25, name: 'Pikachu', types: ['Electric'], location: 'Santalune Forest / Rota 3', method: 'Grama Alta', levelRange: 'Nv. 3–6', rate: '5%–10%', beginnerTip: 'Ótimo contra Viola e os Pokémon de Água do início.', priority: 'recomendado' },
        { pokemonId: 280, name: 'Ralts', types: ['Psychic', 'Fairy'], location: 'Rota 4', method: 'Grama Alta', levelRange: 'Nv. 8', rate: '5%–10%', beginnerTip: 'Gardevoir agora é Psíquico/Fada e ganha Mega Evolução!', priority: 'essencial' },
        { pokemonId: 669, name: 'Flabébé', types: ['Fairy'], location: 'Rota 4', method: 'Grama Alta', levelRange: 'Nv. 6–8', rate: '30%', beginnerTip: 'Evolui para Florges (altíssima Defesa Especial).', priority: 'essencial' },
        { pokemonId: 415, name: 'Combee', types: ['Bug', 'Flying'], location: 'Rota 4', method: 'Grama Alta', levelRange: 'Nv. 6–8', rate: '20%', beginnerTip: 'Apenas fêmeas evoluem para Vespiquen (Nv. 21).', priority: 'recomendado' },
      ],
    },
    {
      id: 'xy-area-central-mid',
      name: 'Rotas 5–7, Parfum Palace & Connecting Cave',
      regionGroup: 'Kalos Central',
      unlockedAfter: 'Bug Badge (Santalune) & visita a Lumiose',
      description:
        'Trecho central até Camphrier Town, Berry Fields e Battle Chateau, com estreia de Honedge, Pancham, Snorlax e exclusivos Fada.',
      catchAdvice:
        'Honedge (Rota 6) e Axew (Connecting Cave) elevam muito o poder do time. Não perca o Snorlax estático na ponte da Rota 7!',
      encounters: [
        { pokemonId: 674, name: 'Pancham', types: ['Fighting'], location: 'Rota 5', method: 'Grama Alta', levelRange: 'Nv. 8–10', rate: '20%', beginnerTip: 'Evolui para Pangoro no Nv. 32 se houver um Noturno na equipe.', priority: 'recomendado' },
        { pokemonId: 672, name: 'Skiddo', types: ['Grass'], location: 'Rota 5', method: 'Grama Alta', levelRange: 'Nv. 8–10', rate: '20%', beginnerTip: 'Bom tipo Planta físico se você não escolheu Chespin.', priority: 'recomendado' },
        { pokemonId: 679, name: 'Honedge', types: ['Steel', 'Ghost'], location: 'Rota 6', method: 'Grama Alta', levelRange: 'Nv. 11–12', rate: '20%', beginnerTip: 'Imune a Normal, Lutador e Venenoso — Aegislash é lendário na campanha!', priority: 'essencial' },
        { pokemonId: 677, name: 'Espurr', types: ['Psychic'], location: 'Rota 6', method: 'Grama Alta', levelRange: 'Nv. 11–12', rate: '15%', beginnerTip: 'Meowstic muda o moveset conforme o gênero.', priority: 'recomendado' },
        { pokemonId: 143, name: 'Snorlax', types: ['Normal'], location: 'Ponte da Rota 7', method: 'Estático / Lendário', levelRange: 'Nv. 15', rate: '1x', beginnerTip: 'Use a Poké Flute recebida no Parfum Palace para acordá-lo.', priority: 'essencial' },
        { pokemonId: exclusiveFairy.id, name: exclusiveFairy.name, types: exclusiveFairy.types, location: exclusiveFairy.location, method: 'Grama Alta', levelRange: 'Nv. 14', rate: exclusiveFairy.rate, beginnerTip: exclusiveFairy.tip, priority: 'raro' },
        { pokemonId: 610, name: 'Axew', types: ['Dragon'], location: 'Connecting Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 13–15', rate: '10%', beginnerTip: 'Excelente Dragão de ataque físico para o meio/fim do jogo.', priority: 'raro' },
        { pokemonId: 293, name: 'Whismur', types: ['Normal'], location: 'Connecting Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 13–15', rate: '30%', beginnerTip: 'Hordas na Connecting Cave são ótimas para treinar EV de HP.', priority: 'recomendado' },
      ],
    },
    {
      id: 'xy-area-coastal-west',
      name: 'Rotas 8–10, Glittering Cave & Geosenge',
      regionGroup: 'Kalos Costeira',
      unlockedAfter: 'Parfum Palace & Poké Flute',
      description:
        'Costa oeste de Kalos, incluindo Ambrette Town (fósseis), Cyllage City (2º ginásio), menires da Rota 10 e a Glittering Cave.',
      catchAdvice:
        'Na Glittering Cave você escolhe entre Jaw Fossil (Tyrunt) e Sail Fossil (Amaura), além de poder pegar Hawlucha na Rota 10!',
      encounters: [
        { pokemonId: 686, name: 'Inkay', types: ['Dark', 'Psychic'], location: 'Rota 8', method: 'Grama Alta', levelRange: 'Nv. 14–16', rate: '20%', beginnerTip: 'Evolui para Malamar no Nv. 30 virando o console de cabeça para baixo!', priority: 'recomendado' },
        { pokemonId: 371, name: 'Bagon', types: ['Dragon'], location: 'Rota 8', method: 'Grama Alta', levelRange: 'Nv. 14–16', rate: '5%', beginnerTip: 'Raro, mas vira Salamence no Nv. 50.', priority: 'raro' },
        { pokemonId: exclusiveShellStar.id, name: exclusiveShellStar.name, types: exclusiveShellStar.types, location: exclusiveShellStar.location, method: 'Good Rod', levelRange: 'Nv. 25', rate: exclusiveShellStar.rate, beginnerTip: exclusiveShellStar.tip, priority: 'raro' },
        { pokemonId: exclusiveFish.id, name: exclusiveFish.name, types: exclusiveFish.types, location: exclusiveFish.location, method: 'Good Rod', levelRange: 'Nv. 25', rate: exclusiveFish.rate, beginnerTip: exclusiveFish.tip, priority: 'raro' },
        { pokemonId: 696, name: 'Tyrunt', types: ['Rock', 'Dragon'], location: 'Glittering Cave (Jaw Fossil)', method: 'Presente / Fóssil', levelRange: 'Nv. 20', rate: 'Escolha', beginnerTip: 'Reviva no Fossil Lab em Ambrette Town.', priority: 'essencial' },
        { pokemonId: 698, name: 'Amaura', types: ['Rock', 'Ice'], location: 'Glittering Cave (Sail Fossil)', method: 'Presente / Fóssil', levelRange: 'Nv. 20', rate: 'Escolha', beginnerTip: 'Possui Refrigerate ao evoluir para Aurorus.', priority: 'essencial' },
        { pokemonId: 701, name: 'Hawlucha', types: ['Fighting', 'Flying'], location: 'Rota 10', method: 'Grama Alta', levelRange: 'Nv. 19–21', rate: '15%', beginnerTip: 'Muito rápido e excelente contra Grant e Korrina.', priority: 'essencial' },
        { pokemonId: exclusiveR10.id, name: exclusiveR10.name, types: exclusiveR10.types, location: exclusiveR10.location, method: 'Grama Alta', levelRange: 'Nv. 19–21', rate: exclusiveR10.rate, beginnerTip: exclusiveR10.tip, priority: 'raro' },
        { pokemonId: 133, name: 'Eevee', types: ['Normal'], location: 'Rota 10', method: 'Grama Alta', levelRange: 'Nv. 19–21', rate: '10%', beginnerTip: 'Evolui para Sylveon (Fada!) com golpe Fada + 2 corações no Pokémon-Amie.', priority: 'essencial' },
      ],
    },
    {
      id: 'xy-area-coastal-east',
      name: 'Rotas 11–13, Reflection Cave & Badlands',
      regionGroup: 'Kalos Costeira',
      unlockedAfter: 'Cliff Badge (Cyllage)',
      description:
        'Caminho entre Shalour City, Coumarine City e Lumiose Badlands, onde você recebe o Mega Lucario e encontra os exclusivos Pinsir/Heracross e Sawk/Throh.',
      catchAdvice:
        'Em Shalour City você ganha um Lucario com Lucarionite; na Rota 12 você recebe um Lapras gratuito após a batalha com Korrina.',
      encounters: [
        { pokemonId: exclusiveFighter.id, name: exclusiveFighter.name, types: exclusiveFighter.types, location: exclusiveFighter.location, method: 'Grama Alta', levelRange: 'Nv. 21–24', rate: exclusiveFighter.rate, beginnerTip: exclusiveFighter.tip, priority: 'raro' },
        { pokemonId: 703, name: 'Carbink', types: ['Rock', 'Fairy'], location: 'Reflection Cave', method: 'Caverna / Subsolo', levelRange: 'Nv. 21–23', rate: '10%', beginnerTip: 'Tanque defensivo Pedra/Fada.', priority: 'recomendado' },
        { pokemonId: 448, name: 'Lucario', types: ['Fighting', 'Steel'], location: 'Tower of Mastery (Shalour)', method: 'Presente / Fóssil', levelRange: 'Nv. 32', rate: '1x (história)', beginnerTip: 'Vem segurando Lucarionite e já com alta amizade!', priority: 'essencial' },
        { pokemonId: 131, name: 'Lapras', types: ['Water', 'Ice'], location: 'Rota 12 (presente)', method: 'Presente / Fóssil', levelRange: 'Nv. 30', rate: '1x', beginnerTip: 'Excelente surfista com Ice Beam e Thunderbolt.', priority: 'essencial' },
        { pokemonId: exclusiveBug.id, name: exclusiveBug.name, types: exclusiveBug.types, location: exclusiveBug.location, method: 'Grama Alta', levelRange: 'Nv. 25–27', rate: exclusiveBug.rate, beginnerTip: exclusiveBug.tip, priority: 'raro' },
        { pokemonId: 328, name: 'Trapinch', types: ['Ground'], location: 'Rota 13 (areia)', method: 'Grama Alta', levelRange: 'Nv. 26–28', rate: '25%', beginnerTip: 'Evolui para Flygon (Terra/Dragão).', priority: 'recomendado' },
        { pokemonId: 443, name: 'Gible', types: ['Dragon', 'Ground'], location: 'Rota 13 (areia)', method: 'Grama Alta', levelRange: 'Nv. 26–28', rate: '20%', beginnerTip: 'Vira o poderoso Garchomp (Nv. 48)!', priority: 'essencial' },
      ],
    },
    {
      id: 'xy-area-mountain-west',
      name: 'Rotas 14–16, Laverre & Frost Cavern',
      regionGroup: 'Kalos Montanha',
      unlockedAfter: 'Voltage Badge (Lumiose)',
      description:
        'Pântano de Laverre, Lost Hotel e Frost Cavern ao norte de Dendemille Town, repletos de Dragões, Fantasmas e tipo Gelo.',
      catchAdvice:
        'Capture Goomy na chuva da Rota 14! Evolui para Goodra no Nv. 50 apenas quando estiver chovendo fora de batalha.',
      encounters: [
        { pokemonId: 704, name: 'Goomy', types: ['Dragon'], location: 'Rota 14', method: 'Grama Alta', levelRange: 'Nv. 30–32', rate: '15%', beginnerTip: 'Pseudo-lendário de Kalos; ótima Defesa Especial.', priority: 'essencial' },
        { pokemonId: 708, name: 'Phantump', types: ['Ghost', 'Grass'], location: 'Rota 16', method: 'Grama Alta', levelRange: 'Nv. 34–36', rate: '15%', beginnerTip: 'Evolui para Trevenant via troca.', priority: 'recomendado' },
        { pokemonId: 710, name: 'Pumpkaboo', types: ['Ghost', 'Grass'], location: 'Rota 16', method: 'Grama Alta', levelRange: 'Nv. 34–36', rate: '25%', beginnerTip: 'Aparece em 4 tamanhos diferentes; evolui por troca.', priority: 'recomendado' },
        { pokemonId: 707, name: 'Klefki', types: ['Steel', 'Fairy'], location: 'Rotas 15–16 / Lost Hotel', method: 'Grama Alta', levelRange: 'Nv. 35–37', rate: '15%', beginnerTip: 'Tipagem defensiva incrível com Prankster.', priority: 'essencial' },
        { pokemonId: 712, name: 'Bergmite', types: ['Ice'], location: 'Frost Cavern', method: 'Caverna / Subsolo', levelRange: 'Nv. 38–40', rate: '20%', beginnerTip: 'Evolui para Avalugg (defesa física colossal).', priority: 'recomendado' },
        { pokemonId: 215, name: 'Sneasel', types: ['Dark', 'Ice'], location: 'Rota 17', method: 'Grama Alta', levelRange: 'Nv. 39–41', rate: '20%', beginnerTip: 'Evolui para Weavile subindo de nível à noite com Razor Claw.', priority: 'recomendado' },
        { pokemonId: 459, name: 'Snover', types: ['Grass', 'Ice'], location: 'Rota 17 / Frost Cavern', method: 'Caverna / Subsolo', levelRange: 'Nv. 39–41', rate: '25%', beginnerTip: 'Em Snowbelle/Frost Cavern você também ganha a Abomasite!', priority: 'recomendado' },
      ],
    },
    {
      id: 'xy-area-mountain-end',
      name: 'Rotas 18–22, Winding Woods & Victory Road',
      regionGroup: 'Kalos Montanha',
      unlockedAfter: 'Psychic Badge (Anistar) & Iceberg Badge (Snowbelle)',
      description:
        'Trecho final até a Liga Pokémon, incluindo Pokémon Village, Terminus Cave (acesso à Rota 18) e a Victory Road de Kalos.',
      catchAdvice:
        'Zoroark e Ditto aparecem na Pokémon Village; Noibat surge na Terminus Cave e na Victory Road!',
      encounters: [
        { pokemonId: 714, name: 'Noibat', types: ['Flying', 'Dragon'], location: 'Terminus Cave / Victory Road', method: 'Caverna / Subsolo', levelRange: 'Nv. 44–59', rate: '20%', beginnerTip: 'Evolui para Noivern no Nv. 48.', priority: 'recomendado' },
        { pokemonId: exclusiveCave.id, name: exclusiveCave.name, types: exclusiveCave.types, location: exclusiveCave.location, method: 'Caverna / Subsolo', levelRange: 'Nv. 44–46', rate: exclusiveCave.rate, beginnerTip: exclusiveCave.tip, priority: 'raro' },
        { pokemonId: 132, name: 'Ditto', types: ['Normal'], location: 'Pokémon Village', method: 'Grama Alta', levelRange: 'Nv. 48–50', rate: '15%', beginnerTip: 'Essencial para breeding competitivo em Kalos.', priority: 'essencial' },
        { pokemonId: 571, name: 'Zoroark', types: ['Dark'], location: 'Pokémon Village', method: 'Grama Alta', levelRange: 'Nv. 48–50', rate: '15%', beginnerTip: 'Ótimo atacante especial com Illusion.', priority: 'recomendado' },
        { pokemonId: 635, name: 'Hydreigon', types: ['Dark', 'Dragon'], location: 'Victory Road (árvores/sombras)', method: 'Caverna / Subsolo', levelRange: 'Nv. 59', rate: '5%–10%', beginnerTip: 'Evolução final direta em Victory Road!', priority: 'raro' },
        { pokemonId: 625, name: 'Bisharp', types: ['Dark', 'Steel'], location: 'Rota 15 / Victory Road', method: 'Grama Alta', levelRange: 'Nv. 52+', rate: '5%', beginnerTip: 'Forte contra a Campeã Diantha (Fada/Psíquico).', priority: 'recomendado' },
      ],
    },
    {
      id: 'xy-area-legendaries',
      name: 'Lendários de Kalos & Pós-Game',
      regionGroup: 'Lendários & Pós-Game',
      unlockedAfter: 'Campanha / Hall of Fame',
      description:
        'Encontros lendários fixos e errantes de X e Y, além do Friend Safari em Kiloude City.',
      catchAdvice:
        'Sempre salve antes de iniciar a batalha! Use False Swipe + status de sono/paralisia e Timer/Dusk Balls.',
      encounters: [
        { pokemonId: mascot.id, name: mascot.name, types: mascot.types, location: mascot.location, method: 'Estático / Lendário', levelRange: 'Nv. 50', rate: '1x (história)', beginnerTip: mascot.tip, priority: 'lendario' },
        { pokemonId: 718, name: 'Zygarde', types: ['Dragon', 'Ground'], location: 'Terminus Cave (pós-game)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Exige entrar no Hall of Fame antes de acessar sua câmara.', priority: 'lendario' },
        { pokemonId: 150, name: 'Mewtwo', types: ['Psychic'], location: 'Unknown Dungeon (Pokémon Village)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: isY ? 'Derruba a Mewtwonite Y após a captura.' : 'Derruba a Mewtwonite X após a captura.', priority: 'lendario' },
        { pokemonId: 144, name: 'Articuno', types: ['Ice', 'Flying'], location: 'Sea Spirit’s Den (se inicial: Chespin)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Aparece como errante após o Hall of Fame se você escolheu Chespin.', priority: 'lendario' },
        { pokemonId: 145, name: 'Zapdos', types: ['Electric', 'Flying'], location: 'Sea Spirit’s Den (se inicial: Fennekin)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Aparece como errante após o Hall of Fame se você escolheu Fennekin.', priority: 'lendario' },
        { pokemonId: 146, name: 'Moltres', types: ['Fire', 'Flying'], location: 'Sea Spirit’s Den (se inicial: Froakie)', method: 'Estático / Lendário', levelRange: 'Nv. 70', rate: '1x', beginnerTip: 'Aparece como errante após o Hall of Fame se você escolheu Froakie.', priority: 'lendario' },
      ],
    },
  ];
}
