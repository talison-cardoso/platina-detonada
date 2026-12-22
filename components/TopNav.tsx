'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowLeftRight,
  BookOpen,
  Compass,
  Settings,
  Trophy,
  Users,
} from 'lucide-react';
import { useAppTheme } from '@/hooks/useAppTheme';
import { SpriteStyle, StarterId } from '@/lib/types';

interface TopNavProps {
  journeyStarted: boolean;
  expertMode?: boolean;
  activeGameTitle?: string;
  starter?: StarterId;
  showPokemonSprites?: boolean;
  spriteStyle?: SpriteStyle;
}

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
}: TopNavProps) {
  const pathname = usePathname();
  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const isHome = pathname === '/';
  const isSettings = pathname === '/settings';
  const showJourneyTabs = journeyStarted && !isHome;

  return (
    <header className={`sticky top-0 z-40 ${tokens.nav.header}`}>
      <div className="mx-auto flex h-14 sm:h-16 max-w-[1360px] items-center justify-between gap-3 lg:gap-8 px-4 sm:px-6">
        {/* Desktop & Mobile Brand Logo */}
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
            className="h-7 sm:h-8 lg:h-9 w-auto shrink-0 object-contain"
          />
        </Link>

        {showJourneyTabs ? (
          <nav
            aria-label="Navegação principal"
            className={`hidden md:flex h-full items-center ${
              isVibrant
                ? 'gap-1.5 lg:gap-2.5 xl:gap-3.5'
                : 'gap-3.5 lg:gap-5 xl:gap-7'
            }`}
          >
            {JOURNEY_NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              const resolvedFull =
                expertMode && item.expertLabel ? item.expertLabel : item.label;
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
                  <span className="hidden lg:inline">{resolvedFull}</span>
                  <span className="lg:hidden">{item.shortLabel}</span>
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

        <div className="flex items-center gap-3 shrink-0">
          {showJourneyTabs ? (
            <Link
              href="/"
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${tokens.nav.ctaOutline}`}
            >
              <ArrowLeftRight
                className={`h-3.5 w-3.5 shrink-0 ${
                  isVibrant ? 'text-slate-800' : 'text-slate-500'
                }`}
                aria-hidden="true"
              />
              <span>Trocar jogo</span>
            </Link>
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
