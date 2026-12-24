import { RouteGuideArea } from '@/lib/types';

export function getZaRouteAreas(): RouteGuideArea[] {
  return [
    {
      id: 'za-area-vert-bleu',
      name: 'Wild Zones 1–5 & Setores Vert / Bleu',
      regionGroup: 'Wild Zones 1–5',
      unlockedAfter: 'Início em Lumiose (Ranks Z–W)',
      description:
        'As primeiras zonas de preservação urbana nos setores Vert e Bleu. Trazem capturas iniciais clássicas, aves regionais, Pokémon Elétricos/Fantasmas e os primeiros Colorful Screws nos andaimes.',
      catchAdvice:
        'Capture Fletchling, Mareep, Gastly e Eevee logo cedo — todos possuem evoluções ou Mega Evoluções úteis até o pós-jogo!',
      encounters: [
        { pokemonId: 661, name: 'Fletchling', types: ['Normal', 'Flying'], location: 'Wild Zone 1 / Setor Vert', method: 'Grama Alta', levelRange: 'Nv. 3–8', rate: 'Comum', beginnerTip: 'Evolui para Talonflame (Fogo/Voador), ótimo contra Rogue Megas iniciais.', priority: 'essencial' },
        { pokemonId: 179, name: 'Mareep', types: ['Electric'], location: 'Wild Zones 1–2', method: 'Grama Alta', levelRange: 'Nv. 5–10', rate: 'Comum', beginnerTip: 'Ganha Mega Ampharos (Elétrico/Dragão) mais adiante.', priority: 'recomendado' },
        { pokemonId: 92, name: 'Gastly', types: ['Ghost', 'Poison'], location: 'Wild Zone 4 (Noite)', method: 'Grama Alta', levelRange: 'Nv. 12–16', rate: 'Comum', beginnerTip: 'Mega Gengar tem poder especial altíssimo.', priority: 'essencial' },
        { pokemonId: 133, name: 'Eevee', types: ['Normal'], location: 'Parques de Vert e Bleu', method: 'Grama Alta', levelRange: 'Nv. 12–18', rate: 'Incomum', beginnerTip: 'Base versátil para Sylveon, Umbreon ou Espeon.', priority: 'recomendado' },
      ],
    },
    {
      id: 'za-area-magenta-rouge',
      name: 'Wild Zones 6–12 & Setores Magenta / Rouge',
      regionGroup: 'Wild Zones 6–12',
      unlockedAfter: 'Avanço no Z-A Royale (Ranks V–D)',
      description:
        'Zonas intermediárias com maior densidade de Alpha Pokémon, cristais de Mega Shards para trocar na Quasartico Inc. e espécies centrais da Pokédex de Lumiose.',
      catchAdvice:
        'Use o Green Canari Plush da Racine Construction para facilitar capturas furtivas de Ralts, Absol, Hawlucha e Alpha Pokémon.',
      encounters: [
        { pokemonId: 280, name: 'Ralts', types: ['Psychic', 'Fairy'], location: 'Wild Zones 6–7 (Setor Magenta)', method: 'Grama Alta', levelRange: 'Nv. 18–25', rate: 'Incomum', beginnerTip: 'Tanto Mega Gardevoir quanto Mega Gallade carregam muitas lutas difíceis.', priority: 'essencial' },
        { pokemonId: 529, name: 'Drilbur', types: ['Ground'], location: 'Wild Zone 8', method: 'Grama Alta', levelRange: 'Nv. 20–27', rate: 'Comum', beginnerTip: 'Excadrill é um dos melhores atacantes físicos de Terra/Aço.', priority: 'recomendado' },
        { pokemonId: 701, name: 'Hawlucha', types: ['Fighting', 'Flying'], location: 'Wild Zone 9–10', method: 'Grama Alta', levelRange: 'Nv. 26–32', rate: 'Incomum', beginnerTip: 'Hawlucha também possui Mega Evolução própria na campanha.', priority: 'recomendado' },
        { pokemonId: 359, name: 'Absol', types: ['Dark'], location: 'Setor Rouge / Wild Zone 11', method: 'Grama Alta', levelRange: 'Nv. 30–37', rate: 'Incomum', beginnerTip: 'Mega Absol oferece cobertura rápida Noturna contra Psíquicos e Fantasmas.', priority: 'recomendado' },
      ],
    },
    {
      id: 'za-area-jaune-rooftops',
      name: 'Wild Zones 13–19 & Telhados de Lumiose (Roto-Glide)',
      regionGroup: 'Wild Zones 13–19',
      unlockedAfter: 'Rank E no Z-A Royale (Roto-Glide)',
      description:
        'Zonas avançadas, canais do Setor Jaune e telhados acessíveis pelo Roto-Glide e Holo-vators. Concentram dragões, iniciais de Kalos, Riolu e a maior parte dos 100 Colorful Screws finais.',
      catchAdvice:
        'Ative todos os Holo-vators de Lumiose para retornar facilmente aos telhados e limpar spawns raros de Gible, Bagon, Larvitar e Beldum.',
      encounters: [
        { pokemonId: 447, name: 'Riolu', types: ['Fighting'], location: 'Wild Zone 13 / Telhados', method: 'Grama Alta', levelRange: 'Nv. 34–40', rate: 'Raro', beginnerTip: 'Evolua de dia por amizade para obter Lucario (e sua Mega Stone).', priority: 'essencial' },
        { pokemonId: 443, name: 'Gible', types: ['Dragon', 'Ground'], location: 'Wild Zones 14–15', method: 'Grama Alta', levelRange: 'Nv. 38–44', rate: 'Raro', beginnerTip: 'Garchomp + Mega Garchomp resolvem ameaças Elétricas e de Fogo.', priority: 'essencial' },
        { pokemonId: 246, name: 'Larvitar', types: ['Rock', 'Ground'], location: 'Wild Zones 17–18', method: 'Grama Alta', levelRange: 'Nv. 45–52', rate: 'Raro', beginnerTip: 'Tyranitar traz resistência excelente e Mega Stone poderosa.', priority: 'recomendado' },
        { pokemonId: 374, name: 'Beldum', types: ['Steel', 'Psychic'], location: 'Wild Zones 18–19', method: 'Grama Alta', levelRange: 'Nv. 48–54', rate: 'Raro', beginnerTip: 'Mega Metagross é um dos pilares para o Infinite Z-A Royale.', priority: 'essencial' },
      ],
    },
    {
      id: 'za-area-centrico-wz20',
      name: 'Wild Zone 20, Centrico Plaza & Encontros Lendários',
      regionGroup: 'Pós-Jogo · Lumiose',
      unlockedAfter: 'Missão Principal 38 (Créditos)',
      description:
        'Área final aberta no coração de Centrico Plaza junto das anomalias pós-jogo das Missões 40 e 41 e dos santuários/eventos de Zygarde, Diancie, Mewtwo e Eternal Flower Floette.',
      catchAdvice:
        'Salve ou reforce a equipe (Nv. 75–85+) antes de encarar os Alpha anômalos, Xerneas, Yveltal e a batalha multifásica de Zygarde.',
      encounters: [
        { pokemonId: 716, name: 'Xerneas', types: ['Fairy'], location: 'Wild Zone 11 (Missão 40)', method: 'Estático / Lendário', levelRange: 'Nv. 75', rate: 'Único', beginnerTip: 'Enfrente primeiro os Alphas anômalos (Steelix, Gallade, Pangoro).', priority: 'essencial' },
        { pokemonId: 717, name: 'Yveltal', types: ['Dark', 'Flying'], location: 'Hotspot de Lumiose (Missão 41)', method: 'Estático / Lendário', levelRange: 'Nv. 75', rate: 'Único', beginnerTip: 'Inicie após conversar no Nouveau Café e Quasartico Inc.', priority: 'essencial' },
        { pokemonId: 718, name: 'Zygarde', types: ['Dragon', 'Ground'], location: 'Missão Pós-Jogo após vencer L', method: 'Estático / Lendário', levelRange: 'Nv. 80+', rate: 'Único', beginnerTip: 'Fraqueza 4x a Gelo — garante formas 10%, 50%, Completa e Mega.', priority: 'essencial' },
        { pokemonId: 719, name: 'Diancie', types: ['Rock', 'Fairy'], location: 'Missão Secundária Pós-Jogo', method: 'Estático / Lendário', levelRange: 'Nv. 75', rate: 'Único', beginnerTip: 'Entrada #231 da Pokédex de Lumiose (junto da Diancite).', priority: 'raro' },
        { pokemonId: 150, name: 'Mewtwo', types: ['Psychic'], location: 'Missão Secundária Pós-Jogo', method: 'Estático / Lendário', levelRange: 'Nv. 80', rate: 'Único', beginnerTip: 'Entrada #232 final da Pokédex de Lumiose (Mega X e Y).', priority: 'raro' },
      ],
    },
    {
      id: 'za-area-hyperspace',
      name: 'DLC Mega Dimension: Hyperspace Wild Zones (1★–5★)',
      regionGroup: 'DLC · Mega Dimension',
      unlockedAfter: 'Donuts com Ansha e Hoopa (Hotel Z)',
      description:
        'Bolsões dimensionais cronometrados em Hyperspace Lumiose acessados com donuts preparados por Ansha e Hoopa. Trazem formas regionais, Pokémon acima do nível 100, novas Mega Stones Z e os Orbs de Groudon/Kyogre.',
      catchAdvice:
        'Complete todos os objetivos rápidos dentro da zona Hyperspace antes do tempo acabar para ativar a Bonus Ball de itens raros.',
      encounters: [
        { pokemonId: 720, name: 'Hoopa', types: ['Psychic', 'Ghost'], location: 'Hotel Z / Hyperspace Lumiose', method: 'Estático / Lendário', levelRange: 'Nv. 80+', rate: 'DLC', beginnerTip: 'Desbloqueia os portais de 1 a 5 estrelas da expansão Mega Dimension.', priority: 'essencial' },
        { pokemonId: 383, name: 'Groudon', types: ['Ground'], location: 'Hyperspace Mission 13 (Red Orb)', method: 'Estático / Lendário', levelRange: 'Nv. 100+', rate: 'DLC', beginnerTip: 'Red Orb ativa a Reversão Primal de Groudon.', priority: 'raro' },
        { pokemonId: 382, name: 'Kyogre', types: ['Water'], location: 'Hyperspace Mission 14 (Blue Orb)', method: 'Estático / Lendário', levelRange: 'Nv. 100+', rate: 'DLC', beginnerTip: 'Blue Orb ativa a Reversão Primal de Kyogre.', priority: 'raro' },
      ],
    },
  ];
}
