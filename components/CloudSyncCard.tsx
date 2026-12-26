'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  ChevronDown,
  Cloud,
  CloudDownload,
  CloudUpload,
  Copy,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  LogOut,
  Pencil,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Trash2,
  WifiOff,
  X,
} from 'lucide-react';
import { formatCloudSyncTimestamp } from '@/lib/cloud-sync-state';
import { usePlatinum } from '@/context/PlatinumContext';
import { useAppTheme } from '@/hooks/useAppTheme';
import { CloudSessionInfo } from '@/lib/types';

interface CloudSyncCardProps {
  isOpen: boolean;
  onToggle: () => void;
  compactMode: boolean;
  headerPad: string;
  rowPad: string;
}

type AuthTabMode = 'login' | 'register' | 'recover';
type ConflictChoice = 'use_cloud' | 'use_local' | null;

const AUTH_TABS: { id: AuthTabMode; label: string }[] = [
  { id: 'login', label: 'Entrar' },
  { id: 'register', label: 'Criar conta' },
  { id: 'recover', label: 'Recuperar' },
];

export default function CloudSyncCard({
  isOpen,
  onToggle,
  compactMode,
  headerPad,
  rowPad,
}: CloudSyncCardProps) {
  const {
    isOnline,
    savesByGameId,
    cloudConfigured,
    cloudSessionRestoring,
    cloudRestoreIssue,
    cloudUser,
    cloudSyncStatus,
    cloudSyncVersion,
    cloudLastSyncedAt,
    cloudError,
    cloudConflictData,
    pendingRecoveryCode,
    clearPendingRecoveryCode,
    retryCloudRestore,
    authenticateCloud,
    resolveCloudConflict,
    syncCloudNow,
    pullCloudNow,
    listCloudSessions,
    renameCloudSession,
    revokeCloudSession,
    revokeOtherCloudSessions,
    changeCloudPassword,
    regenerateCloudRecoveryCode,
    deleteCloudAccount,
    signOutCloud,
  } = usePlatinum();

  const { themeId, tokens } = useAppTheme();
  const isVibrant = themeId === 'vibrant';

  const [authMode, setAuthMode] = useState<AuthTabMode>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [recoveryCodeInput, setRecoveryCodeInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [localValidationError, setLocalValidationError] = useState<string | null>(
    null
  );
  const [invalidField, setInvalidField] = useState<
    'username' | 'password' | 'recovery' | null
  >(null);

  const [savedCodeAck, setSavedCodeAck] = useState(false);
  const [codeCopied, setCodeCopied] = useState(false);
  const [pendingConflictChoice, setPendingConflictChoice] =
    useState<ConflictChoice>(null);

  const [sessionsOpen, setSessionsOpen] = useState(false);
  const [sessions, setSessions] = useState<CloudSessionInfo[]>([]);
  const [sessionsLoading, setSessionsLoading] = useState(false);
  const [sessionsError, setSessionsError] = useState<string | null>(null);
  const [sessionsFeedback, setSessionsFeedback] = useState<string | null>(null);
  const [revokingId, setRevokingId] = useState<string | null>(null);
  const [editingSessionId, setEditingSessionId] = useState<string | null>(null);
  const [editingSessionLabel, setEditingSessionLabel] = useState('');
  const [renamingSessionBusy, setRenamingSessionBusy] = useState(false);

  const [securityOpen, setSecurityOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showSecurityPasswords, setShowSecurityPasswords] = useState(false);
  const [securityBusy, setSecurityBusy] = useState(false);
  const [securityError, setSecurityError] = useState<string | null>(null);
  const [securitySuccess, setSecuritySuccess] = useState<string | null>(null);

  const [regenPassword, setRegenPassword] = useState('');
  const [regenBusy, setRegenBusy] = useState(false);
  const [regenError, setRegenError] = useState<string | null>(null);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteConfirmUser, setDeleteConfirmUser] = useState('');
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const isBusy = cloudSyncStatus === 'syncing';

  const localStartedCount = Object.values(savesByGameId).filter(
    (s) => s.journeyStarted
  ).length;
  const cloudStartedCount = cloudConflictData
    ? Object.values(cloudConflictData.saves).filter((s) => s.journeyStarted)
        .length
    : 0;

  const loadSessions = useCallback(async () => {
    setSessionsLoading(true);
    setSessionsError(null);
    const res = await listCloudSessions();
    setSessionsLoading(false);
    if (!res.ok) {
      setSessionsError(res.error ?? 'Erro ao carregar dispositivos.');
      return;
    }
    setSessions(res.sessions);
  }, [listCloudSessions]);

  useEffect(() => {
    if (!isOpen || !cloudUser || !sessionsOpen) return;
    let cancelled = false;
    listCloudSessions().then((res) => {
      if (cancelled) return;
      setSessionsLoading(false);
      if (!res.ok) {
        setSessionsError(res.error ?? 'Erro ao carregar dispositivos.');
        return;
      }
      setSessionsError(null);
      setSessions(res.sessions);
    });
    return () => {
      cancelled = true;
    };
  }, [cloudUser, isOpen, listCloudSessions, sessionsOpen]);

  const resetAuthErrors = () => {
    setLocalValidationError(null);
    setInvalidField(null);
  };

  const handleAuthTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const nextIdx =
      e.key === 'ArrowRight'
        ? (idx + 1) % AUTH_TABS.length
        : (idx - 1 + AUTH_TABS.length) % AUTH_TABS.length;
    setAuthMode(AUTH_TABS[nextIdx].id);
    resetAuthErrors();
    document.getElementById(`cloud-tab-${AUTH_TABS[nextIdx].id}`)?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetAuthErrors();

    const trimmedUser = username.trim();
    if (!/^[a-zA-Z0-9_.-]{3,24}$/.test(trimmedUser)) {
      setLocalValidationError(
        'Use de 3 a 24 caracteres (letras, números, ".", "_" ou "-").'
      );
      setInvalidField('username');
      return;
    }
    if (authMode === 'recover') {
      const compact = recoveryCodeInput
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, '');
      if (!/^PKPL[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{12}$/.test(compact)) {
        setLocalValidationError(
          'Informe o código recebido no cadastro (ex.: PKPL-XXXX-XXXX-XXXX).'
        );
        setInvalidField('recovery');
        return;
      }
    }
    if (password.length < 6) {
      setLocalValidationError('A senha precisa ter pelo menos 6 caracteres.');
      setInvalidField('password');
      return;
    }

    const res = await authenticateCloud(
      authMode,
      trimmedUser,
      password,
      authMode === 'recover' ? recoveryCodeInput : undefined
    );
    if (res.ok) {
      setPassword('');
      setRecoveryCodeInput('');
      setShowPassword(false);
      setSavedCodeAck(false);
      setCodeCopied(false);
    }
  };

  const handleCopyRecoveryCode = async () => {
    if (!pendingRecoveryCode) return;
    try {
      await navigator.clipboard.writeText(pendingRecoveryCode);
      setCodeCopied(true);
      window.setTimeout(() => setCodeCopied(false), 2500);
    } catch {
      setCodeCopied(false);
    }
  };

  const handleDownloadRecoveryCode = () => {
    if (!pendingRecoveryCode) return;
    const text = [
      'Platina Detonada — Código de Recuperação da Nuvem',
      `Usuário: ${cloudUser?.username ?? username.trim()}`,
      `Código: ${pendingRecoveryCode}`,
      `Gerado em: ${new Date().toLocaleString('pt-BR')}`,
      '',
      'Guarde este código em local seguro. Ele é exibido apenas uma vez',
      'e permite redefinir sua senha caso você esqueça o acesso.',
    ].join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `platina-detonada-recuperacao-${(
      cloudUser?.username ?? 'conta'
    ).toLowerCase()}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const startRenameSession = (session: CloudSessionInfo) => {
    setSessionsError(null);
    setSessionsFeedback(null);
    setEditingSessionId(session.id);
    setEditingSessionLabel(session.deviceLabel);
  };

  const cancelRenameSession = () => {
    if (renamingSessionBusy) return;
    setEditingSessionId(null);
    setEditingSessionLabel('');
  };

  const handleRenameSession = async (
    sessionId: string,
    e?: React.FormEvent
  ) => {
    if (e) e.preventDefault();
    const cleaned = editingSessionLabel.replace(/\s+/g, ' ').trim();
    if (cleaned.length < 2 || cleaned.length > 48) {
      setSessionsError('Use um nome entre 2 e 48 caracteres para o dispositivo.');
      return;
    }

    const current = sessions.find((s) => s.id === sessionId);
    if (current && current.deviceLabel === cleaned) {
      setEditingSessionId(null);
      setEditingSessionLabel('');
      return;
    }

    setRenamingSessionBusy(true);
    setSessionsError(null);
    setSessionsFeedback(null);
    const res = await renameCloudSession(sessionId, cleaned);
    setRenamingSessionBusy(false);

    if (!res.ok) {
      setSessionsError(res.error ?? 'Erro ao renomear dispositivo.');
      return;
    }

    const nextLabel = res.deviceLabel ?? cleaned;
    setSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, deviceLabel: nextLabel } : s))
    );
    setEditingSessionId(null);
    setEditingSessionLabel('');
    setSessionsFeedback('Dispositivo renomeado com sucesso.');
  };

  const handleRevokeSession = async (sessionId: string) => {
    if (editingSessionId === sessionId) {
      setEditingSessionId(null);
      setEditingSessionLabel('');
    }
    setRevokingId(sessionId);
    setSessionsError(null);
    setSessionsFeedback(null);
    const res = await revokeCloudSession(sessionId);
    setRevokingId(null);
    if (!res.ok) {
      setSessionsError(res.error ?? 'Erro ao encerrar dispositivo.');
      return;
    }
    setSessions((prev) => prev.filter((s) => s.id !== sessionId));
    setSessionsFeedback('Dispositivo desconectado com sucesso.');
  };

  const handleRevokeOthers = async () => {
    setRevokingId('others');
    setSessionsError(null);
    setSessionsFeedback(null);
    const res = await revokeOtherCloudSessions();
    setRevokingId(null);
    if (!res.ok) {
      setSessionsError(res.error ?? 'Erro ao encerrar outros dispositivos.');
      return;
    }
    setSessions((prev) => prev.filter((s) => s.isCurrent));
    setSessionsFeedback(
      res.revokedCount
        ? `${res.revokedCount} outro(s) dispositivo(s) desconectado(s).`
        : 'Não havia outros dispositivos conectados.'
    );
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setSecurityError(null);
    setSecuritySuccess(null);

    if (currentPassword.length < 6) {
      setSecurityError('Informe sua senha atual.');
      return;
    }
    if (newPassword.length < 6) {
      setSecurityError('A nova senha precisa ter pelo menos 6 caracteres.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setSecurityError('A confirmação da nova senha não coincide.');
      return;
    }
    if (newPassword === currentPassword) {
      setSecurityError('A nova senha precisa ser diferente da atual.');
      return;
    }

    setSecurityBusy(true);
    const res = await changeCloudPassword(currentPassword, newPassword);
    setSecurityBusy(false);

    if (!res.ok) {
      setSecurityError(res.error ?? 'Erro ao alterar a senha.');
      return;
    }

    setCurrentPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
    setShowSecurityPasswords(false);
    setSecuritySuccess(
      res.revokedCount && res.revokedCount > 0
        ? `Senha atualizada. ${res.revokedCount} outra(s) sessão(ões) foram encerradas.`
        : 'Senha atualizada com sucesso.'
    );
    if (sessionsOpen) {
      void loadSessions();
    }
  };

  const handleRegenerateCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegenError(null);
    if (regenPassword.length < 6) {
      setRegenError('Informe sua senha atual para gerar um novo código.');
      return;
    }
    setRegenBusy(true);
    const res = await regenerateCloudRecoveryCode(regenPassword);
    setRegenBusy(false);
    if (!res.ok) {
      setRegenError(res.error ?? 'Erro ao gerar novo código.');
      return;
    }
    setRegenPassword('');
    setSavedCodeAck(false);
    setCodeCopied(false);
  };

  const handleDeleteAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setDeleteError(null);
    if (!cloudUser) return;
    if (deleteConfirmUser.trim().toLowerCase() !== cloudUser.username.toLowerCase()) {
      setDeleteError(`Digite exatamente "${cloudUser.username}" para confirmar.`);
      return;
    }
    if (deletePassword.length < 6) {
      setDeleteError('Informe sua senha atual.');
      return;
    }
    setDeleteBusy(true);
    const res = await deleteCloudAccount(deletePassword, deleteConfirmUser.trim());
    setDeleteBusy(false);
    if (!res.ok) {
      setDeleteError(res.error ?? 'Erro ao excluir conta na nuvem.');
      return;
    }
    setDeletePassword('');
    setDeleteConfirmUser('');
    setDeleteOpen(false);
  };

  const syncTimeInfo = formatCloudSyncTimestamp(cloudLastSyncedAt);
  const startedSavesCount = Object.values(savesByGameId).filter(
    (s) => s?.journeyStarted
  ).length;
  const savesLabel =
    startedSavesCount > 0
      ? `${startedSavesCount} ${startedSavesCount === 1 ? 'save' : 'saves'}`
      : null;

  const formatSessionDate = (iso: string) =>
    new Date(iso).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });

  const versionPart = `v${cloudSyncVersion}`;
  const connectedParts = [cloudUser?.username, versionPart, savesLabel].filter(
    Boolean
  );

  const collapsedSummary = cloudUser
    ? !isOnline
      ? `${connectedParts.join(' · ')} · Offline${syncTimeInfo ? ` (última ${syncTimeInfo.label})` : ''}`
      : cloudSyncStatus === 'conflict'
      ? `${cloudUser.username} · ${versionPart} · Conflito detectado — escolha como mesclar`
      : cloudSyncStatus === 'error'
      ? `${connectedParts.join(' · ')} · Falha na última sincronização`
      : cloudSyncStatus === 'syncing'
      ? `${connectedParts.join(' · ')} · Sincronizando...`
      : syncTimeInfo
      ? `${connectedParts.join(' · ')} · Sincronizado ${syncTimeInfo.label}`
      : `${connectedParts.join(' · ')} · Auto-sync ativo`
    : cloudSessionRestoring
    ? 'Verificando sessão salva...'
    : cloudConfigured === false
    ? 'Opcional · Aguardando URI do MongoDB Atlas no servidor'
    : 'Opcional · Usuário, senha e código de recuperação para sincronizar saves';

  const activeError = localValidationError ?? cloudError;
  const remoteSessionsCount = sessions.filter((s) => !s.isCurrent).length;

  return (
    <section
      id="nuvem"
      className={`${tokens.surfaces.card} overflow-hidden scroll-mt-20`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls="cloud-sync-panel"
        className={`w-full text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-600/70 ${
          isOpen ? tokens.surfaces.headerBand : ''
        } ${headerPad}`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className={tokens.badges.iconWrapBlue} aria-hidden="true">
            <Cloud className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className={tokens.typography.sectionTitle}>
                Sincronização em Nuvem
              </h2>
              <span className={tokens.badges.activeTag}>Opcional</span>
            </div>
            {!isOpen && (
              <p className="mt-0.5 text-xs text-slate-500 truncate tabular-nums">
                {collapsedSummary}
              </p>
            )}
          </div>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          id="cloud-sync-panel"
          className={`border-t ${tokens.surfaces.divider} divide-y`}
        >
          {pendingRecoveryCode && (
            <div
              role="region"
              aria-labelledby="cloud-recovery-heading"
              className={`space-y-3 ${rowPad} bg-amber-50/70`}
            >
              <div className="flex items-start gap-2.5">
                <KeyRound
                  className="h-5 w-5 text-amber-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="min-w-0 space-y-1">
                  <h3
                    id="cloud-recovery-heading"
                    className="text-sm font-bold text-slate-900"
                  >
                    Salve seu código único de recuperação
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-700">
                    Este código é exibido <strong>apenas uma vez</strong> e é o
                    único jeito de recuperar sua senha caso você esqueça o
                    acesso (não pedimos e-mail).
                  </p>
                </div>
              </div>

              <div
                className={`flex flex-wrap items-center justify-between gap-3 p-3.5 ${
                  isVibrant
                    ? 'rounded-xl border-2 border-slate-900 bg-white'
                    : 'rounded-xl border border-amber-300 bg-white'
                }`}
              >
                <code
                  data-testid="recovery-code-value"
                  className="font-mono text-base sm:text-lg font-bold tracking-wider text-slate-900 select-all tabular-nums"
                >
                  {pendingRecoveryCode}
                </code>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCopyRecoveryCode()}
                    className={`inline-flex items-center gap-1.5 min-h-[40px] ${tokens.controls.buttonOutline}`}
                  >
                    {codeCopied ? (
                      <Check
                        className="h-3.5 w-3.5 text-emerald-700"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{codeCopied ? 'Copiado' : 'Copiar'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadRecoveryCode}
                    className={`inline-flex items-center gap-1.5 min-h-[40px] ${tokens.controls.buttonSecondary}`}
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Baixar (.txt)</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <label className="inline-flex items-center gap-2.5 text-xs font-medium text-slate-800 cursor-pointer select-none min-h-[40px]">
                  <input
                    type="checkbox"
                    checked={savedCodeAck}
                    onChange={(e) => setSavedCodeAck(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-400 text-red-600 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70"
                  />
                  <span>Guardei meu código em um lugar seguro</span>
                </label>

                <button
                  type="button"
                  disabled={!savedCodeAck}
                  onClick={() => {
                    setSavedCodeAck(false);
                    clearPendingRecoveryCode();
                  }}
                  className={`min-h-[40px] ${tokens.controls.buttonPrimary}`}
                >
                  Continuar
                </button>
              </div>
            </div>
          )}

          <div className={`space-y-4 ${rowPad}`}>
            <p className={tokens.typography.metaText}>
              Totalmente opcional: você pode usar todo o aplicativo localmente sem
              conta. Se quiser sincronizar seu progresso entre dispositivos,
              entre com usuário e senha (sem e-mail).
            </p>

            {cloudConfigured === false && (
              <div
                role="status"
                className={`rounded-xl p-3.5 flex items-start gap-2.5 text-xs leading-relaxed ${
                  isVibrant
                    ? 'border-2 border-amber-600/60 bg-amber-50/80 text-amber-950'
                    : 'border border-amber-200/80 bg-amber-50/70 text-amber-900'
                }`}
              >
                <AlertTriangle
                  className="h-4 w-4 text-amber-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  O banco MongoDB Atlas ainda não foi conectado neste servidor (
                  <code className="font-mono font-semibold">MONGODB_URI</code>).
                  Seus saves continuam salvos normalmente neste navegador.
                </span>
              </div>
            )}

            {!cloudUser && cloudSessionRestoring ? (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-center gap-2.5 p-3.5 text-xs text-slate-600 ${tokens.surfaces.cardMuted}`}
              >
                <RefreshCw
                  className="h-3.5 w-3.5 animate-spin text-blue-600 shrink-0"
                  aria-hidden="true"
                />
                <span>Verificando sessão salva neste navegador...</span>
              </div>
            ) : !cloudUser ? (
              <div className="space-y-4">
                {cloudRestoreIssue && (
                  <div
                    role="status"
                    className={`rounded-xl p-3.5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between text-xs leading-relaxed ${
                      cloudRestoreIssue.reason === 'transient'
                        ? isVibrant
                          ? 'border-2 border-amber-600/70 bg-amber-50/80 text-amber-950'
                          : 'border border-amber-200 bg-amber-50/70 text-amber-900'
                        : isVibrant
                        ? 'border-2 border-slate-300 bg-slate-50 text-slate-800'
                        : 'border border-slate-200 bg-slate-50/80 text-slate-700'
                    }`}
                  >
                    <span className="inline-flex items-start gap-2 min-w-0">
                      <AlertTriangle
                        className={`h-4 w-4 shrink-0 mt-0.5 ${
                          cloudRestoreIssue.reason === 'transient'
                            ? 'text-amber-600'
                            : 'text-slate-500'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{cloudRestoreIssue.message}</span>
                    </span>
                    {(cloudRestoreIssue.reason === 'transient' ||
                      cloudRestoreIssue.reason === 'forbidden') && (
                      <button
                        type="button"
                        onClick={() => void retryCloudRestore()}
                        className={`inline-flex items-center justify-center gap-1.5 shrink-0 self-start sm:self-auto min-h-[36px] ${tokens.controls.buttonOutline}`}
                      >
                        <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Tentar reconectar</span>
                      </button>
                    )}
                  </div>
                )}

                <div
                  role="tablist"
                  aria-label="Opções de acesso à sincronização em nuvem"
                  className={`${tokens.controls.segmentedTrack} max-w-full flex-wrap`}
                >
                  {AUTH_TABS.map((tab, idx) => {
                    const active = authMode === tab.id;
                    return (
                      <button
                        key={tab.id}
                        id={`cloud-tab-${tab.id}`}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-controls={`cloud-tabpanel-${tab.id}`}
                        tabIndex={active ? 0 : -1}
                        onKeyDown={(e) => handleAuthTabKeyDown(e, idx)}
                        onClick={() => {
                          setAuthMode(tab.id);
                          resetAuthErrors();
                        }}
                        className={`min-h-[38px] rounded-full border border-transparent px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                          active
                            ? tokens.controls.segmentedActive
                            : tokens.controls.segmentedInactive
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <form
                  id={`cloud-tabpanel-${authMode}`}
                  role="tabpanel"
                  aria-labelledby={`cloud-tab-${authMode}`}
                  onSubmit={handleSubmit}
                  noValidate
                  className="grid grid-cols-1 gap-3.5 sm:grid-cols-2"
                >
                  <div>
                    <label
                      htmlFor="cloud-username"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Nome de usuário
                    </label>
                    <input
                      id="cloud-username"
                      type="text"
                      autoComplete="username"
                      value={username}
                      onChange={(e) => {
                        setUsername(e.target.value);
                        if (invalidField === 'username') resetAuthErrors();
                      }}
                      placeholder="Ex: AshKanto"
                      disabled={isBusy || cloudConfigured === false}
                      aria-invalid={invalidField === 'username'}
                      aria-describedby="cloud-username-hint"
                      className={`${tokens.controls.input} min-h-[44px] sm:min-h-[40px]`}
                    />
                    <p
                      id="cloud-username-hint"
                      className="mt-1 text-[11px] text-slate-500"
                    >
                      3 a 24 caracteres (letras, números, &ldquo;.&rdquo;, &ldquo;_&rdquo; ou &ldquo;-&rdquo;).
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="cloud-password"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {authMode === 'recover' ? 'Nova senha' : 'Senha'}
                    </label>
                    <div className="relative">
                      <input
                        id="cloud-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete={
                          authMode === 'login'
                            ? 'current-password'
                            : 'new-password'
                        }
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (invalidField === 'password') resetAuthErrors();
                        }}
                        placeholder="Mínimo 6 caracteres"
                        disabled={isBusy || cloudConfigured === false}
                        aria-invalid={invalidField === 'password'}
                        aria-describedby="cloud-password-hint"
                        className={`${tokens.controls.input} min-h-[44px] sm:min-h-[40px] pr-11`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Ocultar senha' : 'Ver senha'}
                        aria-pressed={showPassword}
                        disabled={isBusy || cloudConfigured === false}
                        className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:text-slate-800 disabled:opacity-50 transition-colors select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    <p
                      id="cloud-password-hint"
                      className="mt-1 text-[11px] text-slate-500"
                    >
                      Entre 6 e 72 caracteres.
                    </p>
                  </div>

                  {authMode === 'recover' && (
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="cloud-recovery-code"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Código de recuperação
                      </label>
                      <input
                        id="cloud-recovery-code"
                        type="text"
                        autoComplete="off"
                        spellCheck={false}
                        value={recoveryCodeInput}
                        onChange={(e) => {
                          setRecoveryCodeInput(e.target.value);
                          if (invalidField === 'recovery') resetAuthErrors();
                        }}
                        placeholder="PKPL-XXXX-XXXX-XXXX"
                        disabled={isBusy || cloudConfigured === false}
                        aria-invalid={invalidField === 'recovery'}
                        aria-describedby="cloud-recovery-hint"
                        className={`${tokens.controls.input} min-h-[44px] sm:min-h-[40px] font-mono tracking-wide uppercase`}
                      />
                      <p
                        id="cloud-recovery-hint"
                        className="mt-1 text-[11px] text-slate-500"
                      >
                        Ao redefinir a senha, todas as sessões anteriores serão
                        encerradas e um novo código será gerado.
                      </p>
                    </div>
                  )}

                  <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-2 pt-0.5">
                    <button
                      type="submit"
                      disabled={isBusy || cloudConfigured === false}
                      className={`inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[40px] ${tokens.controls.buttonPrimary}`}
                    >
                      {isBusy ? (
                        <RefreshCw
                          className="h-3.5 w-3.5 animate-spin"
                          aria-hidden="true"
                        />
                      ) : authMode === 'recover' ? (
                        <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {isBusy
                          ? 'Processando...'
                          : authMode === 'login'
                          ? 'Entrar e sincronizar'
                          : authMode === 'register'
                          ? 'Criar conta na nuvem'
                          : 'Redefinir senha e entrar'}
                      </span>
                    </button>
                  </div>
                </form>

                {activeError && (
                  <p
                    role="alert"
                    className="inline-flex items-start gap-2 text-xs font-medium text-red-700"
                  >
                    <AlertTriangle
                      className="h-4 w-4 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{activeError}</span>
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div
                  className={`flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ${
                    compactMode ? 'p-3' : 'p-3.5'
                  } ${tokens.surfaces.cardMuted}`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900">
                      Conectado como{' '}
                      <span className="font-mono text-blue-700">
                        {cloudUser.username}
                      </span>
                    </p>
                    <p
                      role="status"
                      aria-live="polite"
                      title={
                        syncTimeInfo
                          ? `Última sincronização em ${syncTimeInfo.fullLabel}`
                          : undefined
                      }
                      className="mt-0.5 text-[11px] text-slate-600 tabular-nums"
                    >
                      {!isOnline ? (
                        <>
                          <span>
                            {syncTimeInfo
                              ? `${[versionPart, savesLabel].filter(Boolean).join(' · ')} · Sincronizado ${syncTimeInfo.label}`
                              : `${[versionPart, savesLabel].filter(Boolean).join(' · ')} · Alterações salvas localmente`}
                          </span>
                          <span className="ml-1.5 inline-flex items-center gap-1 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold leading-none text-amber-900 border border-amber-200 align-middle">
                            <WifiOff className="h-2.5 w-2.5" aria-hidden="true" />
                            Offline
                          </span>
                        </>
                      ) : cloudSyncStatus === 'syncing'
                        ? `${[versionPart, savesLabel].filter(Boolean).join(' · ')} · Sincronizando alterações com o MongoDB Atlas...`
                        : cloudSyncStatus === 'conflict'
                        ? `${[versionPart, savesLabel].filter(Boolean).join(' · ')} · Conflito detectado · Auto-sync pausado até sua escolha.`
                        : cloudSyncStatus === 'error'
                        ? `${[versionPart, savesLabel].filter(Boolean).join(' · ')} · Falha na última sincronização${syncTimeInfo ? ` (última ${syncTimeInfo.label})` : ''}`
                        : syncTimeInfo
                        ? `${[versionPart, savesLabel].filter(Boolean).join(' · ')} · Sincronizado ${syncTimeInfo.label}`
                        : `${[versionPart, savesLabel].filter(Boolean).join(' · ')} · Sincronização e mesclagem automática ativas`}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={signOutCloud}
                    className={`inline-flex items-center justify-center gap-1.5 self-start sm:self-auto shrink-0 min-h-[40px] ${tokens.controls.buttonOutline}`}
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Desconectar</span>
                  </button>
                </div>

                {cloudSyncStatus === 'conflict' && cloudConflictData ? (
                  <div
                    role="alert"
                    className={`rounded-xl p-4 space-y-3 ${
                      isVibrant
                        ? 'border-2 border-amber-600 bg-amber-50/70'
                        : 'border border-amber-200 bg-amber-50/60'
                    }`}
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-slate-900 inline-flex items-center gap-1.5">
                        <AlertTriangle
                          className="h-4 w-4 text-amber-700 shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          Progresso diferente neste navegador e na nuvem (v
                          {cloudConflictData.syncVersion})
                        </span>
                      </p>
                      <p className="text-xs text-slate-700 leading-relaxed tabular-nums">
                        Este dispositivo possui {localStartedCount}{' '}
                        {localStartedCount === 1
                          ? 'jogo iniciado'
                          : 'jogos iniciados'}
                        , e a nuvem possui {cloudStartedCount}{' '}
                        {cloudStartedCount === 1
                          ? 'jogo iniciado'
                          : 'jogos iniciados'}
                        . Escolha como continuar:
                      </p>
                    </div>

                    {!pendingConflictChoice ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void resolveCloudConflict('merge')}
                          className={`min-h-[40px] ${tokens.controls.buttonPrimary}`}
                        >
                          Mesclar os dois (recomendado)
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setPendingConflictChoice('use_cloud')}
                          className={`min-h-[40px] ${tokens.controls.buttonOutline}`}
                        >
                          Usar dados da nuvem
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setPendingConflictChoice('use_local')}
                          className={`min-h-[40px] ${tokens.controls.buttonOutline}`}
                        >
                          Enviar dados deste navegador
                        </button>
                      </div>
                    ) : (
                      <div className="rounded-lg border border-amber-300 bg-white p-3 space-y-2.5">
                        <p className="text-xs font-medium text-slate-800">
                          {pendingConflictChoice === 'use_cloud'
                            ? 'Confirmar: os saves locais deste navegador serão substituídos pela versão da nuvem.'
                            : 'Confirmar: o progresso salvo na nuvem será substituído pelos saves deste navegador.'}
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => {
                              const choice = pendingConflictChoice;
                              setPendingConflictChoice(null);
                              void resolveCloudConflict(choice);
                            }}
                            className={`min-h-[38px] ${tokens.controls.buttonDanger}`}
                          >
                            Confirmar substituição
                          </button>
                          <button
                            type="button"
                            onClick={() => setPendingConflictChoice(null)}
                            className="min-h-[38px] rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            Cancelar
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => void syncCloudNow()}
                      className={`inline-flex items-center gap-2 min-h-[40px] ${tokens.controls.buttonSecondary}`}
                    >
                      {isBusy ? (
                        <RefreshCw
                          className="h-3.5 w-3.5 animate-spin"
                          aria-hidden="true"
                        />
                      ) : cloudSyncStatus === 'synced' ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <CloudUpload className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {isBusy
                          ? 'Sincronizando...'
                          : cloudSyncStatus === 'error' && isOnline
                          ? 'Tentar novamente'
                          : 'Enviar para nuvem'}
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => void pullCloudNow()}
                      className={`inline-flex items-center gap-2 min-h-[40px] ${tokens.controls.buttonOutline}`}
                    >
                      <CloudDownload
                        className="h-3.5 w-3.5 text-slate-600"
                        aria-hidden="true"
                      />
                      <span>Baixar da nuvem</span>
                    </button>
                  </div>
                )}

                {!isOnline && (
                  <p
                    role="status"
                    className={`inline-flex items-start gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
                      isVibrant
                        ? 'border-2 border-amber-600 bg-amber-50 text-amber-950'
                        : 'border border-amber-200 bg-amber-50 text-amber-900'
                    }`}
                  >
                    <WifiOff
                      className="h-4 w-4 shrink-0 mt-0.5 text-amber-700"
                      aria-hidden="true"
                    />
                    <span>
                      Você está offline. Suas alterações estão salvas neste
                      dispositivo e serão sincronizadas quando a conexão voltar.
                    </span>
                  </p>
                )}

                {(isOnline ? activeError : localValidationError) &&
                  cloudSyncStatus !== 'conflict' && (
                    <p
                      role="alert"
                      className="inline-flex items-start gap-2 text-xs font-medium text-red-700"
                    >
                      <AlertTriangle
                        className="h-4 w-4 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        {isOnline ? activeError : localValidationError}
                      </span>
                    </p>
                  )}
              </div>
            )}
          </div>

          {cloudUser && (
            <>
              <div className={rowPad}>
                <button
                  type="button"
                  onClick={() => {
                    const next = !sessionsOpen;
                    if (next) {
                      setSessionsLoading(true);
                      setSessionsError(null);
                    }
                    setSessionsOpen(next);
                  }}
                  aria-expanded={sessionsOpen}
                  aria-controls="cloud-sessions-panel"
                  className="w-full flex items-center justify-between gap-3 text-left rounded-lg py-1 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1"
                >
                  <span className="inline-flex items-center gap-2.5 text-xs font-semibold text-slate-800">
                    <Smartphone
                      className="h-4 w-4 text-slate-500 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Dispositivos ativos</span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                      sessionsOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {sessionsOpen && (
                  <div id="cloud-sessions-panel" className="mt-3 space-y-3">
                    {sessionsLoading ? (
                      <p
                        role="status"
                        aria-live="polite"
                        className="inline-flex items-center gap-2 text-xs text-slate-500"
                      >
                        <RefreshCw
                          className="h-3.5 w-3.5 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Carregando dispositivos conectados...</span>
                      </p>
                    ) : sessions.length === 0 ? (
                      <p className="text-xs text-slate-500">
                        Nenhuma sessão ativa encontrada.
                      </p>
                    ) : (
                      <ul className="divide-y divide-slate-100">
                        {sessions.map((session) => {
                          const isEditing = editingSessionId === session.id;
                          return (
                            <li
                              key={session.id}
                              className="flex flex-col gap-2 py-2.5 sm:flex-row sm:items-center sm:justify-between"
                            >
                              <div className="min-w-0 flex-1">
                                {isEditing ? (
                                  <form
                                    onSubmit={(e) =>
                                      void handleRenameSession(session.id, e)
                                    }
                                    className="flex flex-wrap items-center gap-2"
                                  >
                                    <input
                                      type="text"
                                      value={editingSessionLabel}
                                      onChange={(e) =>
                                        setEditingSessionLabel(e.target.value)
                                      }
                                      onKeyDown={(e) => {
                                        if (e.key === 'Escape') {
                                          e.preventDefault();
                                          cancelRenameSession();
                                        }
                                      }}
                                      maxLength={48}
                                      autoFocus
                                      disabled={renamingSessionBusy}
                                      aria-label="Nome do dispositivo"
                                      placeholder="Ex: PC de Casa, Celular..."
                                      className={`${tokens.controls.input} min-h-[34px] max-w-xs py-1 text-xs`}
                                    />
                                    <button
                                      type="submit"
                                      disabled={renamingSessionBusy}
                                      className={`inline-flex items-center gap-1 min-h-[34px] ${tokens.controls.buttonSecondary}`}
                                    >
                                      <Check
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                      />
                                      <span>
                                        {renamingSessionBusy
                                          ? 'Salvando...'
                                          : 'Salvar'}
                                      </span>
                                    </button>
                                    <button
                                      type="button"
                                      disabled={renamingSessionBusy}
                                      onClick={cancelRenameSession}
                                      aria-label="Cancelar renomeação"
                                      className="inline-flex items-center gap-1 min-h-[34px] rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                                    >
                                      <X
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                      />
                                      <span>Cancelar</span>
                                    </button>
                                  </form>
                                ) : (
                                  <>
                                    <p className="text-xs font-semibold text-slate-900 truncate">
                                      {session.deviceLabel}
                                      {session.isCurrent && (
                                        <span className="ml-2 font-normal text-emerald-700">
                                          · Este dispositivo
                                        </span>
                                      )}
                                    </p>
                                    <p className="text-[11px] text-slate-500 tabular-nums">
                                      Último uso:{' '}
                                      {formatSessionDate(session.lastUsedAt)} ·
                                      Criado em:{' '}
                                      {formatSessionDate(session.createdAt)}
                                    </p>
                                  </>
                                )}
                              </div>

                              {!isEditing && (
                                <div className="flex items-center gap-1.5 shrink-0">
                                  <button
                                    type="button"
                                    disabled={
                                      revokingId !== null || renamingSessionBusy
                                    }
                                    onClick={() => startRenameSession(session)}
                                    aria-label={`Renomear ${session.deviceLabel}`}
                                    className="inline-flex items-center gap-1 min-h-[34px] rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition-colors"
                                  >
                                    <Pencil
                                      className="h-3 w-3 text-slate-500"
                                      aria-hidden="true"
                                    />
                                    <span>Renomear</span>
                                  </button>
                                  <button
                                    type="button"
                                    disabled={
                                      revokingId !== null || renamingSessionBusy
                                    }
                                    onClick={() =>
                                      void handleRevokeSession(session.id)
                                    }
                                    className="min-h-[34px] rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-red-50 hover:text-red-700 hover:border-red-200 disabled:opacity-50 transition-colors"
                                  >
                                    {revokingId === session.id
                                      ? 'Encerrando...'
                                      : session.isCurrent
                                      ? 'Sair'
                                      : 'Desconectar'}
                                  </button>
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    )}

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        disabled={sessionsLoading || revokingId !== null}
                        onClick={() => void loadSessions()}
                        className="min-h-[36px] inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                      >
                        <RefreshCw className="h-3 w-3" aria-hidden="true" />
                        <span>Atualizar lista</span>
                      </button>
                      {remoteSessionsCount > 0 && (
                        <button
                          type="button"
                          disabled={revokingId !== null}
                          onClick={() => void handleRevokeOthers()}
                          className="min-h-[36px] rounded-lg border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                        >
                          {revokingId === 'others'
                            ? 'Encerrando...'
                            : 'Encerrar outros dispositivos'}
                        </button>
                      )}
                    </div>

                    {sessionsFeedback && (
                      <p
                        role="status"
                        aria-live="polite"
                        className="text-xs font-medium text-emerald-700"
                      >
                        {sessionsFeedback}
                      </p>
                    )}
                    {sessionsError && (
                      <p role="alert" className="text-xs font-medium text-red-700">
                        {sessionsError}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className={rowPad}>
                <button
                  type="button"
                  onClick={() => setSecurityOpen((prev) => !prev)}
                  aria-expanded={securityOpen}
                  aria-controls="cloud-security-panel"
                  className="w-full flex items-center justify-between gap-3 text-left rounded-lg py-1 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1"
                >
                  <span className="inline-flex items-center gap-2.5 text-xs font-semibold text-slate-800">
                    <ShieldCheck
                      className="h-4 w-4 text-slate-500 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Segurança da conta (senha e código)</span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                      securityOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {securityOpen && (
                  <div id="cloud-security-panel" className="mt-4 space-y-5">
                    <form
                      onSubmit={handlePasswordChange}
                      className="space-y-3"
                      noValidate
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xs font-bold text-slate-900">
                          Alterar senha
                        </h3>
                        <button
                          type="button"
                          onClick={() =>
                            setShowSecurityPasswords((prev) => !prev)
                          }
                          aria-pressed={showSecurityPasswords}
                          className="text-[11px] font-semibold text-slate-600 hover:text-slate-900 underline underline-offset-2"
                        >
                          {showSecurityPasswords
                            ? 'Ocultar senhas'
                            : 'Mostrar senhas'}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div>
                          <label
                            htmlFor="cloud-current-password"
                            className="block text-[11px] font-semibold text-slate-700 mb-1"
                          >
                            Senha atual
                          </label>
                          <input
                            id="cloud-current-password"
                            type={showSecurityPasswords ? 'text' : 'password'}
                            autoComplete="current-password"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            className={`${tokens.controls.input} min-h-[40px]`}
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="cloud-new-password"
                            className="block text-[11px] font-semibold text-slate-700 mb-1"
                          >
                            Nova senha
                          </label>
                          <input
                            id="cloud-new-password"
                            type={showSecurityPasswords ? 'text' : 'password'}
                            autoComplete="new-password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Mín. 6 caracteres"
                            className={`${tokens.controls.input} min-h-[40px]`}
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="cloud-confirm-password"
                            className="block text-[11px] font-semibold text-slate-700 mb-1"
                          >
                            Confirmar nova senha
                          </label>
                          <input
                            id="cloud-confirm-password"
                            type={showSecurityPasswords ? 'text' : 'password'}
                            autoComplete="new-password"
                            value={confirmNewPassword}
                            onChange={(e) =>
                              setConfirmNewPassword(e.target.value)
                            }
                            className={`${tokens.controls.input} min-h-[40px]`}
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={securityBusy}
                        className={`min-h-[40px] ${tokens.controls.buttonSecondary}`}
                      >
                        {securityBusy ? 'Salvando...' : 'Atualizar senha'}
                      </button>

                      {securitySuccess && (
                        <p
                          role="status"
                          aria-live="polite"
                          className="text-xs font-medium text-emerald-700"
                        >
                          {securitySuccess}
                        </p>
                      )}
                      {securityError && (
                        <p
                          role="alert"
                          className="text-xs font-medium text-red-700"
                        >
                          {securityError}
                        </p>
                      )}
                    </form>

                    <div className="border-t border-slate-100 pt-4">
                      <form
                        onSubmit={handleRegenerateCode}
                        className="space-y-2.5"
                        noValidate
                      >
                        <div>
                          <h3 className="text-xs font-bold text-slate-900">
                            Gerar novo código de recuperação
                          </h3>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            Invalida imediatamente o código anterior e gera um
                            novo código único.
                          </p>
                        </div>
                        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-end">
                          <div className="flex-1">
                            <label
                              htmlFor="cloud-regen-password"
                              className="block text-[11px] font-semibold text-slate-700 mb-1"
                            >
                              Confirme sua senha atual
                            </label>
                            <input
                              id="cloud-regen-password"
                              type="password"
                              autoComplete="current-password"
                              value={regenPassword}
                              onChange={(e) => setRegenPassword(e.target.value)}
                              className={`${tokens.controls.input} min-h-[40px]`}
                            />
                          </div>
                          <button
                            type="submit"
                            disabled={regenBusy}
                            className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] shrink-0 ${tokens.controls.buttonOutline}`}
                          >
                            <KeyRound
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>
                              {regenBusy ? 'Gerando...' : 'Gerar novo código'}
                            </span>
                          </button>
                        </div>
                        {regenError && (
                          <p
                            role="alert"
                            className="text-xs font-medium text-red-700"
                          >
                            {regenError}
                          </p>
                        )}
                      </form>
                    </div>
                  </div>
                )}
              </div>

              <div className={rowPad}>
                <button
                  type="button"
                  onClick={() => setDeleteOpen((prev) => !prev)}
                  aria-expanded={deleteOpen}
                  aria-controls="cloud-delete-panel"
                  className="w-full flex items-center justify-between gap-3 text-left rounded-lg py-1 select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1"
                >
                  <span className="inline-flex items-center gap-2.5 text-xs font-semibold text-red-700">
                    <Trash2
                      className="h-4 w-4 text-red-600 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Excluir conta na nuvem</span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-red-400 transition-transform duration-200 ${
                      deleteOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {deleteOpen && (
                  <form
                    id="cloud-delete-panel"
                    onSubmit={handleDeleteAccount}
                    noValidate
                    className="mt-3 space-y-3"
                  >
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Remove permanentemente sua conta, sessões e cópia na nuvem.
                      Seus saves locais neste navegador{' '}
                      <strong>não serão apagados</strong>.
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="cloud-delete-user"
                          className="block text-[11px] font-semibold text-slate-700 mb-1"
                        >
                          Digite{' '}
                          <span className="font-mono text-slate-900">
                            {cloudUser.username}
                          </span>{' '}
                          para confirmar
                        </label>
                        <input
                          id="cloud-delete-user"
                          type="text"
                          autoComplete="off"
                          value={deleteConfirmUser}
                          onChange={(e) => setDeleteConfirmUser(e.target.value)}
                          className={`${tokens.controls.input} min-h-[40px]`}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="cloud-delete-password"
                          className="block text-[11px] font-semibold text-slate-700 mb-1"
                        >
                          Senha atual
                        </label>
                        <input
                          id="cloud-delete-password"
                          type="password"
                          autoComplete="current-password"
                          value={deletePassword}
                          onChange={(e) => setDeletePassword(e.target.value)}
                          className={`${tokens.controls.input} min-h-[40px]`}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={deleteBusy}
                      className={`min-h-[40px] ${tokens.controls.buttonDanger}`}
                    >
                      {deleteBusy
                        ? 'Excluindo...'
                        : 'Excluir permanentemente na nuvem'}
                    </button>

                    {deleteError && (
                      <p
                        role="alert"
                        className="text-xs font-medium text-red-700"
                      >
                        {deleteError}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}
