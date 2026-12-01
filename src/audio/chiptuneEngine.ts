export type MusicMood = 'TITLE' | 'ACT_1' | 'ACT_2' | 'ACT_3' | 'ACT_4' | 'VICTORY';

export type SfxType =
  | 'jump'
  | 'land'
  | 'land_wood'
  | 'land_snow'
  | 'land_metal'
  | 'step_stone'
  | 'step_wood'
  | 'step_snow'
  | 'step_metal'
  | 'ledge'
  | 'hurt'
  | 'checkpoint'
  | 'alert'
  | 'detected'
  | 'stealth_hide'
  | 'interact'
  | 'pickup_stone'
  | 'pickup_bomb'
  | 'pickup_pamphlet'
  | 'gate_open'
  | 'explosion'
  | 'dialogue'
  | 'victory'
  | 'stone_throw'
  | 'stone_hit'
  | 'melee'
  | 'rally'
  | 'whistle'
  | 'aim_cue'
  | 'gunshot'
  | 'pickup_medkit'
  | 'pickup_key'
  | 'shield_block'
  | 'locked';

interface NoteStep {
  lead: number | null; // MIDI note
  leadDur?: number; // duration in 16th-note steps (default 1)
  harmony?: number | null; // subtle secondary 8-bit choral voice
  bass: number | null; // MIDI note
  bassDur?: number; // duration in 16th-note steps (default 4)
  drum: 'kick' | 'snare' | 'hat' | null;
}

// MIDI helpers: C4=60 .. B5=83
const N = {
  E2: 40,
  F2: 41,
  G2: 43,
  Gs2: 44,
  A2: 45,
  B2: 47,
  C3: 48,
  D3: 50,
  E3: 52,
  F3: 53,
  G3: 55,
  Gs3: 56,
  A3: 57,
  B3: 59,
  C4: 60,
  D4: 62,
  Ds4: 63,
  E4: 64,
  F4: 65,
  Fs4: 66,
  G4: 67,
  Gs4: 68,
  A4: 69,
  B4: 71,
  C5: 72,
  Cs5: 73,
  D5: 74,
  Ds5: 75,
  E5: 76,
  F5: 77,
  Fs5: 78,
  G5: 79,
  Gs5: 80,
  A5: 81,
  B5: 83,
};

type StepSpec = Partial<NoteStep>;

function makeEmptySteps(count: number): NoteStep[] {
  return Array.from({ length: count }, () => ({
    lead: null,
    bass: null,
    drum: null,
  }));
}

function buildBar(events: Record<number, StepSpec>, length = 16): NoteStep[] {
  const bar = makeEmptySteps(length);
  for (const [idxStr, spec] of Object.entries(events)) {
    const idx = Number(idxStr);
    if (idx >= 0 && idx < length) {
      bar[idx] = {
        lead: spec.lead ?? null,
        leadDur: spec.leadDur,
        harmony: spec.harmony ?? null,
        bass: spec.bass ?? null,
        bassDur: spec.bassDur,
        drum: spec.drum ?? null,
      };
    }
  }
  return bar;
}

// Arreglo fiel en 8 bits de "Hijos del pueblo" (400 pasos de semicorchea = 25 compases de 4/4, compás de marcha en Do mayor)
const HIJOS_DEL_PUEBLO_PATTERN: NoteStep[] = [
  // Intro (8 pasos = 2 tiempos): redoble + anacrusa "Hi-jos del"
  ...buildBar(
    {
      0: { drum: 'kick' },
      2: { drum: 'snare' },
      3: { drum: 'snare' },
      4: { lead: N.G4, leadDur: 2, bass: N.G3, bassDur: 4, drum: 'kick' },
      6: { lead: N.C5, leadDur: 1, drum: 'hat' },
      7: { lead: N.D5, leadDur: 1, drum: 'snare' },
    },
    8
  ),

  // Compás 1: "pue-blo, te o-pri-men ca-"
  ...buildBar({
    0: { lead: N.E5, leadDur: 4, harmony: N.C5, bass: N.C3, drum: 'kick' },
    4: { lead: N.E5, leadDur: 2, bass: N.G3, drum: 'snare' },
    6: { lead: N.E5, leadDur: 2, drum: 'hat' },
    8: { lead: N.E5, leadDur: 2, bass: N.C3, drum: 'kick' },
    10: { lead: N.E5, leadDur: 2, drum: 'hat' },
    12: { lead: N.F5, leadDur: 4, harmony: N.D5, bass: N.F3, drum: 'snare' },
  }),

  // Compás 2: "-de-nas, y e-sa in-"
  ...buildBar({
    0: { lead: N.E5, leadDur: 4, harmony: N.C5, bass: N.G3, drum: 'kick' },
    4: { lead: N.D5, leadDur: 7, harmony: N.B4, bass: N.D3, drum: 'snare' },
    8: { bass: N.G2, drum: 'kick' },
    12: { lead: N.A4, leadDur: 2, bass: N.G3, drum: 'snare' },
    14: { lead: N.B4, leadDur: 1, drum: 'hat' },
    15: { lead: N.C5, leadDur: 1, drum: 'snare' },
  }),

  // Compás 3: "-jus-ti-cia no pue-"
  ...buildBar({
    0: { lead: N.D5, leadDur: 4, harmony: N.B4, bass: N.G3, drum: 'kick' },
    4: { lead: N.D5, leadDur: 2, bass: N.D3, drum: 'snare' },
    6: { lead: N.D5, leadDur: 2, drum: 'hat' },
    8: { lead: N.E5, leadDur: 4, harmony: N.C5, bass: N.B2, drum: 'kick' },
    12: { lead: N.D5, leadDur: 4, harmony: N.B4, bass: N.G2, drum: 'snare' },
  }),

  // Compás 4: "-de se-guir! Si tu ex-is-"
  ...buildBar({
    0: { lead: N.C5, leadDur: 7, harmony: N.E4, bass: N.C3, drum: 'kick' },
    4: { bass: N.G3, drum: 'snare' },
    8: { lead: N.E5, leadDur: 2, bass: N.C3, drum: 'kick' },
    10: { lead: N.C5, leadDur: 2, drum: 'hat' },
    12: { lead: N.G4, leadDur: 2, bass: N.G2, drum: 'snare' },
    14: { lead: N.C5, leadDur: 1, drum: 'hat' },
    15: { lead: N.D5, leadDur: 1, drum: 'snare' },
  }),

  // Compás 5: "-ten-cia es un mun-do de pe-"
  ...buildBar({
    0: { lead: N.E5, leadDur: 4, harmony: N.C5, bass: N.C3, drum: 'kick' },
    4: { lead: N.E5, leadDur: 2, bass: N.G3, drum: 'snare' },
    6: { lead: N.E5, leadDur: 2, drum: 'hat' },
    8: { lead: N.E5, leadDur: 2, bass: N.E3, drum: 'kick' },
    10: { lead: N.E5, leadDur: 2, drum: 'hat' },
    12: { lead: N.F5, leadDur: 4, harmony: N.A4, bass: N.A2, drum: 'snare' },
  }),

  // Compás 6: "-nas, an-tes que es-cla-vo"
  ...buildBar({
    0: { lead: N.E5, leadDur: 2, bass: N.D3, drum: 'kick' },
    2: { lead: N.D5, leadDur: 4, harmony: N.A4, drum: 'hat' },
    4: { bass: N.A2, drum: 'snare' },
    6: { lead: N.A4, leadDur: 2, drum: 'hat' },
    8: { lead: N.A5, leadDur: 8, harmony: N.A4, bass: N.A2, drum: 'kick' },
    12: { bass: N.E3, drum: 'snare' },
  }),

  // Compás 7: "pre-fie-re mo-"
  ...buildBar({
    0: { lead: N.D5, leadDur: 2, bass: N.D3, drum: 'kick' },
    2: { lead: N.Cs5, leadDur: 2, drum: 'hat' },
    4: { lead: N.C5, leadDur: 2, bass: N.G3, drum: 'snare' },
    6: { lead: N.B4, leadDur: 4, drum: 'hat' },
    8: { bass: N.G2, drum: 'kick' },
    10: { lead: N.G4, leadDur: 4, harmony: N.B4, drum: 'hat' },
    12: { bass: N.B2, drum: 'snare' },
    14: { lead: N.D5, leadDur: 2, drum: 'hat' },
  }),

  // Compás 8: "-rir! E-sos bur-"
  ...buildBar({
    0: { lead: N.E5, leadDur: 2, bass: N.C3, drum: 'kick' },
    2: { lead: N.C5, leadDur: 8, harmony: N.E4, drum: 'hat' },
    4: { bass: N.G3, drum: 'snare' },
    8: { bass: N.C3, drum: 'kick' },
    12: { lead: N.A4, leadDur: 2, bass: N.A2, drum: 'snare' },
    14: { lead: N.C5, leadDur: 1, drum: 'hat' },
    15: { lead: N.D5, leadDur: 1, drum: 'snare' },
  }),

  // Compás 9: "-gue-ses a-saz e-go-"
  ...buildBar({
    0: { lead: N.E5, leadDur: 4, harmony: N.C5, bass: N.A2, drum: 'kick' },
    4: { lead: N.A5, leadDur: 8, harmony: N.C5, bass: N.E3, drum: 'snare' },
    8: { bass: N.A2, drum: 'kick' },
    12: { lead: N.G5, leadDur: 2, harmony: N.B4, bass: N.C3, drum: 'snare' },
    14: { lead: N.F5, leadDur: 2, harmony: N.A4, drum: 'hat' },
  }),

  // Compás 10: "-ís-tas, que a-sí des-"
  ...buildBar({
    0: { lead: N.E5, leadDur: 2, bass: N.D3, drum: 'kick' },
    2: { lead: N.F5, leadDur: 2, drum: 'hat' },
    4: { lead: N.E5, leadDur: 4, harmony: N.C5, bass: N.A2, drum: 'snare' },
    8: { lead: N.C5, leadDur: 2, bass: N.D3, drum: 'kick' },
    10: { lead: N.F5, leadDur: 2, drum: 'hat' },
    12: { lead: N.E5, leadDur: 2, bass: N.A2, drum: 'snare' },
    14: { lead: N.C5, leadDur: 2, drum: 'hat' },
  }),

  // Compás 11: "-pre-cian la Hu-ma-ni-"
  ...buildBar({
    0: { lead: N.D5, leadDur: 2, bass: N.B2, drum: 'kick' },
    2: { lead: N.E5, leadDur: 2, drum: 'hat' },
    4: { lead: N.D5, leadDur: 4, harmony: N.Gs4, bass: N.E3, drum: 'snare' },
    8: { lead: N.D5, leadDur: 6, harmony: N.F4, bass: N.B2, drum: 'kick' },
    12: { bass: N.E2, drum: 'snare' },
    14: { lead: N.B4, leadDur: 2, harmony: N.Gs4, drum: 'hat' },
  }),

  // Compás 12: "-dad! Se-rán ba-"
  ...buildBar({
    0: { lead: N.C5, leadDur: 9, harmony: N.E4, bass: N.A2, drum: 'kick' },
    4: { bass: N.E3, drum: 'snare' },
    8: { bass: N.A2, drum: 'kick' },
    10: { lead: N.A4, leadDur: 2, drum: 'hat' },
    12: { lead: N.D5, leadDur: 2, bass: N.E3, drum: 'snare' },
    14: { lead: N.E5, leadDur: 2, drum: 'hat' },
  }),

  // Compás 13: "-rri-dos por los a-"
  ...buildBar({
    0: { lead: N.A5, leadDur: 8, harmony: N.C5, bass: N.A2, drum: 'kick' },
    4: { bass: N.E3, drum: 'snare' },
    8: { lead: N.G5, leadDur: 4, harmony: N.C5, bass: N.C3, drum: 'kick' },
    12: { lead: N.F5, leadDur: 4, harmony: N.A4, bass: N.D3, drum: 'snare' },
  }),

  // Compás 14: "-nar-quis-tas, al fuer-te"
  ...buildBar({
    0: { lead: N.E5, leadDur: 2, bass: N.A2, drum: 'kick' },
    2: { lead: N.F5, leadDur: 2, drum: 'hat' },
    4: { lead: N.E5, leadDur: 6, harmony: N.C5, bass: N.E3, drum: 'snare' },
    8: { bass: N.B2, drum: 'kick' },
    10: { lead: N.Ds5, leadDur: 2, drum: 'hat' },
    12: { lead: N.E5, leadDur: 2, bass: N.B2, drum: 'snare' },
    14: { lead: N.Fs5, leadDur: 2, drum: 'hat' },
  }),

  // Compás 15: "gri-to de li-"
  ...buildBar({
    0: { lead: N.G5, leadDur: 2, harmony: N.B4, bass: N.E3, drum: 'kick' },
    2: { lead: N.A5, leadDur: 2, harmony: N.C5, drum: 'hat' },
    4: { lead: N.B5, leadDur: 8, harmony: N.E5, bass: N.B2, drum: 'snare' },
    8: { bass: N.E3, drum: 'kick' },
    12: { lead: N.A5, leadDur: 2, harmony: N.Ds5, bass: N.B2, drum: 'snare' },
    14: { lead: N.G5, leadDur: 2, harmony: N.B4, drum: 'hat' },
  }),

  // Compás 16: "-ber-tad! Ro-jo pen-"
  ...buildBar({
    0: { lead: N.E5, leadDur: 9, harmony: N.B4, bass: N.E3, drum: 'kick' },
    4: { bass: N.B2, drum: 'snare' },
    8: { bass: N.E2, drum: 'kick' },
    12: { lead: N.E5, leadDur: 4, harmony: N.C5, bass: N.E3, drum: 'snare' },
  }),

  // Compás 17 (Estribillo): "-dón! no"
  ...buildBar({
    0: { lead: N.A5, leadDur: 6, harmony: N.C5, bass: N.A2, drum: 'kick' },
    4: { bass: N.E3, drum: 'snare' },
    6: { lead: N.G5, leadDur: 7, harmony: N.C5, drum: 'hat' },
    8: { bass: N.C3, drum: 'kick' },
    12: { bass: N.G3, drum: 'snare' },
    14: { lead: N.C5, leadDur: 2, drum: 'hat' },
  }),

  // Compás 18: "más su-frir, la ex-"
  ...buildBar({
    0: { lead: N.F5, leadDur: 4, harmony: N.A4, bass: N.F3, drum: 'kick' },
    4: { lead: N.E5, leadDur: 8, harmony: N.C5, bass: N.C3, drum: 'snare' },
    8: { bass: N.G3, drum: 'kick' },
    12: { lead: N.G4, leadDur: 4, bass: N.G2, drum: 'snare' },
  }),

  // Compás 19: "-plo-ta-ción ha de"
  ...buildBar({
    0: { lead: N.D5, leadDur: 4, harmony: N.B4, bass: N.G3, drum: 'kick' },
    4: { lead: N.C5, leadDur: 6, harmony: N.E4, bass: N.C3, drum: 'snare' },
    8: { bass: N.G3, drum: 'kick' },
    10: { lead: N.D5, leadDur: 2, drum: 'hat' },
    12: { lead: N.E5, leadDur: 4, bass: N.E3, drum: 'snare' },
  }),

  // Compás 20: "su-cum-bir!"
  ...buildBar({
    0: { lead: N.A5, leadDur: 6, harmony: N.C5, bass: N.A2, drum: 'kick' },
    4: { bass: N.E3, drum: 'snare' },
    6: { lead: N.G5, leadDur: 4, harmony: N.B4, drum: 'hat' },
    8: { bass: N.G2, drum: 'kick' },
    10: { lead: N.D5, leadDur: 6, harmony: N.F4, drum: 'hat' },
    12: { bass: N.D3, drum: 'snare' },
  }),

  // Compás 21: "Le-ván-ta-te, pue-blo le-al!"
  ...buildBar({
    0: { lead: N.B4, leadDur: 2, bass: N.G2, drum: 'kick' },
    2: { lead: N.F5, leadDur: 4, harmony: N.D5, drum: 'hat' },
    4: { bass: N.D3, drum: 'snare' },
    6: { lead: N.B4, leadDur: 2, harmony: N.Gs4, drum: 'hat' },
    8: { lead: N.A5, leadDur: 8, harmony: N.C5, bass: N.A2, drum: 'kick' },
    12: { bass: N.E3, drum: 'snare' },
  }),

  // Compás 22: "al gri-to de Re-"
  ...buildBar({
    0: { lead: N.D5, leadDur: 4, harmony: N.A4, bass: N.D3, drum: 'kick' },
    4: { lead: N.G5, leadDur: 2, bass: N.G3, drum: 'snare' },
    6: { lead: N.F5, leadDur: 6, harmony: N.A4, drum: 'hat' },
    8: { bass: N.D3, drum: 'kick' },
    12: { lead: N.B4, leadDur: 4, harmony: N.F4, bass: N.G2, drum: 'snare' },
  }),

  // Compás 23: "-vo-lu-ción"
  ...buildBar({
    0: { lead: N.E5, leadDur: 4, harmony: N.C5, bass: N.C3, drum: 'kick' },
    4: { lead: N.D5, leadDur: 2, bass: N.G3, drum: 'snare' },
    6: { lead: N.Cs5, leadDur: 2, drum: 'hat' },
    8: { lead: N.C5, leadDur: 2, bass: N.A2, drum: 'kick' },
    10: { lead: N.B4, leadDur: 2, drum: 'hat' },
    12: { lead: N.A4, leadDur: 4, harmony: N.F4, bass: N.F3, drum: 'snare' },
  }),

  // Compás 24: "So-cial!"
  ...buildBar({
    0: { lead: N.Gs4, leadDur: 2, bass: N.E3, drum: 'kick' },
    2: { lead: N.A4, leadDur: 2, drum: 'hat' },
    4: { lead: N.G4, leadDur: 8, harmony: N.D5, bass: N.G3, drum: 'snare' },
    8: { bass: N.G2, drum: 'kick' },
    12: { lead: N.E5, leadDur: 4, harmony: N.C5, bass: N.G3, drum: 'snare' },
  }),

  // Coda (8 pasos = 2 tiempos): resolución en Do y pausa para reenganchar con el redoble inicial
  ...buildBar(
    {
      0: { lead: N.C5, leadDur: 6, harmony: N.E4, bass: N.C3, bassDur: 6, drum: 'kick' },
      4: { drum: 'snare' },
    },
    8
  ),
];

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

const MUSIC_BASE_GAIN = 0.48;
const SFX_BASE_GAIN = 1.28;
const MASTER_GAIN_LEVEL = 0.25;

class ChiptuneEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private timerId: number | null = null;
  private stepIndex = 0;
  private nextStepTime = 0;
  private muted = false;
  private musicMuted = false;
  private playing = false;
  private mood: MusicMood = 'TITLE';
  private stateListeners = new Set<(running: boolean) => void>();

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : MASTER_GAIN_LEVEL;
      this.masterGain.connect(this.ctx.destination);

      // Dedicated softer background music bus
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.musicMuted ? 0 : MUSIC_BASE_GAIN;
      this.musicGain.connect(this.masterGain);

      // Dedicated punchy SFX bus through gentle compressor so gameplay cues stay crisp above music
      const sfxCompressor = this.ctx.createDynamicsCompressor();
      sfxCompressor.threshold.value = -16;
      sfxCompressor.knee.value = 10;
      sfxCompressor.ratio.value = 4;
      sfxCompressor.attack.value = 0.003;
      sfxCompressor.release.value = 0.14;
      sfxCompressor.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = SFX_BASE_GAIN;
      this.sfxGain.connect(sfxCompressor);

      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
      this.ctx.addEventListener('statechange', () => {
        this.notifyStateChange();
      });
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx
        .resume()
        .then(() => {
          this.notifyStateChange();
        })
        .catch(() => {
          // Awaiting user gesture to unlock AudioContext
        });
    }
    return this.ctx;
  }

  private notifyStateChange(): void {
    const running = this.isAudioRunning();
    this.stateListeners.forEach((listener) => listener(running));
  }

  public isAudioRunning(): boolean {
    return this.ctx?.state === 'running';
  }

  public onAudioStateChange(listener: (running: boolean) => void): () => void {
    this.stateListeners.add(listener);
    listener(this.isAudioRunning());
    return () => {
      this.stateListeners.delete(listener);
    };
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = ctx.sampleRate * 0.6;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  public unlock(): boolean {
    const ctx = this.ensureContext();
    return ctx?.state === 'running';
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : MASTER_GAIN_LEVEL, this.ctx.currentTime, 0.03);
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  public isMusicMuted(): boolean {
    return this.musicMuted;
  }

  public setMusicMuted(musicMuted: boolean): void {
    this.musicMuted = musicMuted;
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(musicMuted ? 0 : MUSIC_BASE_GAIN, this.ctx.currentTime, 0.04);
    }
  }

  public toggleMusicMute(): boolean {
    this.setMusicMuted(!this.musicMuted);
    return this.musicMuted;
  }

  private duckMusic(scale = 0.28, durationSec = 0.35): void {
    if (!this.ctx || !this.musicGain || this.muted || this.musicMuted) return;
    const t = this.ctx.currentTime;
    this.musicGain.gain.cancelScheduledValues(t);
    this.musicGain.gain.setValueAtTime(this.musicGain.gain.value, t);
    this.musicGain.gain.linearRampToValueAtTime(MUSIC_BASE_GAIN * scale, t + 0.02);
    this.musicGain.gain.setTargetAtTime(MUSIC_BASE_GAIN, t + durationSec, 0.14);
  }

  public setMood(mood: MusicMood): void {
    this.mood = mood;
  }

  public startMusic(mood?: MusicMood): void {
    if (mood) this.mood = mood;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.playing) {
      this.notifyStateChange();
      return;
    }
    this.playing = true;
    this.stepIndex = 0;
    this.nextStepTime = ctx.currentTime + 0.05;
    this.timerId = window.setInterval(() => this.scheduler(), 25);
    this.notifyStateChange();
  }

  public stopMusic(): void {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private getStepDuration(): number {
    const bpm =
      this.mood === 'VICTORY'
        ? 132
        : this.mood === 'ACT_4'
          ? 128
          : this.mood === 'ACT_1'
            ? 126
            : this.mood === 'TITLE'
              ? 120
              : this.mood === 'ACT_2'
                ? 106
                : 96;
    return 60 / bpm / 4;
  }

  private getTranspose(): number {
    if (this.mood === 'ACT_2') return -2;
    if (this.mood === 'ACT_3') return -5;
    if (this.mood === 'ACT_4') return 1;
    return 0;
  }

  private scheduler(): void {
    if (!this.playing || !this.ctx) return;
    if (this.ctx.state !== 'running') {
      this.nextStepTime = this.ctx.currentTime + 0.05;
      return;
    }
    if (this.nextStepTime < this.ctx.currentTime - 0.35) {
      this.nextStepTime = this.ctx.currentTime + 0.05;
    }
    const lookahead = 0.14;
    while (this.nextStepTime < this.ctx.currentTime + lookahead) {
      this.scheduleStep(this.stepIndex, this.nextStepTime);
      this.nextStepTime += this.getStepDuration();
      this.stepIndex = (this.stepIndex + 1) % HIJOS_DEL_PUEBLO_PATTERN.length;
    }
  }

  private scheduleStep(idx: number, time: number): void {
    if (!this.ctx || !this.musicGain || this.muted || this.musicMuted) return;
    const step = HIJOS_DEL_PUEBLO_PATTERN[idx];
    const dur = this.getStepDuration();
    const transpose = this.getTranspose();

    // Pulse Lead (8-bit square/triangle background melody)
    if (step.lead !== null) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      osc.type = this.mood === 'ACT_2' ? 'triangle' : 'square';
      const note = step.lead + transpose;
      osc.frequency.setValueAtTime(midiToFreq(note), time);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(this.mood === 'ACT_3' ? 1350 : 2050, time);

      const baseVol = this.mood === 'ACT_2' ? 0.115 : this.mood === 'ACT_3' ? 0.09 : 0.125;
      const registerTrim = note >= 79 ? 0.78 : 1.0;
      const vol = baseVol * registerTrim;
      const span = Math.max(1, step.leadDur ?? 1);
      const len = dur * span * (this.mood === 'ACT_2' ? 0.8 : 0.91);
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(vol, time + 0.012);
      gain.gain.setValueAtTime(vol * 0.88, time + Math.max(0.015, len * 0.72));
      gain.gain.exponentialRampToValueAtTime(0.001, time + len);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + len + 0.025);
    }

    // Soft 8-bit Choral Harmony Voice
    if (step.harmony != null && this.mood !== 'ACT_3') {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(midiToFreq(step.harmony + transpose), time);
      const span = Math.max(1, step.leadDur ?? 2);
      const len = dur * span * 0.88;
      const vol = this.mood === 'ACT_2' ? 0.045 : 0.06;
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(vol, time + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.001, time + len);
      osc.connect(gain);
      gain.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + len + 0.02);
    }

    // Triangle Bass
    if (step.bass !== null) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(midiToFreq(step.bass + transpose), time);
      const vol = this.mood === 'ACT_1' || this.mood === 'ACT_4' || this.mood === 'VICTORY' ? 0.2 : 0.155;
      const bassLen = dur * Math.max(2, step.bassDur ?? 4) * 0.88;
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(vol, time + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, time + bassLen);

      osc.connect(gain);
      gain.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + bassLen + 0.025);
    }

    // 8-bit March Percussion
    if (step.drum && this.mood !== 'ACT_3') {
      if (step.drum === 'kick') {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(130, time);
        osc.frequency.exponentialRampToValueAtTime(42, time + 0.09);
        gain.gain.setValueAtTime(0.18, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.1);
        osc.connect(gain);
        gain.connect(this.musicGain);
        osc.start(time);
        osc.stop(time + 0.11);
      } else if (
        this.noiseBuffer &&
        (step.drum === 'snare' || this.mood === 'ACT_1' || this.mood === 'ACT_4' || this.mood === 'VICTORY')
      ) {
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const filter = this.ctx.createBiquadFilter();
        filter.type = step.drum === 'snare' ? 'bandpass' : 'highpass';
        filter.frequency.setValueAtTime(step.drum === 'snare' ? 1850 : 4800, time);
        const gain = this.ctx.createGain();
        const vol = step.drum === 'snare' ? (this.mood === 'ACT_2' ? 0.045 : 0.088) : 0.028;
        const len = step.drum === 'snare' ? 0.075 : 0.03;
        gain.gain.setValueAtTime(vol, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + len);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.musicGain);
        src.start(time);
        src.stop(time + len + 0.01);
      }
    } else if (this.mood === 'ACT_3' && idx % 16 === 0 && this.noiseBuffer) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(650, time);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(0.03, time + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.45);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);
      src.start(time);
      src.stop(time + 0.46);
    }
  }

  private playFilteredNoise(
    t: number,
    duration: number,
    filterType: BiquadFilterType,
    freqStart: number,
    freqEnd: number,
    q: number,
    peakGain: number
  ): void {
    if (!this.ctx || !this.sfxGain || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(freqStart, t);
    if (freqEnd !== freqStart) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t + duration);
    }
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(peakGain, t + Math.min(0.008, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    src.start(t);
    src.stop(t + duration + 0.02);
  }

  public playSfx(type: SfxType, volumeScale = 1): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.muted) return;
    const t = ctx.currentTime;
    const v = Math.max(0.15, Math.min(1.5, volumeScale));

    switch (type) {
      case 'step_stone': {
        // Hard cobblestone sole tap + crisp grit transient
        const jitter = 0.92 + Math.random() * 0.16;
        this.playFilteredNoise(t, 0.032, 'bandpass', 1450 * jitter, 900 * jitter, 2.4, 0.14 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(165 * jitter, t);
        osc.frequency.exponentialRampToValueAtTime(68, t + 0.028);
        gain.gain.setValueAtTime(0.095 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.032);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.038);
        break;
      }

      case 'step_wood': {
        // Hollow wooden plank knock (balconies, barricades, Ushuaia dock)
        const jitter = 0.91 + Math.random() * 0.18;
        this.playFilteredNoise(t, 0.036, 'bandpass', 620 * jitter, 420 * jitter, 3.2, 0.11 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(215 * jitter, t);
        osc.frequency.exponentialRampToValueAtTime(92 * jitter, t + 0.042);
        gain.gain.setValueAtTime(0.14 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.046);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.052);
        break;
      }

      case 'step_snow': {
        // Crisp two-stage snow/ice crunch
        const jitter = 0.92 + Math.random() * 0.16;
        this.playFilteredNoise(t, 0.045, 'bandpass', 2400 * jitter, 1550 * jitter, 1.4, 0.14 * v);
        this.playFilteredNoise(t + 0.018, 0.048, 'highpass', 3200 * jitter, 2600 * jitter, 0.9, 0.1 * v);
        break;
      }

      case 'step_metal': {
        // Slate/sheet-metal rooftop tap with subtle short metallic ring
        const jitter = 0.94 + Math.random() * 0.12;
        this.playFilteredNoise(t, 0.028, 'highpass', 2600 * jitter, 1900, 1.8, 0.11 * v);
        [540 * jitter, 825 * jitter].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime((idx === 0 ? 0.055 : 0.035) * v, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.048);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t);
          osc.stop(t + 0.055);
        });
        break;
      }

      case 'jump': {
        // Athletic cloth/boot push-off whoosh + subtle upward pitch sweep
        this.playFilteredNoise(t, 0.07, 'bandpass', 650, 1450, 1.3, 0.13 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(165, t);
        osc.frequency.exponentialRampToValueAtTime(340, t + 0.09);
        gain.gain.setValueAtTime(0.11 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.11);
        break;
      }

      case 'land': {
        this.playFilteredNoise(t, 0.06, 'lowpass', 950, 320, 1.1, 0.2 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(132, t);
        osc.frequency.exponentialRampToValueAtTime(44, t + 0.08);
        gain.gain.setValueAtTime(0.2 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.1);
        break;
      }

      case 'land_wood': {
        this.playFilteredNoise(t, 0.065, 'bandpass', 540, 310, 2.8, 0.18 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(180, t);
        osc.frequency.exponentialRampToValueAtTime(68, t + 0.09);
        gain.gain.setValueAtTime(0.22 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.11);
        break;
      }

      case 'land_snow': {
        this.playFilteredNoise(t, 0.09, 'bandpass', 1800, 950, 1.1, 0.22 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(98, t);
        osc.frequency.exponentialRampToValueAtTime(42, t + 0.075);
        gain.gain.setValueAtTime(0.14 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.085);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.09);
        break;
      }

      case 'land_metal': {
        this.playFilteredNoise(t, 0.055, 'highpass', 2100, 1400, 1.5, 0.16 * v);
        [430, 675].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t);
          osc.frequency.exponentialRampToValueAtTime(freq * 0.88, t + 0.085);
          gain.gain.setValueAtTime((idx === 0 ? 0.12 : 0.07) * v, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.095);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t);
          osc.stop(t + 0.11);
        });
        break;
      }

      case 'ledge': {
        this.playFilteredNoise(t, 0.05, 'bandpass', 900, 1300, 1.8, 0.11 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(240, t);
        osc.frequency.setValueAtTime(325, t + 0.04);
        gain.gain.setValueAtTime(0.12 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.1);
        break;
      }

      case 'hurt': {
        this.duckMusic(0.25, 0.32);
        this.playFilteredNoise(t, 0.11, 'lowpass', 1400, 220, 1.0, 0.25 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(210, t);
        osc.frequency.linearRampToValueAtTime(66, t + 0.22);
        gain.gain.setValueAtTime(0.22 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.25);
        break;
      }

      case 'pickup_stone': {
        // Tactile double mineral click-clink as cobblestones drop into pouch
        this.playFilteredNoise(t, 0.04, 'bandpass', 2200, 1500, 2.6, 0.15 * v);
        [890, 1180].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          const start = t + idx * 0.045;
          osc.frequency.setValueAtTime(freq, start);
          osc.frequency.exponentialRampToValueAtTime(freq * 1.15, start + 0.04);
          gain.gain.setValueAtTime(0.13 * v, start);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.065);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(start);
          osc.stop(start + 0.07);
        });
        break;
      }

      case 'pickup_bomb': {
        // Heavy iron/brass casing pickup + brief fuse spark hiss
        this.duckMusic(0.55, 0.25);
        this.playFilteredNoise(t + 0.04, 0.14, 'highpass', 3600, 4800, 1.2, 0.14 * v);
        [330, 495].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          const start = t + idx * 0.055;
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0.16 * v, start);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.16);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(start);
          osc.stop(start + 0.17);
        });
        break;
      }

      case 'pickup_pamphlet': {
        // Crisp broadsheet paper rustle + warm archival triad chime
        this.duckMusic(0.5, 0.3);
        this.playFilteredNoise(t, 0.09, 'bandpass', 2100, 3400, 1.5, 0.14 * v);
        [523.25, 659.25, 880.0].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          const start = t + 0.03 + idx * 0.055;
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0.14 * v, start);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(start);
          osc.stop(start + 0.24);
        });
        break;
      }

      case 'gate_open': {
        // Heavy iron bolt clank + sliding rumble
        this.playFilteredNoise(t, 0.18, 'bandpass', 420, 260, 2.2, 0.24 * v);
        [290, 210].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          const start = t + idx * 0.06;
          osc.frequency.setValueAtTime(freq, start);
          osc.frequency.exponentialRampToValueAtTime(freq * 0.65, start + 0.11);
          gain.gain.setValueAtTime(0.13 * v, start);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.12);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(start);
          osc.stop(start + 0.13);
        });
        break;
      }

      case 'checkpoint': {
        [523.25, 659.25, 783.99].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t + i * 0.07);
          gain.gain.setValueAtTime(0.14 * v, t + i * 0.07);
          gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.07 + 0.18);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t + i * 0.07);
          osc.stop(t + i * 0.07 + 0.19);
        });
        break;
      }

      case 'alert': {
        // Suspicion rising: sharp upward metallic chirp clearly separated from BGM
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(520, t);
        osc.frequency.exponentialRampToValueAtTime(860, t + 0.12);
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1200;
        filter.Q.value = 1.6;
        gain.gain.setValueAtTime(0.16 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.16);
        break;
      }

      case 'detected': {
        // Police whistle trill + urgent minor sting (unmistakable vs background chiptune)
        this.duckMusic(0.22, 0.45);
        this.playFilteredNoise(t, 0.16, 'bandpass', 2200, 2600, 4.5, 0.14 * v);
        const whistle = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const wGain = ctx.createGain();
        whistle.type = 'sine';
        whistle.frequency.setValueAtTime(1920, t);
        whistle.frequency.linearRampToValueAtTime(2180, t + 0.09);
        whistle.frequency.linearRampToValueAtTime(1880, t + 0.24);
        lfo.frequency.value = 34;
        lfoGain.gain.value = 95;
        lfo.connect(lfoGain);
        lfoGain.connect(whistle.frequency);

        wGain.gain.setValueAtTime(0.001, t);
        wGain.gain.linearRampToValueAtTime(0.19 * v, t + 0.015);
        wGain.gain.exponentialRampToValueAtTime(0.001, t + 0.26);

        whistle.connect(wGain);
        wGain.connect(this.sfxGain);
        lfo.start(t);
        whistle.start(t);
        lfo.stop(t + 0.27);
        whistle.stop(t + 0.27);

        // Low tension punch underneath whistle
        const sub = ctx.createOscillator();
        const subGain = ctx.createGain();
        sub.type = 'sawtooth';
        sub.frequency.setValueAtTime(155, t);
        sub.frequency.exponentialRampToValueAtTime(98, t + 0.22);
        subGain.gain.setValueAtTime(0.13 * v, t);
        subGain.gain.exponentialRampToValueAtTime(0.001, t + 0.23);
        sub.connect(subGain);
        subGain.connect(this.sfxGain);
        sub.start(t);
        sub.stop(t + 0.24);
        break;
      }

      case 'stealth_hide': {
        // Soft cloak rustle when entering dark cover
        this.playFilteredNoise(t, 0.11, 'lowpass', 880, 240, 1.2, 0.085 * v);
        break;
      }

      case 'interact': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(460, t);
        osc.frequency.exponentialRampToValueAtTime(690, t + 0.09);
        gain.gain.setValueAtTime(0.16 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.12);
        break;
      }

      case 'explosion': {
        this.duckMusic(0.15, 0.6);
        if (this.noiseBuffer) {
          this.playFilteredNoise(t, 0.48, 'lowpass', 1100, 110, 0.9, 0.44 * v);
        }
        const sub = ctx.createOscillator();
        const subGain = ctx.createGain();
        sub.type = 'triangle';
        sub.frequency.setValueAtTime(115, t);
        sub.frequency.exponentialRampToValueAtTime(28, t + 0.42);
        subGain.gain.setValueAtTime(0.36 * v, t);
        subGain.gain.exponentialRampToValueAtTime(0.001, t + 0.44);
        sub.connect(subGain);
        subGain.connect(this.sfxGain);
        sub.start(t);
        sub.stop(t + 0.46);
        break;
      }

      case 'dialogue': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(340 + Math.random() * 85, t);
        gain.gain.setValueAtTime(0.045 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.028);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.032);
        break;
      }

      case 'victory': {
        this.duckMusic(0.35, 0.5);
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t + i * 0.11);
          gain.gain.setValueAtTime(0.17 * v, t + i * 0.11);
          gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.11 + 0.28);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t + i * 0.11);
          osc.stop(t + i * 0.11 + 0.3);
        });
        break;
      }

      case 'stone_throw': {
        this.playFilteredNoise(t, 0.075, 'bandpass', 1400, 620, 1.5, 0.16 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(360, t);
        osc.frequency.exponentialRampToValueAtTime(145, t + 0.08);
        gain.gain.setValueAtTime(0.12 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.1);
        break;
      }

      case 'stone_hit': {
        this.playFilteredNoise(t, 0.09, 'bandpass', 1050, 520, 1.6, 0.24 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(195, t);
        osc.frequency.exponentialRampToValueAtTime(75, t + 0.08);
        gain.gain.setValueAtTime(0.17 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.1);
        break;
      }

      case 'melee': {
        // Sharp air-cut lunge whoosh + punchy transient
        this.playFilteredNoise(t, 0.095, 'bandpass', 1900, 480, 1.4, 0.2 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(240, t);
        osc.frequency.exponentialRampToValueAtTime(72, t + 0.09);
        gain.gain.setValueAtTime(0.14 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.11);
        break;
      }

      case 'rally': {
        [392.0, 523.25, 659.25].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t + i * 0.06);
          gain.gain.setValueAtTime(0.15 * v, t + i * 0.06);
          gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.06 + 0.16);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t + i * 0.06);
          osc.stop(t + i * 0.06 + 0.17);
        });
        break;
      }

      case 'whistle': {
        // Shrill two-tone officer whistle blast to summon nearby sector guards
        this.playFilteredNoise(t, 0.24, 'bandpass', 2400, 2900, 5.2, 0.13 * v);
        const osc = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(2280, t);
        osc.frequency.linearRampToValueAtTime(2540, t + 0.09);
        osc.frequency.linearRampToValueAtTime(2150, t + 0.34);
        lfo.frequency.value = 38;
        lfoGain.gain.value = 115;
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.18 * v, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        lfo.start(t);
        osc.start(t);
        lfo.stop(t + 0.37);
        osc.stop(t + 0.37);
        break;
      }

      case 'aim_cue': {
        // Metallic hammer-cock telegraph warning before firearm shot
        [1450, 2100].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(freq, t + i * 0.045);
          gain.gain.setValueAtTime(0.12 * v, t + i * 0.045);
          gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.045 + 0.055);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t + i * 0.045);
          osc.stop(t + i * 0.045 + 0.06);
        });
        break;
      }

      case 'gunshot': {
        // Crisp 1909 revolver/carbine crack
        this.duckMusic(0.32, 0.25);
        this.playFilteredNoise(t, 0.2, 'bandpass', 2400, 380, 0.9, 0.38 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(210, t);
        osc.frequency.exponentialRampToValueAtTime(48, t + 0.14);
        gain.gain.setValueAtTime(0.24 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.16);
        break;
      }

      case 'shield_block': {
        // Clanging wood-and-iron riot shield deflection
        this.playFilteredNoise(t, 0.08, 'highpass', 1800, 2600, 2.2, 0.18 * v);
        [620, 940].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t);
          osc.frequency.exponentialRampToValueAtTime(freq * 0.72, t + 0.11);
          gain.gain.setValueAtTime((i === 0 ? 0.18 : 0.12) * v, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t);
          osc.stop(t + 0.13);
        });
        break;
      }

      case 'pickup_medkit': {
        [440, 554.37, 659.25].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t + i * 0.065);
          gain.gain.setValueAtTime(0.16 * v, t + i * 0.065);
          gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.065 + 0.22);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t + i * 0.065);
          osc.stop(t + i * 0.065 + 0.24);
        });
        break;
      }

      case 'pickup_key': {
        [880, 1174.66, 1396.91].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t + i * 0.05);
          gain.gain.setValueAtTime(0.15 * v, t + i * 0.05);
          gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.05 + 0.16);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t + i * 0.05);
          osc.stop(t + i * 0.05 + 0.18);
        });
        break;
      }

      case 'locked': {
        // Low iron lock rattle when missing keys/conditions
        [155, 130].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(freq, t + i * 0.075);
          gain.gain.setValueAtTime(0.14 * v, t + i * 0.075);
          gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.075 + 0.07);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t + i * 0.075);
          osc.stop(t + i * 0.075 + 0.08);
        });
        break;
      }
    }
  }
}

export const chiptune = new ChiptuneEngine();
