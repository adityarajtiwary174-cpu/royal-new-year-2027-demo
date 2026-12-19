class RoyalSoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.activeMusicTimer = null;
    this.customAudio = null;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  isMuted() {
    return this.muted;
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      this.stopMusic();
    }
    return this.muted;
  }

  stopMusic() {
    if (this.activeMusicTimer) {
      clearTimeout(this.activeMusicTimer);
      this.activeMusicTimer = null;
    }
    if (this.customAudio) {
      try {
        this.customAudio.pause();
        this.customAudio.currentTime = 0;
      } catch {
        // ignore audio stop errors
      }
    }
  }

  playTone(freq, startOffset, duration, type = 'sine', volume = 0.14) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  // Tactile 3D button click
  playClick() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playTone(620, 0, 0.055, 'triangle', 0.12);
    this.playTone(940, 0.02, 0.06, 'sine', 0.08);
  }

  // Wrong answer buzz
  playWrong() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playTone(210, 0, 0.16, 'sawtooth', 0.1);
    this.playTone(165, 0.13, 0.24, 'sawtooth', 0.1);
  }

  // Correct answer sparkle chime
  playCorrect() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, idx * 0.075, 0.32, 'sine', 0.13);
      this.playTone(n * 2, idx * 0.075 + 0.01, 0.2, 'triangle', 0.05);
    });
  }

  // Lock click + golden sparkle burst
  playLockOpen() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playTone(440, 0, 0.08, 'square', 0.07);
    this.playTone(880, 0.08, 0.12, 'triangle', 0.11);
    const sparkle = [659.25, 880, 1174.66, 1318.51, 1760];
    sparkle.forEach((n, idx) => {
      this.playTone(n, 0.18 + idx * 0.07, 0.42, 'sine', 0.11);
    });
  }

  // Magical royal door open sparkle chime
  playDoorOpen() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const arpeggio = [392.0, 493.88, 587.33, 783.99, 987.77, 1174.66, 1567.98];
    arpeggio.forEach((n, idx) => {
      this.playTone(n, idx * 0.085, 0.55, 'sine', 0.12);
      this.playTone(n * 1.5, idx * 0.085 + 0.02, 0.35, 'triangle', 0.045);
    });
  }

  // Realistic soft parchment page flip sound
  playPageFlip() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const duration = 0.32;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const progress = i / bufferSize;
      const env = Math.sin(progress * Math.PI) * (1 - progress * 0.4);
      data[i] = (Math.random() * 2 - 1) * env * 0.45;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(2800, ctx.currentTime + 0.16);
    filter.frequency.exponentialRampToValueAtTime(
      900,
      ctx.currentTime + duration
    );
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.24, ctx.currentTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
    noise.stop(ctx.currentTime + duration);

    // Subtle soft paper settle thump
    this.playTone(170, 0.18, 0.09, 'sine', 0.05);
  }

  // Joyful festive New Year Music-Box Ringtone (with optional customMusicUrl support)
  playNewYearRingtone(customMusicUrl = '') {
    if (this.muted) return;
    this.stopMusic();

    if (customMusicUrl && customMusicUrl.trim()) {
      try {
        this.customAudio = new Audio(customMusicUrl.trim());
        this.customAudio.volume = 0.7;
        this.customAudio.play().catch(() => {
          this.playBuiltInMusicBox();
        });
        return;
      } catch {
        this.playBuiltInMusicBox();
        return;
      }
    }

    this.playBuiltInMusicBox();
  }

  playBuiltInMusicBox() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Celebratory New Year Music-Box melody (warm bells + harmonics)
    const melody = [
      // [frequency Hz, startTime sec, duration sec]
      [523.25, 0.0, 0.32], // C5
      [659.25, 0.22, 0.32], // E5
      [783.99, 0.44, 0.36], // G5
      [1046.5, 0.7, 0.55], // C6
      [987.77, 1.05, 0.3], // B5
      [880.0, 1.3, 0.3], // A5
      [783.99, 1.55, 0.48], // G5

      [698.46, 1.95, 0.3], // F5
      [880.0, 2.2, 0.32], // A5
      [783.99, 2.48, 0.32], // G5
      [659.25, 2.75, 0.42], // E5
      [587.33, 3.08, 0.3], // D5
      [659.25, 3.32, 0.3], // E5
      [783.99, 3.58, 0.52], // G5

      [1046.5, 4.02, 0.34], // C6
      [1174.66, 4.3, 0.34], // D6
      [1318.51, 4.58, 0.42], // E6
      [1046.5, 4.92, 0.34], // C6
      [1174.66, 5.2, 0.36], // D6
      [1567.98, 5.52, 0.95], // G6 finale
    ];

    const bass = [
      [261.63, 0.0, 0.9],
      [392.0, 1.05, 0.85],
      [349.23, 1.95, 0.8],
      [392.0, 3.08, 0.85],
      [261.63, 4.02, 1.0],
      [523.25, 5.52, 1.0],
    ];

    melody.forEach(([freq, t, dur]) => {
      this.playTone(freq, t, dur, 'sine', 0.13);
      this.playTone(freq * 2, t + 0.008, dur * 0.65, 'triangle', 0.04);
    });

    bass.forEach(([freq, t, dur]) => {
      this.playTone(freq, t, dur, 'sine', 0.06);
    });
  }
}

export const soundEngine = new RoyalSoundEngine();
