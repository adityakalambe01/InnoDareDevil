"use client";

/**
 * Procedural dark-horror Web Audio engine for the Lucifer 404 experience.
 * Starts only on explicit user interaction (never autoplays).
 */
export class LuciferAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscNodes: OscillatorNode[] = [];
  private windSource: AudioBufferSourceNode | null = null;
  private heartbeatTimer: number | null = null;
  private enabled = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    if (this.enabled) {
      this.disable();
      return false;
    }
    this.enable();
    return true;
  }

  private createDistortionCurve(amount = 28): Float32Array<ArrayBuffer> {
    const samples = 1024;
    const buffer = new ArrayBuffer(samples * 4);
    const curve = new Float32Array(buffer);
    const deg = Math.PI / 180;
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] = ((3 + amount) * x * 20 * deg) / (Math.PI + amount * Math.abs(x));
    }
    return curve;
  }

  public enable(): void {
    if (typeof window === "undefined") return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.ratio.value = 6;
      this.masterGain.connect(compressor);
      compressor.connect(this.ctx.destination);

      // 1. Demonic Tritone ("Diabolus in Musica") Sub-Bass Drone
      const shaper = this.ctx.createWaveShaper();
      shaper.curve = this.createDistortionCurve(18);

      const droneFilter = this.ctx.createBiquadFilter();
      droneFilter.type = "lowpass";
      droneFilter.frequency.value = 135;
      droneFilter.Q.value = 4.2;

      const droneGain = this.ctx.createGain();
      droneGain.gain.value = 0.34;

      shaper.connect(droneFilter);
      droneFilter.connect(droneGain);
      droneGain.connect(this.masterGain);

      // D1 (36.7Hz), detuned D1 (37.4Hz), and forbidden tritone G#1 (51.9Hz)
      const freqs: Array<[number, OscillatorType]> = [
        [36.71, "sawtooth"],
        [37.4, "sawtooth"],
        [51.91, "triangle"],
        [73.42, "sine"],
      ];

      for (const [freq, type] of freqs) {
        const osc = this.ctx.createOscillator();
        osc.type = type;
        osc.frequency.value = freq;
        osc.connect(shaper);
        osc.start();
        this.oscNodes.push(osc);
      }

      // Slow ominous filter sweep
      const lfo = this.ctx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.value = 0.11;
      const lfoGain = this.ctx.createGain();
      lfoGain.gain.value = 65;
      lfo.connect(lfoGain);
      lfoGain.connect(droneFilter.frequency);
      lfo.start();
      this.oscNodes.push(lfo);

      // 2. Haunting Abyssal Wind / Distant Wailing Choir
      const windLen = this.ctx.sampleRate * 4;
      const windBuf = this.ctx.createBuffer(1, windLen, this.ctx.sampleRate);
      const windData = windBuf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < windLen; i++) {
        const white = Math.random() * 2 - 1;
        windData[i] = (lastOut + 0.03 * white) / 1.03;
        lastOut = windData[i];
        windData[i] *= 2.8;
      }

      this.windSource = this.ctx.createBufferSource();
      this.windSource.buffer = windBuf;
      this.windSource.loop = true;

      const windFilter = this.ctx.createBiquadFilter();
      windFilter.type = "bandpass";
      windFilter.frequency.value = 340;
      windFilter.Q.value = 5.5;

      const windLfo = this.ctx.createOscillator();
      windLfo.type = "sine";
      windLfo.frequency.value = 0.19;
      const windLfoGain = this.ctx.createGain();
      windLfoGain.gain.value = 180;
      windLfo.connect(windLfoGain);
      windLfoGain.connect(windFilter.frequency);
      windLfo.start();
      this.oscNodes.push(windLfo);

      const windGain = this.ctx.createGain();
      windGain.gain.value = 0.22;

      this.windSource.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(this.masterGain);
      this.windSource.start();
    }

    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(0.45, this.ctx.currentTime + 0.5);
    }
    this.enabled = true;

    // Start periodic abyssal heartbeat + distant thunder
    if (this.heartbeatTimer === null) {
      this.heartbeatTimer = window.setInterval(() => {
        if (!this.enabled) return;
        this.triggerHeartbeat();
      }, 3200);
    }

    // Immediate eerie sting when user turns sound on
    this.triggerHeartbeat();
  }

  public disable(): void {
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.35);
    }
    if (this.heartbeatTimer !== null) {
      window.clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
    this.enabled = false;
  }

  private triggerHeartbeat(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    for (const offset of [0, 0.28]) {
      const osc = this.ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(58, now + offset);
      osc.frequency.exponentialRampToValueAtTime(24, now + offset + 0.24);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(offset === 0 ? 0.45 : 0.3, now + offset + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.28);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + offset);
      osc.stop(now + offset + 0.3);
    }
  }

  public triggerHellRoar(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    // Deep demonic FM growl
    const carrier = this.ctx.createOscillator();
    carrier.type = "sawtooth";
    carrier.frequency.setValueAtTime(88, now);
    carrier.frequency.exponentialRampToValueAtTime(34, now + 1.35);

    const mod = this.ctx.createOscillator();
    mod.type = "sine";
    mod.frequency.value = 23;
    const modGain = this.ctx.createGain();
    modGain.gain.setValueAtTime(42, now);
    modGain.gain.exponentialRampToValueAtTime(8, now + 1.35);
    mod.connect(modGain);
    modGain.connect(carrier.frequency);

    const shaper = this.ctx.createWaveShaper();
    shaper.curve = this.createDistortionCurve(45);

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(520, now);
    filter.frequency.exponentialRampToValueAtTime(95, now + 1.35);
    filter.Q.value = 4;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.65, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.45);

    carrier.connect(shaper);
    shaper.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    carrier.start(now);
    mod.start(now);
    carrier.stop(now + 1.5);
    mod.stop(now + 1.5);
  }

  public triggerWingSpread(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const bufferSize = Math.floor(this.ctx.sampleRate * 0.9);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(160, now);
    filter.frequency.exponentialRampToValueAtTime(580, now + 0.3);
    filter.frequency.exponentialRampToValueAtTime(120, now + 0.85);
    filter.Q.value = 1.6;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.5, now + 0.18);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.88);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
  }

  public triggerShockwave(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.exponentialRampToValueAtTime(26, now + 0.9);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.65, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.95);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 1.0);
  }

  public triggerThunder(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const bufferSize = Math.floor(this.ctx.sampleRate * 1.6);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 1.5);
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(480, now);
    filter.frequency.exponentialRampToValueAtTime(65, now + 1.5);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.5, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.55);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
  }

  public dispose(): void {
    if (this.heartbeatTimer !== null) {
      window.clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
    try {
      for (const osc of this.oscNodes) {
        osc.stop();
      }
      this.windSource?.stop();
      void this.ctx?.close();
    } catch {
      // Ignore cleanup errors
    }
    this.oscNodes = [];
    this.windSource = null;
    this.ctx = null;
    this.masterGain = null;
    this.enabled = false;
  }
}
