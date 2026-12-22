'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { usePlatinum } from '@/context/PlatinumContext';

export default function JourneyGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const { progress } = usePlatinum();

  if (!progress.journeyStarted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
          <h1 className="font-display text-xl font-bold text-slate-900">
            Selecione um jogo antes de iniciar a jornada
          </h1>
          <p className="text-sm text-slate-600">
            Escolha qual título você deseja platinar e fixe seu Pokémon inicial na galeria para liberar o detonado, rotas e conquistas.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
          >
            <span>Ir para galeria de jogos</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
