// Bred RACING 2.0 — Motor de Áudio Web Audio com 2 Trilhas (Menu Chill Synthwave vs Corrida Eurobeat)
window.BredRacing = window.BredRacing || {};

(function (BR) {
  const midiToFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);

  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.muted = false;
      this.musicTimer = null;
      this.musicStep = 0;
      this.musicMode = "menu"; // "menu" | "race"
      this.engineOsc = null;
      this.engineGain = null;
      this.engineFilter = null;
      this.sirenOsc = null;
      this.sirenGain = null;
      this.sirenPhase = 0;
      this.initialized = false;
    }

    init() {
      if (this.initialized) {
        if (this.ctx && this.ctx.state === "suspended") {
          this.ctx.resume().catch(() => {});
        }
        return;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;

      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.45;
      this.master.connect(this.ctx.destination);

      // Continuous engine synth
      this.engineOsc = this.ctx.createOscillator();
      this.engineOsc.type = "sawtooth";
      this.engineOsc.frequency.value = 55;

      this.engineFilter = this.ctx.createBiquadFilter();
      this.engineFilter.type = "lowpass";
      this.engineFilter.frequency.value = 280;

      this.engineGain = this.ctx.createGain();
      this.engineGain.gain.value = 0;

      this.engineOsc.connect(this.engineFilter);
      this.engineFilter.connect(this.engineGain);
      this.engineGain.connect(this.master);
      this.engineOsc.start();

      // Continuous police siren
      this.sirenOsc = this.ctx.createOscillator();
      this.sirenOsc.type = "triangle";
      this.sirenOsc.frequency.value = 660;
      this.sirenGain = this.ctx.createGain();
      this.sirenGain.gain.value = 0;
      this.sirenOsc.connect(this.sirenGain);
      this.sirenGain.connect(this.master);
      this.sirenOsc.start();

      this.initialized = true;
      this._restartMusicLoop();
    }

    setMusicMode(mode) {
      if (this.musicMode === mode) return;
      this.musicMode = mode;
      this.musicStep = 0;
      if (this.initialized) {
        this._restartMusicLoop();
      }
    }

    setMuted(flag) {
      this.muted = !!flag;
      if (this.master && this.ctx) {
        this.master.gain.setTargetAtTime(
          this.muted ? 0 : 0.45,
          this.ctx.currentTime,
          0.03
        );
      }
    }

    toggleMute() {
      this.setMuted(!this.muted);
      return this.muted;
    }

    updateEngine(speedRatio, isNitro, active) {
      if (!this.initialized || !this.ctx) return;
      const now = this.ctx.currentTime;
      if (!active || speedRatio <= 0.01) {
        this.engineGain.gain.setTargetAtTime(0, now, 0.08);
        return;
      }
      const baseFreq = 48 + speedRatio * 145 + (isNitro ? 42 : 0);
      const filterFreq = 220 + speedRatio * 950 + (isNitro ? 500 : 0);
      const vol = 0.06 + speedRatio * 0.09 + (isNitro ? 0.04 : 0);
      this.engineOsc.frequency.setTargetAtTime(baseFreq, now, 0.04);
      this.engineFilter.frequency.setTargetAtTime(filterFreq, now, 0.04);
      this.engineGain.gain.setTargetAtTime(vol, now, 0.05);
    }

    updateSiren(proximity, dt) {
      if (!this.initialized || !this.ctx) return;
      const now = this.ctx.currentTime;
      if (proximity <= 0.02) {
        this.sirenGain.gain.setTargetAtTime(0, now, 0.1);
        return;
      }
      this.sirenPhase += dt * 4.5;
      const freq = 580 + Math.sin(this.sirenPhase) * 240;
      this.sirenOsc.frequency.setTargetAtTime(freq, now, 0.03);
      this.sirenGain.gain.setTargetAtTime(
        Math.min(0.11, proximity * 0.12),
        now,
        0.05
      );
    }

    _restartMusicLoop() {
      if (this.musicTimer) {
        clearInterval(this.musicTimer);
        this.musicTimer = null;
      }

      if (this.musicMode === "menu") {
        // MENU THEME: Chill Atmospheric 80s Synthwave (~96 BPM, 156ms per 16th)
        const menuBass = [
          45, 0, 45, 0, 45, 0, 52, 0,
          41, 0, 41, 0, 41, 0, 48, 0,
          48, 0, 48, 0, 48, 0, 55, 0,
          40, 0, 40, 0, 44, 0, 47, 0,
        ];
        const menuArp = [
          69, 72, 76, 81, 76, 72, 69, 0,
          65, 69, 72, 77, 72, 69, 65, 0,
          67, 72, 76, 79, 76, 72, 67, 0,
          64, 68, 71, 76, 71, 68, 64, 0,
        ];
        const padChords = [
          [57, 60, 64], // Am
          [53, 57, 60], // F
          [60, 64, 67], // C
          [52, 56, 59], // E
        ];

        this.musicTimer = setInterval(() => {
          if (!this.initialized || this.muted || !this.ctx || this.ctx.state !== "running") return;
          const now = this.ctx.currentTime;
          const idx = this.musicStep % 32;

          // Warm sustained synth pad on chord changes
          if (idx % 8 === 0) {
            const chord = padChords[Math.floor(idx / 8)];
            chord.forEach((n) => this._pad(midiToFreq(n), 1.15, 0.028, now));
          }

          // Deep mellow bass
          if (menuBass[idx] > 0) {
            this._tone(midiToFreq(menuBass[idx]), "triangle", 0.24, 0.095, 340, now);
          }

          // Dreamy bell arpeggio
          if (menuArp[idx] > 0) {
            this._tone(midiToFreq(menuArp[idx]), "sine", 0.22, 0.045, 2400, now);
          }

          // Soft groove kick & snare
          if (idx % 8 === 0 || idx % 8 === 6) this._kick(now, 0.1);
          if (idx % 8 === 4) this._snare(now, 0.04);

          this.musicStep++;
        }, 160);
      } else {
        // RACE THEME: High-Energy Turbo Eurobeat / OutRun (~144 BPM, 104ms per 16th)
        const raceBass = [
          45, 57, 45, 57, 45, 57, 45, 57,
          41, 53, 41, 53, 41, 53, 41, 53,
          43, 55, 43, 55, 43, 55, 43, 55,
          40, 52, 40, 52, 44, 56, 47, 59,
        ];
        const raceLead = [
          76, 0, 76, 79, 81, 0, 79, 76,
          77, 0, 77, 81, 84, 0, 81, 77,
          79, 0, 79, 83, 86, 0, 83, 79,
          81, 79, 76, 74, 76, 0, 79, 0,
        ];

        this.musicTimer = setInterval(() => {
          if (!this.initialized || this.muted || !this.ctx || this.ctx.state !== "running") return;
          const now = this.ctx.currentTime;
          const idx = this.musicStep % 32;

          // Driving octave bass
          this._tone(midiToFreq(raceBass[idx]), "sawtooth", 0.09, 0.08, 620, now);

          // Energetic arcade lead
          if (raceLead[idx] > 0) {
            this._tone(midiToFreq(raceLead[idx]), "square", 0.11, 0.04, 2400, now);
          }

          // 4-on-the-floor kick, snare & hi-hat
          if (idx % 4 === 0) this._kick(now, 0.16);
          if (idx % 4 === 2) this._snare(now, 0.065);
          if (idx % 2 === 1) this._hihat(now);

          this.musicStep++;
        }, 105);
      }
    }

    _pad(freq, dur, vol, startTime) {
      const osc = this.ctx.createOscillator();
      const flt = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, startTime);
      flt.type = "lowpass";
      flt.frequency.setValueAtTime(750, startTime);
      g.gain.setValueAtTime(0.001, startTime);
      g.gain.linearRampToValueAtTime(vol, startTime + 0.18);
      g.gain.exponentialRampToValueAtTime(0.001, startTime + dur);
      osc.connect(flt);
      flt.connect(g);
      g.connect(this.master);
      osc.start(startTime);
      osc.stop(startTime + dur + 0.02);
    }

    _tone(freq, type, dur, vol, cutoff, startTime) {
      const osc = this.ctx.createOscillator();
      const flt = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);
      flt.type = "lowpass";
      flt.frequency.setValueAtTime(cutoff, startTime);
      g.gain.setValueAtTime(vol, startTime);
      g.gain.exponentialRampToValueAtTime(0.001, startTime + dur);
      osc.connect(flt);
      flt.connect(g);
      g.connect(this.master);
      osc.start(startTime);
      osc.stop(startTime + dur + 0.01);
    }

    _kick(t, vol = 0.15) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(140, t);
      osc.frequency.exponentialRampToValueAtTime(38, t + 0.11);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      osc.connect(g);
      g.connect(this.master);
      osc.start(t);
      osc.stop(t + 0.13);
    }

    _snare(t, vol = 0.06) {
      const bufSize = Math.floor(this.ctx.sampleRate * 0.07);
      const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const flt = this.ctx.createBiquadFilter();
      flt.type = "highpass";
      flt.frequency.value = 1100;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
      src.connect(flt);
      flt.connect(g);
      g.connect(this.master);
      src.start(t);
    }

    _hihat(t) {
      const bufSize = Math.floor(this.ctx.sampleRate * 0.025);
      const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const flt = this.ctx.createBiquadFilter();
      flt.type = "highpass";
      flt.frequency.value = 5500;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.028, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.025);
      src.connect(flt);
      flt.connect(g);
      g.connect(this.master);
      src.start(t);
    }

    playTick() {
      if (!this.initialized || this.muted) return;
      const now = this.ctx.currentTime;
      this._tone(920, "sine", 0.035, 0.045, 3600, now);
    }

    playBeep(high = false) {
      if (!this.initialized || this.muted) return;
      const now = this.ctx.currentTime;
      this._tone(high ? 880 : 440, "square", high ? 0.25 : 0.14, 0.16, 3000, now);
    }

    playCrash() {
      if (!this.initialized || this.muted) return;
      const now = this.ctx.currentTime;
      const bufSize = Math.floor(this.ctx.sampleRate * 0.28);
      const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufSize);
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const flt = this.ctx.createBiquadFilter();
      flt.type = "lowpass";
      flt.frequency.value = 650;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.28, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      src.connect(flt);
      flt.connect(g);
      g.connect(this.master);
      src.start(now);
      this._tone(290, "sawtooth", 0.18, 0.1, 1200, now);
    }

    playNearMiss(combo = 1) {
      if (!this.initialized || this.muted) return;
      const now = this.ctx.currentTime;
      const base = 520 + Math.min(combo, 10) * 65;
      this._tone(base, "triangle", 0.09, 0.16, 3200, now);
      this._tone(base * 1.25, "triangle", 0.12, 0.14, 3200, now + 0.06);
    }

    playNitro() {
      if (!this.initialized || this.muted) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.22);
      g.gain.setValueAtTime(0.14, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(g);
      g.connect(this.master);
      osc.start(now);
      osc.stop(now + 0.25);
    }

    playCheckpoint() {
      if (!this.initialized || this.muted) return;
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        this._tone(f, "square", 0.12, 0.12, 3500, now + i * 0.07);
      });
    }

    playFinish(win = true) {
      if (!this.initialized || this.muted) return;
      const now = this.ctx.currentTime;
      const notes = win
        ? [523, 659, 784, 1046, 784, 1046]
        : [392, 349, 311, 261];
      notes.forEach((f, i) => {
        this._tone(f, "square", 0.16, 0.14, 2800, now + i * 0.1);
      });
    }
  }

  BR.audio = new SoundEngine();
})(window.BredRacing);
