// Web Audio API based ambient audio synthesizer - zero external files
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.ambientGain = null;
    this.isPlaying = false;
    this.oscillators = [];
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleAmbient() {
    this.init();
    if (this.isPlaying) {
      this.stopAmbient();
      return false;
    } else {
      this.startAmbient();
      return true;
    }
  }

  startAmbient() {
    if (this.isPlaying) return;
    this.isPlaying = true;

    // Create master ambient gain
    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.setValueAtTime(0.01, this.ctx.currentTime);
    this.ambientGain.gain.exponentialRampToValueAtTime(0.08, this.ctx.currentTime + 3);
    this.ambientGain.connect(this.ctx.destination);

    // Deep harmonic frequencies for cinematic abyss vibe (F# minor drone)
    const freqs = [92.5, 138.59, 185.0, 277.18];
    this.oscillators = freqs.map((f, idx) => {
      const osc = this.ctx.createOscillator();
      const pan = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, this.ctx.currentTime);

      if (pan) {
        pan.pan.setValueAtTime((idx - 1.5) * 0.4, this.ctx.currentTime);
        osc.connect(pan);
        pan.connect(this.ambientGain);
      } else {
        osc.connect(this.ambientGain);
      }
      osc.start();
      return osc;
    });
  }

  stopAmbient() {
    if (!this.isPlaying) return;
    if (this.ambientGain) {
      this.ambientGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 1.2);
      setTimeout(() => {
        this.oscillators.forEach(osc => {
          try { osc.stop(); } catch(e) {}
        });
        this.oscillators = [];
        this.isPlaying = false;
      }, 1200);
    } else {
      this.isPlaying = false;
    }
  }

  playBlip(freq = 880, type = 'sine') {
    if (!this.isPlaying) return;
    try {
      this.init();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.12);
    } catch(e) {}
  }
}

export const sound = new SoundEngine();
