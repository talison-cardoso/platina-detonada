export function inferChapterByRules(
  title: string,
  description: string,
  gameModeOrIsHgss: boolean | string | number = false,
  builtinChapterId?: string | null
): string {
  const mode =
    typeof gameModeOrIsHgss === 'string'
      ? gameModeOrIsHgss.toLowerCase()
      : typeof gameModeOrIsHgss === 'number'
        ? String(gameModeOrIsHgss)
        : gameModeOrIsHgss
          ? 'hgss'
          : 'frlg';
  const isRed = mode === 'red' || mode === '724';
  const isBlue = mode === 'blue' || mode === '586';
  const isYellow = mode === 'yellow' || mode === '723';
  const isRby = isRed || isBlue || isYellow;
  const isGold = mode === 'gold' || mode === '576';
  const isSilver = mode === 'silver' || mode === '722';
  const isCrystal = mode === 'crystal' || mode === '810';
  const isGs = isGold || isSilver;
  const isSoulSilver = mode === 'soulsilver' || mode === '39076';
  const isHgss =
    mode === 'hgss' ||
    mode === 'heartgold' ||
    isSoulSilver ||
    mode === '7212';
  const isEmerald = mode === 'emerald';
  const isRuby = mode === 'ruby';
  const isSapphire = mode === 'sapphire';
  const isRs = isRuby || isSapphire;
  const isDiamond = mode === 'diamond' || mode === '9852';
  const isPearl = mode === 'pearl' || mode === '25369';
  const isDp = isDiamond || isPearl;
  const isPlatinum = mode === 'platinum' || mode === '11732';
  const isBlack = mode === 'black' || mode === '3887';
  const isWhite = mode === 'white' || mode === '16211';
  const isBlack2 = mode === 'black2' || mode === '5853';
  const isWhite2 = mode === 'white2' || mode === '16197';


  if (builtinChapterId) return builtinChapterId;

  const text = `${title} ${description}`.toLowerCase();

  if (isGs) {
    if (text.includes('rival') || text.includes('new bark') || text.includes('cherrygrove')) return 'gs-cap-01';
    if (text.includes('falkner') || text.includes('zephyr') || text.includes('violet') || text.includes('sprout') || text.includes('mystery egg') || text.includes('rock solid')) return 'gs-cap-02';
    if (text.includes('slowpoke') || text.includes('bugsy') || text.includes('hive') || text.includes('azalea')) return 'gs-cap-03';
    if (text.includes('whitney') || text.includes('plain badge') || text.includes('goldenrod') || text.includes('brawn over brains')) return 'gs-cap-04';
    if (text.includes('morty') || text.includes('fog badge') || text.includes('ecruteak')) return 'gs-cap-05';
    if (text.includes('chuck') || text.includes('storm badge') || text.includes('cianwood')) return 'gs-cap-06';
    if (text.includes('jasmine') || text.includes('mineral badge') || text.includes('olivine') || text.includes('crab for a pokeball')) return 'gs-cap-07';
    if (text.includes('pryce') || text.includes('glacier') || text.includes('mahogany') || text.includes('mahagony') || text.includes('gyarados')) return 'gs-cap-08';
    if (text.includes('radio tower') || text.includes('rocket radio')) return 'gs-cap-09';
    if (text.includes('ho-oh') || text.includes('sacred ash')) return isSilver ? 'gs-cap-14' : 'gs-cap-09';
    if (text.includes('lugia') || text.includes('whirlwind')) return isSilver ? 'gs-cap-09' : 'gs-cap-14';
    if (text.includes('clair') || text.includes('rising badge') || text.includes('blackthorn') || text.includes('dragon for a rock') || text.includes('raikou') || text.includes('entei') || text.includes('suicune') || text.includes('runaway trio')) return 'gs-cap-10';
    if (text.includes('elite') || text.includes('lance') || text.includes('unown') || text.includes('five chumps')) return 'gs-cap-11';
    if (text.includes('lt. surge') || text.includes('lt.surge') || text.includes('thunder badge') || text.includes('sabrina') || text.includes('marsh badge') || text.includes('erika') || text.includes('rainbow badge')) return 'gs-cap-12';
    if (text.includes('janine') || text.includes('soul badge') || text.includes('misty') || text.includes('cascade badge') || text.includes('power plant')) return 'gs-cap-13';
    if (text.includes('brock') || text.includes('boulder badge') || text.includes('snorlax') || text.includes('pewter') || text.includes('gloomy time')) return 'gs-cap-14';
    if (text.includes('blaine') || text.includes('volcano badge') || text.includes('blue') || text.includes('earth badge')) return 'gs-cap-15';
    return 'gs-cap-16';
  }

  if (isCrystal) {
    if (text.includes('falkner') || text.includes('zephyr')) return 'cry-cap-02';
    if (text.includes('bugsy') || text.includes('hive') || text.includes('slowpoke')) return 'cry-cap-03';
    if (text.includes('whitney') || text.includes('plain') || text.includes('odd egg')) return 'cry-cap-04';
    if (text.includes('morty') || text.includes('fog') || text.includes('sudowoodo') || text.includes('burned tower')) return 'cry-cap-05';
    if (text.includes('chuck') || text.includes('storm') || text.includes('cianwood') || text.includes('shuckie')) return 'cry-cap-06';
    if (text.includes('jasmine') || text.includes('mineral') || text.includes('amphy')) return 'cry-cap-07';
    if (text.includes('pryce') || text.includes('glacier') || text.includes('mahogany') || text.includes('gyarados')) return 'cry-cap-08';
    if (text.includes('radio tower') || text.includes('suicune') || text.includes('buena')) return 'cry-cap-09';
    if (text.includes('clair') || text.includes('rising') || text.includes('dratini')) return 'cry-cap-10';
    if (text.includes('elite') || text.includes('lance')) return 'cry-cap-11';
    if (text.includes('lt. surge') || text.includes('thunder badge')) return 'cry-cap-12';
    if (text.includes('sabrina') || text.includes('marsh badge') || text.includes('copycat')) return 'cry-cap-13';
    if (text.includes('misty') || text.includes('cascade badge') || text.includes('power plant')) return 'cry-cap-14';
    if (text.includes('erika') || text.includes('rainbow badge')) return 'cry-cap-15';
    if (text.includes('janine') || text.includes('soul badge')) return 'cry-cap-16';
    if (text.includes('brock') || text.includes('boulder badge') || text.includes('snorlax')) return 'cry-cap-17';
    if (text.includes('blaine') || text.includes('volcano badge')) return 'cry-cap-18';
    if (text.includes('blue') || text.includes('earth badge') || text.includes('daisy')) return 'cry-cap-19';
    return 'cry-cap-20';
  }

  if (isDp) {
    if (text.includes('twinleaf') || text.includes('sandgem') || text.includes('poketch') || text.includes('pokétch') || text.includes('jubilife')) return 'dp-cap-01';
    if (text.includes('roark') || text.includes('coal badge') || text.includes('oreburgh')) return 'dp-cap-02';
    if (text.includes('gardenia') || text.includes('forest badge') || text.includes('windworks') || text.includes('eterna') || text.includes('drifloon')) return 'dp-cap-03';
    if (text.includes('maylene') || text.includes('cobble badge') || text.includes('happiny') || text.includes('solaceon') || text.includes('lost tower')) return 'dp-cap-04';
    if (text.includes('crasher wake') || text.includes('fen badge') || text.includes('pastoria') || text.includes('great marsh') || text.includes('defog')) return 'dp-cap-05';
    if (text.includes('fantina') || text.includes('relic badge') || text.includes('celestic') || text.includes('surf')) return 'dp-cap-06';
    if (text.includes('byron') || text.includes('mine badge') || text.includes('canalave') || text.includes('iron island') || text.includes('riolu')) return 'dp-cap-07';
    if (text.includes('candice') || text.includes('icicle badge') || text.includes('snowpoint city') || text.includes('rock climb') || text.includes('gible') || text.includes('wayward')) return 'dp-cap-08';
    if (text.includes('galactic hq') || text.includes('master ball') || text.includes('storage key')) return 'dp-cap-09';
    if (text.includes('dialga') || text.includes('palkia') || text.includes('spear pillar')) return 'dp-cap-10';
    if (text.includes('volkner') || text.includes('beacon badge') || text.includes('sunyshore') || text.includes('waterfall')) return 'dp-cap-11';
    if (text.includes('aaron') || text.includes('bertha') || text.includes('flint') || text.includes('lucian') || text.includes('cynthia') || text.includes('champion') || text.includes('hall of fame') || text.includes('victory road')) return 'dp-cap-12';
    return 'dp-cap-13';
  }

  if (isPlatinum) {
    if (text.includes('twinleaf') || text.includes('sandgem') || text.includes('poketch') || text.includes('pokétch') || text.includes('jubilife')) return 'pt-cap-01';
    if (text.includes('roark') || text.includes('coal badge') || text.includes('oreburgh')) return 'pt-cap-02';
    if (text.includes('gardenia') || text.includes('forest badge') || text.includes('windworks') || text.includes('eterna') || text.includes('rotom') || text.includes('drifloon')) return 'pt-cap-03';
    if (text.includes('fantina') || text.includes('relic badge') || text.includes('wayward') || text.includes('hearthome') || text.includes('gible') || text.includes('bebe')) return 'pt-cap-04';
    if (text.includes('maylene') || text.includes('cobble badge') || text.includes('solaceon') || text.includes('lost tower') || text.includes('porygon')) return 'pt-cap-05';
    if (text.includes('crasher wake') || text.includes('fen badge') || text.includes('pastoria') || text.includes('great marsh') || text.includes('defog')) return 'pt-cap-06';
    if (text.includes('byron') || text.includes('mine badge') || text.includes('canalave') || text.includes('iron island') || text.includes('celestic') || text.includes('riolu')) return 'pt-cap-07';
    if (text.includes('candice') || text.includes('icicle badge') || text.includes('snowpoint city') || text.includes('rock climb')) return 'pt-cap-08';
    if (text.includes('galactic hq') || text.includes('master ball') || text.includes('storage key')) return 'pt-cap-09';
    if (text.includes('distortion') || text.includes('giratina') || text.includes('spear pillar')) return 'pt-cap-10';
    if (text.includes('volkner') || text.includes('beacon badge') || text.includes('sunyshore') || text.includes('waterfall')) return 'pt-cap-11';
    if (text.includes('aaron') || text.includes('bertha') || text.includes('flint') || text.includes('lucian') || text.includes('cynthia') || text.includes('champion') || text.includes('hall of fame') || text.includes('victory road')) return 'pt-cap-12';
    return 'pt-cap-13';
  }

  if (isRby) {
    const p = isYellow ? 'yel' : 'rb';
    if (text.includes('brock') || text.includes('boulder')) return `${p}-cap-02`;
    if (text.includes('misty') || text.includes('cascade') || text.includes('mt. moon')) return `${p}-cap-03`;
    if (text.includes('surge') || text.includes('thunder badge') || text.includes('s.s. anne')) return `${p}-cap-04`;
    if (text.includes('erika') || text.includes('rainbow badge') || text.includes('rock tunnel')) return `${p}-cap-05`;
    if (text.includes('snorlax') || text.includes('hideout') || text.includes('tower')) return `${p}-cap-06`;
    if (text.includes('koga') || text.includes('soul badge') || text.includes('safari')) return `${p}-cap-07`;
    if (text.includes('sabrina') || text.includes('marsh badge') || text.includes('silph co')) return `${p}-cap-08`;
    if (text.includes('blaine') || text.includes('volcano badge') || text.includes('cinnabar')) return `${p}-cap-09`;
    if (text.includes('giovanni') || text.includes('earth badge') || text.includes('power plant')) return `${p}-cap-10`;
    return `${p}-cap-11`;
  }

  if (isRs) {
    if (text.includes('first time') || text.includes('roxanne') || text.includes('stone badge')) {
      return 'rs-cap-01';
    }
    if (text.includes('brawly') || text.includes('knuckle') || text.includes('dewford')) {
      return 'rs-cap-02';
    }
    if (
      text.includes('second time') ||
      text.includes('wattson') ||
      text.includes('dynamo') ||
      text.includes('azurill') ||
      text.includes('cycling road')
    ) {
      return 'rs-cap-03';
    }
    if (text.includes('mt. chimney') || text.includes('flannery') || text.includes('heat badge')) {
      return 'rs-cap-04';
    }
    if (
      text.includes('norman') ||
      text.includes('balance badge') ||
      text.includes('new mauville') ||
      text.includes('silver powder')
    ) {
      return 'rs-cap-05';
    }
    if (
      text.includes('weather institute') ||
      text.includes('third time') ||
      text.includes('winona') ||
      text.includes('feather badge') ||
      text.includes('feebas')
    ) {
      return 'rs-cap-06';
    }
    if (
      text.includes('fourth time') ||
      text.includes('master ball') ||
      text.includes('hideout') ||
      text.includes('black belt') ||
      text.includes('lottery')
    ) {
      return 'rs-cap-07';
    }
    if (
      text.includes('tate') ||
      text.includes('mind badge') ||
      text.includes('scanner') ||
      text.includes('shell bell') ||
      text.includes('seafloor')
    ) {
      return 'rs-cap-08';
    }
    if (
      text.includes('groudon') ||
      text.includes('kyogre') ||
      text.includes('red orb') ||
      text.includes('blue orb') ||
      text.includes('wallace') ||
      text.includes('rain badge') ||
      text.includes('competitive brothers')
    ) {
      return 'rs-cap-09';
    }
    if (
      text.includes('wally') ||
      text.includes('champion') ||
      text.includes('pokémon league') ||
      text.includes('pokemon league') ||
      text.includes('dragon fang')
    ) {
      return 'rs-cap-10';
    }
    if (
      text.includes('latios') ||
      text.includes('latias') ||
      text.includes('rayquaza') ||
      text.includes('regi') ||
      text.includes('stationary')
    ) {
      return 'rs-cap-11';
    }
    return 'rs-cap-12';
  }

  if (isEmerald) {
    if (
      text.includes('battle frontier') ||
      text.includes('battle tower') ||
      text.includes('battle pyramid') ||
      text.includes('symbol') ||
      text.includes('apprentice') ||
      text.includes('trick house') ||
      text.includes('trick master') ||
      text.includes('trainer hill') ||
      text.includes('master rank') ||
      text.includes('contest') ||
      text.includes('color scarf') ||
      text.includes('lilycove museum') ||
      text.includes('secret base') ||
      text.includes('littleroot town') && text.includes('furnish') ||
      text.includes('pichu') ||
      text.includes('scott') ||
      text.includes('s.s. tidal') ||
      text.includes('212 available')
    ) {
      return 'em-cap-13';
    }
    if (
      text.includes('birch') ||
      text.includes('oldale') ||
      text.includes('route 103') ||
      text.includes('wally in catching') ||
      text.includes('petalburg woods') ||
      text.includes('wailmer pail') ||
      text.includes('little trainer big world') ||
      text.includes('petals to the wind')
    ) {
      return 'em-cap-01';
    }
    if (
      text.includes('roxanne') ||
      text.includes('stone badge') ||
      text.includes('rustboro') ||
      text.includes('trainer school') ||
      text.includes('seedot') ||
      text.includes('pokénav') ||
      text.includes('pokenav') ||
      text.includes('learning to strive')
    ) {
      return 'em-cap-02';
    }
    if (
      text.includes('brawly') ||
      text.includes('knuckle') ||
      text.includes('dewford') ||
      text.includes('granite cave') ||
      text.includes('slateport') ||
      text.includes('surfing shores') ||
      text.includes('oceanic museum') ||
      text.includes('seashore house') ||
      text.includes('powder jar') ||
      text.includes('soothe bell') ||
      text.includes('letter to steven') ||
      text.includes('exp. share')
    ) {
      return 'em-cap-03';
    }
    if (
      text.includes('wattson') ||
      text.includes('dynamo') ||
      text.includes('route 110') ||
      text.includes('rydel') ||
      text.includes('coin case') ||
      text.includes('by ship and by bike') ||
      text.includes('hoenn meridian')
    ) {
      return 'em-cap-04';
    }
    if (
      text.includes('flannery') ||
      text.includes('heat badge') ||
      text.includes('lavaridge') ||
      text.includes('winstrate') ||
      text.includes('verdanturf') ||
      text.includes('fallarbor') ||
      text.includes('lanette') ||
      text.includes('cozmo') ||
      text.includes('mt. chimney') ||
      text.includes('jagged pass') ||
      text.includes('hot, hotter, hottest') ||
      text.includes('cinder path') ||
      text.includes('route 113') ||
      text.includes('lost glasses')
    ) {
      return 'em-cap-05';
    }
    if (
      text.includes('norman') ||
      text.includes('balance badge') ||
      text.includes('petalburg gym') ||
      text.includes('mirage tower') ||
      text.includes('new mauville') ||
      text.includes('defeating your dad')
    ) {
      return 'em-cap-06';
    }
    if (
      text.includes('winona') ||
      text.includes('feather badge') ||
      text.includes('fortree') ||
      text.includes('route 118') ||
      text.includes('route 119') ||
      text.includes('feebas') ||
      text.includes('weather institute') ||
      text.includes('devon scope') ||
      text.includes('welcome to the jungle') ||
      text.includes('plusle') ||
      text.includes('hidden power')
    ) {
      return 'em-cap-07';
    }
    if (
      text.includes('lilycove') ||
      text.includes('mt. pyre') ||
      text.includes('magma hideout') ||
      text.includes('aqua hideout') ||
      text.includes('finisterre') ||
      text.includes('blend master') ||
      text.includes('camouflaged')
    ) {
      return 'em-cap-08';
    }
    if (
      text.includes('tate and liza') ||
      text.includes('mind badge') ||
      text.includes('mossdeep') ||
      text.includes('space center') ||
      text.includes('shoal cave') ||
      text.includes('super rod') ||
      text.includes('wingull') ||
      text.includes('too much water')
    ) {
      return 'em-cap-09';
    }
    if (
      text.includes('juan') && !text.includes('strongest') ||
      text.includes('rain badge') ||
      text.includes('sootopolis') ||
      text.includes('seafloor') ||
      text.includes('sky pillar') ||
      text.includes('abandoned ship') ||
      text.includes('diving expedition') ||
      text.includes('hidden machine')
    ) {
      return 'em-cap-10';
    }
    if (
      text.includes('pacifidlog') ||
      text.includes('victory road') && !text.includes('strongest') ||
      text.includes('league champion') ||
      text.includes('southern currents') ||
      text.includes('end of the line')
    ) {
      return 'em-cap-11';
    }
    if (
      text.includes('steven stone') ||
      text.includes('strongest team') ||
      text.includes('latias') ||
      text.includes('groudon') ||
      text.includes('kyogre') ||
      text.includes('sealed chamber') ||
      text.includes('regi') ||
      text.includes('beldum') ||
      text.includes('fossil maniac') ||
      text.includes('4th rematch') ||
      text.includes('gabby & ty')
    ) {
      return 'em-cap-12';
    }
    return 'em-cap-13';
  }

  if (isHgss) {
    // Post-game rematches, Frontier, Pokéathlon, Mt. Silver, Round Two, Double Battle, Indigo Rival, and catch/collection challenges
    if (
      text.includes('fighting dojo') ||
      text.includes('round two') ||
      text.includes('battle tower') ||
      text.includes('battle factory') ||
      text.includes('battle hall') ||
      text.includes('battle castle') ||
      text.includes('battle arcade') ||
      text.includes('pokeathlon') ||
      text.includes('pokéathlon') ||
      text.includes('mt. silver') ||
      text.includes('defeat red') ||
      text.includes('double battle') ||
      text.includes('rival at indigo plateau')
    ) {
      return 'hgss-cap-15';
    }
    if (
      text.includes('from your mother') ||
      text.includes('new bark') ||
      text.includes('cherrygrove') ||
      text.includes('elm') ||
      text.includes('mystery egg')
    ) {
      return 'hgss-cap-01';
    }
    if (text.includes('falkner') || text.includes('zephyr') || text.includes('sprout tower')) {
      return 'hgss-cap-02';
    }
    if (
      text.includes('bugsy') ||
      text.includes('hive') ||
      text.includes('slowpoke well') ||
      text.includes('azalea') ||
      text.includes('unown') ||
      text.includes('alph') ||
      text.includes('apricorn')
    ) {
      return 'hgss-cap-03';
    }
    if (
      text.includes('whitney') ||
      text.includes('plain') ||
      text.includes('goldenrod tunnel') ||
      text.includes('haircut') ||
      text.includes('ilex') ||
      text.includes('radio card') ||
      text.includes('scratch-off')
    ) {
      return 'hgss-cap-04';
    }
    if (
      text.includes('morty') ||
      text.includes('fog badge') ||
      text.includes('ecruteak') ||
      text.includes('burned tower') ||
      text.includes('sudowoodo') ||
      text.includes('bug catching') ||
      text.includes('bug-catching')
    ) {
      return 'hgss-cap-05';
    }
    if (
      text.includes('chuck') ||
      text.includes('storm badge') ||
      text.includes('cianwood') ||
      text.includes('miltank') ||
      text.includes('moomoo')
    ) {
      return 'hgss-cap-06';
    }
    if (
      text.includes('jasmine') ||
      text.includes('mineral') ||
      text.includes('olivine') ||
      text.includes('tentacool') ||
      text.includes('safari')
    ) {
      return 'hgss-cap-07';
    }
    if (
      text.includes('pryce') ||
      text.includes('glacier') ||
      text.includes('mahogany') ||
      text.includes('lake of rage') ||
      text.includes('gyarados') ||
      text.includes('magikarp')
    ) {
      return 'hgss-cap-08';
    }
    if (
      text.includes('bargain shop') ||
      text.includes('lottery corner') ||
      text.includes('radio tower') ||
      text.includes('archer') ||
      text.includes('petrel')
    ) {
      return 'hgss-cap-09';
    }
    if (
      text.includes('catch ho-oh') ||
      text.includes('catch lugia') ||
      text.includes('kimono') ||
      text.includes('bell tower') ||
      text.includes('whirl islands')
    ) {
      return 'hgss-cap-11';
    }
    if (
      text.includes('clair') ||
      text.includes('rising') ||
      text.includes('blackthorn') ||
      text.includes("dragon's den") ||
      text.includes('ice path')
    ) {
      return 'hgss-cap-10';
    }
    if (
      text.includes('round one') ||
      text.includes('elite four') ||
      text.includes('hall of fame') ||
      text.includes('victory road')
    ) {
      return 'hgss-cap-12';
    }
    if (
      text.includes('s.s. aqua') ||
      text.includes('surge') ||
      text.includes('sabrina') ||
      text.includes('misty') ||
      text.includes('erika') ||
      text.includes('gb sounds') ||
      text.includes('power plant')
    ) {
      return 'hgss-cap-13';
    }
    if (
      text.includes('janine') ||
      text.includes('brock') ||
      text.includes('blaine') ||
      text.includes('defeat blue') ||
      text.includes('earth badge') ||
      text.includes('snorlax') ||
      text.includes('clefairy') ||
      text.includes('daisy') ||
      text.includes('route 14')
    ) {
      return 'hgss-cap-14';
    }
    return 'hgss-cap-15';
  }

  if (isBlack2 || isWhite2) {
    if (text.includes('aspertia') && text.includes('rival') || text.includes('floccesy') || text.includes('herdier')) {
      return 'b2w2-cap-01';
    }
    if (text.includes('cheren') || text.includes('basic badge')) return 'b2w2-cap-02';
    if (text.includes('roxie') || text.includes('toxic badge') || text.includes('virbank') || text.includes('pokestar') || text.includes('pokéstar')) return 'b2w2-cap-03';
    if (text.includes('burgh') || text.includes('insect badge') || text.includes('castelia')) return 'b2w2-cap-04';
    if (text.includes('elesa') || text.includes('bolt badge') || text.includes('nimbasa') || text.includes('desert resort') || text.includes('anville')) return 'b2w2-cap-05';
    if (text.includes('clay') || text.includes('quake badge') || text.includes('rood') || text.includes('zorua')) return 'b2w2-cap-06';
    if (text.includes('world tournament') || text.includes('pwt') || text.includes('relic passage') || text.includes('volcarona')) return 'b2w2-cap-07';
    if (text.includes('skyla') || text.includes('jet badge') || text.includes('mistralton') || text.includes('chargestone') || text.includes('celestial')) return 'b2w2-cap-08';
    if (text.includes('lentimas') || text.includes('strange house') || text.includes('lunar wing') || text.includes('cobalion')) return 'b2w2-cap-09';
    if (text.includes('drayden') || text.includes('legend badge') || text.includes('opelucid') || text.includes('virizion') || text.includes('zinzolin')) return 'b2w2-cap-10';
    if (text.includes('marlon') || text.includes('wave badge') || text.includes('humilau') || text.includes('marine tube') || text.includes('terrakion')) return 'b2w2-cap-11';
    if (text.includes('seaside cave') || text.includes('plasma frigate') || text.includes('shadow triad')) return 'b2w2-cap-12';
    if (text.includes('ghetsis') || text.includes('black kyurem') || text.includes('white kyurem')) return 'b2w2-cap-13';
    if (text.includes('victory road') || text.includes('route 23')) return 'b2w2-cap-14';
    if (text.includes('shauntal') || text.includes('grimsley') || text.includes('caitlin') || text.includes('marshal') || text.includes('champion iris') || text.includes('hall of fame')) return 'b2w2-cap-15';
    if (text.includes('reshiram') || text.includes('zekrom') || text.includes('kyurem') || text.includes('latios') || text.includes('latias') || text.includes('cresselia') || text.includes('uxie') || text.includes('mesprit') || text.includes('azelf') || text.includes('dreamyard') || text.includes('dragonspiral')) return 'b2w2-cap-16';
    if (text.includes('regi') || text.includes('heatran') || text.includes('alder') || text.includes('p2 lab') || text.includes('colress')) return 'b2w2-cap-17';
    return 'b2w2-cap-18';
  }

  if (
    text.includes("oak's lab") ||
    text.includes('parcel') ||
    text.includes('starter') ||
    text.includes('obtain the pokédex') ||
    text.includes('obtain the pokedex') ||
    text.includes('pallet')
  ) {
    return 'cap-01';
  }
  if (
    text.includes('brock') ||
    text.includes('boulder') ||
    (text.includes('route 22') && text.includes('optional'))
  ) {
    return 'cap-02';
  }
  if (
    text.includes('misty') ||
    text.includes('cascade') ||
    text.includes('mt. moon') ||
    text.includes('magikarp') ||
    text.includes('helix') ||
    text.includes('dome') ||
    text.includes('nugget bridge') ||
    text.includes('rival in cerulean')
  ) {
    return 'cap-03';
  }
  if (
    text.includes('surge') ||
    text.includes('thunder badge') ||
    text.includes('s.s. anne') ||
    text.includes('hm01') ||
    text.includes("farfetch'd") ||
    text.includes('route 5') ||
    text.includes('route 11')
  ) {
    return 'cap-04';
  }
  if (
    text.includes('erika') ||
    text.includes('rainbow badge') ||
    text.includes('eevee') ||
    text.includes('mr. mime')
  ) {
    return 'cap-05';
  }
  if (
    text.includes('silph scope') ||
    text.includes('hideout') ||
    text.includes('pokémon tower') ||
    text.includes('pokemon tower') ||
    text.includes('poké flute') ||
    text.includes('poke flute') ||
    text.includes('snorlax')
  ) {
    return 'cap-06';
  }
  if (
    text.includes('koga') ||
    text.includes('soul badge') ||
    text.includes('safari') ||
    text.includes('jynx') ||
    text.includes('lickitung')
  ) {
    return 'cap-07';
  }
  if (
    text.includes('sabrina') ||
    text.includes('marsh badge') ||
    text.includes('silph co') ||
    text.includes('rival in saffron') ||
    text.includes('dojo') ||
    text.includes('lapras') ||
    text.includes('master ball')
  ) {
    return 'cap-08';
  }
  if (
    text.includes('blaine') ||
    text.includes('volcano badge') ||
    text.includes('articuno') ||
    text.includes('seafoam') ||
    text.includes('cinnabar') ||
    text.includes('old amber') ||
    text.includes('tangela') ||
    text.includes('electrode') ||
    text.includes('seel') ||
    text.includes('aerodactyl')
  ) {
    return 'cap-09';
  }
  if (
    text.includes('giovanni') ||
    text.includes('earth badge') ||
    text.includes('moltres') ||
    text.includes('lostelle') ||
    text.includes('three island') ||
    text.includes('meteorite')
  ) {
    return 'cap-10';
  }
  if (
    text.includes('zapdos') ||
    text.includes('power plant') ||
    text.includes('way to the pokémon league') ||
    text.includes('way to the pokemon league') ||
    text.includes('first round') ||
    text.includes('round 1') ||
    text.includes('champ i') ||
    (text.includes('become the league champion') && !text.includes('again'))
  ) {
    return 'cap-11';
  }
  if (
    text.includes('mewtwo') ||
    text.includes('cerulean cave') ||
    text.includes('raikou') ||
    text.includes('entei') ||
    text.includes('suicune') ||
    text.includes('second round') ||
    text.includes('round 2') ||
    text.includes('again') ||
    text.includes('champ ii') ||
    text.includes('trainer tower') ||
    text.includes('lorelei') ||
    text.includes('selphy') ||
    text.includes('warehouse') ||
    text.includes('island 4') ||
    text.includes('island 5') ||
    text.includes('ruby') ||
    text.includes('sapphire') ||
    text.includes('national') ||
    text.includes('170') ||
    text.includes('150') ||
    text.includes('sevii')
  ) {
    return 'cap-12';
  }

  return 'cap-12';
}
