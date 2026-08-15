// Native Web Audio API — futuristic neon UI + medical chimes

class SoundManager {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  setEnabled(v) {
    this.enabled = !!v;
  }

  initCtx() {
    if (!this.enabled) return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx?.state === 'suspended') this.ctx.resume();
  }

  _tone(freq, start, dur, type = 'sine', vol = 0.22, dest = null) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(vol, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
    osc.connect(gain);
    gain.connect(dest || this.ctx.destination);
    osc.start(start);
    osc.stop(start + dur + 0.05);
  }

  playClick() {
    try {
      this.initCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      this._tone(920, now, 0.06, 'square', 0.08);
      this._tone(1400, now + 0.03, 0.05, 'sine', 0.06);
    } catch (e) {
      console.warn('click sound', e);
    }
  }

  playWhoosh() {
    try {
      this.initCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const bufferSize = this.ctx.sampleRate * 0.25;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      const src = this.ctx.createBufferSource();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(400, now);
      filter.frequency.exponentialRampToValueAtTime(2800, now + 0.22);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      src.buffer = buffer;
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      src.start(now);
    } catch (e) {
      console.warn('whoosh', e);
    }
  }

  playNeonBlip() {
    try {
      this.initCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      this._tone(660, now, 0.1, 'triangle', 0.12);
      this._tone(990, now + 0.08, 0.12, 'sine', 0.1);
    } catch (e) {
      console.warn('neon blip', e);
    }
  }

  playScanBeep() {
    try {
      this.initCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      for (let i = 0; i < 5; i++) {
        this._tone(1200 + i * 80, now + i * 0.07, 0.05, 'square', 0.06);
      }
    } catch (e) {
      console.warn('scan', e);
    }
  }

  playCallChime() {
    try {
      this.initCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      this._tone(587.33, now, 0.45, 'sine', 0.28);
      this._tone(880.0, now + 0.22, 0.55, 'sine', 0.26);
      this._tone(1174.66, now + 0.45, 0.4, 'triangle', 0.12);
    } catch (e) {
      console.warn('Sound chime error:', e);
    }
  }

  playSuccessChime() {
    try {
      this.initCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      this._tone(523.25, now, 0.2, 'triangle', 0.18);
      this._tone(659.25, now + 0.12, 0.22, 'triangle', 0.16);
      this._tone(783.99, now + 0.24, 0.35, 'sine', 0.14);
    } catch (e) {
      console.warn('Success sound error:', e);
    }
  }

  playDissolve() {
    try {
      this.initCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      this._tone(440, now, 0.3, 'sawtooth', 0.08);
      this._tone(220, now + 0.1, 0.4, 'sine', 0.1);
    } catch (e) {
      console.warn('dissolve', e);
    }
  }

  speak(text) {
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.95;
        utterance.pitch = 1.05;
        utterance.lang = 'uz-UZ';
        window.speechSynthesis.speak(utterance);
      }
    } catch (e) {
      console.warn('Speech synthesis error:', e);
    }
  }
}

export const soundManager = new SoundManager();
