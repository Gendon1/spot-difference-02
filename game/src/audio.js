// Tiny WebAudio synth: every sound is generated, no audio files ship.
'use strict';

const SoundKit = (() => {
  let ctx = null;
  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, start, dur, type, gain) {
    const ac = ensureContext();
    if (!ac) return;
    const osc = ac.createOscillator();
    const amp = ac.createGain();
    const t0 = ac.currentTime + start;
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    amp.gain.setValueAtTime(0.0001, t0);
    amp.gain.exponentialRampToValueAtTime(gain || 0.16, t0 + 0.02);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(amp).connect(ac.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
  }
  return {
    unlock() { ensureContext(); },
    found(streak) {
      const base = 660 + Math.min(streak, 8) * 45;
      tone(base, 0, 0.16, 'sine', 0.18);
      tone(base * 1.335, 0.07, 0.2, 'sine', 0.18);
      tone(base * 2, 0.14, 0.26, 'triangle', 0.14);
    },
    mistake() {
      tone(196, 0, 0.22, 'sawtooth', 0.09);
      tone(147, 0.05, 0.28, 'sawtooth', 0.09);
    },
    hint() { tone(1180, 0, 0.14, 'sine', 0.13); tone(1560, 0.1, 0.2, 'sine', 0.12); },
    click() { tone(520, 0, 0.07, 'triangle', 0.08); },
    complete() {
      [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.16));
    },
    campaign() {
      [392, 523, 659, 784, 1047, 784, 1047, 1568].forEach((f, i) => tone(f, i * 0.13, 0.4, 'triangle', 0.16));
    },
  };
})();
