// Cisim Atölyesi VR: masadaki 3B cisim + duvar paneli. Çekirdek: cisim.js (İhsan Tahiroğlu, Cisim Atölyesi 3D).
import * as THREE from "three";
import { sfx } from "./sfx.js";
import { SOLIDS, SORDER, measures, counts, boxNets, prismTrees, pyrTrees, netPlan, netMatrices, faceColor, fanGeo, rod, buildCurvedNet, C, setPi } from "./cisim.js";
const INK = "#2B2140", MUTED = "#6b5f80";
const T = (L, tr, en) => (L === "tr" ? tr : en);
const hex = c => "#" + c.toString(16).padStart(6, "0");
const EN = { kup: "Cube", dprizma: "Rectangular prism", kprizma: "Square prism", uprizma: "Right triangular prism", aprizma: "Hexagonal prism", dpiramit: "Rectangular pyramid", kpiramit: "Square pyramid", silindir: "Cylinder", koni: "Cone", kure: "Sphere" };
const NETEN = { "Şerit": "Strip", "Çiçek": "Flower", "Zikzak": "Zigzag", "Yıldız": "Star", "Zincir": "Chain", "Karma": "Mixed" };
const DIMEN = { a: "a", b: "b", c: "c", h: "h", r: "r" };

export const SIM3 = { cisim: { tr: { title: "Cisim Atölyesi: Açınımlar" }, en: { title: "Solids Workshop: Nets" } } };

export const FACTORY3 = {
  cisim(S, env) {
    const prop = new THREE.Group(); prop.name = "cisimProp";
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.08, 40), new THREE.MeshLambertMaterial({ color: "#C8A27A" })); top.position.y = 0.92; prop.add(top);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 0.9, 16), new THREE.MeshLambertMaterial({ color: "#6D4C41" })); leg.position.y = 0.45; prop.add(leg);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.55, 0.05, 24), new THREE.MeshLambertMaterial({ color: "#5D4037" })); foot.position.y = 0.025; prop.add(foot);
    const stage = new THREE.Group(); stage.position.y = 0.97; prop.add(stage);
    const spin = new THREE.Group(); stage.add(spin);
    const MAT = (c, o = {}) => new THREE.MeshLambertMaterial(Object.assign({ color: c, side: THREE.DoubleSide, transparent: true, opacity: 0.95, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }, o));
    const st = { k: "kup", d: {}, ni: 0, t: 0, target: 0, es: true, folded: new Set(), adv: false, pi: 3, yaw: 0, pitch: 0 };
    const defaults = k => { const d = {}; SOLIDS[k].dims.forEach(([key, , , , v]) => (d[key] = v)); return d; };
    st.d = defaults(st.k);
    let obj = null;
    const variants = () => { const s = SOLIDS[st.k].make(st.d); if (s.kind !== "poly") return []; if (s.meta.box) return boxNets(); return s.meta.type === "prism" ? prismTrees(s.meta.n) : pyrTrees(s.meta.n); };
    const disposeAll = g => g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.dispose()); });
    function build() {
      if (obj) { spin.remove(obj.outer); disposeAll(obj.outer); }
      const s = SOLIDS[st.k].make(st.d), outer = new THREE.Group(); obj = { outer, S: s }; const NET = { obj };
      if (s.kind === "poly") {
        const V = variants(), tree = V[Math.min(st.ni, V.length - 1)].tree, plan = netPlan(s, tree, 0), R = new THREE.Box3().setFromPoints(s.V).getBoundingSphere(new THREE.Sphere()).radius, er = Math.max(0.03, R * 0.014);
        const em = new THREE.MeshLambertMaterial({ color: C.ink });
        const groups = s.F.map((f, fi) => { const g = new THREE.Group(); g.matrixAutoUpdate = false; outer.add(g); g.add(new THREE.Mesh(fanGeo(f.map(i => s.V[i])), MAT(faceColor(s, fi)))); f.forEach((a, k) => g.add(rod(s.V[a], s.V[f[(k + 1) % f.length]], er, em))); return g; });
        if (st.es) { const inTree = new Set(tree.map(([i, j]) => Math.min(i, j) + "-" + Math.max(i, j))); let ci = 0; const P = s; const fc = fi => P.F[fi].reduce((a, i) => a.add(P.V[i].clone()), new THREE.Vector3()).multiplyScalar(1 / P.F[fi].length);
          const adj = new Map(); P.F.forEach((f, fi) => f.forEach((a, k) => { const b = f[(k + 1) % f.length], key = Math.min(a, b) + "," + Math.max(a, b); (adj.get(key) || adj.set(key, []).get(key)).push(fi); }));
          adj.forEach((fs, key) => { if (fs.length !== 2) return; const [i, j] = fs, tk = Math.min(i, j) + "-" + Math.max(i, j); if (inTree.has(tk)) return; const [va, vb] = key.split(",").map(Number), col = C.cut[ci++ % C.cut.length], mt = new THREE.MeshLambertMaterial({ color: col, emissive: col, emissiveIntensity: 0.3 });
            [i, j].forEach(fi => { const a = s.V[va], b = s.V[vb], c = fc(fi), off = a.clone().add(b).multiplyScalar(0.5).sub(c).multiplyScalar(-0.06); groups[fi].add(rod(a.clone().add(off), b.clone().add(off), er * 2.2, mt)); }); }); }
        obj.update = t => { const M = netMatrices(plan, t); groups.forEach((g, fi) => { g.matrix.copy(M[fi]); g.matrixWorldNeedsUpdate = true; }); };
      } else if (s.kind === "cyl" || s.kind === "cone") { buildCurvedNet(s, outer, NET, MAT); }
      else { const sp = new THREE.Mesh(new THREE.SphereGeometry(s.r, 40, 28), MAT(0x818CF8, { opacity: 0.9 })); sp.position.y = s.r; outer.add(sp); obj.update = () => { }; }
      spin.add(outer); spin.scale.setScalar(1); spin.quaternion.identity(); spin.position.set(0, 0, 0);
      const box = t => { obj.update(t); outer.position.set(0, 0, 0); spin.updateMatrixWorld(true); return new THREE.Box3().setFromObject(outer); };
      // masaya sığdır: açınım, yarı katlı ve katlı her hâlde ayak izi ve dönme küresi masanın (yarıçap 0.95) içinde kalsın
      let fit = Infinity; [0, 0.25, 0.5, 0.75, 1].forEach(t => { const b = box(t), sz = b.getSize(new THREE.Vector3()), rh = Math.hypot(sz.x, sz.z) / 2, rs = b.getBoundingSphere(new THREE.Sphere()).radius; fit = Math.min(fit, 0.8 / Math.max(rh, 1e-6), 0.86 / Math.max(rs, 1e-6)); if (t === 1) fit = Math.min(fit, 0.6 / Math.max(sz.x, sz.y, sz.z, 1e-6)); }); // katlı cisim en çok 60 cm: duvar panelini kapatmasın
      spin.scale.setScalar(fit); spin.rotation.set(st.pitch, st.yaw, 0); apply(true);
    }
    let lastT = -1;
    function apply(force, precise = true) {
      if (!obj || (!force && Math.abs(lastT - st.t) < 1e-4)) return; lastT = st.t;
      obj.update(st.t); obj.outer.position.set(0, 0, 0);
      const sc = spin.scale.x; spin.quaternion.identity(); spin.scale.setScalar(1); spin.position.set(0, 0, 0); spin.updateMatrixWorld(true);
      const b = new THREE.Box3().setFromObject(obj.outer), p = spin.getWorldPosition(new THREE.Vector3()); b.min.sub(p); b.max.sub(p);
      const c = b.getCenter(new THREE.Vector3()); obj.outer.position.copy(c).multiplyScalar(-1);
      spin.rotation.set(st.pitch, st.yaw, 0); spin.scale.setScalar(sc); spin.position.y = 0; spin.updateMatrixWorld(true);
      // döndürülmüş hâlin en alt noktasını masanın üstüne kaldır: cisim masanın içine girmez
      const wb = new THREE.Box3().setFromObject(obj.outer, precise), sy = stage.getWorldPosition(new THREE.Vector3()).y, ws = stage.getWorldScale(new THREE.Vector3()).y;
      spin.position.y = (sy - wb.min.y) / ws - 0.008; // masa üstü 0.96, sahne 0.97
    }
    const choose = k => { st.k = k; st.d = defaults(k); st.ni = 0; st.t = 0; st.target = 0; build(); };
    build();
    prop.userData.onSelect = () => { st.target = st.target > 0.5 ? 0 : 1; sfx(st.target > 0.5 ? "fold" : "unfold"); env.redraw(); };
    const turn = (dy, dx) => { if (!dy && !dx) return; const lim = st.target < 0.5 ? 0.6 : 1.2; st.yaw += dy; st.pitch = Math.max(-lim, Math.min(lim, st.pitch + dx)); apply(true, false); clearTimeout(st.settle); st.settle = setTimeout(() => apply(true), 200); }; // açık açınım fazla dikilmesin; sürüklerken hızlı ölçüm, durunca kesin
    prop.userData.grab = { move: turn };
    prop.traverse(o => { if (o.isMesh) o.userData.select = prop; });
    const reSelect = () => prop.traverse(o => { if (o.isMesh) o.userData.select = prop; });
    let dragging = false;
    return {
      prop, propPos: [0, 0, -2.2],
      _dbg: { st, build, apply, choose, variants, spin, stage },
      demo() { choose("kup"); st.target = 1; setTimeout(() => { st.ni = 5; build(); reSelect(); st.t = 0; st.target = 1; }, 5200); },
      animating: () => Math.abs(st.t - st.target) > 0.001,
      update(dt) {
        if (!dragging) { const sp = 0.45 * dt; st.t += Math.max(-sp, Math.min(sp, st.target - st.t)); }
        apply(false);
        if (st.t > 0.98 && !st.folded.has(st.k)) { st.folded.add(st.k); if (st.folded.size >= 2) env.award(); }
      },
      draw(ui) {
        const L = env.lang(), col = env.color; setPi(st.pi);
        // sol: cisimler
        let y = 116; let grp = "";
        SORDER.forEach(k => { const s = SOLIDS[k]; if (s.grp !== grp) { grp = s.grp; ui.text(T(L, grp, { Prizmalar: "Prisms", Piramitler: "Pyramids", "Eğri yüzeyli": "Curved" }[grp]), 40, y, { size: 19, weight: 900, color: MUTED }); y += 26; }
          ui.button(36, y, 320, 48, T(L, s.ad, EN[k]), () => { choose(k); reSelect(); }, { active: st.k === k, fill: "#2F6690", size: 20, r: 12 }); y += 54; });
        // orta: açınım seçimi, ölçüler, katlama
        const mx = 376, mw = 490, V = variants(), s = SOLIDS[st.k].make(st.d);
        ui.text(V.length ? T(L, `Açınım seç (${V.length} farklı)`, `Choose a net (${V.length} different)`) : T(L, "Açınım", "Net"), mx, 118, { size: 22, weight: 900 });
        if (V.length) { const per = V.length > 6 ? 6 : V.length, bw = (mw - (per - 1) * 8) / per; V.forEach((v, i) => ui.button(mx + (i % per) * (bw + 8), 152 + Math.floor(i / per) * 56, bw, 48, V.length > 6 ? String(i + 1) : T(L, v.ad, NETEN[v.ad] || v.ad), () => { st.ni = i; st.t = 0; st.target = 0; build(); reSelect(); }, { active: st.ni === i, fill: col, size: 20, r: 12 })); }
        else ui.text(s.kind === "sphere" ? T(L, "Kürenin açınımı yoktur: portakal kabuğu yırtılmadan düz serilemez.", "A sphere has no net: an orange peel cannot lie flat without tearing.") : T(L, "Yanal yüzey bir dikdörtgen (silindir) ya da daire dilimi (koni) olarak açılır.", "The curved surface opens into a rectangle (cylinder) or a sector (cone)."), mx, 152, { size: 21, maxW: mw, maxLines: 3, color: MUTED });
        let yy = 274; const dims = SOLIDS[st.k].dims;
        dims.forEach(([key, lab, mn, mxv], i) => { const yv = yy + i * 62; ui.text(T(L, lab, lab.replace(/^[^(]*\(/, "(")), mx, yv + 24, { size: 21, baseline: "middle", weight: 800, maxW: 200, maxLines: 1 });
          ui.button(mx + 230, yv, 60, 48, "−", () => { st.d[key] = Math.max(mn, st.d[key] - 1); st.t = 0; st.target = 0; build(); reSelect(); }, { fill: col, size: 32, r: 12 });
          ui.rect(mx + 298, yv, 110, 48, { fill: "#fff", stroke: "#E6DCCB", r: 12 }); ui.text(st.d[key] + " cm", mx + 353, yv + 25, { size: 24, align: "center", baseline: "middle", weight: 900 });
          ui.button(mx + 416, yv, 60, 48, "+", () => { st.d[key] = Math.min(mxv, st.d[key] + 1); st.t = 0; st.target = 0; build(); reSelect(); }, { fill: col, size: 32, r: 12 }); });
        yy += dims.length * 62 + 14;
        ui.text(st.t < 0.02 ? T(L, "Açık (açınım)", "Open (net)") : st.t > 0.98 ? T(L, "Kapalı (cisim)", "Closed (solid)") : T(L, "%" + Math.round(st.t * 100) + " katlandı", Math.round(st.t * 100) + "% folded"), mx, yy, { size: 22, weight: 900 });
        const sy = yy + 40; ui.rect(mx, sy, mw - 130, 24, { fill: "#E6DCCB", r: 12 }); ui.rect(mx, sy, (mw - 130) * st.t, 24, { fill: "#2F6690", r: 12 }); ui.circle(mx + (mw - 130) * st.t, sy + 12, 22, "#FFB703", INK, 3);
        ui.hit(mx - 20, sy - 30, mw - 90, 84, null, { drag: (type, x) => { dragging = type !== "up"; st.t = Math.max(0, Math.min(1, (x - mx) / (mw - 130))); st.target = st.t > 0.5 ? 1 : 0; if (type === "up") st.target = st.t; } });
        ui.button(mx + mw - 110, sy - 18, 110, 60, st.target > 0.5 ? "◀ " + T(L, "Aç", "Open") : T(L, "Katla", "Fold") + " ▶", () => { st.target = st.target > 0.5 ? 0 : 1; sfx(st.target > 0.5 ? "fold" : "unfold"); }, { fill: "#E76F51", size: 21, r: 12 });
        const by = sy + 62;
        ui.button(mx, by, 236, 48, T(L, "Eş ayrıtlar: ", "Matching edges: ") + (st.es ? T(L, "açık", "on") : T(L, "kapalı", "off")), () => { st.es = !st.es; build(); reSelect(); }, { fill: "#8C7BA5", active: st.es, size: 19, r: 12 });
        ui.button(mx + 246, by, 112, 48, "π ≈ " + (st.pi === 3 ? "3" : "3,14"), () => { st.pi = st.pi === 3 ? 3.14 : 3; }, { fill: "#8C7BA5", size: 20, r: 12 });
        ui.button(mx + 368, by, 122, 48, st.adv ? "BİLSEM ✓" : "BİLSEM", () => { st.adv = !st.adv; }, { fill: "#6B4A9E", active: st.adv, size: 19, r: 12 });
        ui.button(mx, by + 58, 118, 48, "⟲ 45°", () => turn(-Math.PI / 4, 0), { fill: "#457B9D", size: 20, r: 12 }); ui.button(mx + 126, by + 58, 118, 48, "45° ⟳", () => turn(Math.PI / 4, 0), { fill: "#457B9D", size: 20, r: 12 }); ui.button(mx + 252, by + 58, 118, 48, "↕ " + T(L, "Eğ", "Tilt"), () => { st.pitch = st.pitch > 0.3 ? 0 : 0.6; apply(true); }, { fill: "#457B9D", size: 20, r: 12 });
        ui.text(T(L, "Masadaki cisme tetikle (VR) ya da dokun: katla/aç. Basılı tutup sürükle: döndür.", "Trigger (VR) or tap the solid on the table: fold/open. Hold and drag: rotate."), mx, by + 118, { size: 19, color: MUTED, maxW: mw, maxLines: 2 });
        // sağ: sayılar ve ölçüler
        const rx = 886, rw = 358, cc = s.kind === "poly" ? counts(st.k, s) : null;
        ui.rect(rx, 112, rw, 676, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
        let ry = 128;
        if (cc) { [[T(L, "Köşe", "Vertices"), cc.kose, "#2A9D8F"], [T(L, "Ayrıt", "Edges"), cc.ayrit, "#457B9D"], [T(L, "Yüz", "Faces"), cc.yuz, "#E76F51"]].forEach(([lab, v, c2], i) => { ui.rect(rx + 14 + i * 114, ry, 104, 78, { fill: c2, r: 14 }); ui.text(v, rx + 66 + i * 114, ry + 30, { size: 32, align: "center", baseline: "middle", weight: 900, color: "#fff" }); ui.text(lab, rx + 66 + i * 114, ry + 62, { size: 17, align: "center", baseline: "middle", weight: 800, color: "#fff" }); });
          ry += 90; ui.text(`${cc.kose} − ${cc.ayrit} + ${cc.yuz} = ${cc.kose - cc.ayrit + cc.yuz}  (Euler)`, rx + 16, ry, { size: 20, weight: 800, color: MUTED }); ry += 34; }
        else { ui.text(s.kind === "sphere" ? T(L, "Köşesi ve ayrıtı yok; tek eğri yüzey.", "No vertices or edges; one curved surface.") : T(L, "Koninin bir tepe noktası vardır; çokyüzlülerdeki gibi köşe sayılmaz.", "A cone has one apex; it is not counted as a vertex in the polyhedron sense."), rx + 16, ry, { size: 20, maxW: rw - 32, maxLines: 2, weight: 800 }); ry += 60; }
        measures(st.k, st.d).filter(m => st.adv || m.lv <= 8).forEach(m => { if (ry > 700) return; const val = String(Math.round(m.val * 1000) / 1000).replace(".", L === "tr" ? "," : "."); ui.text((m.lv > 8 ? "★ " : "") + m.ad + ": " + val + " " + m.unit, rx + 16, ry, { size: 22, weight: 900, color: m.lv > 8 ? "#6B4A9E" : INK, maxW: rw - 32, maxLines: 1 }); ui.text(m.unit === "L" ? m.form + "; " + m.sub : `${m.form} = ${m.sub}`, rx + 16, ry + 28, { size: 19, maxW: rw - 32, maxLines: 2, color: MUTED }); ry += 82; });
        if (!st.adv) ui.text(T(L, "★ BİLSEM düğmesi ileri ölçüleri açar.", "★ BİLSEM shows advanced measures."), rx + 16, 748, { size: 18, color: MUTED, maxW: rw - 32, maxLines: 1 });
      }
    };
  }
};
