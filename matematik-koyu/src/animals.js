// Köy hayatı: koyunlar, tavuklar, horoz, kelebekler ve kuşlar.
// Her tür tek bir InstancedMesh (kelebek ve kuşta iki kanat) → az çizim çağrısı; Quest 2 için düşük poligon.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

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

export function buildAnimals(parent, heightAt, PASTURES) {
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
  const BUT = Array.from({ length: 14 }, (_, i) => { let cx, cz; if (i < 9) { const a = R() * Math.PI * 2, r = 13 + R() * 4; cx = Math.sin(a) * r; cz = -Math.cos(a) * r; } else { const P0 = PASTURES[i % PASTURES.length]; cx = P0.x + (R() - 0.5) * 4; cz = P0.z + (R() - 0.5) * 4; } return { cx, cz, r: 0.8 + R() * 1.2, sp: 0.4 + R() * 0.5, ph: R() * 10, c: ["#FFB703", "#F28482", "#A8DADC", "#FFFFFF", "#C77DFF"][i % 5] }; });
  const BIRD = Array.from({ length: 7 }, (_, i) => ({ r: 16 + R() * 20, h: 8 + R() * 4, sp: (0.12 + R() * 0.08) * (i % 2 ? 1 : -1), ph: R() * 6.28 }));
  // kelebek: iki kanat (renk instanceColor ile) ve koyu gövde
  const wb = side => mergeGeometries([wingGeo("#FFFFFF", 0.3, 0.3, side), col(new THREE.CapsuleGeometry(0.022, 0.14, 2, 5).rotateX(Math.PI / 2), "#3A2E2A")]);
  const mBL = make(wb(1), BUT.length, wmat), mBR = make(wingGeo("#FFFFFF", 0.3, 0.3, -1), BUT.length, wmat);
  BUT.forEach((b, i) => { const c = new THREE.Color(b.c); mBL.setColorAt(i, c); mBR.setColorAt(i, c); });
  const kl = wingGeo("#3A3A46", 0.55, 0.3, 1), kr = wingGeo("#3A3A46", 0.55, 0.3, -1), mKL = make(kl, BIRD.length, wmat), mKR = make(kr, BIRD.length, wmat);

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
    P.set(s.x, heightAt(s.x, s.z) + bob, s.z); E.set(tilt, s.yaw, 0, "YXZ"); Q.setFromEuler(E); M.compose(P, Q, S); im.setMatrixAt(i, M);
  });

  return function update(dt, t, camPos) {
    if (!parent.visible) return;
    const d = dt;
    walk(SH, mSheep, d, t, "sheep"); walk(hens, mHen, d, t, "hen"); walk(roost, mRoo, d, t, "hen");
    BUT.forEach((b, i) => {
      const u = t * b.sp + b.ph, x = b.cx + Math.sin(u) * b.r, z = b.cz + Math.sin(u * 2) * b.r * 0.6, y = heightAt(x, z) + 1.15 + Math.sin(u * 3.1) * 0.3;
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
}
