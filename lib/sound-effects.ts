'use client';

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;

  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      void sharedAudioCtx.resume();
    }
    return sharedAudioCtx;
  } catch {
    return null;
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

function playNotes(notes: ChiptuneNote[], filterCutoff = 3200): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + 0.005;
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
      const peakGain = note.gain ?? 0.04;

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
      osc.stop(end + 0.01);
    }
  } catch {
    // Ignore autoplay/device audio errors cleanly
  }
}

/**
 * Crisp, gentle 2-note 8-bit confirmation chime for completed walkthrough steps.
 */
export function playStepCompleteSound(): void {
  playNotes(
    [
      {
        frequency: 987.77, // B5
        startOffset: 0,
        duration: 0.055,
        gain: 0.032,
        wave: 'square',
      },
      {
        frequency: 1318.51, // E6
        startOffset: 0.052,
        duration: 0.11,
        gain: 0.038,
        wave: 'triangle',
      },
    ],
    2900
  );
}

/**
 * Subtle classic Game Boy capture fanfare: soft click followed by a warm 3-note arpeggio.
 */
export function playCatchSound(): void {
  playNotes(
    [
      {
        frequency: 523.25, // C5
        endFrequency: 392.0, // G4
        startOffset: 0,
        duration: 0.038,
        gain: 0.025,
        wave: 'triangle',
      },
      {
        frequency: 783.99, // G5
        startOffset: 0.055,
        duration: 0.065,
        gain: 0.03,
        wave: 'square',
      },
      {
        frequency: 987.77, // B5
        startOffset: 0.115,
        duration: 0.065,
        gain: 0.03,
        wave: 'square',
      },
      {
        frequency: 1174.66, // D6
        startOffset: 0.175,
        duration: 0.15,
        gain: 0.042,
        wave: 'triangle',
      },
    ],
    3100
  );
}

/**
 * Light sparkling 4-note 8-bit flourish when marking a Pokémon evolution or full family.
 */
export function playEvolveSound(): void {
  playNotes(
    [
      {
        frequency: 783.99, // G5
        startOffset: 0,
        duration: 0.05,
        gain: 0.028,
        wave: 'triangle',
      },
      {
        frequency: 1046.5, // C6
        startOffset: 0.05,
        duration: 0.05,
        gain: 0.03,
        wave: 'square',
      },
      {
        frequency: 1318.51, // E6
        startOffset: 0.1,
        duration: 0.055,
        gain: 0.03,
        wave: 'square',
      },
      {
        frequency: 1567.98, // G6
        startOffset: 0.155,
        duration: 0.16,
        gain: 0.04,
        wave: 'triangle',
      },
    ],
    3400
  );
}

/**
 * Very soft descending blip when unchecking a step or Pokémon.
 */
export function playUncheckSound(): void {
  playNotes(
    [
      {
        frequency: 587.33, // D5
        endFrequency: 392.0, // G4
        startOffset: 0,
        duration: 0.065,
        gain: 0.022,
        wave: 'triangle',
      },
    ],
    2000
  );
}
