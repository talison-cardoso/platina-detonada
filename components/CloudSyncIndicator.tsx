'use client';

import Link from 'next/link';
import { AlertTriangle, Check, Cloud, RefreshCw, WifiOff } from 'lucide-react';
import { usePlatinum } from '@/context/PlatinumContext';
import { useAppTheme } from '@/hooks/useAppTheme';
import { formatCloudSyncTimestamp } from '@/lib/cloud-sync-state';

interface CloudSyncIndicatorProps {
  variant?: 'inline' | 'alert';
}

export default function CloudSyncIndicator({
  variant = 'inline',
}: CloudSyncIndicatorProps) {
  const {
    isOnline,
    cloudConfigured,
    cloudUser,
    cloudSyncStatus,
    cloudSyncVersion,
    cloudLastSyncedAt,
    cloudError,
  } = usePlatinum();
  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';

  if (!cloudConfigured) return null;

  if (variant === 'alert') {
    if (!cloudUser || !isOnline) return null;

    if (cloudSyncStatus !== 'conflict' && cloudSyncStatus !== 'error') {
      return null;
    }

    const isConflict = cloudSyncStatus === 'conflict';

    return (
      <div
        role="status"
        aria-live="polite"
        className="mx-auto max-w-[1360px] px-4 sm:px-6 pt-3"
      >
        <div
          className={`flex flex-wrap items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs ${
            isConflict
              ? isVibrant
                ? 'border-2 border-amber-700 bg-amber-50 text-amber-950'
                : 'border border-amber-200 bg-amber-50 text-amber-900'
              : isVibrant
              ? 'border-2 border-red-700 bg-red-50 text-red-950'
              : 'border border-red-200 bg-red-50 text-red-900'
          }`}
        >
          <span className="inline-flex items-center gap-2 font-medium min-w-0">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {isConflict
                ? 'Encontramos uma versão mais recente do seu save na nuvem.'
                : cloudError ??
                  'Não foi possível sincronizar com a nuvem no momento.'}
            </span>
          </span>
          <Link
            href="/settings#nuvem"
            className="font-semibold underline underline-offset-2 whitespace-nowrap shrink-0 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 rounded"
          >
            {isConflict ? 'Resolver conflito' : 'Ver em Ajustes'}
          </Link>
        </div>
      </div>
    );
  }

  if (!cloudUser) return null;

  const syncTimeInfo = formatCloudSyncTimestamp(cloudLastSyncedAt);

  let label = 'Nuvem ativa';
  let statusClass = 'text-slate-600 hover:text-slate-900';
  let Icon = Cloud;
  let iconClass = 'text-slate-500';
  let spin = false;

  if (!isOnline) {
    label = syncTimeInfo ? `Nuvem · ${syncTimeInfo.shortLabel}` : 'Nuvem';
    statusClass = 'text-amber-900 hover:text-amber-950';
    Icon = WifiOff;
    iconClass = 'text-amber-700';
  } else if (cloudSyncStatus === 'syncing') {
    label = 'Sincronizando...';
    statusClass = 'text-blue-700 hover:text-blue-900';
    Icon = RefreshCw;
    iconClass = 'text-blue-600';
    spin = true;
  } else if (cloudSyncStatus === 'synced') {
    label = syncTimeInfo ? `Nuvem · ${syncTimeInfo.shortLabel}` : 'Nuvem salva';
    statusClass = 'text-emerald-800 hover:text-emerald-950';
    Icon = Check;
    iconClass = 'text-emerald-700';
  } else if (cloudSyncStatus === 'conflict') {
    label = 'Conflito na nuvem';
    statusClass = 'text-amber-900 font-semibold hover:text-amber-950';
    Icon = AlertTriangle;
    iconClass = 'text-amber-700';
  } else if (cloudSyncStatus === 'error') {
    label = 'Erro na nuvem';
    statusClass = 'text-red-800 font-semibold hover:text-red-950';
    Icon = AlertTriangle;
    iconClass = 'text-red-700';
  }

  const tooltip = !isOnline
    ? syncTimeInfo
      ? `${cloudUser.username} · Offline · Última sincronização em ${syncTimeInfo.fullLabel}`
      : `${cloudUser.username} · Offline · Alterações salvas localmente`
    : syncTimeInfo
    ? `${cloudUser.username} · v${cloudSyncVersion} · Sincronizado em ${syncTimeInfo.fullLabel}`
    : `${cloudUser.username} · v${cloudSyncVersion}`;

  return (
    <Link
      href="/settings#nuvem"
      title={tooltip}
      aria-label={`Status da sincronização: ${label}${!isOnline ? ' (offline)' : ''}. Abrir ajustes de nuvem.`}
      className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 tabular-nums transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${tokens.progressStrip.metricPill} ${statusClass}`}
    >
      <Icon
        className={`h-3.5 w-3.5 shrink-0 ${iconClass} ${spin ? 'animate-spin' : ''}`}
        aria-hidden="true"
      />
      <span aria-live="polite" className="font-medium">
        {label}
      </span>
      {!isOnline && (
        <span className="rounded bg-amber-100 px-1 py-0.5 text-[10px] font-semibold leading-none text-amber-900 border border-amber-200/80">
          Offline
        </span>
      )}
    </Link>
  );
}
