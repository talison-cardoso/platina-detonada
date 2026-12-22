import Link from 'next/link';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg items-center justify-center px-4 py-12">
      <div className="w-full rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 text-center shadow-sm space-y-4">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-red-600">
          404
        </p>
        <h1 className="font-display text-xl font-bold text-slate-900">
          Página não encontrada
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          O endereço acessado não existe ou foi movido. Volte para a tela
          inicial do Platina Detonada para continuar sua jornada.
        </p>
        <div className="pt-1">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-2 text-xs font-semibold text-white hover:bg-red-700 transition-colors"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ir para o início</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
