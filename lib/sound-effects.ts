'use client';

let sharedAudioCtx: AudioContext | null = null;
let lifecycleListenersBound = false;
let lastKnownCtxTime = -1;
let lastKnownWallTime = 0;
let ctxCreatedWallTime = 0;
let ctxNeedsReset = false;
let soundMuted = false;

export function setSoundEffectsMuted(muted: boolean): void {
  soundMuted = Boolean(muted);
  if (soundMuted) {
    disposeAudioContext(sharedAudioCtx);
  }
}

interface ChiptuneNote {
  frequency: number;
  startOffset: number;
  duration: number;
  gain?: number;
  wave?: OscillatorType;
  endFrequency?: number;
}

interface SoundPreset {
  key: string;
  notes: ChiptuneNote[];
  filterCutoff: number;
}

interface AudioSessionLike {
  type: 'auto' | 'playback' | 'transient' | 'transient-solo' | 'ambient' | 'play-and-record';
}

function getNavigatorAudioSession(): AudioSessionLike | null {
  if (typeof navigator === 'undefined') return null;
  const nav = navigator as Navigator & { audioSession?: AudioSessionLike };
  return nav.audioSession ?? null;
}

/**
 * Keeps audio in the 'ambient' session so the iPhone Ring/Silent switch
 * is strictly respected and background music continues uninterrupted.
 */
function ensureAmbientAudioSession(): void {
  try {
    const session = getNavigatorAudioSession();
    if (session && session.type !== 'ambient') {
      session.type = 'ambient';
    }
  } catch {
    // Ignore unsupported audioSession configurations
  }
}

function getAudioContextCtor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  return (
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext ||
    null
  );
}

function nowMs(): number {
  return typeof performance !== 'undefined' ? performance.now() : Date.now();
}

function resetTracking(): void {
  lastKnownCtxTime = -1;
  lastKnownWallTime = 0;
  ctxCreatedWallTime = nowMs();
  ctxNeedsReset = false;
}

function recordCtxTime(ctx: AudioContext): void {
  lastKnownCtxTime = ctx.currentTime;
  lastKnownWallTime = nowMs();
}

function isCtxFrozen(ctx: AudioContext): boolean {
  if (ctx.state !== 'running') return false;
  if (lastKnownCtxTime < 0) return false;
  const elapsedWall = nowMs() - lastKnownWallTime;
  const ageSinceCreate = nowMs() - ctxCreatedWallTime;
  return ageSinceCreate > 400 && elapsedWall > 400 && ctx.currentTime === lastKnownCtxTime;
}

function disposeAudioContext(ctx: AudioContext | null): void {
  if (!ctx) return;
  if (sharedAudioCtx === ctx) {
    sharedAudioCtx = null;
  }
  resetTracking();
  try {
    if (ctx.state !== 'closed') {
      const closePromise = ctx.close();
      if (closePromise && typeof closePromise.catch === 'function') {
        closePromise.catch(() => {
          // Ignore close errors during teardown
        });
      }
    }
  } catch {
    // Ignore close errors
  }
}

function unlockSilentBuffer(ctx: AudioContext): void {
  try {
    const buffer = ctx.createBuffer(1, 1, ctx.sampleRate || 22050);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start(0);
  } catch {
    // Ignore unlock failures cleanly
  }
}

function resumeContextQuietly(ctx: AudioContext): void {
  try {
    const p = ctx.resume();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        if (ctx.state === 'running') {
          recordCtxTime(ctx);
        }
      }).catch(() => {
        // Ignore resume rejections outside a direct gesture
      });
    }
  } catch {
    // Ignore resume errors
  }
}

function handleForegroundRestore(): void {
  if (soundMuted) return;
  const ctx = sharedAudioCtx;
  if (!ctx) return;
  if (ctx.state === 'closed') {
    disposeAudioContext(ctx);
    return;
  }
  if ((ctx.state as string) === 'interrupted') {
    // In iOS standalone PWAs, an interrupted context often recovers only on
    // the next gesture or when recreated.
    ctxNeedsReset = true;
    return;
  }
  if (ctx.state === 'suspended') {
    resumeContextQuietly(ctx);
  }
}

function handlePageHide(): void {
  if (!sharedAudioCtx) return;
  ctxNeedsReset = (sharedAudioCtx.state as string) === 'interrupted';
}

function handleGestureUnlock(): void {
  if (soundMuted) return;
  const ctx = sharedAudioCtx;
  if (!ctx || ctx.state === 'running') return;
  ensureAmbientAudioSession();
  if (ctx.state === 'closed' || ctxNeedsReset) {
    return;
  }
  unlockSilentBuffer(ctx);
  resumeContextQuietly(ctx);
}

function bindLifecycleListeners(): void {
  if (lifecycleListenersBound || typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }
  lifecycleListenersBound = true;

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      handleForegroundRestore();
    } else {
      handlePageHide();
    }
  });
  window.addEventListener('pageshow', handleForegroundRestore);
  window.addEventListener('pagehide', handlePageHide);

  // Wake up an existing suspended context early on tap in iOS standalone PWAs
  window.addEventListener('touchend', handleGestureUnlock, { capture: true, passive: true });
  window.addEventListener('pointerup', handleGestureUnlock, { capture: true, passive: true });
}

function getOrCreateAudioContext(forceRecreate = false): AudioContext | null {
  if (typeof window === 'undefined') return null;

  bindLifecycleListeners();

  try {
    const AudioCtx = getAudioContextCtor();
    if (!AudioCtx) return null;

    if (
      forceRecreate ||
      !sharedAudioCtx ||
      sharedAudioCtx.state === 'closed' ||
      ctxNeedsReset ||
      isCtxFrozen(sharedAudioCtx)
    ) {
      disposeAudioContext(sharedAudioCtx);
      sharedAudioCtx = new AudioCtx();
      resetTracking();
    }

    return sharedAudioCtx;
  } catch {
    return null;
  }
}

function scheduleNotes(
  ctx: AudioContext,
  notes: ChiptuneNote[],
  filterCutoff: number
): void {
  const now = ctx.currentTime + 0.005;
  recordCtxTime(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(filterCutoff, now);
  filter.Q.setValueAtTime(0.6, now);
  filter.connect(ctx.destination);

  for (const note of notes) {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    const start = now + note.startOffset;
    const end = start + note.duration;
    const peakGain = note.gain ?? 0.09;

    osc.type = note.wave ?? 'square';
    osc.frequency.setValueAtTime(note.frequency, start);
    if (note.endFrequency && note.endFrequency !== note.frequency) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(40, note.endFrequency),
        end
      );
    }

    // Soft attack and exponential decay keep the 8-bit timbre subtle & click-free
    env.gain.setValueAtTime(0.0001, start);
    env.gain.linearRampToValueAtTime(peakGain, start + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, end);

    osc.connect(env);
    env.connect(filter);

    osc.start(start);
    osc.stop(end + 0.015);
  }
}

function playPreset(preset: SoundPreset, allowRecreate = true): void {
  if (typeof window === 'undefined' || soundMuted) return;

  // Always use Web Audio with 'ambient' session so the hardware Ring/Silent
  // switch on iPhone is respected (HTMLAudioElement would bypass it).
  ensureAmbientAudioSession();

  let ctx = getOrCreateAudioContext(!allowRecreate);
  if (!ctx) return;

  if (allowRecreate && (ctx.state as string) === 'interrupted') {
    ctx = getOrCreateAudioContext(true);
    if (!ctx) return;
  }

  const retryWithFreshContext = () => {
    if (!allowRecreate || soundMuted) return;
    playPreset(preset, false);
  };

  try {
    if (ctx.state === 'running') {
      if (!soundMuted) {
        scheduleNotes(ctx, preset.notes, preset.filterCutoff);
      }
      return;
    }

    // Wake up iOS WebKit ('suspended' or 'interrupted') inside the user gesture
    unlockSilentBuffer(ctx);
    const resumePromise = ctx.resume();
    if (resumePromise && typeof resumePromise.then === 'function') {
      resumePromise
        .then(() => {
          if (soundMuted) return;
          if (ctx.state === 'running') {
            scheduleNotes(ctx, preset.notes, preset.filterCutoff);
          } else {
            retryWithFreshContext();
          }
        })
        .catch(() => {
          retryWithFreshContext();
        });
    } else if (!soundMuted) {
      scheduleNotes(ctx, preset.notes, preset.filterCutoff);
    }
  } catch {
    retryWithFreshContext();
  }
}

const STEP_COMPLETE_PRESET: SoundPreset = {
  key: 'step-complete',
  filterCutoff: 2900,
  notes: [
    {
      frequency: 987.77, // B5
      startOffset: 0,
      duration: 0.055,
      gain: 0.085,
      wave: 'square',
    },
    {
      frequency: 1318.51, // E6
      startOffset: 0.052,
      duration: 0.115,
      gain: 0.105,
      wave: 'triangle',
    },
  ],
};

const CATCH_PRESET: SoundPreset = {
  key: 'catch',
  filterCutoff: 3100,
  notes: [
    {
      frequency: 523.25, // C5
      endFrequency: 392.0, // G4
      startOffset: 0,
      duration: 0.038,
      gain: 0.07,
      wave: 'triangle',
    },
    {
      frequency: 783.99, // G5
      startOffset: 0.055,
      duration: 0.065,
      gain: 0.08,
      wave: 'square',
    },
    {
      frequency: 987.77, // B5
      startOffset: 0.115,
      duration: 0.065,
      gain: 0.08,
      wave: 'square',
    },
    {
      frequency: 1174.66, // D6
      startOffset: 0.175,
      duration: 0.155,
      gain: 0.11,
      wave: 'triangle',
    },
  ],
};

const EVOLVE_PRESET: SoundPreset = {
  key: 'evolve',
  filterCutoff: 3400,
  notes: [
    {
      frequency: 783.99, // G5
      startOffset: 0,
      duration: 0.05,
      gain: 0.075,
      wave: 'triangle',
    },
    {
      frequency: 1046.5, // C6
      startOffset: 0.05,
      duration: 0.05,
      gain: 0.08,
      wave: 'square',
    },
    {
      frequency: 1318.51, // E6
      startOffset: 0.1,
      duration: 0.055,
      gain: 0.08,
      wave: 'square',
    },
    {
      frequency: 1567.98, // G6
      startOffset: 0.155,
      duration: 0.165,
      gain: 0.105,
      wave: 'triangle',
    },
  ],
};

const UNCHECK_PRESET: SoundPreset = {
  key: 'uncheck',
  filterCutoff: 2000,
  notes: [
    {
      frequency: 587.33, // D5
      endFrequency: 392.0, // G4
      startOffset: 0,
      duration: 0.065,
      gain: 0.065,
      wave: 'triangle',
    },
  ],
};

/**
 * Crisp, gentle 2-note 8-bit confirmation chime for completed walkthrough steps.
 */
export function playStepCompleteSound(): void {
  playPreset(STEP_COMPLETE_PRESET);
}

/**
 * Subtle classic Game Boy capture fanfare: soft click followed by a warm 3-note arpeggio.
 */
export function playCatchSound(): void {
  playPreset(CATCH_PRESET);
}

/**
 * Light sparkling 4-note 8-bit flourish when marking a Pokémon evolution or full family.
 */
export function playEvolveSound(): void {
  playPreset(EVOLVE_PRESET);
}

/**
 * Very soft descending blip when unchecking a step or Pokémon.
 */
export function playUncheckSound(): void {
  playPreset(UNCHECK_PRESET);
}
