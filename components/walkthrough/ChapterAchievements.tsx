'use client';

import { useEffect, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, Trophy } from 'lucide-react';
import {
  getTranslationsCacheVersion,
  isChallengeAchievement,
  preloadGameTranslations,
  resolveAchievementTranslation,
  subscribeGameTranslations,
} from '@/lib/ra-translations';
import type { LiveRetroAchievementsResponse } from '@/lib/types';
import type { useAppTheme } from '@/hooks/useAppTheme';
import type { useCollapsibleSections } from '@/hooks/useCollapsibleSections';
import type { getBuiltinAchievementsByGame } from '@/data/game-registry';

type ThemeTokens = ReturnType<typeof useAppTheme>['tokens'];
type CollapsibleState = ReturnType<typeof useCollapsibleSections>;
type BuiltinAchievementItem = ReturnType<
  typeof getBuiltinAchievementsByGame
>[number];
type LiveAchievementItem = NonNullable<
  LiveRetroAchievementsResponse['achievements']
>[number];

interface ChapterAchievementsProps {
  activeGameId: string;
  raGameId: number;
  hasLiveAchievements: boolean;
  isGameOnlyLive: boolean;
  chapterLiveAchievements: LiveAchievementItem[];
  chapterAchievements: BuiltinAchievementItem[];
  manualAchievementIds: string[];
  onToggleManualAchievement: (achId: string) => void;
  achLang: 'pt' | 'en';
  onSetAchLang: (lang: 'pt' | 'en') => void;
  isOpen: CollapsibleState['isOpen'];
  toggle: CollapsibleState['toggle'];
  compactMode: boolean;
  expertMode: boolean;
  isVibrant: boolean;
  tokens: ThemeTokens;
}

export default function ChapterAchievements({
  activeGameId,
  raGameId,
  hasLiveAchievements,
  isGameOnlyLive,
  chapterLiveAchievements,
  chapterAchievements,
  manualAchievementIds,
  onToggleManualAchievement,
  achLang,
  onSetAchLang,
  isOpen,
  toggle,
  compactMode,
  expertMode,
  isVibrant,
  tokens,
}: ChapterAchievementsProps) {
  useSyncExternalStore(
    subscribeGameTranslations,
    getTranslationsCacheVersion,
    getTranslationsCacheVersion
  );

  useEffect(() => {
    if (hasLiveAchievements && (raGameId > 0 || activeGameId)) {
      void preloadGameTranslations(raGameId || activeGameId);
    }
  }, [hasLiveAchievements, raGameId, activeGameId]);

  if (
    chapterLiveAchievements.length === 0 &&
    chapterAchievements.length === 0
  ) {
    return null;
  }

  return (
    <div className={`overflow-hidden ${tokens.surfaces.card}`}>
      <div
        className={`flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center sm:justify-between ${
          isOpen('achievements') ? tokens.surfaces.headerBand : ''
        } ${compactMode ? 'px-4 py-3' : 'px-5 py-4 sm:px-6'}`}
      >
        <button
          type="button"
          onClick={() => toggle('achievements')}
          aria-expanded={isOpen('achievements')}
          className="flex w-full sm:flex-1 items-center justify-between gap-2 text-left min-w-0 group"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={
                isVibrant
                  ? tokens.badges.iconWrapAmber
                  : 'flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600'
              }
            >
              <Trophy className="h-4 w-4" aria-hidden="true" />
            </div>
            <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 group-hover:text-red-700 transition-colors">
              Conquistas relacionadas (
              {hasLiveAchievements
                ? chapterLiveAchievements.length
                : chapterAchievements.length}
              )
            </h3>
          </div>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
              isOpen('achievements') ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>
        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
          {isOpen('achievements') && (
            <div
              role="group"
              aria-label="Idioma das conquistas"
              className={
                isVibrant
                  ? `${tokens.controls.segmentedTrack} text-[11px]`
                  : 'inline-flex items-center gap-0.5 rounded-full border border-slate-200/90 bg-slate-50/90 p-0.5 text-[11px]'
              }
            >
              <button
                type="button"
                onClick={() => onSetAchLang('pt')}
                className={
                  isVibrant
                    ? `rounded-full border border-transparent px-2.5 py-0.5 font-bold transition-colors duration-150 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        achLang === 'pt'
                          ? 'bg-slate-900 text-white shadow-xs'
                          : tokens.controls.segmentedInactive
                      }`
                    : `rounded-full border px-2.5 py-0.5 font-semibold transition-colors duration-150 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        achLang === 'pt'
                          ? 'bg-white text-slate-900 shadow-xs border-slate-200/70'
                          : 'border-transparent text-slate-600 hover:text-slate-900'
                      }`
                }
              >
                PT-BR
              </button>
              <button
                type="button"
                onClick={() => onSetAchLang('en')}
                className={
                  isVibrant
                    ? `rounded-full border border-transparent px-2.5 py-0.5 font-bold transition-colors duration-150 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        achLang === 'en'
                          ? 'bg-slate-900 text-white shadow-xs'
                          : tokens.controls.segmentedInactive
                      }`
                    : `rounded-full border px-2.5 py-0.5 font-semibold transition-colors duration-150 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                        achLang === 'en'
                          ? 'bg-white text-slate-900 shadow-xs border-slate-200/70'
                          : 'border-transparent text-slate-600 hover:text-slate-900'
                      }`
                }
              >
                EN
              </button>
            </div>
          )}
          <Link
            href="/conquistas"
            className={`text-xs whitespace-nowrap shrink-0 ${
              isVibrant
                ? 'font-bold text-red-700 hover:text-red-800'
                : 'font-semibold text-red-700 hover:text-red-800'
            }`}
          >
            Ver todas
          </Link>
        </div>
      </div>

      {isOpen('achievements') &&
        (hasLiveAchievements ? (
          chapterLiveAchievements.length > 0 ? (
            <div
              className={
                isVibrant
                  ? `grid grid-cols-1 xl:grid-cols-2 ${
                      compactMode ? 'gap-2.5 p-3.5' : 'gap-3 p-4 sm:p-5'
                    }`
                  : 'divide-y divide-slate-100'
              }
            >
              {chapterLiveAchievements.map((ach) => {
                const manualKey = `ra-${ach.id}`;
                const isEarned = isGameOnlyLive
                  ? manualAchievementIds.includes(manualKey)
                  : Boolean(ach.dateEarned || ach.dateEarnedHardcore);
                const isHardcore =
                  !isGameOnlyLive && Boolean(ach.dateEarnedHardcore);
                const isMissable =
                  (ach.type ?? '').toLowerCase() === 'missable';
                const isChallenge = isChallengeAchievement(
                  ach.title,
                  ach.description,
                  raGameId
                );
                const translated = resolveAchievementTranslation(
                  ach.title,
                  ach.description,
                  raGameId,
                  ach.id
                );

                const displayTitle =
                  achLang === 'pt' && translated
                    ? translated.titlePt
                    : ach.title;
                const displayDesc =
                  achLang === 'pt' && translated
                    ? translated.descriptionPt
                    : ach.description;

                return (
                  <div
                    key={ach.id}
                    className={`flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-3 ${
                      isVibrant
                        ? `rounded-xl p-3 ${
                            isEarned
                              ? 'border-2 border-emerald-700 bg-emerald-50/35'
                              : 'border border-slate-200 bg-white'
                          }`
                        : `${
                            compactMode
                              ? 'px-4 py-3'
                              : 'px-5 py-3.5 sm:px-6'
                          } ${isEarned ? 'bg-emerald-50/25' : ''}`
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div
                        className={`relative h-10 w-10 shrink-0 overflow-hidden ${tokens.achievements.badgeFrame}`}
                      >
                        <Image
                          src={ach.badgeUrl}
                          alt={`Insígnia de ${displayTitle}`}
                          width={40}
                          height={40}
                          unoptimized
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-10 w-10 object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="text-sm font-bold text-slate-900">
                            {displayTitle}
                          </span>
                          <span className="text-xs font-mono tabular-nums text-slate-500">
                            {ach.points} pts
                          </span>
                          {isChallenge && (
                            <span
                              className={
                                isVibrant
                                  ? 'rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white'
                                  : 'rounded-md border border-indigo-200/80 bg-indigo-50 px-1.5 py-0.5 text-[11px] font-semibold text-indigo-700'
                              }
                            >
                              Desafio
                            </span>
                          )}
                          {isMissable && (
                            <span
                              className={
                                isVibrant
                                  ? 'rounded-full border border-amber-400 bg-amber-300/90 px-2 py-0.5 text-[10px] font-bold text-slate-950'
                                  : 'rounded-md border border-amber-200/80 bg-amber-50 px-1.5 py-0.5 text-[11px] font-semibold text-amber-800'
                              }
                            >
                              Perdível
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                          {displayDesc}
                        </p>
                        {achLang === 'pt' &&
                          translated &&
                          translated.titlePt !== ach.title && (
                            <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                              RA: {ach.title}
                            </p>
                          )}
                      </div>
                    </div>

                    {isGameOnlyLive ? (
                      <button
                        type="button"
                        onClick={() =>
                          onToggleManualAchievement(manualKey)
                        }
                        className={`self-end sm:self-start ${
                          isVibrant
                            ? `rounded-full border-2 px-3 py-1 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                                isEarned
                                  ? 'border-emerald-800 bg-emerald-700 text-white hover:bg-emerald-800'
                                  : 'border-slate-900 bg-white text-slate-900 hover:bg-slate-100'
                              }`
                            : `rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                                isEarned
                                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                                  : 'border border-slate-200/90 bg-white text-slate-700 hover:bg-slate-50'
                              }`
                        }`}
                      >
                        {isEarned ? 'Desbloqueada' : 'Marcar'}
                      </button>
                    ) : (
                      <span
                        className={`self-end sm:self-start ${
                          isVibrant
                            ? `shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap ${
                                isEarned
                                  ? 'bg-emerald-700 text-white'
                                  : 'border border-slate-200 bg-slate-50 text-slate-500'
                              }`
                            : `shrink-0 font-mono text-xs font-semibold ${
                                isEarned
                                  ? 'text-emerald-700'
                                  : 'text-slate-400'
                              }`
                        }`}
                      >
                        {isEarned
                          ? isHardcore
                            ? 'Hardcore'
                            : 'Concluída'
                          : 'Pendente'}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="px-6 py-4 text-xs text-slate-500">
              Nenhuma conquista específica do set oficial do
              RetroAchievements está vinculada diretamente a este
              capítulo. Consulte &quot;Ver todas&quot; para acompanhar o
              set completo.
            </div>
          )
        ) : (
          <div
            className={
              isVibrant
                ? `grid grid-cols-1 xl:grid-cols-2 ${
                    compactMode ? 'gap-2.5 p-3.5' : 'gap-3 p-4 sm:p-5'
                  }`
                : 'divide-y divide-slate-100'
            }
          >
            {chapterAchievements.map((ach) => {
              const unlocked = manualAchievementIds.includes(ach.id);
              const rawEnTitle =
                activeGameId === 'leafgreen'
                  ? ach.raTitleEn.replace('FireRed', 'LeafGreen')
                  : ach.raTitleEn;
              const displayTitle =
                achLang === 'pt' ? ach.title : rawEnTitle;
              const displayDesc =
                achLang === 'pt'
                  ? ach.descriptionPt
                  : ach.descriptionEn;
              const resolvedBadgeUrl = ach.badgeUrl
                ? unlocked
                  ? ach.badgeUrl.replace('_lock.png', '.png')
                  : ach.badgeUrl
                : null;

              return (
                <div
                  key={ach.id}
                  className={`flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-3 ${
                    isVibrant
                      ? `rounded-xl p-3 ${
                          unlocked
                            ? 'border-2 border-emerald-700 bg-emerald-50/35'
                            : 'border border-slate-200 bg-white'
                        }`
                      : compactMode
                      ? 'px-4 py-3'
                      : 'px-5 py-3.5 sm:px-6'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    {resolvedBadgeUrl && (
                      <div
                        className={`relative h-10 w-10 shrink-0 overflow-hidden ${tokens.achievements.badgeFrame}`}
                      >
                        <Image
                          src={resolvedBadgeUrl}
                          alt={`Insígnia de ${displayTitle}`}
                          width={40}
                          height={40}
                          unoptimized
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-10 w-10 object-cover"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="text-sm font-bold text-slate-900">
                          {displayTitle}
                        </span>
                        <span className="text-xs font-mono tabular-nums text-slate-500">
                          {ach.points} pts
                        </span>
                        {ach.isChallenge && (
                          <span
                            className={
                              isVibrant
                                ? 'rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white'
                                : 'rounded-md border border-indigo-200/80 bg-indigo-50 px-1.5 py-0.5 text-[11px] font-semibold text-indigo-700'
                            }
                          >
                            Desafio Set Mode
                          </span>
                        )}
                        {ach.isMissable && (
                          <span
                            className={
                              isVibrant
                                ? 'rounded-full border border-amber-400 bg-amber-300/90 px-2 py-0.5 text-[10px] font-bold text-slate-950'
                                : 'rounded-md border border-amber-200/80 bg-amber-50 px-1.5 py-0.5 text-[11px] font-semibold text-amber-800'
                            }
                          >
                            Perdível
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                        {displayDesc}
                      </p>
                      {(achLang === 'pt' || !expertMode) && (
                        <p className="mt-0.5 text-[11px] text-slate-500 leading-relaxed">
                          {achLang === 'pt' && (
                            <span className="font-mono text-slate-400 mr-2">
                              RA: &quot;{rawEnTitle}&quot;
                              {!expertMode ? ' ·' : ''}
                            </span>
                          )}
                          {!expertMode && ach.beginnerTip}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleManualAchievement(ach.id)}
                    className={`self-end sm:self-start ${
                      isVibrant
                        ? `rounded-full border-2 px-3 py-1 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                            unlocked
                              ? 'border-emerald-800 bg-emerald-700 text-white hover:bg-emerald-800'
                              : 'border-slate-900 bg-white text-slate-900 hover:bg-slate-100'
                          }`
                        : `rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                            unlocked
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                              : 'border border-slate-200/90 bg-white text-slate-700 hover:bg-slate-50'
                          }`
                    }`}
                  >
                    {unlocked ? 'Desbloqueada' : 'Marcar'}
                  </button>
                </div>
              );
            })}
          </div>
        ))}
    </div>
  );
}
