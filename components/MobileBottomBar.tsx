'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Compass,
  Settings,
  Trophy,
  Users,
} from 'lucide-react';
import { useAppTheme } from '@/hooks/useAppTheme';
import { GameProgressType } from '@/lib/types';

const ITEMS = [
  { href: '/detonado', label: 'Detonado', Icon: BookOpen },
  { href: '/rotas', label: 'Rotas', Icon: Compass },
  { href: '/conquistas', label: 'Conquistas', Icon: Trophy },
  { href: '/guia', label: 'Time', expertLabel: 'Time', Icon: Users },
  { href: '/settings', label: 'Ajustes', Icon: Settings },
];

export default function MobileBottomBar({
  expertMode = false,
  gameType = 'retroachievements',
}: {
  expertMode?: boolean;
  gameType?: GameProgressType;
}) {
  const pathname = usePathname();
  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';

  return (
    <nav
      aria-label="Navegação móvel"
      className={`fixed inset-x-0 bottom-0 z-40 md:hidden ${tokens.nav.mobileBar}`}
    >
      <div className="grid h-14 grid-cols-5">
        {ITEMS.map(({ href, label, expertLabel, Icon }) => {
          const isActive = pathname === href;
          const resolvedLabel =
            href === '/conquistas' && gameType === 'objetivos'
              ? 'Marcos'
              : expertMode && expertLabel
              ? expertLabel
              : label;
          return (
            <Link
              key={href}
              href={href}
              className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-600 ${
                isActive
                  ? tokens.nav.mobileLinkActive
                  : tokens.nav.mobileLinkInactive
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-4 top-0 rounded-b ${
                    isVibrant ? 'h-[3px] bg-red-700' : 'h-0.5 bg-red-600'
                  }`}
                />
              )}
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  isActive
                    ? tokens.nav.mobileIconActive
                    : tokens.nav.mobileIconInactive
                }`}
                aria-hidden={true}
              />
              <span className="truncate max-w-[68px]">{resolvedLabel}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
