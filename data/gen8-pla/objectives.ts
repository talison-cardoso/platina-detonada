import { GameObjective, GameObjectiveCategory } from '@/lib/types';

export const PLA_OBJECTIVE_CATEGORIES: GameObjectiveCategory[] = [
  'História',
  'Pokédex',
  'Lendários',
  'Batalha',
  'Coleção e extras',
];

export function getPlaObjectives(): GameObjective[] {
  return [
    // História (3)
    {
      id: 'pla-obj-hist-main',
      title: 'Concluir as missões principais até Dialga e Palkia',
      description:
        'Acalme todos os 5 Pokémon Nobres de Hisui (Kleavor, Lilligant, Arcanine, Electrode e Avalugg), forje a Red Chain após a fenda no céu e derrote Dialga e Palkia no Temple of Sinnoh.',
      category: 'História',
      version: 'ambas',
      chapterId: 'pla-cap-07',
      tip: 'Você escolhe entre Adaman (captura Dialga primeiro, enfrenta Origin Palkia depois) ou Irida (captura Palkia primeiro, enfrenta Origin Dialga depois) — ambos são capturados na mesma jornada!',
    },
    {
      id: 'pla-obj-hist-volo',
      title: 'Completar o pós-jogo com Volo e Giratina no Temple of Sinnoh',
      description:
        'Reúna as Plates espalhadas por Hisui (Missões 19 a 26 com Cogita), enfrente a batalha surpresa contra Volo + seus 6 Pokémon seguidos das duas formas de Giratina e capture Giratina na Turnback Cave.',
      category: 'História',
      version: 'ambas',
      chapterId: 'pla-cap-08',
      tip: 'Prepare poções de cura máxima e time Nv. 70–75! Volo usa 6 Pokémon competitivos (Spiritomb, Roserade, Togekiss, Arcanine de Hisui, Lucario, Garchomp) seguidos direto de Giratina Altered + Origin sem cura automática.',
    },
    {
      id: 'pla-obj-hist-arceus',
      title: 'Tocar a Azure Flute e vencer Arceus (Missão 27)',
      description:
        'Capture pelo menos 1 exemplar de cada uma das 237 espécies não-míticas de Hisui (Shaymin e Darkrai não são obrigatórios) para despertar a Azure Flute e enfrentar Arceus no Hall of Origin.',
      category: 'História',
      version: 'ambas',
      chapterId: 'pla-cap-09',
      tip: 'Os itens da campanha de Balms continuam valendo na luta final de ação contra Arceus — aprenda o padrão dos anéis de choque e salve antes de subir as escadas!',
    },

    // Pokédex (3)
    {
      id: 'pla-obj-dex-hisui',
      title: 'Completar a Pokédex de Hisui (242 registros)',
      description:
        'Capture e registre todas as 242 espécies catalogadas na Pokédex de Hisui (#001 Rowlet a #242 Darkrai — incluindo os novos Wyrdeer, Kleavor, Ursaluna, Basculegion, Sneasler, Overqwil e Enamorus).',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'pla-cap-09',
      tip: 'Fique atento às Space-Time Distortions: Porygon, Magnemite, Cranidos, Shieldon, Johto Sneasel e os dois outros iniciais só aparecem lá (além dos presentes pós-créditos no laboratório)!',
    },
    {
      id: 'pla-obj-dex-research10',
      title: 'Alcançar Nível de Pesquisa 10 em todas as espécies (Shiny Charm)',
      description:
        'Complete tarefas de captura, derrota, ataques e evoluções até atingir Research Level 10 em toda a Pokédex de Hisui e receba o Shiny Charm com o Prof. Laventon.',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'pla-cap-09',
      tip: 'As tarefas marcadas com duas setas vermelhas valem 2 pontos de pesquisa cada — foque nelas para bater Nv. 10 muito mais rápido.',
    },
    {
      id: 'pla-obj-dex-perfect',
      title: 'Alcançar Pokédex Perfeita nas entradas principais',
      description:
        'Conclua 100% das Research Tasks individuais de cada espécie para ganhar o ícone de Pokébola brilhante ("Perfected!") — cada espécie perfeita dobra novamente a chance de Shiny para ela!',
      category: 'Pokédex',
      version: 'ambas',
      chapterId: 'pla-cap-10',
      tip: 'Com Research 10 + Pokédex Perfeita + Shiny Charm + Massive Mass Outbreak, a taxa de Shiny chega a incríveis ~1 em 128!',
    },

    // Lendários (7)
    {
      id: 'pla-obj-leg-origin',
      title: 'Capturar Dialga e Palkia + obter Adamant & Lustrous Globes',
      description:
        'Capture ambos os dragões no Temple of Sinnoh e complete os Requests de Adaman e Irida (107–108) para liberar Adamant Crystal e Lustrous Globe com suas Formas Origem.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'pla-cap-07',
      tip: 'Você muda livremente entre a forma padrão e Origin usando o Adamant Crystal / Lustrous Globe diretamente da bolsa!',
    },
    {
      id: 'pla-obj-leg-trio',
      title: 'Capturar o Trio do Lago (Uxie, Mesprit e Azelf)',
      description:
        'Durante a Missão 21 (The Plate of the Lakes), retorne às cavernas dos lagos Verity, Valor e Acuity para capturar Azelf, Mesprit e Uxie no Nv. 70.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'pla-cap-08',
      tip: 'Eles reaparecem caso você os derrote acidentalmente, mas salvar fora da caverna economiza Ultra/Wing Balls.',
    },
    {
      id: 'pla-obj-leg-heatran',
      title: 'Capturar Heatran na Lava Dome Sanctum',
      description:
        'Na Missão 22 (Firespit Island), quebre o escudo de magma de Heatran jogando Mud Balls / objetos próximos e capture-o (Nv. 70) para obter a Iron Plate.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'pla-cap-08',
      tip: 'Jogue 4 Mud Balls seguidas no escudo para atordoar Heatran e iniciar o combate já pelas costas!',
    },
    {
      id: 'pla-obj-leg-cresselia',
      title: 'Capturar Cresselia na Moonview Arena',
      description:
        'Na Missão 23, enfrente a confusão de comandos de Cresselia em Coronet Highlands (Moonview Arena) e capture-a para receber a Dread Plate.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'pla-cap-08',
      tip: 'Cresselia inverte seus direcionais com uma aura psíquica quando fica próxima — use Feather/Jet Balls a distância ou esquive no tempo certo.',
    },
    {
      id: 'pla-obj-leg-regigigas',
      title: 'Capturar Regigigas no Snowpoint Temple',
      description:
        'Na Missão 24 (The Plate of Snowpoint Temple), entre nas câmaras internas usando as Plates corretas e derrote/capture Regigigas (Nv. 70) pela Blank Plate.',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'pla-cap-08',
      tip: 'O trio de Regis não aparece em Hisui: as três trancas abrem ao exibir as Plates de Pedra, Gelo e Aço já obtidas!',
    },
    {
      id: 'pla-obj-leg-forces',
      title: 'Capturar as Forças da Natureza (Tornadus, Thundurus, Landorus e Enamorus)',
      description:
        'Aceite o Request #94 com Cogita após os créditos para capturar Tornadus (Alabaster Icelands na nevasca), Thundurus (Cobalt Coastlands na tempestade), Landorus (Obsidian Fieldlands) e, com Research 10 nos 3, capturar Enamorus no Scarlet Bog!',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'pla-cap-09',
      tip: 'Use Smoke Bombs + Jet Balls para quebrar o escudo de vento deles a distância sem tomar tornados, e obtenha o Reveal Glass após Research 10 em Enamorus!',
    },
    {
      id: 'pla-obj-leg-arceus',
      title: 'Capturar Arceus e obter a Legend Plate',
      description:
        'Suba as escadas celestes no Temple of Sinnoh com os 237 não-míticos registrados, vença a batalha final de Arceus e leve-o na equipe (Lv. 75 com Legend Plate).',
      category: 'Lendários',
      version: 'ambas',
      chapterId: 'pla-cap-09',
      tip: 'Em Pokémon Legends: Arceus, a Legend Plate faz Judgment mudar automaticamente para o tipo mais super efetivo contra o alvo!',
    },

    // Batalha (2)
    {
      id: 'pla-obj-bat-solitude',
      title: 'Vencer o Path of Solitude (com todas as espécies disponíveis)',
      description:
        'Aceite os desafios de Gared no Training Grounds de Jubilife Village (Request #102+) usando apenas 1 Pokémon da espécie solicitada para conquistar o selo de Path of Solitude na Pokédex.',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'pla-cap-10',
      tip: 'Use Grit Dust/Gravel/Pebble/Rock para maximizar Effort Levels (EL 10) de espécies frágeis como Magikarp ou Kricketot antes de tentar!',
    },
    {
      id: 'pla-obj-bat-reverie',
      title: 'Vencer as revanches de Ingo, Wardens e Eternal Battle Reverie',
      description:
        'Enfrente Ingo e todos os Wardens nos treinos de Jubilife Village, além de desafiar a Eternal Battle Reverie (Missão 27+ ao dormir em sua cama) para atingir sequências de 50+ vitórias!',
      category: 'Batalha',
      version: 'ambas',
      chapterId: 'pla-cap-10',
      tip: 'Na Eternal Battle Reverie, gerencie os desejos entre ondas para recuperar PP/HP ou evitar condições climáticas desfavoráveis.',
    },

    // Coleção e extras (4)
    {
      id: 'pla-obj-ext-wisps',
      title: 'Coletar todas as 107 Wisps (Request #22 — Eerie Apparitions)',
      description:
        'Encontre todos os 107 fogos-fátuos roxos espalhados por Jubilife Village e pelas 5 áreas de Hisui para liberar o selamento e encontro com Spiritomb nas Shrouded Ruins.',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'pla-cap-06',
      tip: 'Busque à noite usando Braviary voador — os brilhos roxos aparecem de muito longe! Vessala em Jubilife Village diz quantas ainda faltam em cada mapa.',
    },
    {
      id: 'pla-obj-ext-unown',
      title: 'Encontrar todas as 28 formas Unown em Hisui',
      description:
        'Decifre as pistas do caderno especial na sua Pokédex (Unown Research) e capture todas as letras A–Z mais ! e ? escondidas pelas 5 regiões e Jubilife Village.',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'pla-cap-05',
      tip: 'Após registrar todas as 28, Unowns Alpha passam a surgir nas Solaceon Ruins (Crimson Mirelands)!',
    },
    {
      id: 'pla-obj-ext-requests',
      title: 'Concluir todos os pedidos secundários (Requests #1 a #122)',
      description:
        'Ajude os moradores de Jubilife e os acampamentos em todos os Requests disponíveis (incluindo evolução de lojas, Daybreak / Massive Mass Outbreaks e Darkrai/Shaymin se tiver saves compatíveis).',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'pla-cap-10',
      tip: 'Os Requests de fazenda e loja (Tao Hua) desbloqueiam itens raros de evolução e receitas essenciais de Sticky Glob / Ultra Ball!',
    },
    {
      id: 'pla-obj-ext-rank',
      title: 'Alcançar o Rank Máximo (10 Estrelas — Full Star) no Galaxy Team',
      description:
        'Acumule 60.000 pontos de pesquisa reportando ao Prof. Laventon e fale com a Comandante Cyllene para receber a patente máxima de 10 Estrelas e 20 Rare Candies.',
      category: 'Coleção e extras',
      version: 'ambas',
      chapterId: 'pla-cap-09',
      tip: 'Cada captura Alpha, captura furtiva pelas costas e pesquisa completa acelera drasticamente os 60.000 pontos até a 10ª estrela!',
    },
  ];
}
