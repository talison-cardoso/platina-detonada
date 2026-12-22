'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  CheckCircle2,
  Download,
  Share2,
  Smartphone,
  X,
} from 'lucide-react';
import { usePWAInstall } from '@/hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'top-nav' | 'card' | 'row' | 'inline';
  buttonClassName?: string;
  stacked?: boolean;
}

export default function PWAInstallButton({
  variant = 'top-nav',
  buttonClassName,
  stacked = false,
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSModal, setShowIOSModal] = useState(false);
  const [showGenericModal, setShowGenericModal] = useState(false);

  // If already installed, hide in top-nav and inline, but show confirmation in card/row mode (Settings)
  if (isInstalled) {
    if (variant === 'card' || variant === 'row') {
      return (
        <div
          className={
            variant === 'row'
              ? `flex flex-col gap-3 ${
                  stacked ? '' : 'sm:flex-row sm:items-center sm:justify-between'
                }`
              : 'flex items-center gap-3 rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs text-emerald-900'
          }
        >
          <div className="flex items-center gap-3.5">
            <Image
              src="/icons/icon-192x192.png"
              alt="Ícone do Platina Detonada"
              width={40}
              height={40}
              className="h-10 w-10 shrink-0 object-contain"
            />
            <div>
              <p className="font-display text-sm font-semibold text-slate-900">
                Platina Detonada instalado (PWA)
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                O aplicativo já está instalado para abrir em tela cheia e com suporte offline.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 shrink-0">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Instalado</span>
          </span>
        </div>
      );
    }
    return null;
  }

  const handleTrigger = async () => {
    if (isInstallable) {
      await install();
    } else if (isIOS) {
      setShowIOSModal(true);
    } else {
      setShowGenericModal(true);
    }
  };

  return (
    <>
      {variant === 'top-nav' && (
        <button
          type="button"
          onClick={handleTrigger}
          className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50/80 px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-100 hover:border-red-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
          title="Instalar Platina Detonada no seu dispositivo"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Instalar App</span>
          <span className="sm:hidden">App</span>
        </button>
      )}

      {variant === 'inline' && (
        <button
          type="button"
          onClick={handleTrigger}
          className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 transition-colors shadow-sm"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Instalar Aplicativo (PWA)</span>
        </button>
      )}

      {variant === 'card' && (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">
              <Image
                src="/icons/icon-192x192.png"
                alt="Ícone do Platina Detonada"
                width={48}
                height={48}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900">
                Instale no seu Celular ou Computador
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Acesse o detonado, rotas e conquistas direto da tela inicial, em tela cheia e com suporte offline.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleTrigger}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Instalar Aplicativo</span>
          </button>
        </div>
      )}

      {variant === 'row' && (
        <div
          className={`flex flex-col gap-4 ${
            stacked ? '' : 'sm:flex-row sm:items-center sm:justify-between'
          }`}
        >
          <div className="flex items-center gap-3.5">
            <Image
              src="/icons/icon-192x192.png"
              alt="Ícone do Platina Detonada"
              width={40}
              height={40}
              className="h-10 w-10 shrink-0 object-contain"
            />
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900">
                Instalar no celular ou computador (PWA)
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Acesse o detonado, rotas e conquistas direto da tela inicial, em tela cheia e com suporte offline.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleTrigger}
            className={`inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 ${
              stacked ? 'w-full' : 'self-start sm:self-auto'
            } ${
              buttonClassName ??
              'rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors'
            }`}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Instalar Aplicativo</span>
          </button>
        </div>
      )}

      {/* iOS Safari Instructions Modal */}
      {showIOSModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-150"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Smartphone className="h-5 w-5 text-red-600" aria-hidden="true" />
                <h3
                  id="ios-modal-title"
                  className="font-display text-base font-bold text-slate-900"
                >
                  Instalar no iPhone / iPad
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Fechar guia"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              No Safari do iOS, siga estes 2 passos simples para adicionar o Platina Detonada à sua tela de início:
            </p>

            <ol className="space-y-3 text-xs text-slate-700">
              <li className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-slate-50 p-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 font-bold text-red-700 text-[11px]">
                  1
                </span>
                <div>
                  Toque no botão <strong className="text-slate-900">Compartilhar</strong>{' '}
                  <Share2 className="inline h-3.5 w-3.5 text-blue-600 mx-1" aria-hidden="true" />{' '}
                  na barra inferior do Safari.
                </div>
              </li>
              <li className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-slate-50 p-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 font-bold text-red-700 text-[11px]">
                  2
                </span>
                <div>
                  Role para baixo e selecione{' '}
                  <strong className="text-slate-900">Adicionar à Tela de Início</strong>.
                </div>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setShowIOSModal(false)}
              className="w-full rounded-lg bg-slate-900 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
            >
              Entendi
            </button>
          </div>
        </div>
      )}

      {/* Generic Browser Helper Modal */}
      {showGenericModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="generic-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-150"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Download className="h-5 w-5 text-red-600" aria-hidden="true" />
                <h3
                  id="generic-modal-title"
                  className="font-display text-base font-bold text-slate-900"
                >
                  Instalar Platina Detonada
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGenericModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Fechar"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Para instalar este aplicativo no seu navegador atual:
            </p>

            <ul className="space-y-2 text-xs text-slate-700 list-disc pl-4">
              <li>
                <strong className="text-slate-900">Chrome / Edge (Desktop):</strong> Clique no ícone de instalação (computador com seta) na barra de endereços no topo direito.
              </li>
              <li>
                <strong className="text-slate-900">Chrome (Android):</strong> Abra o menu (três pontinhos) e toque em &quot;Instalar aplicativo&quot; ou &quot;Adicionar à tela inicial&quot;.
              </li>
            </ul>

            <button
              type="button"
              onClick={() => setShowGenericModal(false)}
              className="w-full rounded-lg bg-slate-900 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
