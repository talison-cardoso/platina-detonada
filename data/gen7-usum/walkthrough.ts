import { WalkthroughChapter } from '@/lib/types';

export function getUsumChapters(gameId: string): WalkthroughChapter[] {
  const isUm = gameId === 'ultramoon';
  const mascot = isUm ? 'Dawn Wings Necrozma' : 'Dusk Mane Necrozma';
  const boxLegendary = isUm ? 'Lunala' : 'Solgaleo';
  const altar = isUm ? 'Altar of the Moone' : 'Altar of the Sunne';
  const exclusiveUbs = isUm
    ? 'Celesteela, Guzzlord e Stakataka'
    : 'Buzzwole, Kartana e Blacephalon';

  return [
    {
      id: 'usum-cap-01',
      number: '01',
      title: 'Melemele Island: Inicial, Ilima & Kahuna Hala',
      regionArea: 'Iki Town → Hau’oli → Verdant Cavern → Ten Carat Hill',
      recommendedLevelRange: 'Nv. 5–16',
      summary:
        'Escolha Rowlet, Litten ou Popplio, conheça o Ultra Recon Squad logo em Melemele, conclua a prova de Ilima e derrote o Kahuna Hala!',
      beginnerNote: isUm
        ? 'Atenção: em Pokémon Ultra Moon o horário do jogo é invertido em 12 horas em relação ao relógio do console!'
        : 'Em Pokémon Ultra Sun o horário do jogo acompanha normalmente o relógio do Nintendo 3DS.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-01-starter', title: 'Escolher seu inicial e conhecer o Ultra Recon Squad', description: 'Escolha Rowlet, Litten ou Popplio e receba o Rotom Pokédex (agora com Roto Loto!).' },
        { id: 'usum-01-ilima', title: 'Prova de Ilima (Verdant Cavern)', description: `Enfrente o Totem (${isUm ? 'Alolan Raticate' : 'Gumshoos'}) e receba o Normalium Z.` },
        { id: 'usum-01-hala', title: 'Derrotar o Kahuna Hala (Grand Trial)', description: 'Receba o Fightinium Z e libere o Mantine Surf em Big Wave Beach!' },
      ],
      keyEncounters: [
        { pokemonId: 570, name: 'Zorua', types: ['Dark'], location: 'Trainers’ School', method: 'Grama Alta', levelRange: 'Nv. 7–9', rate: '20%', beginnerTip: 'Ótima estratégia contra Ultra Necrozma!', priority: 'essencial' },
      ],
    },
    {
      id: 'usum-cap-02',
      number: '02',
      title: 'Akala Island: Mantine Surf, Provas & Totem Marowak',
      regionArea: 'Heahea Beach → Brooklet Hill → Wela Volcano → Lush Jungle',
      recommendedLevelRange: 'Nv. 17–26',
      summary:
        'Chegue a Akala surfando de Mantine, vença as provas renovadas de Lana (Totem Araquanid), Kiawe (Totem Alolan Marowak!) e Mallow (Totem Lurantis).',
      beginnerNote: 'O Totem Alolan Marowak em Wela Volcano é bem desafiador — leve um Pokémon de Água ou Terra!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-02-lana', title: 'Prova de Lana em Brooklet Hill (Totem Araquanid)', description: 'Receba o Waterium Z.' },
        { id: 'usum-02-kiawe', title: 'Prova de Kiawe no Wela Volcano (Totem Marowak)', description: 'Receba o Firium Z e o Charizard Glide.' },
        { id: 'usum-02-mallow', title: 'Prova de Mallow na Lush Jungle (Totem Lurantis)', description: 'Receba o Grassium Z.' },
      ],
      keyEncounters: [],
    },
    {
      id: 'usum-cap-03',
      number: '03',
      title: 'Grand Trial de Akala (Olivia) & Aether Paradise',
      regionArea: 'Konikoni City → Ruins of Life → Aether Paradise',
      recommendedLevelRange: 'Nv. 25–30',
      summary: 'Vença a Kahuna Olivia e conheça a nova trama da Aether Foundation com foco na ameaça de Necrozma.',
      beginnerNote: 'Em Heahea City não se esqueça de visitar Samson Oak para trocar Totem Stickers!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-03-olivia', title: 'Derrotar Olivia no Grand Trial de Akala', description: 'Receba o Rockium Z.' },
        { id: 'usum-03-aether', title: 'Primeira visita ao Aether Paradise', description: 'Conheça Lusamine e enfrente a primeira Ultra Beast (Nihilego).' },
      ],
      keyEncounters: [],
    },
    {
      id: 'usum-cap-04',
      number: '04',
      title: 'Ula’ula Island: Sophocles (Togedemaru) & Acerola',
      regionArea: 'Malie City → Mount Hokulani → Thrifty Megamart',
      recommendedLevelRange: 'Nv. 29–37',
      summary: 'Conclua a nova prova Elétrica de Sophocles (Totem Togedemaru!) e a prova Fantasma de Acerola (Totem Mimikyu).',
      beginnerNote: 'O Totem Togedemaru usa Spiky Shield e Iron Head — golpes de Terra derrubam rápido!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-04-sophocles', title: 'Prova de Sophocles (Totem Togedemaru)', description: 'Ganhe o Electrium Z.' },
        { id: 'usum-04-acerola', title: 'Prova de Acerola (Totem Mimikyu)', description: 'Ganhe o Ghostium Z.' },
      ],
      keyEncounters: [
        { pokemonId: 778, name: 'Mimikyu', types: ['Ghost', 'Fairy'], location: 'Thrifty Megamart', method: 'Grama Alta', levelRange: 'Nv. 30–33', rate: '5%', beginnerTip: 'Essencial na campanha!', priority: 'essencial' },
      ],
    },
    {
      id: 'usum-cap-05',
      number: '05',
      title: 'Po Town (Team Skull) & Grand Trial de Ula’ula (Nanu)',
      regionArea: 'Rota 15–17 → Po Town → Malie City',
      recommendedLevelRange: 'Nv. 37–42',
      summary: 'Invada Po Town, vença Guzma e supere o Kahuna Nanu em Malie City.',
      beginnerNote: 'Em Ula’ula Meadow e Rota 16 existem vários Totem Stickers e itens raros.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-05-potown', title: 'Invadir Po Town e vencer Guzma', description: 'Ganhe o Buginium Z.' },
        { id: 'usum-05-nanu', title: 'Derrotar o Kahuna Nanu (Grand Trial)', description: 'Ganhe o Darkinium Z.' },
      ],
      keyEncounters: [],
    },
    {
      id: 'usum-cap-06',
      number: '06',
      title: 'Aether Paradise: Batalha com Lusamine & Master Ball',
      regionArea: 'Aether Paradise',
      recommendedLevelRange: 'Nv. 41–46',
      summary: 'Infiltre-se no Aether Paradise, enfrente Guzma e Lusamine e descubra o verdadeiro papel de Necrozma e do Ultra Recon Squad.',
      beginnerNote: 'Pegue a Master Ball com Gladion/Faba antes de partir para Poni Island!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-06-aether', title: 'Concluir o arco do Aether Paradise', description: 'Derrote Guzma e Lusamine e parta para Poni Island.' },
      ],
      keyEncounters: [],
    },
    {
      id: 'usum-cap-07',
      number: '07',
      title: 'Poni Island: Hapu, Totem Kommo-o & Prova Fada de Mina',
      regionArea: 'Seafolk Village → Vast Poni Canyon → Exeggutor Island',
      recommendedLevelRange: 'Nv. 45–52',
      summary: 'Conclua o Grand Trial de Hapu, supere o Totem Kommo-o no Vast Poni Canyon e depois complete a inédita Prova Fada de Mina (Totem Ribombee)!',
      beginnerNote: 'A prova de Mina percorre todas as ilhas em busca das pétalas e só é liberada após o clímax de Necrozma.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-07-hapu', title: 'Derrotar a Kahuna Hapu (Grand Trial)', description: 'Ganhe o Groundium Z.' },
        { id: 'usum-07-kommoo', title: 'Vencer o Totem Kommo-o no Vast Poni Canyon', description: 'Ganhe o Dragonium Z.' },
        { id: 'usum-07-mina', title: 'Concluir a nova Prova Fada de Mina (Totem Ribombee)', description: 'Ganhe o Fairium Z!' },
      ],
      keyEncounters: [],
    },
    {
      id: 'usum-cap-08',
      number: '08',
      title: `${mascot}, Ultra Megalopolis & Ultra Necrozma`,
      regionArea: `${altar} → Ultra Warp Ride → Ultra Megalopolis`,
      recommendedLevelRange: 'Nv. 50–60',
      summary:
        `Presencie a fusão de Necrozma em ${mascot} no ${altar}, monte em ${boxLegendary} pelo Ultra Warp Ride até Ultra Megalopolis e enfrente o lendário Ultra Necrozma (Nv. 60)!`,
      beginnerNote: 'Se estiver com dificuldade contra Ultra Necrozma, use Zoroark disfarçado de tipo Lutador ou Toxic + Focus Sash!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-08-fusion', title: `Enfrentar ${mascot} no ${altar}`, description: 'A luz de Alola é absorvida por Necrozma.' },
        { id: 'usum-08-ultranecrozma', title: 'Derrotar Ultra Necrozma em Ultra Megalopolis', description: 'Restaure a luz de Alola e libere o Ultra Warp Ride!' },
      ],
      keyEncounters: [],
    },
    {
      id: 'usum-cap-09',
      number: '09',
      title: 'Mount Lanakila, Liga de Alola (Hau) & Defesa do Título',
      regionArea: 'Mount Lanakila → Pokémon League',
      recommendedLevelRange: 'Nv. 55–63',
      summary:
        'Capture Necrozma (Nv. 65) no topo do Mount Lanakila (pós-batalha), derrote Molayne, Olivia, Acerola e Kahili na Elite Four e vença Hau para se tornar Campeão!',
      beginnerNote: 'Logo após capturar Necrozma, Colress entrega o N-Solarizer/N-Lunarizer e o Ultranecrozium Z!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-09-necrozma', title: 'Capturar Necrozma (Nv. 65) no Mount Lanakila', description: 'Receba os itens de fusão com Colress.' },
        { id: 'usum-09-e4-hau', title: 'Derrotar Elite Four (Molayne/Olivia/Acerola/Kahili) e Hau', description: 'Entre no Hall of Fame e libere a Defesa do Título!' },
      ],
      keyEncounters: [
        { pokemonId: 800, name: 'Necrozma', types: ['Psychic'], location: 'Mount Lanakila', method: 'Estático / Lendário', levelRange: 'Nv. 65', rate: '1x', beginnerTip: 'Permite ativar Dusk Mane / Dawn Wings / Ultra Necrozma!', priority: 'lendario' },
      ],
    },
    {
      id: 'usum-cap-10',
      number: '10',
      title: 'Pós-Game: Episódio Team Rainbow Rocket!',
      regionArea: 'Aether Paradise (Castelo Rainbow Rocket)',
      recommendedLevelRange: 'Nv. 62–70',
      summary:
        'Defenda Alola da maior reunião de vilões da história Pokémon: derrote Archie, Maxie, Cyrus, Lysandre, Ghetsis e o líder Giovanni (Mega Mewtwo)!',
      beginnerNote: 'Salve após cada chefe do castelo — Giovanni usa Mega Mewtwo X (US) ou Mega Mewtwo Y (UM)!',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-10-bosses', title: 'Derrotar todos os chefes do Team Rainbow Rocket', description: 'Archie, Maxie, Cyrus, Lysandre, Ghetsis e Faba.' },
        { id: 'usum-10-giovanni', title: 'Derrotar Giovanni e salvar o Aether Paradise', description: 'Conclua o arco pós-game e receba grande recompensa em dinheiro!' },
      ],
      keyEncounters: [],
    },
    {
      id: 'usum-cap-11',
      number: '11',
      title: 'Pokédex (403), Tapus, Poipole, Cosmog & Ultra Wormholes',
      regionArea: 'Alola · Ultra Wormholes · Poni Grove',
      recommendedLevelRange: 'Nv. 40–75',
      summary:
        `Complete os 403 registros de Alola (Shiny Charm!), capture os 4 Tapus, Poipole/Naganadel, segundo Cosmog, Type: Null, as novas Ultra Beasts (${exclusiveUbs}) e todos os lendários dos Ultra Wormholes!`,
      beginnerNote: 'Você pode capturar 2 cópias de Blacephalon (US) ou Stakataka (UM) no Poni Grove.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-11-dex', title: 'Completar a Pokédex de Alola (403) e pegar Shiny Charm', description: 'Visite o escritório da Game Freak em Heahea City.' },
        { id: 'usum-11-poipole-cosmog', title: 'Obter Poipole, Type: Null, segundo Cosmog e os 4 Tapus', description: 'Evolua Poipole para Naganadel ensinando Dragon Pulse.' },
        { id: 'usum-11-wormholes', title: 'Caçar todos os lendários nos Ultra Wormholes', description: 'Entre nos portais com auroras para maiores taxas de encontro.' },
      ],
      keyEncounters: [],
    },
    {
      id: 'usum-cap-12',
      number: '12',
      title: '100% Alola: Battle Tree, Agency, Stickers & Mantine Surf',
      regionArea: 'Battle Tree · Festival Plaza · 4 Praias · Poké Pelago',
      recommendedLevelRange: 'Nv. 50–100',
      summary:
        'Finalize os marcos de Ultra Sun e Ultra Moon: líderes da Battle Tree, Grade 50 na Battle Agency, Battle Royal Dome, todos os Z-Crystals, 100 Totem Stickers, Mantine Surf nas 4 praias, Festival Plaza, Poké Pelago e Island Scan.',
      beginnerNote:
        'Fontes de referência do guia de Ultra Sun/Ultra Moon: Pokémon Mythology (pokemythology.net/conteudo/detonados/detonado_usum.htm) e Wiki de Pokémon.',
      missableAlerts: [],
      relatedAchievementIds: [],
      steps: [
        { id: 'usum-12-battle', title: 'Battle Tree (3 modos), Battle Agency (Grade 50) e Battle Royal Dome', description: 'Domine todas as arenas de batalha de Alola.' },
        { id: 'usum-12-extras', title: 'Z-Crystals, 100 Totem Stickers, Mantine Surf, Plaza, Pelago e Island Scan', description: 'Marque cada marco na aba "Marcos" conforme concluir.' },
      ],
      keyEncounters: [],
    },
  ];
}
