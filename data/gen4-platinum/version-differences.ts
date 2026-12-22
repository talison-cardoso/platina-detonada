export interface PlatinumVersionPair {
  id: string;
  category:
    | 'História & Lendários'
    | 'Ginásios & Liga'
    | 'Pokédex & Mecânicas'
    | 'Ausentes em Platinum (Só via Troca)';
  platinum: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
  diamondPearl: {
    pokemonId?: number;
    label: string;
    detail: string;
  };
}

export const PLATINUM_DP_DIFFERENCES: PlatinumVersionPair[] = [
  {
    id: 'pt-giratina-distortion',
    category: 'História & Lendários',
    platinum: {
      pokemonId: 487,
      label: 'Giratina (Origin Forme) & Distortion World',
      detail:
        'No clímax em Spear Pillar, Giratina abre um portal para o Distortion World, onde é enfrentado no Nv. 47 (com Griseous Orb). Se derrotado, reaparece em Turnback Cave no Nv. 70 após a Liga.',
    },
    diamondPearl: {
      pokemonId: 483,
      label: 'Dialga (Diamond) ou Palkia (Pearl) no Nv. 47',
      detail:
        'Sem Distortion World: você captura apenas o mascote da versão em Spear Pillar. Giratina só existe em Turnback Cave (Nv. 70) na Altered Forme.',
    },
  },
  {
    id: 'pt-dialga-palkia-both',
    category: 'História & Lendários',
    platinum: {
      pokemonId: 484,
      label: 'Dialga e Palkia no mesmo save (pós-Liga)',
      detail:
        'Após a National Dex, pegue Adamant Orb e Lustrous Orb no Mt. Coronet e fale com a avó de Cynthia em Celestic Town para invocar ambos em Spear Pillar no Nv. 70.',
    },
    diamondPearl: {
      pokemonId: 483,
      label: 'Apenas 1 mascote por save',
      detail:
        'Não é possível capturar Dialga em Pearl nem Palkia em Diamond sem trocas.',
    },
  },
  {
    id: 'pt-kanto-birds',
    category: 'História & Lendários',
    platinum: {
      pokemonId: 144,
      label: 'Articuno, Zapdos e Moltres errantes (Nv. 60)',
      detail:
        'Após obter a National Dex e conversar com o Prof. Oak em Eterna City, as três aves lendárias de Kanto passam a vagar pelos gramados de Sinnoh.',
    },
    diamondPearl: {
      pokemonId: 145,
      label: 'Ausentes em Diamond & Pearl',
      detail:
        'Exigem migração via Pal Park a partir de FireRed/LeafGreen ou troca.',
    },
  },
  {
    id: 'pt-regis-regigigas',
    category: 'História & Lendários',
    platinum: {
      pokemonId: 486,
      label: 'Regigigas Nv. 1 & Cavernas dos Regis',
      detail:
        'Regigigas aguarda em Snowpoint Temple no Nv. 1 (contra Nv. 70 em DP) e exige Regirock, Regice e Registeel na equipe (liberáveis em Platinum com Regigigas de evento).',
    },
    diamondPearl: {
      pokemonId: 486,
      label: 'Regigigas Nv. 70 (sem cavernas de Regis)',
      detail:
        'Os três Regis precisam vir transferidos de Hoenn (RSE) via Pal Park para acordar Regigigas.',
    },
  },
  {
    id: 'pt-gym-order',
    category: 'Ginásios & Liga',
    platinum: {
      pokemonId: 429,
      label: 'Fantina é a 3ª Líder + Times reformulados',
      detail:
        'A ordem muda para Roark → Gardenia → Fantina → Maylene → Crasher Wake → Byron → Candice → Volkner. Todos os Líderes, a Elite Four e Cynthia ganharam equipes mais fortes e coesas (ex.: Electivire, Magmortar, Froslass, Gallade).',
    },
    diamondPearl: {
      pokemonId: 448,
      label: 'Fantina era apenas a 5ª Líder',
      detail:
        'Em DP você passava por Hearthome sem poder enfrentá-la até vencer Maylene e Crasher Wake; Flint tinha apenas 2 Pokémon de Fogo na Elite Four.',
    },
  },
  {
    id: 'pt-battle-frontier',
    category: 'Ginásios & Liga',
    platinum: {
      pokemonId: 466,
      label: 'Battle Frontier (5 Arenas) + Villa & Battleground',
      detail:
        'A área pós-game ganha 5 instalações com Frontier Brains (Tower, Factory, Arcade, Castle, Hall), Villa mobiliável na Resort Area e revanches diárias contra Líderes no Battleground.',
    },
    diamondPearl: {
      pokemonId: 445,
      label: 'Apenas Battle Tower',
      detail:
        'Não há Battle Frontier completa, Villa nem revanches diárias dos Líderes de Ginásio em Diamond e Pearl.',
    },
  },
  {
    id: 'pt-sinnoh-dex',
    category: 'Pokédex & Mecânicas',
    platinum: {
      pokemonId: 229,
      label: 'Sinnoh Dex expandida: 210 espécies',
      detail:
        'Adiciona 59 Pokémon antes da Liga, corrigindo a falta de tipos Fogo e Gelo (Houndour, Magmar, Flareon, Glaceon, Froslass, Electabuzz, Tangela, Rotom, Togepi, Eevee grátis e muito mais).',
    },
    diamondPearl: {
      pokemonId: 78,
      label: 'Sinnoh Dex original: apenas 151 espécies',
      detail:
        'Praticamente só Chimchar e Ponyta estavam disponíveis como tipo Fogo durante toda a campanha principal.',
    },
  },
  {
    id: 'pt-gifts-changes',
    category: 'Pokédex & Mecânicas',
    platinum: {
      pokemonId: 175,
      label: 'Togepi (Eterna), Eevee (Hearthome), Porygon (Veilstone) & Fóssil por ID',
      detail:
        'Cynthia entrega o Ovo de Togepi em Eterna (no lugar do Happiny Egg), Eevee e Porygon vêm antes da Liga e o fóssil (Skull/Armor) depende do último dígito do seu Trainer ID (ímpar = Cranidos, par = Shieldon).',
    },
    diamondPearl: {
      pokemonId: 440,
      label: 'Happiny Egg em Hearthome & Fóssil fixo por versão',
      detail:
        'Diamond tinha apenas Skull Fossil (Cranidos) e Pearl apenas Armor Fossil (Shieldon); Eevee e Porygon só no pós-game.',
    },
  },
  {
    id: 'pt-rotom-gible',
    category: 'Pokédex & Mecânicas',
    platinum: {
      pokemonId: 479,
      label: 'Rotom Nv. 20 (sem pós-game) + 5 Formas & Gible cedo',
      detail:
        'Rotom pode ser capturado na Old Chateau logo após Gardenia (20h–04h), e o porão secreto da Wayward Cave libera Gible e TM26 Earthquake sem exigir HM Strength.',
    },
    diamondPearl: {
      pokemonId: 443,
      label: 'Rotom só pós-Liga e Gible exigia Strength',
      detail:
        'Em DP era preciso vencer o jogo para acessar Rotom e ter 6 insígnias (Strength) para descer até o Gible.',
    },
  },
  {
    id: 'pt-missing-murkrow-misdreavus',
    category: 'Ausentes em Platinum (Só via Troca)',
    platinum: {
      pokemonId: 198,
      label: 'Murkrow/Honchkrow & Misdreavus/Mismagius ausentes',
      detail:
        'Embora estejam na Sinnoh Dex de 210 Pokémon (vistos em treinadores), não aparecem selvagens em Platinum — é preciso trocar com Diamond, Pearl ou HGSS.',
    },
    diamondPearl: {
      pokemonId: 200,
      label: 'Murkrow em Diamond · Misdreavus em Pearl',
      detail:
        'Ambos aparecem selvagens à noite na Eterna Forest e Lost Tower em suas respectivas versões.',
    },
  },
  {
    id: 'pt-missing-stunky-glameow',
    category: 'Ausentes em Platinum (Só via Troca)',
    platinum: {
      pokemonId: 431,
      label: 'Stunky/Skuntank & Glameow/Purugly ausentes',
      detail:
        'Mesmo caso: aparecem em treinadores (como Jupiter e Mars) para preencher a vista da Sinnoh Dex, mas não podem ser capturados em Platinum sem troca.',
    },
    diamondPearl: {
      pokemonId: 434,
      label: 'Stunky em Diamond · Glameow em Pearl',
      detail:
        'Capturáveis nas Rotas 206, 214, 218 e 221/222 conforme a versão.',
    },
  },
  {
    id: 'pt-missing-hoenn-dp',
    category: 'Ausentes em Platinum (Só via Troca)',
    platinum: {
      pokemonId: 328,
      label: 'Linhas de Trapinch e Clamperl ausentes',
      detail:
        'Além das 4 famílias acima, Trapinch/Vibrava/Flygon e Clamperl/Huntail/Gorebyss não aparecem selvagens em Platinum e exigem troca ou migração via Pal Park.',
    },
    diamondPearl: {
      pokemonId: 366,
      label: 'Presentes no pós-game de Diamond & Pearl',
      detail:
        'Encontrados nas rotas pós-Liga com Poké Radar (Trapinch) e Super Rod (Clamperl).',
    },
  },
];
