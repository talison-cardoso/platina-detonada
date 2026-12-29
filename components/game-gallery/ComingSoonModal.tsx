'use client';

import { X } from 'lucide-react';
import { POKEMON_GAMES } from '@/data/games';
import type { PokemonGameModule } from '@/lib/types';
import type { useAppTheme } from '@/hooks/useAppTheme';

type ThemeTokens = ReturnType<typeof useAppTheme>['tokens'];

interface ComingSoonModalProps {
  pendingNoticeGame: PokemonGameModule | null;
  onClose: () => void;
  onStartGame: (game: PokemonGameModule) => void;
  isVibrant: boolean;
  tokens: ThemeTokens;
}

export default function ComingSoonModal({
  pendingNoticeGame,
  onClose,
  onStartGame,
  isVibrant,
  tokens,
}: ComingSoonModalProps) {
  if (!pendingNoticeGame) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="upcoming-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-[2px] p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-md p-5 sm:p-6 space-y-4 ${
          isVibrant
            ? 'rounded-2xl border-2 border-slate-900 bg-white shadow-[0_6px_0_0_#0F172A]'
            : 'rounded-2xl border border-slate-200/90 bg-white shadow-2xl'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-mono text-slate-500">
              {pendingNoticeGame.platform} · Em breve
            </p>
            <h2
              id="upcoming-modal-title"
              className="mt-0.5 font-display text-lg font-bold text-slate-900"
            >
              {pendingNoticeGame.title}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Fechar aviso"
            onClick={onClose}
            className={
              isVibrant
                ? 'rounded-full border-2 border-slate-900 bg-white p-1.5 text-slate-800 hover:bg-slate-100 transition-colors'
                : 'rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors'
            }
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">
          Este título está em preparação para futuras atualizações. Enquanto
          isso, os guias completos de{' '}
          <span className="font-semibold text-slate-900">
            Red / Blue / Yellow
          </span>
          ,{' '}
          <span className="font-semibold text-slate-900">
            FireRed / LeafGreen
          </span>
          ,{' '}
          <span className="font-semibold text-slate-900">
            HeartGold / SoulSilver
          </span>{' '}
          e{' '}
          <span className="font-semibold text-slate-900">
            Ruby / Sapphire / Emerald
          </span>{' '}
          já estão disponíveis.
        </p>
        <div className="flex items-center justify-end gap-2 pt-1">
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
          <button
            type="button"
            onClick={() => {
              onClose();
              const heartGold = POKEMON_GAMES.find(
                (g) => g.id === 'heartgold'
              );
              if (heartGold) onStartGame(heartGold);
            }}
            className={
              isVibrant
                ? tokens.controls.buttonPrimary
                : 'rounded-full bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 transition-colors'
            }
          >
            Iniciar HeartGold
          </button>
        </div>
      </div>
    </div>
  );
}
