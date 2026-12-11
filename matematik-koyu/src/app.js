// Matematik Köyü · Ana uygulama (Three.js + WebXR)
// Tasarım: İhsan Tahiroğlu
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { SITE, UI as STR, GUIDE, HOUSES, TOUR } from "./data.js";
import { Panel, FONT } from "./ui.js";
import { makeSim } from "./sims.js";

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
const sun = new THREE.DirectionalLight("#fff3dd", 1.6); sun.position.set(30, 50, 20); scene.add(sun);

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
const village = new THREE.Group(); scene.add(village);
const interactive = { village: [], interior: [] };
const R_HOUSE = 24;
const housePos = HOUSES.map((h, i) => { const a = (-144 + i * 72) * Math.PI / 180; return new THREE.Vector3(R_HOUSE * Math.sin(a), 0, -R_HOUSE * Math.cos(a)); });
const paths = housePos.map(p => [0, 0, p.x * 0.82, p.z * 0.82]).concat([[0, 0, 0, 70]]);

{ // Arazi
  const g = new THREE.PlaneGeometry(260, 260, 130, 130); g.rotateX(-Math.PI / 2);
  const pos = g.attributes.position, col = [], c = new THREE.Color(), R = rng(7);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), y = heightAt(x, z); pos.setY(i, y);
    const dp = Math.min(...paths.map(p => distSeg(x, z, ...p)));
    if (dp < 1.8) c.set("#D9C29A"); else c.setHSL(0.27 + R() * 0.04, 0.45, 0.42 + R() * 0.06 + y * 0.006);
    col.push(c.r, c.g, c.b);
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
  const terrain = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }));
  village.add(terrain);
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(12.5, 48).rotateX(-Math.PI / 2), lam("#CFC6B6")); plaza.position.y = 0.03; village.add(plaza);
  const ring = new THREE.Mesh(new THREE.RingGeometry(12.5, 13.2, 48).rotateX(-Math.PI / 2), lam("#A89F90")); ring.position.y = 0.04; village.add(ring);
  // Kuyu (meydan ortası)
  const well = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.5, 0.9, 20, 1, true), lam("#9E9385")); well.position.y = 0.45; well.material.side = THREE.DoubleSide; village.add(well);
  const water = new THREE.Mesh(new THREE.CircleGeometry(1.35, 20).rotateX(-Math.PI / 2), lam("#4FA3D1")); water.position.y = 0.6; village.add(water);
}

{ // Gökyüzü kubbesi (gradyan)
  const g = new THREE.SphereGeometry(240, 24, 12), col = [], c1 = new THREE.Color("#5FA8E0"), c2 = new THREE.Color("#DDF1FB"), c = new THREE.Color();
  for (let i = 0; i < g.attributes.position.count; i++) { const y = g.attributes.position.getY(i) / 240; c.lerpColors(c2, c1, Math.max(0, y) ** 0.6); col.push(c.r, c.g, c.b); }
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  village.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })));
  // Meydan: lambalar, banklar, çiçek tarhları
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2 + 0.26, x = Math.sin(a) * 13.8, z = Math.cos(a) * 13.8;
    if (Math.abs(x) < 3 && z > 0) continue;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 3.4, 8), lam("#2B2140")); pole.position.set(x, 1.7, z); village.add(pole);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 8), new THREE.MeshBasicMaterial({ color: "#FFE8A3" })); bulb.position.set(x, 3.5, z); village.add(bulb);
    const b2 = a + 0.38, bx = Math.sin(b2) * 11.6, bz = Math.cos(b2) * 11.6;
    const bench = new THREE.Group(); bench.position.set(bx, 0, bz); bench.rotation.y = b2 + Math.PI; village.add(bench);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.12, 0.5), lam("#8D6E63")); seat.position.y = 0.48; bench.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.45, 0.1), lam("#8D6E63")); back.position.set(0, 0.8, 0.22); bench.add(back);
    [-0.75, 0.75].forEach(lx => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.48, 0.45), lam("#4E342E")); l.position.set(lx, 0.24, 0); bench.add(l); });
  }
  const FL = ["#E63946", "#FFB703", "#F4A1C1", "#FFFFFF", "#8E6CC7"], R2 = rng(11);
  const flowerG = new THREE.SphereGeometry(0.13, 6, 4), fm = new THREE.InstancedMesh(flowerG, new THREE.MeshLambertMaterial({ color: "#fff" }), 360), M = new THREE.Matrix4(), cc = new THREE.Color();
  for (let i = 0; i < 360; i++) { const a = R2() * Math.PI * 2, r = 13.4 + R2() * 1.4, x = Math.sin(a) * r, z = Math.cos(a) * r; if (paths.some(pp => distSeg(x, z, ...pp) < 2.2)) { M.makeTranslation(0, -10, 0); } else M.makeTranslation(x, heightAt(x, z) + 0.15, z); fm.setMatrixAt(i, M); fm.setColorAt(i, cc.set(FL[i % 5])); }
  village.add(fm);
}

// Evler
const houseSigns = [];
HOUSES.forEach((h, i) => {
  const p = housePos[i], g = new THREE.Group(); g.position.copy(p); g.position.y = heightAt(p.x, p.z);
  g.rotation.y = Math.atan2(-p.x, -p.z); village.add(g);
  const sel = () => enterHall(h.id);
  const body = new THREE.Mesh(new THREE.BoxGeometry(8, 4.5, 7), lam(h.color)); body.position.y = 2.25; g.add(body);
  const found = new THREE.Mesh(new THREE.BoxGeometry(8.4, 1, 7.4), lam("#8C8377")); found.position.y = -0.3; g.add(found);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(6.4, 3.2, 4), lam(h.roof)); roof.rotation.y = Math.PI / 4; roof.position.y = 6.1; roof.scale.set(1, 1, 0.9); g.add(roof);
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.7, 0.25), lam("#6D4C41")); door.position.set(0, 1.35, 3.55); g.add(door);
  [-2.6, 2.6].forEach(x => { const w = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.1, 0.2), lam("#CDEBFA")); w.position.set(x, 2.5, 3.55); g.add(w); });
  const ch = new THREE.Mesh(new THREE.BoxGeometry(0.7, 2, 0.7), lam("#8D6E63")); ch.position.set(2, 6.6, -1); g.add(ch);
  const sign = signTex(() => tx(h.name), h.roof); houseSigns.push(sign);
  const sp = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 1.2), new THREE.MeshBasicMaterial({ map: sign.tex, transparent: true })); sp.position.set(0, 3.55, 3.62); g.add(sp);
  const spB = sp.clone(); spB.position.set(0, 3.2, -3.62); spB.rotation.y = Math.PI; g.add(spB);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(6.2, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#000", transparent: true, opacity: 0.18, depthWrite: false })); shadow.scale.set(1, 1, 0.95); shadow.position.y = 0.06; g.add(shadow);
  const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: sign.tex, transparent: true, fog: false })); fl.scale.set(7, 1.5, 1); fl.position.y = 9.4; g.add(fl);
  [body, roof, door, sp, spB].forEach(m => { m.userData.onSelect = sel; interactive.village.push(m); });
  h._group = g;
});

// Ağaçlar (InstancedMesh, her biri zemin yüksekliğinde)
{
  const R = rng(42), trees = [];
  const avoid = [...housePos.map(p => [p.x, p.z, 9]), [0, 0, 15], [0, 40, 6]];
  for (let t = 0; t < 6000 && trees.length < 380; t++) {
    const a = R() * Math.PI * 2, r = 15 + R() * 105, x = Math.sin(a) * r, z = Math.cos(a) * r;
    if (avoid.some(([ax, az, ar]) => Math.hypot(x - ax, z - az) < ar)) continue;
    if (paths.some(p => distSeg(x, z, ...p) < 3.2)) continue;
    if (decorSpots().some(([dx, dz]) => Math.hypot(x - dx, z - dz) < 5)) continue;
    trees.push([x, z, 0.7 + R() * 0.7, R()]);
  }
  const crownG = new THREE.ConeGeometry(1.4, 3.4, 7); crownG.translate(0, 2.9, 0);
  const roundG = new THREE.IcosahedronGeometry(1.5, 0); roundG.translate(0, 2.7, 0);
  const trunkG = new THREE.CylinderGeometry(0.18, 0.26, 1.4, 6); trunkG.translate(0, 0.7, 0);
  const cones = trees.filter(t => t[3] < 0.55), rounds = trees.filter(t => t[3] >= 0.55);
  const im = (geo, mat, list, tint) => { const m = new THREE.InstancedMesh(geo, mat, list.length), M = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(); list.forEach(([x, z, s, k], i) => { q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), k * 6.28); M.compose(new THREE.Vector3(x, heightAt(x, z) - 0.12, z), q, new THREE.Vector3(s, s, s)); m.setMatrixAt(i, M); if (tint) { c.setHSL(0.28 + k * 0.08, 0.5, 0.3 + k * 0.1); m.setColorAt(i, c); } }); village.add(m); return m; };
  im(trunkG, lam("#7A5A3C"), trees);
  const shG = new THREE.CircleGeometry(1.5, 12).rotateX(-Math.PI / 2); shG.translate(0, 0.16, 0);
  im(shG, new THREE.MeshBasicMaterial({ color: "#000", transparent: true, opacity: 0.16, depthWrite: false }), trees);
  im(crownG, lam("#ffffff"), cones, true);
  im(roundG, new THREE.MeshLambertMaterial({ color: "#ffffff", flatShading: true }), rounds, true);
}
function decorSpots() { // değirmen, ayçiçeği, zar
  const side = (i, d) => { const p = housePos[i]; const tng = new THREE.Vector3(-p.z, 0, p.x).normalize(); return [p.x * 1.05 + tng.x * d, p.z * 1.05 + tng.z * d]; };
  return [side(3, 9.5), side(2, -9.5), side(4, 9)];
}
// Değirmen (Geometri Evi yanında), ayçiçeği (Cebir Evi yanında), dev zar (Veri Evi yanında)
let blades;
{
  const [wx, wz] = decorSpots()[0], y0 = heightAt(wx, wz);
  const mill = new THREE.Group(); mill.position.set(wx, y0, wz); mill.rotation.y = Math.atan2(-wx, -wz); village.add(mill);
  const tw = new THREE.Mesh(new THREE.CylinderGeometry(1, 1.6, 6.5, 8), lam("#F1E3C8")); tw.position.y = 3.25; mill.add(tw);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(1.4, 1.6, 8), lam("#2F6690")); cap.position.y = 7.3; mill.add(cap);
  blades = new THREE.Group(); blades.position.set(0, 6, 1.4); mill.add(blades);
  [0, 1, 2, 3].forEach((c, i) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 3.6, 0.08), lam("#F4F1EA")); b.position.y = 1.9; const pv = new THREE.Group(); pv.rotation.z = i * Math.PI / 2; pv.add(b); blades.add(pv); });
  blades.add(new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8), lam("#2B2140")));
}
{
  const [sx, sz] = decorSpots()[1], y0 = heightAt(sx, sz);
  const fl = new THREE.Group(); fl.position.set(sx, y0, sz); fl.rotation.y = Math.atan2(-sx, -sz); village.add(fl);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 3, 6), lam("#4F772D")); stem.position.y = 1.5; fl.add(stem);
  const head = new THREE.Group(); head.position.y = 3.2; head.rotation.x = -0.25; fl.add(head);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(1.25, 32), lam("#3E2723")); head.add(disc);
  const N = 260, seedG = new THREE.SphereGeometry(0.045, 6, 4), seeds = new THREE.InstancedMesh(seedG, lam("#FFB703"), N), M = new THREE.Matrix4(), GA = 137.508 * Math.PI / 180;
  for (let i = 0; i < N; i++) { const r = 1.15 * Math.sqrt(i / N), a = i * GA; M.makeTranslation(r * Math.cos(a), r * Math.sin(a), 0.03); seeds.setMatrixAt(i, M); }
  head.add(seeds);
  for (let i = 0; i < 21; i++) { const pt = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.9, 4), lam("#FFD60A")); const a = i / 21 * Math.PI * 2; pt.position.set(Math.cos(a) * 1.55, Math.sin(a) * 1.55, 0); pt.rotation.z = a - Math.PI / 2; head.add(pt); }
}
{
  const [dx, dz] = decorSpots()[2], y0 = heightAt(dx, dz);
  const faces = [3, 4, 1, 6, 2, 5].map(v => new THREE.MeshLambertMaterial({ map: textTex(256, 256, (c, w) => { c.fillStyle = "#fff"; rr(c, 0, 0, w, w, 40); c.fill(); c.fillStyle = "#2B2140"; ({ 1: [[.5, .5]], 2: [[.27, .27], [.73, .73]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.27, .27], [.73, .27], [.27, .73], [.73, .73]], 5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.27, .22], [.73, .22], [.27, .5], [.73, .5], [.27, .78], [.73, .78]] })[v].forEach(([a, b]) => { c.beginPath(); c.arc(a * w, b * w, 22, 0, 7); c.fill(); }); }).tex }));
  const dice = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, 1.6), faces); dice.position.set(dx, y0 + 0.8, dz); dice.rotation.y = 0.5; village.add(dice);
}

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
    c.fillStyle = "#6B4A9E"; c.font = `900 54px ${FONT}`; c.textAlign = "center"; c.fillText(U("designer"), w / 2, 80);
    if (IMG.ihsan.complete && IMG.ihsan.naturalWidth) { c.save(); c.beginPath(); c.arc(w / 2, 320, 200, 0, 7); c.clip(); c.drawImage(IMG.ihsan, w / 2 - 200, 120, 400, 400); c.restore(); }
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
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.46, 0.46), lam("#F1F3FF")); head.position.y = 1.18; robot.add(head);
  const face = textTex(256, 220, (c, w, h) => { c.fillStyle = "#1B1340"; rr(c, 0, 0, w, h, 40); c.fill(); c.fillStyle = "#5EE7FF"; c.beginPath(); c.ellipse(80, 95, 22, 32, 0, 0, 7); c.ellipse(176, 95, 22, 32, 0, 0, 7); c.fill(); c.strokeStyle = "#5EE7FF"; c.lineWidth = 10; c.beginPath(); c.arc(128, 135, 40, 0.25, Math.PI - 0.25); c.stroke(); });
  const fm = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.36), new THREE.MeshBasicMaterial({ map: face.tex })); fm.position.set(0, 1.18, 0.235); robot.add(fm);
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.3, 20, 14), lam("#6B4A9E")); body.position.y = 0.72; body.scale.y = 1.1; robot.add(body);
  const belly = new THREE.Mesh(new THREE.CircleGeometry(0.12, 20), new THREE.MeshBasicMaterial({ map: textTex(128, 128, (c) => { c.fillStyle = "#FFD166"; c.beginPath(); c.arc(64, 64, 64, 0, 7); c.fill(); c.fillStyle = "#2B2140"; c.font = `900 90px ${FONT}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("π", 64, 70); }).tex })); belly.position.set(0, 0.74, 0.31); robot.add(belly);
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.22, 6), lam("#2B2140")); ant.position.y = 1.52; robot.add(ant);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshBasicMaterial({ color: "#FFB703" })); tip.position.y = 1.65; robot.add(tip);
  const ringM = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 8, 30), new THREE.MeshBasicMaterial({ color: "#5EE7FF" })); ringM.rotation.x = Math.PI / 2; ringM.position.y = 0.32; robot.add(ringM);
  const bs = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubble.tex, transparent: true, fog: false })); bs.scale.set(1.5, 0.59, 1); bs.position.y = 2.0; robot.add(bs);
  robot.userData.bubble = bs; robot.userData.onSelect = () => { if (state.tour) tourNext(); else if (renderer.xr.isPresenting) toggleMenu(true); else setGuide(guideFor()); };
  [head, fm, body, belly].forEach(m => { m.userData.select = robot; });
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
function hallView(h) {
  return {
    draw(ui) {
      ui.bg("#FFF8EC", h.roof); ui.header(tx(h.name), h.roof, U("hallTitle"));
      ui.text(tx(h.desc), 40, 120, { size: 32, maxW: 1200, color: "#2B2140" });
      h.rooms.forEach((r, i) => {
        const y = 230 + i * 128;
        ui.button(40, y, 1200, 108, "", () => enterRoom(r.id), { fill: r.full ? h.roof : "#8C7BA5" });
        ui.text((r.full ? "★ " : "") + tx(r.name), 80, y + 54, { size: 38, baseline: "middle", color: "#fff", weight: 900, maxW: 900 });
        ui.text((state.stamps.has(r.id) ? "✔ " : "") + (r.full ? U("full") : U("short")), 1210, y + 54, { size: 26, baseline: "middle", align: "right", color: "#fff" });
      });
      ui.text(U("vrHelp"), 40, 760, { size: 22, color: "#6b5f80" });
    }
  };
}
function infoView(h, r) {
  let tab = "history";
  return {
    draw(ui) {
      ui.bg("#FFF8EC", h.roof); ui.header(tx(r.name), h.roof, r.full ? "★" : "");
      const ih = ui.text(tx(r.intro), 36, 112, { size: 27, maxW: 950, color: "#2B2140", weight: 800, maxLines: 5 });
      const ty = Math.max(250, 112 + ih + 14);
      [["history", U("history")], ["origin", U("origin")], ["daily", U("daily")]].forEach(([k, lab], i) => ui.button(36 + i * 322, ty, 308, 62, lab, () => { tab = k; }, { active: tab === k, fill: h.roof, size: 24 }));
      ui.rect(36, ty + 76, 952, (r.link ? 610 : 690) - ty - 76, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
      ui.text(tx(r[tab]), 60, ty + 96, { size: 31, maxW: 905, color: "#2B2140", weight: 700, maxLines: Math.floor(((r.link ? 600 : 680) - ty - 96) / 40.3) });
      if (r.link) {
        if (renderer.xr.isPresenting) ui.text(U("originalVr") + r.link.replace("https://", ""), 36, 640, { size: 22, color: "#6b5f80", maxW: 950 });
        else ui.button(36, 625, 952, 70, U("openOriginal"), () => window.open(r.link, "_blank", "noopener"), { fill: "#2A9D8F", size: 26 });
      }
    }
  };
}
function socraticView(h, r) {
  let i = 0, hint = false, ans = false; const Q = r.socratic || [];
  return {
    draw(ui) {
      ui.bg("#FFF8EC", h.roof); ui.header(U("socratic"), h.roof, Q.length ? `${i + 1}/${Q.length}` : "");
      if (!Q.length) return;
      const q = Q[i]; let y = 120;
      y += ui.text(tx(q.q), 36, y, { size: 36, maxW: 950, weight: 900 }) + 20;
      ui.button(36, y, 300, 66, U("hint"), () => { hint = true; }, { active: hint, fill: "#E9C46A", color: "#2B2140", size: 26 });
      ui.button(350, y, 320, 66, U("answer"), () => { ans = true; hint = true; }, { active: ans, fill: h.roof, size: 26 });
      ui.button(684, y, 304, 66, i < Q.length - 1 ? U("nextQ") : U("restartQ"), () => { i = (i + 1) % Q.length; hint = ans = false; }, { fill: "#6B4A9E", size: 26 });
      y += 90;
      if (hint) { ui.rect(36, y, 952, 120, { fill: "#FFF1C1", r: 16 }); ui.text("💡 " + tx(q.h), 56, y + 16, { size: 27, maxW: 910, maxLines: 3 }); y += 136; }
      if (ans) { const hh = Math.min(700 - y, 240); ui.rect(36, y, 952, hh, { fill: "#E3F4EF", r: 16 }); ui.text(tx(q.a), 56, y + 16, { size: 28, maxW: 910, weight: 800, maxLines: Math.floor((hh - 20) / 36) }); }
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
  hemi.groundColor.set(inside ? "#D8C7A8" : "#6f8f52");
  if (!inside && !renderer.xr.isPresenting) setOrbitVillage(); // oda kamera ayarları köyde kalmasın (bej ekran hatası)
}
function enterHall(hid) {
  fade(() => {
    const h = HOUSES.find(x => x.id === hid); clearInterior(); setWorld(true);
    state.loc = { type: "hall", house: hid };
    shellMat.color.set(h.color).lerp(new THREE.Color("#ffffff"), 0.55);
    front.setView(hallView(h)); left.mesh.visible = right.mesh.visible = false;
    h.rooms.forEach((r, i) => placeDoor(makeDoor(() => tx(r.name), h.roof, r.full, () => enterRoom(r.id)), i < 2 ? "left" : "right", i % 2 ? 2.2 : -2.2));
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
    state.loc = { type: "room", house: h.id, room: rid };
    state.visited.add(rid); store.set("visited", [...state.visited]);
    shellMat.color.set(h.color).lerp(new THREE.Color("#ffffff"), 0.6);
    const sim = makeSim(r.sim, { lang: L, color: h.roof, award: () => award(rid), redraw: () => (front.dirty = true), subtitle: () => (r.full ? "★" : "") });
    currentSim = sim; front.setView(sim);
    left.setView(infoView(h, r)); right.setView(socraticView(h, r)); left.mesh.visible = right.mesh.visible = true;
    if (sim.prop) { currentProp = sim.prop; currentProp.position.set(...(sim.propPos || [0, 0, -2.5])); interior.add(currentProp); }
    placeDoor(makeDoor(() => U("toHall"), h.roof, false, () => enterHall(h.id)), "back", -1.6);
    placeDoor(makeDoor(() => U("toVillage"), "#6D4C41", false, () => toVillage(h.id)), "back", 1.6);
    interactive.interior = [front.mesh, left.mesh, right.mesh, floor, ...doorsG.children.flatMap(g => g.userData.items)];
    if (currentProp) currentProp.traverse(o => { if (o.isMesh) interactive.interior.push(o); });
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
    if (fromHouse) { const i = HOUSES.findIndex(h => h.id === fromHouse); const p = housePos[i]; pos = p.clone().multiplyScalar(0.62); yaw = Math.atan2(p.x, p.z); }
    placeUser(pos, yaw);
    if (!renderer.xr.isPresenting) {
      if (fromHouse) { const p = housePos[HOUSES.findIndex(h => h.id === fromHouse)]; flyTo(p.clone().multiplyScalar(0.25).add(new THREE.Vector3(0, 9, 0)).add(p.clone().normalize().multiplyScalar(-10)), p.clone().multiplyScalar(0.6)); }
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
function setOrbitVillage() { controls.enableZoom = true; controls.enablePan = true; controls.minDistance = 5; controls.maxDistance = 120; controls.maxPolarAngle = 1.45; controls.minPolarAngle = 0.1; controls.rotateSpeed = 0.8; controls.screenSpacePanning = false; }
function setOrbitRoom() { controls.enableZoom = false; controls.enablePan = false; controls.minDistance = controls.maxDistance = 0.01; controls.minPolarAngle = 0.6; controls.maxPolarAngle = 2.4; controls.rotateSpeed = -0.35; }
function villageCam() { setOrbitVillage(); flyTo(new THREE.Vector3(0, 21, 27), new THREE.Vector3(0, 1, -6)); }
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

// ───────── Damgalar ─────────
function award(rid) {
  if (state.tour) return; // turdaki gösterimler damga vermez
  if (!FULL.includes(rid) || state.stamps.has(rid)) return;
  state.stamps.add(rid); store.set("stamps", [...state.stamps]);
  const all = FULL.every(id => state.stamps.has(id));
  setGuide(all ? tx(GUIDE.badge) : tx(GUIDE.stamp) + " " + tx(ROOMS[rid].room.name));
  toast((all ? "🏅 " : "🟣 ") + U("stampGot") + tx(ROOMS[rid].room.name));
  if (all) { showBadge(); if (renderer.xr.isPresenting) { menuMode = "passport"; toggleMenu(true); } }
  updateHUD();
}

function resetVisitor() {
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
function speak(text) {
  if (!("speechSynthesis" in window)) return; speechSynthesis.cancel();
  if (!state.sound || !text) return;
  const u = new SpeechSynthesisUtterance(text); u.lang = L() === "tr" ? "tr-TR" : "en-US"; u.rate = 1;
  const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith(L())); if (v) u.voice = v;
  speechSynthesis.speak(u);
}

// ───────── 3 dakikalık tur ─────────
function startTour() { state.tour = { i: -1, timer: null }; tourNext(); updateHUD(); }
function stopTour() { if (state.tour) clearTimeout(state.tour.timer); state.tour = null; updateHUD(); showFlat(); }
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
function fade(mid) { fadeState = { t: 0, mid, done: false }; }

// ───────── VR menüsü (kanvas paneli) ─────────
const menu = new Panel({ w: 1024, h: 760, worldW: 1.0, name: "menu" }); menu.mesh.visible = false; scene.add(menu.mesh);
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
    const B = (i, lab, fn, o = {}) => ui.button(40 + (i % 3) * 320, 120 + Math.floor(i / 3) * 100, 300, 84, lab, fn, Object.assign({ size: 28 }, o));
    B(0, U("toVillage"), () => { toggleMenu(false); toVillage(state.loc.house); }, { disabled: state.loc.type === "village" });
    B(1, U("toHall"), () => { toggleMenu(false); enterHall(state.loc.house); }, { disabled: state.loc.type !== "room" });
    B(2, "TR / EN", () => setLang(L() === "tr" ? "en" : "tr"), { fill: "#2A9D8F" });
    B(3, state.sound ? U("soundOn") : U("soundOff"), () => toggleSound(), { active: state.sound, fill: "#2A9D8F" });
    B(4, state.tour ? U("stopTour") : U("tour"), () => { toggleMenu(false); state.tour ? stopTour() : startTour(); }, { fill: "#E76F51" });
    B(5, state.tour ? U("next") : U("passport"), () => { if (state.tour) { toggleMenu(false); tourNext(); } else menuMode = "passport"; }, { fill: "#E76F51" });
    ui.text(U("rooms"), 40, 330, { size: 26, color: "#6b5f80" });
    HOUSES.forEach((h, i) => ui.button(40 + (i % 3) * 320, 370 + Math.floor(i / 3) * 96, 300, 82, tx(h.name), () => { toggleMenu(false); enterHall(h.id); }, { fill: h.roof, size: 24 }));
    ui.button(680, 466, 300, 82, U("credits"), () => { menuMode = "about"; }, { fill: "#8C7BA5", size: 28 });
    ui.button(40, 600, 300, 84, U("exitVR"), () => { const s = renderer.xr.getSession(); if (s) s.end(); }, { fill: "#C0392B", size: 26 });
    ui.button(360, 600, 300, 84, U("newVisitor"), () => resetVisitor(), { fill: "#8C7BA5", size: 24 });
    ui.button(680, 600, 300, 84, U("close"), () => toggleMenu(false), { fill: "#6B4A9E", size: 28 });
    ui.text(U("vrHelp"), 40, 705, { size: 20, color: "#6b5f80", maxW: 950 });
  }
});
function drawPassport(ui, x, y, back) {
  ui.text(`${U("stamps")}: ${FULL.filter(id => state.stamps.has(id)).length}/${FULL.length}`, x, y, { size: 32, weight: 900 });
  FULL.forEach((id, i) => {
    const cx = x + 110 + (i % 4) * 235, cy = y + 150 + Math.floor(i / 4) * 210, on = state.stamps.has(id), r = ROOMS[id];
    ui.circle(cx, cy, 70, on ? r.house.roof : "#EEE7F5", on ? "#2B2140" : "#C9BFD8", 5);
    ui.text(on ? "✔" : "?", cx, cy + 2, { size: 56, align: "center", baseline: "middle", color: on ? "#fff" : "#C9BFD8", weight: 900 });
    ui.text(tx(r.room.name).split("·")[0].trim(), cx, cy + 82, { size: 20, align: "center", maxW: 220, maxLines: 2 });
  });
  const all = FULL.every(id => state.stamps.has(id));
  ui.text(all ? "🏅 " + U("badgeText") : "", x, y + 480, { size: 28, weight: 900, color: "#2A9D8F", maxW: 940 });
  ui.button(x + 20, y + 520, 300, 80, U("back"), back, { fill: "#8C7BA5" });
}
function toggleMenu(on) {
  if (!renderer.xr.isPresenting) { openHtmlMenu(on); return; }
  if (on === undefined) on = !menu.mesh.visible;
  menu.mesh.visible = on; if (!on) { menuMode = "main"; return; }
  menu.dirty = true;
  const cp = new THREE.Vector3(), cq = new THREE.Quaternion(); camera.getWorldPosition(cp); camera.getWorldQuaternion(cq);
  const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(cq); fwd.y = 0; fwd.normalize();
  menu.mesh.position.copy(cp).addScaledVector(fwd, 1.2); menu.mesh.position.y = cp.y - 0.12;
  menu.mesh.lookAt(cp.x, menu.mesh.position.y, cp.z);
}

// ───────── Girdi: düz ekran (fare / dokunmatik) ─────────
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
let activePanel = null, down = null;
function targets() {
  const t = state.loc.type === "village" ? interactive.village.slice() : interactive.interior.slice();
  t.push(robot.children[0], robot.children[1], robot.children[2]); if (menu.mesh.visible) t.push(menu.mesh); return t;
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
  const hits = raycaster.intersectObjects(targets(), false);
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
  if (h && h.object.userData.panel && h.uv) {
    const p = h.object.userData.panel;
    if (p.pointer("down", h.uv)) { activePanel = p; e.stopImmediatePropagation(); canvas.setPointerCapture(e.pointerId); }
  }
}, true);
canvas.addEventListener("pointermove", e => {
  setNdc(e);
  if (activePanel) { const h = ray.intersectObject(activePanel.mesh, false)[0]; if (h && h.uv) activePanel.pointer("move", h.uv); e.stopImmediatePropagation(); return; }
  if (e.pointerType === "mouse") { const h = pick(ray); [front, left, right].forEach(p => p.hoverAt(h && h.object === p.mesh ? h.uv : null)); canvas.style.cursor = h && (h.object.userData.panel ? h.object.userData.panel.isHit(h.uv) : selectable(h.object)) ? "pointer" : "grab"; }
}, true);
canvas.addEventListener("pointerup", e => {
  if (activePanel) { setNdc(e); const h = ray.intersectObject(activePanel.mesh, false)[0]; activePanel.pointer("up", h && h.uv ? h.uv : { x: 0, y: 0 }); activePanel = null; e.stopImmediatePropagation(); return; }
  if (!down) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
  if (moved < 8 && performance.now() - down.t < 700) { setNdc(e); const h = pick(ray); if (h) { const s = selectable(h.object); if (s) s.userData.onSelect(); } }
  down = null;
}, true);

// ───────── Girdi: VR kontrolcüleri (ışın + tetik, çubukla yürüme, ışınlanma) ─────────
const ctrls = [0, 1].map(i => {
  const c = renderer.xr.getController(i); dolly.add(c);
  const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1)]);
  const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: "#5EE7FF" })); line.scale.z = 6; c.add(line);
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 6), new THREE.MeshBasicMaterial({ color: "#FFB703" })); dot.visible = false; scene.add(dot);
  const grip = renderer.xr.getControllerGrip(i); dolly.add(grip);
  const hand = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.14, 10), lam("#6B4A9E")); hand.rotation.x = Math.PI / 2; grip.add(hand);
  const st = { c, line, dot, src: null, panel: null, hit: null, prevBtn: false, snap: false, dk: null, dt: 0, fired: false };
  c.addEventListener("connected", e => { st.src = e.data; line.visible = e.data.targetRayMode !== "gaze"; if (e.data.targetRayMode === "gaze") { state.gazeMode = true; setGuide(tx(GUIDE.intro) + " " + U("gazeHelp")); } });
  c.addEventListener("disconnected", () => { st.src = null; });
  c.addEventListener("selectstart", () => { if (st.src && st.src.targetRayMode === "gaze") { st.fired = true; st.dt = 0; } onSelectStart(st); });
  c.addEventListener("selectend", () => { if (st.panel) { const h = rayFrom(st).intersectObject(st.panel.mesh, false)[0]; st.panel.pointer("up", h && h.uv ? h.uv : { x: 0, y: 0 }); st.panel = null; } });
  return st;
});
const tmpM = new THREE.Matrix4(), vrRay = new THREE.Raycaster();
function rayFrom(st) { tmpM.identity().extractRotation(st.c.matrixWorld); vrRay.ray.origin.setFromMatrixPosition(st.c.matrixWorld); vrRay.ray.direction.set(0, 0, -1).applyMatrix4(tmpM); vrRay.far = 60; return vrRay; }
const dwellRing = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 32, 1, Math.PI / 2, -Math.PI * 2), new THREE.MeshBasicMaterial({ color: "#FFB703", depthTest: false, transparent: true }));
dwellRing.renderOrder = 20; dwellRing.visible = false; scene.add(dwellRing);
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
  const s = selectable(h.object); if (s) { s.userData.onSelect(); return; }
  if (h.object.userData.teleport) {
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
  flatSave = { p: camera.position.clone(), t: controls.target.clone() };
  controls.enabled = false; document.body.classList.add("inxr"); const fb = $("#flat"); fb.classList.remove("on"); $("#flatBox").innerHTML = "";
  dolly.position.set(0, 0, 0); dolly.rotation.set(0, 0, 0);
  setTimeout(() => placeUser(state.loc.type === "village" ? new THREE.Vector3(0, 0, 31) : new THREE.Vector3(0, 0, currentProp ? 0.4 : 0.5), 0), 300);
  left.dirty = true;
  setGuide(tx(GUIDE.intro) + " " + U("vrHelp"));
});
renderer.xr.addEventListener("sessionend", () => {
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
});
async function enterVR() {
  if (!navigator.xr) return;
  try {
    const s = await navigator.xr.requestSession("immersive-vr", { optionalFeatures: ["local-floor", "bounded-floor"] });
    try { renderer.xr.setReferenceSpaceType("local-floor"); eyeOff = 0; await renderer.xr.setSession(s); }
    catch (e) { renderer.xr.setReferenceSpaceType("local"); eyeOff = 1.6; await renderer.xr.setSession(s); } // zemin desteği yoksa göz yüksekliği ekle
    if (!state.started) beginFree(true);
  } catch (e) { toast("VR: " + e.message); }
}

// ───────── Döngü ─────────
const timer = new THREE.Timer();
renderer.setAnimationLoop((ts) => {
  timer.update(ts); const dt = Math.min(0.05, timer.getDelta()), t = timer.getElapsed();
  if (blades) blades.rotation.z += dt * 0.6;
  // robot
  robot.children[0].position.y = 1.18 + Math.sin(t * 2) * 0.03;
  if (state.loc.type === "village") {
    const goal = new THREE.Vector3();
    if (renderer.xr.isPresenting) { const cp = new THREE.Vector3(), q = new THREE.Quaternion(); camera.getWorldPosition(cp); camera.getWorldQuaternion(q); const f = new THREE.Vector3(0, 0, -1).applyQuaternion(q); f.y = 0; f.normalize(); goal.copy(cp).addScaledVector(f, 2.4).add(new THREE.Vector3(-f.z, 0, f.x).multiplyScalar(-1.2)); }
    else goal.copy(controls.target).add(new THREE.Vector3(1.6, 0, 1.2));
    if (robot.position.distanceTo(goal) > 25) robot.position.copy(goal); else robot.position.lerp(goal, Math.min(1, dt * 1.5));
    robot.position.y = heightAt(robot.position.x, robot.position.z) + 0.15;
    const cp = new THREE.Vector3(); camera.getWorldPosition(cp); robot.rotation.y = Math.atan2(cp.x - robot.position.x, cp.z - robot.position.z);
  } else robot.position.y = 0.1;
  robot.userData.bubble.visible = renderer.xr.isPresenting && !menu.mesh.visible && performance.now() - (state.guideAt || 0) < 12000;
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
    if (state.loc.type === "village" && !fly) { const tg = controls.target; const r = Math.hypot(tg.x, tg.z); if (r > 80) { tg.x *= 80 / r; tg.z *= 80 / r; } tg.y = Math.max(tg.y, heightAt(tg.x, tg.z) + 0.5); const gy = heightAt(camera.position.x, camera.position.z) + 1.2; if (camera.position.y < gy) camera.position.y = gy; }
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
function toggleSound() { state.sound = !state.sound; if (state.sound) speak(state.guide); else if ("speechSynthesis" in window) speechSynthesis.cancel(); updateHUD(); menu.dirty = true; }
function updateHUD() {
  const crumb = $("#crumb"); if (!crumb) return;
  const parts = [U("village")];
  if (state.loc.house) parts.push(tx(HOUSES.find(h => h.id === state.loc.house).name));
  if (state.loc.room) parts.push(tx(ROOMS[state.loc.room].room.name));
  crumb.textContent = parts.join(" › ");
  $("#bSound").textContent = state.sound ? "🔊 " + U("soundOn") : "🔇 " + U("soundOff");
  $("#bTour").textContent = state.tour ? "■ " + U("stopTour") : "▶ " + U("tour");
  $("#tourNext").style.display = state.tour ? "" : "none";
  $("#walls").style.display = state.loc.type === "room" ? "" : "none";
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
  if (!fromVR) villageCam(); setGuide(tx(GUIDE.intro));
  const hash = decodeURIComponent(location.hash.slice(1)); if (ROOMS[hash]) enterRoom(hash); else if (HOUSES.find(h => h.id === hash)) enterHall(hash);
}

// Düğmeler
$("#bStart").onclick = () => beginFree();
$("#bStartTour").onclick = () => { beginFree(); setTimeout(startTour, 300); };
$("#bVRintro").onclick = enterVR; $("#bVR").onclick = enterVR;
$("#bLangIntro").onclick = $("#bLang").onclick = () => setLang(L() === "tr" ? "en" : "tr");
$("#bSound").onclick = toggleSound;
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
window.MK = {
  _gaze(o, tgt, secs) { const st = ctrls[0]; const saved = st.src; st.src = { targetRayMode: 'gaze', handedness: 'none', gamepad: null }; st.c.position.copy(o); st.c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, -1), tgt.clone().sub(o).normalize()); st.c.updateMatrix(); st.c.updateMatrixWorld(true); for (let t = 0; t < secs; t += 0.05) xrInput(0.05); st.src = saved; return { loc: state.loc, fired: st.fired, dk: st.dk, hit: st.hit && (st.hit.object.name || st.hit.object.type), d: st.hit && st.hit.distance }; },
  _dk(o, tgt) { const r = new THREE.Raycaster(o, tgt.clone().sub(o).normalize()); const h = pick(r); if (!h) return 'nohit'; const P = h.object.userData.panel; return { key: dwellKey(h), uv: h.uv, xy: P && P.toXY(h.uv), n: P && P.hits.length }; },
  _xrEvt(type) { renderer.xr.dispatchEvent({ type }); },
  _world(n, px, py) { const P = ({ front, left, right, menu })[n]; return P.mesh.localToWorld(new THREE.Vector3((px / P.w - 0.5) * P.worldW, (0.5 - py / P.h) * P.worldH, 0)); },
  _screen(n, px, py) { const v = this._world(n, px, py).project(camera); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; },
  _hash(n) { const d = ({ front, left, right, menu })[n].canvas.toDataURL(); let h = 0; for (let i = 0; i < d.length; i += 7) h = (h * 31 + d.charCodeAt(i)) | 0; return h; },
  _vr(o, tgt) { const c = new THREE.Object3D(); c.position.copy(o); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, -1), tgt.clone().sub(o).normalize()); c.updateMatrixWorld(); const st = { c, panel: null }; onSelectStart(st); return { panel: st.panel && st.panel.name }; },
  _uiHits: n => ({ front, left, right, menu })[n].hits.map(h => [Math.round(h.x), Math.round(h.y), Math.round(h.w), Math.round(h.h)]), dolly, toggleMenu, state, enterRoom, enterHall, toVillage, startTour, focusWall, setLang, award, panels: { front, left, right, menu }, sim: () => currentSim, camera, scene, heightAt };
