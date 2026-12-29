'use client';

import Image from 'next/image';
import {
  ArrowRight,
  Calendar,
  Clock,
  Compass,
  Gamepad2,
  Layers,
  Shield,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import PokemonSprite from '@/components/PokemonSprite';
import { GAME_INFO_BY_ID } from '@/data/game-info';
import type { GameSaveState, PokemonGameModule, SpriteStyle } from '@/lib/types';
import type { useAppTheme } from '@/hooks/useAppTheme';
import { COVER_MAP, getPendingCoverMeta } from './covers';

type ThemeTokens = ReturnType<typeof useAppTheme>['tokens'];

interface GameDetailsModalProps {
  infoGame: PokemonGameModule | null;
  activeGameId: string;
  journeyStarted: boolean;
  savesByGameId: Record<string, GameSaveState>;
  onClose: () => void;
  onStartOrContinue: (game: PokemonGameModule) => void;
  showPokemonSprites: boolean;
  spriteStyle: SpriteStyle;
  isVibrant: boolean;
  tokens: ThemeTokens;
}

export default function GameDetailsModal({
  infoGame,
  activeGameId,
  journeyStarted,
  savesByGameId,
  onClose,
  onStartOrContinue,
  showPokemonSprites,
  spriteStyle,
  isVibrant,
  tokens,
}: GameDetailsModalProps) {
  if (!infoGame) return null;

  const info = GAME_INFO_BY_ID[infoGame.id];
  const coverImg = COVER_MAP[infoGame.id];
  const infoSave = savesByGameId[infoGame.id];
  const infoStarted =
    (journeyStarted && activeGameId === infoGame.id) ||
    Boolean(infoSave?.journeyStarted);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-info-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 backdrop-blur-[2px] p-3 sm:p-5 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative my-auto w-full max-w-2xl p-5 sm:p-6 space-y-5 max-h-[92vh] overflow-y-auto ${
          isVibrant
            ? 'rounded-2xl border-2 border-slate-900 bg-white shadow-[0_6px_0_0_#0F172A]'
            : 'rounded-2xl border border-slate-200/90 bg-white shadow-2xl'
        }`}
      >
        {/* Modal Header */}
        <div
          className={`flex items-start justify-between gap-4 pb-4 ${
            isVibrant
              ? 'border-b-2 border-slate-900/10'
              : 'border-b border-slate-100'
          }`}
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div
              className={`relative h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-xl bg-slate-950 ${
                isVibrant
                  ? 'border-2 border-slate-900'
                  : 'border border-slate-200/90'
              }`}
            >
              {coverImg ? (
                <Image
                  src={coverImg}
                  alt={`Capa de ${infoGame.title}`}
                  fill
                  referrerPolicy="no-referrer"
                  sizes="80px"
                  className="object-contain"
                />
              ) : (
                (() => {
                  const fallback = getPendingCoverMeta(
                    infoGame.id,
                    infoGame.platform
                  );
                  return (
                    <div
                      className={`flex h-full w-full items-center justify-center ${fallback.gradient}`}
                    >
                      <PokemonSprite
                        pokemonId={fallback.pokemonId}
                        name={infoGame.title}
                        enabled={showPokemonSprites}
                        styleMode={spriteStyle}
                        size="md"
                      />
                    </div>
                  );
                })()
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-red-700 font-mono">
                {infoGame.platform}
                {info ? ` · ${info.generation}` : ''}
                {infoGame.type === 'objetivos'
                  ? ' · Marcos'
                  : infoGame.retroAchievementsId > 0
                  ? ` · RA #${infoGame.retroAchievementsId}`
                  : ''}
              </p>
              <h2
                id="game-info-modal-title"
                className="mt-0.5 font-display text-lg sm:text-2xl font-bold text-slate-900 leading-tight"
              >
                {infoGame.title}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {infoGame.subtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Fechar informações do jogo"
            onClick={onClose}
            className={
              isVibrant
                ? 'rounded-full border-2 border-slate-900 bg-white p-1.5 text-slate-800 hover:bg-slate-100 transition-colors shrink-0'
                : 'rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors shrink-0'
            }
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {info && (
          <div className="space-y-4">
            {/* Overview */}
            <p className="text-sm text-slate-700 leading-relaxed">
              {info.overview}
            </p>

            {/* Quick Facts Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                {
                  Icon: Calendar,
                  label: 'Lançamento (Japão)',
                  value: info.releaseJapan,
                },
                {
                  Icon: Calendar,
                  label: 'Lançamento (Ocidente)',
                  value: info.releaseWest,
                },
                {
                  Icon: Layers,
                  label: 'Geração',
                  value: info.generation,
                },
                {
                  Icon: Compass,
                  label: 'Região',
                  value: info.region,
                },
                {
                  Icon: Shield,
                  label: 'Insígnias / Desafios',
                  value: info.badges,
                },
                {
                  Icon: Gamepad2,
                  label: 'Pokédex',
                  value: info.pokedex,
                },
                {
                  Icon: UserCheck,
                  label: 'Direção & Estúdio',
                  value: `${info.director} · ${info.developer}`,
                },
                {
                  Icon: Clock,
                  label: 'Tempo estimado',
                  value: info.playtime,
                },
              ].map(({ Icon, label, value }) => (
                <div
                  key={label}
                  className={
                    isVibrant
                      ? 'flex items-start gap-2.5 rounded-xl border-2 border-slate-900/15 bg-slate-50/85 px-3 py-2.5'
                      : 'flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/60 px-3 py-2.5'
                  }
                >
                  <Icon
                    className="h-4 w-4 shrink-0 text-red-600 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-slate-500">
                      {label}
                    </p>
                    <p className="text-xs sm:text-[13px] font-semibold text-slate-900 leading-snug">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Highlights */}
            <div className="space-y-2">
              <h3 className="font-display text-sm font-bold text-slate-900">
                Destaques desta edição
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-5 marker:text-red-500">
                {info.highlights.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Exclusives / Differences */}
            <div
              className={`rounded-xl px-3.5 py-3 text-xs sm:text-[13px] leading-relaxed ${
                isVibrant
                  ? 'border-2 border-blue-700/30 bg-blue-50/60 text-slate-800'
                  : 'border border-blue-200/70 bg-blue-50/45 text-slate-700'
              }`}
            >
              <span className="font-bold text-blue-900">
                Exclusivos e diferenças:{' '}
              </span>
              {info.versionNotes}
            </div>

            {/* Fun Facts */}
            <div className="space-y-2">
              <h3 className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-slate-900">
                <Sparkles
                  className="h-4 w-4 text-amber-500"
                  aria-hidden="true"
                />
                <span>Curiosidades</span>
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 list-disc pl-5 marker:text-amber-500">
                {info.funFacts.map((fact) => (
                  <li key={fact} className="leading-relaxed">
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div
          className={`flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end pt-3 ${
            isVibrant
              ? 'border-t-2 border-slate-900/10'
              : 'border-t border-slate-100'
          }`}
        >
          <button
            type="button"
            onClick={onClose}
            className={
              isVibrant
                ? tokens.controls.buttonOutline
                : 'rounded-full border border-slate-200/90 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors'
            }
          >
            Fechar
          </button>
          {infoGame.status === 'available' && (
            <button
              type="button"
              onClick={() => {
                const target = infoGame;
                onClose();
                onStartOrContinue(target);
              }}
              className={
                isVibrant
                  ? `inline-flex items-center justify-center gap-2 ${tokens.controls.buttonPrimary}`
                  : 'inline-flex items-center justify-center gap-2 rounded-full bg-red-700 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-red-800 transition-colors shadow-xs'
              }
            >
              <span>
                {infoStarted ? 'Continuar save' : 'Iniciar este jogo'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
