'use client';

import PokemonSprite from '@/components/PokemonSprite';
import { useAppTheme } from '@/hooks/useAppTheme';
import { RbyVersionDifferenceItem } from '@/data/gen1-rby/version-differences';
import { SpriteStyle } from '@/lib/types';
import { NormalizedDiffItem } from './types';

interface VersionDifferencesTabProps {
  tokens: ReturnType<typeof useAppTheme>['tokens'];
  isVibrant: boolean;
  compactMode: boolean;
  activeGameId: string;
  showPokemonSprites: boolean;
  spriteStyle: SpriteStyle;
  isRby: boolean;
  isCrystal: boolean;
  isGs: boolean;
  isHgss: boolean;
  isRs: boolean;
  isEmerald: boolean;
  isDp: boolean;
  isPlatinum: boolean;
  isBw: boolean;
  isBw2: boolean;
  isSilver: boolean;
  isSoulSilver: boolean;
  isSapphire: boolean;
  isPearl: boolean;
  isWhite: boolean;
  isWhite2: boolean;
  isLeafGreen: boolean;
  groupedRbyDiffs: { category: string; items: RbyVersionDifferenceItem[] }[];
  groupedDiffs: { category: string; items: NormalizedDiffItem[] }[];
}

export default function VersionDifferencesTab({
  tokens,
  isVibrant,
  compactMode,
  activeGameId,
  showPokemonSprites,
  spriteStyle,
  isRby,
  isCrystal,
  isGs,
  isHgss,
  isRs,
  isEmerald,
  isDp,
  isPlatinum,
  isBw,
  isBw2,
  isSilver,
  isSoulSilver,
  isSapphire,
  isPearl,
  isWhite,
  isWhite2,
  isLeafGreen,
  groupedRbyDiffs,
  groupedDiffs,
}: VersionDifferencesTabProps) {
  if (isRby) {
    return (
      <div className={compactMode ? 'space-y-3' : 'space-y-4'}>
        {!isVibrant && (
          <div className="px-1">
            <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
              Diferenças entre Pokémon Red, Blue e Yellow
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Red e Blue compartilham campanha e trocas internas mudando os
              exclusivos. Yellow adapta eventos do anime, entrega os 3
              iniciais de presente e muda o time dos líderes.
            </p>
          </div>
        )}

        {groupedRbyDiffs.map((group) => (
          <section
            key={group.category}
            className={
              isVibrant
                ? `${tokens.surfaces.card} overflow-hidden`
                : 'rounded-2xl border border-slate-200/90 bg-white overflow-hidden'
            }
          >
            <div
              className={`flex items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50/80 ${
                compactMode ? 'px-3.5 py-2' : 'px-4 py-2.5 sm:px-5'
              }`}
            >
              <h3 className="font-display text-sm sm:text-base font-bold tracking-tight text-slate-900">
                {group.category}
              </h3>
              <span className="font-mono tabular-nums text-[11px] font-semibold text-slate-500 whitespace-nowrap">
                {group.items.length}{' '}
                {group.items.length === 1 ? 'item' : 'itens'}
              </span>
            </div>

            <div className="hidden lg:grid lg:grid-cols-3 items-center gap-3 px-4 sm:px-5 pt-2.5 pb-1 text-xs font-bold">
              <div className="flex items-center gap-1.5 px-1">
                <span className="text-red-700">Pokémon Red</span>
                {activeGameId === 'red' && (
                  <span className="text-[11px] font-semibold text-slate-500">
                    · Seu jogo
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5 px-1">
                <span className="text-blue-700">Pokémon Blue</span>
                {activeGameId === 'blue' && (
                  <span className="text-[11px] font-semibold text-slate-500">
                    · Seu jogo
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5 px-1">
                <span className="text-amber-700">Pokémon Yellow</span>
                {activeGameId === 'yellow' && (
                  <span className="text-[11px] font-semibold text-slate-500">
                    · Seu jogo
                  </span>
                )}
              </div>
            </div>

            <div className="divide-y divide-slate-100 px-3 sm:px-5 py-1.5">
              {group.items.map((item) => (
                <div
                  key={item.id}
                  className={compactMode ? 'py-1.5' : 'py-2'}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 items-stretch gap-1.5 lg:gap-2.5">
                    {(
                      [
                        {
                          key: 'red',
                          title: 'Red',
                          color: 'text-red-700',
                          activeBg: isVibrant
                            ? 'bg-red-50/75 ring-1 ring-red-200/80'
                            : 'bg-red-50/50 ring-1 ring-red-200/70',
                          inactiveBg: isVibrant
                            ? 'bg-red-50/35'
                            : 'bg-slate-50/70',
                          data: item.red,
                        },
                        {
                          key: 'blue',
                          title: 'Blue',
                          color: 'text-blue-700',
                          activeBg: isVibrant
                            ? 'bg-blue-50/75 ring-1 ring-blue-200/80'
                            : 'bg-blue-50/50 ring-1 ring-blue-200/70',
                          inactiveBg: isVibrant
                            ? 'bg-blue-50/35'
                            : 'bg-slate-50/70',
                          data: item.blue,
                        },
                        {
                          key: 'yellow',
                          title: 'Yellow',
                          color: 'text-amber-700',
                          activeBg: isVibrant
                            ? 'bg-amber-50/80 ring-1 ring-amber-200/80'
                            : 'bg-amber-50/55 ring-1 ring-amber-200/70',
                          inactiveBg: isVibrant
                            ? 'bg-amber-50/35'
                            : 'bg-slate-50/70',
                          data: item.yellow,
                        },
                      ] as const
                    ).map((side) => (
                      <div
                        key={side.key}
                        className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 ${
                          activeGameId === side.key
                            ? side.activeBg
                            : side.inactiveBg
                        }`}
                      >
                        {side.data.pokemonId && (
                          <PokemonSprite
                            pokemonId={side.data.pokemonId}
                            name={side.data.label}
                            enabled={showPokemonSprites}
                            styleMode={spriteStyle}
                            size="sm"
                            frameClassName="border border-slate-900/10 bg-white shrink-0"
                          />
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                            <span
                              className={`lg:hidden text-[10px] font-bold uppercase tracking-wide shrink-0 ${side.color}`}
                            >
                              {side.title}
                              {activeGameId === side.key ? ' ★' : ''}
                            </span>
                            <p className="font-display text-sm font-bold text-slate-900 leading-tight">
                              {side.data.label}
                            </p>
                          </div>
                          <p className="text-[11px] sm:text-xs text-slate-600 leading-snug">
                            {side.data.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    );
  }

  const diffMeta = isCrystal
    ? {
        heading: 'Diferenças entre Pokémon Crystal & Gold / Silver',
        subtitle:
          'Crystal traz a história focada em Suicune, Kris, Odd Egg (14% Shiny), Dratini com ExtremeSpeed, Move Tutor e Battle Tower — mas remove alguns selvagens como Mareep, Girafarig e Remoraid.',
        leftTitle: 'Pokémon Crystal',
        leftShort: 'Crystal',
        leftActive: true,
        leftColor: 'text-cyan-800',
        leftBg: 'bg-cyan-50/70 ring-1 ring-cyan-200/70',
        rightTitle: 'Gold & Silver',
        rightShort: 'G/S',
        rightActive: false,
        rightColor: 'text-slate-700',
        rightBg: 'bg-slate-50/70',
      }
    : isGs
    ? {
        heading: 'Diferenças entre Pokémon Gold & Silver',
        subtitle:
          'Ambas permitem capturar Ho-Oh e Lugia (trocando a ordem e o nível), além dos exclusivos de Johto e Kanto e as diferenças em relação aos remakes HeartGold e SoulSilver.',
        leftTitle: 'Pokémon Gold',
        leftShort: 'Gold',
        leftActive: !isSilver,
        leftColor: 'text-amber-800',
        leftBg: !isSilver
          ? 'bg-amber-50/70 ring-1 ring-amber-200/70'
          : isVibrant
          ? 'bg-amber-50/30'
          : 'bg-slate-50/70',
        rightTitle: 'Pokémon Silver',
        rightShort: 'Silver',
        rightActive: isSilver,
        rightColor: 'text-slate-800',
        rightBg: isSilver
          ? 'bg-slate-100/85 ring-1 ring-slate-300/80'
          : 'bg-slate-50/70',
      }
    : isHgss
    ? {
        heading: 'Diferenças entre Pokémon HeartGold & SoulSilver',
        subtitle:
          'Ambas as versões permitem capturar Ho-Oh e Lugia (mudando a ordem e o nível), mas possuem exclusivos selvagens em Johto, Kanto, Safari Zone e lendários de Hoenn distintos.',
        leftTitle: 'Pokémon HeartGold',
        leftShort: 'HG',
        leftActive: !isSoulSilver,
        leftColor: 'text-amber-800',
        leftBg: !isSoulSilver
          ? 'bg-amber-50/70 ring-1 ring-amber-200/70'
          : isVibrant
          ? 'bg-amber-50/30'
          : 'bg-slate-50/70',
        rightTitle: 'Pokémon SoulSilver',
        rightShort: 'SS',
        rightActive: isSoulSilver,
        rightColor: 'text-indigo-800',
        rightBg: isSoulSilver
          ? 'bg-indigo-50/70 ring-1 ring-indigo-200/70'
          : isVibrant
          ? 'bg-indigo-50/30'
          : 'bg-slate-50/70',
      }
    : isRs
    ? {
        heading: 'Diferenças entre Pokémon Ruby & Sapphire',
        subtitle:
          'Ruby enfrenta Team Magma (Groudon e Latios) e Sapphire enfrenta Team Aqua (Kyogre e Latias). Ambas compartilham Wallace como 8º Líder e Steven Stone como Campeão.',
        leftTitle: 'Pokémon Ruby',
        leftShort: 'Ruby',
        leftActive: !isSapphire,
        leftColor: 'text-red-700',
        leftBg: !isSapphire
          ? 'bg-red-50/60 ring-1 ring-red-200/70'
          : isVibrant
          ? 'bg-red-50/30'
          : 'bg-slate-50/70',
        rightTitle: 'Pokémon Sapphire',
        rightShort: 'Sapphire',
        rightActive: isSapphire,
        rightColor: 'text-sky-800',
        rightBg: isSapphire
          ? 'bg-sky-50/65 ring-1 ring-sky-200/70'
          : isVibrant
          ? 'bg-sky-50/35'
          : 'bg-slate-50/70',
      }
    : isEmerald
    ? {
        heading: 'Diferenças de Pokémon Emerald × Ruby & Sapphire',
        subtitle:
          'Emerald reúne Groudon, Kyogre, Rayquaza e os dois fósseis em um único save, inclui a Battle Frontier e áreas de Johto na Safari Zone, além de mudar os enigmas dos Regis e o Campeão da Liga.',
        leftTitle: 'Pokémon Emerald',
        leftShort: 'Emerald',
        leftActive: true,
        leftColor: 'text-emerald-800',
        leftBg: 'bg-emerald-50/65 ring-1 ring-emerald-200/70',
        rightTitle: 'Ruby & Sapphire',
        rightShort: 'R/S',
        rightActive: false,
        rightColor: 'text-red-700',
        rightBg: 'bg-slate-50/70',
      }
    : isDp
    ? {
        heading: 'Diferenças entre Pokémon Diamond & Pearl',
        subtitle:
          'Diamond e Pearl compartilham a mesma Sinnoh Dex original (151 espécies) e ordem de ginásios (Maylene → Wake → Fantina), mas possuem mascotes, fósseis fixos e exclusivos próprios.',
        leftTitle: 'Pokémon Diamond',
        leftShort: 'Diamond',
        leftActive: !isPearl,
        leftColor: 'text-sky-800',
        leftBg: !isPearl
          ? 'bg-sky-50/70 ring-1 ring-sky-200/70'
          : isVibrant
          ? 'bg-sky-50/35'
          : 'bg-slate-50/70',
        rightTitle: 'Pokémon Pearl',
        rightShort: 'Pearl',
        rightActive: isPearl,
        rightColor: 'text-pink-800',
        rightBg: isPearl
          ? 'bg-pink-50/70 ring-1 ring-pink-200/70'
          : isVibrant
          ? 'bg-pink-50/35'
          : 'bg-slate-50/70',
      }
    : isPlatinum
    ? {
        heading: 'Diferenças de Pokémon Platinum × Diamond & Pearl',
        subtitle:
          'Platinum traz a Sinnoh Dex expandida (210 espécies), Distortion World com Giratina Origin, Dialga/Palkia no mesmo save, Battle Frontier, Aves de Kanto e ordem/equipes de ginásio reformuladas.',
        leftTitle: 'Pokémon Platinum',
        leftShort: 'Platinum',
        leftActive: true,
        leftColor: 'text-slate-900',
        leftBg: 'bg-slate-100/80 ring-1 ring-slate-300/80',
        rightTitle: 'Diamond & Pearl',
        rightShort: 'D/P',
        rightActive: false,
        rightColor: 'text-indigo-700',
        rightBg: isVibrant ? 'bg-indigo-50/40' : 'bg-slate-50/70',
      }
    : isBw
    ? {
        heading: 'Diferenças entre Pokémon Black & White',
        subtitle:
          'As duas versões compartilham os 156 Pokémon inéditos e a campanha de Unova, alternando o dragão lendário, Opelucid City, o 8º Líder, a área pós-game e exclusivos selvagens.',
        leftTitle: 'Pokémon Black',
        leftShort: 'Black',
        leftActive: !isWhite,
        leftColor: 'text-slate-900',
        leftBg: !isWhite
          ? 'bg-slate-200/75 ring-1 ring-slate-400/60'
          : isVibrant
          ? 'bg-slate-100/40'
          : 'bg-slate-50/70',
        rightTitle: 'Pokémon White',
        rightShort: 'White',
        rightActive: isWhite,
        rightColor: 'text-sky-800',
        rightBg: isWhite
          ? 'bg-sky-50/80 ring-1 ring-sky-200/80'
          : 'bg-slate-50/70',
      }
    : isBw2
    ? {
        heading: 'Diferenças entre Pokémon Black 2 & White 2',
        subtitle:
          'As duas sequências compartilham os 301 Pokémon da Nova Unova Dex, os novos ginásios e a Campeã Iris, alternando a fusão de Kyurem, as Keys do Unova Link, a instalação pós-game e exclusivos.',
        leftTitle: 'Pokémon Black 2',
        leftShort: 'B2',
        leftActive: !isWhite2,
        leftColor: 'text-cyan-950',
        leftBg: !isWhite2
          ? 'bg-cyan-50/80 ring-1 ring-cyan-300/70'
          : isVibrant
          ? 'bg-slate-100/40'
          : 'bg-slate-50/70',
        rightTitle: 'Pokémon White 2',
        rightShort: 'W2',
        rightActive: isWhite2,
        rightColor: 'text-orange-900',
        rightBg: isWhite2
          ? 'bg-orange-50/80 ring-1 ring-orange-200/80'
          : 'bg-slate-50/70',
      }
    : {
        heading: 'Diferenças entre Pokémon FireRed & LeafGreen',
        subtitle:
          'A história, ginásios, mapas e Ilhas Sevii são idênticos entre as duas versões. O que muda são os Pokémon exclusivos abaixo, taxas de Nidoran e preços no cassino de Celadon.',
        leftTitle: 'Pokémon FireRed',
        leftShort: 'FR',
        leftActive: !isLeafGreen,
        leftColor: 'text-red-700',
        leftBg: !isLeafGreen
          ? 'bg-red-50/60 ring-1 ring-red-200/70'
          : isVibrant
          ? 'bg-red-50/30'
          : 'bg-slate-50/70',
        rightTitle: 'Pokémon LeafGreen',
        rightShort: 'LG',
        rightActive: isLeafGreen,
        rightColor: 'text-emerald-800',
        rightBg: isLeafGreen
          ? 'bg-emerald-50/60 ring-1 ring-emerald-200/70'
          : isVibrant
          ? 'bg-emerald-50/35'
          : 'bg-slate-50/70',
      };

  return (
    <div className={compactMode ? 'space-y-3' : 'space-y-4'}>
      {!isVibrant && (
        <div className="px-1">
          <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
            {diffMeta.heading}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            {diffMeta.subtitle}
          </p>
        </div>
      )}

      {groupedDiffs.map((group) => (
        <section
          key={group.category}
          className={
            isVibrant
              ? `${tokens.surfaces.card} overflow-hidden`
              : 'rounded-2xl border border-slate-200/90 bg-white overflow-hidden'
          }
        >
          <div
            className={`flex items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50/80 ${
              compactMode ? 'px-3.5 py-2' : 'px-4 py-2.5 sm:px-5'
            }`}
          >
            <h3 className="font-display text-sm sm:text-base font-bold tracking-tight text-slate-900">
              {group.category}
            </h3>
            <span className="font-mono tabular-nums text-[11px] font-semibold text-slate-500 whitespace-nowrap">
              {group.items.length}{' '}
              {group.items.length === 1 ? 'item' : 'itens'}
            </span>
          </div>

          <div
            className={`hidden md:grid items-center gap-3 px-4 sm:px-5 pt-2.5 pb-1 text-xs font-bold ${
              isVibrant
                ? 'md:grid-cols-[1fr_28px_1fr]'
                : 'md:grid-cols-2'
            }`}
          >
            <div className="flex items-center gap-1.5 px-1">
              <span className={diffMeta.leftColor}>
                {diffMeta.leftTitle}
              </span>
              {diffMeta.leftActive && (
                <span className="text-[11px] font-semibold text-slate-500">
                  · Seu jogo
                </span>
              )}
            </div>
            {isVibrant && <span aria-hidden="true" />}
            <div className="flex items-center gap-1.5 px-1">
              <span className={diffMeta.rightColor}>
                {diffMeta.rightTitle}
              </span>
              {diffMeta.rightActive && (
                <span className="text-[11px] font-semibold text-slate-500">
                  · Seu jogo
                </span>
              )}
            </div>
          </div>

          <div className="divide-y divide-slate-100 px-3 sm:px-5 py-1.5">
            {group.items.map((pair) => (
              <div
                key={pair.id}
                className={compactMode ? 'py-1.5' : 'py-2'}
              >
                <div
                  className={`grid grid-cols-1 items-stretch gap-1.5 md:gap-2.5 ${
                    isVibrant
                      ? 'md:grid-cols-[1fr_auto_1fr]'
                      : 'md:grid-cols-2'
                  }`}
                >
                  {/* Left Version Side */}
                  <div
                    className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 ${diffMeta.leftBg}`}
                  >
                    {pair.left.pokemonId && (
                      <PokemonSprite
                        pokemonId={pair.left.pokemonId}
                        name={pair.left.label}
                        enabled={showPokemonSprites}
                        styleMode={spriteStyle}
                        size="sm"
                        frameClassName="border border-slate-900/10 bg-white shrink-0"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                        <span
                          className={`md:hidden text-[10px] font-bold uppercase tracking-wide shrink-0 ${diffMeta.leftColor}`}
                        >
                          {diffMeta.leftShort}
                          {diffMeta.leftActive ? ' ★' : ''}
                        </span>
                        <p className="font-display text-sm font-bold text-slate-900 leading-tight">
                          {pair.left.label}
                        </p>
                      </div>
                      <p className="text-[11px] sm:text-xs text-slate-600 leading-snug">
                        {pair.left.detail}
                      </p>
                    </div>
                  </div>

                  {/* Center VS Medallion (desktop Vibrant only so mobile stays compact) */}
                  {isVibrant && (
                    <div className="hidden md:flex items-center justify-center">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-slate-900 bg-amber-400 font-display text-[10px] font-black text-slate-950 shadow-[0_2px_0_0_#0F172A]">
                        VS
                      </span>
                    </div>
                  )}

                  {/* Right Version Side */}
                  <div
                    className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 ${diffMeta.rightBg}`}
                  >
                    {pair.right.pokemonId && (
                      <PokemonSprite
                        pokemonId={pair.right.pokemonId}
                        name={pair.right.label}
                        enabled={showPokemonSprites}
                        styleMode={spriteStyle}
                        size="sm"
                        frameClassName="border border-slate-900/10 bg-white shrink-0"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                        <span
                          className={`md:hidden text-[10px] font-bold uppercase tracking-wide shrink-0 ${diffMeta.rightColor}`}
                        >
                          {diffMeta.rightShort}
                          {diffMeta.rightActive ? ' ★' : ''}
                        </span>
                        <p className="font-display text-sm font-bold text-slate-900 leading-tight">
                          {pair.right.label}
                        </p>
                      </div>
                      <p className="text-[11px] sm:text-xs text-slate-600 leading-snug">
                        {pair.right.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
