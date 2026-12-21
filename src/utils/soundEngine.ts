/**
 * Synthesizes engine sounds, drone rotor frequencies, and RC brushless telemetry audio
 * directly via the browser's Web Audio API (zero external MP3 dependencies).
 * Dynamically matched to vehicle speed, throttle, RPM, and drift slip angle.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  // Drone Nodes (Phoenix Aeris)
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;

  // Baja Buggy Engine Nodes (Phoenix Velocis - Briggs & Stratton 10HP 4-stroke)
  private bajaOscBase: OscillatorNode | null = null;
  private bajaOscSub: OscillatorNode | null = null;
  private bajaOscHarmonic: OscillatorNode | null = null;
  private bajaFilter: BiquadFilterNode | null = null;
  private bajaDistortion: WaveShaperNode | null = null;
  private bajaGain: GainNode | null = null;

  // RC Brushless Nodes (Phoenix Ignis - High KV Brushless + Drift Screech)
  private rcMotorOsc: OscillatorNode | null = null;
  private rcMotorHarmonic: OscillatorNode | null = null;
  private rcMotorGain: GainNode | null = null;

  public initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (muted) {
      this.stopAllVehicleSounds();
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public stopAllVehicleSounds() {
    this.stopDrone();
    this.stopBajaEngine();
    this.stopRCMotor();
  }

  // =========================================================================
  // 1. DRONE ROTOR AUDIO (PHOENIX AERIS)
  // Dual sawtooth/sine beat frequencies + dynamic prop wind rush
  // =========================================================================
  public setDroneAudio(speedRatio: number, isThrusting: boolean) {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const clampedSpeed = Math.max(0, Math.min(1, speedRatio));

    if (!this.droneOsc1) {
      this.droneOsc1 = this.ctx.createOscillator();
      this.droneOsc2 = this.ctx.createOscillator();
      this.droneGain = this.ctx.createGain();

      this.droneOsc1.type = 'sawtooth';
      this.droneOsc2.type = 'sine';

      this.droneOsc1.frequency.setValueAtTime(200, now);
      this.droneOsc2.frequency.setValueAtTime(204, now);

      this.droneGain.gain.setValueAtTime(0.01, now);
      this.droneGain.gain.linearRampToValueAtTime(0.07, now + 0.15);

      this.droneOsc1.connect(this.droneGain);
      this.droneOsc2.connect(this.droneGain);
      this.droneGain.connect(this.ctx.destination);

      this.droneOsc1.start();
      this.droneOsc2.start();
    }

    // Dynamic rotor frequency: 190 Hz at idle hover up to 450 Hz at full speed
    const baseFreq = 190 + clampedSpeed * 240 + (isThrusting ? 35 : 0);
    if (this.droneOsc1) this.droneOsc1.frequency.setTargetAtTime(baseFreq, now, 0.05);
    if (this.droneOsc2) this.droneOsc2.frequency.setTargetAtTime(baseFreq + 4, now, 0.05);

    // Dynamic volume matching thrust
    const targetGain = isThrusting ? 0.08 + clampedSpeed * 0.04 : 0.035 + clampedSpeed * 0.02;
    if (this.droneGain) this.droneGain.gain.setTargetAtTime(targetGain, now, 0.08);
  }

  public stopDrone() {
    if (this.droneOsc1) {
      try {
        this.droneOsc1.stop();
        this.droneOsc1.disconnect();
      } catch {}
      this.droneOsc1 = null;
    }
    if (this.droneOsc2) {
      try {
        this.droneOsc2.stop();
        this.droneOsc2.disconnect();
      } catch {}
      this.droneOsc2 = null;
    }
    if (this.droneGain) {
      try {
        this.droneGain.disconnect();
      } catch {}
      this.droneGain = null;
    }
  }

  // =========================================================================
  // 2. BAJA 4-STROKE ENGINE (PHOENIX VELOCIS)
  // Deep Briggs & Stratton 10HP single-cylinder thump, rev roar & exhaust
  // =========================================================================
  private makeDistortionCurve(amount: number = 15): Float32Array {
    const k = amount;
    const n_samples = 44100;
    const curve = new Float32Array(n_samples);
    const deg = Math.PI / 180;
    for (let i = 0; i < n_samples; ++i) {
      const x = (i * 2) / n_samples - 1;
      curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x));
    }
    return curve;
  }

  public setBajaAudio(rpmRatio: number, isThrottling: boolean, isBraking: boolean) {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const clampedRpm = Math.max(0, Math.min(1, rpmRatio)); // 0 = 1800 RPM idle, 1 = 3800 RPM full throttle

    if (!this.bajaOscBase) {
      this.bajaOscBase = this.ctx.createOscillator();
      this.bajaOscSub = this.ctx.createOscillator();
      this.bajaOscHarmonic = this.ctx.createOscillator();
      this.bajaFilter = this.ctx.createBiquadFilter();
      this.bajaDistortion = this.ctx.createWaveShaper();
      this.bajaGain = this.ctx.createGain();

      this.bajaOscBase.type = 'sawtooth';
      this.bajaOscSub.type = 'triangle';
      this.bajaOscHarmonic.type = 'square';

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (this.bajaDistortion as any).curve = this.makeDistortionCurve(15);
      this.bajaDistortion.oversample = '2x';

      this.bajaFilter.type = 'lowpass';
      this.bajaFilter.frequency.setValueAtTime(260, now);

      this.bajaGain.gain.setValueAtTime(0.01, now);
      this.bajaGain.gain.linearRampToValueAtTime(0.08, now + 0.15);

      this.bajaOscBase.connect(this.bajaDistortion);
      this.bajaOscSub.connect(this.bajaFilter);
      this.bajaOscHarmonic.connect(this.bajaFilter);
      this.bajaDistortion.connect(this.bajaFilter);
      this.bajaFilter.connect(this.bajaGain);
      this.bajaGain.connect(this.ctx.destination);

      this.bajaOscBase.start();
      this.bajaOscSub.start();
      this.bajaOscHarmonic.start();
    }

    // Engine Fundamental Frequency: 32 Hz (idle rumble) to 84 Hz (full throttle roar)
    const baseHz = 32 + clampedRpm * 52;
    if (this.bajaOscBase) this.bajaOscBase.frequency.setTargetAtTime(baseHz, now, 0.05);
    if (this.bajaOscSub) this.bajaOscSub.frequency.setTargetAtTime(baseHz * 0.5, now, 0.05);
    if (this.bajaOscHarmonic) this.bajaOscHarmonic.frequency.setTargetAtTime(baseHz * 2, now, 0.05);

    // Filter opening under load
    const filterHz = isThrottling ? 360 + clampedRpm * 580 : 180 + clampedRpm * 150;
    if (this.bajaFilter) this.bajaFilter.frequency.setTargetAtTime(filterHz, now, 0.08);

    // Dynamic Volume
    const targetVol = isThrottling ? 0.09 + clampedRpm * 0.05 : 0.045 + clampedRpm * 0.02;
    if (this.bajaGain) this.bajaGain.gain.setTargetAtTime(targetVol, now, 0.08);

    if (isBraking && clampedRpm > 0.35) {
      this.playBrakeSqueal();
    }
  }

  public revEngine(intensity: number = 0.5) {
    this.setBajaAudio(intensity, true, false);
  }

  public releaseThrottle() {
    this.setBajaAudio(0.1, false, false);
  }

  public stopEngine() {
    this.stopBajaEngine();
  }

  public stopBajaEngine() {
    if (this.bajaOscBase) {
      try {
        this.bajaOscBase.stop();
        this.bajaOscBase.disconnect();
      } catch {}
      this.bajaOscBase = null;
    }
    if (this.bajaOscSub) {
      try {
        this.bajaOscSub.stop();
        this.bajaOscSub.disconnect();
      } catch {}
      this.bajaOscSub = null;
    }
    if (this.bajaOscHarmonic) {
      try {
        this.bajaOscHarmonic.stop();
        this.bajaOscHarmonic.disconnect();
      } catch {}
      this.bajaOscHarmonic = null;
    }
    if (this.bajaGain) {
      try {
        this.bajaGain.disconnect();
      } catch {}
      this.bajaGain = null;
    }
  }

  // Gear Shift Clunk & Transmission Engagement Audio
  public playGearShift(isUpshift: boolean = true) {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = isUpshift ? 'sawtooth' : 'triangle';
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isUpshift ? 380 : 540, now);

    if (isUpshift) {
      // Mechanical sequential dog-box clunk
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(45, now + 0.08);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.005, now + 0.09);
    } else {
      // Downshift rev blip & gear catch
      osc.frequency.setValueAtTime(120, now);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.06);
      osc.frequency.exponentialRampToValueAtTime(90, now + 0.12);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.005, now + 0.13);
    }

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.14);
  }

  // =========================================================================
  // 3. RC CAR BRUSHLESS MOTOR & DRIFT AUDIO (PHOENIX IGNIS)
  // High-pitch brushless electric whine (340 Hz to 2600 Hz) + tire drift screech
  // =========================================================================
  public setRCAudio(speedRatio: number, isThrottling: boolean, isDrifting: boolean) {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const clampedSpeed = Math.max(0, Math.min(1, speedRatio));

    if (!this.rcMotorOsc) {
      this.rcMotorOsc = this.ctx.createOscillator();
      this.rcMotorHarmonic = this.ctx.createOscillator();
      this.rcMotorGain = this.ctx.createGain();

      this.rcMotorOsc.type = 'sawtooth';
      this.rcMotorHarmonic.type = 'sine';

      this.rcMotorOsc.frequency.setValueAtTime(340, now);
      this.rcMotorHarmonic.frequency.setValueAtTime(680, now);

      this.rcMotorGain.gain.setValueAtTime(0.01, now);
      this.rcMotorGain.gain.linearRampToValueAtTime(0.04, now + 0.1);

      this.rcMotorOsc.connect(this.rcMotorGain);
      this.rcMotorHarmonic.connect(this.rcMotorGain);
      this.rcMotorGain.connect(this.ctx.destination);

      this.rcMotorOsc.start();
      this.rcMotorHarmonic.start();
    }

    // Brushless motor high-pitch whine: 340 Hz idle up to 2600 Hz top speed
    const motorHz = 340 + clampedSpeed * 2100 + (isThrottling ? 120 : 0);
    if (this.rcMotorOsc) this.rcMotorOsc.frequency.setTargetAtTime(motorHz, now, 0.04);
    if (this.rcMotorHarmonic) this.rcMotorHarmonic.frequency.setTargetAtTime(motorHz * 1.5, now, 0.04);

    // Motor volume scaling
    const motorVol = clampedSpeed > 0.03 ? 0.035 + clampedSpeed * 0.055 : 0.008;
    if (this.rcMotorGain) this.rcMotorGain.gain.setTargetAtTime(motorVol, now, 0.06);

    // Drift screech synthesis when sliding
    if (isDrifting && clampedSpeed > 0.18) {
      this.playDriftScreech();
    }
  }

  private driftScreechTimeout: number | null = null;
  public playDriftScreech() {
    if (this.isMuted || !this.ctx || this.driftScreechTimeout) return;
    const now = this.ctx.currentTime;

    const bufferSize = Math.floor(this.ctx.sampleRate * 0.12);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.18;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1550, now);
    filter.Q.value = 5;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.008, now + 0.11);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start(now);

    this.driftScreechTimeout = window.setTimeout(() => {
      this.driftScreechTimeout = null;
    }, 120);
  }

  private brakeSquealTimeout: number | null = null;
  public playBrakeSqueal() {
    if (this.isMuted || !this.ctx || this.brakeSquealTimeout) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(2800, now);
    osc.frequency.exponentialRampToValueAtTime(1900, now + 0.12);

    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.003, now + 0.12);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.13);

    this.brakeSquealTimeout = window.setTimeout(() => {
      this.brakeSquealTimeout = null;
    }, 280);
  }

  public stopRCMotor() {
    if (this.rcMotorOsc) {
      try {
        this.rcMotorOsc.stop();
        this.rcMotorOsc.disconnect();
      } catch {}
      this.rcMotorOsc = null;
    }
    if (this.rcMotorHarmonic) {
      try {
        this.rcMotorHarmonic.stop();
        this.rcMotorHarmonic.disconnect();
      } catch {}
      this.rcMotorHarmonic = null;
    }
    if (this.rcMotorGain) {
      try {
        this.rcMotorGain.disconnect();
      } catch {}
      this.rcMotorGain = null;
    }
  }

  // =========================================================================
  // 4. LEGACY F1 & ENGINE START METHODS
  // =========================================================================
  public playF1Launch(onComplete?: () => void) {
    if (this.isMuted) {
      if (onComplete) onComplete();
      return;
    }
    this.initContext();
    if (!this.ctx) {
      if (onComplete) onComplete();
      return;
    }

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(950, now + 1.2);

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.4);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 1.45);

    if (onComplete) {
      setTimeout(onComplete, 1400);
    }
  }

  public playEngineStart(onComplete?: () => void) {
    if (this.isMuted) {
      if (onComplete) onComplete();
      return;
    }
    this.initContext();
    if (!this.ctx) {
      if (onComplete) onComplete();
      return;
    }

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(65, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.8);

    gain.gain.setValueAtTime(0.02, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.2);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.95);

    if (onComplete) {
      setTimeout(onComplete, 900);
    }
  }

  // F1 Countdown Beep
  public playCountdownBeep(isFinal: boolean = false) {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = isFinal ? 'sawtooth' : 'sine';
    const freq = isFinal ? 1480 : 880;
    osc.frequency.setValueAtTime(freq, now);

    if (isFinal) {
      osc.frequency.exponentialRampToValueAtTime(1920, now + 0.35);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.52);
    } else {
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    }
  }

  // Checkered Flag Race Finish Fanfare
  public playCheckeredFinish() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const noteOsc = this.ctx!.createOscillator();
      const noteGain = this.ctx!.createGain();
      const startT = now + idx * 0.12;

      noteOsc.type = 'triangle';
      noteOsc.frequency.setValueAtTime(freq, startT);

      noteGain.gain.setValueAtTime(0.01, startT);
      noteGain.gain.linearRampToValueAtTime(0.2, startT + 0.05);
      noteGain.gain.exponentialRampToValueAtTime(0.001, startT + 0.45);

      noteOsc.connect(noteGain);
      noteGain.connect(this.ctx!.destination);

      noteOsc.start(startT);
      noteOsc.stop(startT + 0.48);
    });
  }

  // =========================================================================
  // 5. UI TELEMETRY CLICKS & SUCCESS AUDIO
  // =========================================================================
  public playClick() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1400, now);
    osc.frequency.exponentialRampToValueAtTime(400, now + 0.04);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.04);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.05);
  }

  public playSuccess() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
    osc.frequency.setValueAtTime(783.99, now + 0.16); // G5

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.05);
    gain.gain.setValueAtTime(0.12, now + 0.25);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.5);
  }

  public playThrottleBlip(ratio: number = 0.5) {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    const baseFreq = 80 + Math.max(0.1, Math.min(1, ratio)) * 280;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.5, now + 0.05);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.8, now + 0.12);

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  public playBeep(freq: number = 880, duration: number = 0.1) {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  // =========================================================================
  // 6. DRONE / VEHICLE COLLISION IMPACT AUDIO
  // Punchy crash crunch, white noise debris shatter & low sub-bass impact
  // =========================================================================
  public playCollision() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;

    // 1. Noise burst (debris / crunch)
    try {
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.28);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.06));
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, now);
      filter.frequency.exponentialRampToValueAtTime(120, now + 0.26);

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.35, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(this.ctx.destination);
      noise.start(now);
    } catch {}

    // 2. Heavy low-frequency punch (wall impact)
    try {
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(28, now + 0.22);

      oscGain.gain.setValueAtTime(0.4, now);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

      osc.connect(oscGain);
      oscGain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
    } catch {}

    // 3. Metallic ducted ring clang
    try {
      const clang = this.ctx.createOscillator();
      const clangGain = this.ctx.createGain();
      clang.type = 'sawtooth';
      clang.frequency.setValueAtTime(820, now);
      clang.frequency.exponentialRampToValueAtTime(240, now + 0.18);

      clangGain.gain.setValueAtTime(0.2, now);
      clangGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

      clang.connect(clangGain);
      clangGain.connect(this.ctx.destination);
      clang.start(now);
      clang.stop(now + 0.2);
    } catch {}
  }

  // =========================================================================
  // 7. MUD PUDDLE SPLASH & ROOSTER-TAIL SLOSH AUDIO
  // Deep wet mud slosh, water spray, and tire churn
  // =========================================================================
  public playMudSplash() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    try {
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.32);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.10));
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(480, now);
      filter.Q.setValueAtTime(2.8, now);
      filter.frequency.exponentialRampToValueAtTime(160, now + 0.28);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(now);
    } catch {}
  }
}

export const soundEngine = new SoundEngine();
