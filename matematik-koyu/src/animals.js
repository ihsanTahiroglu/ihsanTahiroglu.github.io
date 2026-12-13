// Köy hayatı: koyunlar, tavuklar, horoz, kelebekler ve kuşlar.
// Her tür tek bir InstancedMesh (kelebek ve kuşta iki kanat) → az çizim çağrısı; Quest 2 için düşük poligon.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { clone as skClone } from "three/addons/utils/SkeletonUtils.js";
// Hazır modeller (Sketchfab, CC BY 4.0; künyeler deponun README dosyasında).
// Yüklenemezse (çevrimdışı) aşağıdaki el yapımı hayvanlar kalır.
const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const loadGLB = url => loader.loadAsync(url).catch(() => null);
// modeli istenen boya getir: yere oturt, ortala
function fit(obj, h, axis = "y") { obj.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(obj), sz = b.getSize(new THREE.Vector3()), k = h / sz[axis]; obj.scale.multiplyScalar(k); obj.updateMatrixWorld(true); const b2 = new THREE.Box3().setFromObject(obj), c = b2.getCenter(new THREE.Vector3()); obj.position.x -= c.x; obj.position.z -= c.z; obj.position.y -= b2.min.y; }
// Quest 2 için ucuz malzeme (Lambert) ve doğru görünürlük küresi
function shadowy(o) { o.updateMatrixWorld(true); o.traverse(m => { if (!m.isMesh) return; m.castShadow = true; const s = m.material; m.material = new THREE.MeshLambertMaterial({ map: s.map || null, color: s.color ? s.color.clone() : 0xffffff, transparent: s.transparent, alphaTest: s.alphaTest, side: s.side }); m.computeBoundingSphere(); m.boundingSphere.radius *= 1.6; }); }
export function lambertize(o) { shadowy(o); }

const col = (g, c) => { g = g.index ? g.toNonIndexed() : g; const cc = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = cc.r; a[i * 3 + 1] = cc.g; a[i * 3 + 2] = cc.b; } g.setAttribute("color", new THREE.BufferAttribute(a, 3)); g.deleteAttribute("uv"); return g; };
const part = (geo, c, [x, y, z] = [0, 0, 0], [sx, sy, sz] = [1, 1, 1], [rx, ry, rz] = [0, 0, 0]) => { const g = geo.clone(); g.scale(sx, sy, sz); g.rotateX(rx); g.rotateY(ry); g.rotateZ(rz); g.translate(x, y, z); return col(g, c); };
const SPH = new THREE.IcosahedronGeometry(1, 1), BOX = new THREE.BoxGeometry(1, 1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 6), CONE = new THREE.ConeGeometry(1, 1, 6), DISC = new THREE.CircleGeometry(1, 12).rotateX(-Math.PI / 2);

function sheepGeo() {
  const W = "#F3EFE6", D = "#3B3633", parts = [part(DISC, "#4E7A3A", [0, 0.02, 0], [0.55, 1, 0.75])];
  parts.push(part(SPH, W, [0, 0.78, 0], [0.42, 0.36, 0.58]));
  [[0.2, 0.95, 0.25], [-0.2, 0.95, 0.15], [0.15, 0.98, -0.25], [-0.18, 0.92, -0.3], [0, 1.02, 0]].forEach(p => parts.push(part(SPH, W, p, [0.2, 0.18, 0.2])));
  parts.push(part(SPH, D, [0, 0.86, 0.62], [0.16, 0.16, 0.22]));
  parts.push(part(SPH, D, [0.15, 0.92, 0.55], [0.1, 0.04, 0.06])); parts.push(part(SPH, D, [-0.15, 0.92, 0.55], [0.1, 0.04, 0.06]));
  [[0.2, 0.25], [-0.2, 0.25], [0.2, -0.3], [-0.2, -0.3]].forEach(([x, z]) => parts.push(part(CYL, D, [x, 0.25, z], [0.055, 0.5, 0.055])));
  return mergeGeometries(parts);
}
function henGeo(rooster) {
  const B = rooster ? "#8D3B1E" : "#F1E7D6", parts = [part(DISC, "#4E7A3A", [0, 0.015, 0], [0.22, 1, 0.26])];
  const k = rooster ? 1.3 : 1;
  parts.push(part(SPH, B, [0, 0.3 * k, 0], [0.16 * k, 0.15 * k, 0.21 * k]));
  parts.push(part(SPH, rooster ? "#C9822E" : B, [0, 0.47 * k, 0.15 * k], [0.08 * k, 0.09 * k, 0.08 * k]));
  parts.push(part(CONE, "#F4A223", [0, 0.46 * k, 0.25 * k], [0.03 * k, 0.07 * k, 0.03 * k], [Math.PI / 2, 0, 0]));
  parts.push(part(BOX, "#D62828", [0, 0.56 * k, 0.14 * k], [0.02 * k, (rooster ? 0.1 : 0.05) * k, (rooster ? 0.12 : 0.07) * k]));
  parts.push(part(SPH, "#D62828", [0, 0.4 * k, 0.21 * k], [0.02 * k, 0.04 * k, 0.02 * k]));
  if (rooster) { [["#1B4332", 0], ["#2D6A4F", 0.25], ["#7A2E12", -0.25]].forEach(([c, a]) => parts.push(part(CONE, c, [Math.sin(a) * 0.08, 0.52, -0.3], [0.07, 0.42, 0.05], [-0.55, a, 0]))); }
  else parts.push(part(CONE, B, [0, 0.36, -0.2], [0.07, 0.16, 0.05], [-0.8, 0, 0]));
  [0.06, -0.06].forEach(x => parts.push(part(CYL, "#F4A223", [x, 0.08 * k, 0], [0.012, 0.16 * k, 0.012])));
  return mergeGeometries(parts);
}
function wingGeo(c, len, wid, side) { // kanat: gövde ekseninde menteşeli bir üçgen-dörtgen
  const s = new THREE.Shape(); s.moveTo(0, -wid * 0.2); s.lineTo(len, -wid * 0.6); s.lineTo(len * 0.9, wid * 0.5); s.lineTo(0, wid * 0.35); s.closePath();
  const g = new THREE.ShapeGeometry(s); g.rotateX(-Math.PI / 2); if (side < 0) g.scale(-1, 1, 1); return col(g, c);
}

export function buildAnimals(parent, heightAt, PASTURES, base = "assets/models/") {
  const blob = new THREE.MeshBasicMaterial({ color: "#000", transparent: true, opacity: 0.22, depthWrite: false }), blobG = new THREE.CircleGeometry(1, 14).rotateX(-Math.PI / 2);
  const addBlob = (o, r) => { const b = new THREE.Mesh(blobG, blob); b.scale.setScalar(r); b.position.y = 0.03; o.add(b); };
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), wmat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
  const R = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
  const D2R = Math.PI / 180, M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3(1, 1, 1);
  const make = (geo, n, m = mat) => { const im = new THREE.InstancedMesh(geo, m, n); im.frustumCulled = false; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); parent.add(im); return im; };
  // sürüler: bir merkez çevresinde dolaşan hayvanlar (kuzey = 0°, saat yönünde)
  const herd = (P0, speed) => { const c = P0, spread = P0.s; return Array.from({ length: P0.n }, () => { const a = R() * Math.PI * 2, d = Math.sqrt(R()) * spread; return { cx: c.x, cz: c.z, spread, speed, x: c.x + Math.cos(a) * d, z: c.z + Math.sin(a) * d, yaw: R() * 6.28, tx: 0, tz: 0, wait: R() * 4, mode: 0, ph: R() * 10 }; }); };
  const SH = PASTURES.filter(p => p.kind === "sheep").flatMap(p => herd(p, 0.35)), HP = PASTURES.find(p => p.kind === "hen"), hens = herd(HP, 0.6), roost = herd(Object.assign({}, HP, { n: 1 }), 0.5);
  const mSheep = make(sheepGeo(), SH.length), mHen = make(henGeo(false), hens.length), mRoo = make(henGeo(true), 1);
  // kelebekler meydan ve evlerin önünde, kuşlar köyün üstünde
  // kelebekler meydanın çiçekli kenarında (r 13-17) ve otlakların çevresinde, göz hizasına yakın
  const BUT = Array.from({ length: 6 }, (_, i) => { let cx, cz; if (i < 3) { const a = R() * Math.PI * 2, r = 13 + R() * 4; cx = Math.sin(a) * r; cz = -Math.cos(a) * r; } else { const P0 = PASTURES[i % PASTURES.length]; cx = P0.x + (R() - 0.5) * 4; cz = P0.z + (R() - 0.5) * 4; } return { cx, cz, r: 0.8 + R() * 1.2, sp: 0.4 + R() * 0.5, ph: R() * 10, c: ["#FFB703", "#F28482", "#A8DADC", "#FFFFFF", "#C77DFF"][i % 5] }; });
  const BIRD = Array.from({ length: 7 }, (_, i) => ({ r: 16 + R() * 20, h: 8 + R() * 4, sp: (0.12 + R() * 0.08) * (i % 2 ? 1 : -1), ph: R() * 6.28 }));
  // kelebek: iki kanat (renk instanceColor ile) ve koyu gövde
  const wb = side => mergeGeometries([wingGeo("#FFFFFF", 0.3, 0.3, side), col(new THREE.CapsuleGeometry(0.022, 0.14, 2, 5).rotateX(Math.PI / 2), "#3A2E2A")]);
  const mBL = make(wb(1), BUT.length, wmat), mBR = make(wingGeo("#FFFFFF", 0.3, 0.3, -1), BUT.length, wmat);
  BUT.forEach((b, i) => { const c = new THREE.Color(b.c); mBL.setColorAt(i, c); mBR.setColorAt(i, c); });
  const kl = wingGeo("#3A3A46", 0.55, 0.3, 1), kr = wingGeo("#3A3A46", 0.55, 0.3, -1), mKL = make(kl, BIRD.length, wmat), mKR = make(kr, BIRD.length, wmat);

  const separate = (list, d) => { for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) { const a = list[i], b = list[j], dx = b.x - a.x, dz = b.z - a.z, dd = Math.hypot(dx, dz); if (dd < d && dd > 1e-4) { const k = (d - dd) / 2 / dd; a.x -= dx * k; a.z -= dz * k; b.x += dx * k; b.z += dz * k; } } };
  const walk = (list, im, dt, t, kind) => list.forEach((s, i) => {
    s.wait -= dt;
    if (s.mode === 0 && s.wait <= 0) { const a = R() * Math.PI * 2, d = Math.sqrt(R()) * s.spread; s.tx = s.cx + Math.cos(a) * d; s.tz = s.cz + Math.sin(a) * d; s.mode = 1; }
    let bob = 0, tilt = 0;
    if (s.mode === 1) {
      const dx = s.tx - s.x, dz = s.tz - s.z, dd = Math.hypot(dx, dz), want = Math.atan2(dx, dz);
      let dy = want - s.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); s.yaw += Math.max(-dt * 2, Math.min(dt * 2, dy));
      if (Math.abs(dy) < 0.6) { const st = Math.min(dd, s.speed * dt); s.x += Math.sin(s.yaw) * st; s.z += Math.cos(s.yaw) * st; }
      bob = Math.abs(Math.sin(t * (kind === "hen" ? 14 : 7) + s.ph)) * (kind === "hen" ? 0.03 : 0.04);
      if (dd < 0.1) { s.mode = 0; s.wait = kind === "hen" ? 1 + R() * 3 : 3 + R() * 6; }
    } else {
      // dururken: koyun otlar (başını eğer), tavuk gagalar
      tilt = kind === "hen" ? Math.max(0, Math.sin(t * 6 + s.ph)) * 0.3 : 0.1 + Math.sin(t * 1.3 + s.ph) * 0.04;
    }
    if (s.obj) { s.obj.position.set(s.x, heightAt(s.x, s.z), s.z); s.obj.rotation.y = s.yaw + s.yawOff; s.setMode(s.mode, s); s.mixer.update(dt); return; }
    P.set(s.x, heightAt(s.x, s.z) + bob, s.z); E.set(tilt, s.yaw, 0, "YXZ"); Q.setFromEuler(E); M.compose(P, Q, S); im.setMatrixAt(i, M);
  });

  // ── hazır modeller: yüklenince el yapımı sürünün yerini alır
  const models = { butterflies: [], flock: null }; let light = false;
  function applyLight() { const gb = models.butterflies.length > 0, gf = !!models.flock; models.butterflies.forEach(b => (b.w.visible = !light)); if (models.flock) models.flock.w.visible = !light; mBL.visible = mBR.visible = !gb || light; mKL.visible = mKR.visible = !gf || light; }
  // koyun: dosyada üç koyun var (yürüyen, otlayan, duran); her koyun için üçünden birini gösteririz
  loadGLB(base + "sheep.glb").then(g => { if (!g || !g.animations[0]) return; const clip = g.animations[0]; try {
    SH.forEach((s, i) => { const o = skClone(g.scene), sk = [];
      // dosyadaki üç koyunun her biri ayrı iskelet: kök eklemini bul, yan yana kaymayı sıfırla; 0: yürüyen, 1-2: duranlar
      o.traverse(m => { if (!m.isSkinnedMesh) return; let r = m.skeleton.bones[0]; while (r.parent && r.parent !== o && r.parent.isBone) r = r.parent; sk.push({ m, r }); });
      sk.sort((a, b) => a.r.name.localeCompare(b.r.name)); sk.forEach(({ r }) => (r.position.x = 0));
      const meshesOf = sk.map(({ m }) => [m]);
      const w = new THREE.Group(); w.add(o); fit(o, 0.95); addBlob(w, 0.42); shadowy(o); parent.add(w);
      const mixer = new THREE.AnimationMixer(o); mixer.clipAction(clip).play(); mixer.update(R() * 4);
      const still = 1 + (i % 2); let cur = -1;
      Object.assign(s, { obj: w, mixer, yawOff: 0, setMode: m => { const want = m === 1 ? 0 : still; if (want !== cur) { cur = want; meshesOf.forEach((ms, k) => ms.forEach(m => (m.visible = k === want))); } } }); });
    mSheep.visible = false; } catch (e) { SH.forEach(s => { if (s.obj) { parent.remove(s.obj); s.obj = null; } }); } });
  // tavuk ve horoz (horoz: aynı model, biraz büyük ve kızıl tonlu); yalnız "idle" ve "walk" kullanılır
  loadGLB(base + "chicken.glb").then(g => { if (!g) return; const idle = g.animations.find(a => a.name === "idle"), walkC = g.animations.find(a => a.name === "walk"); if (!idle || !walkC) return;
    const one = (s, rooster) => { const o = skClone(g.scene), w = new THREE.Group(); w.add(o); fit(o, rooster ? 0.62 : 0.48); shadowy(o); addBlob(w, rooster ? 0.24 : 0.19);
      if (rooster) o.traverse(m => { if (m.isMesh) m.material.color.set("#e0904a"); });
      parent.add(w); const mixer = new THREE.AnimationMixer(o), aI = mixer.clipAction(idle), aW = mixer.clipAction(walkC); aI.play(); aW.play(); aW.setEffectiveWeight(0); mixer.update(R() * 2); let cur = 0;
      Object.assign(s, { obj: w, mixer, yawOff: 0, setMode: m => { if (m !== cur) { cur = m; const from = m === 1 ? aI : aW, to = m === 1 ? aW : aI; to.reset().setEffectiveWeight(1).play(); from.crossFadeTo(to, 0.25, false); } } }); };
    try { hens.forEach(s => one(s, false)); roost.forEach(s => one(s, true)); mHen.visible = mRoo.visible = false; } catch (e) { hens.concat(roost).forEach(s => { if (s.obj) { parent.remove(s.obj); s.obj = null; } }); } });
  // kelebek: kullanıcının modeli, 6 kopya, farklı çiçek öbeklerinde; kanat çırpma animasyonuyla
  loadGLB(base + "butterfly.glb").then(g => { if (!g) return; const clip = g.animations[0];
    BUT.forEach(b => { const o = skClone(g.scene), w = new THREE.Group(); w.add(o); fit(o, 0.2, "x"); shadowy(o); o.traverse(m => { if (m.isMesh) { m.castShadow = false; m.receiveShadow = false; } }); parent.add(w); const mixer = new THREE.AnimationMixer(o); const a = mixer.clipAction(clip); a.timeScale = 2.2; a.play(); mixer.update(R() * 2); models.butterflies.push({ w, mixer, b }); });
    applyLight(); }); // el yapımı kelebeklerin yerine model kelebekler (yalnız yavaş cihazda el yapımı kalır)
  // kuş sürüsü: köyün üstünde geniş daire çizer
  loadGLB(base + "birds.glb").then(g => { if (!g) return; const o = skClone(g.scene), w = new THREE.Group(); w.add(o); fit(o, 4.5, "x"); shadowy(o); o.traverse(m => { if (m.isMesh) m.castShadow = false; }); parent.add(w); const mixer = new THREE.AnimationMixer(o); mixer.clipAction(g.animations[0]).play(); models.flock = { w, mixer }; applyLight(); });


  const update = function (dt, t, camPos) {
    if (!parent.visible) return;
    const d = dt;
    separate(SH, 1.3); separate(hens.concat(roost), 0.38);
    walk(SH, mSheep, d, t, "sheep"); walk(hens, mHen, d, t, "hen"); walk(roost, mRoo, d, t, "hen");
    models.butterflies.forEach(({ w, mixer, b }) => { let half = false; if (camPos) { const dc = Math.hypot(b.cx - camPos.x, b.cz - camPos.z); w.visible = dc < 45; if (!w.visible) return; half = dc > 12; } const u = t * b.sp + b.ph, x = b.cx + Math.sin(u) * b.r, z = b.cz + Math.sin(u * 2) * b.r * 0.6; w.position.set(x, heightAt(x, z) + (b.y0 || 1.15) + Math.sin(u * 3.1) * (b.y0 ? 0.12 : 0.3), z); w.rotation.y = Math.atan2(Math.cos(u) * b.r, Math.cos(u * 2) * 1.2 * b.r); if (!half) mixer.update(dt); else if ((b.tk = !b.tk)) mixer.update(dt * 2); }); // uzaktakiler (12 m+) kanadı yarım hızda günceller, 45 m+ çizilmez
    if (models.flock) { const { w, mixer } = models.flock, a = t * 0.07; w.position.set(Math.sin(a) * 30, 13 + Math.sin(t * 0.3) * 1.2, -Math.cos(a) * 30); w.rotation.y = 1.5 * Math.PI - a; mixer.update(dt); } // model başı -z yönünde: uçuş yönüne çevir
    BUT.forEach((b, i) => {
      const u = t * b.sp + b.ph, x = b.cx + Math.sin(u) * b.r, z = b.cz + Math.sin(u * 2) * b.r * 0.6, y = heightAt(x, z) + (b.y0 || 1.15) + Math.sin(u * 3.1) * (b.y0 ? 0.12 : 0.3);
      const yaw = Math.atan2(Math.cos(u) * b.r, Math.cos(u * 2) * 1.2 * b.r), f = Math.sin(t * 18 + b.ph) * 1.1;
      P.set(x, y, z);
      E.set(0, yaw, f, "YXZ"); Q.setFromEuler(E); M.compose(P, Q, S); mBL.setMatrixAt(i, M);
      E.set(0, yaw, -f, "YXZ"); Q.setFromEuler(E); M.compose(P, Q, S); mBR.setMatrixAt(i, M);
    });
    BIRD.forEach((b, i) => {
      const a = t * b.sp + b.ph, x = Math.sin(a) * b.r, z = -Math.cos(a) * b.r, y = b.h + Math.sin(t * 0.7 + b.ph) * 0.8, yaw = Math.PI / 2 - a + (b.sp > 0 ? 0 : Math.PI), f = Math.sin(t * 7 + b.ph) * 0.5;
      P.set(x, y, z);
      E.set(0, yaw, f, "YXZ"); Q.setFromEuler(E); M.compose(P, Q, S); mKL.setMatrixAt(i, M);
      E.set(0, yaw, -f, "YXZ"); Q.setFromEuler(E); M.compose(P, Q, S); mKR.setMatrixAt(i, M);
    });
    [mSheep, mHen, mRoo, mBL, mBR, mKL, mKR].forEach(m => (m.instanceMatrix.needsUpdate = true));
  };
  update.shadowMat = blob;
  update.setLight = v => { light = v; applyLight(); };
  // İhsan (13 Ara): kelebekler (onun verdiği model, 6 kopya) farklı çiçek öbeklerinin üstünde, çiçeğe yakın alçakta dolaşır
  update.setFlowers = pts => { if (!pts || !pts.length) return; const step = pts.length / BUT.length; BUT.forEach((b, i) => { const p = pts[Math.floor(i * step + step / 2) % pts.length]; b.cx = p[0]; b.cz = p[1]; b.r = p[2] ? 0.35 : 0.45 + R() * 0.35; b.y0 = 0.6 + R() * 0.25; b.sp = 0.35 + R() * 0.3; }); };
  return update;
}
