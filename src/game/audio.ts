import type { AmbienceId, CharacterId, GameSettings, MusicTrackId, SfxId } from './types';

interface ChordPattern {
  tempoMs: number;
  chords: number[][];
  wave: OscillatorType;
  melody: number[];
  bassWave: OscillatorType;
  gain: number;
  filterHz: number;
}

const TRACK_PATTERNS: Record<Exclude<MusicTrackId, 'silence'>, ChordPattern> = {
  menu: {
    tempoMs: 600,
    chords: [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 349.23],
      [196.0, 246.94, 293.66, 392.0],
    ],
    melody: [523.25, 659.25, 587.33, 493.88, 523.25, 392.0, 440.0, 493.88],
    wave: 'triangle',
    bassWave: 'sine',
    gain: 0.22,
    filterHz: 1580,
  },
  hospital: {
    tempoMs: 840,
    chords: [
      [293.66, 349.23, 440.0, 523.25],
      [261.63, 329.63, 392.0],
      [220.0, 261.63, 329.63],
      [233.08, 293.66, 349.23],
    ],
    melody: [440, 0, 523.25, 0, 392, 0, 349.23, 0],
    wave: 'sine',
    bassWave: 'sine',
    gain: 0.16,
    filterHz: 1080,
  },
  house: {
    tempoMs: 430,
    chords: [
      [261.63, 329.63, 392.0],
      [196.0, 246.94, 293.66],
      [220.0, 261.63, 329.63],
      [174.61, 220.0, 261.63],
    ],
    melody: [523.25, 493.88, 440.0, 392.0, 440.0, 523.25, 587.33, 523.25],
    wave: 'triangle',
    bassWave: 'sine',
    gain: 0.18,
    filterHz: 1850,
  },
  school: {
    tempoMs: 400,
    chords: [
      [293.66, 369.99, 440.0],
      [246.94, 293.66, 369.99],
      [196.0, 246.94, 293.66],
      [220.0, 277.18, 329.63],
    ],
    melody: [587.33, 659.25, 739.99, 659.25, 587.33, 493.88, 554.37, 587.33],
    wave: 'triangle',
    bassWave: 'sine',
    gain: 0.17,
    filterHz: 1950,
  },
  comedy: {
    tempoMs: 305,
    chords: [
      [329.63, 392.0, 493.88],
      [293.66, 369.99, 440.0],
      [261.63, 329.63, 392.0],
      [246.94, 293.66, 392.0],
    ],
    melody: [659.25, 0, 587.33, 523.25, 493.88, 523.25, 659.25, 0],
    wave: 'triangle',
    bassWave: 'sine',
    gain: 0.15,
    filterHz: 2200,
  },
  mystery: {
    tempoMs: 540,
    chords: [
      [220.0, 261.63, 329.63],
      [196.0, 233.08, 293.66],
      [174.61, 207.65, 261.63],
      [164.81, 207.65, 246.94],
    ],
    melody: [659.25, 0, 622.25, 0, 523.25, 493.88, 440.0, 0],
    wave: 'sine',
    bassWave: 'triangle',
    gain: 0.2,
    filterHz: 980,
  },
  suspense: {
    tempoMs: 390,
    chords: [
      [146.83, 174.61, 220.0],
      [138.59, 174.61, 220.0],
      [130.81, 164.81, 196.0],
      [123.47, 155.56, 185.0],
    ],
    melody: [293.66, 0, 311.13, 0, 293.66, 0, 277.18, 0],
    wave: 'triangle',
    bassWave: 'sawtooth',
    gain: 0.14,
    filterHz: 560,
  },
  emotional: {
    tempoMs: 760,
    chords: [
      [261.63, 329.63, 392.0, 493.88],
      [246.94, 293.66, 392.0],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
    ],
    melody: [523.25, 493.88, 392.0, 440.0, 523.25, 587.33, 493.88, 392.0],
    wave: 'sine',
    bassWave: 'sine',
    gain: 0.21,
    filterHz: 1320,
  },
  romantic: {
    tempoMs: 700,
    chords: [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [196.0, 246.94, 293.66, 392.0],
      [174.61, 220.0, 261.63, 329.63],
    ],
    melody: [659.25, 587.33, 523.25, 493.88, 523.25, 659.25, 783.99, 659.25],
    wave: 'sine',
    bassWave: 'sine',
    gain: 0.19,
    filterHz: 1450,
  },
  climax: {
    tempoMs: 320,
    chords: [
      [220.0, 261.63, 329.63, 440.0],
      [174.61, 220.0, 261.63, 349.23],
      [261.63, 329.63, 392.0, 523.25],
      [196.0, 246.94, 293.66, 392.0],
    ],
    melody: [659.25, 587.33, 523.25, 659.25, 783.99, 659.25, 587.33, 493.88],
    wave: 'triangle',
    bassWave: 'sawtooth',
    gain: 0.16,
    filterHz: 1280,
  },
};

const VOICE_PITCH: Record<CharacterId, number> = {
  protagonist: 255,
  ethan: 282,
  olivia: 430,
  chloe: 505,
  madison: 392,
  sophie: 455,
  amelia: 530,
  daniel: 182,
  elena: 418,
  doctor: 205,
  narrator: 0,
};

function createReverbImpulse(ctx: AudioContext, durationSec = 1.85, decay = 2.9): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const len = Math.floor(sampleRate * durationSec);
  const impulse = ctx.createBuffer(2, len, sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const channelData = impulse.getChannelData(ch);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      // Soft pink-ish coloration so reverb sounds woody & natural instead of fizzy
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      const env = Math.pow(1 - i / len, decay);
      channelData[i] = (b0 + b1 + b2 + white * 0.06) * env * 0.55;
    }
  }
  return impulse;
}

class UniversalAudioEngine {
  private ctx: AudioContext | null = null;
  private masterComp: DynamicsCompressorNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private reverbReturn: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private voiceGain: GainNode | null = null;
  private ambienceGain: GainNode | null = null;
  private ambienceSource: AudioBufferSourceNode | null = null;
  private currentTrack: MusicTrackId = 'silence';
  private currentAmbience: AmbienceId = 'none';
  private loopTimer: number | null = null;
  private step = 0;
  private unlocked = false;
  private lastHoverMs = 0;
  private settings: Pick<GameSettings, 'musicVolume' | 'sfxVolume' | 'voiceVolume'> = {
    musicVolume: 0.45,
    sfxVolume: 0.65,
    voiceVolume: 0.35,
  };

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined' || !this.unlocked) return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      // Master bus dynamics compressor prevents clipping on thunder/crash peaks
      this.masterComp = this.ctx.createDynamicsCompressor();
      this.masterComp.threshold.value = -14;
      this.masterComp.knee.value = 18;
      this.masterComp.ratio.value = 4.5;
      this.masterComp.attack.value = 0.008;
      this.masterComp.release.value = 0.18;
      this.masterComp.connect(this.ctx.destination);

      // Shared stereo convolution reverb for natural room/hall/sky depth
      this.reverbNode = this.ctx.createConvolver();
      this.reverbNode.buffer = createReverbImpulse(this.ctx, 1.85, 2.85);
      const reverbFilter = this.ctx.createBiquadFilter();
      reverbFilter.type = 'lowpass';
      reverbFilter.frequency.value = 2600;
      this.reverbReturn = this.ctx.createGain();
      this.reverbReturn.gain.value = 0.34;
      this.reverbNode.connect(reverbFilter);
      reverbFilter.connect(this.reverbReturn);
      this.reverbReturn.connect(this.masterComp);

      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.voiceGain = this.ctx.createGain();
      this.ambienceGain = this.ctx.createGain();

      // Dry + reverb send routing
      this.musicGain.connect(this.masterComp);
      this.musicGain.connect(this.reverbNode);

      const sfxVerbSend = this.ctx.createGain();
      sfxVerbSend.gain.value = 0.42;
      this.sfxGain.connect(this.masterComp);
      this.sfxGain.connect(sfxVerbSend);
      sfxVerbSend.connect(this.reverbNode);

      this.voiceGain.connect(this.masterComp);
      this.ambienceGain.connect(this.masterComp);

      this.applyVolumes();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock() {
    if (this.unlocked) return;
    this.unlocked = true;
    this.ensureContext();
    const pendingTrack = this.currentTrack;
    const pendingAmbience = this.currentAmbience;
    this.currentTrack = 'silence';
    this.currentAmbience = 'none';
    if (pendingTrack !== 'silence') this.playMusic(pendingTrack);
    if (pendingAmbience !== 'none') this.playAmbience(pendingAmbience);
  }

  public updateSettings(settings: Pick<GameSettings, 'musicVolume' | 'sfxVolume' | 'voiceVolume'>) {
    this.settings = settings;
    this.applyVolumes();
  }

  private applyVolumes() {
    if (!this.ctx || !this.musicGain || !this.sfxGain || !this.voiceGain || !this.ambienceGain) return;
    const now = this.ctx.currentTime;
    this.musicGain.gain.setTargetAtTime(this.settings.musicVolume * 0.44, now, 0.08);
    this.sfxGain.gain.setTargetAtTime(this.settings.sfxVolume * 0.85, now, 0.04);
    this.voiceGain.gain.setTargetAtTime(this.settings.voiceVolume * 0.22, now, 0.04);
    this.ambienceGain.gain.setTargetAtTime(this.settings.sfxVolume * 0.2, now, 0.18);
  }

  private createNoiseBuffer(ctx: AudioContext, durationSec: number, color: 'white' | 'pink' | 'brown'): AudioBuffer {
    const len = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (color === 'white') {
        data[i] = w;
      } else if (color === 'pink') {
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.95 * b2 + w * 0.048;
        data[i] = (b0 + b1 + b2 + w * 0.04) * 2.1;
      } else {
        last = (last + 0.022 * w) / 1.022;
        data[i] = last * 3.2;
      }
    }
    return buf;
  }

  public playMusic(track: MusicTrackId) {
    if (track === this.currentTrack) return;
    this.currentTrack = track;
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    if (track === 'silence' || !this.unlocked) return;

    if (track === 'menu') {
      // Dedicated lush twilight anime piano + warm pad + celesta score (Am9 -> Fmaj7 -> Cmaj9 -> G6)
      const prog = [
        { bass: 110.0, arp: [220.0, 261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 261.63], mel: [659.25, 0, 587.33, 523.25, 0, 493.88, 523.25, 0] },
        { bass: 87.31, arp: [174.61, 220.0, 261.63, 329.63, 392.0, 329.63, 261.63, 220.0], mel: [523.25, 0, 0, 659.25, 587.33, 0, 440.0, 0] },
        { bass: 130.81, arp: [261.63, 329.63, 392.0, 493.88, 587.33, 493.88, 392.0, 329.63], mel: [783.99, 0, 659.25, 0, 587.33, 523.25, 493.88, 0] },
        { bass: 98.0, arp: [196.0, 246.94, 293.66, 329.63, 392.0, 329.63, 293.66, 246.94], mel: [587.33, 0, 493.88, 0, 440.0, 0, 392.0, 0] },
      ];
      const stepMs = 460;
      const tickMenu = () => {
        const ctx = this.ensureContext();
        if (!ctx || !this.musicGain || this.currentTrack !== 'menu') return;
        if (ctx.state !== 'running') return;
        const bar = prog[Math.floor(this.step / 8) % prog.length];
        const beat = this.step % 8;
        const now = ctx.currentTime;

        const bus = ctx.createBiquadFilter();
        bus.type = 'lowpass';
        bus.frequency.setValueAtTime(1750, now);
        bus.Q.value = 0.45;
        bus.connect(this.musicGain);

        // Warm sustained string pad swell on beat 0
        if (beat === 0) {
          const padNotes = [bar.bass, bar.arp[1], bar.arp[2], bar.arp[3]];
          const padDur = (stepMs * 8.4) / 1000;
          padNotes.forEach((f, i) => {
            const osc = ctx.createOscillator();
            const env = ctx.createGain();
            osc.type = i === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(i === 0 ? f : f * 0.999, now);
            env.gain.setValueAtTime(0.0001, now);
            env.gain.linearRampToValueAtTime(i === 0 ? 0.14 : 0.048, now + 0.65);
            env.gain.exponentialRampToValueAtTime(0.0001, now + padDur);
            osc.connect(env);
            env.connect(bus);
            osc.start(now);
            osc.stop(now + padDur + 0.1);
          });
        }

        // Rolling felt-piano arpeggio note
        const arpFreq = bar.arp[beat];
        const arpDur = 1.45;
        const pOsc = ctx.createOscillator();
        const pHarm = ctx.createOscillator();
        const pEnv = ctx.createGain();
        const pHarmGain = ctx.createGain();
        pOsc.type = 'sine';
        pOsc.frequency.setValueAtTime(arpFreq, now);
        pHarm.type = 'triangle';
        pHarm.frequency.setValueAtTime(arpFreq * 2, now);
        pHarmGain.gain.value = 0.12;
        const vel = beat === 0 ? 0.14 : beat === 4 ? 0.12 : 0.095;
        pEnv.gain.setValueAtTime(0.0001, now);
        pEnv.gain.linearRampToValueAtTime(vel, now + 0.016);
        pEnv.gain.exponentialRampToValueAtTime(vel * 0.32, now + 0.22);
        pEnv.gain.exponentialRampToValueAtTime(0.0001, now + arpDur);
        pOsc.connect(pEnv);
        pHarm.connect(pHarmGain);
        pHarmGain.connect(pEnv);
        pEnv.connect(bus);
        pOsc.start(now);
        pHarm.start(now);
        pOsc.stop(now + arpDur + 0.08);
        pHarm.stop(now + arpDur + 0.08);

        // Delicate high celesta/bell melody floating over the arpeggio
        const melFreq = bar.mel[beat];
        if (melFreq > 0) {
          const mDur = 1.9;
          const mOsc = ctx.createOscillator();
          const mOvertone = ctx.createOscillator();
          const mEnv = ctx.createGain();
          const mOverGain = ctx.createGain();
          mOsc.type = 'sine';
          mOsc.frequency.setValueAtTime(melFreq, now);
          mOvertone.type = 'sine';
          mOvertone.frequency.setValueAtTime(melFreq * 3, now);
          mOverGain.gain.value = 0.055;
          mEnv.gain.setValueAtTime(0.0001, now);
          mEnv.gain.linearRampToValueAtTime(0.115, now + 0.018);
          mEnv.gain.exponentialRampToValueAtTime(0.032, now + 0.35);
          mEnv.gain.exponentialRampToValueAtTime(0.0001, now + mDur);
          mOsc.connect(mEnv);
          mOvertone.connect(mOverGain);
          mOverGain.connect(mEnv);
          mEnv.connect(bus);
          mOsc.start(now);
          mOvertone.start(now);
          mOsc.stop(now + mDur + 0.08);
          mOvertone.stop(now + mDur + 0.08);
        }

        this.step++;
      };
      tickMenu();
      this.loopTimer = window.setInterval(tickMenu, stepMs);
      return;
    }

    const pattern = TRACK_PATTERNS[track];
    if (!pattern) return;
    this.step = 0;

    const tick = () => {
      const ctx = this.ensureContext();
      if (!ctx || !this.musicGain || this.currentTrack !== track) return;
      if (ctx.state !== 'running') return;

      const chordIndex = Math.floor(this.step / 4) % pattern.chords.length;
      const chord = pattern.chords[chordIndex];
      const now = ctx.currentTime;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(pattern.filterHz, now);
      filter.Q.value = 0.5;
      filter.connect(this.musicGain);

      // Warm Rhodes / felt-piano chords with slight detune
      if (this.step % 4 === 0) {
        chord.forEach((freq, idx) => {
          const baseFreq = idx === 0 ? freq / 2 : freq;
          const dur = (pattern.tempoMs * 4.5) / 1000;
          const osc = ctx.createOscillator();
          const oscSub = ctx.createOscillator();
          const env = ctx.createGain();
          osc.type = idx === 0 ? pattern.bassWave : pattern.wave;
          osc.frequency.setValueAtTime(baseFreq, now);
          oscSub.type = 'sine';
          oscSub.frequency.setValueAtTime(baseFreq * 1.003, now);

          const peak = pattern.gain * (idx === 0 ? 0.34 : 0.14);
          env.gain.setValueAtTime(0.0001, now);
          env.gain.linearRampToValueAtTime(peak, now + 0.08);
          env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

          osc.connect(env);
          oscSub.connect(env);
          env.connect(filter);
          osc.start(now);
          oscSub.start(now);
          osc.stop(now + dur + 0.08);
          oscSub.stop(now + dur + 0.08);
        });
      }

      // Soft felt-piano melody with gentle harmonic overtone
      const note = pattern.melody[this.step % pattern.melody.length];
      if (note > 0) {
        const dur = (pattern.tempoMs * 1.85) / 1000;
        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const env = ctx.createGain();
        const oGain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(note, now);
        overtone.type = 'triangle';
        overtone.frequency.setValueAtTime(note * 2, now);
        oGain.gain.value = 0.14;

        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(pattern.gain * 0.28, now + 0.018);
        env.gain.exponentialRampToValueAtTime(pattern.gain * 0.09, now + 0.18);
        env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

        osc.connect(env);
        overtone.connect(oGain);
        oGain.connect(env);
        env.connect(filter);
        osc.start(now);
        overtone.start(now);
        osc.stop(now + dur + 0.06);
        overtone.stop(now + dur + 0.06);
      }

      this.step++;
    };

    tick();
    this.loopTimer = window.setInterval(tick, pattern.tempoMs);
  }

  public playAmbience(ambience: AmbienceId) {
    if (ambience === this.currentAmbience) return;
    this.currentAmbience = ambience;
    if (this.ambienceSource) {
      try {
        this.ambienceSource.stop();
      } catch {
        // ignore stopped buffer
      }
      this.ambienceSource.disconnect();
      this.ambienceSource = null;
    }
    if (ambience === 'none' || !this.unlocked) return;

    const ctx = this.ensureContext();
    if (!ctx || !this.ambienceGain) return;

    const buffer = this.createNoiseBuffer(ctx, 2.8, ambience === 'rain' ? 'pink' : 'brown');
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = ambience === 'rain' ? 'bandpass' : 'lowpass';
    filter.frequency.value =
      ambience === 'rain' ? 1420 :
      ambience === 'outdoor' ? 460 :
      ambience === 'hospital' ? 240 :
      ambience === 'school' ? 560 : 300;
    filter.Q.value = ambience === 'rain' ? 0.55 : 0.7;

    source.connect(filter);
    filter.connect(this.ambienceGain);
    source.start();
    this.ambienceSource = source;
  }

  public playVoiceBlip(speaker: CharacterId) {
    const pitch = VOICE_PITCH[speaker] ?? 0;
    if (!pitch || this.settings.voiceVolume <= 0.01) return;
    const ctx = this.ctx;
    if (!ctx || !this.voiceGain || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();
    osc.type = 'sine';
    filter.type = 'lowpass';
    filter.frequency.value = 1480;

    const jitter = 0.94 + Math.random() * 0.12;
    osc.frequency.setValueAtTime(pitch * jitter, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * jitter * 0.94, now + 0.036);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.24, now + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.044);
    osc.connect(filter);
    filter.connect(env);
    env.connect(this.voiceGain);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  public playSfx(sfx: SfxId) {
    if (this.settings.sfxVolume <= 0.01) return;
    if (sfx === 'ui_hover') {
      const nowMs = performance.now();
      if (nowMs - this.lastHoverMs < 75) return;
      this.lastHoverMs = nowMs;
    }
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    const tone = (
      freq: number,
      endFreq: number,
      dur: number,
      type: OscillatorType = 'sine',
      vol = 0.25,
      delay = 0,
      filterHz?: number
    ) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + delay);
      osc.frequency.exponentialRampToValueAtTime(Math.max(28, endFreq), now + delay + dur);
      env.gain.setValueAtTime(0.0001, now + delay);
      env.gain.linearRampToValueAtTime(vol, now + delay + 0.01);
      env.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      if (filterHz) {
        const filt = ctx.createBiquadFilter();
        filt.type = 'lowpass';
        filt.frequency.value = filterHz;
        osc.connect(filt);
        filt.connect(env);
      } else {
        osc.connect(env);
      }
      env.connect(this.sfxGain!);
      osc.start(now + delay);
      osc.stop(now + delay + dur + 0.05);
    };

    const foleyNoise = (
      dur: number,
      filterType: BiquadFilterType,
      filterHz: number,
      q: number,
      vol: number,
      delay = 0,
      color: 'white' | 'pink' | 'brown' = 'pink',
      endFreqHz?: number,
      decayPow = 1.4
    ) => {
      const buf = this.createNoiseBuffer(ctx, dur, color);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] *= Math.pow(1 - i / data.length, decayPow);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filt = ctx.createBiquadFilter();
      filt.type = filterType;
      filt.frequency.setValueAtTime(filterHz, now + delay);
      if (endFreqHz) {
        filt.frequency.exponentialRampToValueAtTime(Math.max(40, endFreqHz), now + delay + dur);
      }
      filt.Q.value = q;
      const env = ctx.createGain();
      env.gain.setValueAtTime(vol, now + delay);
      env.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      src.connect(filt);
      filt.connect(env);
      env.connect(this.sfxGain!);
      src.start(now + delay);
    };

    const glassTinkle = (count: number, startDelay: number, spreadSec: number, vol: number) => {
      for (let i = 0; i < count; i++) {
        const d = startDelay + Math.random() * spreadSec;
        const f = 2200 + Math.random() * 3400;
        tone(f, f * 0.86, 0.045 + Math.random() * 0.06, 'triangle', vol * (0.55 + Math.random() * 0.45), d);
      }
    };

    switch (sfx) {
      case 'ui_hover':
        // Ultra-subtle tactile wooden brush
        foleyNoise(0.028, 'bandpass', 1450, 2.2, 0.075, 0, 'pink');
        break;
      case 'click':
        // Soft warm wooden tap (never a digital beep)
        tone(290, 155, 0.042, 'sine', 0.16, 0, 900);
        foleyNoise(0.024, 'bandpass', 1900, 1.8, 0.11, 0, 'pink');
        break;
      case 'advance':
        // Subtle paper-tick page advance
        foleyNoise(0.04, 'bandpass', 1200, 1.4, 0.09, 0, 'pink');
        tone(340, 260, 0.032, 'sine', 0.07);
        break;
      case 'choice':
        // Warm wooden double-chime + gentle shimmer
        tone(440, 440, 0.14, 'sine', 0.16, 0);
        tone(659.25, 659.25, 0.24, 'sine', 0.18, 0.055);
        foleyNoise(0.03, 'bandpass', 2100, 2, 0.08, 0, 'pink');
        break;
      case 'notification':
        tone(587.33, 587.33, 0.14, 'sine', 0.2, 0);
        tone(880, 880, 0.28, 'sine', 0.2, 0.08);
        break;
      case 'phone_vibe':
        tone(118, 112, 0.13, 'sawtooth', 0.12, 0, 280);
        tone(118, 112, 0.13, 'sawtooth', 0.11, 0.2, 280);
        foleyNoise(0.11, 'bandpass', 420, 2.4, 0.07, 0, 'pink');
        tone(783.99, 1046.5, 0.22, 'sine', 0.16, 0.34);
        break;
      case 'clue':
        // Resonant glass-marimba harmonic reveal
        tone(392.0, 392.0, 0.32, 'sine', 0.18, 0);
        tone(493.88, 493.88, 0.36, 'sine', 0.18, 0.09);
        tone(587.33, 587.33, 0.45, 'sine', 0.2, 0.18);
        tone(783.99, 783.99, 0.65, 'triangle', 0.13, 0.27, 2200);
        break;
      case 'warm_swell':
        tone(261.63, 261.63, 0.85, 'sine', 0.16, 0);
        tone(329.63, 329.63, 0.9, 'sine', 0.14, 0.08);
        tone(392.0, 392.0, 1.05, 'sine', 0.14, 0.16);
        foleyNoise(0.5, 'lowpass', 620, 0.8, 0.08, 0.04, 'pink');
        break;
      case 'door':
        // Metallic latch click + wooden creak + damped thud
        foleyNoise(0.035, 'highpass', 1800, 1.2, 0.2, 0, 'white');
        tone(220, 130, 0.18, 'triangle', 0.08, 0.05, 650);
        tone(95, 42, 0.24, 'sine', 0.34, 0.14);
        foleyNoise(0.16, 'lowpass', 360, 0.9, 0.24, 0.14, 'brown');
        break;
      case 'footsteps':
        // Three natural gravel/hallway steps
        foleyNoise(0.09, 'bandpass', 310, 1.1, 0.22, 0, 'pink');
        tone(104, 52, 0.09, 'sine', 0.2, 0);
        foleyNoise(0.09, 'bandpass', 360, 1.1, 0.19, 0.29, 'pink');
        tone(98, 48, 0.09, 'sine', 0.18, 0.29);
        foleyNoise(0.08, 'bandpass', 320, 1.2, 0.14, 0.57, 'pink');
        tone(92, 46, 0.08, 'sine', 0.14, 0.57);
        break;
      case 'glass_crack':
        // Crisp crack + secondary fractures + falling shards
        foleyNoise(0.08, 'highpass', 3600, 0.8, 0.36, 0, 'white');
        foleyNoise(0.28, 'bandpass', 2800, 1.4, 0.28, 0.02, 'white', 1200);
        glassTinkle(9, 0.03, 0.32, 0.12);
        tone(1120, 320, 0.16, 'sawtooth', 0.1, 0, 1800);
        break;
      case 'thunder':
        // Distant crack into deep stereo-like rolling brown thunder
        foleyNoise(0.18, 'highpass', 1800, 0.7, 0.26, 0, 'white');
        foleyNoise(2.1, 'lowpass', 240, 0.65, 0.52, 0.04, 'brown', 62, 1.15);
        foleyNoise(1.4, 'bandpass', 420, 0.8, 0.2, 0.18, 'pink', 110, 1.5);
        tone(68, 32, 1.35, 'sine', 0.28, 0.04);
        break;
      case 'lightning_crack':
        // Close-range sharp whip snap + massive rolling thunder
        foleyNoise(0.075, 'highpass', 3200, 0.65, 0.52, 0, 'white');
        foleyNoise(0.24, 'bandpass', 1450, 1.0, 0.36, 0.02, 'white', 380);
        foleyNoise(2.25, 'lowpass', 260, 0.6, 0.56, 0.06, 'brown', 58, 1.1);
        tone(92, 34, 0.9, 'sawtooth', 0.18, 0.03, 210);
        break;
      case 'cabin_groan':
        // Eerie pressurized metal hull creak + wind shear
        tone(162, 128, 1.05, 'sawtooth', 0.11, 0, 360);
        tone(167, 134, 0.98, 'sawtooth', 0.09, 0.08, 420);
        foleyNoise(1.5, 'bandpass', 280, 1.6, 0.26, 0, 'brown', 140, 1.2);
        foleyNoise(0.9, 'bandpass', 950, 2.2, 0.09, 0.2, 'pink', 480);
        break;
      case 'crash':
        // Multi-stage plane impact: hull slam + turbine shriek + windshield shatter + debris rumble
        tone(112, 28, 1.1, 'sine', 0.58, 0);
        foleyNoise(0.32, 'highpass', 2400, 0.7, 0.48, 0, 'white');
        foleyNoise(2.15, 'lowpass', 380, 0.55, 0.62, 0.02, 'brown', 65, 1.15);
        // Metallic hull tearing groan
        tone(220, 74, 0.85, 'sawtooth', 0.18, 0.04, 520);
        tone(1520, 420, 0.62, 'sawtooth', 0.08, 0.06, 1600);
        // Spiderweb glass shatter + raining shards
        foleyNoise(0.28, 'bandpass', 3400, 1.1, 0.36, 0.05, 'white', 1100);
        glassTinkle(14, 0.08, 0.68, 0.13);
        // Secondary cabin thump
        tone(84, 34, 0.55, 'sine', 0.38, 0.36);
        break;
      case 'alert_strobe':
        tone(680, 660, 0.14, 'triangle', 0.14, 0, 1400);
        tone(520, 500, 0.16, 'triangle', 0.12, 0.22, 1200);
        break;
      case 'slam':
        tone(132, 42, 0.28, 'sine', 0.46, 0);
        foleyNoise(0.22, 'lowpass', 480, 0.9, 0.38, 0, 'brown', 95);
        foleyNoise(0.08, 'bandpass', 1400, 1.4, 0.16, 0, 'pink');
        break;
      case 'blink_wake':
        // Muffled hospital air opening from groggy silence
        foleyNoise(0.75, 'lowpass', 190, 0.8, 0.16, 0, 'pink', 980, 0.9);
        tone(180, 260, 0.6, 'sine', 0.08, 0.08);
        break;
      case 'heartbeat':
        // True muffled lub-dub thump
        tone(68, 38, 0.18, 'sine', 0.48, 0);
        foleyNoise(0.11, 'lowpass', 120, 1.4, 0.18, 0, 'brown');
        tone(62, 34, 0.2, 'sine', 0.34, 0.23);
        foleyNoise(0.11, 'lowpass', 110, 1.4, 0.12, 0.23, 'brown');
        break;
      case 'page_flip':
        foleyNoise(0.14, 'bandpass', 1650, 1.6, 0.22, 0, 'pink', 920);
        break;
      case 'power_out':
        // Heavy breaker clunk + descending transformer hum + fading room hush
        foleyNoise(0.06, 'bandpass', 900, 1.5, 0.34, 0, 'white');
        tone(280, 32, 0.85, 'sawtooth', 0.22, 0.02, 460);
        foleyNoise(0.6, 'lowpass', 420, 0.8, 0.24, 0.04, 'brown', 70);
        break;
      case 'save':
        tone(493.88, 493.88, 0.12, 'sine', 0.16, 0);
        tone(659.25, 783.99, 0.26, 'sine', 0.18, 0.08);
        break;
      case 'ending':
        tone(392, 392, 0.55, 'sine', 0.2, 0);
        tone(493.88, 493.88, 0.65, 'sine', 0.2, 0.18);
        tone(587.33, 587.33, 0.75, 'sine', 0.2, 0.34);
        tone(783.99, 783.99, 1.45, 'sine', 0.26, 0.52);
        break;
    }
  }

  public stopAll() {
    this.playMusic('silence');
    this.playAmbience('none');
  }
}

export const audioEngine = new UniversalAudioEngine();
