// Duvar simülatörleri. Her simülatör kanvasa çizer; bazıları odaya 3B nesne (prop) de ekler.
import * as THREE from "three";
import { fmt, num, numToTr, numToEn, trGen, trDat, gcd } from "./ui.js";
import { SIM } from "./data.js";
import { SIM2, FACTORY2 } from "./sims2.js";
import { SIM3, FACTORY3 } from "./sims3.js";
import { SIM4, FACTORY4 } from "./sims4.js";
import { SIM5, FACTORY5 } from "./sims5.js";
import { SIM6, FACTORY6 } from "./sims6.js";
import { SIM7, FACTORY7 } from "./sims7.js";
import { SIM8, FACTORY8 } from "./sims8.js";
import { SIM9, FACTORY9 } from "./sims9.js";

const INK = "#2B2140", MUTED = "#6b5f80", PAPER = "#FFF8EC";
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

export function makeSim(id, env) {
  const S = k => (SIM[id] || SIM2[id] || SIM3[id] || SIM4[id] || SIM5[id] || SIM6[id] || SIM7[id] || SIM8[id] || SIM9[id])[env.lang()][k];
  const f = FACTORY[id];
  const sim = f ? f(S, env) : { draw: ui => { ui.bg(PAPER); ui.text("…", 40, 40); } };
  const color = env.color || "#6B4A9E";
  const inner = sim.draw;
  sim.draw = ui => { ui.bg(PAPER, color); ui.header(S("title"), color, env.subtitle ? env.subtitle() : ""); inner(ui); };
  return sim;
}

const FACTORY = {
  // ───────── Sayı Kuyusu: Eratosthenes eleği ─────────
  asal(S, env) {
    const PR = [2, 3, 5, 7], COL = { 2: "#E76F51", 3: "#F4A261", 5: "#2A9D8F", 7: "#457B9D" };
    let mark = new Array(101).fill(0), step = 0, pick = null;
    const reset = () => { mark = new Array(101).fill(0); step = 0; pick = null; };
    const doStep = () => {
      if (step >= 4) return; const p = PR[step];
      for (let k = p * p; k <= 100; k += p) if (!mark[k]) mark[k] = p;
      step++; if (step === 4) env.award();
    };
    const factor = n => { const out = []; let m = n; for (let d = 2; d * d <= m; d++) while (m % d === 0) { out.push(d); m /= d; } if (m > 1) out.push(m); return out; };
    return {
      demo() { reset(); let i = 0; const t = setInterval(() => { doStep(); env.redraw(); if (++i >= 4) clearInterval(t); }, 1600); },
      draw(ui) {
        const L = env.lang(), x0 = 40, y0 = 118, cs = 66;
        for (let n = 1; n <= 100; n++) {
          const r = Math.floor((n - 1) / 10), c = (n - 1) % 10, x = x0 + c * cs, y = y0 + r * cs;
          const crossed = mark[n], isP = n > 1 && !crossed && (step === 4 || n <= (PR[step - 1] || 1) || PR.includes(n) && PR.indexOf(n) < step);
          let fill = "#fff";
          if (n === 1) fill = "#E9E4EF"; else if (crossed) fill = COL[crossed] + "55"; else if (step === 4) fill = "#FFD166";
          if (PR.includes(n) && PR.indexOf(n) < step) fill = "#FFD166";
          ui.rect(x + 3, y + 3, cs - 6, cs - 6, { fill, stroke: pick === n ? INK : "#E6DCCB", lw: pick === n ? 5 : 2, r: 10 });
          ui.text(n, x + cs / 2, y + cs / 2 + 1, { size: 26, align: "center", baseline: "middle", color: crossed ? "#9a8fae" : INK, weight: isP || step === 4 && !crossed && n > 1 ? 900 : 700 });
          if (crossed) ui.line(x + 12, y + cs - 12, x + cs - 12, y + 12, COL[crossed], 4);
          ui.hit(x, y, cs, cs, () => { pick = n; });
        }
        const rx = 730, rw = 510;
        ui.text(S("info"), rx, 120, { size: 27, maxW: rw, color: MUTED });
        if (step < 4) ui.button(rx, 230, rw, 92, fmt(S("step"), { pG: L === "tr" ? trGen(PR[step]) : PR[step], p: PR[step] }), doStep, { fill: COL[PR[step]], size: 34 });
        else ui.rect(rx, 230, rw, 92, { fill: "#FFD166", r: 18 }), ui.text(S("done"), rx + rw / 2, 276, { size: 36, align: "center", baseline: "middle", weight: 900 });
        ui.button(rx, 340, 200, 70, S("reset"), reset, { fill: "#8C7BA5", size: 28 });
        PR.forEach((p, i) => { ui.circle(rx + 240 + i * 70, 375, 26, i < step ? COL[p] : "#fff", COL[p], 4); ui.text(p, rx + 240 + i * 70, 376, { size: 26, align: "center", baseline: "middle", color: i < step ? "#fff" : INK }); });
        const primes = []; for (let n = 2; n <= 100; n++) if (!mark[n]) primes.push(n);
        if (step === 4) {
          ui.text(fmt(S("found"), { n: primes.length }), rx, 440, { size: 32, weight: 900 });
          ui.text(primes.join(", "), rx, 485, { size: 24, maxW: rw, color: INK, weight: 700 });
          ui.text(S("why"), rx, 640, { size: 24, maxW: rw, color: MUTED });
        }
        if (pick) {
          const fs = factor(pick), txt = pick === 1 ? (L === "tr" ? "1: ne asal ne bileşik" : "1: neither prime nor composite") : fs.length === 1 ? `${pick}: ${L === "tr" ? "asal" : "prime"}` : `${pick} = ${fs.join(" × ")}`;
          ui.rect(rx, 720, rw, 60, { fill: "#EFE7FA", r: 14 }); ui.text(txt, rx + 20, 750, { size: 28, baseline: "middle", weight: 900 });
        }
      }
    };
  },

  // ───────── Pisagor Bahçesi ─────────
  pisagor(S, env) {
    let a = 3, b = 4, touched = false; const found = new Set();
    const chk = () => { touched = true; const c = Math.sqrt(a * a + b * b); if (Number.isInteger(c)) { found.add([Math.min(a, b), Math.max(a, b), c].join("-")); env.award(); } };
    return {
      draw(ui) {
        const L = env.lang(), c2 = a * a + b * b, c = Math.sqrt(c2);
        // Dünya koordinatları: A(0,0) dik açı, B(a,0), C(0,b)
        const A = [0, 0], B = [a, 0], C = [0, b];
        const sqA = [A, B, [a, -a], [0, -a]], sqB = [A, C, [-b, b], [-b, 0]];
        const dx = C[0] - B[0], dy = C[1] - B[1]; // B→C ; dışarı normal (A'dan uzak)
        const sqC = [B, C, [C[0] + dy, C[1] - dx], [B[0] + dy, B[1] - dx]];
        const outward = (sqC[2][0] + sqC[3][0]) / 2 * 1 + (sqC[2][1] + sqC[3][1]) / 2 * 1;
        let SC = sqC;
        if (outward < (a + b) / 2) SC = [B, C, [C[0] - dy, C[1] + dx], [B[0] - dy, B[1] + dx]];
        const all = [...sqA, ...sqB, ...SC];
        const minX = Math.min(...all.map(p => p[0])), maxX = Math.max(...all.map(p => p[0]));
        const minY = Math.min(...all.map(p => p[1])), maxY = Math.max(...all.map(p => p[1]));
        const W = 640, H = 660, sc = Math.min(W / (maxX - minX), H / (maxY - minY));
        const ox = 40 + (W - (maxX - minX) * sc) / 2 - minX * sc, oy = 118 + (H - (maxY - minY) * sc) / 2 + maxY * sc;
        const P = p => [ox + p[0] * sc, oy - p[1] * sc];
        const poly = (pts, fill, stroke) => { const cx = ui.c; cx.beginPath(); pts.forEach((p, i) => { const [x, y] = P(p); i ? cx.lineTo(x, y) : cx.moveTo(x, y); }); cx.closePath(); cx.fillStyle = fill; cx.fill(); cx.lineWidth = 4; cx.strokeStyle = stroke; cx.stroke(); };
        const grid = (sq, n, col) => { if (sc < 9) return; const [p0, p1, , p3] = sq; for (let i = 1; i < n; i++) { const t = i / n; ui.line(...P([p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t]), ...P([p3[0] + (sq[2][0] - p3[0]) * t, p3[1] + (sq[2][1] - p3[1]) * t]), col, 1.5); ui.line(...P([p0[0] + (p3[0] - p0[0]) * t, p0[1] + (p3[1] - p0[1]) * t]), ...P([p1[0] + (sq[2][0] - p1[0]) * t, p1[1] + (sq[2][1] - p1[1]) * t]), col, 1.5); } };
        poly(sqA, "#F4A26177", "#E76F51"); grid(sqA, a, "#E76F5166");
        poly(sqB, "#2A9D8F66", "#2A9D8F"); grid(sqB, b, "#2A9D8F66");
        poly(SC, "#6B4A9E55", "#6B4A9E");
        poly([A, B, C], "#FFD166", INK);
        const [ax, ay] = P(A); ui.rect(ax, ay - 18, 18, 18, { stroke: INK, lw: 3, r: 0 });
        const cen = sq => P([(sq[0][0] + sq[2][0]) / 2, (sq[0][1] + sq[2][1]) / 2]);
        const lab = (sq, s) => { const [x, y] = cen(sq); ui.rect(x - 60, y - 24, 120, 48, { fill: "#ffffffdd", r: 12 }); ui.text(s, x, y, { size: 30, align: "center", baseline: "middle", weight: 900 }); };
        lab(sqA, `a² = ${a * a}`); lab(sqB, `b² = ${b * b}`); lab(SC, `c² = ${c2}`);
        const rx = 760, rw = 480;
        ui.text(S("tip"), rx, 116, { size: 25, maxW: rw, color: MUTED });
        ui.stepper(rx, 190, "a", a, () => { a = Math.max(1, a - 1); chk(); }, () => { a = Math.min(12, a + 1); chk(); }, { w: rw, color: "#E76F51" });
        ui.stepper(rx, 310, "b", b, () => { b = Math.max(1, b - 1); chk(); }, () => { b = Math.min(12, b + 1); chk(); }, { w: rw, color: "#2A9D8F" });
        ui.rect(rx, 440, rw, 200, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
        ui.text("a² + b² = c²", rx + rw / 2, 470, { size: 34, align: "center", weight: 900, color: "#6B4A9E" });
        ui.text(`${a * a} + ${b * b} = ${c2}`, rx + rw / 2, 520, { size: 40, align: "center", weight: 900 });
        const isInt = Number.isInteger(c);
        ui.text(isInt ? `c = √${c2} = ${c}` : `c = √${c2} ≈ ${num(c, L, 2)}`, rx + rw / 2, 580, { size: 36, align: "center", weight: 800 });
        if (touched) ui.text(isInt ? S("triple") : S("notInt"), rx + rw / 2, 670, { size: 28, align: "center", weight: 900, color: isInt ? "#2A9D8F" : MUTED });
        if (found.size) ui.text([...found].map(s => "(" + s.split("-").join(", ") + ")").join("  "), rx, 720, { size: 24, maxW: rw, color: INK });
      }
    };
  },

  // ───────── Kesir Fırını ─────────
  kesir(S, env) {
    const ORDERS = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [5, 6], [3, 8], [5, 8], [7, 12]];
    let n = 4, sel = new Set(), order = ORDERS[rnd(0, ORDERS.length - 1)], served = 0, msg = "", ok = false;
    const newOrder = () => { let o; do o = ORDERS[rnd(0, ORDERS.length - 1)]; while (o === order); order = o; sel.clear(); msg = ""; ok = false; };
    return {
      draw(ui) {
        const L = env.lang(), cx = 350, cy = 460, R = 290, k = sel.size;
        ui.text(S("tap"), 40, 112, { size: 24, color: MUTED });
        for (let i = 0; i < n; i++) {
          const a0 = -Math.PI / 2 + i * 2 * Math.PI / n, a1 = a0 + 2 * Math.PI / n;
          const c = ui.c; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, R, a0, a1); c.closePath();
          c.fillStyle = sel.has(i) ? "#E9C46A" : "#F6E7C8"; c.fill(); c.lineWidth = 6; c.strokeStyle = "#B5651D"; c.stroke();
          if (sel.has(i)) { // malzemeler
            for (let j = 0; j < 3; j++) { const am = a0 + (a1 - a0) * (j + 1) / 4, rr = R * (0.35 + 0.18 * j); ui.circle(cx + Math.cos(am) * rr, cy + Math.sin(am) * rr, Math.max(6, 28 - n), "#C0392B"); }
          }
        }
        ui.circle(cx, cy, R, null, "#8B4513", 10);
        ui.hit(cx - R, cy - R, 2 * R, 2 * R, (x, y) => {
          const dx = x - cx, dy = y - cy; if (dx * dx + dy * dy > R * R) return;
          let ang = Math.atan2(dy, dx) + Math.PI / 2; if (ang < 0) ang += 2 * Math.PI;
          const i = Math.floor(ang / (2 * Math.PI / n)) % n; sel.has(i) ? sel.delete(i) : sel.add(i); msg = ""; ok = false;
        });
        const rx = 730, rw = 510;
        ui.rect(rx, 112, rw, 80, { fill: "#B5651D", r: 16 });
        ui.text(fmt(S("order"), { f: `${order[0]}/${order[1]}` }), rx + rw / 2, 152, { size: 32, align: "center", baseline: "middle", color: "#fff", weight: 900 });
        ui.stepper(rx, 205, S("slices"), n, () => { n = Math.max(2, n - 1); sel.clear(); msg = ""; }, () => { n = Math.min(12, n + 1); sel.clear(); msg = ""; }, { w: rw, color: "#B5651D" });
        const g = gcd(k, n) || 1;
        ui.rect(rx, 330, rw, 210, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
        ui.text(`${S("chosen")}: ${k}/${n}`, rx + 24, 350, { size: 36, weight: 900 });
        ui.text(`${S("simple")}: ${k ? (k / g) + "/" + (n / g) : "0"}`, rx + 24, 405, { size: 28 });
        const dec = k / n, exact = Math.abs(dec * 100 - Math.round(dec * 100)) < 1e-9;
        ui.text(`${S("decimal")}: ${exact ? "" : "≈ "}${num(dec, L, 2)}    ${S("percent")}: ${exact ? "" : "≈ "}${L === "tr" ? "%" + num(dec * 100, L, 1) : num(dec * 100, L, 1) + "%"}`, rx + 24, 450, { size: 26, maxW: rw - 48 });
        ui.button(rx, 560, 245, 80, S("check"), () => {
          if (k * order[1] === order[0] * n && k > 0) { if (!ok) served++; ok = true; msg = fmt(S("ok"), { a: `${k}/${n}`, b: `${order[0]}/${order[1]}` }); if (served >= 3) env.award(); }
          else { ok = false; msg = fmt(S("no"), { a: `${k}/${n}` }); }
        }, { fill: "#2A9D8F" });
        ui.button(rx + 265, 560, 245, 80, S("next"), newOrder, { fill: "#8C7BA5" });
        if (msg) ui.text(msg, rx, 660, { size: 28, maxW: rw, weight: 900, color: ok ? "#2A9D8F" : "#C0392B" });
        ui.text(fmt(S("served"), { n: Math.min(served, 3) }), rx, 750, { size: 24, color: MUTED });
      }
    };
  },

  // ───────── Geometri Atölyesi: katlanan açınımlar (3B nesne + panel) ─────────
  acinim(S, env) {
    const prop = new THREE.Group(); prop.name = "acinimProp";
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.8, 1.0, 24), new THREE.MeshLambertMaterial({ color: "#D9CDB8" }));
    pedestal.position.y = 0.5; prop.add(pedestal);
    const stage = new THREE.Group(); stage.position.y = 1.02; stage.scale.setScalar(1.5); prop.add(stage);
    const COLS = ["#E76F51", "#F4A261", "#E9C46A", "#2A9D8F", "#457B9D", "#8E6CC7"];
    const s = 0.42, l = Math.sqrt(3) / 2 * s;
    const faceMat = i => new THREE.MeshLambertMaterial({ color: COLS[i % 6], side: THREE.DoubleSide });
    const withEdges = (geo, i) => { const m = new THREE.Mesh(geo, faceMat(i)); m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: "#2B2140" }))); return m; };
    const sq = (w, d) => { const g = new THREE.PlaneGeometry(w, d); g.rotateX(-Math.PI / 2); return g; };
    const tri = () => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([-s / 2, 0, 0, s / 2, 0, 0, 0, 0, l], 3)); g.computeVertexNormals(); return g; };
    // hinge: dışa doğru +z uzanan kanat, pivot noktasında
    const flap = (geo, i, pos, rotY, dz) => { const pv = new THREE.Group(); pv.position.copy(pos); pv.rotation.y = rotY; const inner = new THREE.Group(); pv.add(inner); const m = withEdges(geo, i); m.position.z = dz; inner.add(m); return { pv, inner }; };
    const solids = {};
    { // Küp
      const g = new THREE.Group(); g.add(withEdges(sq(s, s), 0)); const fl = [];
      [[0, s / 2, 0], [Math.PI, -s / 2, 0], [Math.PI / 2, 0, s / 2], [-Math.PI / 2, 0, -s / 2]].forEach(([ry, z, x], i) => {
        const f = flap(sq(s, s), i + 1, new THREE.Vector3(x, 0, z), ry, s / 2); g.add(f.pv); fl.push({ o: f.inner, max: Math.PI / 2 });
      });
      const top = flap(sq(s, s), 5, new THREE.Vector3(0, 0, s), 0, s / 2); fl[1].o.add(top.pv); fl.push({ o: top.inner, max: Math.PI / 2 });
      solids.cube = { g, fl, F: 6, V: 8, E: 12 };
    }
    { // Kare piramit
      const g = new THREE.Group(); g.add(withEdges(sq(s, s), 0)); const fl = []; const mx = Math.acos(-s / (2 * l));
      [[0, s / 2, 0], [Math.PI, -s / 2, 0], [Math.PI / 2, 0, s / 2], [-Math.PI / 2, 0, -s / 2]].forEach(([ry, z, x], i) => {
        const f = flap(tri(), i + 1, new THREE.Vector3(x, 0, z), ry, 0); g.add(f.pv); fl.push({ o: f.inner, max: mx });
      });
      solids.pyr = { g, fl, F: 5, V: 5, E: 8 };
    }
    { // Üçgen prizma
      const g = new THREE.Group(), Ln = 1.4 * s; g.add(withEdges(sq(s, Ln), 0)); const fl = [];
      [[Math.PI / 2, 0, s / 2], [-Math.PI / 2, 0, -s / 2]].forEach(([ry, z, x], i) => {
        const f = flap(sq(Ln, s), i + 1, new THREE.Vector3(x, 0, z), ry, s / 2); g.add(f.pv); fl.push({ o: f.inner, max: 2 * Math.PI / 3 });
      });
      [[0, Ln / 2], [Math.PI, -Ln / 2]].forEach(([ry, z], i) => { const f = flap(tri(), i + 3, new THREE.Vector3(0, 0, z), ry, 0); g.add(f.pv); fl.push({ o: f.inner, max: Math.PI / 2 }); });
      solids.prism = { g, fl, F: 5, V: 6, E: 9 };
    }
    Object.values(solids).forEach(o => { o.g.visible = false; stage.add(o.g); });
    let cur = "cube", t = 0, target = 0, dragging = false, foldedOnce = false;
    const setSolid = k => { cur = k; Object.entries(solids).forEach(([kk, o]) => o.g.visible = kk === k); };
    setSolid("cube");
    const toggle = () => { target = target > 0.5 ? 0 : 1; };
    prop.userData.onSelect = () => { toggle(); env.redraw(); };
    stage.traverse(o => { if (o.isMesh) o.userData.select = prop; });
    pedestal.userData.select = prop;
    return {
      prop, propPos: [0, 0, -2.6],
      demo() { setSolid("cube"); t = 0; target = 1; setTimeout(() => { target = 0; }, 5000); setTimeout(() => { target = 1; }, 9000); },
      animating: () => Math.abs(t - target) > 0.001,
      update(dt) {
        if (!dragging) { const sp = 0.6 * dt; t += Math.max(-sp, Math.min(sp, target - t)); }
        if (t > 0.98 && !foldedOnce) { foldedOnce = true; env.award(); }
        const o = solids[cur]; o.fl.forEach(f => { f.o.rotation.x = -f.max * t; });
        stage.rotation.y += dt * 0.25;
      },
      draw(ui) {
        const o = solids[cur];
        // Sol sütun: cisim seçimi
        [["cube", S("cube")], ["pyr", S("pyr")], ["prism", S("prism")]].forEach(([k, lab], i) =>
          ui.button(40, 130 + i * 100, 380, 82, lab, () => { setSolid(k); t = 0; target = 0; }, { active: cur === k, fill: "#2F6690" }));
        ui.button(40, 450, 380, 92, target > 0.5 ? S("unfold") : S("fold"), toggle, { fill: "#E76F51", size: 36 });
        // kaydırıcı
        ui.text(`${S("amount")}: ${env.lang() === "tr" ? "%" + Math.round(t * 100) : Math.round(t * 100) + "%"}`, 40, 570, { size: 26, color: MUTED });
        ui.rect(40, 615, 380, 26, { fill: "#E6DCCB", r: 13 }); ui.rect(40, 615, 380 * t, 26, { fill: "#2F6690", r: 13 });
        ui.circle(40 + 380 * t, 628, 24, "#FFB703", INK, 3);
        ui.hit(20, 590, 420, 80, null, { drag: (type, x) => { dragging = type !== "up"; t = Math.max(0, Math.min(1, (x - 40) / 380)); target = t > 0.5 ? 1 : 0; } });
        ui.text(S("tip"), 40, 690, { size: 22, maxW: 380, color: MUTED });
        // Sağ sütun: sayılar
        const rx = 860, rw = 380;
        [[S("F"), o.F, "#E76F51"], [S("V"), o.V, "#2A9D8F"], [S("E"), o.E, "#457B9D"]].forEach(([lab, v, c], i) => {
          ui.rect(rx, 130 + i * 120, rw, 100, { fill: "#fff", stroke: c, lw: 4, r: 18 });
          ui.text(lab, rx + 24, 180 + i * 120, { size: 32, baseline: "middle" }); ui.text(v, rx + rw - 30, 180 + i * 120, { size: 54, align: "right", baseline: "middle", weight: 900, color: c });
        });
        ui.rect(rx, 500, rw, 120, { fill: "#EFE7FA", r: 18 });
        ui.text(fmt(S("euler"), { v: o.V, e: o.E, f: o.F }), rx + rw / 2, 560, { size: 28, align: "center", baseline: "middle", weight: 900, maxW: rw - 20 });
      }
    };
  },

  // ───────── Denge Odası: denklem tahterevallisi ─────────
  denge(S, env) {
    let a, x, b, c, g, solved = 0, done = false;
    const gen = () => { a = rnd(1, 4); x = rnd(1, 9); b = rnd(0, 9); if (a === 1 && b === 0) b = rnd(1, 9); c = a * x + b; g = 0; done = false; };
    gen();
    const check = () => { if (a * g + b === c && !done) { done = true; solved++; if (solved >= 3) env.award(); } };
    let tilt = 0;
    return {
      demo() { gen(); let i = 0; const tm = setInterval(() => { g++; check(); env.redraw(); if (g >= x) clearInterval(tm); }, 700); },
      animating: () => Math.abs(tilt - target()) > 0.002,
      update(dt) { tilt += (target() - tilt) * Math.min(1, dt * 5); },
      draw(ui) {
        const L = env.lang(), eq = `${a === 1 ? "" : a}x${b ? " + " + b : ""} = ${c}`;
        ui.rect(40, 115, 700, 90, { fill: "#457B9D", r: 18 }); ui.text(eq, 390, 160, { size: 54, align: "center", baseline: "middle", color: "#fff", weight: 900 });
        // tahterevalli
        const px = 390, py = 600, half = 320, ang = tilt;
        const c2 = ui.c; c2.fillStyle = "#8D6E63"; c2.beginPath(); c2.moveTo(px - 60, 740); c2.lineTo(px + 60, 740); c2.lineTo(px, py); c2.closePath(); c2.fill();
        c2.save(); c2.translate(px, py); c2.rotate(ang);
        ui.rect(-half - 20, -14, 2 * half + 40, 28, { fill: "#6D4C41", r: 10 });
        // sol kefe: a adet x kutusu + b birim
        for (let i = 0; i < a; i++) { ui.rect(-half + i * 60, -100, 54, 82, { fill: "#E76F51", stroke: INK, r: 8 }); ui.text("x", -half + i * 60 + 27, -58, { size: 40, align: "center", baseline: "middle", color: "#fff", weight: 900 }); }
        for (let i = 0; i < b; i++) ui.circle(-half + a * 60 + 18 + (i % 3) * 30, -28 - Math.floor(i / 3) * 30, 14, "#FFD166", INK, 2);
        // sağ kefe: c birim
        for (let i = 0; i < c; i++) ui.circle(40 + (i % 8) * 36, -32 - Math.floor(i / 8) * 36, 16, "#FFD166", INK, 2);
        c2.restore();
        ui.text(`${L === "tr" ? "Sol" : "Left"}: ${a}·${g}${b ? " + " + b : ""} = ${a * g + b}`, 60, 230, { size: 28, color: "#E76F51", weight: 900 });
        ui.text(`${L === "tr" ? "Sağ" : "Right"}: ${c}`, 720, 230, { size: 28, color: "#2A9D8F", weight: 900, align: "right" });
        const rx = 790, rw = 450;
        ui.stepper(rx, 115, S("guess"), "x = " + g, () => { g = Math.max(0, g - 1); check(); }, () => { g = Math.min(15, g + 1); check(); }, { w: rw, color: "#457B9D" });
        const lv = a * g + b;
        const bal = lv === c;
        ui.rect(rx, 250, rw, 80, { fill: bal ? "#2A9D8F" : "#fff", stroke: "#E6DCCB", r: 16 });
        ui.text(bal ? fmt(S("bal"), { x }) : lv > c ? S("left") : S("right"), rx + rw / 2, 290, { size: 27, align: "center", baseline: "middle", weight: 900, color: bal ? "#fff" : INK, maxW: rw - 20 });
        if (done) {
          ui.text(S("steps"), rx, 350, { size: 28, weight: 900 }); let y = 395;
          ui.text(eq, rx, y, { size: 30 }); y += 46;
          if (b) { ui.text(fmt(S("sub"), { b }), rx, y, { size: 24, color: MUTED }); y += 34; ui.text(`${a === 1 ? "" : a}x = ${c - b}`, rx, y, { size: 30 }); y += 46; }
          if (a > 1) { ui.text(fmt(S("div"), { a, aD: L === "tr" ? trDat(a) : a }), rx, y, { size: 24, color: MUTED }); y += 34; ui.text(`x = ${x}`, rx, y, { size: 30, weight: 900 }); y += 46; }
          ui.button(rx, 650, rw, 80, S("next"), gen, { fill: "#457B9D" });
        }
        ui.text(fmt(S("solved"), { n: Math.min(solved, 3) }), rx, 750, { size: 24, color: MUTED });
      }
    };
    function target() { const d = a * g + b - c; return Math.max(-0.32, Math.min(0.32, -d * 0.06)); }
  },

  // ───────── Olasılık Pazarı ─────────
  olasilik(S, env) {
    let mode = 1, cnt = {}, total = 0, last = [];
    const reset = () => { cnt = {}; total = 0; last = []; };
    const roll = n => {
      for (let i = 0; i < n; i++) { const d = [rnd(1, 6)]; if (mode === 2) d.push(rnd(1, 6)); const v = d.reduce((p, q) => p + q, 0); cnt[v] = (cnt[v] || 0) + 1; total++; last = d; }
      if (total >= 100) env.award();
    };
    const pip = (ui, x, y, s, v) => {
      ui.rect(x, y, s, s, { fill: "#fff", stroke: INK, lw: 4, r: 14 });
      const P = { 1: [[.5, .5]], 2: [[.25, .25], [.75, .75]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.25, .25], [.75, .25], [.25, .75], [.75, .75]], 5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.25, .22], [.75, .22], [.25, .5], [.75, .5], [.25, .78], [.75, .78]] }[v];
      P.forEach(([a, b]) => ui.circle(x + a * s, y + b * s, s * 0.09, INK));
    };
    return {
      demo() { mode = 1; reset(); roll(100); env.redraw(); },
      draw(ui) {
        const L = env.lang();
        ui.button(40, 115, 260, 70, S("one"), () => { mode = 1; reset(); }, { active: mode === 1, fill: "#6A994E", size: 28 });
        ui.button(315, 115, 300, 70, S("two"), () => { mode = 2; reset(); }, { active: mode === 2, fill: "#6A994E", size: 28 });
        const vals = mode === 1 ? [1, 2, 3, 4, 5, 6] : [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
        const th = v => mode === 1 ? 1 / 6 : (6 - Math.abs(v - 7)) / 36;
        const x0 = 70, y0 = 720, W = 820, H = 470, bw = W / vals.length, maxP = mode === 1 ? 0.35 : 0.25;
        ui.line(x0, y0, x0 + W, y0, INK, 3); ui.line(x0, y0, x0, y0 - H, INK, 3);
        [0, 0.1, 0.2, 0.3].filter(p => p <= maxP).forEach(p => { const y = y0 - p / maxP * H; ui.line(x0, y, x0 + W, y, "#E6DCCB", 1); ui.text(L === "tr" ? "%" + p * 100 : p * 100 + "%", x0 - 8, y, { size: 20, align: "right", baseline: "middle", color: MUTED }); });
        vals.forEach((v, i) => {
          const e = total ? (cnt[v] || 0) / total : 0, x = x0 + i * bw;
          const hE = Math.min(H, e / maxP * H); ui.rect(x + bw * 0.15, y0 - hE, bw * 0.7, hE, { fill: "#6A994E", r: 6 });
          const yT = y0 - th(v) / maxP * H; ui.line(x + bw * 0.05, yT, x + bw * 0.95, yT, "#E76F51", 5);
          ui.text(v, x + bw / 2, y0 + 10, { size: 26, align: "center", weight: 900 });
          if (total) ui.text(cnt[v] || 0, x + bw / 2, y0 - hE - 30, { size: 20, align: "center", color: MUTED });
        });
        ui.rect(x0 + 20, 210, 22, 22, { fill: "#6A994E", r: 4 }); ui.text(S("exp"), x0 + 50, 207, { size: 24 });
        ui.line(x0 + 250, 221, x0 + 290, 221, "#E76F51", 5); ui.text(S("theory"), x0 + 300, 207, { size: 24 });
        const rx = 940, rw = 300;
        [1, 10, 100].forEach((n, i) => ui.button(rx, 115 + i * 92, rw, 78, fmt(S("roll"), { n }), () => roll(n), { fill: "#6A994E", size: 32 }));
        ui.button(rx, 395, rw, 66, S("reset"), reset, { fill: "#8C7BA5", size: 26 });
        ui.text(fmt(S("total"), { n: total }), rx, 485, { size: 28, weight: 900 });
        last.forEach((v, i) => pip(ui, rx + i * 130, 530, 110, v));
        ui.text(S("tip"), rx, 670, { size: 22, maxW: rw, color: MUTED });
      }
    };
  },

  // ───────── Fibonacci Tarlası ─────────
  fibonacci(S, env) {
    const GOLD = 360 * (1 - 1 / ((1 + Math.sqrt(5)) / 2)); // ≈137,508°
    let ang = 137.508, N = 400, seq = [1, 1, 2, 3, 5, 8], sawGold = false, more = 0;
    const tryAward = () => { if (sawGold && more >= 4) env.award(); };
    return {
      demo() { ang = 90; let k = 0; const tm = setInterval(() => { ang = [90, 120, 137.508][++k] || 137.508; env.redraw(); if (k >= 2) clearInterval(tm); }, 1800); },
      draw(ui) {
        const L = env.lang(), cx = 360, cy = 450, Rm = 320, c = Rm / Math.sqrt(N);
        ui.circle(cx, cy, Rm + 18, "#3E2723");
        for (let i = 1; i < N; i++) {
          const r = c * Math.sqrt(i), th = i * ang * Math.PI / 180;
          ui.circle(cx + r * Math.cos(th), cy + r * Math.sin(th), Math.max(3, c * 0.42), i % 2 ? "#FFB703" : "#FB8500");
        }
        const rx = 740, rw = 500;
        ui.text(`${S("angle")}: ${num(ang, L, 1)}°`, rx, 115, { size: 32, weight: 900 });
        [[90, "90°"], [120, "120°"], [137.508, "137,5°"], [140, "140°"]].forEach(([v, lab], i) =>
          ui.button(rx + i * 126, 160, 116, 66, L === "en" ? lab.replace(",", ".") : lab, () => { ang = v; if (v === 137.508) { sawGold = true; tryAward(); } }, { active: Math.abs(ang - v) < 0.01, fill: "#FB8500", size: 26 }));
        ui.button(rx, 240, 120, 60, "−0,5°".replace(",", L === "tr" ? "," : "."), () => { ang = Math.round((ang - 0.5) * 2) / 2; }, { fill: "#8C7BA5", size: 24 });
        ui.button(rx + 130, 240, 120, 60, "+0,5°".replace(",", L === "tr" ? "," : "."), () => { ang = Math.round((ang + 0.5) * 2) / 2; }, { fill: "#8C7BA5", size: 24 });
        ui.button(rx + 260, 240, 240, 60, `${S("seeds")}: ${N}`, () => { N = N >= 800 ? 100 : N + 100; }, { fill: "#6A994E", size: 24 });
        ui.text(S("golden") + ` = 360° · (1 − 1/φ)`, rx, 320, { size: 22, color: MUTED, maxW: rw });
        ui.rect(rx, 360, rw, 290, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
        ui.text(S("seq"), rx + 20, 375, { size: 26, weight: 900 });
        ui.text(seq.join(", "), rx + 20, 412, { size: 24, maxW: rw - 40, maxLines: 4 });
        const n1 = seq[seq.length - 1], n0 = seq[seq.length - 2];
        ui.text(`${S("ratio")}: ${n1}/${n0} ≈ ${num(n1 / n0, L, 4)}`, rx + 20, 560, { size: 28, weight: 900 });
        ui.text("φ ≈ " + num((1 + Math.sqrt(5)) / 2, L, 4), rx + 20, 600, { size: 24, color: MUTED });
        ui.button(rx, 670, rw, 70, S("more"), () => { if (seq.length < 20) seq.push(n0 + n1); else seq = [1, 1, 2, 3, 5, 8]; more++; tryAward(); }, { fill: "#FB8500" });
        ui.text(S("tip"), rx, 752, { size: 20, color: MUTED });
      }
    };
  },

  // ───────── Simetri Değirmeni ─────────
  simetri(S, env) {
    const G = 8; let cells = new Set(), mode = "v"; const tried = new Set();
    const PRESET = ["1,1", "2,1", "3,1", "4,1", "5,1", "5,2", "5,3", "1,2", "1,3", "3,2"];
    const T = (r, c) => mode === "v" ? [r, G - 1 - c] : mode === "h" ? [G - 1 - r, c] : mode === "r90" ? [c, G - 1 - r] : [G - 1 - r, G - 1 - c];
    const chk = () => { if (cells.size >= 4 && tried.size >= 2) env.award(); };
    return {
      draw(ui) {
        const cs = 62, x1 = 40, x2 = 640, y0 = 210, W = G * cs;
        ui.text(S("tip"), 40, 112, { size: 24, color: MUTED });
        [["v", S("v")], ["h", S("h")], ["r90", S("r90")], ["r180", S("r180")]].forEach(([k, lab], i) =>
          ui.button(40 + i * 250, 140, 236, 56, lab, () => { mode = k; tried.add(k); chk(); }, { active: mode === k, fill: "#2F6690", size: 24 }));
        ui.button(1050, 140, 190, 56, S("clear"), () => { cells.clear(); }, { fill: "#8C7BA5", size: 24 });
        ui.text(S("draw"), x1, y0 + W + 14, { size: 24, color: MUTED }); ui.text(S("res"), x2, y0 + W + 14, { size: 24, color: MUTED });
        for (let r = 0; r < G; r++) for (let c = 0; c < G; c++) {
          const on = cells.has(r + "," + c);
          ui.rect(x1 + c * cs + 2, y0 + r * cs + 2, cs - 4, cs - 4, { fill: on ? "#E76F51" : "#fff", stroke: "#E6DCCB", lw: 2, r: 6 });
          ui.hit(x1 + c * cs, y0 + r * cs, cs, cs, () => { const k = r + "," + c; cells.has(k) ? cells.delete(k) : cells.add(k); chk(); });
          ui.rect(x2 + c * cs + 2, y0 + r * cs + 2, cs - 4, cs - 4, { fill: on ? "#E76F5155" : "#fff", stroke: "#E6DCCB", lw: 2, r: 6 });
        }
        cells.forEach(k => { const [r, c] = k.split(",").map(Number); const [r2, c2] = T(r, c); ui.rect(x2 + c2 * cs + 2, y0 + r2 * cs + 2, cs - 4, cs - 4, { fill: "#2F6690", r: 6 }); });
        if (mode === "v") ui.line(x2 + W / 2, y0 - 10, x2 + W / 2, y0 + W + 10, "#FFB703", 6, [16, 10]);
        else if (mode === "h") ui.line(x2 - 10, y0 + W / 2, x2 + W + 10, y0 + W / 2, "#FFB703", 6, [16, 10]);
        else { ui.circle(x2 + W / 2, y0 + W / 2, 10, "#FFB703", INK); ui.text(mode === "r90" ? "↻ 90°" : "↻ 180°", x2 + W / 2 + 16, y0 + W / 2 - 40, { size: 30, weight: 900, color: "#FB8500" }); }
        ui.button(x1 + W - 230, y0 + W + 8, 230, 52, S("preset"), () => { cells = new Set(PRESET); chk(); }, { fill: "#6A994E", size: 22 });
        // değirmen simgesi (4 kanat → 90° dönme simetrisi)
        const wx = 1200, wy = 690, t = 0.4;
        for (let i = 0; i < 4; i++) { const a = t + i * Math.PI / 2; const c2 = ui.c; c2.save(); c2.translate(wx, wy); c2.rotate(a); c2.fillStyle = "#8C7BA5"; c2.fillRect(0, -10, 70, 20); c2.restore(); }
        ui.circle(wx, wy, 12, INK);
      }
    };
  },

  // ───────── Basamak Tablosu (Sayı Galaksisi'nden esinle) ─────────
  basamak(S, env) {
    let d = [0, 4, 2, 5, 0, 7];
    return {
      draw(ui) {
        const L = env.lang(), P = S("places"), cw = 190, x0 = 70, y0 = 140, COL = ["#8E6CC7", "#457B9D", "#2A9D8F", "#E9C46A", "#F4A261", "#E76F51"];
        d.forEach((v, i) => {
          const x = x0 + i * cw;
          ui.rect(x, y0, cw - 14, 70, { fill: COL[i], r: 14 }); ui.text(P[i], x + (cw - 14) / 2, y0 + 35, { size: 20, align: "center", baseline: "middle", color: "#fff", maxW: cw - 24 });
          ui.button(x, y0 + 84, cw - 14, 64, "+", () => { d[i] = (d[i] + 1) % 10; }, { fill: COL[i], size: 40 });
          ui.rect(x, y0 + 156, cw - 14, 110, { fill: "#fff", stroke: COL[i], lw: 4, r: 14 });
          ui.text(v, x + (cw - 14) / 2, y0 + 212, { size: 72, align: "center", baseline: "middle", weight: 900 });
          ui.button(x, y0 + 274, cw - 14, 64, "−", () => { d[i] = (d[i] + 9) % 10; }, { fill: COL[i], size: 40 });
          ui.text(v * 10 ** (5 - i), x + (cw - 14) / 2, y0 + 352, { size: 22, align: "center", color: MUTED });
        });
        const n = Number(d.join(""));
        const sp = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
        ui.text(sp, 640, 535, { size: 64, align: "center", weight: 900 });
        ui.text(`${S("read")}: ${L === "tr" ? numToTr(n) : numToEn(n)}`, 70, 615, { size: 28, maxW: 1140 });
        const parts = d.map((v, i) => v ? `${v} × ${String(10 ** (5 - i)).replace(/\B(?=(\d{3})+(?!\d))/g, " ")}` : null).filter(Boolean);
        ui.text(`${S("expand")}: ${parts.join(" + ") || "0"}`, 70, 670, { size: 24, maxW: 900, color: MUTED });
        ui.button(990, 700, 250, 70, S("random"), () => { d = d.map((_, i) => rnd(i === 0 ? 1 : 0, 9)); }, { fill: "#6B4A9E", size: 26 });
      }
    };
  },

  // ───────── Çubuk Kesme (Çarpanlar) ─────────
  carpanlar(S, env) {
    const RODS = [12, 18, 24, 30, 36];
    let n = 12, p = 1, res = null; let found = new Set();
    const divs = m => { const o = []; for (let i = 1; i <= m; i++) if (m % i === 0) o.push(i); return o; };
    return {
      draw(ui) {
        const L = env.lang();
        ui.text(S("rod"), 40, 115, { size: 26, color: MUTED });
        RODS.forEach((r, i) => ui.button(40 + i * 120, 150, 108, 64, r + " cm", () => { n = r; p = 1; res = null; found = new Set(); }, { active: n === r, fill: "#B5651D", size: 24 }));
        ui.stepper(700, 110, S("piece"), p + " cm", () => { p = Math.max(1, p - 1); res = null; }, () => { p = Math.min(n, p + 1); res = null; }, { w: 360, color: "#B5651D" });
        ui.button(1080, 146, 160, 70, S("cut"), () => { res = { p, k: Math.floor(n / p), r: n % p }; if (!res.r) found.add(p); }, { fill: "#2A9D8F" });
        const x0 = 60, W = 1160, y = 290, H = 80, u = W / n;
        if (!res) { ui.rect(x0, y, W, H, { fill: "#D7A86E", stroke: "#8B5A2B", lw: 4, r: 8 }); for (let i = 1; i < n; i++) ui.line(x0 + i * u, y + H - 14, x0 + i * u, y + H, "#8B5A2B", 2); }
        else {
          for (let i = 0; i < res.k; i++) ui.rect(x0 + i * res.p * u + 3, y, res.p * u - 6, H, { fill: i % 2 ? "#E9C46A" : "#D7A86E", stroke: "#8B5A2B", lw: 3, r: 8 });
          if (res.r) ui.rect(x0 + res.k * res.p * u + 3, y, res.r * u - 6, H, { fill: "#E76F51", stroke: "#8B5A2B", lw: 3, r: 8 });
          const nG = L === "tr" ? trGen(n) : n;
          ui.text(res.r ? fmt(S("rest"), { p: res.p, r: res.r, n, nG }) : fmt(S("ok"), { p: res.p, k: res.k, n, nG }), 60, 400, { size: 30, weight: 900, color: res.r ? "#C0392B" : "#2A9D8F", maxW: 1160 });
        }
        ui.text(`${n} cm`, x0 + W / 2, y - 36, { size: 24, align: "center", color: MUTED });
        ui.text(S("found"), 60, 500, { size: 28, weight: 900 });
        divs(n).forEach((dv, i) => { const on = found.has(dv); ui.rect(60 + i * 128, 550, 112, 80, { fill: on ? "#2A9D8F" : "#fff", stroke: "#E6DCCB", r: 14 }); ui.text(on ? dv : "?", 116 + i * 128, 590, { size: 36, align: "center", baseline: "middle", weight: 900, color: on ? "#fff" : "#C9BFD8" }); });
        if (found.size === divs(n).length) ui.text(S("all") + `  ${divs(n).length}`, 60, 670, { size: 32, weight: 900, color: "#2A9D8F" });
      }
    };
  },

  // ───────── İşlem Önceliği Tahterevallisi ─────────
  islem(S, env) {
    const R = [
      { L: ["2 + 3 × 4", 14, "3 × 4 = 12 → 2 + 12 = 14"], C: [["(2 + 3) × 4", 20, "2 + 3 = 5 → 5 × 4 = 20"], ["7 × 2", 14, "7 × 2 = 14"], ["20 − 4", 16, "20 − 4 = 16"], ["3 × 5", 15, "3 × 5 = 15"]] },
      { L: ["18 − 6 ÷ 3", 16, "6 ÷ 3 = 2 → 18 − 2 = 16"], C: [["(18 − 6) ÷ 3", 4, "18 − 6 = 12 → 12 ÷ 3 = 4"], ["4 × 4", 16, "4 × 4 = 16"], ["12", 12, "12"], ["2 × 9", 18, "2 × 9 = 18"]] },
      { L: ["(5 + 3) × 2", 16, "5 + 3 = 8 → 8 × 2 = 16"], C: [["5 + 3 × 2", 11, "3 × 2 = 6 → 5 + 6 = 11"], ["2 × 8", 16, "2 × 8 = 16"], ["10 + 3", 13, "10 + 3 = 13"], ["4 × 5", 20, "4 × 5 = 20"]] },
      { L: ["2³ + 4", 12, "2³ = 8 → 8 + 4 = 12"], C: [["2 × 3 + 4", 10, "2 × 3 = 6 → 6 + 4 = 10"], ["3 × 4", 12, "3 × 4 = 12"], ["(2 + 4)²", 36, "2 + 4 = 6 → 6² = 36"], ["9 + 4", 13, "9 + 4 = 13"]] },
      { L: ["20 ÷ (4 + 1)", 4, "4 + 1 = 5 → 20 ÷ 5 = 4"], C: [["20 ÷ 4 + 1", 6, "20 ÷ 4 = 5 → 5 + 1 = 6"], ["2 × 2", 4, "2 × 2 = 4"], ["5 − 2", 3, "5 − 2 = 3"], ["16 ÷ 2", 8, "16 ÷ 2 = 8"]] }
    ];
    let ri = 0, pick = null, tilt = 0;
    const target = () => pick === null ? 0 : Math.max(-0.3, Math.min(0.3, -(R[ri].L[1] - R[ri].C[pick][1]) * 0.04));
    return {
      animating: () => Math.abs(tilt - target()) > 0.002,
      update(dt) { tilt += (target() - tilt) * Math.min(1, dt * 5); },
      draw(ui) {
        const r = R[ri], px = 640, py = 470, half = 420;
        const c = ui.c; c.fillStyle = "#8D6E63"; c.beginPath(); c.moveTo(px - 60, 600); c.lineTo(px + 60, 600); c.lineTo(px, py); c.closePath(); c.fill();
        c.save(); c.translate(px, py); c.rotate(tilt);
        ui.rect(-half - 20, -12, 2 * half + 40, 24, { fill: "#6D4C41", r: 10 });
        ui.rect(-half, -100, 340, 86, { fill: "#E76F51", r: 14 }); ui.text(r.L[0], -half + 170, -57, { size: 40, align: "center", baseline: "middle", color: "#fff", weight: 900 });
        ui.rect(half - 340, -100, 340, 86, { fill: pick === null ? "#E6DCCB" : "#2A9D8F", r: 14 }); ui.text(pick === null ? "?" : r.C[pick][0], half - 170, -57, { size: 40, align: "center", baseline: "middle", color: "#fff", weight: 900 });
        c.restore();
        ui.text(S("pick"), 40, 115, { size: 26, color: MUTED });
        r.C.forEach((cd, i) => ui.button(40 + i * 305, 150, 290, 80, cd[0], () => { pick = i; if (cd[1] === r.L[1]) env.award(); }, { active: pick === i, fill: "#2A9D8F", size: 32 }));
        if (pick !== null) {
          const l = r.L[1], rv = r.C[pick][1];
          ui.text(l === rv ? fmt(S("eq"), { v: l }) : l > rv ? fmt(S("heavyL"), { l, r: rv }) : fmt(S("heavyR"), { l, r: rv }), 640, 630, { size: 32, align: "center", weight: 900, color: l === rv ? "#2A9D8F" : "#C0392B" });
          ui.text(`${S("steps")}: ${r.L[2]}   |   ${r.C[pick][2]}`, 640, 680, { size: 24, align: "center", color: MUTED, maxW: 1200 });
        }
        ui.button(990, 720, 250, 60, S("next"), () => { ri = (ri + 1) % R.length; pick = null; }, { fill: "#6B4A9E", size: 26 });
      }
    };
  },

  // ───────── Rasyonel sayıları sırala ─────────
  rasyonel(S, env) {
    const SETS = [
      [["−3/2", -1.5], ["0,75", 0.75], ["5/4", 1.25], ["−1/3", -1 / 3], ["2", 2]],
      [["1/2", 0.5], ["−0,4", -0.4], ["−7/4", -1.75], ["1,8", 1.8], ["0", 0]],
      [["2/3", 2 / 3], ["0,6", 0.6], ["−1/4", -0.25], ["−1,2", -1.2], ["3/2", 1.5]]
    ];
    let si = 0, done = [], msg = "", shuffled = SETS[0].slice();
    const load = i => { si = i; done = []; msg = ""; shuffled = SETS[i].slice().sort(() => Math.random() - 0.5); };
    load(0);
    return {
      draw(ui) {
        const L = env.lang(), lab = s => L === "en" ? s.replace(",", ".") : s;
        ui.text(S("tip"), 40, 115, { size: 26, color: MUTED });
        shuffled.forEach((cd, i) => {
          const used = done.includes(cd);
          ui.button(40 + i * 240, 160, 220, 90, lab(cd[0]), () => {
            if (used) return; const rest = shuffled.filter(c => !done.includes(c)); const mn = Math.min(...rest.map(c => c[1]));
            if (cd[1] === mn) { done.push(cd); msg = done.length === 5 ? S("ok") : ""; if (done.length === 5) env.award(); }
            else msg = fmt(S("no"), { a: lab(cd[0]) });
          }, { fill: used ? "#C9BFD8" : "#D4A017", size: 36 });
        });
        const x0 = 80, W = 1120, y = 460, mn = -3, mx = 3, X = v => x0 + (v - mn) / (mx - mn) * W;
        ui.line(x0 - 20, y, x0 + W + 20, y, INK, 4);
        for (let v = mn; v <= mx; v += 0.25) { const big = Number.isInteger(v); ui.line(X(v), y - (big ? 18 : 9), X(v), y + (big ? 18 : 9), INK, big ? 3 : 1.5); if (big) ui.text(String(v).replace("-", "−"), X(v), y + 28, { size: 28, align: "center", weight: 900 }); }
        done.forEach((cd, i) => { const x = X(cd[1]); ui.circle(x, y, 12, "#E76F51"); ui.rect(x - 55, y - 110 - (i % 2) * 70, 110, 56, { fill: "#D4A017", r: 12 }); ui.text(lab(cd[0]), x, y - 82 - (i % 2) * 70, { size: 28, align: "center", baseline: "middle", color: "#fff", weight: 900 }); ui.line(x, y - 54 - (i % 2) * 70, x, y - 12, "#D4A017", 2); });
        if (msg) ui.text(msg, 640, 580, { size: 32, align: "center", weight: 900, color: done.length === 5 ? "#2A9D8F" : "#C0392B" });
        ui.text(done.map(c => lab(c[0])).join("  <  "), 640, 640, { size: 30, align: "center", weight: 800 });
        ui.button(990, 710, 250, 66, S("next"), () => load((si + 1) % SETS.length), { fill: "#6B4A9E", size: 26 });
      }
    };
  },

  // ───────── Yüzde ızgarası ─────────
  yuzde(S, env) {
    let k = 25;
    return {
      draw(ui) {
        const L = env.lang(), cs = 62, x0 = 40, y0 = 115;
        for (let i = 0; i < 100; i++) { const r = Math.floor(i / 10), c = i % 10; ui.rect(x0 + c * cs + 2, y0 + r * cs + 2, cs - 4, cs - 4, { fill: i < k ? "#D4A017" : "#fff", stroke: "#E6DCCB", lw: 2, r: 6 }); ui.hit(x0 + c * cs, y0 + r * cs, cs, cs, () => { k = i + 1 === k ? i : i + 1; }); }
        const rx = 720, rw = 520, g = gcd(k, 100) || 1;
        ui.text(S("tip"), rx, 120, { size: 24, color: MUTED, maxW: rw });
        ui.text(L === "tr" ? `%${k}` : `${k}%`, rx + rw / 2, 230, { size: 96, align: "center", weight: 900, color: "#D4A017" });
        ui.text(`= ${k}/100${g > 1 && k ? ` = ${k / g}/${100 / g}` : ""}`, rx + rw / 2, 350, { size: 40, align: "center", weight: 800 });
        ui.text(`= ${num(k / 100, L, 2)}`, rx + rw / 2, 410, { size: 40, align: "center", weight: 800 });
        [["−10", -10], ["−1", -1], ["+1", 1], ["+10", 10]].forEach(([lab, d], i) => ui.button(rx + i * 132, 520, 120, 80, lab, () => { k = Math.max(0, Math.min(100, k + d)); }, { fill: "#D4A017", size: 32 }));
      }
    };
  },

  // ───────── İfade makinesi ─────────
  ifade(S, env) {
    const EX = [["3x + 2", x => 3 * x + 2], ["2(x + 4)", x => 2 * (x + 4)], ["x² + 1", x => x * x + 1], ["5 − x", x => 5 - x]];
    let ei = 0, x = 2;
    return {
      draw(ui) {
        const [lab, f] = EX[ei];
        ui.text(S("pick"), 40, 115, { size: 26, color: MUTED });
        EX.forEach((e, i) => ui.button(40 + i * 300, 150, 280, 80, e[0], () => { ei = i; }, { active: ei === i, fill: "#457B9D", size: 34 }));
        ui.stepper(40, 260, "x", x, () => { x = Math.max(-5, x - 1); }, () => { x = Math.min(10, x + 1); }, { w: 420, color: "#457B9D" });
        ui.rect(500, 290, 740, 110, { fill: "#fff", stroke: "#457B9D", lw: 4, r: 18 });
        ui.text(`${lab.replace(/x/g, "(" + String(x).replace("-", "−") + ")")} = ${String(f(x)).replace("-", "−")}`, 870, 345, { size: 44, align: "center", baseline: "middle", weight: 900 });
        ui.text(S("table"), 40, 430, { size: 28, weight: 900 });
        for (let i = 0; i <= 6; i++) {
          const xx = i - 1, X = 40 + i * 172, on = xx === x;
          ui.rect(X, 480, 160, 70, { fill: on ? "#FFB703" : "#E3EEF6", r: 10 }); ui.text("x = " + String(xx).replace("-", "−"), X + 80, 515, { size: 28, align: "center", baseline: "middle", weight: 800 });
          ui.rect(X, 560, 160, 70, { fill: on ? "#FFB703" : "#fff", stroke: "#E6DCCB", r: 10 }); ui.text(String(f(xx)).replace("-", "−"), X + 80, 595, { size: 32, align: "center", baseline: "middle", weight: 900 });
          if (i) { const df = f(xx) - f(xx - 1); ui.text((df >= 0 ? "+" : "−") + Math.abs(df), X - 6, 650, { size: 20, align: "center", color: MUTED }); }
        }
      }
    };
  },

  // ───────── Çokgen laboratuvarı ─────────
  cokgen(S, env) {
    let n = 5, showD = true;
    return {
      draw(ui) {
        const L = env.lang(), cx = 360, cy = 450, R = 290, P = [];
        for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / n; P.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
        if (showD) for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) { if (i === 0 && j === n - 1) continue; ui.line(...P[i], ...P[j], "#2A9D8F", 2); }
        const c = ui.c; c.beginPath(); P.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.fillStyle = "#90BEDE55"; c.fill(); c.lineWidth = 6; c.strokeStyle = "#2F6690"; c.stroke();
        P.forEach(p => ui.circle(...p, 10, "#E76F51"));
        const rx = 740, rw = 500, sum = (n - 2) * 180, one = sum / n;
        ui.text(S("names")[n], rx, 112, { size: 44, weight: 900, color: "#2F6690" });
        ui.stepper(rx, 175, S("n"), n, () => { n = Math.max(3, n - 1); }, () => { n = Math.min(12, n + 1); }, { w: rw, color: "#2F6690" });
        const rows = [[S("diag"), `${n}·(${n}−3)/2 = ${n * (n - 3) / 2}`], [S("sum"), `(${n}−2)·180° = ${sum}°`], [S("one"), `${Number.isInteger(one) ? "" : "≈ "}${num(one, L, 1)}°`]];
        rows.forEach(([a, b], i) => { ui.rect(rx, 310 + i * 110, rw, 96, { fill: "#fff", stroke: "#E6DCCB", r: 14 }); ui.text(a, rx + 20, 322 + i * 110, { size: 22, color: MUTED }); ui.text(b, rx + 20, 356 + i * 110, { size: 32, weight: 900 }); });
        ui.button(rx, 660, rw, 70, S("show"), () => { showD = !showD; }, { active: showD, fill: "#2A9D8F", size: 26 });
      }
    };
  },

  // ───────── Sütun grafiği ─────────
  veri(S, env) {
    let v = [3, 5, 2, 4];
    const COL = ["#E63946", "#F4D35E", "#E76F51", "#FB8500"];
    return {
      draw(ui) {
        const cats = S("cats"), x0 = 80, y0 = 700, H = 500, bw = 200, mx = Math.max(10, ...v);
        ui.line(x0, y0, x0 + 4 * 230 + 20, y0, INK, 3);
        v.forEach((val, i) => {
          const x = x0 + 20 + i * 230, h = val / mx * H;
          ui.rect(x, y0 - h, bw, h, { fill: COL[i], r: 10 }); ui.text(val, x + bw / 2, y0 - h - 40, { size: 32, align: "center", weight: 900 });
          ui.text(cats[i], x + bw / 2, y0 + 12, { size: 26, align: "center", weight: 800 });
          ui.button(x + 20, y0 - H - 70 + 0, bw - 40, 56, S("vote"), () => { v[i]++; }, { fill: COL[i], color: INK, size: 24 });
        });
        const total = v.reduce((a, b) => a + b, 0), m = Math.max(...v), modes = v.map((x, i) => x === m ? cats[i] : null).filter(Boolean);
        const rx = 1040;
        ui.text(fmt(S("total"), { n: total }), rx, 220, { size: 26, weight: 900, maxW: 200 });
        ui.text(modes.length === 1 ? fmt(S("mode"), { m: modes[0] }) : S("nomode"), rx, 330, { size: 26, weight: 900, maxW: 200, color: "#2A9D8F" });
        ui.button(rx, 700, 200, 60, S("reset"), () => { v = [0, 0, 0, 0]; }, { fill: "#8C7BA5", size: 24 });
      }
    };
  }
};

Object.assign(FACTORY, FACTORY2, FACTORY3, FACTORY4, FACTORY5, FACTORY6, FACTORY7, FACTORY8, FACTORY9);
