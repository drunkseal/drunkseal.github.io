/**
 * Optional Web Audio API groove engine.
 * Never auto-plays on load; only initializes when the user clicks Play.
 */

export class DawAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.filter = null;
    this.analyser = null;
    this.isPlaying = false;
    this.metronome = false;
    this.bpm = 128;
    this.step = 0; // 16th-note step counter
    this.timerId = null;
    this.onStep = null;

    // Macro-controllable synth parameters (0..100)
    this.macros = {
      cutoff: 62,
      reverbMix: 38, // simulated delay feedback/level
      detune: 24,
      drive: 30
    };
  }

  ensureContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.28;

    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = "lowpass";
    this.filter.frequency.value = this.mapCutoff(this.macros.cutoff);
    this.filter.Q.value = 2.4;

    this.delay = this.ctx.createDelay(0.6);
    this.delay.delayTime.value = 0.23;
    this.delayFeedback = this.ctx.createGain();
    this.delayFeedback.gain.value = 0.26;
    this.delayWet = this.ctx.createGain();
    this.delayWet.gain.value = (this.macros.reverbMix / 100) * 0.45;

    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 256;

    // Routing: filter -> masterGain -> analyser -> destination
    //                 \-> delay -> delayFeedback -> delay -> delayWet -> masterGain
    this.filter.connect(this.masterGain);
    this.filter.connect(this.delay);
    this.delay.connect(this.delayFeedback);
    this.delayFeedback.connect(this.delay);
    this.delay.connect(this.delayWet);
    this.delayWet.connect(this.masterGain);

    this.masterGain.connect(this.analyser);
    this.analyser.connect(this.ctx.destination);
  }

  mapCutoff(val) {
    // Exponential map from 240 Hz to 5200 Hz
    const norm = Math.max(0, Math.min(100, val)) / 100;
    return 240 * Math.pow(22, norm);
  }

  setMasterVolume(linear0to1) {
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(linear0to1 * 0.42, this.ctx.currentTime, 0.02);
    }
  }

  setBpm(bpm) {
    this.bpm = Math.max(60, Math.min(180, Number(bpm) || 128));
    if (this.isPlaying) {
      this.stopLoop();
      this.startLoop();
    }
  }

  setMacro(key, val) {
    this.macros[key] = Math.max(0, Math.min(100, val));
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (key === "cutoff" && this.filter) {
      this.filter.frequency.setTargetAtTime(this.mapCutoff(val), now, 0.03);
    } else if (key === "reverbMix" && this.delayWet) {
      this.delayWet.gain.setTargetAtTime((val / 100) * 0.45, now, 0.03);
    }
  }

  start() {
    this.ensureContext();
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    this.isPlaying = true;
    this.startLoop();
  }

  stop(resetStep = true) {
    this.isPlaying = false;
    this.stopLoop();
    if (resetStep) {
      this.step = 0;
      if (this.onStep) this.onStep(0);
    }
  }

  startLoop() {
    const sixteenthMs = (60 / this.bpm / 4) * 1000;
    this.tick();
    this.timerId = window.setInterval(() => this.tick(), sixteenthMs);
  }

  stopLoop() {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  tick() {
    if (this.onStep) this.onStep(this.step);

    if (this.ctx && this.filter) {
      const s = this.step % 16;
      const now = this.ctx.currentTime;

      // Subtle kick on quarter notes (0, 4, 8, 12)
      if (s % 4 === 0) {
        this.triggerKick(now);
      }

      // Warm minor7 arpeggio / bass pulse on selected 16ths
      const notes = [55, 0, 65.41, 0, 82.41, 0, 73.42, 98, 55, 0, 65.41, 110, 82.41, 0, 98, 0];
      const freq = notes[s];
      if (freq > 0) {
        this.triggerBass(now, freq);
      }

      // Crisp closed hat on offbeats
      if (s % 4 === 2) {
        this.triggerHat(now, 0.045);
      }

      // Optional metronome click
      if (this.metronome && s % 4 === 0) {
        this.triggerMetro(now, s === 0);
      }
    }

    this.step += 1;
  }

  triggerKick(time) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(115, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.09);

    gain.gain.setValueAtTime(0.45, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.16);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.17);
  }

  triggerBass(time, freq) {
    const oscA = this.ctx.createOscillator();
    const oscB = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    const detuneCents = (this.macros.detune / 100) * 18;
    oscA.type = "sawtooth";
    oscB.type = "triangle";
    oscA.frequency.setValueAtTime(freq, time);
    oscB.frequency.setValueAtTime(freq * 2, time);
    oscA.detune.setValueAtTime(-detuneCents, time);
    oscB.detune.setValueAtTime(detuneCents, time);

    const driveScale = 0.14 + (this.macros.drive / 100) * 0.12;
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(driveScale, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.18);

    oscA.connect(gain);
    oscB.connect(gain);
    gain.connect(this.filter);

    oscA.start(time);
    oscB.start(time);
    oscA.stop(time + 0.19);
    oscB.stop(time + 0.19);
  }

  triggerHat(time, level) {
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.04);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const hp = this.ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 6500;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(level, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);

    noise.connect(hp);
    hp.connect(gain);
    gain.connect(this.masterGain);
    noise.start(time);
  }

  triggerMetro(time, isDownbeat) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(isDownbeat ? 1560 : 1040, time);
    gain.gain.setValueAtTime(0.16, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.045);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.05);
  }

  getWaveformSamples(outArray) {
    if (this.analyser && this.isPlaying) {
      this.analyser.getByteTimeDomainData(outArray);
      return true;
    }
    return false;
  }
}
