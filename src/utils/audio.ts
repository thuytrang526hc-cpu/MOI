// Web Audio API synthesizer for playful classroom-friendly SFX, gentle background music,
// realistic musical instruments (drum, guitar, bell), and expressive Vietnamese TTS via /api/tts.

export type VoicePersona = 'teacher' | 'ener' | 'summary';

export interface NarrationState {
  status: 'idle' | 'loading' | 'playing';
  activeId: string | null;
  error: string | null;
  preferredPersona: 'teacher' | 'ener';
}

type NarrationListener = (state: NarrationState) => void;

class SoundEngine {
  private ctx: AudioContext | null = null;
  private sfxEnabled = true;
  private musicEnabled = false;
  private musicInterval: number | null = null;
  private musicStep = 0;

  // Expressive TTS playback state & cache
  private audioCache = new Map<string, string>();
  private currentAudio: HTMLAudioElement | null = null;
  private activeAbortController: AbortController | null = null;
  private narrationState: NarrationState = {
    status: 'idle',
    activeId: null,
    error: null,
    preferredPersona: 'teacher',
  };
  private listeners = new Set<NarrationListener>();

  private emitNarration() {
    const snapshot = { ...this.narrationState };
    this.listeners.forEach((fn) => fn(snapshot));
  }

  public getNarrationState(): NarrationState {
    return { ...this.narrationState };
  }

  public subscribeNarration(listener: NarrationListener): () => void {
    this.listeners.add(listener);
    listener(this.getNarrationState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  public setPreferredPersona(persona: 'teacher' | 'ener') {
    this.narrationState = { ...this.narrationState, preferredPersona: persona };
    this.emitNarration();
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
  }

  public isSfxEnabled() {
    return this.sfxEnabled;
  }

  public isMusicEnabled() {
    return this.musicEnabled;
  }

  public toggleMusic(force?: boolean): boolean {
    const next = force !== undefined ? force : !this.musicEnabled;
    this.musicEnabled = next;
    if (next) {
      this.startBackgroundMusic();
    } else {
      this.stopBackgroundMusic();
    }
    return this.musicEnabled;
  }

  private startBackgroundMusic() {
    if (this.musicInterval !== null) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const melody = [
      523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33,
      523.25, 587.33, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25,
    ];
    this.musicStep = 0;

    const playNote = () => {
      if (!this.musicEnabled) return;
      const audioCtx = this.ensureContext();
      if (!audioCtx) return;

      const freq = melody[this.musicStep % melody.length];
      this.musicStep++;

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.028, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.42);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.45);
    };

    playNote();
    this.musicInterval = window.setInterval(playNote, 520);
  }

  private stopBackgroundMusic() {
    if (this.musicInterval !== null) {
      window.clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }

  public playClick() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.06);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  public playSuccess() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = now + i * 0.085;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.14, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  }

  public playGentleHint() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [440, 392];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + i * 0.12;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.08, t + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.22);
    });
  }

  public playCrystalFanfare() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    chord.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + i * 0.1;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.14, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.75);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.8);
    });
  }

  public playDrum() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(175, now);
    osc.frequency.exponentialRampToValueAtTime(58, now + 0.22);
    gain.gain.setValueAtTime(0.55, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.4);

    const bufferSize = ctx.sampleRate * 0.06;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 950;
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.28, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);
  }

  public playGuitar() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [196.0, 246.94, 293.66, 392.0, 493.88];
    freqs.forEach((freq, idx) => {
      const t = now + idx * 0.045;
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, t);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, t);
      filter.frequency.exponentialRampToValueAtTime(520, t + 0.7);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.11, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.95);

      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      osc2.start(t);
      osc.stop(t + 1.0);
      osc2.stop(t + 1.0);
    });
  }

  public playBell() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const partials = [
      { freq: 880, gain: 0.24, decay: 1.4 },
      { freq: 1760, gain: 0.14, decay: 1.1 },
      { freq: 2637, gain: 0.08, decay: 0.8 },
      { freq: 3520, gain: 0.05, decay: 0.5 },
    ];
    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(p.gain, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + p.decay);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + p.decay + 0.05);
    });
  }

  private base64ToWavUrl(base64: string, mimeType = 'audio/wav'): string {
    const binary = window.atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: mimeType });
    return URL.createObjectURL(blob);
  }

  private speakFallbackBrowser(text: string, clipId: string) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this.narrationState = { ...this.narrationState, status: 'idle', activeId: null };
      this.emitNarration();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'vi-VN';
      utterance.rate = 0.94;
      utterance.pitch = 1.08;
      const voices = window.speechSynthesis.getVoices();
      const viVoice = voices.find((v) => v.lang.toLowerCase().startsWith('vi'));
      if (viVoice) utterance.voice = viVoice;

      utterance.onstart = () => {
        this.narrationState = { ...this.narrationState, status: 'playing', activeId: clipId };
        this.emitNarration();
      };
      utterance.onend = () => {
        if (this.narrationState.activeId === clipId) {
          this.narrationState = { ...this.narrationState, status: 'idle', activeId: null };
          this.emitNarration();
        }
      };
      utterance.onerror = () => {
        if (this.narrationState.activeId === clipId) {
          this.narrationState = { ...this.narrationState, status: 'idle', activeId: null };
          this.emitNarration();
        }
      };
      window.speechSynthesis.speak(utterance);
    } catch {
      this.narrationState = { ...this.narrationState, status: 'idle', activeId: null };
      this.emitNarration();
    }
  }

  public async speakVietnamese(
    text: string,
    options?: { id?: string; persona?: VoicePersona }
  ) {
    if (typeof window === 'undefined') return;
    const clipId = options?.id || text.slice(0, 48);

    // Clicking the same active clip toggles stop
    if (
      this.narrationState.activeId === clipId &&
      (this.narrationState.status === 'loading' || this.narrationState.status === 'playing')
    ) {
      this.stopSpeaking();
      return;
    }

    this.stopSpeaking();

    const persona: VoicePersona = options?.persona ?? this.narrationState.preferredPersona;
    const cacheKey = `${persona}:${text}`;

    const playAudioUrl = (url: string) => {
      const audio = new Audio(url);
      this.currentAudio = audio;
      this.narrationState = {
        ...this.narrationState,
        status: 'playing',
        activeId: clipId,
        error: null,
      };
      this.emitNarration();

      audio.onended = () => {
        if (this.currentAudio === audio) {
          this.currentAudio = null;
          this.narrationState = {
            ...this.narrationState,
            status: 'idle',
            activeId: null,
          };
          this.emitNarration();
        }
      };

      audio.onerror = () => {
        if (this.currentAudio === audio) {
          this.currentAudio = null;
          this.speakFallbackBrowser(text, clipId);
        }
      };

      audio.play().catch(() => {
        this.speakFallbackBrowser(text, clipId);
      });
    };

    const cachedUrl = this.audioCache.get(cacheKey);
    if (cachedUrl) {
      playAudioUrl(cachedUrl);
      return;
    }

    const controller = new AbortController();
    this.activeAbortController = controller;
    this.narrationState = {
      ...this.narrationState,
      status: 'loading',
      activeId: clipId,
      error: null,
    };
    this.emitNarration();

    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, persona }),
        signal: controller.signal,
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || `HTTP ${res.status}`);
      }

      const data = (await res.json()) as { audioBase64?: string; mimeType?: string };
      if (!data.audioBase64) {
        throw new Error('Không có dữ liệu âm thanh.');
      }

      if (controller.signal.aborted) return;

      const wavUrl = this.base64ToWavUrl(data.audioBase64, data.mimeType || 'audio/wav');
      this.audioCache.set(cacheKey, wavUrl);
      this.activeAbortController = null;
      playAudioUrl(wavUrl);
    } catch (err) {
      if (controller.signal.aborted) return;
      const errMsg = err instanceof Error ? err.message : 'Lỗi kết nối giọng thuyết minh';
      this.narrationState = {
        ...this.narrationState,
        error: errMsg,
      };
      this.emitNarration();
      // Graceful fallback to browser speech synthesis if server TTS is unreachable
      this.speakFallbackBrowser(text, clipId);
    }
  }

  public stopSpeaking() {
    if (this.activeAbortController) {
      this.activeAbortController.abort();
      this.activeAbortController = null;
    }
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (this.narrationState.status !== 'idle' || this.narrationState.activeId !== null) {
      this.narrationState = {
        ...this.narrationState,
        status: 'idle',
        activeId: null,
      };
      this.emitNarration();
    }
  }
}

export const soundEngine = new SoundEngine();
