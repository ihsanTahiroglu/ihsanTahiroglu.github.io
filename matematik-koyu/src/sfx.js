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

// ───── Köy doğa sesi: rüzgâr, kuş cıvıltısı, ara sıra koyun ve horoz (hepsi üretilir, dosya yok) ─────
let amb = null, ambOn = false, ambTimer = null;
function ambNodes() {
  if (amb || !ctx) return amb;
  const bus = ctx.createGain(); bus.gain.value = 0; bus.connect(master);
  // rüzgâr: döngülü gürültü, bant geçiren süzgeç, yavaş dalgalanan ses düzeyi
  const n = ctx.sampleRate * 4, buf = ctx.createBuffer(1, n, ctx.sampleRate), ch = buf.getChannelData(0);
  let b = 0; for (let i = 0; i < n; i++) { b = 0.985 * b + 0.015 * (Math.random() * 2 - 1); ch[i] = b * 3; }
  const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
  const bp = ctx.createBiquadFilter(); bp.type = "lowpass"; bp.frequency.value = 520;
  const wg = ctx.createGain(); wg.gain.value = 0.11;
  const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.07; lg.gain.value = 0.06; lfo.connect(lg); lg.connect(wg.gain);
  src.connect(bp); bp.connect(wg); wg.connect(bus); src.start(); lfo.start();
  amb = { bus };
  return amb;
}
function chirp(at, f0, f1, d, v) { const o = ctx.createOscillator(), g = ctx.createGain(), t0 = ctx.currentTime + at; o.type = "sine"; o.frequency.setValueAtTime(f0, t0); o.frequency.exponentialRampToValueAtTime(f1, t0 + d); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d); o.connect(g); g.connect(amb.bus); o.start(t0); o.stop(t0 + d + 0.02); }
function bird() { const base = 2200 + Math.random() * 2200, k = 2 + Math.floor(Math.random() * 4); for (let i = 0; i < k; i++) chirp(i * (0.09 + Math.random() * 0.05), base * (0.9 + Math.random() * 0.3), base * (1.2 + Math.random() * 0.5), 0.07 + Math.random() * 0.05, 0.05); }
function voice(f, d, vib, formant, v, at = 0, f2 = 0) { const t0 = ctx.currentTime + at, o = ctx.createOscillator(), vb = ctx.createOscillator(), vg = ctx.createGain(), bp = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(f, t0); if (f2) o.frequency.linearRampToValueAtTime(f2, t0 + d); vb.frequency.value = vib; vg.gain.value = f * 0.04; vb.connect(vg); vg.connect(o.frequency); bp.type = "bandpass"; bp.frequency.value = formant; bp.Q.value = 3; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + 0.06); g.gain.setValueAtTime(v, t0 + d * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d); o.connect(bp); bp.connect(g); g.connect(amb.bus); o.start(t0); vb.start(t0); o.stop(t0 + d + 0.05); vb.stop(t0 + d + 0.05); }
const sheep = () => voice(250 + Math.random() * 60, 0.75, 7, 900, 0.045, 0, 230);
const rooster = () => { voice(520, 0.18, 0, 1400, 0.03); voice(700, 0.22, 0, 1500, 0.03, 0.2); voice(820, 0.7, 4, 1600, 0.035, 0.44, 600); };
function tickAmb() {
  if (!ambOn || !ctx || ctx.state !== "running") return;
  const r = Math.random();
  if (r < 0.55) bird(); else if (r < 0.62) sheep(); else if (r < 0.64) rooster();
}
// on: köyde ve ses efekti açıkken true. Yumuşakça açılır/kapanır.
export function ambience(on) {
  on = !!on && SFX.on;
  if (!ctx) { ambOn = false; return; }
  if (on && !ambNodes()) return;
  if (!amb) return;
  ambOn = on; const t = ctx.currentTime;
  amb.bus.gain.cancelScheduledValues(t); amb.bus.gain.setValueAtTime(amb.bus.gain.value, t); amb.bus.gain.linearRampToValueAtTime(on ? 1 : 0, t + (on ? 2.5 : 0.8));
  clearInterval(ambTimer); if (on) ambTimer = setInterval(tickAmb, 2600);
}
