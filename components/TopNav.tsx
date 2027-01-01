'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowLeftRight,
  BookOpen,
  Compass,
  Search,
  Settings,
  Trophy,
  Users,
} from 'lucide-react';
import { useAppTheme } from '@/hooks/useAppTheme';
import { GameProgressType, SpriteStyle, StarterId } from '@/lib/types';

interface TopNavProps {
  journeyStarted: boolean;
  expertMode?: boolean;
  activeGameTitle?: string;
  gameType?: GameProgressType;
  starter?: StarterId;
  showPokemonSprites?: boolean;
  spriteStyle?: SpriteStyle;
  onOpenSearch?: () => void;
}

const STARTER_INFO: Record<StarterId, { pokemonId: number; name: string }> = {
  bulbasaur: { pokemonId: 1, name: 'Bulbasaur' },
  charmander: { pokemonId: 4, name: 'Charmander' },
  squirtle: { pokemonId: 7, name: 'Squirtle' },
  pikachu: { pokemonId: 25, name: 'Pikachu' },
  chikorita: { pokemonId: 152, name: 'Chikorita' },
  cyndaquil: { pokemonId: 155, name: 'Cyndaquil' },
  totodile: { pokemonId: 158, name: 'Totodile' },
  treecko: { pokemonId: 252, name: 'Treecko' },
  torchic: { pokemonId: 255, name: 'Torchic' },
  mudkip: { pokemonId: 258, name: 'Mudkip' },
  turtwig: { pokemonId: 387, name: 'Turtwig' },
  chimchar: { pokemonId: 390, name: 'Chimchar' },
  piplup: { pokemonId: 393, name: 'Piplup' },
  snivy: { pokemonId: 495, name: 'Snivy' },
  tepig: { pokemonId: 498, name: 'Tepig' },
  oshawott: { pokemonId: 501, name: 'Oshawott' },
  chespin: { pokemonId: 650, name: 'Chespin' },
  fennekin: { pokemonId: 653, name: 'Fennekin' },
  froakie: { pokemonId: 656, name: 'Froakie' },
  rowlet: { pokemonId: 722, name: 'Rowlet' },
  litten: { pokemonId: 725, name: 'Litten' },
  popplio: { pokemonId: 728, name: 'Popplio' },
  eevee: { pokemonId: 133, name: 'Eevee' },
  grookey: { pokemonId: 810, name: 'Grookey' },
  scorbunny: { pokemonId: 813, name: 'Scorbunny' },
  sobble: { pokemonId: 816, name: 'Sobble' },
  sprigatito: { pokemonId: 906, name: 'Sprigatito' },
  fuecoco: { pokemonId: 909, name: 'Fuecoco' },
  quaxly: { pokemonId: 912, name: 'Quaxly' },
};

const JOURNEY_NAV_ITEMS = [
  {
    href: '/detonado',
    label: 'Detonado',
    shortLabel: 'Detonado',
    Icon: BookOpen,
  },
  {
    href: '/rotas',
    label: 'Rotas e Capturas',
    shortLabel: 'Rotas',
    Icon: Compass,
  },
  {
    href: '/conquistas',
    label: 'RetroAchievements',
    shortLabel: 'Conquistas',
    Icon: Trophy,
  },
  {
    href: '/guia',
    label: 'Time & Estratégia',
    shortLabel: 'Time',
    expertLabel: 'Time',
    Icon: Users,
  },
  {
    href: '/settings',
    label: 'Ajustes',
    shortLabel: 'Ajustes',
    Icon: Settings,
  },
];

export default function TopNav({
  journeyStarted,
  expertMode = false,
  activeGameTitle,
  gameType = 'retroachievements',
  starter = 'bulbasaur',
  showPokemonSprites = true,
  spriteStyle = 'gba',
  onOpenSearch,
}: TopNavProps) {
  const [imgFailedKey, setImgFailedKey] = useState<string | null>(null);
  const pathname = usePathname();
  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const isHome = pathname === '/';
  const isSettings = pathname === '/settings';
  const showJourneyTabs = journeyStarted && !isHome;

  const starterMeta = STARTER_INFO[starter] ?? STARTER_INFO.bulbasaur;
  const spriteKey = `${starterMeta.pokemonId}-${spriteStyle}`;
  const spriteSrc =
    spriteStyle === 'artwork'
      ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${starterMeta.pokemonId}.png`
      : `/api/sprite?id=${starterMeta.pokemonId}`;
  const showSprite = showPokemonSprites && imgFailedKey !== spriteKey;
  const displayGameTitle =
    activeGameTitle?.replace(/^Pokémon\s+/i, '').trim() || 'Platina';

  return (
    <header className={`sticky top-0 z-40 ${tokens.nav.header}`}>
      <div className="mx-auto flex h-14 sm:h-16 max-w-[1360px] items-center justify-between gap-2 md:gap-4 xl:gap-6 px-3 sm:px-6">
        {/* Desktop & Mobile Brand Logo (full logo on home/no-save; compact icon + game + starter when save is active) */}
        {showJourneyTabs ? (
          <Link
            href="/"
            aria-label={`Platina Detonada — ${activeGameTitle ?? displayGameTitle} · Inicial: ${starterMeta.name} · Ir para início`}
            className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded-lg"
          >
            <Image
              src="/icons/icon.svg"
              alt="Platina Detonada"
              width={36}
              height={36}
              priority
              unoptimized
              className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 object-contain"
            />
            <span className="inline-flex items-center gap-1.5 sm:gap-2 min-w-0 text-[13px] sm:text-sm">
              <span className="font-display font-bold tracking-tight text-slate-900 truncate">
                {displayGameTitle}
              </span>
              <span aria-hidden="true" className="text-slate-300 shrink-0">
                •
              </span>
              <span className="inline-flex items-center gap-1.5 min-w-0">
                <span
                  className={`flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center overflow-hidden ${tokens.progressStrip.starterFrame}`}
                >
                  {showSprite ? (
                    <Image
                      src={spriteSrc}
                      alt={starterMeta.name}
                      width={28}
                      height={28}
                      unoptimized
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailedKey(spriteKey)}
                      className={`h-[22px] w-[22px] sm:h-6 sm:w-6 object-contain ${
                        spriteStyle === 'gba' ? '[image-rendering:pixelated]' : ''
                      }`}
                    />
                  ) : (
                    <span className="font-mono text-[10px] font-bold text-slate-500">
                      #{starterMeta.pokemonId}
                    </span>
                  )}
                </span>
                <span
                  className={`hidden sm:inline truncate font-semibold ${
                    isVibrant ? 'text-emerald-700' : 'text-slate-600'
                  }`}
                >
                  {starterMeta.name}
                </span>
              </span>
            </span>
          </Link>
        ) : (
          <Link
            href="/"
            aria-label="Platina Detonada — Início"
            className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded-lg"
          >
            <Image
              src="/icons/logo-topbar-light.svg"
              alt="Platina Detonada"
              width={182}
              height={36}
              priority
              unoptimized
              className="h-8 sm:h-9 w-auto shrink-0 object-contain"
            />
          </Link>
        )}

        {showJourneyTabs ? (
          <nav
            aria-label="Navegação principal"
            className={`hidden md:flex h-full items-center shrink-0 ${
              isVibrant
                ? 'gap-1.5 lg:gap-2 xl:gap-3'
                : 'gap-3.5 lg:gap-4 xl:gap-6'
            }`}
          >
            {JOURNEY_NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              const isObjectivesTab =
                item.href === '/conquistas' && gameType === 'objetivos';
              const resolvedFull = isObjectivesTab
                ? 'Objetivos & Marcos'
                : expertMode && item.expertLabel
                ? item.expertLabel
                : item.label;
              const resolvedShort = isObjectivesTab ? 'Marcos' : item.shortLabel;
              const { Icon } = item;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative inline-flex items-center gap-1.5 text-xs lg:text-[13px] xl:text-sm transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                    isActive ? tokens.nav.linkActive : tokens.nav.linkInactive
                  } ${!isVibrant ? 'rounded' : ''}`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? tokens.nav.iconActive : tokens.nav.iconInactive
                    }`}
                    aria-hidden="true"
                  />
                  <span className="hidden xl:inline">{resolvedFull}</span>
                  <span className="xl:hidden">{resolvedShort}</span>
                  {isActive && tokens.nav.showUnderline && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-red-600"
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        ) : null}

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {showJourneyTabs ? (
            <>
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Buscar no jogo"
                title="Buscar no detonado, conquistas e rotas"
                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                  isVibrant
                    ? 'border-2 border-slate-900 bg-white text-slate-900 shadow-[0_2px_0_0_#0F172A] hover:bg-slate-50 active:translate-y-[1px] active:shadow-none transition-all'
                    : 'border border-slate-200 bg-white text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 transition-colors'
                }`}
              >
                <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
              <Link
                href="/"
                aria-label="Trocar jogo"
                title="Trocar jogo"
                className={`inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap shrink-0 !px-2.5 min-[375px]:!px-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${tokens.nav.ctaOutline}`}
              >
                <ArrowLeftRight
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isVibrant ? 'text-slate-800' : 'text-slate-500'
                  }`}
                  aria-hidden="true"
                />
                <span className="hidden min-[375px]:inline">Trocar jogo</span>
              </Link>
            </>
          ) : (
            <Link
              href="/settings"
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                isSettings ? tokens.nav.ctaSettingsActive : tokens.nav.ctaOutline
              }`}
            >
              <Settings
                className={`h-3.5 w-3.5 shrink-0 ${
                  isSettings
                    ? isVibrant
                      ? 'text-white'
                      : 'text-red-600'
                    : isVibrant
                    ? 'text-slate-800'
                    : 'text-slate-500'
                }`}
                aria-hidden="true"
              />
              <span>Ajustes</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
