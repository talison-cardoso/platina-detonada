import {
  isBlackWhite2Game,
  isBlackWhiteGame,
  isCrystalGame,
  isDiamondPearlGame,
  isEmeraldGame,
  isGoldSilverGame,
  isHgssGame,
  isPlatinumGame,
  isRbyGame,
  isRedBlueGame,
  isRubySapphireGame,
  isYellowGame,
} from '@/data/games';
import { StarterId } from '@/lib/types';

export type ArchetypeKind = 'equilibrado' | 'ofensivo' | 'solo';

export interface ArchetypeMember {
  pokemonId: number;
  name: string;
  role: string;
  whereToGet: string;
}

export interface TeamArchetype {
  id: ArchetypeKind;
  label: string;
  summary: string;
  tradeFree: boolean;
  members: ArchetypeMember[];
}

export interface StarterArchetypeGroup {
  starterId: StarterId;
  pokemonId: number;
  name: string;
  difficulty: string;
  typesLabel: string;
  strengths: string;
  caution: string;
  chipTone: 'red' | 'blue' | 'amber' | 'emerald';
  archetypes: TeamArchetype[];
}

function m(
  pokemonId: number,
  name: string,
  role: string,
  whereToGet: string
): ArchetypeMember {
  return { pokemonId, name, role, whereToGet };
}

function buildFrlgGroups(gameId: string): StarterArchetypeGroup[] {
  const isLg = gameId === 'leafgreen';
  const arcanineOrNinetales = isLg
    ? m(37, 'Vulpix', 'Ninetales · Fogo rápido', 'Rotas 7 e 8 / Pokémon Mansion')
    : m(58, 'Growlithe', 'Arcanine · Fogo físico', 'Rotas 7 e 8 / Pokémon Mansion');
  const oddishOrBellsprout = isLg
    ? m(69, 'Bellsprout', 'Victreebel · Planta / Sleep', 'Rotas 24 e 25')
    : m(43, 'Oddish', 'Vileplume · Planta / Sleep', 'Rotas 24 e 25');
  const staryuOrSlowpoke = isLg
    ? m(79, 'Slowpoke', 'Slowbro · Água / Psíquico', 'Ilhas Sevii / Safari Zone')
    : m(120, 'Staryu', 'Starmie · Água / Psíquico', 'Super Rod em Vermilion / Pallet');
  const electabuzzOrMagmar = isLg
    ? m(126, 'Magmar', 'Magmar · Fogo especial', 'Mt. Ember (Ilha 1)')
    : m(125, 'Electabuzz', 'Electabuzz · Elétrico rápido', 'Power Plant');

  return [
    {
      starterId: 'bulbasaur',
      pokemonId: 1,
      name: 'Bulbasaur',
      difficulty: 'Mais tranquilo',
      typesLabel: 'Planta / Veneno',
      strengths: 'Domina Brock e Misty cedo e usa Sleep Powder para capturas.',
      caution: 'Requer cobertura contra Fogo, Voador e Psíquico no meio do jogo.',
      chipTone: 'emerald',
      archetypes: [
        {
          id: 'equilibrado',
          label: 'Equilibrado',
          summary: 'Consistência máxima nos 8 ginásios e na Liga com capturas fáceis.',
          tradeFree: false,
          members: [
            m(1, 'Bulbasaur', 'Venusaur · Planta / Veneno', 'Inicial (Pallet Town)'),
            m(16, 'Pidgey', 'Pidgeot · Voador / Fly', 'Rotas 1 e 2'),
            m(25, 'Pikachu', 'Raichu · Elétrico', 'Viridian Forest'),
            m(129, 'Magikarp', 'Gyarados · Água / Intimidate', 'Centro Pokémon Rota 4 ($500)'),
            m(63, 'Abra', 'Alakazam · Psíquico veloz', 'Rotas 24 e 25'),
            m(143, 'Snorlax', 'Snorlax · Tanque Normal', 'Rotas 12 e 16 (Poké Flute)'),
          ],
        },
        {
          id: 'ofensivo',
          label: 'Alta Pressão',
          summary: 'Atacantes velozes e golpes de alto dano para avançar rápido na Liga.',
          tradeFree: false,
          members: [
            m(1, 'Bulbasaur', 'Venusaur · Planta / Veneno', 'Inicial (Pallet Town)'),
            m(135, 'Jolteon', 'Jolteon · Elétrico muito veloz', 'Eevee em Celadon + Thunder Stone'),
            staryuOrSlowpoke,
            m(32, 'Nidoran♂', 'Nidoking · Terra / Veneno', 'Rota 3 / Safari Zone'),
            m(84, 'Doduo', 'Dodrio · Voador / Normal', 'Safari Zone'),
            arcanineOrNinetales,
          ],
        },
        {
          id: 'solo',
          label: 'Solo (Sem Trocas)',
          summary: '100% evoluível sozinho, sem depender de trocas ou versão oposta.',
          tradeFree: true,
          members: [
            m(1, 'Bulbasaur', 'Venusaur · Planta / Veneno', 'Inicial (Pallet Town)'),
            m(21, 'Spearow', 'Fearow · Voador / Fly', 'Rotas 3 e 22'),
            m(131, 'Lapras', 'Lapras · Água / Gelo', 'Silph Co. (Saffron City)'),
            m(96, 'Drowzee', 'Hypno · Psíquico resistente', 'Rota 11'),
            electabuzzOrMagmar,
            m(143, 'Snorlax', 'Snorlax · Tanque Normal', 'Rotas 12 e 16 (Poké Flute)'),
          ],
        },
      ],
    },
    {
      starterId: 'squirtle',
      pokemonId: 7,
      name: 'Squirtle',
      difficulty: 'Equilibrado',
      typesLabel: 'Água',
      strengths: 'Bate Brock fácil, usa Surf/Bite no meio do jogo e Ice Beam em Lance.',
      caution: 'Planeje um elétrico ou planta antes de enfrentar Misty.',
      chipTone: 'blue',
      archetypes: [
        {
          id: 'equilibrado',
          label: 'Equilibrado',
          summary: 'Ótimo controle defensivo contra Misty, Sabrina e toda a Elite Four.',
          tradeFree: true,
          members: [
            m(7, 'Squirtle', 'Blastoise · Água / Ice Beam', 'Inicial (Pallet Town)'),
            m(25, 'Pikachu', 'Raichu · Elétrico', 'Viridian Forest'),
            oddishOrBellsprout,
            m(16, 'Pidgey', 'Pidgeot · Voador / Fly', 'Rotas 1 e 2'),
            m(81, 'Magnemite', 'Magneton · Elétrico / Aço', 'Power Plant'),
            m(143, 'Snorlax', 'Snorlax · Tanque Normal', 'Rotas 12 e 16 (Poké Flute)'),
          ],
        },
        {
          id: 'ofensivo',
          label: 'Alta Pressão',
          summary: 'Foco em sweepers velozes com cobertura contra todos os chefes.',
          tradeFree: false,
          members: [
            m(7, 'Squirtle', 'Blastoise · Água / Surf', 'Inicial (Pallet Town)'),
            m(135, 'Jolteon', 'Jolteon · Elétrico veloz', 'Eevee em Celadon'),
            m(63, 'Abra', 'Alakazam · Psíquico veloz', 'Rotas 24 e 25'),
            arcanineOrNinetales,
            m(84, 'Doduo', 'Dodrio · Voador físico', 'Safari Zone'),
            m(50, 'Diglett', 'Dugtrio · Terra muito rápido', 'Diglett’s Cave'),
          ],
        },
        {
          id: 'solo',
          label: 'Solo (Sem Trocas)',
          summary: 'Evita evoluções por troca usando staples fáceis de capturar em Kanto.',
          tradeFree: true,
          members: [
            m(7, 'Squirtle', 'Blastoise · Água / Surf', 'Inicial (Pallet Town)'),
            m(32, 'Nidoran♂', 'Nidoking · Terra / cobertura TM', 'Rota 3 / Moon Stone'),
            m(102, 'Exeggcute', 'Exeggutor · Planta / Psíquico', 'Safari Zone'),
            m(142, 'Aerodactyl', 'Aerodactyl · Pedra / Voador', 'Old Amber (Pewter -> Cinnabar)'),
            m(81, 'Magnemite', 'Magneton · Elétrico / Aço', 'Power Plant'),
            m(143, 'Snorlax', 'Snorlax · Tanque Normal', 'Rotas 12 e 16'),
          ],
        },
      ],
    },
    {
      starterId: 'charmander',
      pokemonId: 4,
      name: 'Charmander',
      difficulty: 'Mais desafiador',
      typesLabel: 'Fogo',
      strengths: 'Alto poder ofensivo no fim da campanha e aprende Fly após evoluir.',
      caution: 'Requer apoio cedo contra Brock e Misty (Mankey, Pikachu ou Planta).',
      chipTone: 'red',
      archetypes: [
        {
          id: 'equilibrado',
          label: 'Equilibrado',
          summary: 'Compensa o início difícil com respostas diretas para Brock e Misty.',
          tradeFree: true,
          members: [
            m(4, 'Charmander', 'Charizard · Fogo / Voador / Fly', 'Inicial (Pallet Town)'),
            m(56, 'Mankey', 'Primeape · Lutador (Brock)', 'Rota 22 (oeste de Viridian)'),
            m(25, 'Pikachu', 'Raichu · Elétrico (Misty)', 'Viridian Forest'),
            oddishOrBellsprout,
            m(131, 'Lapras', 'Lapras · Água / Gelo (Lance)', 'Silph Co. (Saffron City)'),
            m(143, 'Snorlax', 'Snorlax · Tanque Normal', 'Rotas 12 e 16'),
          ],
        },
        {
          id: 'ofensivo',
          label: 'Alta Pressão',
          summary: 'Time muito agressivo para derreter a Liga com ataques especiais e físicos.',
          tradeFree: false,
          members: [
            m(4, 'Charmander', 'Charizard · Fogo / Voador', 'Inicial (Pallet Town)'),
            m(135, 'Jolteon', 'Jolteon · Elétrico veloz', 'Eevee em Celadon'),
            staryuOrSlowpoke,
            m(32, 'Nidoran♂', 'Nidoking · Terra / Veneno', 'Rota 3 / Moon Stone'),
            m(63, 'Abra', 'Alakazam · Psíquico veloz', 'Rotas 24 e 25'),
            m(106, 'Hitmonlee', 'Hitmonlee · Lutador físico', 'Dojo de Saffron'),
          ],
        },
        {
          id: 'solo',
          label: 'Solo (Sem Trocas)',
          summary: 'Time completo sem trocas e sem repetir tipos vulneráveis a Pedra.',
          tradeFree: true,
          members: [
            m(4, 'Charmander', 'Charizard · Fogo / Voador', 'Inicial (Pallet Town)'),
            m(56, 'Mankey', 'Primeape · Lutador', 'Rota 22'),
            m(134, 'Vaporeon', 'Vaporeon · Água resistente', 'Eevee em Celadon + Water Stone'),
            m(122, 'Mr. Mime', 'Mr. Mime · Psíquico (troca NPC)', 'Rota 2 (troca por Abra)'),
            m(50, 'Diglett', 'Dugtrio · Terra veloz', 'Diglett’s Cave'),
            m(81, 'Magnemite', 'Magneton · Elétrico / Aço', 'Power Plant'),
          ],
        },
      ],
    },
  ];
}

function buildRbGroups(gameId: string): StarterArchetypeGroup[] {
  const isBlue = gameId === 'blue';
  const fireSlot = isBlue
    ? m(37, 'Vulpix', 'Ninetales · Fogo especial', 'Rotas 7 e 8 / Mansion')
    : m(58, 'Growlithe', 'Arcanine · Fogo forte', 'Rotas 7 e 8 / Mansion');
  const grassSlot = isBlue
    ? m(69, 'Bellsprout', 'Victreebel · Planta / Sleep', 'Rotas 5–7, 24 e 25')
    : m(43, 'Oddish', 'Vileplume · Planta / Sleep', 'Rotas 5–7, 24 e 25');

  return [
    {
      starterId: 'bulbasaur',
      pokemonId: 1,
      name: 'Bulbasaur',
      difficulty: 'Mais tranquilo',
      typesLabel: 'Planta / Veneno',
      strengths: 'Atravessa Brock e Misty sem esforço e abusa de Razor Leaf crítico na Gen 1.',
      caution: 'Vulnerável ao domínio de Psíquico na Gen 1; leve Snorlax ou Jolteon.',
      chipTone: 'emerald',
      archetypes: [
        {
          id: 'equilibrado',
          label: 'Equilibrado',
          summary: 'Estável em toda Kanto clássica com boa cobertura contra Sabrina e Lance.',
          tradeFree: true,
          members: [
            m(1, 'Bulbasaur', 'Venusaur · Planta / Razor Leaf', 'Inicial (Pallet Town)'),
            m(32, 'Nidoran♂', 'Nidoking · Terra / Veneno', 'Rota 22 / Moon Stone'),
            m(131, 'Lapras', 'Lapras · Água / Ice Beam', 'Silph Co.'),
            m(25, 'Pikachu', 'Raichu · Elétrico', 'Viridian Forest'),
            m(84, 'Doduo', 'Dodrio · Voador / Normal', 'Rotas 16–18'),
            m(143, 'Snorlax', 'Snorlax · Tanque Normal', 'Rotas 12 e 16'),
          ],
        },
        {
          id: 'ofensivo',
          label: 'Alta Pressão',
          summary: 'Explora os golpes de alto crítico e velocidade da Geração 1.',
          tradeFree: false,
          members: [
            m(1, 'Bulbasaur', 'Venusaur · Planta / Veneno', 'Inicial (Pallet Town)'),
            m(63, 'Abra', 'Alakazam · Rei do Especial', 'Rotas 24 e 25'),
            m(120, 'Staryu', 'Starmie · Água / Psíquico', 'Super Rod (Pallet / Seafoam)'),
            m(135, 'Jolteon', 'Jolteon · Elétrico / Pin Missile', 'Eevee em Celadon'),
            m(128, 'Tauros', 'Tauros · Normal dominante', 'Safari Zone'),
            m(142, 'Aerodactyl', 'Aerodactyl · Pedra / Voador', 'Old Amber (Pewter)'),
          ],
        },
        {
          id: 'solo',
          label: 'Solo (Sem Trocas)',
          summary: '100% capturável e evoluível sem link cable.',
          tradeFree: true,
          members: [
            m(1, 'Bulbasaur', 'Venusaur · Planta / Veneno', 'Inicial (Pallet Town)'),
            m(96, 'Drowzee', 'Hypno · Psíquico sólido', 'Rota 11'),
            m(124, 'Jynx', 'Jynx · Gelo / Psíquico (troca NPC)', 'Cerulean (por Poliwhirl)'),
            m(129, 'Magikarp', 'Gyarados · Água / Normal', 'Rota 4 ($500)'),
            m(50, 'Diglett', 'Dugtrio · Terra veloz', 'Diglett’s Cave'),
            m(143, 'Snorlax', 'Snorlax · Tanque Normal', 'Rotas 12 e 16'),
          ],
        },
      ],
    },
    {
      starterId: 'squirtle',
      pokemonId: 7,
      name: 'Squirtle',
      difficulty: 'Equilibrado',
      typesLabel: 'Água',
      strengths: 'Garante Surf e Ice Beam cedo para enfrentar Brock, Blaine e Lance.',
      caution: 'Atenção a Misty (Starmie) e Erika; leve elétrico ou voador.',
      chipTone: 'blue',
      archetypes: [
        {
          id: 'equilibrado',
          label: 'Equilibrado',
          summary: 'Time redondo para qualquer ginásio clássico e Elite Four.',
          tradeFree: true,
          members: [
            m(7, 'Squirtle', 'Blastoise · Água / Gelo', 'Inicial (Pallet Town)'),
            grassSlot,
            m(25, 'Pikachu', 'Raichu · Elétrico', 'Viridian Forest'),
            m(84, 'Doduo', 'Dodrio · Voador / Fly', 'Rotas 16–18'),
            m(96, 'Drowzee', 'Hypno · Psíquico', 'Rota 11'),
            m(143, 'Snorlax', 'Snorlax · Tanque Normal', 'Rotas 12 e 16'),
          ],
        },
        {
          id: 'ofensivo',
          label: 'Alta Pressão',
          summary: 'Psíquico, Elétrico e Normal de alto impacto na Gen 1.',
          tradeFree: false,
          members: [
            m(7, 'Squirtle', 'Blastoise · Água / Surf', 'Inicial (Pallet Town)'),
            m(63, 'Abra', 'Alakazam · Psíquico', 'Rotas 24 e 25'),
            m(135, 'Jolteon', 'Jolteon · Elétrico', 'Eevee em Celadon'),
            fireSlot,
            m(128, 'Tauros', 'Tauros · Normal físico', 'Safari Zone'),
            m(50, 'Diglett', 'Dugtrio · Terra veloz', 'Diglett’s Cave'),
          ],
        },
        {
          id: 'solo',
          label: 'Solo (Sem Trocas)',
          summary: 'Pronto para zerar sem precisar evoluir por troca.',
          tradeFree: true,
          members: [
            m(7, 'Squirtle', 'Blastoise · Água / Surf', 'Inicial (Pallet Town)'),
            m(32, 'Nidoran♂', 'Nidoking · Terra / TM', 'Rota 22'),
            m(102, 'Exeggcute', 'Exeggutor · Planta / Psíquico', 'Safari Zone'),
            m(81, 'Magnemite', 'Magneton · Elétrico', 'Power Plant'),
            m(21, 'Spearow', 'Fearow · Voador / Drill Peck', 'Rotas 3 e 22'),
            m(143, 'Snorlax', 'Snorlax · Tanque Normal', 'Rotas 12 e 16'),
          ],
        },
      ],
    },
    {
      starterId: 'charmander',
      pokemonId: 4,
      name: 'Charmander',
      difficulty: 'Mais desafiador',
      typesLabel: 'Fogo',
      strengths: 'Alto ataque físico e acesso a Slash com taxa quase garantida de crítico.',
      caution: 'Requer resposta rápida contra Brock e Misty (Nidoran♂ / Pikachu / Planta).',
      chipTone: 'red',
      archetypes: [
        {
          id: 'equilibrado',
          label: 'Equilibrado',
          summary: 'Protege o início de Charmander e mantém ótimas trocas até a Liga.',
          tradeFree: true,
          members: [
            m(4, 'Charmander', 'Charizard · Fogo / Voador', 'Inicial (Pallet Town)'),
            m(32, 'Nidoran♂', 'Nidoking · Terra / Veneno', 'Rota 22 / Moon Stone'),
            grassSlot,
            m(131, 'Lapras', 'Lapras · Água / Gelo', 'Silph Co.'),
            m(25, 'Pikachu', 'Raichu · Elétrico', 'Viridian Forest'),
            m(143, 'Snorlax', 'Snorlax · Tanque Normal', 'Rotas 12 e 16'),
          ],
        },
        {
          id: 'ofensivo',
          label: 'Alta Pressão',
          summary: 'Equipe muito rápida e ofensiva focada nos melhores atacantes da Gen 1.',
          tradeFree: false,
          members: [
            m(4, 'Charmander', 'Charizard · Fogo / Slash', 'Inicial (Pallet Town)'),
            m(120, 'Staryu', 'Starmie · Água / Psíquico', 'Super Rod'),
            m(135, 'Jolteon', 'Jolteon · Elétrico', 'Eevee em Celadon'),
            m(63, 'Abra', 'Alakazam · Psíquico', 'Rotas 24 e 25'),
            m(128, 'Tauros', 'Tauros · Normal', 'Safari Zone'),
            m(50, 'Diglett', 'Dugtrio · Terra', 'Diglett’s Cave'),
          ],
        },
        {
          id: 'solo',
          label: 'Solo (Sem Trocas)',
          summary: 'Opções 100% solo com ótimo equilíbrio defensivo e especial.',
          tradeFree: true,
          members: [
            m(4, 'Charmander', 'Charizard · Fogo / Voador', 'Inicial (Pallet Town)'),
            m(124, 'Jynx', 'Jynx · Gelo / Psíquico (NPC)', 'Cerulean City'),
            m(134, 'Vaporeon', 'Vaporeon · Água resistente', 'Eevee em Celadon'),
            m(102, 'Exeggcute', 'Exeggutor · Planta / Psíquico', 'Safari Zone'),
            m(81, 'Magnemite', 'Magneton · Elétrico', 'Power Plant'),
            m(143, 'Snorlax', 'Snorlax · Tanque Normal', 'Rotas 12 e 16'),
          ],
        },
      ],
    },
  ];
}

function buildYellowGroups(): StarterArchetypeGroup[] {
  return [
    {
      starterId: 'pikachu',
      pokemonId: 25,
      name: 'Pikachu',
      difficulty: 'Clássico do Anime',
      typesLabel: 'Elétrico',
      strengths: 'Acompanha os 3 iniciais de Kanto gratuitos durante a campanha!',
      caution: 'Requer resposta imediata para Brock (Nidoran♂ Double Kick ou Mankey).',
      chipTone: 'amber',
      archetypes: [
        {
          id: 'equilibrado',
          label: 'Trio do Anime',
          summary: 'Aproveita Pikachu + os 3 iniciais dados de graça com dois suportes fortes.',
          tradeFree: true,
          members: [
            m(25, 'Pikachu', 'Pikachu · Elétrico inicial', 'Pallet Town'),
            m(1, 'Bulbasaur', 'Venusaur · Planta / Sleep', 'Cerulean City (presente)'),
            m(4, 'Charmander', 'Charizard · Fogo / Fly', 'Rota 24 (presente)'),
            m(7, 'Squirtle', 'Blastoise · Água / Ice Beam', 'Vermilion City (presente)'),
            m(32, 'Nidoran♂', 'Nidoking · Terra / Brock', 'Rotas 22 e 2'),
            m(143, 'Snorlax', 'Snorlax · Tanque Normal', 'Rotas 12 e 16'),
          ],
        },
        {
          id: 'ofensivo',
          label: 'Alta Pressão',
          summary: 'Velocidade máxima explorando o especial dominante da Geração 1.',
          tradeFree: false,
          members: [
            m(25, 'Pikachu', 'Pikachu · Elétrico', 'Pallet Town'),
            m(120, 'Staryu', 'Starmie · Água / Psíquico', 'Super Rod'),
            m(63, 'Abra', 'Alakazam · Psíquico', 'Rotas 24 e 25'),
            m(50, 'Diglett', 'Dugtrio · Terra veloz', 'Diglett’s Cave'),
            m(84, 'Doduo', 'Dodrio · Voador físico', 'Rotas 16–18'),
            m(128, 'Tauros', 'Tauros · Normal', 'Safari Zone'),
          ],
        },
        {
          id: 'solo',
          label: 'Solo (Sem Trocas)',
          summary: 'Zero trocas necessárias usando capturas acessíveis de Yellow.',
          tradeFree: true,
          members: [
            m(25, 'Pikachu', 'Pikachu · Elétrico', 'Pallet Town'),
            m(56, 'Mankey', 'Primeape · Lutador (Brock)', 'Rota 22'),
            m(131, 'Lapras', 'Lapras · Água / Gelo', 'Silph Co.'),
            m(102, 'Exeggcute', 'Exeggutor · Planta / Psíquico', 'Safari Zone'),
            m(32, 'Nidoran♂', 'Nidoking · Terra / Veneno', 'Rota 22'),
            m(143, 'Snorlax', 'Snorlax · Tanque Normal', 'Rotas 12 e 16'),
          ],
        },
      ],
    },
  ];
}

function buildJohtoGroups(gameId: string): StarterArchetypeGroup[] {
  const isGen4 = isHgssGame(gameId);
  const isSilver = gameId === 'silver' || gameId === 'soulsilver';
  const flyingOpt = isGen4
    ? m(468, 'Togekiss', 'Togekiss · Voador / Especial', 'Ovo em Violet (Shiny Stone pós-game)')
    : m(41, 'Zubat', 'Crobat · Veneno / Voador', 'Dark Cave / Union Cave');
  const fireOpt = isSilver
    ? m(37, 'Vulpix', 'Ninetales · Fogo rápido', 'Rotas 36 e 37')
    : m(58, 'Growlithe', 'Arcanine · Fogo forte', 'Rotas 36 e 37');

  return [
    {
      starterId: 'cyndaquil',
      pokemonId: 155,
      name: 'Cyndaquil',
      difficulty: 'Mais tranquilo',
      typesLabel: 'Fogo',
      strengths: 'Atravessa Bugsy, Jasmine e Pryce com facilidade e tem ótima velocidade.',
      caution: 'Planeje um Água e um Elétrico para Whitney, Clair e Lance.',
      chipTone: 'red',
      archetypes: [
        {
          id: 'equilibrado',
          label: 'Equilibrado',
          summary: 'Time clássico de Johto com excelente cobertura em todos os 16 ginásios.',
          tradeFree: true,
          members: [
            m(155, 'Cyndaquil', 'Typhlosion · Fogo veloz', 'Inicial (New Bark Town)'),
            m(179, 'Mareep', 'Ampharos · Elétrico sólido', 'Rota 32 (HGSS / GS)'),
            m(130, 'Gyarados', 'Gyarados · Água / Ice Fang', 'Lake of Rage (Shiny)'),
            m(41, 'Zubat', 'Crobat · Voador / Fly', 'Dark Cave'),
            m(214, 'Heracross', 'Heracross · Inseto / Lutador', 'Headbutt (Azalea / Rota 33)'),
            m(196, 'Espeon', 'Espeon · Psíquico veloz', 'Eevee em Goldenrod (Bill)'),
          ],
        },
        {
          id: 'ofensivo',
          label: 'Alta Pressão',
          summary: 'Atacantes de impacto alto para atropelar a Liga e Kanto.',
          tradeFree: false,
          members: [
            m(155, 'Cyndaquil', 'Typhlosion · Fogo especial', 'Inicial (New Bark Town)'),
            m(135, 'Jolteon', 'Jolteon · Elétrico veloz', 'Eevee em Goldenrod'),
            m(120, 'Staryu', 'Starmie · Água / Gelo', 'Pesca (Olivine / Cherrygrove)'),
            m(63, 'Abra', 'Alakazam · Psíquico veloz', 'Rotas 34 e 35'),
            m(220, 'Swinub', isGen4 ? 'Mamoswine · Gelo / Terra' : 'Piloswine · Gelo / Terra', 'Ice Path'),
            m(248, 'Tyranitar', 'Tyranitar · Pedra / Noturno', 'Safari Zone / Mt. Silver'),
          ],
        },
        {
          id: 'solo',
          label: 'Solo (Sem Trocas)',
          summary: '100% capturável e evoluível sem trocas, ideal para jogar sozinho.',
          tradeFree: true,
          members: [
            m(155, 'Cyndaquil', 'Typhlosion · Fogo', 'Inicial (New Bark Town)'),
            m(194, 'Wooper', 'Quagsire · Água / Terra', 'Rota 32'),
            m(170, 'Chinchou', 'Lanturn · Água / Elétrico', 'Good Rod (New Bark / Olivine)'),
            m(197, 'Umbreon', 'Umbreon · Tanque Noturno', 'Eevee em Goldenrod'),
            m(227, 'Skarmory', 'Skarmory · Metal / Voador', 'Rota 45 (ou Crobat)'),
            m(214, 'Heracross', 'Heracross · Lutador', 'Headbutt'),
          ],
        },
      ],
    },
    {
      starterId: 'totodile',
      pokemonId: 158,
      name: 'Totodile',
      difficulty: 'Equilibrado',
      typesLabel: 'Água',
      strengths: 'Aprende golpes físicos fortes (Ice Fang/Crunch em HGSS) e carrega Surf.',
      caution: 'Adicione cobertura contra Água, Dragão e Planta.',
      chipTone: 'blue',
      archetypes: [
        {
          id: 'equilibrado',
          label: 'Equilibrado',
          summary: 'Base sólida para Johto inteiro, especialmente ótimo contra Clair e Lance.',
          tradeFree: true,
          members: [
            m(158, 'Totodile', 'Feraligatr · Água físico', 'Inicial (New Bark Town)'),
            m(179, 'Mareep', 'Ampharos · Elétrico', 'Rota 32'),
            fireOpt,
            m(41, 'Zubat', 'Crobat · Voador / Fly', 'Dark Cave'),
            m(214, 'Heracross', 'Heracross · Lutador / Inseto', 'Headbutt'),
            m(196, 'Espeon', 'Espeon · Psíquico', 'Eevee em Goldenrod'),
          ],
        },
        {
          id: 'ofensivo',
          label: 'Alta Pressão',
          summary: 'Combina Feraligatr com sweepers rápidos para vencer chefes em poucos turnos.',
          tradeFree: false,
          members: [
            m(158, 'Totodile', 'Feraligatr · Água físico', 'Inicial (New Bark Town)'),
            m(228, 'Houndour', 'Houndoom · Noturno / Fogo', 'Kanto (Rota 7) / Safari'),
            m(135, 'Jolteon', 'Jolteon · Elétrico', 'Eevee em Goldenrod'),
            m(63, 'Abra', 'Alakazam · Psíquico', 'Rotas 34 e 35'),
            m(212, 'Scizor', 'Scizor · Inseto / Metal', 'Bug-Catching Contest'),
            m(147, 'Dratini', 'Dragonite · Dragão / Voador', 'Dragon’s Den / Game Corner'),
          ],
        },
        {
          id: 'solo',
          label: 'Solo (Sem Trocas)',
          summary: 'Variedade defensiva excelente sem depender de evoluções por troca.',
          tradeFree: true,
          members: [
            m(158, 'Totodile', 'Feraligatr · Água', 'Inicial (New Bark Town)'),
            m(179, 'Mareep', 'Ampharos · Elétrico', 'Rota 32'),
            m(231, 'Phanpy', 'Donphan · Terra físico', 'Rota 45 / 46'),
            m(197, 'Umbreon', 'Umbreon · Tanque Noturno', 'Eevee em Goldenrod'),
            m(163, 'Hoothoot', 'Noctowl · Voador / Fly', 'Rotas iniciais (noite)'),
            m(214, 'Heracross', 'Heracross · Lutador', 'Headbutt'),
          ],
        },
      ],
    },
    {
      starterId: 'chikorita',
      pokemonId: 152,
      name: 'Chikorita',
      difficulty: 'Mais desafiador',
      typesLabel: 'Planta',
      strengths: 'Suporte defensivo confiável com Reflect/Light Screen e síntese.',
      caution: 'Falkner, Bugsy e Morty cobram resposta rápida (Geodude, Mareep ou Zubat).',
      chipTone: 'emerald',
      archetypes: [
        {
          id: 'equilibrado',
          label: 'Equilibrado',
          summary: 'Protege o início de Chikorita com ótimos aliados disponíveis cedo em Johto.',
          tradeFree: true,
          members: [
            m(152, 'Chikorita', 'Meganium · Planta suporte', 'Inicial (New Bark Town)'),
            m(74, 'Geodude', 'Graveler · Pedra / Terra (Falkner/Bugsy)', 'Dark Cave / Rota 46'),
            m(179, 'Mareep', 'Ampharos · Elétrico', 'Rota 32'),
            m(130, 'Gyarados', 'Gyarados · Água / Gelo', 'Lake of Rage'),
            m(41, 'Zubat', 'Crobat · Voador / Fly', 'Dark Cave'),
            m(214, 'Heracross', 'Heracross · Lutador', 'Headbutt'),
          ],
        },
        {
          id: 'ofensivo',
          label: 'Alta Pressão',
          summary: 'Meganium segura telas enquanto os colegas finalizam a luta.',
          tradeFree: false,
          members: [
            m(152, 'Chikorita', 'Meganium · Planta suporte', 'Inicial (New Bark Town)'),
            fireOpt,
            m(196, 'Espeon', 'Espeon · Psíquico', 'Eevee em Goldenrod'),
            m(131, 'Lapras', 'Lapras · Água / Gelo', 'Union Cave (sexta-feira)'),
            m(212, 'Scizor', 'Scizor · Inseto / Metal', 'Bug-Catching Contest'),
            flyingOpt,
          ],
        },
        {
          id: 'solo',
          label: 'Solo (Sem Trocas)',
          summary: 'Totalmente solo com ótimas opções antes do 4º ginásio.',
          tradeFree: true,
          members: [
            m(152, 'Chikorita', 'Meganium · Planta suporte', 'Inicial (New Bark Town)'),
            m(194, 'Wooper', 'Quagsire · Água / Terra', 'Rota 32'),
            m(170, 'Chinchou', 'Lanturn · Água / Elétrico', 'Pesca (Olivine)'),
            m(216, 'Teddiursa', 'Ursaring · Normal forte', 'Dark Cave / Rota 45'),
            m(197, 'Umbreon', 'Umbreon · Tanque Noturno', 'Eevee em Goldenrod'),
            m(41, 'Zubat', 'Crobat · Voador / Fly', 'Dark Cave'),
          ],
        },
      ],
    },
  ];
}

function buildHoennGroups(gameId: string): StarterArchetypeGroup[] {
  const isRuby = gameId === 'ruby';
  const isSapphire = gameId === 'sapphire';
  const lotadOrSeedot = isRuby
    ? m(273, 'Seedot', 'Shiftry · Planta / Noturno', 'Rotas 102, 117 e 120')
    : m(270, 'Lotad', 'Ludicolo · Água / Planta', 'Rotas 102 e 114');
  const dragonOpt = isSapphire
    ? m(328, 'Trapinch', 'Flygon · Terra / Dragão', 'Deserto (Rota 111)')
    : m(371, 'Bagon', 'Salamence · Dragão / Voador', 'Meteor Falls (após Waterfall)');

  return [
    {
      starterId: 'mudkip',
      pokemonId: 258,
      name: 'Mudkip',
      difficulty: 'Mais tranquilo',
      typesLabel: 'Água / Terra',
      strengths: 'Apenas uma fraqueza (Planta) e atropela Roxanne, Wattson e Flannery.',
      caution: 'Tenha resposta para Planta (Swellow / Breloom / Crobat).',
      chipTone: 'blue',
      archetypes: [
        {
          id: 'equilibrado',
          label: 'Equilibrado',
          summary: 'Time referência de Hoenn, forte contra todos os ginásios e Campeão.',
          tradeFree: true,
          members: [
            m(258, 'Mudkip', 'Swampert · Água / Terra', 'Inicial (Rota 101)'),
            m(276, 'Taillow', 'Swellow · Voador / Fly', 'Rota 104 / Petalburg Woods'),
            m(285, 'Shroomish', 'Breloom · Planta / Lutador', 'Petalburg Woods'),
            m(280, 'Ralts', 'Gardevoir · Psíquico especial', 'Rota 102'),
            m(309, 'Electrike', 'Manectric · Elétrico veloz', 'Rota 110'),
            m(322, 'Numel', 'Camerupt · Fogo / Terra', 'Rota 112 / Jagged Pass'),
          ],
        },
        {
          id: 'ofensivo',
          label: 'Alta Pressão',
          summary: 'Foco em atacantes explosivos para derreter a Elite Four.',
          tradeFree: true,
          members: [
            m(258, 'Mudkip', 'Swampert · Água / Terra', 'Inicial (Rota 101)'),
            m(359, 'Absol', 'Absol · Noturno físico', 'Rota 120'),
            m(81, 'Magnemite', 'Magneton · Elétrico / Metal', 'New Mauville'),
            m(296, 'Makuhita', 'Hariyama · Lutador forte', 'Granite Cave'),
            dragonOpt,
            m(280, 'Ralts', 'Gardevoir · Psíquico', 'Rota 102'),
          ],
        },
        {
          id: 'solo',
          label: 'Solo (Sem Trocas)',
          summary: 'Diversidade alta com capturas garantidas antes do 6º ginásio.',
          tradeFree: true,
          members: [
            m(258, 'Mudkip', 'Swampert · Água / Terra', 'Inicial (Rota 101)'),
            m(41, 'Zubat', 'Crobat · Voador / Veneno', 'Granite Cave'),
            m(304, 'Aron', 'Aggron · Metal / Pedra', 'Granite Cave'),
            m(324, 'Torkoal', 'Torkoal · Fogo defensivo', 'Fiery Path'),
            lotadOrSeedot,
            m(309, 'Electrike', 'Manectric · Elétrico', 'Rota 110'),
          ],
        },
      ],
    },
    {
      starterId: 'torchic',
      pokemonId: 255,
      name: 'Torchic',
      difficulty: 'Equilibrado',
      typesLabel: 'Fogo / Lutador',
      strengths: 'Combinação ofensiva incrível contra Norman, Glacia, Sidney e Steven.',
      caution: 'Planeje cobertura de Água e Elétrico contra Tate & Liza e Wallace/Juan.',
      chipTone: 'red',
      archetypes: [
        {
          id: 'equilibrado',
          label: 'Equilibrado',
          summary: 'Balanceia Blaziken com um núcleo confiável de Água, Planta e Elétrico.',
          tradeFree: true,
          members: [
            m(255, 'Torchic', 'Blaziken · Fogo / Lutador', 'Inicial (Rota 101)'),
            lotadOrSeedot,
            m(276, 'Taillow', 'Swellow · Voador / Fly', 'Rota 104'),
            m(309, 'Electrike', 'Manectric · Elétrico', 'Rota 110'),
            m(280, 'Ralts', 'Gardevoir · Psíquico', 'Rota 102'),
            m(328, 'Trapinch', 'Flygon · Terra / Dragão', 'Deserto (Rota 111)'),
          ],
        },
        {
          id: 'ofensivo',
          label: 'Alta Pressão',
          summary: 'Time muito veloz para bater em fraquezas duplas na reta final.',
          tradeFree: true,
          members: [
            m(255, 'Torchic', 'Blaziken · Fogo / Lutador', 'Inicial (Rota 101)'),
            m(318, 'Carvanha', 'Sharpedo · Água / Noturno', 'Pesca (Rota 118)'),
            m(81, 'Magnemite', 'Magneton · Elétrico / Metal', 'New Mauville'),
            m(359, 'Absol', 'Absol · Noturno físico', 'Rota 120'),
            m(276, 'Taillow', 'Swellow · Voador', 'Rota 104'),
            m(363, 'Spheal', 'Walrein · Gelo / Água', 'Shoal Cave'),
          ],
        },
        {
          id: 'solo',
          label: 'Solo (Sem Trocas)',
          summary: 'Sem dependência de trocas, ótima defesa contra Tate & Liza.',
          tradeFree: true,
          members: [
            m(255, 'Torchic', 'Blaziken · Fogo / Lutador', 'Inicial (Rota 101)'),
            m(285, 'Shroomish', 'Breloom · Planta / Lutador', 'Petalburg Woods'),
            m(129, 'Magikarp', 'Gyarados · Água / Intimidate', 'Old Rod (Dewford)'),
            m(304, 'Aron', 'Aggron · Metal / Pedra', 'Granite Cave'),
            m(41, 'Zubat', 'Crobat · Voador / Veneno', 'Granite Cave'),
            m(280, 'Ralts', 'Gardevoir · Psíquico', 'Rota 102'),
          ],
        },
      ],
    },
    {
      starterId: 'treecko',
      pokemonId: 252,
      name: 'Treecko',
      difficulty: 'Mais desafiador',
      typesLabel: 'Planta',
      strengths: 'Muito veloz, domina Roxanne e o mar inteiro de Hoenn no fim do jogo.',
      caution: 'Requer apoio contra Flannery, Winona e golpes Inseto/Voador.',
      chipTone: 'emerald',
      archetypes: [
        {
          id: 'equilibrado',
          label: 'Equilibrado',
          summary: 'Garante resposta cedo contra ginásios difíceis de Hoenn.',
          tradeFree: true,
          members: [
            m(252, 'Treecko', 'Sceptile · Planta veloz', 'Inicial (Rota 101)'),
            m(280, 'Ralts', 'Gardevoir · Psíquico', 'Rota 102'),
            m(296, 'Makuhita', 'Hariyama · Lutador', 'Granite Cave'),
            m(129, 'Magikarp', 'Gyarados · Água / Gelo', 'Old Rod'),
            m(322, 'Numel', 'Camerupt · Fogo / Terra', 'Rota 112'),
            m(276, 'Taillow', 'Swellow · Voador / Fly', 'Rota 104'),
          ],
        },
        {
          id: 'ofensivo',
          label: 'Alta Pressão',
          summary: 'Equipe rápida combinando Sceptile com sweepers de Água, Elétrico e Dragão.',
          tradeFree: true,
          members: [
            m(252, 'Treecko', 'Sceptile · Planta veloz', 'Inicial (Rota 101)'),
            m(309, 'Electrike', 'Manectric · Elétrico', 'Rota 110'),
            m(318, 'Carvanha', 'Sharpedo · Água / Noturno', 'Rota 118'),
            m(328, 'Trapinch', 'Flygon · Terra / Dragão', 'Deserto (Rota 111)'),
            m(304, 'Aron', 'Aggron · Metal / Pedra', 'Granite Cave'),
            m(276, 'Taillow', 'Swellow · Voador', 'Rota 104'),
          ],
        },
        {
          id: 'solo',
          label: 'Solo (Sem Trocas)',
          summary: 'Muito consistente para a campanha principal e Battle Tower/Frontier.',
          tradeFree: true,
          members: [
            m(252, 'Treecko', 'Sceptile · Planta', 'Inicial (Rota 101)'),
            m(363, 'Spheal', 'Walrein · Gelo / Água', 'Shoal Cave'),
            m(324, 'Torkoal', 'Torkoal · Fogo defensivo', 'Fiery Path'),
            m(41, 'Zubat', 'Crobat · Voador / Veneno', 'Granite Cave'),
            m(81, 'Magnemite', 'Magneton · Elétrico / Metal', 'New Mauville'),
            m(296, 'Makuhita', 'Hariyama · Lutador', 'Granite Cave'),
          ],
        },
      ],
    },
  ];
}

function buildSinnohGroups(gameId: string): StarterArchetypeGroup[] {
  const isDp = isDiamondPearlGame(gameId);
  const fireSlot = isDp
    ? m(77, 'Ponyta', 'Rapidash · Fogo físico', 'Rotas 206, 207 e 214')
    : m(228, 'Houndour', 'Houndoom · Noturno / Fogo', 'Rota 214');

  return [
    {
      starterId: 'chimchar',
      pokemonId: 390,
      name: 'Chimchar',
      difficulty: 'Mais tranquilo',
      typesLabel: 'Fogo / Lutador',
      strengths: 'O melhor atacante geral de Sinnoh — resolve a escassez de tipos Fogo.',
      caution: 'Mantenha opção de Água e Terra contra Wake e Cynthia.',
      chipTone: 'red',
      archetypes: [
        {
          id: 'equilibrado',
          label: 'Equilibrado',
          summary: 'Time clássico de Sinnoh — responde bem a todos os ginásios e a Cynthia.',
          tradeFree: true,
          members: [
            m(390, 'Chimchar', 'Infernape · Fogo / Lutador', 'Inicial (Rota 201)'),
            m(396, 'Starly', 'Staraptor · Voador / Intimidate', 'Rotas 201 e 202'),
            m(403, 'Shinx', 'Luxray · Elétrico / Intimidate', 'Rotas 202 e 203'),
            m(406, 'Budew', 'Roserade · Planta / Veneno', 'Rota 204'),
            m(418, 'Buizel', 'Floatzel · Água veloz', 'Valley Windworks'),
            m(443, 'Gible', 'Garchomp · Dragão / Terra', 'Wayward Cave (secreta)'),
          ],
        },
        {
          id: 'ofensivo',
          label: 'Alta Pressão',
          summary: 'Sweepers de velocidade absurda para derrubar a Elite Four e Garchomp.',
          tradeFree: true,
          members: [
            m(390, 'Chimchar', 'Infernape · Fogo / Lutador', 'Inicial (Rota 201)'),
            m(422, 'Shellos', 'Gastrodon · Água / Terra', 'Valley Windworks'),
            m(215, 'Sneasel', 'Weavile · Gelo / Noturno (Cynthia)', 'Rota 216 / 217'),
            m(447, 'Riolu', 'Lucario · Lutador / Metal', 'Ovo (Iron Island)'),
            m(396, 'Starly', 'Staraptor · Voador', 'Rota 201'),
            isDp
              ? m(403, 'Shinx', 'Luxray · Elétrico físico', 'Rotas 202 e 203')
              : m(81, 'Magnemite', 'Magnezone · Elétrico / Metal', 'Fuego Ironworks'),
          ],
        },
        {
          id: 'solo',
          label: 'Solo (Sem Trocas)',
          summary: 'Equilíbrio total sem precisar de trocas ou evoluções complexas.',
          tradeFree: true,
          members: [
            m(390, 'Chimchar', 'Infernape · Fogo / Lutador', 'Inicial (Rota 201)'),
            m(422, 'Shellos', 'Gastrodon · Água / Terra', 'Rota 205'),
            m(41, 'Zubat', 'Crobat · Voador / Veneno', 'Oreburgh Gate'),
            m(436, 'Bronzor', 'Bronzong · Metal / Psíquico', 'Wayward Cave / Mt. Coronet'),
            m(406, 'Budew', 'Roserade · Planta / Veneno', 'Rota 204'),
            isDp
              ? m(459, 'Snover', 'Abomasnow · Gelo / Planta', 'Rota 216 / 217')
              : m(220, 'Swinub', 'Mamoswine · Gelo / Terra', 'Rota 217'),
          ],
        },
      ],
    },
    {
      starterId: 'turtwig',
      pokemonId: 387,
      name: 'Turtwig',
      difficulty: 'Equilibrado',
      typesLabel: 'Planta / Terra',
      strengths: 'Aprende Earthquake naturalmente ao evoluir e vence Roark e Wake com folga.',
      caution: 'Vulnerabilidade 4× a Gelo — planeje Fogo, Metal ou Lutador.',
      chipTone: 'emerald',
      archetypes: [
        {
          id: 'equilibrado',
          label: 'Equilibrado',
          summary: 'Ótima sinergia com Staraptor, Luxray e Floatzel desde o começo.',
          tradeFree: true,
          members: [
            m(387, 'Turtwig', 'Torterra · Planta / Terra', 'Inicial (Rota 201)'),
            m(396, 'Starly', 'Staraptor · Voador / Fly', 'Rota 201'),
            m(403, 'Shinx', 'Luxray · Elétrico', 'Rota 202'),
            m(418, 'Buizel', 'Floatzel · Água / Ice Fang', 'Valley Windworks'),
            fireSlot,
            m(447, 'Riolu', 'Lucario · Lutador / Metal', 'Ovo (Iron Island)'),
          ],
        },
        {
          id: 'ofensivo',
          label: 'Alta Pressão',
          summary: 'Forte presença física e especial para dominar Candice e Cynthia.',
          tradeFree: true,
          members: [
            m(387, 'Turtwig', 'Torterra · Planta / Terra', 'Inicial (Rota 201)'),
            fireSlot,
            m(215, 'Sneasel', 'Weavile · Gelo / Noturno', 'Rota 216'),
            m(129, 'Magikarp', 'Gyarados · Água / Intimidate', 'Old Rod'),
            m(396, 'Starly', 'Staraptor · Voador', 'Rota 201'),
            isDp
              ? m(403, 'Shinx', 'Luxray · Elétrico físico', 'Rotas 202 e 203')
              : m(81, 'Magnemite', 'Magnezone · Elétrico / Metal', 'Fuego Ironworks'),
          ],
        },
        {
          id: 'solo',
          label: 'Solo (Sem Trocas)',
          summary: 'Alta resistência contra quase toda a Liga sem evoluções por troca.',
          tradeFree: true,
          members: [
            m(387, 'Turtwig', 'Torterra · Planta / Terra', 'Inicial (Rota 201)'),
            m(422, 'Shellos', 'Gastrodon · Água / Terra', 'Rota 205'),
            m(41, 'Zubat', 'Crobat · Voador / Veneno', 'Oreburgh Gate'),
            fireSlot,
            m(436, 'Bronzor', 'Bronzong · Metal / Psíquico', 'Mt. Coronet'),
            m(447, 'Riolu', 'Lucario · Lutador / Metal', 'Iron Island'),
          ],
        },
      ],
    },
    {
      starterId: 'piplup',
      pokemonId: 393,
      name: 'Piplup',
      difficulty: 'Equilibrado',
      typesLabel: 'Água / Metal',
      strengths: '12 resistências defensivas graças ao tipo Metal ao evoluir para Empoleon.',
      caution: 'Combine com Terra/Voador para cobrir Elétrico e Lutador.',
      chipTone: 'blue',
      archetypes: [
        {
          id: 'equilibrado',
          label: 'Equilibrado',
          summary: 'Núcleo defensivo fortíssimo com Staraptor, Garchomp e Roserade.',
          tradeFree: true,
          members: [
            m(393, 'Piplup', 'Empoleon · Água / Metal', 'Inicial (Rota 201)'),
            m(396, 'Starly', 'Staraptor · Voador / Fly', 'Rota 201'),
            m(403, 'Shinx', 'Luxray · Elétrico', 'Rota 202'),
            m(406, 'Budew', 'Roserade · Planta / Veneno', 'Rota 204'),
            fireSlot,
            m(443, 'Gible', 'Garchomp · Dragão / Terra', 'Wayward Cave'),
          ],
        },
        {
          id: 'ofensivo',
          label: 'Alta Pressão',
          summary: 'Velocidade e golpes super-efetivos para toda a Elite Four de Sinnoh.',
          tradeFree: true,
          members: [
            m(393, 'Piplup', 'Empoleon · Água / Metal', 'Inicial (Rota 201)'),
            m(215, 'Sneasel', 'Weavile · Gelo / Noturno', 'Rota 216'),
            m(443, 'Gible', 'Garchomp · Dragão / Terra', 'Wayward Cave'),
            m(396, 'Starly', 'Staraptor · Voador', 'Rota 201'),
            fireSlot,
            m(447, 'Riolu', 'Lucario · Lutador / Metal', 'Iron Island'),
          ],
        },
        {
          id: 'solo',
          label: 'Solo (Sem Trocas)',
          summary: '100% solo com ótimas opções para todos os desafios do jogo.',
          tradeFree: true,
          members: [
            m(393, 'Piplup', 'Empoleon · Água / Metal', 'Inicial (Rota 201)'),
            m(41, 'Zubat', 'Crobat · Voador / Veneno', 'Oreburgh Gate'),
            m(443, 'Gible', 'Garchomp · Dragão / Terra', 'Wayward Cave'),
            m(406, 'Budew', 'Roserade · Planta / Veneno', 'Rota 204'),
            m(77, 'Ponyta', 'Rapidash · Fogo', 'Rota 206'),
            m(436, 'Bronzor', 'Bronzong · Metal / Psíquico', 'Mt. Coronet'),
          ],
        },
      ],
    },
  ];
}

function buildUnovaGroups(gameId: string): StarterArchetypeGroup[] {
  const isBw2 = isBlackWhite2Game(gameId);
  const earlyWaterOrElectric = isBw2
    ? m(81, 'Magnemite', 'Magnezone · Elétrico / Metal', 'Virbank Complex')
    : m(595, 'Joltik', 'Galvantula · Inseto / Elétrico', 'Chargestone Cave');
  const psychicSlot = isBw2
    ? m(447, 'Riolu', 'Lucario · Lutador / Metal', 'Floccesy Ranch')
    : m(577, 'Solosis', 'Reuniclus · Psíquico (ou Gothita em Black)', 'Rota 5');
  const extraPsychic =
    gameId === 'black'
      ? m(574, 'Gothita', 'Gothitelle · Psíquico', 'Rota 5')
      : psychicSlot;

  return [
    {
      starterId: 'oshawott',
      pokemonId: 501,
      name: 'Oshawott',
      difficulty: 'Equilibrado',
      typesLabel: 'Água',
      strengths: 'Ótimo misto físico/especial e cobertura fácil contra Clay e a Liga.',
      caution: 'Adicione cobertura contra Elétrico, Planta e Dragão.',
      chipTone: 'blue',
      archetypes: [
        {
          id: 'equilibrado',
          label: 'Equilibrado',
          summary: 'Time muito forte de Unova com acesso fácil antes do 5º ginásio.',
          tradeFree: true,
          members: [
            m(501, 'Oshawott', 'Samurott · Água versátil', 'Inicial (Nuvema / Aspertia)'),
            m(529, 'Drilbur', 'Excadrill · Terra / Metal', 'Wellspring / Relic Passage'),
            m(554, 'Darumaka', 'Darmanitan · Fogo físico', 'Rota 4 / Desert Resort'),
            m(551, 'Sandile', 'Krookodile · Terra / Noturno', 'Rota 4 / Desert Resort'),
            earlyWaterOrElectric,
            m(561, 'Sigilyph', 'Sigilyph · Psíquico / Voador', 'Desert Resort'),
          ],
        },
        {
          id: 'ofensivo',
          label: 'Alta Pressão',
          summary: 'Atacantes de dano brutal para atropelar a Elite Four de Unova.',
          tradeFree: true,
          members: [
            m(501, 'Oshawott', 'Samurott · Água', 'Inicial'),
            m(607, 'Litwick', 'Chandelure · Fantasma / Fogo', 'Celestial Tower'),
            m(610, 'Axew', 'Haxorus · Dragão físico', 'Mistralton Cave'),
            m(529, 'Drilbur', 'Excadrill · Terra / Metal', 'Cavernas'),
            m(595, 'Joltik', 'Galvantula · Inseto / Elétrico', 'Chargestone Cave'),
            extraPsychic,
          ],
        },
        {
          id: 'solo',
          label: 'Solo (Sem Trocas)',
          summary: '100% solo com grande resistência contra os 4 membros da Liga.',
          tradeFree: true,
          members: [
            m(501, 'Oshawott', 'Samurott · Água', 'Inicial'),
            m(559, 'Scraggy', 'Scrafty · Noturno / Lutador', 'Rota 4 / Desert Resort'),
            m(554, 'Darumaka', 'Darmanitan · Fogo', 'Desert Resort'),
            m(561, 'Sigilyph', 'Sigilyph · Psíquico / Voador', 'Desert Resort'),
            m(597, 'Ferroseed', 'Ferrothorn · Planta / Metal', 'Chargestone Cave'),
            m(551, 'Sandile', 'Krookodile · Terra / Noturno', 'Rota 4'),
          ],
        },
      ],
    },
    {
      starterId: 'tepig',
      pokemonId: 498,
      name: 'Tepig',
      difficulty: 'Mais tranquilo',
      typesLabel: 'Fogo / Lutador',
      strengths: 'Atravessa Lenora, Burgh e Brycen com enorme vantagem de tipo.',
      caution: 'Combine com um Água e um Elétrico/Planta para proteger contra Elesa e Clay.',
      chipTone: 'red',
      archetypes: [
        {
          id: 'equilibrado',
          label: 'Equilibrado',
          summary: 'Ótima sinergia para dominar a campanha de Unova do início ao fim.',
          tradeFree: true,
          members: [
            m(498, 'Tepig', 'Emboar · Fogo / Lutador', 'Inicial'),
            m(551, 'Sandile', 'Krookodile · Terra / Noturno', 'Rota 4 / Desert Resort'),
            m(561, 'Sigilyph', 'Sigilyph · Psíquico / Voador', 'Desert Resort'),
            m(592, 'Frillish', 'Jellicent · Água / Fantasma', 'Surf (Rotas iniciais)'),
            earlyWaterOrElectric,
            m(610, 'Axew', 'Haxorus · Dragão físico', 'Mistralton Cave'),
          ],
        },
        {
          id: 'ofensivo',
          label: 'Alta Pressão',
          summary: 'Velocidade e poder máximo contra ginásios avançados e Elite Four.',
          tradeFree: true,
          members: [
            m(498, 'Tepig', 'Emboar · Fogo / Lutador', 'Inicial'),
            m(529, 'Drilbur', 'Excadrill · Terra / Metal', 'Cavernas'),
            m(566, 'Archen', 'Archeops · Pedra / Voador', 'Plume Fossil (ou Sigilyph)'),
            m(595, 'Joltik', 'Galvantula · Inseto / Elétrico', 'Chargestone Cave'),
            m(592, 'Frillish', 'Jellicent · Água / Fantasma', 'Surf'),
            extraPsychic,
          ],
        },
        {
          id: 'solo',
          label: 'Solo (Sem Trocas)',
          summary: 'Opções solo fáceis e muito resistentes contra Shauntal e Caitlin.',
          tradeFree: true,
          members: [
            m(498, 'Tepig', 'Emboar · Fogo / Lutador', 'Inicial'),
            m(535, 'Tympole', 'Seismitoad · Água / Terra', 'Pinwheel Forest'),
            m(597, 'Ferroseed', 'Ferrothorn · Planta / Metal', 'Chargestone Cave'),
            m(551, 'Sandile', 'Krookodile · Terra / Noturno', 'Desert Resort'),
            m(561, 'Sigilyph', 'Sigilyph · Psíquico / Voador', 'Desert Resort'),
            m(607, 'Litwick', 'Chandelure · Fantasma / Fogo', 'Celestial Tower'),
          ],
        },
      ],
    },
    {
      starterId: 'snivy',
      pokemonId: 495,
      name: 'Snivy',
      difficulty: 'Mais desafiador',
      typesLabel: 'Planta',
      strengths: 'Muito rápido e excelente com Coil / Leech Seed para controlar batalhas.',
      caution: 'Requer apoio cedo contra Burgh, Skyla e Brycen.',
      chipTone: 'emerald',
      archetypes: [
        {
          id: 'equilibrado',
          label: 'Equilibrado',
          summary: 'Acompanha Snivy com Fogo, Água e Terra confiáveis desde o início.',
          tradeFree: true,
          members: [
            m(495, 'Snivy', 'Serperior · Planta veloz', 'Inicial'),
            m(554, 'Darumaka', 'Darmanitan · Fogo físico', 'Desert Resort'),
            m(551, 'Sandile', 'Krookodile · Terra / Noturno', 'Rota 4 / Desert Resort'),
            m(592, 'Frillish', 'Jellicent · Água / Fantasma', 'Surf'),
            m(561, 'Sigilyph', 'Sigilyph · Psíquico / Voador', 'Desert Resort'),
            m(559, 'Scraggy', 'Scrafty · Noturno / Lutador', 'Desert Resort'),
          ],
        },
        {
          id: 'ofensivo',
          label: 'Alta Pressão',
          summary: 'Time explosivo para compensar o perfil mais tático de Serperior.',
          tradeFree: true,
          members: [
            m(495, 'Snivy', 'Serperior · Planta veloz', 'Inicial'),
            m(529, 'Drilbur', 'Excadrill · Terra / Metal', 'Cavernas'),
            m(607, 'Litwick', 'Chandelure · Fantasma / Fogo', 'Celestial Tower'),
            m(610, 'Axew', 'Haxorus · Dragão físico', 'Mistralton Cave'),
            earlyWaterOrElectric,
            m(592, 'Frillish', 'Jellicent · Água / Fantasma', 'Surf'),
          ],
        },
        {
          id: 'solo',
          label: 'Solo (Sem Trocas)',
          summary: '100% solo com grande consistência defensiva na reta final.',
          tradeFree: true,
          members: [
            m(495, 'Snivy', 'Serperior · Planta', 'Inicial'),
            m(535, 'Tympole', 'Seismitoad · Água / Terra', 'Pinwheel Forest'),
            m(554, 'Darumaka', 'Darmanitan · Fogo', 'Desert Resort'),
            m(559, 'Scraggy', 'Scrafty · Noturno / Lutador', 'Desert Resort'),
            m(561, 'Sigilyph', 'Sigilyph · Psíquico / Voador', 'Desert Resort'),
            extraPsychic,
          ],
        },
      ],
    },
  ];
}

export function getTeamArchetypeGroupsForGame(
  gameId: string
): StarterArchetypeGroup[] {
  if (isYellowGame(gameId)) return buildYellowGroups();
  if (isRedBlueGame(gameId) || isRbyGame(gameId)) return buildRbGroups(gameId);
  if (isHgssGame(gameId) || isGoldSilverGame(gameId) || isCrystalGame(gameId)) {
    return buildJohtoGroups(gameId);
  }
  if (isRubySapphireGame(gameId) || isEmeraldGame(gameId)) {
    return buildHoennGroups(gameId);
  }
  if (isDiamondPearlGame(gameId) || isPlatinumGame(gameId)) {
    return buildSinnohGroups(gameId);
  }
  if (isBlackWhiteGame(gameId) || isBlackWhite2Game(gameId)) {
    return buildUnovaGroups(gameId);
  }
  return buildFrlgGroups(gameId);
}
