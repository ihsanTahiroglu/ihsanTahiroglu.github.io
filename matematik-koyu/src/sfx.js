// Etkileşim sesleri: dosya yok, hepsi WebAudio ile üretilir (VR'da da çalışır).
// Tarayıcılar sesi ancak bir dokunuş/tıklamadan sonra açar; unlockAudio() her kullanıcı hareketinde ve VR'a girişte çağrılır.
let ctx = null, master = null, last = {}, xrBoost = false;
const GAIN_FLAT = 0.32, GAIN_XR = 1.6, AMB_XR = 3, ANIM_XR = 0.75; // İhsan (12 Ara, iki kez): gözlükte sesler az duyuluyor. Yalnız VR oturumunda: efektler 5 kat (+14 dB), ortam (kuş, hayvan) 15 kat (+23,5 dB); sınırlayıcı bozulmayı önler
const ramp = (p, v, d) => { const t = ctx.currentTime; p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.linearRampToValueAtTime(v, t + d); };
export function setXRBoost(on) { xrBoost = !!on; if (!ctx || !master) return; ramp(master.gain, xrBoost ? GAIN_XR : GAIN_FLAT, 0.4); if (amb && ambOn) { ramp(amb.bus.gain, xrBoost ? AMB_XR : 1, 0.4); ramp(amb.anim.gain, xrBoost ? ANIM_XR : 1, 0.4); } if (MUS.on && MUS.bus) ramp(MUS.bus.gain, musicTarget(), 0.4); }
export const SFX = { on: true };

export function unlockAudio() {
  try {
    if (!ctx) {
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      ctx = new A(); master = ctx.createGain(); master.gain.value = xrBoost ? GAIN_XR : GAIN_FLAT;
      // sınırlayıcı: VR'da ses yükseltilince tepe noktaları bozulmasın (kırpılma olmasın)
      const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -4; lim.knee.value = 2; lim.ratio.value = 20; lim.attack.value = 0.003; lim.release.value = 0.2;
      master.connect(lim); lim.connect(ctx.destination);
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
  door: () => { if (doorRec()) return; noise(0.18, { v: 0.45, lp: 520 }); tone(170, 0.22, { v: 0.35, f2: 110 }); },
  step: () => tone(200, 0.05, { type: "sine", v: 0.12 }),
  open: () => { tone(523, 0.1, { v: 0.25 }); tone(784, 0.16, { v: 0.25, at: 0.07 }); },
  crank: () => { tone(150, 0.14, { type: "sawtooth", v: 0.06, f2: 120 }); noise(0.1, { v: 0.12, lp: 1400 }); },
  splash: () => { noise(0.45, { v: 0.35, lp: 1500 }); tone(320, 0.2, { v: 0.08, f2: 160, at: 0.05 }); }
};
const GAP = { click: 0.05, tick: 0.045, grab: 0.08, step: 0.25, crank: 0.12 };

// Kapı sesi: ElevenLabs ile üretilmiş kayıt (assets/sfx/door1.mp3); dosya yoksa ya da yüklenmediyse üretilen ses çalar.
const DOOR = []; let doorLoading = false;
function loadDoor() {
  if (doorLoading || !ctx) return; doorLoading = true;
  ["door1"].forEach(k => fetch(`assets/sfx/${k}.mp3`).then(r => (r.ok ? r.arrayBuffer() : null))
    .then(b => b && new Promise((res, rej) => ctx.decodeAudioData(b, res, rej))).then(buf => { if (buf) DOOR.push(buf); }).catch(() => { }));
}
function doorRec() {
  if (!DOOR.length) return false;
  const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = DOOR[Math.floor(Math.random() * DOOR.length)];
  g.gain.value = 0.45; s.connect(g); g.connect(master); s.start(); return true; // master 0.32 ile çarpılır: üretilen kapı sesiyle aynı düzeyde, anlaşılır ama yüksek değil
}
export function sfx(kind) {
  if (!SFX.on || !ctx || !KINDS[kind]) return;
  loadDoor();
  if (ctx.state !== "running") ctx.resume();
  const now = ctx.currentTime; if (last[kind] && now - last[kind] < (GAP[kind] || 0.03)) return; last[kind] = now;
  try { KINDS[kind](); } catch (e) { }
}

// ───── Köy doğa sesi: kuş cıvıltısı (üretilir) ve seyrek, kısık hayvan sesleri (kayıt) ─────
let amb = null, ambOn = false, ambTimer = null;
function ambNodes() {
  if (amb || !ctx) return amb;
  const bus = ctx.createGain(); bus.gain.value = 0; bus.connect(master);
  // hayvanlar kendi kanalında: kuşlara uygulanan VR çarpanı (AMB_XR) onları patlatmasın
  const anim = ctx.createGain(); anim.gain.value = 0; anim.connect(master);
  // rüzgâr yok (İhsan'ın isteği): yalnız kuş cıvıltısı
  amb = { bus, anim };
  return amb;
}
function chirp(at, f0, f1, d, v) { const o = ctx.createOscillator(), g = ctx.createGain(), t0 = ctx.currentTime + at; o.type = "sine"; o.frequency.setValueAtTime(f0, t0); o.frequency.exponentialRampToValueAtTime(f1, t0 + d); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d); o.connect(g); g.connect(amb.bus); o.start(t0); o.stop(t0 + d + 0.02); }
function bird() { const base = 2200 + Math.random() * 2200, k = 2 + Math.floor(Math.random() * 4); for (let i = 0; i < k; i++) chirp(i * (0.09 + Math.random() * 0.05), base * (0.9 + Math.random() * 0.3), base * (1.2 + Math.random() * 0.5), 0.07 + Math.random() * 0.05, 0.05); }
// Hayvan sesleri: ElevenLabs ile üretilmiş kısa kayıtlar (assets/sfx). Net duyulur; yakındaki ağıla göre güçlenir.
const ANIM = { sheep: null, hen: null, rooster: null }; let animLoading = false, nextAnimal = 0, lastRooster = -999, animDist = { sheep: 99, hen: 99 };
export function setAnimalDistance(d) { animDist = d; }
function loadAnimals() {
  if (animLoading || !ctx) return; animLoading = true;
  Object.keys(ANIM).forEach(k => fetch(`assets/sfx/${k}.mp3`).then(r => (r.ok ? r.arrayBuffer() : null))
    .then(b => b && new Promise((res, rej) => ctx.decodeAudioData(b, res, rej))).then(buf => { if (buf) ANIM[k] = buf; }).catch(() => { }));
}
function animal(kind) {
  const buf = ANIM[kind], d = kind === "sheep" ? animDist.sheep : animDist.hen;
  const buf2 = buf; if (!buf2 || d > 100) return false;
  const s = ctx.createBufferSource(), g = ctx.createGain(), near = Math.max(0, 1 - d / 80);
  s.buffer = buf2; s.playbackRate.value = 0.95 + Math.random() * 0.1;
  // İhsan (12 Ara akşam): hayvan sesleri net duyulsun. Eskiden 0,065 × uzaklık (en az 0,25) × ana ses 0,32 ≈ kaydın %0,5–2'si kadar çalıyordu.
  // Şimdi yakında kaydın yaklaşık %26'sı (telefon/bilgisayar), uzakta en az %40'ı kadar; VR'da ana ses yüksek, sınırlayıcı tepeleri bastırır.
  g.gain.value = (kind === "rooster" ? 0.65 : 0.8) * (0.4 + 0.6 * near);
  s.connect(g); g.connect(amb.anim); s.start(); return true;
}
function tickAmb() {
  if (!ambOn || !ctx || ctx.state !== "running") return;
  if (Math.random() < 0.6) bird();
  const now = ctx.currentTime; if (!nextAnimal) nextAnimal = now + 4 + Math.random() * 4;
  if (now >= nextAnimal) { // ortalama 13 saniyede bir hayvan sesi (İhsan 12 Ara: daha sık); horoz en çok 3 dakikada bir
    nextAnimal = now + 9 + Math.random() * 8; const r = Math.random();
    if (r < 0.15 && now - lastRooster > 180) { lastRooster = now; animal("rooster"); } else { const k = r < 0.6 ? "sheep" : "hen", o = k === "sheep" ? "hen" : "sheep"; if (!animal(k)) animal(o); } // seçilen uzaktaysa diğeri
  }
}
// on: köyde ve ses efekti açıkken true. Yumuşakça açılır/kapanır.
export function ambience(on) {
  on = !!on && SFX.on;
  if (!ctx) { ambOn = false; return; }
  if (on && !ambNodes()) return;
  if (on) loadAnimals();
  if (!amb) return;
  ambOn = on; const t = ctx.currentTime;
  amb.bus.gain.cancelScheduledValues(t); amb.bus.gain.setValueAtTime(amb.bus.gain.value, t); amb.bus.gain.linearRampToValueAtTime(on ? (xrBoost ? AMB_XR : 1) : 0, t + (on ? 2.5 : 0.8));
  amb.anim.gain.cancelScheduledValues(t); amb.anim.gain.setValueAtTime(amb.anim.gain.value, t); amb.anim.gain.linearRampToValueAtTime(on ? (xrBoost ? ANIM_XR : 1) : 0, t + (on ? 2.5 : 0.8));
  clearInterval(ambTimer); if (on) ambTimer = setInterval(tickAmb, 2600);
}

// ───── Fon müziği (İhsan, 12 Ara): ElevenLabs ile üretilmiş 60 sn'lik sakin köy ezgisi (assets/sfx/music.mp3) ─────
// Kesintisiz döngü: her tur bitmeden 2,5 sn önce yenisi başlar, ikisi yumuşakça geçişir. Hayvanların ve anlatımın çok altında çalar;
// evde/odada ve anlatım sırasında kısılır. İlk dokunuştan önce başlamaz (ctx ancak dokunuşla açılır).
const MUS = { buf: null, loading: false, bus: null, on: false, duck: 1, next: 0, timer: null };
const MUS_BASE = 1.0, MUS_XR = 0.3, MUS_XF = 2.5; // İhsan (12 Ara): ilk düzeyde (yaklaşık −35 dBFS) hiç duyulmadı. Şimdi telefon/bilgisayarda yaklaşık −27,5, VR'da −24 dBFS; VR'da ana ses 5 kat olduğu için müzik ayrıca 0,3 ile çarpılır
const XF_IN = new Float32Array(32).map((_, i) => Math.sin((i / 31) * Math.PI / 2)), XF_OUT = XF_IN.slice().reverse(); // eşit güçte geçiş
function loadMusic() {
  if (MUS.loading || MUS.buf || !ctx) return; MUS.loading = true;
  fetch("assets/sfx/music.mp3?v=2").then(r => (r.ok ? r.arrayBuffer() : null)).then(b => b && new Promise((res, rej) => ctx.decodeAudioData(b, res, rej)))
    .then(buf => { MUS.loading = false; if (!buf) return; const ch = buf.getChannelData(0); let i = 0; while (i < ch.length && Math.abs(ch[i]) < 1e-4) i++; MUS.buf = buf; MUS.off = i / buf.sampleRate; if (MUS.on) scheduleMusic(); })
    .catch(() => { MUS.loading = false; });
}
function musicPiece(at) {
  const s = ctx.createBufferSource(), g = ctx.createGain(), len = MUS.buf.duration - MUS.off;
  s.buffer = MUS.buf; s.connect(g); g.connect(MUS.bus);
  g.gain.value = 0; g.gain.setValueCurveAtTime(XF_IN, at, MUS_XF); g.gain.setValueCurveAtTime(XF_OUT, at + len - MUS_XF, MUS_XF);
  s.start(at, MUS.off); s.stop(at + len + 0.05);
  return at + len - MUS_XF;
}
function scheduleMusic() {
  clearTimeout(MUS.timer); if (!MUS.on || !MUS.buf) return;
  if (!MUS.next || MUS.next < ctx.currentTime) MUS.next = ctx.currentTime + 0.1;
  while (MUS.next < ctx.currentTime + MUS.buf.duration) MUS.next = musicPiece(MUS.next); // bir tam tur hep önden planlı: arka planda yavaşlayan zamanlayıcılar boşluk bırakmasın
  MUS.timer = setTimeout(scheduleMusic, 4000);
}
function musicTarget() { return MUS.on ? MUS_BASE * MUS.duck * (xrBoost ? MUS_XR : 1) : 0; }
export function music(on) {
  on = !!on; if (!ctx || on === MUS.on) return; MUS.on = on;
  if (on) { MUS.bus = ctx.createGain(); MUS.bus.gain.value = 0; MUS.bus.connect(master); MUS.next = 0; ramp(MUS.bus.gain, musicTarget(), 3); loadMusic(); scheduleMusic(); }
  else if (MUS.bus) { clearTimeout(MUS.timer); const old = MUS.bus; ramp(old.gain, 0, 1); setTimeout(() => { try { old.disconnect(); } catch (e) { } }, 1300); MUS.bus = null; } // eski kanal susar; hızlı aç-kapa çift çalmaz
}
export function setMusicDuck(d) { if (!ctx || Math.abs(d - MUS.duck) < 0.01) return; MUS.duck = d; if (MUS.on && MUS.bus) ramp(MUS.bus.gain, musicTarget(), 0.8); }
export const musicInfo = () => ({ on: MUS.on, loaded: !!MUS.buf, gain: MUS.bus ? +MUS.bus.gain.value.toFixed(3) : 0, duck: MUS.duck, ctx: ctx ? ctx.state : "none", master: master ? +master.gain.value.toFixed(3) : 0 });
