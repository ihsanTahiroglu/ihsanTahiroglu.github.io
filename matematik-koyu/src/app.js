// Matematik Köyü · Ana uygulama (Three.js + WebXR)
// Tasarım: İhsan Tahiroğlu
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { XRHandModelFactory } from "three/addons/webxr/XRHandModelFactory.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { ParametricGeometry } from "three/addons/geometries/ParametricGeometry.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { SITE, UI as STR, GUIDE, HOUSES, MAHALLELER, TOUR } from "./data.js";
import { Panel, FONT } from "./ui.js";
import { makeSim } from "./sims.js";
import { sfx, unlockAudio, SFX, ambience, audioState, setAnimalDistance, setXRBoost, music, setMusicDuck, musicInfo } from "./sfx.js";
import { drawArt } from "./art.js";
import { buildAnimals, lambertize } from "./animals.js";

// ───────── Durum ─────────
const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem("mk_" + k)) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem("mk_" + k, JSON.stringify(v)); } catch { } } };
const state = {
  lang: store.get("lang", "tr"),
  sound: false, loc: { type: "village" }, guide: "", tour: null, started: false,
  stamps: new Set(store.get("stamps", [])), visited: new Set(store.get("visited", []))
};
const L = () => state.lang;
const tx = o => (o == null ? "" : typeof o === "string" ? o : o[state.lang] || o.tr);
const U = k => STR[state.lang][k];
const ROOMS = {}; HOUSES.forEach(h => h.rooms.forEach(r => (ROOMS[r.id] = { house: h, room: r })));
const FULL = HOUSES.flatMap(h => h.rooms.filter(r => r.full).map(r => r.id));
const $ = s => document.querySelector(s);

// ───────── Görseller ─────────
const IMG = {};
["logo", "ihsan"].forEach(k => { const im = new Image(); im.src = `assets/${k}.jpg`; im.onload = () => { relabel(); }; IMG[k] = im; });
{ const im = new Image(); im.src = "assets/bilsem-logo.png"; im.onload = () => { relabel(); }; IMG.bilsem = im; } // meydan panosu: Bandırma BİLSEM logosu
const texLoader = new THREE.TextureLoader();
const loadTex = src => { const t = texLoader.load(src); t.colorSpace = THREE.SRGBColorSpace; return t; };

// ───────── Sahne ─────────
const canvas = $("#c");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.xr.enabled = true;
renderer.xr.setReferenceSpaceType("local-floor");
const scene = new THREE.Scene();
const SKY = new THREE.Color("#A7D8F0");
scene.background = SKY;
const villageFog = new THREE.Fog("#A7D8F0", 70, 190);
scene.fog = villageFog;
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.05, 500);
const dolly = new THREE.Group(); dolly.add(camera); scene.add(dolly);
const hemi = new THREE.HemisphereLight("#ffffff", "#6f8f52", 1.6); scene.add(hemi);
const sun = new THREE.DirectionalLight("#fff3dd", 1.6); sun.position.set(-48, 52, 26); scene.add(sun, sun.target);
// ───────── Görsel kalite: "yüksek" (masaüstü/telefon: gerçek gölgeler, sıcak ışık, sık çim) · "hafif" (VR: Quest 2 için gölgesiz, eski ışık)
const MOBILE = matchMedia("(pointer: coarse)").matches;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
{ const S = sun.shadow, c = S.camera; S.mapSize.set(MOBILE ? 1024 : 2048, MOBILE ? 1024 : 2048); c.left = c.bottom = -44; c.right = c.top = 44; c.near = 1; c.far = 170; S.bias = -0.0004; S.normalBias = 0.05; c.updateProjectionMatrix(); }
const QUAL = { hq: true, auto: true, hqOnly: [], lqOnly: [] };
function applyQuality(inside = state.loc.type !== "village") {
  // İhsan (13 Ara): VR'da bilgisayardakinin aynısı görünsün: gölge, sık çimen, ışık ve modeller VR'da da tam kalitede
  const xr = renderer.xr.isPresenting, hq = (QUAL.hq || xr) && !inside;
  const ms = xr || !MOBILE ? 2048 : 1024; if (sun.shadow.mapSize.x !== ms) sun.shadow.mapSize.set(ms, ms);
  renderer.shadowMap.autoUpdate = !xr; renderer.shadowMap.needsUpdate = true; // VR'da gölge haritası iki karede bir güncellenir (güneş sabit; görüntü aynı, Quest daha rahat)
  sun.castShadow = hq; MATS.shadow.visible = !hq; QUAL.hqOnly.forEach(o => (o.visible = hq)); QUAL.lqOnly.forEach(o => (o.visible = !hq));
  if (inside) { hemi.intensity = 1.6; sun.intensity = 1.6; sun.color.set("#fff3dd"); hemi.color.set("#ffffff"); }
  else if (hq) { hemi.intensity = 0.82; sun.intensity = 2.75; sun.color.set("#ffe3b8"); hemi.color.set("#dfeaff"); }
  else { hemi.intensity = 1.6; sun.intensity = 1.6; sun.color.set("#fff3dd"); hemi.color.set("#ffffff"); }
  if (window.__avShadow) window.__avShadow.visible = !hq;
  if (animalsUpdate.shadowMat) animalsUpdate.shadowMat.visible = !hq; if (animalsUpdate.setLight) animalsUpdate.setLight(!QUAL.hq && !xr); // İhsan (13 Ara): VR'da da hazır kuş ve kelebek modelleri görünsün (hafif modeller; eski basit şekiller yalnız yavaş cihazda)
}

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true; controls.dampingFactor = 0.09;

// ───────── Arazi: her nesne kendi zemin yüksekliğine oturur ─────────
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function heightAt(x, z) {
  const r = Math.hypot(x, z);
  const base = 1.6 * Math.sin(x * 0.045 + 1) * Math.cos(z * 0.05) + 0.8 * Math.sin(x * 0.11 + z * 0.07) + 0.5 * Math.cos(z * 0.13 - x * 0.03);
  return (base + 1.2) * smooth(44, 64, r) + smooth(70, 112, r) * 9;
}
function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const distSeg = (px, pz, ax, az, bx, bz) => { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz))); return Math.hypot(px - ax - t * dx, pz - az - t * dz); };

// ───────── Yazı dokuları ─────────
function textTex(w, h, drawFn) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const o = { tex, cv, ctx: cv.getContext("2d"), redraw() { o.ctx.clearRect(0, 0, w, h); drawFn(o.ctx, w, h); tex.needsUpdate = true; } };
  LABELS.push(o); o.redraw(); return o;
}
const LABELS = [];
function relabel() { LABELS.forEach(l => l.redraw()); }
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function wrapLines(c, str, maxW) { const out = []; str.split("\n").forEach(p => { let line = ""; p.split(" ").forEach(w => { const t = line ? line + " " + w : w; if (c.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; }); out.push(line); }); return out; }
function signTex(getText, bg, fg = "#fff", w = 1024, h = 220, size = 92) {
  return textTex(w, h, (c) => { c.fillStyle = bg; rr(c, 6, 6, w - 12, h - 12, 36); c.fill(); c.lineWidth = 10; c.strokeStyle = "#ffffffcc"; c.stroke(); c.fillStyle = fg; c.font = `900 ${size}px ${FONT}`; c.textAlign = "center"; c.textBaseline = "middle"; let s = size; const t = getText(); while (c.measureText(t).width > w - 60 && s > 30) { s -= 4; c.font = `900 ${s}px ${FONT}`; } c.fillText(t, w / 2, h / 2 + 4); });
}
const lam = c => new THREE.MeshLambertMaterial({ color: c });

// ───────── KÖY ─────────
// Yerleşim: 4 mahalle, her mahallenin evleri kendi açısı çevresinde (data.js › MAHALLELER).
// Performans (Quest 2): evler malzeme başına tek ağa birleştirilir, ağaçlar/çalılar/taşlar örneklenir (InstancedMesh).
const village = new THREE.Group(); scene.add(village);
const interactive = { village: [], interior: [] };
const D2R = Math.PI / 180, R_HOUSE = 30, SPREAD = 24, HW = 7, HD = 6, WALL_H = 3.6, RISE = 2.3;
const houseAng = {};
MAHALLELER.forEach(m => { const n = m.houses.length; m.houses.forEach((h, k) => { houseAng[h.id] = (m.angle + (k - (n - 1) / 2) * SPREAD) * D2R; }); });
const angPos = (a, r) => new THREE.Vector3(r * Math.sin(a), 0, -r * Math.cos(a));
const housePos = HOUSES.map(h => angPos(houseAng[h.id], R_HOUSE));
// otlaklar: ağaç ve çalı buraya dikilmez, hayvanlar burada dolaşır
const PASTURES = [{ a: 80, r: 35, s: 4.5, kind: "sheep", n: 7 }, { a: -4, r: 36, s: 3.2, kind: "sheep", n: 4 }, { a: -90, r: 23, s: 2.4, kind: "hen", n: 6 }].map(p => { const v = angPos(p.a * D2R, p.r); return Object.assign(p, { x: v.x, z: v.z }); });
const animalsUpdate = buildAnimals(village, heightAt, PASTURES); // köy hayatı
const posOf = id => housePos[HOUSES.findIndex(h => h.id === id)];
const doorOf = (id, d = 1.4) => { const p = posOf(id); return p.clone().multiplyScalar((R_HOUSE - HD / 2 - d) / R_HOUSE); }; // kapının önündeki nokta
const paths = HOUSES.map(h => { const a = houseAng[h.id], s = angPos(a, 12.4), e = angPos(a, R_HOUSE - HD / 2 - 0.4); return [s.x, s.z, e.x, e.z]; }).concat([[0, 12.4, 0, 70]]);
const onPath = (x, z, m) => paths.some(p => distSeg(x, z, ...p) < m) || Math.abs(Math.hypot(x, z) - 19) < m * 0.75;

// Prosedürel dokular (küçük, tekrar eden; doku bütçesi < 2 MB)
function canvasTex(w, h, fn, rep = [1, 1]) { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; fn(cv.getContext("2d"), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 4; return t; }
const noiseFill = (c, w, h, R, n, base, spread, size = 2) => { c.fillStyle = base; c.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { const v = (R() - 0.5) * spread; c.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`; c.fillRect(R() * w, R() * h, size + R() * size, size + R() * size); } };
const TEX = {
  grass: canvasTex(256, 256, (c, w, h) => { const R = rng(3); noiseFill(c, w, h, R, 2500, "#d5e1c2", 0.26, 2); c.lineWidth = 1.3; for (let i = 0; i < 2200; i++) { const x = R() * w, y = R() * h, l = 3 + R() * 7; c.strokeStyle = R() < 0.55 ? "rgba(30,60,15,.28)" : "rgba(255,255,225,.3)"; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (R() - 0.5) * 4, y - l); c.stroke(); } for (let i = 0; i < 40; i++) { c.fillStyle = "rgba(60,110,40,.18)"; const x = R() * w, y = R() * h; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(x + Math.cos(k * 2.1) * 2.5, y + Math.sin(k * 2.1) * 2.5, 2.4, 0, 7); c.fill(); } } }, [70, 70]),
  cobble: canvasTex(256, 256, (c, w, h) => { const R = rng(5); c.fillStyle = "#8d8478"; c.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const ox = (y % 2) * 16, g = 150 + R() * 50 | 0; c.fillStyle = `rgb(${g + 25},${g + 15},${g})`; rr(c, x * 32 + ox + 2 + R() * 2, y * 32 + 2 + R() * 2, 27, 27, 9); c.fill(); c.fillStyle = "rgba(255,255,255,.12)"; rr(c, x * 32 + ox + 5, y * 32 + 4, 16, 8, 4); c.fill(); } }),
  dirt: canvasTex(256, 256, (c, w, h) => { const R = rng(9); noiseFill(c, w, h, R, 3000, "#cbb48e", 0.25, 2); for (let i = 0; i < 70; i++) { const g = 140 + R() * 60 | 0; c.fillStyle = `rgb(${g},${g - 6},${g - 16})`; c.beginPath(); c.ellipse(R() * w, R() * h, 3 + R() * 6, 2 + R() * 4, R() * 3, 0, 7); c.fill(); } }),
  plaster: canvasTex(256, 256, (c, w, h) => { const R = rng(13); noiseFill(c, w, h, R, 5000, "#f4f0e8", 0.07, 3); for (let i = 0; i < 40; i++) { c.fillStyle = "rgba(120,100,80,.05)"; c.beginPath(); c.ellipse(R() * w, R() * h, 10 + R() * 30, 6 + R() * 18, R() * 3, 0, 7); c.fill(); } }),
  roof: canvasTex(256, 256, (c, w, h) => { const R = rng(17); c.fillStyle = "#6e4033"; c.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = -1; x < 9; x++) { const ox = (y % 2) * 16, g = 0.85 + R() * 0.3, cx = x * 32 + ox + 16, cy = y * 32; const gr = c.createLinearGradient(0, cy, 0, cy + 32); gr.addColorStop(0, `rgb(${215 * g | 0},${140 * g | 0},${105 * g | 0})`); gr.addColorStop(1, `rgb(${150 * g | 0},${85 * g | 0},${62 * g | 0})`); c.fillStyle = gr; c.beginPath(); c.moveTo(cx - 15, cy); c.lineTo(cx + 15, cy); c.lineTo(cx + 15, cy + 22); c.quadraticCurveTo(cx, cy + 34, cx - 15, cy + 22); c.closePath(); c.fill(); } }),
  wood: canvasTex(128, 256, (c, w, h) => { const R = rng(21); for (let x = 0; x < 4; x++) { const g = 0.85 + R() * 0.25; c.fillStyle = `rgb(${150 * g | 0},${104 * g | 0},${70 * g | 0})`; c.fillRect(x * 32, 0, 32, h); c.fillStyle = "rgba(40,20,10,.5)"; c.fillRect(x * 32, 0, 2, h); for (let i = 0; i < 26; i++) { c.fillStyle = "rgba(60,30,10,.18)"; c.fillRect(x * 32 + 3 + R() * 26, R() * h, 1, 20 + R() * 60); } } }),
  stone: canvasTex(256, 256, (c, w, h) => { const R = rng(25); c.fillStyle = "#6f6a63"; c.fillRect(0, 0, w, h); let y = 0; while (y < h) { const rh = 22 + R() * 18; let x = -R() * 30; while (x < w) { const rw = 30 + R() * 40, g = 120 + R() * 70 | 0; c.fillStyle = `rgb(${g},${g - 4},${g - 10})`; rr(c, x + 2, y + 2, rw - 4, rh - 4, 7); c.fill(); x += rw; } y += rh; } })
};
TEX.cobble.repeat.set(9, 9);

// Birleştirme kovaları: her malzeme tek çizim çağrısı
const BUCKET = {};
const bucket = (name, mat) => (BUCKET[name] ||= { mat, geos: [] });
const MATS = {
  plaster: new THREE.MeshLambertMaterial({ map: TEX.plaster, vertexColors: true }),
  roof: new THREE.MeshLambertMaterial({ map: TEX.roof, vertexColors: true }),
  wood: new THREE.MeshLambertMaterial({ map: TEX.wood, vertexColors: true }),
  stone: new THREE.MeshLambertMaterial({ map: TEX.stone, vertexColors: true }),
  trim: new THREE.MeshLambertMaterial({ vertexColors: true }),
  glass: new THREE.MeshLambertMaterial({ color: "#ffffff", emissive: "#1e2a33", vertexColors: true }),
  flora: new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }),
  shadow: new THREE.MeshBasicMaterial({ color: "#000", transparent: true, opacity: 0.2, depthWrite: false })
};
const _v = new THREE.Vector3(), _n = new THREE.Vector3(), _c = new THREE.Color();
// Düzlemsel UV (metre başına tekrar) + köşe rengi (alt kenarlar biraz koyu: ucuz ortam gölgesi)
function prep(geo, color, uvScale = 0.5, ao = 0) {
  geo = geo.index ? geo.toNonIndexed() : geo;
  const p = geo.attributes.position, n = geo.attributes.normal, uv = new Float32Array(p.count * 2), col = new Float32Array(p.count * 3);
  let minY = Infinity, maxY = -Infinity; for (let i = 0; i < p.count; i++) { minY = Math.min(minY, p.getY(i)); maxY = Math.max(maxY, p.getY(i)); }
  _c.set(color);
  for (let i = 0; i < p.count; i++) {
    _v.fromBufferAttribute(p, i); _n.fromBufferAttribute(n, i);
    const ax = Math.abs(_n.x), ay = Math.abs(_n.y), az = Math.abs(_n.z);
    const [u, v] = ay >= ax && ay >= az ? [_v.x, _v.z] : ax >= az ? [_v.z, _v.y] : [_v.x, _v.y];
    uv[i * 2] = u * uvScale; uv[i * 2 + 1] = v * uvScale;
    const k = ao && maxY > minY ? 1 - ao * (1 - (_v.y - minY) / (maxY - minY)) : 1;
    col[i * 3] = _c.r * k; col[i * 3 + 1] = _c.g * k; col[i * 3 + 2] = _c.b * k;
  }
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return geo;
}
const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), ONE = new THREE.Vector3(1, 1, 1);
function put(name, geo, color, base, x, y, z, rx = 0, ry = 0, rz = 0, uvScale = 0.5, ao = 0) {
  const g = prep(geo, color, uvScale, ao);
  _M.compose(_v.set(x, y, z), _Q.setFromEuler(_E.set(rx, ry, rz)), ONE); g.applyMatrix4(_M); if (base) g.applyMatrix4(base);
  bucket(name, MATS[name]).geos.push(g);
}
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
// Pencere saksısı çiçekleri: yeşil yaprak öbeği + saplı, beş yapraklı taçlar (sardunya/papatya gibi), öne eğik
const FLORA = (() => {
  const petal = (n, r, w) => { const s = new THREE.Shape(); for (let k = 0; k < n; k++) { const a = k * 2 * Math.PI / n, m = a + Math.PI / n, b = a + 2 * Math.PI / n; if (!k) s.moveTo(Math.cos(a) * r * 0.18, Math.sin(a) * r * 0.18); s.quadraticCurveTo(Math.cos(m - w) * r * 1.15, Math.sin(m - w) * r * 1.15, Math.cos(m) * r, Math.sin(m) * r); s.quadraticCurveTo(Math.cos(m + w) * r * 1.15, Math.sin(m + w) * r * 1.15, Math.cos(b) * r * 0.18, Math.sin(b) * r * 0.18); } return new THREE.ShapeGeometry(s, 2).rotateX(-Math.PI / 2); };
  const leaf = () => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.05, 0.05, 0, 0.13); s.quadraticCurveTo(-0.05, 0.05, 0, 0); return new THREE.ShapeGeometry(s, 3); };
  return { p5: petal(5, 0.07, 0.45), p8: petal(8, 0.065, 0.2), ctr: new THREE.CircleGeometry(0.022, 8).rotateX(-Math.PI / 2), leaf: leaf(), stem: new THREE.CylinderGeometry(0.005, 0.006, 1, 4).translate(0, 0.5, 0) };
})();
const FLC = [["#D62839", "#FFD23F"], ["#F48FB1", "#FFE082"], ["#FFFFFF", "#F9C80E"], ["#E85D04", "#FFD23F"], ["#9B5DE5", "#FFF3B0"]];
function windowFlowers(M, seed) {
  const R = rng(500 + seed * 7);
  for (let k = 0; k < 11; k++) { const x = -0.56 + R() * 1.12, z = 0.08 + R() * 0.2, g = FLORA.leaf.clone(); g.rotateZ((R() - 0.5) * 1.6); g.rotateX(0.3 + R() * 0.9); g.rotateY((R() - 0.5) * 2.4); g.scale(1.1, 1.1, 1.1); put("flora", g, R() < 0.5 ? "#3f7d32" : "#4f9a3c", M, x, 1.3 + R() * 0.04, z); }
  const n = 5; for (let k = 0; k < n; k++) { const x = -0.48 + k * 0.24 + (R() - 0.5) * 0.06, z = 0.16 + (R() - 0.5) * 0.08, h = 0.1 + R() * 0.12, [pc, cc] = FLC[(seed + k + (R() < 0.3 ? 2 : 0)) % FLC.length], daisy = pc === "#FFFFFF";
    put("flora", FLORA.stem.clone().scale(1, h, 1), "#3d7a2e", M, x, 1.3, z, 0.25, 0, 0);
    const tilt = 0.55 + R() * 0.35, ry = (R() - 0.5) * 0.8, hy = 1.3 + h * 0.97, hz = z + h * Math.sin(0.25);
    put("flora", (daisy ? FLORA.p8 : FLORA.p5).clone().rotateY(R() * 6), pc, M, x, hy, hz, tilt, ry, 0);
    put("flora", FLORA.ctr.clone(), cc, M, x, hy + 0.006, hz + 0.004, tilt, ry, 0); }
}
const _bq = new THREE.Quaternion(), _bd = new THREE.Vector3(), _bE = new THREE.Euler(), _X = new THREE.Vector3(1, 0, 0);
const _bM = new THREE.Matrix4(), _b0 = new THREE.Vector3(), _bUp = new THREE.Vector3();
function beam(name, B, a, b, t, color, depth = t) { _bd.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const L = _bd.length(); _bd.normalize(); _bUp.set(0, 1, 0); if (Math.abs(_bd.y) > 0.99) _bUp.set(1, 0, 0); _bM.lookAt(_b0, _bd, _bUp); _bq.setFromRotationMatrix(_bM).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2)); _bE.setFromQuaternion(_bq); put(name, box(L, t, depth), color, B, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, _bE.x, _bE.y, _bE.z, 1.2); }
function flushBuckets(parent) {
  Object.values(BUCKET).forEach(b => { if (!b.geos.length) return; const g = mergeGeometries(b.geos, false); g.computeBoundingSphere(); const m = new THREE.Mesh(g, b.mat); m.matrixAutoUpdate = false; m.castShadow = b.mat !== MATS.shadow && b.mat !== MATS.glass; m.receiveShadow = true; parent.add(m); b.geos.forEach(x => x.dispose()); b.geos = []; });
}
// hazır modeller (bank, sandalye, koltuk; künye README ve CREDITS'te): bir kez yüklenir, her yere kopyalanır; yüklenemezse el yapımı hali çizilir
const propLd = new GLTFLoader(); propLd.setMeshoptDecoder(MeshoptDecoder);
function propTemplate(url, o) {
  return propLd.loadAsync(url).then(g => {
    const m = g.scene, T = new THREE.Group(); T.add(m); m.rotation.y = o.ry || 0; T.updateMatrixWorld(true);
    let bb = new THREE.Box3().setFromObject(m); const sz = bb.getSize(new THREE.Vector3()); m.scale.multiplyScalar(o.h ? o.h / sz.y : o.len / sz.x); T.updateMatrixWorld(true);
    bb = new THREE.Box3().setFromObject(m); const c = bb.getCenter(new THREE.Vector3()); m.position.set(-c.x, -bb.min.y + (o.y || 0), -c.z); T.updateMatrixWorld(true);
    m.traverse(x => { if (!x.isMesh) return; const q = x.material; x.material = new THREE.MeshLambertMaterial({ map: q.map || null, color: q.color ? q.color.clone() : 0xffffff, transparent: q.transparent, alphaTest: q.alphaTest, side: q.side }); x.castShadow = x.receiveShadow = true; }); // köyün geri kalanı gibi Lambert
    return T;
  });
}
function propModel(url, parent, places, o, fallback) {
  propTemplate(url, o).then(T => {
    places.forEach(M => { const k = T.clone(); k.name = url; M.decompose(k.position, k.quaternion, k.scale); k.updateMatrixWorld(true); k.traverse(x => (x.matrixAutoUpdate = false)); parent.add(k); });
  }, e => { console.warn("prop yüklenemedi", url, e && e.message); places.forEach(fallback); flushBuckets(parent); }); // yalnız yükleme hatasında el yapımı (yarım kopya + el yapımı üst üste binmesin)
}
const lighten = (hex, k) => "#" + new THREE.Color(hex).lerp(new THREE.Color("#FFF7EA"), k).getHexString();

{ // Arazi (ince çim dokusu × köşe rengi)
  const g = new THREE.PlaneGeometry(260, 260, 130, 130); g.rotateX(-Math.PI / 2);
  const pos = g.attributes.position, col = [], c = new THREE.Color(), R = rng(7);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), y = heightAt(x, z); pos.setY(i, y);
    const nz = Math.sin(x * 0.08) * Math.cos(z * 0.07) * 0.5 + 0.5;
    const pz = Math.sin(x * 0.21 + Math.cos(z * 0.17) * 1.7) * Math.cos(z * 0.23 - x * 0.05) * 0.5 + 0.5;
    c.setHSL(0.235 + nz * 0.05 - pz * 0.025 + R() * 0.012, 0.46 + nz * 0.1, 0.33 + pz * 0.07 + R() * 0.035 + y * 0.004 - (Math.hypot(x, z) > 100 ? 0.04 : 0));
    col.push(c.r, c.g, c.b);
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
  const terrain = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, map: TEX.grass }));
  terrain.receiveShadow = true; terrain.userData.noCast = true; village.add(terrain);
  // Meydan: arnavut kaldırımı, taş bordür, kuyu
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(12.5, 48).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: TEX.cobble })); plaza.position.y = 0.04; plaza.receiveShadow = true; plaza.userData.noCast = true; village.add(plaza);
  put("stone", new THREE.RingGeometry(12.4, 13.0, 48, 1).rotateX(-Math.PI / 2), "#bdb5a8", null, 0, 0.06, 0, 0, 0, 0, 0.6);
  // Kuyu (İhsan'ın fotoğrafındaki gibi): altıgen tahta gövde, iki dikme, altıgen kiremit çatı ve tırtıllı saçak; makara, ip, kol ve kova ayrıca hareketli
  const WOOD = ["#9a6b45", "#8c603d", "#a3744c", "#94663f", "#9f6f48"];
  for (let i = 0; i < 5; i++) put("wood", new THREE.CylinderGeometry(1.0, 1.0, 0.178, 6, 1, true), WOOD[i], null, 0, 0.09 + i * 0.17, 0, 0, Math.PI / 6, 0, 1.2, 0.15);
  { // açık ağızlı altıgen kenar + içten görünen koyu iç duvar (kuyu kapalı görünmesin)
    const hex = (r) => { const sh = new THREE.Shape(); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; sh[k ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); } sh.closePath(); return sh; };
    const o = hex(1.1); o.holes.push(hex(0.86));
    put("wood", new THREE.ExtrudeGeometry(o, { depth: 0.09, bevelEnabled: false }).rotateX(-Math.PI / 2), "#7d5535", null, 0, 0.86, 0, 0, 0, 0, 1.2);
    const inner = new THREE.CylinderGeometry(0.97, 0.97, 0.9, 6, 1, true); const ix = inner.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 2]; ix[i + 2] = t; }
    inner.computeVertexNormals(); put("wood", inner, "#3b2718", null, 0, 0.47, 0, 0, Math.PI / 6, 0, 0.6);
  }
  [0, 1, 2, 3, 4, 5].forEach(k => { const a = k * Math.PI / 3; put("wood", box(0.09, 0.86, 0.09), "#6f4a2e", null, Math.cos(a) * 1.0, 0.43, Math.sin(a) * 1.0, 0, -a, 0, 1); });
  [-1, 1].forEach(sx => put("wood", box(0.15, 2.55, 0.15), "#8a5d3b", null, sx * 1.13, 1.27, 0, 0, 0, 0, 1.2));
  put("wood", new THREE.CylinderGeometry(1.42, 1.42, 0.2, 6, 1, true), "#7d5535", null, 0, 2.5, 0, 0, Math.PI / 6, 0, 1.2);
  { const fi = new THREE.CylinderGeometry(1.4, 1.4, 0.2, 6, 1, true), ix = fi.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 2]; ix[i + 2] = t; } fi.computeVertexNormals(); put("wood", fi, "#6a472c", null, 0, 2.5, 0, 0, Math.PI / 6, 0, 1.2); } // saçağın iç yüzü
  { const half = new THREE.Shape(); half.absarc(0, 0, 0.09, Math.PI, 2 * Math.PI, false); half.closePath(); const hg = new THREE.ExtrudeGeometry(half, { depth: 0.03, bevelEnabled: false, curveSegments: 6 });
    for (let k = 0; k < 6; k++) { const a0 = k * Math.PI / 3, a1 = a0 + Math.PI / 3, m = (a0 + a1) / 2; for (let j = 0; j < 5; j++) { const t = (j + 0.5) / 5, x = Math.cos(a0) * 1.42 * (1 - t) + Math.cos(a1) * 1.42 * t, z = Math.sin(a0) * 1.42 * (1 - t) + Math.sin(a1) * 1.42 * t; put("wood", hg.clone(), "#7d5535", null, x * 1.0, 2.4, z * 1.0, 0, Math.atan2(Math.cos(m), Math.sin(m)), 0, 1); } } }
  put("roof", new THREE.ConeGeometry(1.75, 0.95, 6, 1).rotateY(Math.PI / 6), "#d9b38a", null, 0, 3.07, 0, 0, 0, 0, 0.9);
  put("wood", new THREE.CylinderGeometry(0.07, 0.09, 0.35, 8), "#6f4a2e", null, 0, 3.66, 0);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 0.96, 0.02, 6).rotateY(Math.PI / 6), new THREE.MeshLambertMaterial({ color: "#2f6f96", emissive: "#081e30" })); water.position.y = 0.42; village.add(water);
  // Patikalar: araziyi izleyen şeritler (tek ağ)
  const pathGeos = [];
  paths.forEach(([ax, az, bx, bz]) => {
    const L = Math.hypot(bx - ax, bz - az), n = Math.max(2, Math.ceil(L / 2)), dx = (bx - ax) / L, dz = (bz - az) / L, W = 1.7;
    const g = new THREE.PlaneGeometry(W, L, 1, n); const p = g.attributes.position, uvA = g.attributes.uv;
    for (let i = 0; i < p.count; i++) { const sx = p.getX(i), t = (p.getY(i) + L / 2) / L, x = ax + dx * L * t - dz * sx, z = az + dz * L * t + dx * sx; p.setXYZ(i, x, heightAt(x, z) + 0.05, z); uvA.setXY(i, uvA.getX(i), t * L / 2.5); }
    g.computeVertexNormals(); pathGeos.push(g);
  });
  const ringG = new THREE.RingGeometry(18.2, 19.8, 96, 1).rotateX(-Math.PI / 2); ringG.translate(0, 0.045, 0);
  { const p = ringG.attributes.position, uvA = ringG.attributes.uv; for (let i = 0; i < p.count; i++) uvA.setXY(i, p.getX(i) / 2.5, p.getZ(i) / 2.5); }
  pathGeos.push(ringG);
  const pathMesh = new THREE.Mesh(mergeGeometries(pathGeos, false), new THREE.MeshLambertMaterial({ map: TEX.dirt, polygonOffset: true, polygonOffsetFactor: -2 }));
  pathMesh.receiveShadow = true; pathMesh.userData.noCast = true; village.add(pathMesh);
}

{ // Gökyüzü kubbesi (gradyan), güneş, bulutlar
  const g = new THREE.SphereGeometry(240, 24, 12), col = [], c1 = new THREE.Color("#4F97D6"), c2 = new THREE.Color("#E4F3FB"), c = new THREE.Color();
  for (let i = 0; i < g.attributes.position.count; i++) { const y = g.attributes.position.getY(i) / 240; c.lerpColors(c2, c1, Math.max(0, y) ** 0.55); col.push(c.r, c.g, c.b); }
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  village.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })));
  const sunD = new THREE.Mesh(new THREE.CircleGeometry(9, 24), new THREE.MeshBasicMaterial({ color: "#FFF6D5", fog: false })); sunD.position.set(-48, 52, 26).normalize().multiplyScalar(220); sunD.lookAt(0, 0, 0); village.add(sunD);
  const R = rng(31), cg = [];
  for (let k = 0; k < 9; k++) {
    const a = R() * Math.PI * 2, r = 120 + R() * 70, cx = Math.sin(a) * r, cz = Math.cos(a) * r, cy = 55 + R() * 25;
    for (let j = 0; j < 5; j++) { const s = 6 + R() * 7, b = new THREE.IcosahedronGeometry(1, 1); b.scale(s * 1.4, s * 0.55, s); b.translate(cx + (j - 2) * 7 + R() * 3, cy + R() * 3, cz + R() * 6); cg.push(b); }
  }
  village.add(new THREE.Mesh(mergeGeometries(cg, false), new THREE.MeshLambertMaterial({ color: "#ffffff", emissive: "#c8d6e2", fog: false })));
}

{ // Meydan: fenerler, banklar, çiçekler
  const BENCHES = [];
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2 + 0.26, x = Math.sin(a) * 13.8, z = Math.cos(a) * 13.8;
    if (Math.abs(x) < 3 && z > 0) continue;
    const IR = "#26282b";
    put("trim", new THREE.CylinderGeometry(0.24, 0.3, 0.42, 8), IR, null, x, 0.21, z); put("trim", new THREE.CylinderGeometry(0.06, 0.09, 3.2, 8), IR, null, x, 1.8, z);
    put("trim", new THREE.TorusGeometry(0.09, 0.025, 6, 12).rotateX(Math.PI / 2), IR, null, x, 1.1, z); put("trim", new THREE.CylinderGeometry(0.12, 0.08, 0.12, 8), IR, null, x, 3.36, z);
    put("trim", box(0.42, 0.07, 0.42), IR, null, x, 3.43, z); put("trim", new THREE.ConeGeometry(0.34, 0.3, 4).rotateY(Math.PI / 4), IR, null, x, 4.05, z); put("trim", new THREE.SphereGeometry(0.06, 8, 6), IR, null, x, 4.25, z);
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([u, v]) => put("trim", box(0.04, 0.46, 0.04), IR, null, x + u * 0.15, 3.67, z + v * 0.15));
    put("glass", box(0.3, 0.42, 0.3), "#FFE8A3", null, x, 3.67, z);
    const b2 = a + 0.38, bx = Math.sin(b2) * 11.6, bz = Math.cos(b2) * 11.6, B = new THREE.Matrix4().compose(new THREE.Vector3(bx, 0, bz), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), b2 + Math.PI), ONE);
    BENCHES.push(B);
  }
  // park bankı modeli (yerel: oturak -z, sırtlık +z, uzunluk x)
  const handBench = B => { [0, 1, 2].forEach(s => put("wood", box(1.8, 0.05, 0.14), "#ffffff", B, 0, 0.48, -0.17 + s * 0.17, 0, 0, 0, 1));
    [0, 1].forEach(s => put("wood", box(1.8, 0.12, 0.05), "#ffffff", B, 0, 0.72 + s * 0.2, 0.26, 0, 0, 0, 1));
    [-0.75, 0.75].forEach(lx => put("trim", box(0.08, 0.48, 0.5), "#33302d", B, lx, 0.24, 0.02)); };
  propModel("assets/models/bench.glb", village, BENCHES, { ry: Math.PI / 2, len: 1.8, y: 0.04 }, handBench);
}

// Evler: sıvalı duvar, ahşap dikmeler, kiremit beşik çatı, pencereler + panjur, kapı + basamak, taş baca
const SIGN_ROWS = HOUSES.length + MAHALLELER.length, SROW = 170;
const signAtlas = textTex(1024, SROW * SIGN_ROWS, (c, w) => {
  const row = (i, txt, bg) => { const y = i * SROW; c.fillStyle = bg; rr(c, 8, y + 8, w - 16, SROW - 16, 34); c.fill(); c.lineWidth = 9; c.strokeStyle = "#ffffffdd"; c.stroke(); c.fillStyle = "#fff"; let s = 84; c.font = `900 ${s}px ${FONT}`; while (c.measureText(txt).width > w - 70 && s > 30) { s -= 4; c.font = `900 ${s}px ${FONT}`; } c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, w / 2, y + SROW / 2 + 4); };
  HOUSES.forEach((h, i) => row(i, tx(h.name), h.roof));
  MAHALLELER.forEach((m, i) => row(HOUSES.length + i, tx(m.name), m.color));
});
const atlasClones = [];
LABELS.push({ redraw() { atlasClones.forEach(t => (t.needsUpdate = true)); } });
const signGeos = [];
function signQuad(row, w, h, M) { const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv, v0 = 1 - (row + 1) / SIGN_ROWS, v1 = 1 - row / SIGN_ROWS; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) > 0.5 ? v1 - 0.002 : v0 + 0.002); g.applyMatrix4(M); signGeos.push(g); return g; }
const houseHits = [];
HOUSES.forEach((h, i) => {
  const p = housePos[i], y0 = heightAt(p.x, p.z), ry = Math.atan2(-p.x, -p.z);
  const B = new THREE.Matrix4().compose(new THREE.Vector3(p.x, y0, p.z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry), ONE);
  const TERRA = ["#c46a43", "#b95d3a", "#cc7550", "#b3573a", "#c2633f", "#bd6a48"];
  const wallC = "#" + new THREE.Color("#f1e6cf").lerp(new THREE.Color(h.color), 0.07).getHexString(), roofC = TERRA[i % TERRA.length], shut = h.roof, H = WALL_H, W = HW, D = HD, TC = "#5b3c26";
  put("stone", box(W + 0.4, 0.55, D + 0.4), "#d7d0c4", B, 0, 0.2, 0, 0, 0, 0, 0.6);
  put("stone", box(W + 0.12, 1.1, D + 0.12), "#cbbfae", B, 0, 0.5, 0, 0, 0, 0, 0.7, 0.25); // taş etek (alt duvar)
  // yarı ahşap çatkı: yan duvarlarda dikme + çapraz payanda, alınlıklarda kuşak + orta dikme, arka duvarda dikmeler
  [1, -1].forEach(sx => { const x = sx * (W / 2 + 0.05);
    [1.65, -1.65].forEach(z => beam("wood", B, [x, 1.05, z], [x, H - 0.05, z], 0.15, TC, 0.1));
    beam("wood", B, [x, 1.15, 1.8], [x, H - 0.15, 2.85], 0.13, TC, 0.1);
    if (sx > 0) beam("wood", B, [x, 1.15, -1.8], [x, H - 0.15, -2.85], 0.13, TC, 0.1);
    beam("wood", B, [x, 1.08, -2.95], [x, 1.08, 2.95], 0.12, TC, 0.1); });
  [1, -1].forEach(sz => { const z = sz * (D / 2 + 0.05), yc = H + 1.25, hw = (W / 2) * (1 - 1.25 / RISE) - 0.1;
    beam("wood", B, [-hw, yc, z], [hw, yc, z], 0.14, TC, 0.1); beam("wood", B, [0, yc, z], [0, H + RISE - 0.25, z], 0.13, TC, 0.1);
  });
  { const z = -(D / 2 + 0.05); [-2.6, -1.2, 1.2, 2.6].forEach(x => beam("wood", B, [x, 1.05, z], [x, H - 0.05, z], 0.15, TC, 0.1)); beam("wood", B, [-1.2, 1.15, z], [-2.6, H - 0.15, z], 0.13, TC, 0.1); beam("wood", B, [1.2, 1.15, z], [2.6, H - 0.15, z], 0.13, TC, 0.1); beam("wood", B, [-3.4, 1.08, z], [3.4, 1.08, z], 0.12, TC, 0.1); }
  { // sarmaşık kafesi (sol duvar, arka yarı): çerçeve + iki yönde çıtalar + yapraklar
    const x = -(W / 2 + 0.09), z0 = -1.85, z1 = -2.85, y0 = 1.2, y1 = 3.4, LC = "#e2d3b8";
    beam("wood", B, [x, y0, z0], [x, y1, z0], 0.06, LC, 0.05); beam("wood", B, [x, y0, z1], [x, y1, z1], 0.06, LC, 0.05); beam("wood", B, [x, y1, z0], [x, y1, z1], 0.06, LC, 0.05);
    const dz = z0 - z1; for (let c = -dz; c < (y1 - y0); c += 0.42) { [1, -1].forEach(sg => { // çıta: y = y0 + c + t; uçlar dikdörtgene kırpılır
      const tA = Math.max(0, -c), tB = Math.min(dz, (y1 - y0) - c); if (tB - tA < 0.15) return;
      const zA = sg > 0 ? z1 + tA : z0 - tA, zB = sg > 0 ? z1 + tB : z0 - tB; beam("wood", B, [x, y0 + c + tA, zA], [x, y0 + c + tB, zB], 0.035, LC, 0.03); }); }
    const LR = rng(100 + i); for (let k = 0; k < 26; k++) { const t = LR(), zz = z0 - LR() * dz, yy = y0 + Math.pow(t, 0.8) * (y1 - y0 - 0.1); put("trim", new THREE.IcosahedronGeometry(0.09 + LR() * 0.07, 0), LR() < 0.12 ? ["#F4A1C1", "#ffffff", "#E63946"][k % 3] : (LR() < 0.5 ? "#3f7a36" : "#4f8f3f"), B, x - 0.05, yy, zz); }
  }
  put("plaster", box(W, H - 0.45, D), wallC, B, 0, 0.45 + (H - 0.45) / 2, 0, 0, 0, 0, 0.35, 0.22);
  // beşik çatının alınlıkları (ön/arka üçgen)
  [1, -1].forEach(s => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(s > 0 ? [-W / 2, H, 0, W / 2, H, 0, 0, H + RISE, 0] : [W / 2, H, 0, -W / 2, H, 0, 0, H + RISE, 0], 3)); g.computeVertexNormals(); put("plaster", g, wallC, B, 0, 0, s * D / 2); });
  // ahşap iskelet: köşe dikmeleri, kat kuşağı, alınlık kirişi
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => put("wood", box(0.24, H - 0.4, 0.24), "#8a6a50", B, sx * W / 2, 0.45 + (H - 0.45) / 2, sz * D / 2, 0, 0, 0, 1.2));
  [1, -1].forEach(s => put("wood", box(W + 0.3, 0.22, 0.2), "#8a6a50", B, 0, H, s * (D / 2 + 0.02), 0, 0, 0, 1.2));
  [1, -1].forEach(s => put("wood", box(0.2, 0.22, D + 0.3), "#8a6a50", B, s * (W / 2 + 0.02), H, 0, 0, 0, 0, 1.2));
  // kiremit çatı
  const half = W / 2 + 0.5, th = Math.atan2(RISE, W / 2), Ls = half / Math.cos(th), RL = D + 0.9;
  [1, -1].forEach(s => { const cx = s * Math.cos(th) * Ls / 2, cy = H + RISE - Math.sin(th) * Ls / 2 + 0.09; put("roof", box(Ls, 0.16, RL), roofC, B, cx, cy, 0, 0, 0, -s * th, 0.55); });
  put("roof", box(0.5, 0.22, RL + 0.05), lighten(h.roof, 0.1), B, 0, H + RISE + 0.12, 0, 0, 0, Math.PI / 4, 0.55);
  // baca
  put("stone", box(0.75, 2.1, 0.75), "#cfc7bb", B, 1.9, H + RISE - 0.2, -1.6, 0, 0, 0, 0.8); put("trim", box(0.95, 0.14, 0.95), "#4a4643", B, 1.9, H + RISE + 0.9, -1.6);
  // kapı: kasa, kanat, basamak, lamba
  const fz = D / 2;
  put("trim", box(1.6, 2.55, 0.14), "#f2ede4", B, 0, 0.45 + 1.27, fz + 0.03);
  put("wood", box(1.3, 2.3, 0.1), "#7a4f35", B, 0, 0.45 + 1.15, fz + 0.09, 0, 0, 0, 1.1);
  put("trim", new THREE.SphereGeometry(0.06, 8, 6), "#E9C46A", B, 0.45, 1.6, fz + 0.17);
  put("stone", box(2.2, 0.22, 0.9), "#bdb5a8", B, 0, 0.11, fz + 0.55, 0, 0, 0, 0.8); put("stone", box(1.8, 0.22, 0.5), "#c7c0b3", B, 0, 0.33, fz + 0.35, 0, 0, 0, 0.8);
  put("glass", box(0.2, 0.3, 0.2), "#FFE3A0", B, 1.05, 3.08, fz + 0.12); put("trim", box(0.26, 0.06, 0.3), "#2B2140", B, 1.05, 3.26, fz + 0.12);
  // pencereler (ön: 2, yanlar: 1) + panjur + çiçeklik
  const win = (x, z, rot) => {
    const M = new THREE.Matrix4().compose(new THREE.Vector3(x, 0, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot), ONE).premultiply(B);
    put("trim", box(1.3, 1.45, 0.12), "#f2ede4", M, 0, 2.05, 0.04);
    put("glass", box(1.04, 1.18, 0.06), "#a8cfe3", M, 0, 2.05, 0.09);
    put("trim", box(0.07, 1.18, 0.08), "#f2ede4", M, 0, 2.05, 0.12); put("trim", box(1.04, 0.07, 0.08), "#f2ede4", M, 0, 2.15, 0.12);
    [-1, 1].forEach(s => put("wood", box(0.55, 1.35, 0.06), lighten(shut, 0.12), M, s * 0.98, 2.05, 0.06, 0, 0, 0, 1.6));
    put("wood", box(1.25, 0.24, 0.3), "#ffffff", M, 0, 1.2, 0.18, 0, 0, 0, 1.4);
    windowFlowers(M, i);
  };
  win(-2.15, fz, 0); win(2.15, fz, 0); win(W / 2, 0, Math.PI / 2); win(-W / 2, 0, -Math.PI / 2);
  // tabela (ön alınlık + arka alınlık) — tek atlas, tek çizim
  [1, -1].forEach(s => { const M = new THREE.Matrix4().compose(new THREE.Vector3(0, H + 0.68, s * (fz + 0.06)), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), s > 0 ? 0 : Math.PI), ONE).premultiply(B); signQuad(i, 3.9, 3.9 * SROW / 1024, M); });
  put("shadow", new THREE.CircleGeometry(6.2, 28).rotateX(-Math.PI / 2), "#000", B, 0, 0.07, 0.4);
  // seçim kutusu (görünmez) + uzaktan okunur isim
  const hit = new THREE.Mesh(box(W + 0.8, H + RISE + 0.6, D + 1.2), new THREE.MeshBasicMaterial({ visible: false })); hit.position.set(0, (H + RISE) / 2, 0.3); hit.applyMatrix4(B); hit.updateMatrixWorld(true);
  hit.userData.onSelect = () => enterHouse(h.id); hit.userData.house = h.id; village.add(hit); interactive.village.push(hit); houseHits.push(hit);
  const st = signAtlas.tex.clone(); st.repeat.set(1, 1 / SIGN_ROWS); st.offset.set(0, 1 - (i + 1) / SIGN_ROWS); atlasClones.push(st);
  const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: st, transparent: true, fog: false })); fl.scale.set(6.4, 6.4 * SROW / 1024, 1); fl.position.set(p.x, y0 + H + RISE + 2.4, p.z); village.add(fl);
  fl.userData.onSelect = hit.userData.onSelect; interactive.village.push(fl);
  h._pos = p; h._ry = ry;
});
// Mahalle tabelaları (meydan çıkışında, mahalle yönünde)
MAHALLELER.forEach((m, k) => {
  const a = m.angle * D2R, p = angPos(a, 16.4), q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(-p.x, -p.z) + Math.PI);
  const B = new THREE.Matrix4().compose(new THREE.Vector3(p.x, heightAt(p.x, p.z), p.z), q, ONE);
  put("wood", box(0.18, 3.1, 0.18), "#ffffff", B, -1.7, 1.55, 0, 0, 0, 0, 1); put("wood", box(0.18, 3.1, 0.18), "#ffffff", B, 1.7, 1.55, 0, 0, 0, 0, 1);
  put("wood", box(3.8, 0.9, 0.1), "#ffffff", B, 0, 2.55, 0, 0, 0, 0, 1);
  [1, -1].forEach(s => signQuad(HOUSES.length + k, 3.6, 3.6 * SROW / 1024, new THREE.Matrix4().compose(new THREE.Vector3(0, 2.55, s * 0.075), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), s > 0 ? 0 : Math.PI), ONE).premultiply(B)));
});
village.add(new THREE.Mesh(mergeGeometries(signGeos, false), new THREE.MeshBasicMaterial({ map: signAtlas.tex, alphaTest: 0.5 })));

// Dekor yerleri: değirmen (Geometri yanında), ayçiçeği (Örüntü yanında), dev zar (Olasılık yanında)
const SPOT = { mill: angPos(92 * D2R, 31), flower: angPos(62 * D2R, 30), dice: angPos(-90 * D2R, 27) };
// giriş yolu kenarındaki matematik nesneleri (çayırda): güneş saati, onikiyüzlü, kafes yirmiyüzlü, kazınmış taş
const PROPS = { sundial: [-6, 23.5], dodeca: [-4.4, 16.3], icosa: [6.8, 22.8], stele: [-4.7, 29.6], pyth: [19.4, 10.3, 2.9], mobius: [-1.5, -21.9] }; // [x, z, bitki için boş bırakılan yarıçap]
function decorSpots() { return Object.values(SPOT).map(p => [p.x, p.z]); }

// Bitki örtüsü: çam, yapraklı ağaç, çalı, kaya, çim öbeği (her tür tek InstancedMesh)
{
  const R = rng(42);
  const vc = (g, col, jitter = 0) => { g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position, a = new Float32Array(p.count * 3), c = new THREE.Color(); for (let i = 0; i < p.count; i++) { c.set(col); if (jitter) c.offsetHSL(0, 0, (Math.sin(p.getX(i) * 7 + p.getY(i) * 5) * 0.5) * jitter); a.set([c.r, c.g, c.b], i * 3); } g.setAttribute("color", new THREE.BufferAttribute(a, 3)); g.deleteAttribute("uv"); return g; };
  const bump = (g, k, seed) => { const r = rng(seed), p = g.attributes.position, m = new Map(); for (let i = 0; i < p.count; i++) { const key = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`; if (!m.has(key)) m.set(key, 1 + (r() - 0.5) * k); const s = m.get(key); p.setXYZ(i, p.getX(i) * s, p.getY(i) * s, p.getZ(i) * s); } g.computeVertexNormals(); return g; };
  const trunk = (h, r) => { const g = new THREE.CylinderGeometry(r * 0.7, r, h, 7); g.translate(0, h / 2, 0); return vc(g, "#6b4a32", 0.1); };
  const PINE = mergeGeometries([trunk(1.4, 0.22), ...[[2.2, 1.6, 1.3], [1.75, 1.5, 2.3], [1.25, 1.3, 3.2], [0.75, 1.0, 4.0]].map(([r, h, y], j) => { const g = bump(new THREE.ConeGeometry(r, h, 9).toNonIndexed(), 0.12, 5 + j); g.translate(0, y + h / 2 - 0.3, 0); return vc(g, ["#2f5d34", "#336a3a", "#3a7542", "#41804a"][j], 0.15); })]);
  const LEAF = mergeGeometries([trunk(1.9, 0.24), ...[[0, 3.0, 0, 1.5], [0.8, 2.6, 0.4, 1.1], [-0.7, 2.7, -0.3, 1.15], [0.1, 3.7, -0.5, 1.0], [-0.2, 2.5, 0.8, 1.0]].map(([x, y, z, r], j) => { const g = new THREE.IcosahedronGeometry(r, 1); return vc(bump(g, 0.22, 11 + j).translate(x, y, z), ["#4f8a3a", "#5a9641", "#4a8236", "#64a047", "#538c3c"][j], 0.18); })]);
  const BUSH = mergeGeometries([[0, 0.45, 0, 0.6], [0.5, 0.35, 0.2, 0.45], [-0.45, 0.35, -0.1, 0.5]].map(([x, y, z, r], j) => vc(bump(new THREE.IcosahedronGeometry(r, 1), 0.25, 21 + j).translate(x, y, z), "#4c7f37", 0.2)));
  const ROCK = vc(bump(new THREE.DodecahedronGeometry(0.6, 0), 0.45, 33).translate(0, 0.2, 0), "#8f8a83", 0.15);
  const TUFT = mergeGeometries([0, 1, 2, 3, 4].map(j => { const g = new THREE.BufferGeometry(), a = j * 1.26, w = 0.06, hgt = 0.35 + (j % 2) * 0.15, lean = 0.12; g.setAttribute("position", new THREE.Float32BufferAttribute([-w * Math.cos(a), 0, -w * Math.sin(a), w * Math.cos(a), 0, w * Math.sin(a), lean * Math.sin(a), hgt, -lean * Math.cos(a)], 3)); g.computeVertexNormals(); const c = new Float32Array([0.22, 0.38, 0.14, 0.22, 0.38, 0.14, 0.55, 0.72, 0.32]); g.setAttribute("color", new THREE.BufferAttribute(c, 3)); return g; }));
  const avoidHouse = (x, z, m) => housePos.some(p => Math.hypot(x - p.x, z - p.z) < m);
  const spots = decorSpots(), board = [8.5, 7.5];
  const free = (x, z, mh, mp) => !Object.values(PROPS).some(([px, pz, pr = 1.3]) => Math.hypot(x - px, z - pz) < pr) && !PASTURES.some(p => Math.hypot(x - p.x, z - p.z) < p.s + 1.8) && !avoidHouse(x, z, mh) && !onPath(x, z, mp) && Math.hypot(x, z) > 14.5 && !spots.some(([dx, dz]) => Math.hypot(x - dx, z - dz) < 5) && Math.hypot(x - 0, z - 40) > 6 && Math.hypot(x - board[0], z - board[1]) > 3;
  const scatter = (n, rMin, rMax, mh, mp, tries = 12000) => { const out = []; for (let t = 0; t < tries && out.length < n; t++) { const a = R() * Math.PI * 2, r = rMin + Math.sqrt(R()) * (rMax - rMin), x = Math.sin(a) * r, z = Math.cos(a) * r; if (free(x, z, mh, mp)) out.push([x, z, R(), R()]); } return out; };
  const shadowL = [];
  const inst = (geo, mat, list, sc, tint, yoff = 0, sh = 0) => {
    const m = new THREE.InstancedMesh(geo, mat, list.length), M = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(), up = new THREE.Vector3(0, 1, 0);
    list.forEach(([x, z, k, k2], i) => { const s = sc[0] + k * (sc[1] - sc[0]); q.setFromAxisAngle(up, k2 * 6.28); M.compose(new THREE.Vector3(x, heightAt(x, z) + yoff, z), q, new THREE.Vector3(s, s * (0.9 + k2 * 0.25), s)); m.setMatrixAt(i, M); c.setHSL(tint[0] + k2 * tint[1], tint[2], tint[3] + k * tint[4]); m.setColorAt(i, c); if (sh) shadowL.push([x, z, s * sh]); });
    m.frustumCulled = false; village.add(m); return m;
  };
  const vmat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const near = scatter(70, 34, 60, 9, 3.2), far = scatter(200, 55, 115, 9, 3.4);
  [near, far].forEach((set, fi) => { const a = inst(PINE, vmat, set.filter(t => t[3] < 0.5), [0.8, 1.45], [0.0, 0.0, 0.0, 0.9, 0.2], -0.1, 2.0), b = inst(LEAF, vmat, set.filter(t => t[3] >= 0.5), [0.75, 1.3], [0.0, 0.0, 0.0, 0.88, 0.22], -0.1, 2.2); if (fi) a.userData.noCast = b.userData.noCast = true; });
  // köy içi: ev aralarına yapraklı ağaç, ev köşelerine çalı
  const inner = scatter(26, 22, 42, 7.5, 2.6); inst(LEAF, vmat, inner, [0.7, 1.0], [0, 0, 0, 0.9, 0.15], -0.1, 2.0);
  const bushes = []; housePos.forEach(p => { const t = new THREE.Vector3(-p.z, 0, p.x).normalize(), o = p.clone().normalize(); [[-4.6, 2.4], [4.6, 2.4], [-4.3, -2.6], [4.2, -1.8]].forEach(([s, f]) => { const x = p.x + t.x * s - o.x * f, z = p.z + t.z * s - o.z * f; if (!onPath(x, z, 1.2)) bushes.push([x, z, R(), R()]); }); });
  inst(BUSH, vmat, bushes.concat(scatter(60, 15, 44, 6.5, 2.2)), [0.8, 1.3], [0, 0, 0, 0.9, 0.2], 0, 1.1);
  inst(ROCK, vmat, scatter(70, 15, 100, 7, 2.4), [0.5, 1.6], [0, 0, 0, 0.85, 0.25], 0);
  const tuftMat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  inst(TUFT, tuftMat, scatter(900, 13.5, 60, 5.5, 1.2, 30000), [0.9, 1.6], [0, 0, 0, 0.9, 0.2], 0); { const tm = village.children[village.children.length - 1]; tm.userData.noShadow = true; QUAL.lqOnly.push(tm); }
  // yüksek kalite: meydan çevresinde ve giriş yolunda sık, renkleri karışık çim (VR'da gizli)
  { // alfa dokulu çapraz çim kartları: tek InstancedMesh, ~33 bin üçgen
    const gt = canvasTex(256, 128, (c, w, h) => { const R = rng(77); c.clearRect(0, 0, w, h); for (let i = 0; i < 95; i++) { const x = 10 + R() * (w - 20), hh = h * (0.4 + R() * 0.58), lean = (R() - 0.5) * 34, wd = 2 + R() * 3, g = R(); const gr = c.createLinearGradient(0, h, 0, h - hh); gr.addColorStop(0, `rgb(${86 + g * 20 | 0},${128 + g * 24 | 0},${50 + g * 10 | 0})`); gr.addColorStop(1, `rgb(${150 + g * 45 | 0},${190 + g * 35 | 0},${88 + g * 30 | 0})`); c.fillStyle = gr; c.beginPath(); c.moveTo(x - wd, h); c.quadraticCurveTo(x + lean * 0.3, h - hh * 0.6, x + lean, h - hh); c.quadraticCurveTo(x + lean * 0.3 + wd * 0.3, h - hh * 0.6, x + wd, h); c.closePath(); c.fill(); } });
    gt.wrapS = gt.wrapT = THREE.ClampToEdgeWrapping; gt.needsUpdate = true;
    const q = rot => new THREE.PlaneGeometry(0.9, 0.42).translate(0, 0.2, 0).rotateY(rot);
    const cg = mergeGeometries([0, 1, 2, 3].map(k => q(k * Math.PI / 2 + 0.3))), nA = cg.attributes.normal; for (let k = 0; k < nA.count; k++) nA.setXYZ(k, 0, 1, 0);
    const cm = new THREE.MeshLambertMaterial({ map: gt, alphaTest: 0.5, alphaToCoverage: true }); // ön+arka yüzler ayrı düzlem: normal hep yukarı, arka yüz kararmaz
    const gm = inst(cg, cm, scatter(7000, 13.3, 42, 5.2, 1.0, 110000), [0.55, 1.05], [0.2, 0.08, 0.3, 0.86, 0.14], -0.03); gm.userData.noShadow = true; gm.receiveShadow = true; QUAL.hqOnly.push(gm);
  }
  // ağaç/çalı gölgeleri (tek örnekli ağ)
  const shG = new THREE.CircleGeometry(1, 12).rotateX(-Math.PI / 2); shG.translate(0, 0.08, 0);
  const shM = new THREE.InstancedMesh(shG, MATS.shadow, shadowL.length), M = new THREE.Matrix4();
  shadowL.forEach(([x, z, s], i) => { M.compose(new THREE.Vector3(x, heightAt(x, z), z), _Q.identity(), new THREE.Vector3(s, 1, s)); shM.setMatrixAt(i, M); }); shM.frustumCulled = false; village.add(shM);
  // çiçek öbekleri: meydan kenarında, ev önlerinde, çayırlarda ve yol kenarlarında, seyrek
  const FL = ["#E63946", "#FFB703", "#F4A1C1", "#FFFFFF", "#8E6CC7", "#F77F00"], fl = [];
  const FLC = []; // çiçek öbeği merkezleri: kelebekler bunların üstünde dolaşır
  const clump = (cx, cz, n, rad, ci, near) => { FLC.push([cx, cz, near ? 1 : 0]); for (let k = 0; k < n; k++) { const a = R() * Math.PI * 2, d = Math.sqrt(R()) * rad, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d; if (!onPath(x, z, 1.0)) fl.push([x, z, ci, R()]); } };
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + 0.13 + R() * 0.2, r = 13.5 + R() * 1.1, x = Math.sin(a) * r, z = Math.cos(a) * r; if (!onPath(x, z, 1.5)) clump(x, z, 7, 0.55, i % FL.length); }
  housePos.forEach((p, hi) => { const t = new THREE.Vector3(-p.z, 0, p.x).normalize(), o = p.clone().normalize(); [-1, 1].forEach((sd, k) => { const s = sd * (2.1 + R() * 0.8), f = 3.9, x = p.x + t.x * s - o.x * f, z = p.z + t.z * s - o.z * f; clump(x, z, 5, 0.45, (hi + k * 2) % FL.length, true); }); }); // ev önü: kelebek duvara yaklaşmasın (dar daire)
  let mp = 0; for (let tries = 0; tries < 400 && mp < 14; tries++) { const a = R() * Math.PI * 2, r = 20 + R() * 15, x = Math.sin(a) * r, z = Math.cos(a) * r; if (onPath(x, z, 2) || Object.values(PROPS).some(([px, pz, pr = 1.3]) => Math.hypot(x - px, z - pz) < pr + 1.2) || housePos.some(h => Math.hypot(x - h.x, z - h.z) < 6.5) || PASTURES.some(q => Math.hypot(x - q.x, z - q.z) < q.s + 1)) continue; clump(x, z, 6, 0.8, mp % FL.length); mp++; }
  paths.forEach(([ax, az, bx, bz], pi) => { if (pi % 2) return; const t = 0.55 + R() * 0.2, L = Math.hypot(bx - ax, bz - az), nx = -(bz - az) / L, nz = (bx - ax) / L, sd = R() < 0.5 ? -1 : 1, x = ax + (bx - ax) * t + nx * sd * 1.6, z = az + (bz - az) * t + nz * sd * 1.6; clump(x, z, 4, 0.35, pi % FL.length); });
  // çiçek: ince sap + beş yapraklı taç (renk her çiçekte ayrı) + sarı göbek
  const petal = new THREE.Shape(); for (let k = 0; k < 5; k++) { const a0 = k * 2 * Math.PI / 5, a1 = a0 + 2 * Math.PI / 5, am = (a0 + a1) / 2; const p0 = [Math.cos(a0) * 0.03, Math.sin(a0) * 0.03], p1 = [Math.cos(a1) * 0.03, Math.sin(a1) * 0.03], tip = [Math.cos(am) * 0.13, Math.sin(am) * 0.13]; if (k === 0) petal.moveTo(...p0); petal.quadraticCurveTo(Math.cos(am - 0.5) * 0.15, Math.sin(am - 0.5) * 0.15, ...tip); petal.quadraticCurveTo(Math.cos(am + 0.5) * 0.15, Math.sin(am + 0.5) * 0.15, ...p1); }
  const headGeo = mergeGeometries([new THREE.ShapeGeometry(petal, 3).rotateX(-Math.PI / 2).toNonIndexed(), new THREE.CircleGeometry(0.035, 7).rotateX(-Math.PI / 2).translate(0, 0.004, 0).toNonIndexed()].map((g, k) => { const n = g.attributes.position.count, c = new Float32Array(n * 3), col = new THREE.Color(k ? "#FFD23F" : "#ffffff"); for (let q = 0; q < n; q++) { c[q * 3] = col.r; c[q * 3 + 1] = col.g; c[q * 3 + 2] = col.b; } g.setAttribute("color", new THREE.BufferAttribute(c, 3)); g.deleteAttribute("uv"); return g; }));
  const fh = new THREE.InstancedMesh(headGeo, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), fl.length), fs = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.008, 0.01, 1, 3).translate(0, 0.5, 0), new THREE.MeshLambertMaterial({ color: "#4f7a32" }), fl.length);
  const cc = new THREE.Color(), FM = new THREE.Matrix4(), fq = new THREE.Quaternion(), fe = new THREE.Euler();
  fl.forEach(([x, z, ci, k], i) => { const y = heightAt(x, z), hgt = 0.22 + k * 0.2, sc = 0.85 + k * 0.5; FM.compose(new THREE.Vector3(x, y, z), fq.identity(), new THREE.Vector3(1, hgt, 1)); fs.setMatrixAt(i, FM); fe.set((k - 0.5) * 0.5, k * 6.28, (0.5 - k) * 0.4); FM.compose(new THREE.Vector3(x, y + hgt, z), fq.setFromEuler(fe), new THREE.Vector3(sc, sc, sc)); fh.setMatrixAt(i, FM); fh.setColorAt(i, cc.set(FL[(ci + (k > 0.8 ? 1 : 0)) % FL.length])); });
  fh.frustumCulled = fs.frustumCulled = false; fh.userData.noShadow = fs.userData.noShadow = true; village.add(fh, fs);
  if (animalsUpdate.setFlowers) animalsUpdate.setFlowers(FLC);
  // mahalle arkalarında ahşap çit
  MAHALLELER.forEach(m => { const n = m.houses.length, a0 = (m.angle - ((n - 1) / 2) * SPREAD - 13) * D2R, a1 = (m.angle + ((n - 1) / 2) * SPREAD + 13) * D2R, rF = 37.5, segs = Math.ceil((a1 - a0) * rF / 2.4);
    for (let s = 0; s <= segs; s++) { const a = a0 + (a1 - a0) * s / segs, p = angPos(a, rF); put("wood", box(0.14, 1.1, 0.14), "#e6d5bf", null, p.x, heightAt(p.x, p.z) + 0.55, p.z, 0, -a, 0, 1);
      if (s < segs) { const q = angPos(a + (a1 - a0) / segs / 2, rF); [0.45, 0.85].forEach(hy => put("wood", box(2.45, 0.09, 0.06), "#e6d5bf", null, q.x, heightAt(q.x, q.z) + hy, q.z, 0, -(a + (a1 - a0) / segs / 2), 0, 1)); } } });
}
// Değirmen, ayçiçeği, dev zar
let blades;
{
  const p = SPOT.mill, y0 = heightAt(p.x, p.z);
  const mill = new THREE.Group(); mill.position.set(p.x, y0, p.z); mill.rotation.y = Math.atan2(-p.x, -p.z); village.add(mill);
  const B = new THREE.Matrix4().compose(mill.position, mill.quaternion, ONE);
  put("stone", new THREE.CylinderGeometry(1.1, 1.7, 6.5, 12), "#e9dcc6", B, 0, 3.25, 0, 0, 0, 0, 0.45, 0.2);
  put("roof", new THREE.ConeGeometry(1.55, 1.8, 12), "#7aa0bf", B, 0, 7.4, 0, 0, 0, 0, 0.7);
  put("wood", box(0.9, 1.6, 0.1), "#ffffff", B, 0, 0.8, 1.55, -0.2, 0, 0, 1);
  blades = new THREE.Group(); blades.position.set(0, 6, 1.45); mill.add(blades);
  const bm = new THREE.MeshLambertMaterial({ map: TEX.wood });
  [0, 1, 2, 3].forEach(i => { const pv = new THREE.Group(); pv.rotation.z = i * Math.PI / 2; blades.add(pv); const b = new THREE.Mesh(box(0.7, 3.4, 0.05), bm); b.position.set(0.2, 2.05, 0); pv.add(b); const arm = new THREE.Mesh(box(0.1, 3.8, 0.1), lam("#5d4037")); arm.position.y = 1.9; pv.add(arm); });
  blades.add(new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8), lam("#2B2140")));
}
{
  const p = SPOT.flower, y0 = heightAt(p.x, p.z);
  const fl = new THREE.Group(); fl.position.set(p.x, y0, p.z); fl.rotation.y = Math.atan2(-p.x, -p.z); village.add(fl);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 3, 6), lam("#4F772D")); stem.position.y = 1.5; fl.add(stem);
  [0.9, 1.7].forEach((y, k) => { const lf = new THREE.Mesh(new THREE.SphereGeometry(0.4, 8, 6), lam("#5a8f3a")); lf.scale.set(1, 0.25, 0.55); lf.position.set(k ? -0.4 : 0.4, y, 0); lf.rotation.z = k ? 0.5 : -0.5; fl.add(lf); });
  const head = new THREE.Group(); head.position.y = 3.2; head.rotation.x = -0.25; fl.add(head);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(1.25, 32), lam("#3E2723")); head.add(disc);
  const N = 260, seedG = new THREE.SphereGeometry(0.045, 6, 4), seeds = new THREE.InstancedMesh(seedG, lam("#FFB703"), N), M = new THREE.Matrix4(), GA = 137.508 * Math.PI / 180;
  for (let i = 0; i < N; i++) { const r = 1.15 * Math.sqrt(i / N), a = i * GA; M.makeTranslation(r * Math.cos(a), r * Math.sin(a), 0.03); seeds.setMatrixAt(i, M); }
  head.add(seeds);
  const petals = new THREE.InstancedMesh(new THREE.ConeGeometry(0.22, 0.9, 4), lam("#FFD60A"), 21);
  for (let i = 0; i < 21; i++) { const a = i / 21 * Math.PI * 2; M.compose(new THREE.Vector3(Math.cos(a) * 1.55, Math.sin(a) * 1.55, 0), _Q.setFromAxisAngle(new THREE.Vector3(0, 0, 1), a - Math.PI / 2), ONE); petals.setMatrixAt(i, M); }
  head.add(petals);
}
{
  const p = SPOT.dice, y0 = heightAt(p.x, p.z);
  const faces = [3, 4, 1, 6, 2, 5].map(v => new THREE.MeshLambertMaterial({ map: textTex(256, 256, (c, w) => { c.fillStyle = "#fff"; rr(c, 0, 0, w, w, 40); c.fill(); c.fillStyle = "#2B2140"; ({ 1: [[.5, .5]], 2: [[.27, .27], [.73, .73]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.27, .27], [.73, .27], [.27, .73], [.73, .73]], 5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.27, .22], [.73, .22], [.27, .5], [.73, .5], [.27, .78], [.73, .78]] })[v].forEach(([a, b]) => { c.beginPath(); c.arc(a * w, b * w, 22, 0, 7); c.fill(); }); }).tex }));
  const dice = new THREE.Mesh(box(1.6, 1.6, 1.6), faces); dice.position.set(p.x, y0 + 0.8, p.z); dice.rotation.y = 0.5; village.add(dice);
}
// Matematik nesneleri: dokununca Kübo kısa bir bilgi verir
let icosaSpin, mobiusSpin;
{
  const at = ([x, z]) => new THREE.Matrix4().makeTranslation(x, heightAt(x, z), z), BR = "#a8793a", ST = "#c9c2b6";
  const say = (tr, en) => () => { sfx("click"); setGuide(L() === "tr" ? tr : en); };
  [PROPS.sundial, PROPS.dodeca, PROPS.icosa, PROPS.stele, PROPS.mobius].forEach(pp => put("shadow", new THREE.CircleGeometry(0.75, 20).rotateX(-Math.PI / 2), "#000", at(pp), 0, 0.07, 0));
  const hitBox = ([x, z], w, h, fn) => { const m = new THREE.Mesh(box(w, h, w), new THREE.MeshBasicMaterial({ visible: false })); m.position.set(x, heightAt(x, z) + h / 2, z); m.userData.onSelect = fn; village.add(m); interactive.village.push(m); };
  { // güneş saati: taş ayak, bronz kadran, saat çizgileri, eğik gölge çubuğu (kuzeye bakar)
    const B = at(PROPS.sundial);
    put("stone", new THREE.CylinderGeometry(0.34, 0.44, 0.72, 10), ST, B, 0, 0.36, 0, 0, 0, 0, 0.8, 0.2);
    put("trim", new THREE.CylinderGeometry(0.56, 0.56, 0.06, 28), BR, B, 0, 0.75, 0);
    for (let k = 0; k <= 12; k++) { const a = -Math.PI / 2 + (k / 12) * Math.PI; put("trim", box(0.16, 0.012, 0.025), "#4a3520", B, Math.sin(a) * 0.42, 0.785, -Math.cos(a) * 0.42, 0, Math.PI / 2 - a, 0); }
    const g = new THREE.Shape(); g.moveTo(0, 0); g.lineTo(0.46, 0); g.lineTo(0, 0.38); g.closePath();
    put("trim", new THREE.ExtrudeGeometry(g, { depth: 0.03, bevelEnabled: false }).translate(-0.23, 0, -0.015).rotateY(-Math.PI / 2), "#8c6430", B, 0, 0.78, 0);
    hitBox(PROPS.sundial, 1.3, 1.3, say("Güneş saati: Çubuğun gölgesi gün boyunca kadranda döner, saati gölgenin yönünden okursun. Gölge en kısa olduğunda Güneş gökyüzünde en yüksektedir: Bu, yerel öğle vaktidir. Bu an, saatlerin gösterdiği 12.00 ile aynı olmayabilir.", "Sundial: the shadow of the rod turns around the dial during the day, and you read the time from its direction. When the shadow is shortest, the Sun is at its highest: that is local noon. This moment may not match 12:00 on a clock."));
  }
  { // taş onikiyüzlü
    const B = at(PROPS.dodeca);
    put("trim", new THREE.DodecahedronGeometry(0.58, 0), "#d9b45a", B, 0, 0.5, 0, 0.4, 0.7, 0.2, 1.1, 0.15);
    hitBox(PROPS.dodeca, 1.2, 1.0, say("Düzgün onikiyüzlü: 12 düzgün beşgen yüz, 20 köşe, 30 ayrıt. Euler formülünü dene: köşe − ayrıt + yüz = 20 − 30 + 12 = 2.", "Regular dodecahedron: 12 regular pentagonal faces, 20 vertices, 30 edges. Try Euler's formula: vertices − edges + faces = 20 − 30 + 12 = 2."));
  }
  { // kaide üstünde dönen kafes yirmiyüzlü (ayrıtlar bronz çubuk)
    const B = at(PROPS.icosa), [x, z] = PROPS.icosa;
    put("stone", box(0.72, 0.8, 0.72), ST, B, 0, 0.4, 0, 0, 0, 0, 0.8, 0.2); put("stone", box(0.86, 0.1, 0.86), "#bdb5a8", B, 0, 0.85, 0, 0, 0, 0, 0.8);
    const ico = new THREE.IcosahedronGeometry(0.52, 0), e = new THREE.EdgesGeometry(ico).attributes.position, parts = [], A = new THREE.Vector3(), C = new THREE.Vector3();
    for (let k = 0; k < e.count; k += 2) { A.fromBufferAttribute(e, k); C.fromBufferAttribute(e, k + 1); const L = A.distanceTo(C), cy = new THREE.CylinderGeometry(0.022, 0.022, L, 6); cy.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), C.clone().sub(A).normalize())); cy.translate((A.x + C.x) / 2, (A.y + C.y) / 2, (A.z + C.z) / 2); parts.push(cy.toNonIndexed()); }
    const vp = ico.attributes.position, seen = new Set(); for (let k = 0; k < vp.count; k++) { A.fromBufferAttribute(vp, k); const key = A.toArray().map(v => v.toFixed(3)).join(); if (seen.has(key)) continue; seen.add(key); parts.push(new THREE.SphereGeometry(0.045, 8, 6).translate(A.x, A.y, A.z).toNonIndexed()); }
    parts.forEach(g => g.deleteAttribute("uv"));
    icosaSpin = new THREE.Mesh(mergeGeometries(parts), new THREE.MeshLambertMaterial({ color: "#b8863f" })); icosaSpin.position.set(x, heightAt(x, z) + 1.44, z); village.add(icosaSpin);
    hitBox(PROPS.icosa, 1.3, 2.2, say("Düzgün yirmiyüzlü: 20 eşkenar üçgen yüz, 12 köşe, 30 ayrıt. Her köşede 5 üçgen buluşur. Euler formülünü dene: köşe − ayrıt + yüz = 12 − 30 + 20 = 2.", "Regular icosahedron: 20 equilateral triangle faces, 12 vertices, 30 edges. Five triangles meet at each vertex. Try Euler's formula: vertices − edges + faces = 12 − 30 + 20 = 2."));
  }
  { // kazınmış taş: çemberin çapı üzerine kurulan üçgen
    const [x, z] = PROPS.stele, B = at(PROPS.stele).multiply(new THREE.Matrix4().makeRotationY(Math.PI / 2 - 0.25));
    put("stone", box(0.95, 1.45, 0.26), ST, B, 0, 0.62, 0, -0.06, 0, 0, 0.9, 0.2);
    const tex = canvasTex(256, 384, (c, w, h) => { c.fillStyle = "#c9c2b6"; c.fillRect(0, 0, w, h); const R = rng(61); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${R() < 0.5 ? "0,0,0" : "255,255,255"},${R() * 0.08})`; c.fillRect(R() * w, R() * h, 3, 3); } c.strokeStyle = "#5d574f"; c.lineWidth = 7; const cx = w / 2, cy = 150, r = 92; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke(); const a = -2.1, px = cx + r * Math.cos(a), py = cy + r * Math.sin(a); c.beginPath(); c.moveTo(cx - r, cy); c.lineTo(cx + r, cy); c.lineTo(px, py); c.closePath(); c.stroke(); c.lineWidth = 4; c.strokeRect(px - 4, py + 6, 16, 16); c.fillStyle = "#5d574f"; c.font = `800 40px ${FONT}`; c.textAlign = "center"; c.fillText("90°", w / 2, 320); });
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping; tex.needsUpdate = true;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 1.23), new THREE.MeshLambertMaterial({ map: tex })); face.position.set(0, 0.64, 0.135); face.rotation.x = -0.06;
    const fg = new THREE.Group(); fg.position.set(x, heightAt(x, z), z); fg.rotation.y = Math.PI / 2 - 0.25; fg.add(face); village.add(fg);
    hitBox(PROPS.stele, 1.3, 1.6, say("Bu taşta bir çember ve köşeleri çemberin üzerinde olan bir üçgen var. Üçgenin bir kenarı çap ise bu kenarın karşısındaki açı her zaman 90° olur. Bu kural Tales'e (Thales) atfedilir.", "This stone shows a circle and a triangle whose corners all lie on the circle. If one side is a diameter, the angle opposite it is always 90°. This rule is attributed to Thales."));
  }
  { // Pisagor taş mozaiği: 3-4-5 dik üçgen ve kenarlarındaki karelerde 9, 16, 25 taş
    const [px, pz] = PROPS.pyth, U = 0.3, P = [[0, 0], [4, 0], [0, 3]], B = new THREE.Matrix4().compose(new THREE.Vector3(px, heightAt(px, pz), pz), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0.4), ONE), C0 = [-2 * U * 0.7, 0, -1.5 * U * 0.7];
    const tile = (x, z, ang, col, sz) => put("trim", box(sz, 0.07, sz), col, B, C0[0] + x, 0.06, C0[2] + z, 0, ang, 0);
    // her kenar için dışa doğru kare: kenar P→Q, birim adımlar
    [[0, 1, "#d9a441"], [2, 0, "#5b8fb9"], [1, 2, "#b5473a"]].forEach(([i, j, col]) => { const [ax, az] = P[i], [bx, bz] = P[j], L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, nx = uz, nz = -ux, ang = -Math.atan2(uz, ux);
      for (let a = 0; a < L; a++) for (let b = 0; b < L; b++) { const cx = ax + ux * (a + 0.5) + nx * (b + 0.5), cz = az + uz * (a + 0.5) + nz * (b + 0.5); tile(cx * U, cz * U, ang, (a + b) % 2 ? col : lighten(col, 0.25), U * 0.9); } });
    const tri = new THREE.Shape(); tri.moveTo(0, 0); tri.lineTo(4 * U, 0); tri.lineTo(0, -3 * U); tri.closePath();
    put("stone", new THREE.ExtrudeGeometry(tri, { depth: 0.09, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(C0[0], 0.02, C0[2]), "#e8dcc4", B, 0, 0, 0, 0, 0, 0, 0.8);
    put("trim", box(0.12, 0.1, 0.12), "#3b2f4a", B, C0[0] + 0.06, 0.1, C0[2] + 0.06);
    hitBox([px, pz], 3.4, 0.4, say("Pisagor taşları: Kenarları 3, 4 ve 5 birim olan dik üçgenin kenarlarındaki karelerde 9, 16 ve 25 küçük taş var. 9 + 16 = 25: İki küçük karenin taşları büyük kareyi tam doldurur. Dik kenarlar a ve b, en uzun kenar (hipotenüs) c ise a² + b² = c² olur. Bu bağıntı Pisagor'a atfedilir; Babilliler de çok önceden biliyordu.", "Pythagoras stones: the squares on the sides of the right triangle with sides 3, 4 and 5 hold 9, 16 and 25 small stones. 9 + 16 = 25: the stones of the two small squares exactly fill the big one. In a right triangle with legs a and b and hypotenuse c (the longest side), a² + b² = c². It is named after Pythagoras, though the Babylonians knew it much earlier."));
  }
  { // kaide üstünde yavaşça dönen Möbius şeridi (renkler tek yüzü izler)
    const [x, z] = PROPS.mobius, B = at(PROPS.mobius);
    put("stone", box(0.7, 0.85, 0.7), ST, B, 0, 0.42, 0, 0, 0, 0, 0.8, 0.2); put("stone", box(0.84, 0.1, 0.84), "#bdb5a8", B, 0, 0.9, 0, 0, 0, 0, 0.8);
    const g = new ParametricGeometry((u, v, t) => { const th = u * Math.PI * 2, s = (v - 0.5) * 0.36, R = 0.48; t.set((R + s * Math.cos(th / 2)) * Math.cos(th), s * Math.sin(th / 2), (R + s * Math.cos(th / 2)) * Math.sin(th)); }, 72, 6);
    const cA = g.attributes.position.count, cols = new Float32Array(cA * 3), cc = new THREE.Color(); for (let k = 0; k < cA; k++) { const u = (k % 73) / 72; cc.setHSL(u, 0.6, 0.56); cols.set([cc.r, cc.g, cc.b], k * 3); } g.setAttribute("color", new THREE.BufferAttribute(cols, 3));
    mobiusSpin = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })); mobiusSpin.rotation.x = Math.PI / 2; const holder = new THREE.Group(); holder.position.set(x, heightAt(x, z) + 1.55, z); holder.add(mobiusSpin); village.add(holder); mobiusSpin = holder;
    hitBox(PROPS.mobius, 1.3, 2.2, say("Möbius şeridi: Bir kâğıt şeridi yarım tur bükülüp uçları yapıştırılınca oluşur. Tek yüzü ve tek kenarı vardır. Parmağınla şeridin ortasında yürüdüğünü düşün: Bir tur sonra başladığın yerin arkasına, iki tur sonra başladığın yere dönersin.", "Möbius strip: made by giving a paper strip a half twist and joining its ends. It has only one side and one edge. Imagine tracing a line along its middle: after one lap you are on the back of your starting point, and after two laps you are back where you started."));
  }
}
flushBuckets(village);
// ───────── Kuyunun hareketli parçaları: makara + ip + kol + kova; kol çevrilince kova iner/çıkar ve bir sayı kartı getirir ─────────
const WELL = (() => {
  const g = new THREE.Group(); village.add(g);
  const wm = MATS.wood, LOG_Y = 1.72, TURNS = 3, BOT = 0.44, TOP = 1.22;
  const spool = new THREE.Group(); spool.position.set(0, LOG_Y, 0); g.add(spool);
  const logGeo = prep(new THREE.CylinderGeometry(0.11, 0.11, 2.12, 12).rotateZ(Math.PI / 2), "#8a5d3b", 1.2);
  const crankGeo = mergeGeometries([prep(box(0.07, 0.07, 0.42).translate(0, 0, 0.21), "#5e3d24", 1), prep(new THREE.CylinderGeometry(0.035, 0.035, 0.24, 8).rotateZ(Math.PI / 2).translate(0.12, 0, 0.42), "#d8b48a", 1)]);
  const log = new THREE.Mesh(logGeo, wm); spool.add(log);
  const crank = new THREE.Mesh(crankGeo, wm); crank.position.x = 1.25; spool.add(crank);
  const ropeMat = new THREE.MeshLambertMaterial({ color: "#d8c49a" });
  const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.36, 14).rotateZ(Math.PI / 2), ropeMat); spool.add(coil);
  // kova: tahta gövde, iki demir çember, sap
  const bucket = new THREE.Group(); g.add(bucket);
  bucket.add(new THREE.Mesh(prep(new THREE.CylinderGeometry(0.19, 0.15, 0.3, 12).translate(0, 0.15, 0), "#9a6b45", 1.6), wm));
  const ironM = new THREE.MeshLambertMaterial({ color: "#4a4a50" });
  [0.06, 0.24].forEach(y => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.155 + y * 0.12, 0.012, 6, 20).rotateX(Math.PI / 2), ironM); r.position.y = y; bucket.add(r); });
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.01, 6, 16, Math.PI), ironM); handle.position.y = 0.3; bucket.add(handle);
  const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 6).translate(0, -0.5, 0), ropeMat); g.add(rope);
  // sayı kartı
  let ang = 0, target = null, num = 0, shown = false, lastSnd = 0;
  const cardTex = textTex(256, 160, (c, w, h) => { if (!num) return; c.fillStyle = "#FFF8EC"; c.strokeStyle = "#6D4C41"; c.lineWidth = 10; c.beginPath(); c.roundRect(6, 6, w - 12, h - 12, 22); c.fill(); c.stroke(); c.fillStyle = "#2B2140"; c.font = `900 100px ${FONT}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(String(num), w / 2, h / 2 + 6); }), card = new THREE.Sprite(new THREE.SpriteMaterial({ map: cardTex.tex, transparent: true })); card.scale.set(0.62, 0.39, 1); card.visible = false; g.add(card);
  const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  const factor = n => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return [d, n / d]; return null; };
  const drawCard = () => cardTex.redraw();
  const u = () => ang / (TURNS * 2 * Math.PI);
  function layout() {
    const k = Math.max(0, Math.min(1, u())), by = BOT + (TOP - BOT) * k, cr = 0.13 + 0.05 * k;
    spool.rotation.x = -ang; coil.scale.set(1, cr / 0.13, cr / 0.13);
    bucket.position.set(0, by, cr); rope.position.set(0, LOG_Y, cr); rope.scale.y = Math.max(0.02, LOG_Y - (by + 0.47));
    card.position.set(0, by + 0.75, cr + 0.05);
  }
  function turn(d) {
    const max = TURNS * 2 * Math.PI, before = u(); ang = Math.max(0, Math.min(max, ang + d));
    if (Math.abs(ang - lastSnd) > 0.5) { lastSnd = ang; sfx("crank"); }
    const now = u();
    if (before < 0.99 && now >= 0.99 && !shown) { shown = true; num = Math.random() < 0.25 ? [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97][Math.floor(Math.random() * 25)] : 4 + Math.floor(Math.random() * 96); drawCard(num); card.visible = true; sfx("open"); setGuide(L() === "tr" ? `Kova ${num} sayısını getirdi. ${num} asal mı? Asal sayının tam iki pozitif böleni vardır: 1 ve kendisi. Cevabı görmek için kolu çevirip kovayı indir.` : `The bucket brought up ${num}. Is ${num} prime? A prime has exactly two positive divisors: 1 and itself. Turn the handle to lower the bucket and see the answer.`); }
    if (before > 0.01 && now <= 0.01 && shown) { shown = false; card.visible = false; sfx("splash"); const f = factor(num); setGuide(L() === "tr" ? (isPrime(num) ? `${num} asal: yalnızca 1'e ve kendisine bölünür. Kolu yeniden çevir, yeni bir sayı gelsin.` : `${num} asal değil, çünkü ${f[0]} sayısına da bölünür: ${num} = ${f[0]} × ${f[1]}. Kolu yeniden çevir, yeni bir sayı gelsin.`) : (isPrime(num) ? `${num} is prime: only 1 and itself divide it. Turn the handle again for a new number.` : `${num} is not prime, because ${f[0]} also divides it: ${num} = ${f[0]} × ${f[1]}. Turn the handle again for a new number.`)); }
    layout();
  }
  g.userData.onSelect = () => { target = u() < 0.5 ? TURNS * 2 * Math.PI : 0; };
  g.userData.grab = { move: (dy, dx) => { target = null; turn((dy + dx) * 1.6); } };
  const wellHit = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 2.4, 8).translate(0, 1.2, 0), new THREE.MeshBasicMaterial({ visible: false })); g.add(wellHit);
  [log, crank, coil, bucket.children[0], wellHit].forEach(m => { m.userData.select = g; interactive.village.push(m); });
  layout();
  return { g, get u() { return u(); }, get num() { return num; }, update(dt) { if (target === null) return; const d = target - ang; if (Math.abs(d) < 1e-3) { target = null; return; } turn(Math.sign(d) * Math.min(Math.abs(d), dt * 4.5)); } };
})();

// Giriş kemeri (logo) ve Tasarımcı panosu
{
  const z = 40, g = new THREE.Group(); g.position.set(0, heightAt(0, z), z); village.add(g);
  [-4.2, 4.2].forEach(x => { const p = new THREE.Mesh(new THREE.BoxGeometry(1, 6, 1), lam("#6B4A9E")); p.position.set(x, 3, 0); g.add(p); });
  const beam = new THREE.Mesh(new THREE.BoxGeometry(10.4, 1.4, 1.1), lam("#2B2140")); beam.position.y = 6.4; g.add(beam);
  const title = signTex(() => tx(SITE.title), "#2B2140", "#FFD166", 1024, 140, 96);
  [1, -1].forEach(s => {
    const t = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 1.3), new THREE.MeshBasicMaterial({ map: title.tex })); t.position.set(0, 6.4, s * 0.57); if (s < 0) t.rotation.y = Math.PI; g.add(t);
    const lg = new THREE.Mesh(new THREE.CircleGeometry(1.7, 40), new THREE.MeshBasicMaterial({ map: loadTex("assets/logo.jpg") })); lg.position.set(0, 8.9, s * 0.07); if (s < 0) lg.rotation.y = Math.PI; g.add(lg);
  });
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 1.85, 0.12, 40), lam("#6B4A9E")); disc.rotation.x = Math.PI / 2; disc.position.y = 8.9; g.add(disc);
  // Tasarımcı panosu (meydanda)
  const b = new THREE.Group(); b.position.set(8.5, 0, 7.5); b.rotation.y = Math.atan2(-8.5, 30 - 7.5); village.add(b);
  [-1.6, 1.6].forEach(x => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.4, 0.2), lam("#6D4C41")); l.position.set(x, 1.7, -0.05); b.add(l); });
  const board = textTex(1024, 768, (c, w, h) => {
    c.fillStyle = "#FFF8EC"; rr(c, 0, 0, w, h, 40); c.fill(); c.lineWidth = 14; c.strokeStyle = "#6B4A9E"; rr(c, 7, 7, w - 14, h - 14, 34); c.stroke();
    c.textAlign = "center";
    const BL = IMG.bilsem; if (BL.complete && BL.naturalWidth) { const lw = 520, lh = lw * BL.naturalHeight / BL.naturalWidth; c.drawImage(BL, w / 2 - lw / 2, 300 - lh / 2, lw, lh); } // Bandırma BİLSEM logosu (fotoğraf ve "Tasarımcı" yazısı yerine)
    c.fillStyle = "#2B2140"; c.font = `900 66px ${FONT}`; c.fillText(SITE.designer.name, w / 2, 600);
    c.font = `700 40px ${FONT}`; c.fillStyle = "#6b5f80"; c.fillText(tx(SITE.designer.role), w / 2, 660);
    if (IMG.logo.complete && IMG.logo.naturalWidth) c.drawImage(IMG.logo, w - 170, 30, 130, 130);
  });
  const bp = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.4), new THREE.MeshBasicMaterial({ map: board.tex, alphaTest: 0.5 })); bp.position.set(0, 2.2, 0.06); b.add(bp);
  const back = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.6, 0.1), lam("#6D4C41")); back.position.set(0, 2.2, -0.02); b.add(back);
  bp.userData.onSelect = () => setGuide(`${SITE.designer.name} · ${tx(SITE.designer.role)}`);
  interactive.village.push(bp);
  window.__board = b;
}

// ───────── Rehber robot Kübo ─────────
const robot = new THREE.Group(); scene.add(robot);
const bubble = textTex(1024, 400, (c, w, h) => {
  if (!state.guide) return;
  c.font = `800 40px ${FONT}`; const lines = wrapLines(c, state.guide, w - 90).slice(0, 6);
  const bh = Math.min(h - 20, 60 + lines.length * 52);
  c.fillStyle = "#FFFFFFF2"; rr(c, 10, h - bh - 10, w - 20, bh, 34); c.fill(); c.lineWidth = 6; c.strokeStyle = "#6B4A9E"; c.stroke();
  c.fillStyle = "#2B2140"; c.textBaseline = "top"; lines.forEach((ln, i) => c.fillText(ln, 45, h - bh + 22 + i * 52));
});
{
  const PUR = lam("#6B4A9E"), WHT = lam("#F4F5FB");
  const head = new THREE.Mesh(new RoundedBoxGeometry(0.56, 0.48, 0.48, 4, 0.15), WHT); head.position.y = 1.18; robot.add(head);
  [-1, 1].forEach(sx => { const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.08, 16).rotateZ(Math.PI / 2), PUR); ear.position.set(sx * 0.3, 0, 0); head.add(ear); });
  const face = textTex(256, 220, (c, w, h) => { c.fillStyle = "#1B1340"; rr(c, 0, 0, w, h, 40); c.fill(); c.fillStyle = "#5EE7FF"; c.beginPath(); c.ellipse(80, 95, 22, 32, 0, 0, 7); c.ellipse(176, 95, 22, 32, 0, 0, 7); c.fill(); c.strokeStyle = "#5EE7FF"; c.lineWidth = 10; c.beginPath(); c.arc(128, 135, 40, 0.25, Math.PI - 0.25); c.stroke(); });
  const fm = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.36), new THREE.MeshBasicMaterial({ map: face.tex, alphaTest: 0.5 })); fm.position.set(0, 0, 0.247); head.add(fm);
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.3, 22, 16), WHT); body.position.y = 0.72; body.scale.set(1, 1.1, 0.92); robot.add(body);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.035, 8, 24).rotateX(Math.PI / 2), PUR); collar.position.y = 0.98; robot.add(collar);
  [-1, 1].forEach(sx => { const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.2, 4, 8), PUR); arm.position.set(sx * 0.33, 0.74, 0.02); arm.rotation.z = sx * 0.35; robot.add(arm); const hand = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), WHT); hand.position.set(sx * 0.38, 0.6, 0.03); robot.add(hand); });
  const belly = new THREE.Mesh(new THREE.CircleGeometry(0.12, 20), new THREE.MeshBasicMaterial({ map: textTex(128, 128, (c) => { c.fillStyle = "#6B4A9E"; c.beginPath(); c.arc(64, 64, 64, 0, 7); c.fill(); c.strokeStyle = "#C9B6F0"; c.lineWidth = 6; c.stroke(); c.fillStyle = "#ffffff"; c.font = `900 90px ${FONT}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("π", 64, 70); }).tex })); belly.position.set(0, 0.74, 0.282); robot.add(belly);
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.22, 6), lam("#2B2140")); ant.position.y = 1.52; robot.add(ant);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshBasicMaterial({ color: "#FFB703" })); tip.position.y = 1.65; robot.add(tip);
  const ringM = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 8, 30), new THREE.MeshBasicMaterial({ color: "#5EE7FF" })); ringM.rotation.x = Math.PI / 2; ringM.position.y = 0.32; robot.add(ringM);
  const bs = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubble.tex, transparent: true, fog: false, depthTest: false, depthWrite: false })); bs.renderOrder = 15; bs.scale.set(1.5, 0.59, 1); bs.position.y = 2.0; robot.add(bs);
  robot.userData.bubble = bs; robot.userData.onSelect = () => { if (state.tour) tourNext(); else if (renderer.xr.isPresenting) toggleMenu(true); else setGuide(guideFor()); };
  [head, fm, body, belly].forEach(m => { m.userData.select = robot; }); robot.userData.pick = [head, body, belly];
}

// ───────── Avatar: düz ekranda köyde bedenli gezinme (3. şahıs ↔ 1. şahıs). VR'da gizli, orada hep 1. şahıs. ─────────
const avatar = new THREE.Group(); avatar.visible = false; scene.add(avatar);
const AV = { pos: new THREE.Vector3(0, 0, 32), yaw: Math.PI, speed: 0, goal: null, onArrive: null, phase: 0, fp: false, keys: new Set(), skip: null, run: false };
const AVP = {};
{
  const skin = lam("#E3B48C"), jacket = lam("#6B4A9E"), pants = lam("#2F3A56"), shoe = lam("#3B2A22"), pack = lam("#FFB703"), scarf = lam("#2A9D8F"), hair = lam("#3B2A20");
  const cap = (r, l, m) => new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 4, 10), m);
  const body = new THREE.Group(); avatar.add(body); AVP.body = body;
  const torso = cap(0.21, 0.36, jacket); torso.position.y = 1.16; torso.scale.z = 0.8; body.add(torso);
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.205, 0.07, 14), lam("#4A3B6B")); belt.position.y = 0.95; belt.scale.z = 0.8; body.add(belt);
  const bag = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.4, 0.16), pack); bag.position.set(0, 1.2, -0.22); body.add(bag);
  const flap = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.14, 0.17), lam("#E09F00")); flap.position.set(0, 1.36, -0.225); body.add(flap);
  const neck = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.045, 8, 16), scarf); neck.rotation.x = Math.PI / 2; neck.position.y = 1.43; body.add(neck);
  const head = new THREE.Group(); head.position.y = 1.66; body.add(head); AVP.head = head;
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.165, 18, 14), skin); head.add(skull);
  const hr = new THREE.Mesh(new THREE.SphereGeometry(0.172, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), hair); hr.rotation.x = -0.25; hr.position.y = 0.01; head.add(hr);
  [-0.06, 0.06].forEach(x => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), lam("#1B1340")); e.position.set(x, 0.0, 0.152); head.add(e); });
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.01, 6, 12, Math.PI), lam("#7A3B2E")); smile.position.set(0, -0.05, 0.155); smile.rotation.z = Math.PI; head.add(smile);
  const limb = (x, y, r, l, m, endM, endR) => { const pv = new THREE.Group(); pv.position.set(x, y, 0); body.add(pv); const c = cap(r, l, m); c.position.y = -l / 2 - r * 0.5; pv.add(c); if (endM) { const e = new THREE.Mesh(endR ? new THREE.SphereGeometry(endR, 10, 8) : new THREE.BoxGeometry(0.13, 0.08, 0.24), endM); e.position.set(0, -l - r * 1.2, endR ? 0 : 0.04); pv.add(e); } return pv; };
  AVP.hipL = limb(-0.1, 0.9, 0.085, 0.58, pants, shoe); AVP.hipR = limb(0.1, 0.9, 0.085, 0.58, pants, shoe);
  AVP.shL = limb(-0.29, 1.38, 0.062, 0.4, jacket, skin, 0.065); AVP.shR = limb(0.29, 1.38, 0.062, 0.4, jacket, skin, 0.065);
  const sh = new THREE.Mesh(new THREE.CircleGeometry(0.42, 16).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#000", transparent: true, opacity: 0.25, depthWrite: false })); sh.position.y = 0.04; avatar.add(sh); window.__avShadow = sh;
}
// ───────── Hazır avatar (künye README'de, CC BY 4.0) + Mixamo hareketleri (durma, yürüme, yavaş koşu); JSON yüklenemezse kodla yapılan yürüyüş devreye girer ─────────
const AVR = { on: false };
{
  const ld = new GLTFLoader(); ld.setMeshoptDecoder(MeshoptDecoder);
  ld.loadAsync("assets/models/avatar.glb").then(g => {
    const o = g.scene; o.updateMatrixWorld(true);
    const bx = new THREE.Box3().setFromObject(o), sz = bx.getSize(new THREE.Vector3()); o.scale.setScalar(1.74 / sz.y); o.updateMatrixWorld(true);
    const b2 = new THREE.Box3().setFromObject(o), c = b2.getCenter(new THREE.Vector3()); o.position.set(-c.x, -b2.min.y, -c.z); o.updateMatrixWorld(true);
    lambertize(o); o.traverse(m => { if (m.isMesh) m.frustumCulled = false; }); // tek avatar: koşarken ayak küreden taşabilir
    const find = n => { let r = null; o.traverse(x => { if (!r && x.isBone && (x.name === n || x.name.startsWith(n + "_"))) r = x; }); return r; };
    const qo = new THREE.Quaternion(); o.getWorldQuaternion(qo); const qoi = qo.clone().invert(), tq = new THREE.Quaternion();
    const prepB = n => { const b = find(n); if (!b) return null; b.getWorldQuaternion(tq); const rel = qoi.clone().multiply(tq).invert(); return { b, rest: b.quaternion.clone(), X: new THREE.Vector3(1, 0, 0).applyQuaternion(rel), Y: new THREE.Vector3(0, 1, 0).applyQuaternion(rel), Z: new THREE.Vector3(0, 0, 1).applyQuaternion(rel) }; };
    const B = {}; ["Spine", "Spine1", "Spine2", "Neck", "Head", "LeftArm", "LeftForeArm", "RightArm", "RightForeArm", "LeftUpLeg", "LeftLeg", "LeftFoot", "RightUpLeg", "RightLeg", "RightFoot", "LeftHand", "RightHand"].forEach(n => (B[n] = prepB(n)));
    if (Object.values(B).some(v => !v)) return; // beklenmeyen iskelet: el yapımı avatar kalsın
    avatar.add(o); AVP.body.visible = false; Object.assign(AVR, { on: true, o, B, baseY: o.position.y });
    // Mixamo hareketleri (durma, yürüme, yavaş koşu): iz adları avatarın kemik adlarına çevrilir, kök kayması atılır
    return fetch("assets/models/avatar_anims.json").then(r => r.json()).then(J => {
      const hips = find("Hips"), rest = hips.position.clone(), ref = J.clips[0].tracks.find(t => t.node === "Hips" && t.prop === "position").vals[1];
      const mixer = new THREE.AnimationMixer(o), act = {};
      J.clips.forEach(c => { const tr = []; c.tracks.forEach(t => { const b = find(t.node); if (!b) return;
        if (t.prop === "position") { const v = []; for (let i = 1; i < t.vals.length; i += 3) v.push(rest.x, rest.y * t.vals[i] / ref, rest.z); tr.push(new THREE.VectorKeyframeTrack(b.name + ".position", t.times, v)); }
        else tr.push(new THREE.QuaternionKeyframeTrack(b.name + ".quaternion", t.times, t.vals)); });
        const a = mixer.clipAction(new THREE.AnimationClip(c.name, c.duration, tr)); a.play(); a.setEffectiveWeight(c.name === "idle" ? 1 : 0); act[c.name] = a; });
      if (act.idle && act.walk && act.run) Object.assign(AVR, { mixer, act });
    });
  }).catch(() => { });
}
const _aq = new THREE.Quaternion();
function poseAvatar(k, ph, t) { // k: 0 durma … 1 yürüme; ph: adım evresi (radyan)
  const { B, o, baseY } = AVR, r = (p, ax, a) => { if (a) p.b.quaternion.multiply(_aq.setFromAxisAngle(p[ax], a)); };
  Object.values(B).forEach(p => p.b.quaternion.copy(p.rest));
  const s = Math.sin(ph), c = Math.cos(ph), br = Math.sin(t * 1.7);
  // kollar A duruşundan aşağı, yürürken bacakların tersine salınır; dirsek hafif bükük
  r(B.LeftArm, "Z", -0.55); r(B.RightArm, "Z", 0.55);
  r(B.LeftArm, "X", s * 0.42 * k); r(B.RightArm, "X", -s * 0.42 * k);
  r(B.LeftForeArm, "X", -0.22 - 0.18 * k * Math.max(0, -s)); r(B.RightForeArm, "X", -0.22 - 0.18 * k * Math.max(0, s));
  // bacaklar: kalça öne-arkaya, diz salınımda bükülür, ayak yere paralel kalmaya çalışır
  r(B.LeftUpLeg, "X", -s * 0.5 * k); r(B.RightUpLeg, "X", s * 0.5 * k);
  const kl = k * (0.08 + 0.75 * Math.max(0, -c)), kr = k * (0.08 + 0.75 * Math.max(0, c));
  r(B.LeftLeg, "X", kl); r(B.RightLeg, "X", kr); r(B.LeftFoot, "X", -kl * 0.45 + s * 0.15 * k); r(B.RightFoot, "X", -kr * 0.45 - s * 0.15 * k);
  // gövde: yürürken hafif öne eğilme ve karşı dönüş, dururken nefes; baş dururken etrafa bakar
  r(B.Spine, "X", -0.06 * k); r(B.Spine1, "Y", s * 0.09 * k); r(B.Spine2, "X", br * 0.018 * (1 - k));
  r(B.Head, "Y", (1 - k) * Math.sin(t * 0.5) * 0.3);
  o.position.y = baseY + (Math.abs(c) - 0.6) * 0.05 * k;
}
const walkMarker = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.42, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#FFB703", transparent: true, opacity: 0.9, depthWrite: false })); walkMarker.visible = false; scene.add(walkMarker);
const avatarMode = () => state.loc.type === "village" && !renderer.xr.isPresenting && state.started && !state.tour;
function facing() { return new THREE.Vector3(Math.sin(AV.yaw), 0, Math.cos(AV.yaw)); }
function placeAvatar(pos, yaw) { AV.pos.set(pos.x, heightAt(pos.x, pos.z), pos.z); AV.yaw = yaw; AV.goal = null; AV.onArrive = null; AV.speed = 0; walkMarker.visible = false; avatar.position.copy(AV.pos); avatar.rotation.y = yaw; }
function followCam(dur = 1.1, side = 0) { // kamerayı avatarın arkasına (ya da yan-arkasına) uçur
  const f = facing(), s = new THREE.Vector3(-f.z, 0, f.x), tgt = AV.pos.clone().add(new THREE.Vector3(0, 1.55, 0));
  if (AV.fp) { setOrbitFP(); flyTo(AV.pos.clone().add(new THREE.Vector3(0, 1.62, 0)), AV.pos.clone().add(new THREE.Vector3(0, 1.55, 0)).addScaledVector(f, 4), dur); return; }
  setOrbitFollow(); flyTo(tgt.clone().addScaledVector(f, side ? -2 : -6.5).addScaledVector(s, side * 5.5).add(new THREE.Vector3(0, side ? 2.4 : 2.2, 0)), tgt, dur);
}
function enterHouse(id) {
  if (!avatarMode() || state.tour) { enterHall(id); return; }
  const d = doorOf(id, 0.3); if (d.distanceTo(AV.pos) > 48) { enterHall(id); return; }
  AV.skip = null; AV.goal = d; AV.onArrive = () => enterHall(id); walkMarker.visible = true; walkMarker.position.set(d.x, heightAt(d.x, d.z) + 0.06, d.z);
}
function walkTo(p) { AV.goal = new THREE.Vector3(p.x, 0, p.z); AV.onArrive = null; walkMarker.visible = true; walkMarker.position.set(p.x, heightAt(p.x, p.z) + 0.06, p.z); }
function toggleFP(on) {
  AV.fp = on === undefined ? !AV.fp : on; updateHUD();
  if (!avatarMode()) return;
  const look = controls.target.clone().sub(camera.position); look.y = 0; if (look.lengthSq() < 1e-6) look.copy(facing()); look.normalize();
  fly = null;
  if (AV.fp) { setOrbitFP(); camera.position.copy(AV.pos).add(new THREE.Vector3(0, 1.62, 0)); controls.target.copy(camera.position).addScaledVector(look, 0.01); }
  else { setOrbitFollow(); const tgt = AV.pos.clone().add(new THREE.Vector3(0, 1.55, 0)); controls.target.copy(tgt); camera.position.copy(tgt).addScaledVector(look, -6.5).add(new THREE.Vector3(0, 2.2, 0)); }
  controls.update();
}
const KEYMAP = { KeyW: "f", ArrowUp: "f", KeyS: "b", ArrowDown: "b", KeyA: "l", ArrowLeft: "l", KeyD: "r", ArrowRight: "r" };
addEventListener("keydown", e => {
  if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (e.code === "KeyV" && avatarMode()) { toggleFP(); return; }
  if (KEYMAP[e.code] && avatarMode()) { AV.keys.add(KEYMAP[e.code]); AV.goal = null; AV.onArrive = null; walkMarker.visible = false; e.preventDefault(); }
  if (e.key === "Shift") AV.run = true;
});
addEventListener("keyup", e => { if (KEYMAP[e.code]) AV.keys.delete(KEYMAP[e.code]); if (e.key === "Shift") AV.run = false; });
addEventListener("blur", () => { AV.keys.clear(); AV.run = false; });
function avatarStep(dt, t) {
  const on = avatarMode(); avatar.visible = on && !AV.fp;
  if (!on) { walkMarker.visible = false; return; }
  const mv = new THREE.Vector3();
  if (AV.keys.size && !fly) {
    const f = controls.target.clone().sub(camera.position); f.y = 0; if (f.lengthSq() < 1e-8) f.copy(facing()); f.normalize(); const r = new THREE.Vector3(-f.z, 0, f.x);
    if (AV.keys.has("f")) mv.add(f); if (AV.keys.has("b")) mv.sub(f); if (AV.keys.has("r")) mv.add(r); if (AV.keys.has("l")) mv.sub(r);
  } else if (AV.goal) {
    const d = new THREE.Vector3(AV.goal.x - AV.pos.x, 0, AV.goal.z - AV.pos.z);
    if (d.length() < 0.35) { const cb = AV.onArrive; AV.goal = null; AV.onArrive = null; walkMarker.visible = false; if (cb) { cb(); return; } } else mv.copy(d);
  }
  const want = mv.lengthSq() > 0 ? (AV.run ? 4.8 : AV.goal ? (mv.length() > 12 ? 5.0 : 3.0) : 2.8) : 0; // yürüme ~3 m/sn, Shift ya da uzak hedef: yavaş koşu
  AV.speed += (want - AV.speed) * Math.min(1, dt * 8);
  if (mv.lengthSq() > 0) {
    mv.normalize(); const step = mv.clone().multiplyScalar(AV.speed * dt), prev = AV.pos.clone();
    AV.pos.add(step);
    // evlere çarpma + kapıdan girme
    HOUSES.forEach(h => {
      const p = h._pos, c = Math.cos(h._ry), s = Math.sin(h._ry), dx = AV.pos.x - p.x, dz = AV.pos.z - p.z;
      const lx = dx * c - dz * s, lz = dx * s + dz * c, ex = HW / 2 + 0.45, ez = HD / 2 + 0.45;
      if (AV.skip === h.id && Math.hypot(lx, lz - HD / 2) > 4) AV.skip = null;
      if (Math.abs(lx) < 0.85 && lz > HD / 2 - 0.2 && lz < HD / 2 + 0.75 && AV.skip !== h.id && !AV.onArrive) { AV.skip = h.id; AV.keys.clear(); enterHall(h.id); return; }
      if (Math.abs(lx) < ex && Math.abs(lz) < ez) { const px = ex - Math.abs(lx), pz = ez - Math.abs(lz); let nlx = lx, nlz = lz; if (px < pz) nlx = Math.sign(lx) * ex; else nlz = Math.sign(lz) * ez; AV.pos.x = p.x + nlx * c + nlz * s; AV.pos.z = p.z - nlx * s + nlz * c; }
    });
    const rw = Math.hypot(AV.pos.x, AV.pos.z); if (rw < 2.0) AV.pos.multiplyScalar(2.0 / rw); if (rw > 95) AV.pos.multiplyScalar(95 / rw);
    const ty = Math.atan2(mv.x, mv.z); let dy = ty - AV.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); AV.yaw += dy * Math.min(1, dt * 10);
    if (AV.goal && prev.distanceTo(AV.pos) < AV.speed * dt * 0.2) { AV.goal = null; AV.onArrive = null; walkMarker.visible = false; } // takıldıysa dur
  }
  AV.pos.y = heightAt(AV.pos.x, AV.pos.z);
  avatar.position.copy(AV.pos); avatar.rotation.y = AV.yaw;
  // yürüme / bekleme animasyonu
  const k = Math.min(1, AV.speed / 3.2); AV.phase += dt * (2.2 + AV.speed * 2.0) * (k > 0.05 ? 1 : 0);
  const sw = Math.sin(AV.phase) * 0.75 * k;
  AVP.hipL.rotation.x = sw; AVP.hipR.rotation.x = -sw; AVP.shL.rotation.x = -sw * 0.85; AVP.shR.rotation.x = sw * 0.85;
  AVP.shL.rotation.z = -0.08 - (1 - k) * 0.04 * Math.sin(t * 1.7); AVP.shR.rotation.z = 0.08 + (1 - k) * 0.04 * Math.sin(t * 1.7);
  AVP.body.position.y = Math.abs(Math.cos(AV.phase)) * 0.05 * k + (1 - k) * Math.sin(t * 2) * 0.008;
  AVP.body.rotation.x = k * 0.08; AVP.head.rotation.y = (1 - k) * Math.sin(t * 0.5) * 0.25;
  if (AVR.mixer) { const v = AV.speed, sm = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); }, km = sm(0.1, 0.9, v), kr = sm(3.6, 5.2, v);
    AVR.act.idle.setEffectiveWeight(1 - km); AVR.act.walk.setEffectiveWeight(km * (1 - kr)); AVR.act.run.setEffectiveWeight(km * kr);
    AVR.act.walk.timeScale = Math.min(2.2, Math.max(0.7, v / 1.6)); AVR.act.run.timeScale = Math.min(2.0, Math.max(0.8, v / 2.85)); AVR.mixer.update(dt); }
  else if (AVR.on) poseAvatar(k, AV.phase, t);
  // kamera takibi
  if (!fly) {
    if (AV.fp) { const look = controls.target.clone().sub(camera.position); camera.position.copy(AV.pos).add(new THREE.Vector3(0, 1.62 + Math.abs(Math.cos(AV.phase)) * 0.03 * k, 0)); controls.target.copy(camera.position).add(look); }
    else { const tgt = AV.pos.clone().add(new THREE.Vector3(0, 1.55, 0)), dlt = tgt.clone().sub(controls.target); camera.position.add(dlt); controls.target.copy(tgt); const gy = heightAt(camera.position.x, camera.position.z) + 0.6; if (camera.position.y < gy) camera.position.y = gy; }
  }
}

// ───────── İÇ MEKÂN (salon ve odalar) ─────────
const interior = new THREE.Group(); interior.visible = false; scene.add(interior);
const shellMat = lam("#F3E9D8");
const shell = new THREE.Mesh(new THREE.BoxGeometry(10, 4.4, 10), shellMat); shell.material.side = THREE.BackSide; shell.position.y = 2.2; interior.add(shell);
const floorTex = textTex(512, 512, (c, w) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#C89F6E" : "#BD9262"; c.fillRect(0, i * w / 8, w, w / 8); c.fillStyle = "#00000018"; c.fillRect((i * 97) % w, i * w / 8, 3, w / 8); } });
floorTex.tex.wrapS = floorTex.tex.wrapT = THREE.RepeatWrapping; floorTex.tex.repeat.set(3, 3);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(9.98, 9.98).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: floorTex.tex })); floor.position.y = 0.005; floor.userData.teleport = true; interior.add(floor);
const lamp = new THREE.PointLight("#fff6e5", 25, 14); lamp.position.set(0, 3.8, 0); interior.add(lamp);
const front = new Panel({ w: 1280, h: 800, worldW: 5.4, name: "front" }); front.mesh.position.set(0, 2.15, -4.96); interior.add(front.mesh);
const left = new Panel({ w: 1024, h: 720, worldW: 4.6, name: "left" }); left.mesh.position.set(-4.96, 2.1, 0); left.mesh.rotation.y = Math.PI / 2; interior.add(left.mesh);
const right = new Panel({ w: 1024, h: 720, worldW: 4.6, name: "right" }); right.mesh.position.set(4.96, 2.1, 0); right.mesh.rotation.y = -Math.PI / 2; interior.add(right.mesh);
const doorsG = new THREE.Group(); interior.add(doorsG);
{ const fm = lam("#3B2F4A");
  [[front, 5.4], [left, 4.6], [right, 4.6]].forEach(([P, w]) => { const f = new THREE.Mesh(new THREE.BoxGeometry(w + 0.24, P.worldH + 0.24, 0.06), fm); f.position.set(0, 0, -0.04); P.mesh.add(f); });
  const sk = lam("#6D4C41"); [[0, -4.97, 10, 0], [0, 4.97, 10, 0], [-4.97, 0, 10, 1], [4.97, 0, 10, 1]].forEach(([x, z, L, r]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(L, 0.18, 0.04), sk); b.position.set(x, 0.09, z); b.rotation.y = r ? Math.PI / 2 : 0; interior.add(b); });
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.6, 0.35, 20, 1, true), new THREE.MeshLambertMaterial({ color: "#FFF3D6", side: THREE.DoubleSide, emissive: "#6b5a30" })); shade.position.y = 3.9; interior.add(shade);
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.4, 6), lam("#2B2140")); cord.position.y = 4.25; interior.add(cord);
}
// Ev içi: köşelerde mobilya (duvarlardaki panel ve kapılar ile ortadaki gezinme alanı boş kalır)
// evin konusuna göre duvar tabloları (art.js); dokular ilk kullanımda üretilir
const ART_CACHE = {}; let picA = null, picB = null, plantHid = null, showPlants = () => {};
function artTex(hid, which) { const k = hid + which; if (!ART_CACHE[k]) ART_CACHE[k] = textTex(384, which === "A" ? 480 : 300, (c, w, h) => drawArt(hid, which, c, w, h, FONT)).tex; return ART_CACHE[k]; }
function setHouseArt(hid) { plantHid = hid; showPlants(); if (!picA) return; picA.material.map = artTex(hid, "A"); picB.material.map = artTex(hid, "B"); picA.material.needsUpdate = picB.material.needsUpdate = true; }
{
  const cozy = new THREE.Group(); interior.add(cozy);
  const T = (x, z, ry = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, 0, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry), ONE);
  const DW = "#6b4a32", LW = "#a8794f";
  // kitaplık (arka duvar, sol)
  { const B = T(-4.0, 4.78);
    [-0.68, 0.68].forEach(x => put("wood", box(0.06, 2.1, 0.34), DW, B, x, 1.05, 0, 0, 0, 0, 1.2)); put("wood", box(1.42, 2.1, 0.03), "#5a3d28", B, 0, 1.05, 0.155, 0, 0, 0, 1.2);
    [0.04, 0.55, 1.05, 1.55, 2.08].forEach(y => put("wood", box(1.36, 0.04, 0.34), DW, B, 0, y, 0, 0, 0, 0, 1.2));
    const R = rng(808), BC = ["#8e3b46", "#2f5d8a", "#d9a441", "#3f7d5c", "#6b4a9e", "#c25b2e", "#e8dcc4"];
    [0.06, 0.57, 1.07, 1.57].forEach(y => { let x = -0.62; while (x < 0.55) { const w = 0.04 + R() * 0.05, h = 0.26 + R() * 0.16; if (R() < 0.12) { x += 0.12; continue; } put("trim", box(w, h, 0.22 + R() * 0.06), BC[(R() * BC.length) | 0], B, x + w / 2, y + 0.02 + h / 2, -0.02, 0, 0, R() < 0.1 ? 0.18 : 0); x += w + 0.008; } });
  }
  // yuvarlak masa ve iki sandalye
  { const B = T(-3.0, 3.6);
    put("wood", new THREE.CylinderGeometry(0.48, 0.48, 0.05, 24), LW, B, 0, 0.74, 0, 0, 0, 0, 1.2); put("wood", new THREE.CylinderGeometry(0.06, 0.08, 0.7, 10), DW, B, 0, 0.37, 0); put("wood", new THREE.CylinderGeometry(0.3, 0.32, 0.04, 16), DW, B, 0, 0.02, 0);
    const CH = [[0, -0.66, 0], [0.66, 0.08, -Math.PI / 2]].map(([cx, cz, r]) => new THREE.Matrix4().compose(new THREE.Vector3(cx, 0, cz), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), r), ONE).premultiply(B));
    const handChair = C => { put("wood", box(0.42, 0.05, 0.42), LW, C, 0, 0.46, 0, 0, 0, 0, 1.2); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([u, v]) => put("wood", box(0.04, 0.46, 0.04), DW, C, u * 0.18, 0.23, v * 0.18));
      put("wood", box(0.42, 0.5, 0.04), LW, C, 0, 0.73, -0.2, 0, 0, 0, 1.2); put("trim", box(0.36, 0.04, 0.36), "#b5473a", C, 0, 0.5, 0.01); };
    propModel("assets/models/chair.glb", cozy, CH, { h: 0.98 }, handChair); // sandalye modeli: sırtlık -z
  }
  // koltuk, yan sehpa, ayaklı lamba (arka sağ köşe)
  { const B = T(3.55, 3.85, -2.4), F = "#2f6f73", F2 = "#3c8a8e";
    const handArm = B => { put("trim", box(0.95, 0.38, 0.85), F, B, 0, 0.29, 0); put("trim", box(0.78, 0.14, 0.7), F2, B, 0, 0.53, 0.06);
      put("trim", box(0.95, 0.62, 0.2), F, B, 0, 0.72, -0.33, -0.12, 0, 0); [-1, 1].forEach(sx => put("trim", box(0.16, 0.28, 0.82), F2, B, sx * 0.4, 0.58, 0.01));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([u, v]) => put("wood", box(0.06, 0.1, 0.06), DW, B, u * 0.4, 0.05, v * 0.36)); put("trim", box(0.32, 0.26, 0.1), "#f2c14e", B, 0.12, 0.72, -0.2, -0.2, 0.3, 0); };
    propModel("assets/models/armchair.glb", cozy, [B], { h: 0.95 }, handArm); // koltuk modeli: sırtlık -z
    const S = T(2.95, 4.45); put("wood", new THREE.CylinderGeometry(0.24, 0.24, 0.04, 18), LW, S, 0, 0.56, 0); put("wood", new THREE.CylinderGeometry(0.03, 0.03, 0.54, 8), DW, S, 0, 0.27, 0); put("wood", new THREE.CylinderGeometry(0.16, 0.18, 0.03, 14), DW, S, 0, 0.015, 0);
    put("trim", box(0.16, 0.05, 0.22), "#8e3b46", S, 0, 0.6, 0); put("trim", box(0.15, 0.04, 0.21), "#2f5d8a", S, 0.01, 0.645, 0, 0, 0.3, 0);
    const L2 = T(4.5, 4.5); put("trim", new THREE.CylinderGeometry(0.16, 0.2, 0.04, 16), "#2b2b2e", L2, 0, 0.02, 0); put("trim", new THREE.CylinderGeometry(0.018, 0.018, 1.6, 8), "#2b2b2e", L2, 0, 0.82, 0); put("glass", new THREE.CylinderGeometry(0.16, 0.26, 0.3, 18, 1, true), "#fff1cf", L2, 0, 1.72, 0);
  }
  // saksı bitkileri (ön köşeler)
  const plant = (x, z, h, seed) => { const B = T(x, z), R = rng(seed); put("trim", new THREE.CylinderGeometry(0.22, 0.16, 0.38, 14), "#b5623d", B, 0, 0.19, 0); put("trim", new THREE.CylinderGeometry(0.2, 0.2, 0.02, 14), "#4a3526", B, 0, 0.37, 0);
    for (let k = 0; k < 22; k++) { const a = R() * 6.283, up = 0.35 + R() * 0.9, g = FLORA.leaf.clone().scale(2.4, 2.4 + R() * 1.6, 2.4); g.rotateX(-0.25 - R() * 0.9); g.rotateY(a); put("flora", g, R() < 0.5 ? "#3f7d32" : "#5b9e45", B, Math.cos(a) * 0.05, 0.35 + up * (h - 0.4) * 0.6, Math.sin(a) * 0.05); } };
  // saksı çiçekleri: kullanıcının 5 modeli; her evde farklı üçlü (iki köşe + masa), odalarda da o evin çiçekleri. Hepsi yüklenene dek el yapımı saksılar görünür
  flushBuckets(cozy); const handPlants = new THREE.Group(); cozy.add(handPlants);
  plant(4.3, -4.35, 1.5, 11); plant(-4.4, -4.4, 1.1, 12);
  { const B = T(-3.0, 3.6); put("trim", new THREE.CylinderGeometry(0.1, 0.07, 0.12, 12), "#f2ede4", B, 0.12, 0.83, -0.05); put("trim", new THREE.SphereGeometry(0.07, 10, 8), "#5c9a4a", B, 0.12, 0.93, -0.05); }
  flushBuckets(handPlants);
  const PN = ["armeria", "purple", "flower", "pot", "vase"], PH = { armeria: [1.0, 0.42], purple: [1.1, 0.45], flower: [1.4, 0.5], pot: [0.75, 0.36], vase: [1.15, 0.5] }; // [yerde, masada] boy (m)
  const PSLOT = [[4.3, 0, -4.35, 0], [-4.4, 0, -4.4, 0], [-2.88, 0.765, 3.55, 1]], PSET = PSLOT.map(() => []), PCOMB = []; // 5 modelden 10 farklı üçlü: 11 evde yalnız bir tekrar
  for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) for (let c = b + 1; c < 5; c++) PCOMB.push([a, b, c]); let pOK = 0, pFail = false;
  showPlants = () => { const hi = Math.max(0, HOUSES.findIndex(x => x.id === plantHid)), ready = pOK === PN.length && !pFail; handPlants.visible = !ready;
    const trio = PCOMB[hi % PCOMB.length]; PSET.forEach((set, si) => set.forEach((k, mi) => (k.visible = ready && mi === trio[(si + hi) % 3]))); };
  PN.forEach((n, mi) => propTemplate(`assets/models/plant_${n}.glb`, { h: 1 }).then(Tp => {
    PSLOT.forEach(([x, y, z, kind], si) => { const k = Tp.clone(); k.name = "plant_" + n; k.scale.setScalar(PH[n][kind]); k.position.set(x, y, z); k.rotation.y = mi * 1.3 + si * 2.1; k.visible = false; k.updateMatrix(); k.traverse(x => (x.matrixAutoUpdate = false)); cozy.add(k); PSET[si][mi] = k; });
    pOK++; showPlants();
  }, e => { console.warn("saksı yüklenemedi", n, e && e.message); pFail = true; showPlants(); }));
  // halı
  const rugT = textTex(512, 360, (c, w, h) => { c.fillStyle = "#8e3b46"; rr(c, 0, 0, w, h, 30); c.fill(); c.strokeStyle = "#e8c07d"; c.lineWidth = 10; rr(c, 22, 22, w - 44, h - 44, 22); c.stroke(); c.lineWidth = 4; rr(c, 44, 44, w - 88, h - 88, 16); c.stroke(); c.fillStyle = "#2f5d8a"; for (let i = 0; i < 6; i++) { const x = 100 + i * 62; c.beginPath(); c.moveTo(x, h / 2 - 34); c.lineTo(x + 26, h / 2); c.lineTo(x, h / 2 + 34); c.lineTo(x - 26, h / 2); c.closePath(); c.fill(); } c.fillStyle = "#e8c07d"; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(100 + i * 62, h / 2, 7, 0, 7); c.fill(); } });
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.95).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: rugT.tex, transparent: true })); rug.position.set(0, 0.012, 1.0); cozy.add(rug);
  // ön duvarda pencere (perdeli) ve tablo
  { const B = new THREE.Matrix4().makeTranslation(3.9, 0, -4.93);
    const sky = textTex(256, 320, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#7fb8e6"); g.addColorStop(0.65, "#cfe8f5"); g.addColorStop(0.66, "#7fae5a"); g.addColorStop(1, "#5b8f43"); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = "#fff"; [[60, 70, 30], [90, 60, 26], [180, 110, 22]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }); c.fillStyle = "#3f7a3a"; for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(20 + i * 38, 214, 22, 0, 7); c.fill(); } });
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.25), new THREE.MeshBasicMaterial({ map: sky.tex })); gl.position.set(3.9, 2.35, -4.94); cozy.add(gl);
    put("trim", box(1.16, 0.08, 0.08), "#f2ede4", B, 0, 1.72, 0.03); put("trim", box(1.16, 0.08, 0.14), "#f2ede4", B, 0, 2.98, 0.03); [-0.56, 0.56].forEach(x => put("trim", box(0.08, 1.34, 0.08), "#f2ede4", B, x, 2.35, 0.03)); put("trim", box(0.05, 1.25, 0.05), "#f2ede4", B, 0, 2.35, 0.04); put("trim", box(1.0, 0.05, 0.05), "#f2ede4", B, 0, 2.45, 0.04);
    put("trim", box(1.4, 0.14, 0.22), "#e6d5bf", B, 0, 1.66, 0.1); put("trim", new THREE.CylinderGeometry(0.02, 0.02, 1.7, 8).rotateZ(Math.PI / 2), "#6b4a32", B, 0, 3.12, 0.14);
    [-1, 1].forEach(sx => { for (let k = 0; k < 4; k++) put("trim", box(0.09, 1.55, 0.05), k % 2 ? "#b8d4c9" : "#a4c6ba", B, sx * (0.6 + k * 0.07), 2.32, 0.12 + (k % 2) * 0.03); });
  }
  { picA = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.0), new THREE.MeshLambertMaterial({ map: artTex("oruntu", "A") })); const pic = picA; pic.position.set(-3.9, 2.5, -4.92); cozy.add(pic);
    const B = new THREE.Matrix4().makeTranslation(-3.9, 2.5, -4.95); put("wood", box(0.92, 0.06, 0.05), DW, B, 0, 0.53, 0); put("wood", box(0.92, 0.06, 0.05), DW, B, 0, -0.53, 0); [-1, 1].forEach(sx => put("wood", box(0.06, 1.12, 0.05), DW, B, sx * 0.43, 0, 0)); }
  // arka duvarda küçük tablo (koltuğun üstü)
  { picB = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.55), new THREE.MeshLambertMaterial({ map: artTex("olcme", "B") })); const p2 = picB; p2.position.set(3.75, 2.55, 4.92); p2.rotation.y = Math.PI; cozy.add(p2);
    const B = new THREE.Matrix4().makeTranslation(3.75, 2.55, 4.95); put("wood", box(0.82, 0.06, 0.05), DW, B, 0, 0.3, 0); put("wood", box(0.82, 0.06, 0.05), DW, B, 0, -0.3, 0); [-1, 1].forEach(sx => put("wood", box(0.06, 0.66, 0.05), DW, B, sx * 0.38, 0, 0)); }
  flushBuckets(cozy);
}
let currentSim = null, currentProp = null;

function makeDoor(label, color, star, onSelect) {
  const g = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.9, 0.12), lam("#5D4037")); frame.position.y = 1.45; g.add(frame);
  const d = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.65, 0.1), lam(color)); d.position.set(0, 1.33, 0.06); g.add(d);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), lam("#FFD166")); knob.position.set(0.6, 1.3, 0.14); g.add(knob);
  const lt = textTex(768, 300, (c, w, h) => { c.fillStyle = "#2B2140"; rr(c, 4, 4, w - 8, h - 8, 30); c.fill(); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; let s = 62; c.font = `900 ${s}px ${FONT}`; const lines = wrapLines(c, (star ? "★ " : "") + label(), w - 60).slice(0, 3); lines.forEach((ln, i) => c.fillText(ln, w / 2, h / 2 + (i - (lines.length - 1) / 2) * 70)); });
  const lp = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.9), new THREE.MeshBasicMaterial({ map: lt.tex, alphaTest: 0.5 })); lp.position.set(0, 3.45, 0.08); g.add(lp);
  [frame, d, knob, lp].forEach(m => { m.userData.onSelect = onSelect; });
  g.userData.items = [frame, d, lp]; g.userData.label = lt;
  return g;
}
function clearDoors() {
  doorsG.children.slice().forEach(g => { const l = g.userData.label; const i = LABELS.indexOf(l); if (i >= 0) LABELS.splice(i, 1); l.tex.dispose(); g.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); doorsG.remove(g); });
}
function placeDoor(g, wall, offset) {
  if (wall === "left") { g.position.set(-4.93, 0, offset); g.rotation.y = Math.PI / 2; }
  if (wall === "right") { g.position.set(4.93, 0, offset); g.rotation.y = -Math.PI / 2; }
  if (wall === "back") { g.position.set(offset, 0, 4.93); g.rotation.y = Math.PI; }
  doorsG.add(g);
}

// Duvar görünümleri
const SRC = { belge: ["#2A9D8F", { tr: "Belge", en: "Document" }], gorus: ["#457B9D", { tr: "Tarihçilerin görüşü", en: "Historians' view" }], efsane: ["#B5838D", { tr: "Efsane", en: "Legend" }], anlati: ["#E09F3E", { tr: "Anlatı", en: "Account" }], bilinmiyor: ["#6C757D", { tr: "Bilinmiyor", en: "Unknown" }] };
function hallView(h) {
  return {
    draw(ui) {
      ui.bg("#FFF8EC", h.roof); ui.header(tx(h.name), h.roof, U("hallTitle"));
      const dh = ui.text(tx(h.desc), 40, 112, { size: 30, maxW: 1200, color: "#2B2140", maxLines: 2 });
      const n = h.rooms.length, top = 112 + dh + 18, rowH = Math.min(108, (735 - top) / Math.max(1, n) - 12);
      if (!n) { ui.rect(40, top + 20, 1200, 220, { fill: "#fff", stroke: "#E6DCCB", r: 22 }); ui.text(U("soon"), 640, top + 130, { size: 38, weight: 900, align: "center", baseline: "middle", maxW: 1100, color: "#6b5f80" }); }
      h.rooms.forEach((r, i) => {
        const y = top + i * (rowH + 12);
        ui.button(40, y, 1200, rowH, "", () => enterRoom(r.id), { fill: r.full ? h.roof : "#8C7BA5" });
        ui.text((r.full ? "★ " : "") + tx(r.name), 80, y + rowH / 2, { size: Math.min(36, rowH * 0.4), baseline: "middle", color: "#fff", weight: 900, maxW: 880, maxLines: 1 });
        ui.text((state.stamps.has(r.id) ? "✔ " : "") + (r.full ? U("full") : U("short")), 1210, y + rowH / 2, { size: 24, baseline: "middle", align: "right", color: "#fff" });
      });
      ui.text(state.gazeMode ? U("gazeHelp") : U("vrHelp"), 40, 762, { size: 21, color: "#6b5f80", maxW: 1200, maxLines: 1 });
    }
  };
}
function infoView(h, r) {
  let tab = "history", page = 0;
  return {
    draw(ui) {
      ui.bg("#FFF8EC", h.roof); ui.header(tx(r.name), h.roof, r.full ? "★" : "");
      const ih = ui.text(tx(r.intro), 36, 108, { size: 26, maxW: 950, color: "#2B2140", weight: 800, maxLines: 4 });
      const ty = Math.max(230, 108 + ih + 12);
      [["history", U("history")], ["origin", U("origin")], ["daily", U("daily")]].forEach(([k, lab], i) => ui.button(36 + i * 322, ty, 308, 60, lab, () => { tab = k; page = 0; }, { active: tab === k, fill: h.roof, size: 24 }));
      const boxB = r.link || r.ggb ? 610 : 690, y0 = ty + 74;
      ui.rect(36, y0, 952, boxB - y0, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
      const val = r[tab];
      if (Array.isArray(val)) { // kaynak etiketli tarihçe, sayfalı
        const size = 25, lh = size * 1.3; let y = y0 + 18, i = page;
        for (; i < val.length; i++) {
          const it = val[i], [col, lab] = SRC[it.src] || SRC.bilinmiyor; ui.font(size, 700);
          const lines = ui.wrap(tx(it.text), 900), need = 34 + lines.length * lh + 12;
          if (y + need > boxB - 60 && i > page) break;
          ui.font(20, 900); const bw = ui.c.measureText(tx(lab)).width + 28;
          ui.rect(56, y, bw, 30, { fill: col, r: 15 }); ui.text(tx(lab), 56 + 14, y + 4, { size: 20, weight: 900, color: "#fff" });
          y += 36 + ui.text(tx(it.text), 56, y + 36, { size, maxW: 900, weight: 700, maxLines: Math.max(1, Math.floor((boxB - 70 - y) / lh)) }) + 14;
        }
        if (i < val.length || page > 0) ui.button(780, boxB - 58, 190, 46, i < val.length ? U("more") + " ▸" : "↺ " + U("restartQ"), () => { page = i < val.length ? i : 0; }, { fill: "#6B4A9E", size: 22 });
      } else ui.text(tx(val), 60, y0 + 20, { size: 30, maxW: 905, color: "#2B2140", weight: 700, maxLines: Math.floor((boxB - 10 - y0 - 20) / 39) });
      const G = r.ggb || [], gw = G.length ? (r.link ? 470 : 952) : 0;
      const gn = Math.min(3, G.length), gbw = gn ? (gw - (gn - 1) * 10) / gn : 0; G.slice(0, 3).forEach((g, i) => { const ask = renderer.xr.isPresenting && ggbAsk === g.id && performance.now() - ggbAskT < 5000; ui.button(36 + i * (gbw + 10), 625, gbw, 70, ask ? U("ggbSure") : gn > 1 ? (renderer.xr.isPresenting ? "🥽 " : "▶ ") + tx(g.title) : (renderer.xr.isPresenting ? U("ggbVR") : U("ggbOpen")) + " · " + tx(g.title), () => { if (renderer.xr.isPresenting && !ask) { ggbAsk = g.id; ggbAskT = performance.now(); left.dirty = true; setTimeout(() => (left.dirty = true), 5100); return; } ggbAsk = null; openGGB(g); }, { fill: ask ? "#C0392B" : "#6B4A9E", size: 22 }); }); // VR'da iki basış: oturum yanlışlıkla kapanmasın
      if (r.link) {
        const lx = G.length ? 518 : 36, lw = G.length ? 470 : 952;
        if (renderer.xr.isPresenting) ui.text(U("originalVr") + r.link.replace("https://", ""), lx, 640, { size: 20, color: "#6b5f80", maxW: lw });
        else ui.button(lx, 625, lw, 70, G.length ? U("openOriginalShort") : U("openOriginal"), () => window.open(r.link, "_blank", "noopener"), { fill: "#2A9D8F", size: 24 });
      }
    }
  };
}
function socraticView(h, r) {
  let tab = "q", i = 0, hint = false, ans = false, vote = null; const Q = r.socratic || [];
  const tabs = [["q", U("socraticShort")]].concat(r.trial ? [["trial", U("trial")]] : [], r.level ? [["level", U("levels")]] : []);
  return {
    draw(ui) {
      const VER = { dogru: ["#2A9D8F", U("vTrue")], yanlis: ["#E63946", U("vFalse")], bilinmiyor: ["#6C757D", U("vUnknown")] };
      ui.bg("#FFF8EC", h.roof); ui.header(tab === "q" ? U("socratic") : tab === "trial" ? U("trialTitle") : U("levels"), h.roof, tab === "q" && Q.length ? `${i + 1}/${Q.length}` : "");
      let y = 108;
      if (tabs.length > 1) { const tw = (952 - (tabs.length - 1) * 12) / tabs.length; tabs.forEach(([k], j) => ui.button(36 + j * (tw + 12), y, tw, 56, (k === "q" ? U("socraticShort") : k === "trial" ? "⚖ " + U("trial") : "🎓 " + U("levels")), () => { tab = k; }, { active: tab === k, fill: h.roof, size: 24 })); y += 72; }
      if (tab === "q") {
        if (!Q.length) return;
        const q = Q[i];
        y += ui.text(tx(q.q), 36, y, { size: 33, maxW: 950, weight: 900, maxLines: 4 }) + 16;
        ui.button(36, y, 300, 62, U("hint"), () => { hint = true; }, { active: hint, fill: "#E9C46A", color: "#2B2140", size: 25 });
        ui.button(350, y, 320, 62, U("answer"), () => { ans = true; hint = true; }, { active: ans, fill: h.roof, size: 25 });
        ui.button(684, y, 304, 62, i < Q.length - 1 ? U("nextQ") : U("restartQ"), () => { i = (i + 1) % Q.length; hint = ans = false; }, { fill: "#6B4A9E", size: 25 });
        y += 80;
        if (hint) { ui.rect(36, y, 952, 110, { fill: "#FFF1C1", r: 16 }); ui.text("💡 " + tx(q.h), 56, y + 14, { size: 26, maxW: 910, maxLines: 3 }); y += 124; }
        if (ans) { const hh = Math.min(705 - y, 240); ui.rect(36, y, 952, hh, { fill: "#E3F4EF", r: 16 }); ui.text(tx(q.a), 56, y + 14, { size: 27, maxW: 910, weight: 800, maxLines: Math.floor((hh - 20) / 35) }); }
      } else if (tab === "trial") {
        const T = r.trial;
        ui.text(U("trialAsk"), 36, y, { size: 24, color: "#6b5f80", weight: 800 }); y += 38;
        ui.rect(36, y, 952, 150, { fill: "#fff", stroke: h.roof, r: 18, lw: 4 }); ui.text("“" + tx(T.claim) + "”", 512, y + 75, { size: 31, weight: 900, align: "center", baseline: "middle", maxW: 900, maxLines: 3 }); y += 168;
        ["dogru", "yanlis", "bilinmiyor"].forEach((k, j) => ui.button(36 + j * 322, y, 308, 64, VER[k][1], () => { vote = k; sfx(k === T.verdict ? "ok" : "no"); }, { fill: vote === k ? VER[k][0] : "#8C7BA5", active: vote === k, size: 26 }));
        y += 82;
        if (vote) { const ok = vote === T.verdict, hh = 705 - y; ui.rect(36, y, 952, hh, { fill: ok ? "#E3F4EF" : "#FDE8E8", r: 16 }); ui.text((ok ? "✔ " : "✘ ") + U("verdict") + ": " + VER[T.verdict][1], 56, y + 14, { size: 28, weight: 900, color: VER[T.verdict][0] }); ui.text(tx(T.why), 56, y + 56, { size: 26, maxW: 910, weight: 700, maxLines: Math.floor((hh - 66) / 34) }); }
      } else {
        const Lv = r.level, hh = (705 - y - 14) / 2; [["ortaokul", "🏫 " + U("lvlSchool"), "#2A9D8F"], ["bilsem", "🚀 " + U("lvlBilsem"), "#6B4A9E"]].forEach(([k, lab, col]) => { ui.rect(36, y, 952, hh, { fill: "#fff", stroke: col, r: 18, lw: 4 }); ui.text(lab, 58, y + 14, { size: 26, weight: 900, color: col }); ui.text(tx(Lv[k]), 58, y + 52, { size: 25, maxW: 905, weight: 700, maxLines: Math.floor((hh - 60) / 32.5) }); y += hh + 14; });
      }
    }
  };
}

// ───────── Gezinme ─────────
function clearInterior() {
  clearDoors(); state.zoomProp = false;
  if (currentProp) { interior.remove(currentProp); currentProp.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); currentProp = null; }
  currentSim = null; interactive.interior = [];
}
function setWorld(inside) {
  village.visible = !inside; interior.visible = inside;
  scene.fog = inside ? null : villageFog; scene.background = inside ? new THREE.Color("#2B2140") : SKY;
  hemi.groundColor.set(inside ? "#D8C7A8" : "#6f8f52"); applyQuality(inside);
  if (!inside && !renderer.xr.isPresenting) setOrbitVillage(); // oda kamera ayarları köyde kalmasın (bej ekran hatası)
}
function enterHall(hid) {
  fade(() => {
    const h = HOUSES.find(x => x.id === hid); clearInterior(); setWorld(true);
    state.loc = { type: "hall", house: hid }; setHouseArt(hid);
    shellMat.color.set(h.color).lerp(new THREE.Color("#ffffff"), 0.55);
    front.setView(hallView(h)); left.mesh.visible = right.mesh.visible = false;
    h.rooms.forEach((r, i) => placeDoor(makeDoor(() => tx(r.name), h.roof, r.full, () => enterRoom(r.id)), i < 3 ? "left" : "right", [-3, 0, 3][i % 3]));
    placeDoor(makeDoor(() => U("toVillage"), "#6D4C41", false, () => toVillage(hid)), "back", 0);
    interactive.interior = [front.mesh, floor, ...doorsG.children.flatMap(g => g.userData.items)];
    robot.position.set(-2.8, 0, -3); robot.rotation.y = 0.4;
    placeUser(new THREE.Vector3(0, 0, 1), 0);
    if (!renderer.xr.isPresenting) focusWall("front", 3.8);
    setGuide(tx(GUIDE.hall)); updateHUD();
  });
}
function enterRoom(rid, then) {
  fade(() => {
    const { house: h, room: r } = ROOMS[rid]; clearInterior(); setWorld(true);
    state.loc = { type: "room", house: h.id, room: rid }; setHouseArt(h.id);
    state.visited.add(rid); store.set("visited", [...state.visited]);
    shellMat.color.set(h.color).lerp(new THREE.Color("#ffffff"), 0.6);
    const sim = makeSim(r.sim, { lang: L, color: h.roof, award: () => award(rid), redraw: () => (front.dirty = true), subtitle: () => (r.full ? "★" : "") });
    currentSim = sim; front.setView(sim);
    left.setView(infoView(h, r)); right.setView(socraticView(h, r)); left.mesh.visible = right.mesh.visible = true;
    if (sim.prop) { currentProp = sim.prop; currentProp.position.set(...(sim.propPos || [0, 0, -2.5])); interior.add(currentProp); }
    placeDoor(makeDoor(() => U("toHall"), h.roof, false, () => enterHall(h.id)), "back", -1.6);
    placeDoor(makeDoor(() => U("toVillage"), "#6D4C41", false, () => toVillage(h.id)), "back", 1.6);
    interactive.interior = [front.mesh, left.mesh, right.mesh, floor, ...doorsG.children.flatMap(g => g.userData.items)];
    // cisim yeniden kurulabildiği için prop ağları her ışında targets() içinde taze toplanır
    robot.position.set(-3.4, 0, -2.6); robot.rotation.y = 0.6;
    placeUser(new THREE.Vector3(0, 0, sim.prop ? (state.gazeMode ? -0.4 : 0.4) : (state.gazeMode ? -1.4 : 0)), 0);
    if (!renderer.xr.isPresenting) focusWall("front", sim.prop ? 5.6 : 0);
    setGuide(tx(r.intro)); updateHUD(); if (then) then();
    if (!renderer.xr.isPresenting && innerHeight > innerWidth && innerWidth < 700 && !state.rotHint) { state.rotHint = true; setTimeout(() => toast(L() === "tr" ? "📱↻ Paneli daha büyük görmek için telefonu yan çevir." : "📱↻ Turn your phone sideways to see the panel larger."), 900); }
  });
}
function toVillage(fromHouse, then) {
  fade(() => {
    clearInterior(); setWorld(false); state.loc = { type: "village" };
    let pos = new THREE.Vector3(0, 0, 30), yaw = 0;
    if (fromHouse) { const p = posOf(fromHouse); pos = doorOf(fromHouse, 2.6); yaw = Math.atan2(p.x, p.z); }
    placeUser(pos, yaw);
    if (!renderer.xr.isPresenting) {
      if (fromHouse) { const p = posOf(fromHouse); placeAvatar(pos, Math.atan2(-p.x, -p.z)); AV.skip = fromHouse; }
      if (avatarMode()) followCam(1.1, fromHouse ? 1 : 0);
      else if (fromHouse) { const p = posOf(fromHouse); flyTo(p.clone().multiplyScalar(0.25).add(new THREE.Vector3(0, 9, 0)).add(p.clone().normalize().multiplyScalar(-10)), p.clone().multiplyScalar(0.6)); }
      else villageCam();
    }
    setGuide(tx(GUIDE.village)); updateHUD(); flatBack(); if (then) then();
  });
}
let eyeOff = 0;
function placeUser(pos, yaw) { // VR'da oyuncunun BAŞINI hedef noktaya ve yöne getir
  if (!renderer.xr.isPresenting) return;
  const e = new THREE.Euler().setFromQuaternion(camera.quaternion, "YXZ");
  const ry = yaw - e.y; dolly.rotation.set(0, ry, 0);
  const off = new THREE.Vector3(camera.position.x, 0, camera.position.z).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry);
  dolly.position.set(pos.x - off.x, (state.loc.type === "village" ? heightAt(pos.x, pos.z) : 0) + eyeOff, pos.z - off.z);
}
function flatBack() { if (!renderer.xr.isPresenting) showFlat(); }

// Düz ekran kamerası
let fly = null;
function setOrbitFollow() { controls.enableZoom = true; controls.enablePan = false; controls.minDistance = 2.5; controls.maxDistance = 18; controls.maxPolarAngle = 1.5; controls.minPolarAngle = 0.2; controls.rotateSpeed = 0.8; }
function setOrbitFP() { controls.enableZoom = false; controls.enablePan = false; controls.minDistance = controls.maxDistance = 0.01; controls.minPolarAngle = 0.35; controls.maxPolarAngle = 2.7; controls.rotateSpeed = -0.35; }
function setOrbitVillage() { if (avatarMode()) { if (AV.fp) setOrbitFP(); else setOrbitFollow(); return; } controls.enableZoom = true; controls.enablePan = true; controls.minDistance = 5; controls.maxDistance = 120; controls.maxPolarAngle = 1.45; controls.minPolarAngle = 0.1; controls.rotateSpeed = 0.8; controls.screenSpacePanning = false; }
function setOrbitRoom() { controls.enableZoom = false; controls.enablePan = false; controls.minDistance = controls.maxDistance = 0.01; controls.minPolarAngle = 0.6; controls.maxPolarAngle = 2.4; controls.rotateSpeed = -0.35; }
function villageCam() { if (avatarMode()) { followCam(); return; } setOrbitVillage(); flyTo(new THREE.Vector3(0, 21, 27), new THREE.Vector3(0, 1, -6)); }
function flyTo(pos, target, dur = 1.2) { fly = { p0: camera.position.clone(), t0: controls.target.clone(), p1: pos, t1: target, k: 0, dur }; }
const WALLS = {
  front: { c: new THREE.Vector3(0, 2.15, -4.96), n: new THREE.Vector3(0, 0, 1), w: 5.4, h: 3.375 },
  left: { c: new THREE.Vector3(-4.96, 2.1, 0), n: new THREE.Vector3(1, 0, 0), w: 4.6, h: 3.23 },
  right: { c: new THREE.Vector3(4.96, 2.1, 0), n: new THREE.Vector3(-1, 0, 0), w: 4.6, h: 3.23 },
  back: { c: new THREE.Vector3(0, 2.1, 4.96), n: new THREE.Vector3(0, 0, -1), w: 6.4, h: 4.2 }
};
function focusWall(name, minD = 0) {
  if (renderer.xr.isPresenting || state.loc.type === "village") return;
  const W = WALLS[name], vf = camera.fov * Math.PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
  const H = innerHeight, top = 72, bot = innerWidth < 640 ? 150 : 140, frac = Math.max(0.4, (H - top - bot) / H);
  let d = Math.max(W.w / 2 / (Math.tan(hf / 2) * 0.97), W.h / 2 / (Math.tan(vf / 2) * frac)); d = Math.min(Math.max(d, minD), 9.6);
  setOrbitRoom(); fly = null;
  const shift = ((bot - top) / 2 / H) * 2 * d * Math.tan(vf / 2);
  camera.position.copy(W.c).addScaledVector(W.n, d); camera.position.y = W.c.y - shift;
  controls.target.copy(camera.position).addScaledVector(W.n, -0.01);
  controls.update(); state.wall = name; showFlat();
}
// Telefonda okunabilirlik: aktif duvar panelini 2B olarak büyüt (aynı kanvas, aynı dokunma mantığı)
let flatOn = matchMedia("(pointer:coarse)").matches || innerWidth < 900;
function showFlat() {
  const sheet = $("#flat"), box = $("#flatBox"); box.innerHTML = "";
  const inside = state.loc.type !== "village" && !renderer.xr.isPresenting && !state.tour;
  let P = null;
  sheet.classList.toggle("hall", state.loc.type === "hall");
  document.querySelectorAll("#flatBar [data-w], #walls [data-w]").forEach(b => b.classList.toggle("p", b.dataset.w === (state.wall || "front")));
  if (inside && flatOn) { const w = state.wall || "front"; P = state.loc.type === "hall" ? (w === "front" ? front : null) : ({ front, left, right })[w] || null; if (P === front && currentProp && !state.zoomProp) P = null; }
  sheet.classList.toggle("on", !!P); $("#bZoom").classList.toggle("p", flatOn);
  if (!P) return;
  const cv = P.canvas; box.appendChild(cv);
  const fit = () => { const bw = box.clientWidth, bh = box.clientHeight, k = Math.min(bw / P.w, bh / P.h); cv.style.width = P.w * k + "px"; cv.style.height = P.h * k + "px"; };
  fit(); sheet._fit = fit;
  const uv = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width, y: 1 - (e.clientY - r.top) / r.height }; };
  cv.onpointerdown = e => { if (P.pointer("down", uv(e))) cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = e => { if (P.capture) P.pointer("move", uv(e)); else if (e.pointerType === "mouse") P.hoverAt(uv(e)); };
  cv.onpointerup = e => { P.pointer("up", uv(e)); };
}

// GeoGebra: yalnızca resmî gömme adresi. VR içinde web sayfası çizilemediği için önce VR oturumu kapanır.
let ggbPending = null, ggbAsk = null, ggbAskT = 0;
function openGGB(g) {
  if (renderer.xr.isPresenting) { ggbPending = g; const s = renderer.xr.getSession(); if (s) s.end(); return; }
  const f = $("#ggbFrame"), w = Math.min(1600, innerWidth), hh = Math.max(400, innerHeight - 56);
  f.src = `https://www.geogebra.org/material/iframe/id/${g.id}/width/${w}/height/${hh}/border/888888/sfsb/true/smb/false/stb/false/stbh/false/ai/false/asb/false/sri/true/rc/false/ld/false/sdz/true/ctl/false`;
  $("#ggbTitle").textContent = tx(g.title); $("#ggb").classList.add("on");
}
$("#rotOk").onclick = () => $("#rot").classList.add("off");
$("#ggbClose").onclick = () => { $("#ggb").classList.remove("on"); $("#ggbFrame").src = "about:blank"; };
// ───────── Damgalar ─────────
function award(rid) {
  if (state.tour) return; // turdaki gösterimler damga vermez
  if (!FULL.includes(rid) || state.stamps.has(rid)) return;
  state.stamps.add(rid); store.set("stamps", [...state.stamps]); sfx("stamp");
  const all = FULL.every(id => state.stamps.has(id));
  setGuide(all ? tx(GUIDE.badge) : tx(GUIDE.stamp) + " " + tx(ROOMS[rid].room.name));
  toast((all ? "🏅 " : "🟣 ") + U("stampGot") + tx(ROOMS[rid].room.name));
  if (all) { showBadge(); if (renderer.xr.isPresenting) { menuMode = "passport"; toggleMenu(true); } }
  updateHUD();
}

let confirmKey = null, confirmT = 0;
// çıkış ve sıfırlama bakışla yanlışlıkla tetiklenmesin: iki basış ister
function askConfirm(k, fn) { if (confirmKey === k && performance.now() - confirmT < 5000) { confirmKey = null; fn(); } else { confirmKey = k; confirmT = performance.now(); setTimeout(() => { if (confirmKey === k && performance.now() - confirmT >= 4900) { confirmKey = null; menu.dirty = true; } }, 5000); } menu.dirty = true; }
function resetVisitor() {
  SFX.on = true; store.set("sfx", true);
  state.stamps.clear(); state.visited.clear(); store.set("stamps", []); store.set("visited", []);
  toast(U("newVisitorDone")); updateHUD(); buildHtmlMenu(); front.dirty = true; stopTour(); if (state.loc.type !== "village") toVillage();
}
// ───────── Rehber metni ve sesli anlatım ─────────
function guideFor() { return tx(state.loc.type === "village" ? GUIDE.village : state.loc.type === "hall" ? GUIDE.hall : GUIDE.room); }
function setGuide(text) {
  state.guide = text; state.guideAt = performance.now(); bubble.redraw();
  const g = $("#guideText"); if (g) g.textContent = text;
  speak(text);
}
let ambCheck = 0, ambWant = false;
let speakKeep = null, speechStarted = false, speechEverWorked = false, speechRetry = false, speechNotice = false;
// Sesli anlatım: varsa önceden kaydedilmiş ses dosyası (assets/voice/<dil>/<özet>.mp3, liste index.json), yoksa tarayıcı sesi.
// Tarayıcı sesinde en doğal Türkçe ses seçilir, simgeler okunur hâle getirilir ve metin cümlelere bölünür (uzun metinde kesilmesin).
const VOICE = { files: {}, best: {}, audio: null, q: [], gen: 0, bad: null };
["tr", "en"].forEach(lg => fetch(`assets/voice/${lg}/index.json`).then(r => r.ok ? r.json() : null).then(j => { if (j) VOICE.files[lg] = new Set(j); }).catch(() => { }));
const textKey = t => { let h = 2166136261; for (const ch of t) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return h.toString(16).padStart(8, "0"); }; // FNV-1a
function pickVoice(lg) {
  if (VOICE.best[lg]) return VOICE.best[lg];
  const vs = speechSynthesis.getVoices().filter(v => v.lang && v.lang.toLowerCase().replace("_", "-").startsWith(lg)); if (!vs.length) return null;
  const score = v => { const n = v.name.toLowerCase(); let s = 0; if (/natural|neural|online|premium|enhanced|wavenet/.test(n)) s += 6; if (/google/.test(n)) s += 4; if (/emel|ahmet|yelda|filiz|cem|seda/.test(n)) s += 3; if (!v.localService) s += 1; if (/espeak|compact|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox/.test(n)) s -= 10; if (v.default) s += 2; if (!navigator.onLine && !v.localService) s -= 8; if (VOICE.bad && v === VOICE.bad) s -= 20; if (v.lang.toLowerCase().replace("_", "-") === (lg === "tr" ? "tr-tr" : "en-us")) s += 1; return s; };
  vs.sort((a, b) => score(b) - score(a)); return (VOICE.best[lg] = score(vs[0]) >= 3 ? vs[0] : null) || null;
}
if ("speechSynthesis" in window) speechSynthesis.addEventListener?.("voiceschanged", () => { VOICE.best = {}; });
function speakable(t, lg) {
  const tr = lg === "tr", R = [[/(\d) (?=\d{3}\b)/g, "$1"], [/(\d),(\d)/g, tr ? "$1 virgül $2" : "$1,$2"], [/(\b(?:\d+|[a-zA-Z]))\/((?:\d+|[a-zA-Z])\b)/g, tr ? "$1 bölü $2" : "$1 over $2"], [/\//g, tr ? " ya da " : " or "], [/≠/g, tr ? " eşit değildir " : " is not equal to "], [/\s*→\s*/g, ", "], [/·/g, tr ? " çarpı " : " times "], [/(\d)–(\d)/g, tr ? "$1 ile $2" : "$1 to $2"], [/&/g, tr ? " ve " : " and "], [/×/g, tr ? " çarpı " : " times "], [/÷/g, tr ? " bölü " : " divided by "], [/≈/g, tr ? " yaklaşık " : " approximately "], [/=/g, tr ? " eşittir " : " equals "], [/([a-zA-Z0-9)])²/g, tr ? "$1 kare" : "$1 squared"], [/([a-zA-Z0-9)])³/g, tr ? "$1 küp" : "$1 cubed"], [/√/g, tr ? " karekök " : " square root of "], [/ − | - (?=\d)/g, tr ? " eksi " : " minus "], [/(\d)−(\d)/g, tr ? "$1 eksi $2" : "$1 minus $2"], [/\+/g, tr ? " artı " : " plus "], [/π/g, tr ? "pi" : "pi"], [/φ/g, tr ? "fi" : "phi"], [/°/g, tr ? " derece" : " degrees"], [/…/g, "."], [/★/g, ""], [/\s+/g, " "]];
  return R.reduce((a, [r, b]) => a.replace(r, b), t).trim();
}
function stopSpeech() { if ("speechSynthesis" in window) speechSynthesis.cancel(); clearInterval(speakKeep); VOICE.q = []; VOICE.gen++; if (VOICE.audio) { VOICE.audio.pause(); VOICE.audio = null; } }
function speak(text) {
  stopSpeech();
  if (!state.sound || !text) return;
  musicDuckNow(true); // anlatım başlarken müzik hemen kısılsın
  const lg = L(), f = VOICE.files[lg], key = textKey(text);
  if (f && f.has(key)) { const a = new Audio(`assets/voice/${lg}/${key}.mp3`); VOICE.audio = a; speechStarted = false; a.onplaying = () => { speechStarted = true; speechEverWorked = true; }; a.onended = () => { if (VOICE.audio === a) VOICE.audio = null; }; a.play().catch(() => { if (VOICE.audio !== a || !state.sound) return; VOICE.audio = null; speakTTS(text, lg); }); return; }
  speakTTS(text, lg);
}
function speakTTS(text, lg) {
  if (!("speechSynthesis" in window)) return;
  const parts = speakable(text, lg).replace(/([.!?:])\s+/g, "$1\n").split("\n").filter(Boolean), v = pickVoice(lg); speechStarted = false;
  VOICE.q = parts.map(p => { const u = new SpeechSynthesisUtterance(p.trim()); u.lang = lg === "tr" ? "tr-TR" : "en-US"; if (v) u.voice = v; u.rate = lg === "tr" ? 0.93 : 1; u.pitch = 1; u.volume = 1; u.onstart = () => { speechStarted = true; speechEverWorked = true; }; u.onerror = e => { if (e.error !== "interrupted" && e.error !== "canceled" && !speechStarted && v && VOICE.bad !== v) { VOICE.bad = v; VOICE.best = {}; speakTTS(text, lg); } }; return u; });
  const gen = ++VOICE.gen; setTimeout(() => { if (gen !== VOICE.gen) return; VOICE.q.forEach(u => speechSynthesis.speak(u)); try { speechSynthesis.resume(); } catch (e) { } }, 60); // cancel() hemen ardından konuşma bazı tarayıcılarda düşüyor
  // bazı tarayıcılar (VR dahil) uzun konuşmayı askıya alır: konuşma sürerken düzenli olarak devam ettir
  speakKeep = setInterval(() => { if (!speechSynthesis.speaking) { clearInterval(speakKeep); return; } try { speechSynthesis.resume(); } catch (e) { } }, 4000);
}

// ───────── 3 dakikalık tur ─────────
function startTour() { state.tour = { i: -1, timer: null }; tourNext(); updateHUD(); }
function stopTour() { if (state.tour) clearTimeout(state.tour.timer); state.tour = null; updateHUD(); showFlat(); if (state.loc.type === "village" && !renderer.xr.isPresenting && state.started) villageCam(); }
function tourNext() {
  if (!state.tour) return; clearTimeout(state.tour.timer);
  const i = ++state.tour.i; if (i >= TOUR.length) { stopTour(); return; }
  const st = TOUR[i];
  const after = () => { setGuide(tx(st.text)); if (st.act && currentSim && currentSim.demo) setTimeout(() => currentSim && currentSim.demo && currentSim.demo(), 700); };
  if (st.go.startsWith("room:")) {
    const rid = st.go.split("/")[1];
    if (state.loc.room !== rid) enterRoom(rid, () => { focusWall(st.wall || "front"); tourLook(st.wall); after(); });
    else { focusWall(st.wall || "front"); tourLook(st.wall); after(); }
  } else {
    const go = () => {
      if (st.go === "arch") { placeUser(new THREE.Vector3(0, 0, 32), Math.PI); if (!renderer.xr.isPresenting) { setOrbitVillage(); flyTo(new THREE.Vector3(0, 5, 26), new THREE.Vector3(0, 6, 40)); } }
      if (st.go === "board") { const B = window.__board, b = B.position, yw = B.rotation.y, n = new THREE.Vector3(Math.sin(yw), 0, Math.cos(yw)); placeUser(b.clone().addScaledVector(n, 3), yw); if (!renderer.xr.isPresenting) flyTo(b.clone().addScaledVector(n, 4.2).add(new THREE.Vector3(0, 2.4, 0)), new THREE.Vector3(b.x, 2.1, b.z)); }
      if (st.go === "overview") { placeUser(new THREE.Vector3(0, 0, 9), 0); if (!renderer.xr.isPresenting) flyTo(new THREE.Vector3(0, 38, 52), new THREE.Vector3(0, 0, -2)); }
      if (st.go === "village") { if (!renderer.xr.isPresenting) villageCam(); }
      after();
    };
    if (state.loc.type !== "village") toVillage(null, go); else go();
  }
  state.tour.timer = setTimeout(tourNext, st.dur || 18000);
  updateHUD();
}
function tourLook(wall) { // VR'da kullanıcıyı ilgili duvara çevir
  if (!renderer.xr.isPresenting || !wall) return;
  const cp = new THREE.Vector3(); camera.getWorldPosition(cp);
  placeUser(new THREE.Vector3(cp.x, 0, cp.z), { front: 0, left: Math.PI / 2, right: -Math.PI / 2, back: Math.PI }[wall] || 0);
}

// ───────── Karartma geçişi ─────────
const fadeMesh = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: "#000", transparent: true, opacity: 0, depthTest: false }));
fadeMesh.position.z = -0.2; fadeMesh.renderOrder = 999; camera.add(fadeMesh);
let fadeState = null;
function fade(mid) { sfx("door"); fadeState = { t: 0, mid, done: false }; }

// ───────── VR menüsü (kanvas paneli) ─────────
const menu = new Panel({ w: 1024, h: 910, worldW: 1.0, name: "menu" }); menu.mesh.visible = false; scene.add(menu.mesh);
// menü her zaman öne çizilir: duvara ya da eşyaya gömülmez
menu.mesh.material.depthTest = false; menu.mesh.material.depthWrite = false; menu.mesh.material.transparent = true; menu.mesh.renderOrder = 20;
let menuMode = "main";
menu.setView({
  draw(ui) {
    ui.bg("#FFF8EC", "#6B4A9E"); ui.header("Kübo · " + U("menu"), "#6B4A9E", tx(SITE.title));
    if (menuMode === "passport") return drawPassport(ui, 40, 120, () => { menuMode = "main"; });
    if (menuMode === "about") {
      ui.image(IMG.ihsan, 60, 130, 300, 300, 150); ui.image(IMG.logo, 700, 130, 260, 260, 20);
      ui.text(U("designer"), 400, 150, { size: 30, color: "#6b5f80" }); ui.text(SITE.designer.name, 400, 195, { size: 46, weight: 900, maxW: 290 });
      ui.text(tx(SITE.designer.role), 400, 320, { size: 26, maxW: 280, color: "#2B2140" });
      ui.text(tx(SITE.subtitle), 60, 470, { size: 30, maxW: 900, color: "#2B2140" });
      ui.button(60, 640, 300, 80, U("back"), () => { menuMode = "main"; }, { fill: "#8C7BA5" });
      return;
    }
    const B = (i, lab, fn, o = {}) => ui.button(40 + (i % 3) * 320, 116 + Math.floor(i / 3) * 92, 300, 78, lab, fn, Object.assign({ size: 26 }, o));
    B(0, U("toVillage"), () => { toggleMenu(false); toVillage(state.loc.house); }, { disabled: state.loc.type === "village" });
    B(1, U("toHall"), () => { toggleMenu(false); enterHall(state.loc.house); }, { disabled: state.loc.type !== "room" });
    B(2, "TR / EN", () => setLang(L() === "tr" ? "en" : "tr"), { fill: "#2A9D8F" });
    B(3, state.sound ? U("soundOn") : U("soundOff"), () => toggleSound(), { active: state.sound, fill: "#2A9D8F" });
    B(4, SFX.on ? U("sfxOn") : U("sfxOff"), () => toggleSfx(), { active: SFX.on, fill: "#2A9D8F" });
    B(5, state.music ? U("musicOn") : U("musicOff"), () => toggleMusic(), { active: state.music, fill: "#2A9D8F" });
    B(6, state.tour ? U("next") : U("passport"), () => { if (state.tour) { toggleMenu(false); tourNext(); } else menuMode = "passport"; }, { fill: "#E76F51" });
    B(7, U("credits"), () => { menuMode = "about"; }, { fill: "#8C7BA5" });
    B(8, confirmKey === "reset" ? U("sure") : U("newVisitor"), () => askConfirm("reset", resetVisitor), { fill: confirmKey === "reset" ? "#C0392B" : "#8C7BA5", size: 24 });
    ui.text(U("houses"), 40, 398, { size: 24, color: "#6b5f80" });
    HOUSES.forEach((h, i) => ui.button(40 + (i % 3) * 320, 432 + Math.floor(i / 3) * 84, 300, 74, tx(h.name), () => { toggleMenu(false); enterHall(h.id); }, { fill: h.roof, size: 23 }));
    ui.button(40, 772, 300, 74, state.tour ? U("stopTour") : U("tour"), () => { toggleMenu(false); state.tour ? stopTour() : startTour(); }, { fill: "#E76F51", size: 24 });
    ui.button(360, 772, 300, 74, U("close"), () => toggleMenu(false), { fill: "#6B4A9E", size: 28 });
    ui.button(680, 772, 300, 74, confirmKey === "exit" ? U("sure") : U("exitVR"), () => askConfirm("exit", () => { const s = renderer.xr.getSession(); if (s) s.end(); }), { fill: "#C0392B", size: confirmKey === "exit" ? 22 : 26 });
    ui.text(U("vrHelp"), 40, 862, { size: 20, color: "#6b5f80", maxW: 950, maxLines: 2 });
  }
});
function drawPassport(ui, x, y, back) {
  ui.text(`${U("stamps")}: ${FULL.filter(id => state.stamps.has(id)).length}/${FULL.length}`, x, y, { size: 32, weight: 900 });
  FULL.forEach((id, i) => {
    const cx = x + 95 + (i % 5) * 190, cy = y + 120 + Math.floor(i / 5) * 118, on = state.stamps.has(id), r = ROOMS[id];
    ui.circle(cx, cy, 40, on ? r.house.roof : "#EEE7F5", on ? "#2B2140" : "#C9BFD8", 5);
    ui.text(on ? "✔" : "?", cx, cy + 2, { size: 34, align: "center", baseline: "middle", color: on ? "#fff" : "#C9BFD8", weight: 900 });
    ui.text(tx(r.room.name).split("·")[0].replace(/ Odası$| Room$/, "").trim(), cx, cy + 46, { size: 17, align: "center", maxW: 180, maxLines: 1 });
  });
  const all = FULL.every(id => state.stamps.has(id));
  ui.text(all ? "🏅 " + U("badgeText") : "", x, y + 655, { size: 26, weight: 900, color: "#2A9D8F", maxW: 940, maxLines: 1 });
  ui.button(x + 20, y + 700, 300, 72, U("back"), back, { fill: "#8C7BA5" });
}
function toggleMenu(on) {
  if (!renderer.xr.isPresenting) { openHtmlMenu(on); return; }
  if (on === undefined) on = !menu.mesh.visible;
  menu.mesh.visible = on; if (!on) { menuMode = "main"; confirmKey = null; return; }
  menu.dirty = true; sfx("open"); placeMenu();
}
function placeMenu() {
  const cp = new THREE.Vector3(), cq = new THREE.Quaternion(); camera.getWorldPosition(cp); camera.getWorldQuaternion(cq);
  const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(cq); fwd.y = 0; fwd.normalize();
  let d = 1.0;
  if (interior.visible) { const lp = interior.worldToLocal(cp.clone()), lim = 4.75; let tw = Infinity; // odada menüyü duvarın önünde tut
    if (Math.abs(fwd.x) > 1e-4) tw = Math.min(tw, ((fwd.x > 0 ? lim : -lim) - lp.x) / fwd.x);
    if (Math.abs(fwd.z) > 1e-4) tw = Math.min(tw, ((fwd.z > 0 ? lim : -lim) - lp.z) / fwd.z);
    d = Math.max(0.5, Math.min(d, tw - 0.15)); }
  menu.mesh.position.copy(cp).addScaledVector(fwd, d); menu.mesh.position.y = cp.y - 0.1;
  menu.mesh.lookAt(cp.x, menu.mesh.position.y, cp.z);
}

// ───────── Girdi: düz ekran (fare / dokunmatik) ─────────
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
let activePanel = null, down = null, flatGrab = null;
function targets() {
  const t = state.loc.type === "village" ? interactive.village.slice() : interactive.interior.slice();
  if (state.loc.type !== "village" && currentProp) currentProp.traverse(o => { if (o.isMesh && o.visible) t.push(o); });
  t.push(...robot.userData.pick); if (menu.mesh.visible) t.push(menu.mesh); return t;
}
const groundProxy = new THREE.Object3D(); groundProxy.userData.teleport = true;
function groundHit(r) { // arazi ağını taramak yerine yükseklik fonksiyonu üzerinde ışın yürütme (Quest için hızlı)
  const o = r.origin, d = r.direction; if (d.y > -0.01) return null;
  const P = t => [o.x + d.x * t, o.y + d.y * t, o.z + d.z * t];
  let a = 0, step = 0.5;
  for (let t = step; t < 90; t += step) {
    const [x, y, z] = P(t);
    if (y <= (state.loc.type === "village" ? heightAt(x, z) : 0)) { let lo = a, hi = t; for (let k = 0; k < 8; k++) { const m = (lo + hi) / 2, q = P(m); if (q[1] <= (state.loc.type === "village" ? heightAt(q[0], q[2]) : 0)) hi = m; else lo = m; } const q = P(hi); return { point: new THREE.Vector3(q[0], q[1], q[2]), distance: hi, object: groundProxy }; }
    a = t; if (t > 20) step = 1;
  }
  return null;
}
function pick(raycaster) {
  if (!raycaster.camera) raycaster.camera = camera; // isim tabelası (Sprite) ışın testi için kamera ister
  const hits = raycaster.intersectObjects(targets(), false);
  if (menu.mesh.visible) { const mh = hits.find(x => x.object === menu.mesh); if (mh) return mh; } // menü her şeyin önünde çizilir, önce o seçilir
  let h = hits.length ? hits[0] : null;
  if (state.loc.type === "village") { const g = groundHit(raycaster.ray); if (g && (!h || g.distance < h.distance)) h = g; }
  return h;
}
function selectable(o) { while (o) { if (o.userData.onSelect) return o; if (o.userData.select) return o.userData.select; o = o.parent; } return null; }
function setNdc(e) { ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera); }
// Bu dinleyici OrbitControls'tan önce çalışsın diye yakalama aşamasında
canvas.addEventListener("pointerdown", e => {
  setNdc(e); const h = pick(ray);
  down = { x: e.clientX, y: e.clientY, t: performance.now() };
  const gs = h && !h.object.userData.panel ? selectable(h.object) : null;
  if (gs && gs.userData.grab) { flatGrab = { s: gs, x: e.clientX, y: e.clientY, moved: 0 }; e.stopImmediatePropagation(); canvas.setPointerCapture(e.pointerId); return; }
  if (h && h.object.userData.panel && h.uv) {
    const p = h.object.userData.panel;
    if (p.pointer("down", h.uv)) { activePanel = p; e.stopImmediatePropagation(); canvas.setPointerCapture(e.pointerId); }
  }
}, true);
canvas.addEventListener("pointermove", e => {
  setNdc(e);
  if (flatGrab) { const dx = e.clientX - flatGrab.x, dy = e.clientY - flatGrab.y; flatGrab.x = e.clientX; flatGrab.y = e.clientY; flatGrab.moved += Math.abs(dx) + Math.abs(dy); flatGrab.s.userData.grab.move(dx * 0.012, dy * 0.012); e.stopImmediatePropagation(); return; }
  if (activePanel) { const h = ray.intersectObject(activePanel.mesh, false)[0]; if (h && h.uv) activePanel.pointer("move", h.uv); e.stopImmediatePropagation(); return; }
  if (e.pointerType === "mouse") { const h = pick(ray); [front, left, right].forEach(p => p.hoverAt(h && h.object === p.mesh ? h.uv : null)); canvas.style.cursor = h && (h.object.userData.panel ? h.object.userData.panel.isHit(h.uv) : selectable(h.object)) ? "pointer" : "grab"; }
}, true);
canvas.addEventListener("pointercancel", () => { flatGrab = null; if (activePanel) { activePanel.capture = null; activePanel = null; } down = null; }, true);
canvas.addEventListener("pointerup", e => {
  if (flatGrab) { const g = flatGrab; flatGrab = null; down = null; e.stopImmediatePropagation(); if (g.moved < 8) g.s.userData.onSelect(); return; }
  if (activePanel) { setNdc(e); const h = ray.intersectObject(activePanel.mesh, false)[0]; activePanel.pointer("up", h && h.uv ? h.uv : { x: 0, y: 0 }); activePanel = null; e.stopImmediatePropagation(); return; }
  if (!down) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
  if (moved < 8 && performance.now() - down.t < 700) { setNdc(e); const h = pick(ray); if (h) { const s = selectable(h.object); if (s) s.userData.onSelect(); else if (avatarMode() && h.object === groundProxy) walkTo(h.point); } }
  down = null;
}, true);

// ───────── Girdi: VR kontrolcüleri (ışın + tetik, çubukla yürüme, ışınlanma) ─────────
const handFactory = new XRHandModelFactory();
const ctrls = [0, 1].map(i => {
  const c = renderer.xr.getController(i); dolly.add(c);
  const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1)]);
  const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: "#5EE7FF", transparent: true, depthTest: false })); line.scale.z = 6; line.renderOrder = 25; c.add(line);
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 6), new THREE.MeshBasicMaterial({ color: "#FFB703", transparent: true, depthTest: false })); dot.renderOrder = 26; dot.visible = false; scene.add(dot);
  const grip = renderer.xr.getControllerGrip(i); dolly.add(grip);
  const hand = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.14, 10), lam("#6B4A9E")); hand.rotation.x = Math.PI / 2; grip.add(hand);
  const xhand = renderer.xr.getHand(i); dolly.add(xhand); xhand.add(handFactory.createHandModel(xhand, "spheres")); // Quest el takibi: çimdik = seç
  const st = { c, line, dot, src: null, panel: null, hit: null, prevBtn: false, snap: false, dk: null, dt: 0, fired: false };
  c.addEventListener("connected", e => { st.src = e.data; hand.visible = !e.data.hand; line.visible = e.data.targetRayMode !== "gaze"; if (e.data.targetRayMode === "gaze") { state.gazeMode = true; setGuide(tx(GUIDE.intro) + " " + U("gazeHelp")); } });
  c.addEventListener("disconnected", () => { st.src = null; st.grab = null; st.panel = null; });
  c.addEventListener("selectstart", () => { unlockAudio(); if (speechRetry && renderer.xr.isPresenting) { speechRetry = false; if (state.sound && !speechStarted) { speak(state.guide); setTimeout(() => { if (!speechStarted && !speechEverWorked && !speechNotice) { speechNotice = true; toast(U("noVoice")); setGuide(U("noVoice")); } }, 2500); } } if (st.src && st.src.targetRayMode === "gaze") { st.fired = true; st.dt = 0; } onSelectStart(st); });
  c.addEventListener("selectend", () => { if (st.grab) { const g = st.grab; st.grab = null; if (g.moved < 0.12 && performance.now() - g.t0 < 650) g.s.userData.onSelect(); } if (st.panel) { const h = rayFrom(st).intersectObject(st.panel.mesh, false)[0]; st.panel.pointer("up", h && h.uv ? h.uv : { x: 0, y: 0 }); st.panel = null; } });
  return st;
});
const tmpM = new THREE.Matrix4(), vrRay = new THREE.Raycaster();
function rayFrom(st) { tmpM.identity().extractRotation(st.c.matrixWorld); vrRay.ray.origin.setFromMatrixPosition(st.c.matrixWorld); vrRay.ray.direction.set(0, 0, -1).applyMatrix4(tmpM); vrRay.far = 60; return vrRay; }
const dwellRing = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 32, 1, Math.PI / 2, -Math.PI * 2), new THREE.MeshBasicMaterial({ color: "#FFB703", depthTest: false, transparent: true }));
dwellRing.renderOrder = 27; dwellRing.visible = false; scene.add(dwellRing);
const DWELL = 1.5;
function dwellKey(h) {
  if (!h) return null;
  if (h.object.userData.panel) { const P = h.object.userData.panel, [x, y] = P.toXY(h.uv), f = P.find(x, y); if (!f || f.drag) return null; const q = f.w > 200 || f.h > 200 ? ":" + Math.floor(x / 50) + "," + Math.floor(y / 50) : ""; return P.name + ":" + f.id + ":" + Math.round(f.x) + "," + Math.round(f.y) + q; }
  if (h.object.userData.teleport) return "tp:" + Math.round(h.point.x * 2) + "," + Math.round(h.point.z * 2);
  return selectable(h.object) ? h.object.uuid : null;
}
const marker = new THREE.Mesh(new THREE.RingGeometry(0.25, 0.34, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#5EE7FF", transparent: true, opacity: 0.85 })); marker.visible = false; scene.add(marker);
function onSelectStart(st) {
  dolly.updateMatrixWorld(true);
  const h = pick(rayFrom(st)); if (!h) return;
  if (h.object.userData.panel) { const p = h.object.userData.panel; if (h.uv && p.pointer("down", h.uv)) st.panel = p; return; }
  const s = selectable(h.object);
  if (s && s.userData.grab && st.src && st.src.targetRayMode !== "gaze") { const d = rayFrom(st).ray.direction; sfx("grab"); st.grab = { s, t0: performance.now(), yaw: Math.atan2(d.x, d.z), pitch: Math.asin(Math.max(-1, Math.min(1, d.y))), moved: 0 }; st.grab.y0 = st.grab.yaw; st.grab.p0 = st.grab.pitch; return; }
  if (s) { s.userData.onSelect(); return; }
  if (h.object.userData.teleport) {
    sfx("step");
    let { x, z } = h.point; if (state.loc.type !== "village") { x = Math.max(-4.3, Math.min(4.3, x)); z = Math.max(-4.3, Math.min(4.3, z)); }
    const cp = new THREE.Vector3(); camera.getWorldPosition(cp); // baş ofsetini koru
    dolly.position.x += x - cp.x; dolly.position.z += z - cp.z; dolly.position.y = (state.loc.type === "village" ? heightAt(x, z) : 0) + eyeOff;
  }
}
let lastT = performance.now();
function xrInput(dt) {
  dolly.updateMatrixWorld(true);
  ctrls.forEach(st => {
    if (!st.src) { st.dot.visible = false; return; }
    const r = rayFrom(st), h = st.panel ? r.intersectObject(st.panel.mesh, false)[0] : pick(r);
    if (st.grab) { const d = r.ray.direction, yw = Math.atan2(d.x, d.z), pt = Math.asin(Math.max(-1, Math.min(1, d.y))); let dy = yw - st.grab.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); const dp = pt - st.grab.pitch; st.grab.yaw = yw; st.grab.pitch = pt; st.grab.moved = Math.abs(Math.atan2(Math.sin(yw - st.grab.y0), Math.cos(yw - st.grab.y0))) + Math.abs(pt - st.grab.p0); st.grab.s.userData.grab.move(-dy * 3, -dp * 3); }
    if (st.panel && h && h.uv) st.panel.pointer("move", h.uv);
    st.line.scale.z = h ? h.distance : 6; st.dot.visible = !!h; if (h) st.dot.position.copy(h.point);
    st.hit = h;
    if (st.src.targetRayMode === "gaze") { // VR Box / Cardboard: bakışla seçim
      if (h) st.dot.scale.setScalar(Math.max(1, h.distance * 0.9));
      const k = dwellKey(h);
      if (k && k === st.dk) {
        st.dt += dt; const pr = Math.min(1, st.dt / (k.startsWith("tp:") ? DWELL * 1.4 : DWELL));
        dwellRing.visible = true; dwellRing.position.copy(h.point); dwellRing.lookAt(rayFrom(st).ray.origin); dwellRing.scale.setScalar(0.05 * Math.max(1, h.distance * 0.6));
        dwellRing.geometry.setDrawRange(0, 6 * Math.max(1, Math.round(32 * pr)));
        if (pr >= 1 && !st.fired) { st.fired = true; onSelectStart(st); if (st.panel) { st.panel.pointer("up", h.uv); st.panel = null; } }
      } else { st.dk = k; st.dt = 0; st.fired = false; dwellRing.visible = false; }
    }
    const gp = st.src.gamepad; if (!gp) return;
    const ax = gp.axes.length >= 4 ? [gp.axes[2], gp.axes[3]] : [gp.axes[0] || 0, gp.axes[1] || 0];
    if (st.src.handedness === "left") { // yürüme
      if (Math.hypot(ax[0], ax[1]) > 0.15) {
        const q = new THREE.Quaternion(); camera.getWorldQuaternion(q);
        const f = new THREE.Vector3(0, 0, -1).applyQuaternion(q); f.y = 0; f.normalize(); const rt = new THREE.Vector3(-f.z, 0, f.x);
        dolly.position.addScaledVector(f, -ax[1] * 1.4 * dt).addScaledVector(rt, ax[0] * 1.4 * dt);
        if (state.loc.type === "village") { const lim = 105, rr2 = Math.hypot(dolly.position.x, dolly.position.z); if (rr2 > lim) dolly.position.multiplyScalar(lim / rr2); dolly.position.y = heightAt(dolly.position.x, dolly.position.z) + eyeOff; }
        else { dolly.position.x = Math.max(-4.3, Math.min(4.3, dolly.position.x)); dolly.position.z = Math.max(-4.3, Math.min(4.3, dolly.position.z)); dolly.position.y = eyeOff; }
      }
    } else { // sağ: 30° dönüş
      if (Math.abs(ax[0]) > 0.7 && !st.snap) {
        st.snap = true; const cp = new THREE.Vector3(); camera.getWorldPosition(cp); const a = -Math.sign(ax[0]) * Math.PI / 6;
        dolly.position.sub(cp).applyAxisAngle(new THREE.Vector3(0, 1, 0), a).add(cp); dolly.rotation.y += a;
      } else if (Math.abs(ax[0]) < 0.3) st.snap = false;
    }
    const b = !!(gp.buttons[5] && gp.buttons[5].pressed); // B / Y
    if (b && !st.prevBtn) toggleMenu(); st.prevBtn = b;
  });
  // panel üzerine gelme ve ışınlanma işareti
  [front, left, right, menu].forEach(p => { const st = ctrls.find(s => s.hit && s.hit.object === p.mesh); p.hoverAt(st ? st.hit.uv : null); });
  const tst = ctrls.find(s => s.hit && s.hit.object.userData.teleport);
  marker.visible = !!tst; if (tst) { marker.position.copy(tst.hit.point); marker.position.y += 0.03; }
}

// ───────── VR oturumu ─────────
let flatSave = null;
renderer.xr.addEventListener("sessionstart", () => {
  applyQuality();
  unlockAudio(); setXRBoost(true); if ("speechSynthesis" in window) { try { speechSynthesis.resume(); } catch (e) { } }
  if (!store.get("vrVoiceSet", false)) { state.sound = true; store.set("vrVoiceSet", true); } // gözlükte ilk girişte anlatım açık başlar
  setTimeout(() => { unlockAudio(); if (state.sound && "speechSynthesis" in window && !speechStarted) { if (!speechSynthesis.speaking && !speechSynthesis.pending) speak(state.guide); speechRetry = true; } }, 2500);
  avatar.visible = false; walkMarker.visible = false; AV.keys.clear(); AV.goal = null; AV.onArrive = null;
  flatSave = { p: camera.position.clone(), t: controls.target.clone() };
  controls.enabled = false; document.body.classList.add("inxr"); const fb = $("#flat"); fb.classList.remove("on"); $("#flatBox").innerHTML = "";
  dolly.position.set(0, 0, 0); dolly.rotation.set(0, 0, 0);
  setTimeout(() => placeUser(state.loc.type === "village" ? new THREE.Vector3(0, 0, 31) : new THREE.Vector3(0, 0, currentProp ? 0.4 : 0.5), 0), 300);
  left.dirty = true;
  setGuide(tx(GUIDE.intro) + " " + U("vrHelp"));
});
renderer.xr.addEventListener("sessionend", () => {
  applyQuality(); setXRBoost(false);
  ctrls.forEach(c => { c.grab = null; c.panel = null; });
  if (state.loc.type === "village") { const wp = new THREE.Vector3(), q = new THREE.Quaternion(); camera.getWorldPosition(wp); camera.getWorldQuaternion(q); const f = new THREE.Vector3(0, 0, -1).applyQuaternion(q); placeAvatar(wp, Math.atan2(f.x, f.z)); }
  dolly.position.set(0, 0, 0); dolly.rotation.set(0, 0, 0); menu.mesh.visible = false; marker.visible = false;
  ctrls.forEach(s => (s.dot.visible = false));
  controls.enabled = true; document.body.classList.remove("inxr");
  const restore = () => { // XR'ın kameraya yazdığı pozu ve izdüşümü tamamen sıfırla
    dolly.position.set(0, 0, 0); dolly.rotation.set(0, 0, 0); dolly.updateMatrixWorld(true);
    camera.quaternion.identity(); camera.scale.set(1, 1, 1); camera.zoom = 1; camera.near = 0.05; camera.far = 500;
    camera.position.copy(flatSave ? flatSave.p : new THREE.Vector3(0, 21, 27)); controls.target.copy(flatSave ? flatSave.t : new THREE.Vector3(0, 1, -6));
    camera.lookAt(controls.target); onResize(); camera.updateProjectionMatrix(); controls.update();
    if (state.loc.type === "village") villageCam(); else focusWall(state.wall || "front");
    left.dirty = true; showFlat(); setGuide(guideFor());
  };
  restore(); setTimeout(restore, 120);
  if (ggbPending) { const g = ggbPending; ggbPending = null; setTimeout(() => openGGB(g), 300); }
});
async function enterVR() {
  unlockAudio();
  if (!navigator.xr) return;
  try {
    const s = await navigator.xr.requestSession("immersive-vr", { optionalFeatures: ["local-floor", "bounded-floor", "hand-tracking"] });
    try { renderer.xr.setReferenceSpaceType("local-floor"); eyeOff = 0; await renderer.xr.setSession(s); }
    catch (e) { renderer.xr.setReferenceSpaceType("local"); eyeOff = 1.6; await renderer.xr.setSession(s); } // zemin desteği yoksa göz yüksekliği ekle
    if (!state.started) beginFree(true);
  } catch (e) { toast("VR: " + e.message); }
}

// ───────── Döngü ─────────
// gölge düşürenler: köydeki katı nesneler (gökyüzü, çim, çiçek, uzak ağaç, yazı hariç)
village.traverse(o => { if (!o.isMesh || o.userData.noShadow) return; const m = o.material; if (!Array.isArray(m) && (m.isMeshBasicMaterial || m.transparent)) return; o.castShadow = !o.userData.noCast; o.receiveShadow = true; });
robot.traverse(o => { if (o.isMesh && !o.material.isMeshBasicMaterial) o.castShadow = true; });
avatar.traverse(o => { if (o.isMesh && !o.material.isMeshBasicMaterial) o.castShadow = true; });
applyQuality();
// yavaş cihazda kendiliğinden hafif kaliteye geç (ilk ~4 sn köy kareleri)
const perfProbe = { n: 0, sum: 0 };
function probeQuality(dt) {
  if (!QUAL.auto || !QUAL.hq || renderer.xr.isPresenting || state.loc.type !== "village" || !state.started || document.hidden) return;
  perfProbe.n++; if (perfProbe.n < 30) return; perfProbe.sum += dt;
  if (perfProbe.n >= 150) { QUAL.auto = false; if (perfProbe.sum / 120 > 1 / 26) { QUAL.hq = false; applyQuality(); } }
}
const timer = new THREE.Timer();
let shadowTick = 0; const _camP = new THREE.Vector3();
renderer.setAnimationLoop((ts) => {
  if (renderer.xr.isPresenting && (shadowTick++ & 1) === 0) renderer.shadowMap.needsUpdate = true;
  timer.update(ts); const dt = Math.min(0.05, timer.getDelta()), t = timer.getElapsed();
  if (blades) blades.rotation.z += dt * 0.6;
  if (icosaSpin) icosaSpin.rotation.y += dt * 0.35;
  if (mobiusSpin) mobiusSpin.rotation.y += dt * 0.25;
  // robot
  robot.children[0].position.y = 1.18 + Math.sin(t * 2) * 0.03;
  if (state.loc.type === "village") {
    const goal = new THREE.Vector3();
    if (renderer.xr.isPresenting) { const cp = new THREE.Vector3(), q = new THREE.Quaternion(); camera.getWorldPosition(cp); camera.getWorldQuaternion(q); const f = new THREE.Vector3(0, 0, -1).applyQuaternion(q); f.y = 0; f.normalize(); goal.copy(cp).addScaledVector(f, 2.4).add(new THREE.Vector3(-f.z, 0, f.x).multiplyScalar(-1.2)); }
    else goal.copy(controls.target).add(new THREE.Vector3(1.6, 0, 1.2));
    housePos.forEach(p => { const dx = goal.x - p.x, dz = goal.z - p.z, d = Math.hypot(dx, dz); if (d < 5.6) { const k = 5.6 / Math.max(d, 1e-3); goal.x = p.x + dx * k; goal.z = p.z + dz * k; } }); // robot evlerin içine girmesin
    if (robot.position.distanceTo(goal) > 25) robot.position.copy(goal); else robot.position.lerp(goal, Math.min(1, dt * 1.5));
    robot.position.y = heightAt(robot.position.x, robot.position.z) + 0.15;
    const cp = new THREE.Vector3(); camera.getWorldPosition(cp); robot.rotation.y = Math.atan2(cp.x - robot.position.x, cp.z - robot.position.z);
  } else robot.position.y = 0.1;
  robot.userData.bubble.visible = renderer.xr.isPresenting && !menu.mesh.visible && performance.now() - (state.guideAt || 0) < 12000;
  animalsUpdate(dt, t, camera.getWorldPosition(_camP)); WELL.update(dt); probeQuality(dt);
  // köyde doğa sesi: evde ya da efekt kapalıyken kısılır
  if (t - ambCheck > 0.5) { ambCheck = t; const want = state.started && village.visible && SFX.on && audioState() === "running"; if (want !== ambWant) { ambWant = want; ambience(want); }
    // fon müziği: yalnız ilk dokunuştan sonra (ses bağlamı açıkken); evde/odada ve anlatım sırasında kısılır
    const mWant = state.started && state.music && audioState() === "running"; music(mWant);
    if (mWant) musicDuckNow();
    if (want) { const lp = renderer.xr.isPresenting ? camera.getWorldPosition(new THREE.Vector3()) : AV.pos, dd = kind => Math.min(...PASTURES.filter(p => p.kind === kind).map(p => Math.hypot(lp.x - p.x, lp.z - p.z))); setAnimalDistance({ sheep: dd("sheep"), hen: dd("hen") }); } }
  // menü görüş alanından çıkınca önüne gelsin (VR)
  if (menu.mesh.visible && renderer.xr.isPresenting) { const cp = new THREE.Vector3(), cq = new THREE.Quaternion(); camera.getWorldPosition(cp); camera.getWorldQuaternion(cq); const f = new THREE.Vector3(0, 0, -1).applyQuaternion(cq), m = menu.mesh.position.clone().sub(cp).normalize(); const pointing = ctrls.some(s => s.hit && s.hit.object === menu.mesh); if (!pointing && Math.abs(f.y) < 0.8) { f.y = 0; m.y = 0; f.normalize(); m.normalize(); if (f.dot(m) < 0.5) placeMenu(); } }
  // simülatör
  if (currentSim && currentSim.update) currentSim.update(dt);
  [front, left, right].forEach(p => interior.visible && p.mesh.visible && p.update());
  if (menu.mesh.visible) menu.update();
  // karartma
  if (fadeState) {
    fadeState.t += dt * 4;
    if (!fadeState.done && fadeState.t >= 1) { fadeState.done = true; fadeState.mid(); }
    fadeMesh.material.opacity = fadeState.t < 1 ? fadeState.t : Math.max(0, 2 - fadeState.t);
    if (fadeState.t >= 2) { fadeState = null; fadeMesh.material.opacity = 0; }
  }
  if (renderer.xr.isPresenting) xrInput(dt);
  else {
    if (fly) { fly.k = Math.min(1, fly.k + dt / fly.dur); const e = fly.k < 0.5 ? 2 * fly.k * fly.k : 1 - Math.pow(-2 * fly.k + 2, 2) / 2; camera.position.lerpVectors(fly.p0, fly.p1, e); controls.target.lerpVectors(fly.t0, fly.t1, e); if (fly.k >= 1) fly = null; }
    avatarStep(dt, t);
    if (state.loc.type === "village" && !fly && !avatarMode()) { const tg = controls.target; const r = Math.hypot(tg.x, tg.z); if (r > 80) { tg.x *= 80 / r; tg.z *= 80 / r; } tg.y = Math.max(tg.y, heightAt(tg.x, tg.z) + 0.5); const gy = heightAt(camera.position.x, camera.position.z) + 1.2; if (camera.position.y < gy) camera.position.y = gy; }
    controls.update();
  }
  renderer.render(scene, camera);
});

// ───────── HTML arayüz ─────────
function onResize() {
  if (renderer.xr.isPresenting) return;
  camera.aspect = innerWidth / innerHeight; camera.fov = camera.aspect < 0.8 ? 72 : 60; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  if (state.loc.type !== "village" && state.wall) focusWall(state.wall);
  const fb = $("#flat"); if (fb && fb._fit) fb._fit();
}
addEventListener("resize", onResize);
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("on"), 3200); }
function showBadge() { const b = $("#badge"); if (!b) return; b.querySelector("p").textContent = U("badgeText"); b.classList.add("on"); }
function setLang(l) {
  state.lang = l; store.set("lang", l); document.documentElement.lang = l;
  document.querySelectorAll("[data-k]").forEach(el => (el.textContent = U(el.dataset.k)));
  document.querySelectorAll("[data-t]").forEach(el => (el.textContent = tx(SITE[el.dataset.t])));
  $("#role").textContent = tx(SITE.designer.role);
  relabel(); [front, left, right, menu].forEach(p => (p.dirty = true));
  if (state.loc.type === "room") { const { house: h, room: r } = ROOMS[state.loc.room]; left.setView(infoView(h, r)); right.setView(socraticView(h, r)); }
  setGuide(guideFor()); updateHUD(); buildHtmlMenu();
}
function toggleSfx() { SFX.on = !SFX.on; ambWant = null; store.set("sfx", SFX.on); if (SFX.on) { unlockAudio(); sfx("click"); } updateHUD(); menu.dirty = true; }
// müzik kısma: köyde tam, salonda %25, simülatör odasında sessiz; anlatım sırasında ayrıca %40
function musicDuckNow(talk) { const talking = talk || ("speechSynthesis" in window && speechSynthesis.speaking) || !!(VOICE.audio && !VOICE.audio.paused); setMusicDuck((state.loc.type === "room" ? 0 : village.visible ? 1 : 0.25) * (talking ? 0.4 : 1)); }
function toggleMusic() { state.music = !state.music; store.set("music", state.music); if (state.music) unlockAudio(); updateHUD(); menu.dirty = true; }
function toggleSound() { state.sound = !state.sound; if (state.sound) speak(state.guide); else stopSpeech(); updateHUD(); menu.dirty = true; }
function updateHUD() {
  const crumb = $("#crumb"); if (!crumb) return;
  const parts = [U("village")];
  if (state.loc.house) parts.push(tx(HOUSES.find(h => h.id === state.loc.house).name));
  if (state.loc.room) parts.push(tx(ROOMS[state.loc.room].room.name));
  crumb.textContent = parts.join(" › ");
  const narrow = innerWidth < 700; // dar ekranda yalnız simge: araç çubuğu iki satırı geçmesin
  $("#bSound").textContent = (state.sound ? "🗣️" : "🤐") + (narrow ? "" : " " + (state.sound ? U("soundOn") : U("soundOff")));
  const bs = $("#bSfx"); if (bs) bs.textContent = (SFX.on ? "🔔" : "🔕") + (narrow ? "" : " " + (SFX.on ? U("sfxOn") : U("sfxOff")));
  const bm = $("#bMusic"); if (bm) { bm.textContent = "🎵" + (narrow ? "" : " " + (state.music ? U("musicOn") : U("musicOff"))); bm.classList.toggle("off", !state.music); }
  [["#bSound", state.sound, state.sound ? U("soundOn") : U("soundOff")], ["#bSfx", SFX.on, SFX.on ? U("sfxOn") : U("sfxOff")], ["#bMusic", state.music, state.music ? U("musicOn") : U("musicOff")]].forEach(([id, on, lab]) => { const el = $(id); if (el) { el.title = lab; el.setAttribute("aria-label", lab); el.setAttribute("aria-pressed", on ? "true" : "false"); } });
  $("#bTour").textContent = state.tour ? "■ " + U("stopTour") : "▶ " + U("tour");
  $("#tourNext").style.display = state.tour ? "" : "none";
  $("#walls").style.display = state.loc.type === "room" ? "" : "none";
  $("#bView").style.display = state.loc.type === "village" && !state.tour ? "" : "none";
  $("#bView").innerHTML = AV.fp ? "🧍 <span class=\"lbl\">" + U("tp") + "</span>" : "👁 <span class=\"lbl\">" + U("fp") + "</span>";
  $("#bBack").style.display = state.loc.type === "village" ? "none" : "";
  $("#bBack").innerHTML = "⟵ <span class=\"lbl\">" + (state.loc.type === "room" ? U("toHall") : U("toVillage")) + "</span>";
  $("#stampCount").textContent = `${FULL.filter(id => state.stamps.has(id)).length}/${FULL.length}`;
  menu.dirty = true;
  if (state.loc.type === "hall") front.dirty = true;
}
function buildHtmlMenu() {
  const box = $("#menuHouses"); if (!box) return;
  box.innerHTML = HOUSES.map(h => `<div class="mh"><button class="mhh" style="background:${h.roof}" data-h="${h.id}">${tx(h.name)}</button>${h.rooms.map(r => `<button class="mr${state.stamps.has(r.id) ? " st" : ""}" data-r="${r.id}">${r.full ? "★ " : ""}${tx(r.name)}</button>`).join("")}</div>`).join("");
  box.querySelectorAll("[data-h]").forEach(b => (b.onclick = () => { openHtmlMenu(false); enterHall(b.dataset.h); }));
  box.querySelectorAll("[data-r]").forEach(b => (b.onclick = () => { openHtmlMenu(false); enterRoom(b.dataset.r); }));
  $("#passport").innerHTML = FULL.map(id => `<span class="stamp${state.stamps.has(id) ? " on" : ""}" style="--c:${ROOMS[id].house.roof}" title="${tx(ROOMS[id].room.name)}">${state.stamps.has(id) ? "✔" : "?"}<small>${tx(ROOMS[id].room.name).split("·")[0].trim()}</small></span>`).join("");
}
function openHtmlMenu(on) { buildHtmlMenu(); $("#menu").classList.toggle("on", on === undefined ? !$("#menu").classList.contains("on") : on); }
function beginFree(fromVR) {
  state.started = true; $("#intro").classList.add("off"); $("#hud").classList.add("on");
  placeAvatar(new THREE.Vector3(0, 0, 31), Math.PI);
  if (!fromVR) villageCam(); setGuide(tx(GUIDE.intro));
  const hash = decodeURIComponent(location.hash.slice(1)); if (ROOMS[hash]) enterRoom(hash); else if (HOUSES.find(h => h.id === hash)) enterHall(hash);
}

// Düğmeler
$("#bStart").onclick = () => beginFree();
$("#bStartTour").onclick = () => { beginFree(); setTimeout(startTour, 300); };
const vrTap = () => { if (document.body.classList.contains("novr")) toast(U("vrHow")); else enterVR(); };
$("#bVRintro").onclick = vrTap; $("#bVR").onclick = vrTap; $("#bigVR").onclick = vrTap; $("#bView").onclick = () => toggleFP();
$("#bLangIntro").onclick = $("#bLang").onclick = () => setLang(L() === "tr" ? "en" : "tr");
$("#bSound").onclick = toggleSound; $("#bSfx").onclick = toggleSfx; $("#bMusic").onclick = toggleMusic;
state.music = store.get("music", true);
SFX.on = store.get("sfx", true);
["pointerdown", "keydown", "touchend"].forEach(ev => addEventListener(ev, unlockAudio, { capture: true, passive: true }));
Panel.onPress = h => sfx(h.drag ? "grab" : "click");
$("#bTour").onclick = () => (state.tour ? stopTour() : startTour());
$("#tourNext").onclick = tourNext;
$("#bMenu").onclick = () => openHtmlMenu();
$("#menuClose").onclick = () => openHtmlMenu(false);
$("#bBack").onclick = () => (state.loc.type === "room" ? enterHall(state.loc.house) : toVillage(state.loc.house));
$("#bHome").onclick = () => { openHtmlMenu(false); toVillage(state.loc.house); };
document.querySelectorAll("#walls [data-w]").forEach(b => (b.onclick = () => focusWall(b.dataset.w)));
$("#badge").onclick = () => $("#badge").classList.remove("on");
$("#flatClose").onclick = () => { flatOn = false; showFlat(); };
$("#flatBackBtn").onclick = () => (state.loc.type === "room" ? enterHall(state.loc.house) : toVillage(state.loc.house));
document.querySelectorAll("#flatBar [data-w]").forEach(b => (b.onclick = () => focusWall(b.dataset.w)));
$("#bNewVisitor").onclick = () => { if (confirm(U("newVisitor") + "?")) { openHtmlMenu(false); resetVisitor(); } };
canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); setTimeout(() => location.reload(), 300); });
$("#bZoom").onclick = () => { if (state.loc.type === "room" && currentProp && (state.wall || "front") === "front") { state.zoomProp = !state.zoomProp; flatOn = true; } else flatOn = !flatOn; showFlat(); };
$("#guideRobot").onclick = () => setGuide(guideFor());
// VR düğmesi: tarayıcı immersive-vr destekliyorsa görünür (Quest, masaüstü, telefonda VR Box / Cardboard)
document.body.classList.add("novr");
if (navigator.xr) navigator.xr.isSessionSupported("immersive-vr").then(ok => { if (ok) document.body.classList.remove("novr"); }).catch(() => { });

// Başlangıç kamerası (giriş ekranının arkasında köy görünür)
camera.position.set(-30, 30, 70); controls.target.set(0, 2, 0); state.wall = "front"; setOrbitVillage(); onResize();
(document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { setLang(state.lang); });
window.MK = { _music: musicInfo,
  _shot(p, t) { const c = camera.clone(); c.position.set(...p); c.lookAt(...t); c.updateMatrixWorld(); renderer.render(scene, c); return renderer.domElement.toDataURL('image/png'); },
  _gaze(o, tgt, secs) { const st = ctrls[0]; const saved = st.src; st.src = { targetRayMode: 'gaze', handedness: 'none', gamepad: null }; st.c.position.copy(o); st.c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, -1), tgt.clone().sub(o).normalize()); st.c.updateMatrix(); st.c.updateMatrixWorld(true); for (let t = 0; t < secs; t += 0.05) xrInput(0.05); st.src = saved; return { loc: state.loc, fired: st.fired, dk: st.dk, hit: st.hit && (st.hit.object.name || st.hit.object.type), d: st.hit && st.hit.distance }; },
  _dk(o, tgt) { const r = new THREE.Raycaster(o, tgt.clone().sub(o).normalize()); const h = pick(r); if (!h) return 'nohit'; const P = h.object.userData.panel; return { key: dwellKey(h), uv: h.uv, xy: P && P.toXY(h.uv), n: P && P.hits.length }; },
  _xrEvt(type) { renderer.xr.dispatchEvent({ type }); },
  _world(n, px, py) { const P = ({ front, left, right, menu })[n]; return P.mesh.localToWorld(new THREE.Vector3((px / P.w - 0.5) * P.worldW, (0.5 - py / P.h) * P.worldH, 0)); },
  _screen(n, px, py) { const v = this._world(n, px, py).project(camera); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; },
  _hash(n) { const d = ({ front, left, right, menu })[n].canvas.toDataURL(); let h = 0; for (let i = 0; i < d.length; i += 7) h = (h * 31 + d.charCodeAt(i)) | 0; return h; },
  _well: () => WELL, _avr: AVR, _pose: (k, ph, t) => poseAvatar(k, ph, t), _qual: QUAL, _applyQuality: applyQuality, renderer,
  _vr(o, tgt) { const c = new THREE.Object3D(); c.position.copy(o); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, -1), tgt.clone().sub(o).normalize()); c.updateMatrixWorld(); const st = { c, panel: null }; onSelectStart(st); return { panel: st.panel && st.panel.name }; },
  _uiHits: n => ({ front, left, right, menu })[n].hits.map(h => [Math.round(h.x), Math.round(h.y), Math.round(h.w), Math.round(h.h)]), dolly, toggleMenu, state, enterRoom, enterHall, toVillage, startTour, focusWall, setLang, award, panels: { front, left, right, menu }, sim: () => currentSim, camera, scene, heightAt, info: () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles, tex: renderer.info.memory.textures, geo: renderer.info.memory.geometries }), AV, walkTo, toggleFP, enterHouse, controls, HOUSES };
