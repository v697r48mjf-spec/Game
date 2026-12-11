export function createAudioEngine(initialSettings) {
  let ctx = null;
  let masterGain = null;
  let ambienceGain = null;
  let windGain = null;
  let musicTimer = null;
  let unlocked = false;
  let stepAcc = 0;

  const state = {
    sound: initialSettings.sound ?? true,
    footsteps: initialSettings.footsteps ?? true,
    volume: initialSettings.volume ?? 0.6,
    ambientPaused: false,
  };

  const applyVolumes = () => {
    if (!ctx || !masterGain || !ambienceGain) return;
    const targetMaster = state.sound ? 1 : 0;
    masterGain.gain.setTargetAtTime(targetMaster, ctx.currentTime, 0.05);
    ambienceGain.gain.setTargetAtTime(state.volume * 0.28, ctx.currentTime, 0.08);
  };

  const unlock = () => {
    if (unlocked) {
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = state.sound ? 1 : 0;
      masterGain.connect(ctx.destination);

      ambienceGain = ctx.createGain();
      ambienceGain.gain.value = state.volume * 0.28;
      ambienceGain.connect(masterGain);

      // Gentle filtered wind breeze
      const bufSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.35;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 340;

      windGain = ctx.createGain();
      windGain.gain.value = 0.22;

      noise.connect(filter);
      filter.connect(windGain);
      windGain.connect(ambienceGain);
      noise.start();

      // Relaxing pentatonic harp notes every few seconds
      const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
      musicTimer = setInterval(() => {
        if (!ctx || !state.sound || state.ambientPaused || state.volume <= 0.02 || ctx.state !== 'running') return;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = notes[Math.floor(Math.random() * notes.length)];
        const now = ctx.currentTime;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.08, now + 0.12);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
        osc.connect(g);
        g.connect(ambienceGain);
        osc.start(now);
        osc.stop(now + 2.5);
      }, 3200);

      unlocked = true;
    } catch {
      // ignore audio init restrictions
    }
  };

  const playTone = (freq, dur, type = 'sine', gainVal = 0.14, freqEnd = null) => {
    if (!ctx || !state.sound || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd) osc.frequency.exponentialRampToValueAtTime(freqEnd, now + dur);
    g.gain.setValueAtTime(gainVal, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  };

  const playSfx = (name) => {
    if (!ctx || !state.sound) return;
    switch (name) {
      case 'jump':
        playTone(230, 0.14, 'triangle', 0.12, 420);
        break;
      case 'coin':
        playTone(880, 0.09, 'sine', 0.15);
        setTimeout(() => playTone(1174.66, 0.22, 'sine', 0.16), 75);
        break;
      case 'crystal':
        playTone(660, 0.12, 'triangle', 0.14, 990);
        break;
      case 'eat':
        playTone(420, 0.1, 'sine', 0.11);
        setTimeout(() => playTone(560, 0.14, 'sine', 0.12), 90);
        break;
      case 'knock':
        playTone(150, 0.08, 'triangle', 0.2, 95);
        setTimeout(() => playTone(145, 0.08, 'triangle', 0.18, 90), 140);
        break;
      case 'door':
        playTone(290, 0.14, 'sine', 0.1, 370);
        break;
      case 'sleep':
        playTone(392, 0.35, 'sine', 0.12);
        setTimeout(() => playTone(523.25, 0.55, 'sine', 0.12), 200);
        break;
      case 'chime':
        playTone(587.33, 0.5, 'sine', 0.15);
        setTimeout(() => playTone(880, 0.7, 'sine', 0.12), 140);
        break;
      case 'error':
        playTone(210, 0.2, 'sawtooth', 0.08, 140);
        break;
      default:
        playTone(520, 0.06, 'sine', 0.07);
    }
  };

  const update = (dt, moving, sprinting, playerPos) => {
    if (!ctx || !state.sound) return;
    if (moving && state.footsteps) {
      stepAcc += dt * (sprinting ? 3.1 : 2.1);
      if (stepAcc >= 1) {
        stepAcc = 0;
        playTone(130 + Math.random() * 25, 0.045, 'triangle', 0.05, 85);
      }
    }
    if (windGain && playerPos) {
      // Slightly louder breeze near waterfall/pond or shrine height
      const nearFalls = Math.max(0, 1 - Math.hypot(playerPos.x - 52, playerPos.z + 60) / 40);
      windGain.gain.setTargetAtTime(0.2 + nearFalls * 0.3, ctx.currentTime, 0.15);
    }
  };

  return {
    unlock,
    playSfx,
    update,
    setSound(flag) {
      state.sound = !!flag;
      applyVolumes();
    },
    setFootsteps(flag) {
      state.footsteps = !!flag;
    },
    setVolume(vol) {
      state.volume = Math.max(0, Math.min(1, vol));
      applyVolumes();
    },
    setAmbientPaused(flag) {
      state.ambientPaused = !!flag;
    },
    dispose() {
      if (musicTimer) clearInterval(musicTimer);
      if (ctx) ctx.close().catch(() => {});
    },
  };
}
