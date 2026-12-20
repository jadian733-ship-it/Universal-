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
    tempoMs: 560,
    chords: [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 349.23],
      [196.0, 246.94, 293.66, 392.0],
    ],
    melody: [523.25, 659.25, 587.33, 493.88, 523.25, 392.0, 440.0, 493.88],
    wave: 'triangle',
    bassWave: 'sine',
    gain: 0.24,
    filterHz: 1850,
  },
  hospital: {
    tempoMs: 820,
    chords: [
      [293.66, 349.23, 440.0, 523.25],
      [261.63, 329.63, 392.0],
      [220.0, 261.63, 329.63],
      [233.08, 293.66, 349.23],
    ],
    melody: [440, 0, 523.25, 0, 392, 0, 349.23, 0],
    wave: 'sine',
    bassWave: 'sine',
    gain: 0.17,
    filterHz: 1180,
  },
  house: {
    tempoMs: 415,
    chords: [
      [261.63, 329.63, 392.0],
      [196.0, 246.94, 293.66],
      [220.0, 261.63, 329.63],
      [174.61, 220.0, 261.63],
    ],
    melody: [523.25, 493.88, 440.0, 392.0, 440.0, 523.25, 587.33, 523.25],
    wave: 'triangle',
    bassWave: 'sine',
    gain: 0.2,
    filterHz: 2250,
  },
  school: {
    tempoMs: 385,
    chords: [
      [293.66, 369.99, 440.0],
      [246.94, 293.66, 369.99],
      [196.0, 246.94, 293.66],
      [220.0, 277.18, 329.63],
    ],
    melody: [587.33, 659.25, 739.99, 659.25, 587.33, 493.88, 554.37, 587.33],
    wave: 'triangle',
    bassWave: 'sine',
    gain: 0.18,
    filterHz: 2450,
  },
  comedy: {
    tempoMs: 295,
    chords: [
      [329.63, 392.0, 493.88],
      [293.66, 369.99, 440.0],
      [261.63, 329.63, 392.0],
      [246.94, 293.66, 392.0],
    ],
    melody: [659.25, 0, 587.33, 523.25, 493.88, 523.25, 659.25, 0],
    wave: 'triangle',
    bassWave: 'triangle',
    gain: 0.16,
    filterHz: 2650,
  },
  mystery: {
    tempoMs: 510,
    chords: [
      [220.0, 261.63, 329.63],
      [196.0, 233.08, 293.66],
      [174.61, 207.65, 261.63],
      [164.81, 207.65, 246.94],
    ],
    melody: [659.25, 0, 622.25, 0, 523.25, 493.88, 440.0, 0],
    wave: 'sine',
    bassWave: 'triangle',
    gain: 0.21,
    filterHz: 1120,
  },
  suspense: {
    tempoMs: 360,
    chords: [
      [146.83, 174.61, 220.0],
      [138.59, 174.61, 220.0],
      [130.81, 164.81, 196.0],
      [123.47, 155.56, 185.0],
    ],
    melody: [293.66, 0, 311.13, 0, 293.66, 0, 277.18, 0],
    wave: 'sawtooth',
    bassWave: 'triangle',
    gain: 0.13,
    filterHz: 700,
  },
  emotional: {
    tempoMs: 740,
    chords: [
      [261.63, 329.63, 392.0, 493.88],
      [246.94, 293.66, 392.0],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
    ],
    melody: [523.25, 493.88, 392.0, 440.0, 523.25, 587.33, 493.88, 392.0],
    wave: 'sine',
    bassWave: 'sine',
    gain: 0.22,
    filterHz: 1450,
  },
  romantic: {
    tempoMs: 680,
    chords: [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [196.0, 246.94, 293.66, 392.0],
      [174.61, 220.0, 261.63, 329.63],
    ],
    melody: [659.25, 587.33, 523.25, 493.88, 523.25, 659.25, 783.99, 659.25],
    wave: 'sine',
    bassWave: 'sine',
    gain: 0.2,
    filterHz: 1600,
  },
  climax: {
    tempoMs: 300,
    chords: [
      [220.0, 261.63, 329.63, 440.0],
      [174.61, 220.0, 261.63, 349.23],
      [261.63, 329.63, 392.0, 523.25],
      [196.0, 246.94, 293.66, 392.0],
    ],
    melody: [659.25, 587.33, 523.25, 659.25, 783.99, 659.25, 587.33, 493.88],
    wave: 'sawtooth',
    bassWave: 'triangle',
    gain: 0.16,
    filterHz: 1520,
  },
};

const VOICE_PITCH: Record<CharacterId, number> = {
  protagonist: 265,
  ethan: 290,
  olivia: 445,
  chloe: 525,
  madison: 405,
  sophie: 470,
  amelia: 550,
  daniel: 190,
  elena: 430,
  doctor: 215,
  narrator: 0,
};

class UniversalAudioEngine {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFeedback: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private voiceGain: GainNode | null = null;
  private ambienceGain: GainNode | null = null;
  private ambienceSource: AudioBufferSourceNode | null = null;
  private currentTrack: MusicTrackId = 'silence';
  private currentAmbience: AmbienceId = 'none';
  private loopTimer: number | null = null;
  private step = 0;
  private unlocked = false;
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

      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.voiceGain = this.ctx.createGain();
      this.ambienceGain = this.ctx.createGain();

      // Warm room echo bus for anime piano-pad atmosphere
      this.delayNode = this.ctx.createDelay(0.6);
      this.delayNode.delayTime.value = 0.24;
      this.delayFeedback = this.ctx.createGain();
      this.delayFeedback.gain.value = 0.28;
      const wetFilter = this.ctx.createBiquadFilter();
      wetFilter.type = 'lowpass';
      wetFilter.frequency.value = 1400;

      this.musicGain.connect(this.ctx.destination);
      this.musicGain.connect(this.delayNode);
      this.delayNode.connect(wetFilter);
      wetFilter.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delayNode);
      wetFilter.connect(this.ctx.destination);

      this.sfxGain.connect(this.ctx.destination);
      this.voiceGain.connect(this.ctx.destination);
      this.ambienceGain.connect(this.ctx.destination);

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
    this.sfxGain.gain.setTargetAtTime(this.settings.sfxVolume * 0.72, now, 0.05);
    this.voiceGain.gain.setTargetAtTime(this.settings.voiceVolume * 0.24, now, 0.04);
    this.ambienceGain.gain.setTargetAtTime(this.settings.sfxVolume * 0.16, now, 0.2);
  }

  public playMusic(track: MusicTrackId) {
    if (track === this.currentTrack) return;
    this.currentTrack = track;
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    if (track === 'silence' || !this.unlocked) return;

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
      filter.connect(this.musicGain);

      if (this.step % 4 === 0) {
        chord.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const env = ctx.createGain();
          osc.type = idx === 0 ? pattern.bassWave : pattern.wave;
          osc.frequency.setValueAtTime(idx === 0 ? freq / 2 : freq, now);
          const dur = (pattern.tempoMs * 4.4) / 1000;
          env.gain.setValueAtTime(0.0001, now);
          env.gain.linearRampToValueAtTime(pattern.gain * (idx === 0 ? 0.36 : 0.15), now + 0.1);
          env.gain.exponentialRampToValueAtTime(0.0001, now + dur);
          osc.connect(env);
          env.connect(filter);
          osc.start(now);
          osc.stop(now + dur + 0.06);
        });
      }

      const note = pattern.melody[this.step % pattern.melody.length];
      if (note > 0) {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = pattern.wave === 'sawtooth' ? 'triangle' : pattern.wave;
        osc.frequency.setValueAtTime(note, now);
        const dur = (pattern.tempoMs * 1.55) / 1000;
        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(pattern.gain * 0.25, now + 0.015);
        env.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(env);
        env.connect(filter);
        osc.start(now);
        osc.stop(now + dur + 0.05);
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

    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.02 * white) / 1.02;
      data[i] = lastOut * 2.8;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = ambience === 'rain' ? 'bandpass' : 'lowpass';
    filter.frequency.value =
      ambience === 'rain' ? 1480 :
      ambience === 'outdoor' ? 500 :
      ambience === 'hospital' ? 280 :
      ambience === 'school' ? 620 : 340;
    filter.Q.value = ambience === 'rain' ? 0.65 : 0.8;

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
    osc.type = 'triangle';
    filter.type = 'lowpass';
    filter.frequency.value = 1800;

    const jitter = 0.93 + Math.random() * 0.14;
    osc.frequency.setValueAtTime(pitch * jitter, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * jitter * 0.92, now + 0.042);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.32, now + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.052);
    osc.connect(filter);
    filter.connect(env);
    env.connect(this.voiceGain);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  public playSfx(sfx: SfxId) {
    if (this.settings.sfxVolume <= 0.01) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    const tone = (
      freq: number,
      endFreq: number,
      dur: number,
      type: OscillatorType = 'sine',
      vol = 0.3,
      delay = 0
    ) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + delay);
      osc.frequency.exponentialRampToValueAtTime(Math.max(36, endFreq), now + delay + dur);
      env.gain.setValueAtTime(0.0001, now + delay);
      env.gain.linearRampToValueAtTime(vol, now + delay + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      osc.connect(env);
      env.connect(this.sfxGain!);
      osc.start(now + delay);
      osc.stop(now + delay + dur + 0.03);
    };

    const noiseBurst = (dur: number, filterHz: number, vol = 0.25, delay = 0) => {
      const len = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.35);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filt = ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.value = filterHz;
      filt.Q.value = 0.9;
      const env = ctx.createGain();
      env.gain.setValueAtTime(vol, now + delay);
      env.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      src.connect(filt);
      filt.connect(env);
      env.connect(this.sfxGain!);
      src.start(now + delay);
    };

    switch (sfx) {
      case 'click':
        tone(760, 560, 0.05, 'triangle', 0.22);
        break;
      case 'advance':
        tone(460, 580, 0.045, 'sine', 0.14);
        break;
      case 'choice':
        tone(523.25, 659.25, 0.08, 'triangle', 0.24);
        tone(783.99, 987.77, 0.12, 'sine', 0.18, 0.045);
        break;
      case 'notification':
        tone(659.25, 659.25, 0.085, 'sine', 0.24);
        tone(987.77, 987.77, 0.2, 'triangle', 0.24, 0.075);
        break;
      case 'phone_vibe':
        tone(142, 138, 0.12, 'sawtooth', 0.1);
        tone(142, 138, 0.12, 'sawtooth', 0.09, 0.18);
        tone(880, 1174.66, 0.16, 'sine', 0.22, 0.26);
        break;
      case 'clue':
        tone(440, 440, 0.16, 'triangle', 0.22);
        tone(554.37, 554.37, 0.18, 'triangle', 0.22, 0.09);
        tone(659.25, 659.25, 0.36, 'sine', 0.28, 0.18);
        tone(880, 880, 0.42, 'sine', 0.16, 0.28);
        break;
      case 'warm_swell':
        tone(261.63, 261.63, 0.65, 'sine', 0.2);
        tone(329.63, 329.63, 0.72, 'sine', 0.18, 0.08);
        tone(392.0, 392.0, 0.85, 'triangle', 0.16, 0.16);
        noiseBurst(0.28, 600, 0.12, 0.04);
        break;
      case 'door':
        tone(110, 56, 0.2, 'triangle', 0.36);
        noiseBurst(0.11, 820, 0.22);
        noiseBurst(0.18, 320, 0.24, 0.08);
        break;
      case 'footsteps':
        noiseBurst(0.08, 280, 0.19);
        tone(112, 62, 0.08, 'sine', 0.2);
        noiseBurst(0.08, 300, 0.18, 0.26);
        tone(104, 58, 0.08, 'sine', 0.19, 0.26);
        break;
      case 'glass_crack':
        noiseBurst(0.32, 3400, 0.38);
        tone(1620, 420, 0.26, 'sawtooth', 0.16);
        noiseBurst(0.24, 5200, 0.24, 0.05);
        break;
      case 'thunder':
        noiseBurst(1.35, 190, 0.48);
        tone(86, 36, 1.05, 'sawtooth', 0.2);
        noiseBurst(0.9, 420, 0.22, 0.14);
        break;
      case 'heartbeat':
        tone(70, 40, 0.16, 'sine', 0.45);
        tone(64, 38, 0.19, 'sine', 0.34, 0.22);
        break;
      case 'page_flip':
        noiseBurst(0.14, 1750, 0.22);
        break;
      case 'power_out':
        tone(340, 38, 0.62, 'sawtooth', 0.26);
        noiseBurst(0.3, 480, 0.24);
        break;
      case 'save':
        tone(523.25, 523.25, 0.09, 'sine', 0.2);
        tone(659.25, 783.99, 0.2, 'triangle', 0.22, 0.075);
        break;
      case 'ending':
        tone(392, 392, 0.45, 'sine', 0.22);
        tone(493.88, 493.88, 0.5, 'sine', 0.22, 0.16);
        tone(587.33, 587.33, 0.55, 'triangle', 0.22, 0.3);
        tone(783.99, 783.99, 1.15, 'sine', 0.3, 0.45);
        break;
    }
  }

  public stopAll() {
    this.playMusic('silence');
    this.playAmbience('none');
  }
}

export const audioEngine = new UniversalAudioEngine();
