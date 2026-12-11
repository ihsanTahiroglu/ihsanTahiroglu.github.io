// Etkileşim sesleri: dosya yok, hepsi WebAudio ile üretilir (VR'da da çalışır).
// Tarayıcılar sesi ancak bir dokunuş/tıklamadan sonra açar; unlockAudio() her kullanıcı hareketinde ve VR'a girişte çağrılır.
let ctx = null, master = null, last = {};
export const SFX = { on: true };

export function unlockAudio() {
  try {
    if (!ctx) {
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      ctx = new A(); master = ctx.createGain(); master.gain.value = 0.32; master.connect(ctx.destination);
    }
    if (ctx.state !== "running") ctx.resume();
  } catch (e) { /* ses yoksa sessiz devam */ }
}
export const audioState = () => (ctx ? ctx.state : "none");

function tone(f, d, { type = "sine", v = 0.5, at = 0, f2 = 0, attack = 0.008 } = {}) {
  const t0 = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t0); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + d);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + attack); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
  o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + d + 0.02);
}
function noise(d, { v = 0.3, at = 0, lp = 900 } = {}) {
  const t0 = ctx.currentTime + at, n = Math.floor(ctx.sampleRate * d), buf = ctx.createBuffer(1, n, ctx.sampleRate), ch = buf.getChannelData(0);
  for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = buf; f.type = "lowpass"; f.frequency.value = lp; g.gain.value = v;
  s.connect(f); f.connect(g); g.connect(master); s.start(t0);
}

const KINDS = {
  click: () => tone(880, 0.06, { type: "triangle", v: 0.35 }),
  tick: () => tone(1320, 0.03, { type: "triangle", v: 0.18 }),
  grab: () => tone(520, 0.07, { type: "sine", v: 0.3, f2: 660 }),
  ok: () => { tone(659, 0.14, { v: 0.35 }); tone(784, 0.14, { v: 0.35, at: 0.09 }); tone(1047, 0.26, { v: 0.35, at: 0.18 }); },
  no: () => { tone(330, 0.16, { type: "triangle", v: 0.3 }); tone(247, 0.26, { type: "triangle", v: 0.3, at: 0.12 }); },
  fold: () => tone(300, 0.32, { type: "sine", v: 0.3, f2: 760, attack: 0.03 }),
  unfold: () => tone(760, 0.32, { type: "sine", v: 0.3, f2: 300, attack: 0.03 }),
  stamp: () => { noise(0.08, { v: 0.5, lp: 500 }); [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, 0.5, { v: 0.22, at: 0.06 + i * 0.07 })); },
  door: () => { noise(0.18, { v: 0.45, lp: 520 }); tone(170, 0.22, { v: 0.35, f2: 110 }); },
  step: () => tone(200, 0.05, { type: "sine", v: 0.12 }),
  open: () => { tone(523, 0.1, { v: 0.25 }); tone(784, 0.16, { v: 0.25, at: 0.07 }); }
};
const GAP = { click: 0.05, tick: 0.045, grab: 0.08, step: 0.25 };

export function sfx(kind) {
  if (!SFX.on || !ctx || !KINDS[kind]) return;
  if (ctx.state !== "running") ctx.resume();
  const now = ctx.currentTime; if (last[kind] && now - last[kind] < (GAP[kind] || 0.03)) return; last[kind] = now;
  try { KINDS[kind](); } catch (e) { }
}
