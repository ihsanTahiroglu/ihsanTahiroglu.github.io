// Geometri Mahallesi simülatörleri (2. aşama, 3. parti): Ölçme Evi ve Fraktal Evi.
// İhsan Tahiroğlu'nun GeoGebra etkinlikleri ve "Sierpinski Laboratuvarı"ndan VR duvarına uyarlandı (kod ve görseller özgün).
import { sfx } from "./sfx.js";
const INK = "#2B2140", MUTED = "#6b5f80";
const T = (L, tr, en) => (L === "tr" ? tr : en);
const nf = (v, L, d = 1) => { const p = (Math.round(v * 10 ** d) / 10 ** d).toFixed(d).split("."); const ip = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, L === "tr" ? "." : ","); return p[1] ? ip + (L === "tr" ? "," : ".") + p[1] : ip; };
const tabs = (ui, items, cur, set, color, y = 112) => { const w = (1208 - (items.length - 1) * 10) / items.length; items.forEach(([k, lab], i) => ui.button(36 + i * (w + 10), y, w, 54, lab, () => set(k), { active: cur === k, fill: color, size: 22 })); };
const chip = (ui, x, y, w, h, label, fn, on, color) => ui.button(x, y, w, h, label, fn, { fill: on ? color : "#8C7BA5", active: on, size: 22, r: 14 });
const box = (ui, x, y, w, h, fill = "#fff") => ui.rect(x, y, w, h, { fill, stroke: "#E6DCCB", r: 18 });
const SX = 380, SY = 184, SW = 864, SH = 586; // sahne
const CA = "#E76F51", CB = "#2A9D8F", CC = "#E9C46A";
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], len = v => Math.hypot(v[0], v[1]), mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const angAt = (P, i) => { const a = sub(P[(i + 1) % 3], P[i]), b = sub(P[(i + 2) % 3], P[i]); return Math.acos(Math.max(-1, Math.min(1, (a[0] * b[0] + a[1] * b[1]) / (len(a) * len(b))))) * 180 / Math.PI; };
const dir = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]);
function wedge(ctx, c, r, a0, a1, fill) { ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.arc(c[0], c[1], r, a0, a1, a1 < a0); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); }
// köşedeki iç açının başlangıç yönü ve süpürmesi (saat yönü pozitif kanvas açısı)
function cornerArc(P, i) { let s = dir(P[i], P[(i + 1) % 3]), e = dir(P[i], P[(i + 2) % 3]); let d = e - s; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI; return d >= 0 ? [s, d] : [e, -d]; }
function poly(ctx, pts, fill, stroke = INK, lw = 3) { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } }
function stage(ui) { ui.rect(SX, SY, SW, SH, { fill: "#FDFBF6", stroke: "#E6DCCB", r: 18 }); }
const clampS = ([x, y]) => [Math.max(SX + 40, Math.min(SX + SW - 40, x)), Math.max(SY + 40, Math.min(SY + SH - 40, y))];
// sürüklenebilir üçgen köşeleri; bakışla kullananlar için hazır üçgen düğmeleri ayrıca var
const okTri = Q => { for (let i = 0; i < 3; i++) if (len(sub(Q[i], Q[(i + 1) % 3])) < 60) return false; return Math.abs((Q[1][0] - Q[0][0]) * (Q[2][1] - Q[0][1]) - (Q[2][0] - Q[0][0]) * (Q[1][1] - Q[0][1])) / 2 > 2500; };
function handles(ui, P, color, onMove) { P.forEach((p, i) => { ui.circle(p[0], p[1], 16, "#fff", color, 5); ui.hit(p[0] - 40, p[1] - 40, 80, 80, null, { drag: (type, x, y) => { if (type !== "up") { const Q = P.map(v => v.slice()); Q[i] = clampS([x, y]); if (okTri(Q)) { P[i] = Q[i]; onMove && onMove(); } } } }); }); } // köşeler üst üste ya da düz çizgide olamaz
const PRESET = {
  dik: [[SX + 230, SY + 470], [SX + 640, SY + 470], [SX + 230, SY + 150]],
  esk: [[SX + 232, SY + 480], [SX + 632, SY + 480], [SX + 432, SY + 480 - 200 * Math.sqrt(3)]],
  genis: [[SX + 150, SY + 460], [SX + 720, SY + 460], [SX + 260, SY + 300]],
  cesit: [[SX + 200, SY + 470], [SX + 690, SY + 440], [SX + 480, SY + 120]]
};
const cp3 = P => P.map(p => p.slice());
function presetButtons(ui, L, y, set) { [["cesit", T(L, "Çeşitkenar", "Scalene")], ["dik", T(L, "Dik", "Right")], ["esk", T(L, "Eşkenar", "Equilateral")], ["genis", T(L, "Geniş açılı", "Obtuse")]].forEach(([k, lab], i) => ui.button(36 + (i % 2) * 165, y + Math.floor(i / 2) * 62, 155, 54, lab, () => set(cp3(PRESET[k])), { fill: "#457B9D", size: 20, r: 12 })); }
function drawTri(ui, P, fill = "#BFD7EA88") { poly(ui.c, P, fill); }
function cornerLabels(ui, P, names = ["A", "B", "C"]) { const G = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3]; P.forEach((p, i) => { const d = sub(p, G), l = len(d) || 1; ui.text(names[i], p[0] + d[0] / l * 34, p[1] + d[1] / l * 34, { size: 28, weight: 900, align: "center", baseline: "middle" }); }); }

export const SIM5 = {
  ucgenaci: { tr: { title: "Üçgenin Açıları" }, en: { title: "Angles of a Triangle" } },
  alanlar: { tr: { title: "Alan Atölyesi: Kes, Taşı, Birleştir" }, en: { title: "Area Workshop: Cut, Move, Join" } },
  cember: { tr: { title: "Çember ve Daire" }, en: { title: "Circle and Disc" } },
  yardimci: { tr: { title: "Üçgende Yardımcı Elemanlar" }, en: { title: "Special Lines in a Triangle" } },
  sierpinski: { tr: { title: "Sierpiński Laboratuvarı" }, en: { title: "Sierpiński Lab" } }
};

export const FACTORY5 = {
  // ───────── Üçgenin açıları ─────────
  ucgenaci(S, env) {
    let mode = "olc", P = cp3(PRESET.cesit), tear = 0, tearTo = 0, last = 0, guess = null, score = 0, msg = "", seen = new Set(["olc"]);
    const newGuess = () => { const v = 15 + Math.floor(Math.random() * 31) * 5; const opts = new Set([v]); while (opts.size < 4) { const o = v + (Math.floor(Math.random() * 9) - 4) * 15; if (o >= 5 && o <= 175 && o !== v) opts.add(o); } guess = { v, rot: Math.random() * Math.PI * 2, opts: [...opts].sort((a, b) => a - b) }; msg = ""; };
    newGuess();
    const check = () => { if (seen.size >= 3 && score >= 2) env.award(); };
    return {
      demo() { mode = "yirt"; P = cp3(PRESET.cesit); tear = 0; tearTo = 1; env.redraw(); },
      animating: () => Math.abs(tear - tearTo) > 1e-3,
      draw(ui) {
        const L = env.lang(), col = env.color, ctx = ui.c, now = performance.now();
        if (Math.abs(tear - tearTo) > 1e-3) { const dt = Math.min(0.05, (now - last) / 1000); tear += Math.sign(tearTo - tear) * Math.min(Math.abs(tearTo - tear), dt * 0.6); } last = now;
        tabs(ui, [["olc", T(L, "📐 Ölç", "📐 Measure")], ["yirt", T(L, "✂ Köşeleri yırt", "✂ Tear the corners")], ["paralel", T(L, "∥ Paralel ispat", "∥ Parallel proof")], ["tahmin", T(L, "🎯 Açı tahmini", "🎯 Guess the angle")]], mode, k => { mode = k; seen.add(k); check(); }, col);
        stage(ui);
        if (mode === "tahmin") {
          const c = [SX + SW / 2, SY + SH / 2 + 60], r = 230, a0 = guess.rot, a1 = a0 - guess.v * Math.PI / 180;
          ui.line(c[0], c[1], c[0] + Math.cos(a0) * r, c[1] + Math.sin(a0) * r, INK, 5); ui.line(c[0], c[1], c[0] + Math.cos(a1) * r, c[1] + Math.sin(a1) * r, INK, 5);
          wedge(ctx, c, 70, a1, a0, CC + "aa");
          box(ui, 36, 184, 320, 586);
          ui.text(T(L, "Bu açı kaç derece?", "How many degrees is this angle?"), 56, 204, { size: 25, weight: 900, maxW: 280 });
          guess.opts.forEach((v, i) => ui.button(56 + (i % 2) * 145, 290 + Math.floor(i / 2) * 80, 135, 66, v + "°", () => { if (guess.done) return; if (v === guess.v) { guess.done = true; score++; sfx("ok"); msg = T(L, "Doğru! ", "Right! ") + v + "°"; check(); setTimeout(() => { newGuess(); env.redraw(); }, 1200); } else { sfx("no"); msg = v < guess.v ? T(L, "Daha büyük. Dik açıyla (90°) karşılaştır.", "Bigger. Compare with a right angle (90°).") : T(L, "Daha küçük. Dik açıyla (90°) karşılaştır.", "Smaller. Compare with a right angle (90°)."); } }, { fill: "#2A9D8F", size: 28 }));
          ui.text(msg, 56, 470, { size: 22, weight: 800, maxW: 280, maxLines: 4, color: msg.startsWith(T(L, "Doğru", "Right")) ? "#1d7a6e" : "#C0392B" });
          ui.text(T(L, "Doğru tahmin: ", "Correct guesses: ") + score, 56, 600, { size: 24, weight: 900 });
          ui.button(56, 660, 280, 60, T(L, "Yeni açı", "New angle"), () => newGuess(), { fill: "#8C7BA5", size: 22 });
          return;
        }
        const A = [0, 1, 2].map(i => angAt(P, i)), colors = [CA, CB, CC];
        drawTri(ui, P);
        if (mode === "olc" || mode === "yirt") P.forEach((p, i) => { const [s, d] = cornerArc(P, i); if (mode === "olc" || tear < 0.02) wedge(ctx, p, 46, s, s + d, colors[i] + "cc"); });
        if (mode === "yirt" && tear >= 0.02) {
          // köşeler doğru üzerindeki Q noktasına taşınır ve yan yana dizilir
          const Q = [SX + SW / 2, SY + SH - 70], tgtStart = [-Math.PI, -Math.PI + A[0] * Math.PI / 180, -Math.PI + (A[0] + A[1]) * Math.PI / 180];
          ui.line(SX + 60, Q[1], SX + SW - 60, Q[1], INK, 3, [10, 8]);
          P.forEach((p, i) => { const [s, d] = cornerArc(P, i); let ds = tgtStart[i] - s; while (ds > Math.PI) ds -= 2 * Math.PI; while (ds < -Math.PI) ds += 2 * Math.PI; const c = lerp(p, Q, tear), st = s + ds * tear; wedge(ctx, c, 46 + 24 * tear, st, st + d, colors[i] + "dd"); });
          if (tear > 0.98) ui.text(T(L, "Üç açı yan yana bir doğru açı oluşturdu: 180°", "Side by side the three angles make a straight angle: 180°"), SX + SW / 2, Q[1] + 30, { size: 22, weight: 900, align: "center", color: "#1d7a6e" });
        }
        if (mode === "paralel") {
          let top = 0; P.forEach((p, i) => { if (p[1] < P[top][1]) top = i; }); const L1 = P[(top + 1) % 3], R1 = P[(top + 2) % 3], [l, r] = L1[0] < R1[0] ? [L1, R1] : [R1, L1], li = P.indexOf(l), ri = P.indexOf(r), d = sub(r, l), u = len(d), e = [d[0] / u, d[1] / u], T0 = P[top];
          ctx.save(); ctx.beginPath(); ctx.rect(SX + 4, SY + 4, SW - 8, SH - 8); ctx.clip(); ui.line(T0[0] - e[0] * 330, T0[1] - e[1] * 330, T0[0] + e[0] * 330, T0[1] + e[1] * 330, "#457B9D", 4); ctx.restore();
          const [sl, dl] = cornerArc(P, li), [sr, dr] = cornerArc(P, ri), [st, dt] = cornerArc(P, top);
          wedge(ctx, l, 46, sl, sl + dl, colors[li] + "cc"); wedge(ctx, r, 46, sr, sr + dr, colors[ri] + "cc"); wedge(ctx, T0, 46, st, st + dt, colors[top] + "cc");
          const toL = dir(T0, l), toR = dir(T0, r), back = Math.atan2(-e[1], -e[0]), fwd = Math.atan2(e[1], e[0]);
          let dL = toL - back; while (dL > Math.PI) dL -= 2 * Math.PI; while (dL < -Math.PI) dL += 2 * Math.PI; wedge(ctx, T0, 46, back, back + dL, colors[li] + "cc");
          let dR = toR - fwd; while (dR > Math.PI) dR -= 2 * Math.PI; while (dR < -Math.PI) dR += 2 * Math.PI; wedge(ctx, T0, 46, fwd, fwd + dR, colors[ri] + "cc");
          ui.text(T(L, "Tepeden tabana paralel bir doğru çizildi.", "A line parallel to the base is drawn through the top vertex."), SX + 24, SY + SH - 64, { size: 21, weight: 800, maxW: SW - 48 });
        }
        if (mode !== "yirt" || tear < 0.02) cornerLabels(ui, P);
        handles(ui, P, col);
        // sol sütun
        box(ui, 36, 184, 320, 586);
        const names = ["A", "B", "C"];
        names.forEach((n, i) => { ui.rect(56, 204 + i * 58, 26, 26, { fill: colors[i], r: 6 }); ui.text(`${n} = ${nf(A[i], L)}°`, 94, 202 + i * 58, { size: 28, weight: 900 }); });
        ui.text(T(L, "Toplam = ", "Sum = ") + nf(A[0] + A[1] + A[2], L) + "°", 56, 384, { size: 30, weight: 900, color: "#1d7a6e" });
        if (mode === "olc") ui.text(T(L, "Köşeleri sürükle ya da hazır bir üçgen seç. Toplam değişiyor mu?", "Drag the corners or pick a ready triangle. Does the sum change?"), 56, 436, { size: 21, maxW: 280, maxLines: 4 });
        if (mode === "yirt") ui.button(56, 436, 280, 66, tearTo > 0.5 ? T(L, "◀ Geri koy", "◀ Put back") : T(L, "Yırt ve diz ▶", "Tear and line up ▶"), () => { tearTo = tearTo > 0.5 ? 0 : 1; last = performance.now(); sfx(tearTo > 0.5 ? "fold" : "unfold"); }, { fill: "#E76F51", size: 24 });
        if (mode === "paralel") ui.text(T(L, "Aynı renkli açılar eşit (iç ters açılar). Tepedeki üç açı bir doğru boyunca dizilir: 180°.", "Angles of the same colour are equal (alternate angles). The three angles at the top lie along a straight line: 180°."), 56, 436, { size: 21, maxW: 280, maxLines: 6 });
        presetButtons(ui, L, 640, v => { P = v; tear = tearTo = 0; });
      }
    };
  },

  // ───────── Alan atölyesi ─────────
  alanlar(S, env) {
    let mode = "pk", a = 6, h = 4, k = 2, c = 3, t = 0, to = 0, last = 0, used = new Set();
    return {
      demo() { mode = "pk"; to = 1; env.redraw(); },
      animating: () => Math.abs(t - to) > 1e-3,
      draw(ui) {
        const L = env.lang(), col = env.color, ctx = ui.c, now = performance.now();
        if (Math.abs(t - to) > 1e-3) { const dt = Math.min(0.05, (now - last) / 1000); t += Math.sign(to - t) * Math.min(Math.abs(to - t), dt * 0.7); } last = now;
        // sekmeler arasında değerler o sekmenin sınırlarına çekilir; paralelkenarda kayma tabandan uzun olamaz
        if (mode === "pk") { a = Math.min(a, 9); h = Math.min(h, 6); k = Math.max(-Math.min(3, a), Math.min(Math.min(5, a), k)); } else if (mode === "ucgen") { a = Math.min(a, 9); h = Math.min(h, 6); k = Math.max(-2, Math.min(6, k)); } else { a = Math.min(a, 8); c = Math.min(c, 7); h = Math.min(h, 5); }
        tabs(ui, [["pk", T(L, "▱ Paralelkenar", "▱ Parallelogram")], ["ucgen", T(L, "△ Üçgen", "△ Triangle")], ["yamuk", T(L, "⏢ Yamuk", "⏢ Trapezoid")]], mode, kk => { mode = kk; t = to = 0; }, col);
        stage(ui);
        const minX = mode === "ucgen" ? Math.min(0, k) : 0, maxX = mode === "yamuk" ? a + c + 1 : mode === "ucgen" ? Math.max(a + k, a) : a + Math.abs(k), U = Math.min(54, (SW - 80) / (maxX - minX)), ox = SX + SW / 2 - ((maxX + minX) / 2) * U, oy = SY + SH - 70;
        const G = ([x, y]) => [ox + x * U, oy - y * U];
        ctx.strokeStyle = "#00000012"; ctx.lineWidth = 1; for (let gx = SX + 10; gx < SX + SW; gx += U) { ctx.beginPath(); ctx.moveTo(gx, SY + 10); ctx.lineTo(gx, SY + SH - 10); ctx.stroke(); } for (let gy = oy; gy > SY; gy -= U) { ctx.beginPath(); ctx.moveTo(SX + 10, gy); ctx.lineTo(SX + SW - 10, gy); ctx.stroke(); }
        const P = pts => pts.map(G);
        box(ui, 36, 184, 320, 586);
        const steppers = list => list.forEach(([lab, v, set, mn, mx], i) => ui.stepper(56, 196 + i * 116, lab, v < 0 ? "−" + -v : v, () => { set(Math.max(mn, v - 1)); t = to = 0; }, () => { set(Math.min(mx, v + 1)); t = to = 0; }, { w: 280, color: col }));
        if (mode === "pk") {
          steppers([[T(L, "Taban", "Base"), a, v => (a = v), 2, 9], [T(L, "Yükseklik", "Height"), h, v => (h = v), 1, 6], [T(L, "Kayma", "Slant"), k, v => (k = v), -Math.min(3, a), Math.min(5, a)]]);
          const K = Math.abs(k), body = k >= 0 ? [[k, 0], [a, 0], [a + k, h], [k, h]] : [[K, 0], [a, 0], [a, h], [0, h]];
          const cut = k >= 0 ? [[0, 0], [k, 0], [k, h]] : [[a, 0], [a + K, 0], [a, h]];
          const sh = k >= 0 ? a * t : -a * t;
          poly(ctx, P(body), "#BFD7EAcc"); poly(ctx, P(cut.map(([x, y]) => [x + sh, y])), "#E76F51cc");
          ui.line(...G([k >= 0 ? k : a, 0]), ...G([k >= 0 ? k : a, h]), "#C0392B", 3, [8, 6]);
          ui.text(T(L, `Alan = taban × yükseklik = ${a} × ${h} = ${a * h} birimkare`, `Area = base × height = ${a} × ${h} = ${a * h} square units`), SX + 24, SY + 20, { size: 24, weight: 900 });
          if (t > 0.98) ui.text(T(L, "Kesilen üçgen öbür yana taşındı: paralelkenar, aynı taban ve yükseklikte bir dikdörtgene dönüştü.", "The cut triangle moved across: the parallelogram became a rectangle with the same base and height."), SX + 24, SY + 56, { size: 21, maxW: SW - 48, maxLines: 2, color: "#1d7a6e", weight: 800 });
          ui.button(56, 560, 280, 66, to > 0.5 ? T(L, "◀ Geri", "◀ Back") : T(L, "Kes ve taşı ▶", "Cut and move ▶"), () => { to = to > 0.5 ? 0 : 1; last = performance.now(); sfx(to > 0.5 ? "fold" : "unfold"); if (to > 0.5) { used.add("pk"); if (used.size >= 3) env.award(); } }, { fill: "#E76F51", size: 24 });
          ui.text(T(L, "Kayma değişince alan değişir mi?", "Does the area change when the slant changes?"), 56, 650, { size: 21, maxW: 280, maxLines: 3, color: MUTED });
        } else if (mode === "ucgen") {
          steppers([[T(L, "Taban", "Base"), a, v => (a = v), 2, 9], [T(L, "Yükseklik", "Height"), h, v => (h = v), 1, 6], [T(L, "Tepe kayması", "Apex shift"), k, v => (k = v), -2, 6]]);
          const tri = [[0, 0], [a, 0], [k, h]];
          poly(ctx, P(tri), "#BFD7EAcc");
          if (t > 0.01) { const tw = tri.map(([x, y]) => [a + k - x, h - y]); const mv = tw.map(([x, y]) => [x + (1 - t) * 1.5, y + (1 - t) * 2]); poly(ctx, P(mv), "#2A9D8F99"); }
          ui.line(...G([k, 0]), ...G([k, h]), "#C0392B", 3, [8, 6]);
          ui.text(T(L, `Alan = taban × yükseklik ÷ 2 = ${a} × ${h} ÷ 2 = ${nf(a * h / 2, L, a * h % 2 ? 1 : 0)} birimkare`, `Area = base × height ÷ 2 = ${a} × ${h} ÷ 2 = ${nf(a * h / 2, L, a * h % 2 ? 1 : 0)} square units`), SX + 24, SY + 20, { size: 24, weight: 900, maxW: SW - 48 });
          if (t > 0.98) ui.text(T(L, "Ters çevrilmiş ikiziyle birlikte bir paralelkenar oluştu: üçgen, onun yarısı.", "Together with its upside-down twin it makes a parallelogram: the triangle is half of it."), SX + 24, SY + 56, { size: 21, maxW: SW - 48, maxLines: 2, color: "#1d7a6e", weight: 800 });
          ui.button(56, 560, 280, 66, to > 0.5 ? T(L, "◀ İkizi kaldır", "◀ Remove twin") : T(L, "İkizini ekle ▶", "Add its twin ▶"), () => { to = to > 0.5 ? 0 : 1; last = performance.now(); sfx(to > 0.5 ? "fold" : "unfold"); if (to > 0.5) { used.add("ucgen"); if (used.size >= 3) env.award(); } }, { fill: "#2A9D8F", size: 24 });
          ui.text(T(L, "Tepeyi kaydır: taban ve yükseklik aynıysa alan değişir mi?", "Shift the apex: with the same base and height, does the area change?"), 56, 650, { size: 21, maxW: 280, maxLines: 3, color: MUTED });
        } else {
          steppers([[T(L, "Alt taban", "Lower base"), a, v => (a = v), 2, 8], [T(L, "Üst taban", "Upper base"), c, v => (c = v), 1, 7], [T(L, "Yükseklik", "Height"), h, v => (h = v), 1, 5]]);
          const kk = 1, trap = [[0, 0], [a, 0], [kk + c, h], [kk, h]];
          poly(ctx, P(trap), "#BFD7EAcc");
          if (t > 0.01) { const tw = trap.map(([x, y]) => [a + kk + c - x + (1 - t) * 1.5, h - y + (1 - t) * 2]); poly(ctx, P(tw), "#E9C46Aaa"); }
          ui.text(T(L, `Alan = (alt + üst) × yükseklik ÷ 2 = (${a} + ${c}) × ${h} ÷ 2 = ${nf((a + c) * h / 2, L, ((a + c) * h) % 2 ? 1 : 0)} birimkare`, `Area = (lower + upper) × height ÷ 2 = (${a} + ${c}) × ${h} ÷ 2 = ${nf((a + c) * h / 2, L, ((a + c) * h) % 2 ? 1 : 0)} square units`), SX + 24, SY + 20, { size: 23, weight: 900, maxW: SW - 48 });
          if (t > 0.98) ui.text(T(L, `Ters ikiziyle tabanı ${a} + ${c} = ${a + c} olan bir paralelkenar oluştu; yamuk onun yarısı.`, `With its upside-down twin it makes a parallelogram with base ${a} + ${c} = ${a + c}; the trapezoid is half of it.`), SX + 24, SY + 56, { size: 21, maxW: SW - 48, maxLines: 2, color: "#1d7a6e", weight: 800 });
          ui.button(56, 560, 280, 66, to > 0.5 ? T(L, "◀ İkizi kaldır", "◀ Remove twin") : T(L, "İkizini ekle ▶", "Add its twin ▶"), () => { to = to > 0.5 ? 0 : 1; last = performance.now(); sfx(to > 0.5 ? "fold" : "unfold"); if (to > 0.5) { used.add("yamuk"); if (used.size >= 3) env.award(); } }, { fill: "#E9A23B", size: 24 });
          ui.text(T(L, "İki yamuk neden tam bir paralelkenar yapar?", "Why do two trapezoids make a whole parallelogram?"), 56, 650, { size: 21, maxW: 280, maxLines: 3, color: MUTED });
        }
      }
    };
  },

  // ───────── Çember ve daire ─────────
  cember(S, env) {
    let mode = "pi", d = 2, roll = 0, rollTo = 0, last = 0, arc = 100, pAng = 250, slices = 8, seen = new Set(["pi"]), rr = 3, rows = [], dq = null; // dedektif: İhsan Tahiroğlu, Pi Dedektifleri Laboratuvarı
    // P büyük yay dışına düşerse yasak bölgenin öbür ucuna atlar: bakışla kullananlar takılmasın
    const moveP = dl => { const a0 = 90 - arc / 2, a1 = 90 + arc / 2; let pd = ((pAng + dl) % 360 + 360) % 360; if (pd > a0 - 8 && pd < a1 + 8) pd = dl > 0 ? a1 + 8 : a0 - 8; pAng = pd; };
    return {
      demo() { mode = "pi"; roll = 0; rollTo = 1; env.redraw(); },
      animating: () => Math.abs(roll - rollTo) > 1e-3,
      draw(ui) {
        const L = env.lang(), col = env.color, ctx = ui.c, now = performance.now();
        if (Math.abs(roll - rollTo) > 1e-3) { const dt = Math.min(0.05, (now - last) / 1000); roll += Math.sign(rollTo - roll) * Math.min(Math.abs(rollTo - roll), dt * 0.35); } last = now;
        tabs(ui, [["pi", T(L, "🛞 π'yi ölç", "🛞 Measure π")], ["dedektif", T(L, "π Dedektifi", "π Detective")], ["alan", T(L, "🍕 Dairenin alanı", "🍕 Area of a disc")], ["aci", T(L, "BİLSEM: Merkez-çevre açı", "Central & inscribed")]], mode, k => { mode = k; if (k !== "dedektif") seen.add(k); if (seen.size >= 3 && seen.has("dedektif")) env.award(); }, col);
        stage(ui); box(ui, 36, 184, 320, 586);
        if (mode === "pi") {
          ui.stepper(56, 196, T(L, "Çap (birim)", "Diameter (units)"), d, () => { d = Math.max(1, d - 1); roll = rollTo = 0; }, () => { d = Math.min(3, d + 1); roll = rollTo = 0; }, { w: 280, color: col });
          const u = 66, r = d * u / 2, C = Math.PI * d * u, x0 = SX + 40, gy = SY + SH - 90, cx = x0 + r + roll * C, cy = gy - r;
          ui.line(SX + 20, gy, SX + SW - 20, gy, INK, 3);
          ui.line(x0 + r, gy, cx, gy, CA, 9);
          for (let i = 0; i < 4; i++) { const xs = x0 + r + i * d * u; if (i < 3 || roll > 0.98) { const xe = Math.min(xs + d * u, x0 + r + C); if (xe > xs) { ui.line(xs, gy + 22, xe, gy + 22, i % 2 ? "#457B9D" : "#2A9D8F", 9); ui.text(i < 3 ? String(i + 1) : (L === "tr" ? "0,14…" : "0.14…"), (xs + xe) / 2, gy + 34, { size: 18, align: "center", weight: 900 }); } } }
          ui.circle(cx, cy, r, "#BFD7EA88", INK, 4); const sp = roll * 2 * Math.PI + Math.PI / 2; ui.line(cx, cy, cx + Math.cos(sp) * r, cy + Math.sin(sp) * r, CA, 4); ui.circle(cx + Math.cos(sp) * r, cy + Math.sin(sp) * r, 8, CA);
          ui.line(cx - r, cy, cx + r, cy, "#457B9D", 3, [6, 5]);
          ui.button(56, 330, 280, 66, rollTo > 0.5 ? T(L, "◀ Başa dön", "◀ Back") : T(L, "Bir tur yuvarla ▶", "Roll one turn ▶"), () => { rollTo = rollTo > 0.5 ? 0 : 1; last = performance.now(); sfx("open"); }, { fill: "#E76F51", size: 24 });
          ui.text(T(L, "Çevre ÷ çap = 3,14159…", "Circumference ÷ diameter = 3.14159…"), 56, 420, { size: 23, weight: 900, maxW: 280, maxLines: 2, color: "#1d7a6e" });
          ui.text(T(L, "Çap kaç olursa olsun, çevre çapın 3 katından biraz fazla. Bu sayıya π (pi) denir.", "Whatever the diameter, the circumference is a bit more than 3 diameters. This number is called π (pi)."), 56, 500, { size: 21, maxW: 280, maxLines: 6 });
          ui.text(T(L, "Mavi-yeşil şeritler çap uzunluğunda. Turuncu iz: çevre.", "Blue-green strips are one diameter long. Orange trail: the circumference."), SX + 24, SY + 20, { size: 21, weight: 800, maxW: SW - 48 });
        } else if (mode === "dedektif") {
          ui.stepper(56, 196, T(L, "Yarıçap (cm)", "Radius (cm)"), rr, () => { rr = Math.max(1, rr - 1); }, () => { rr = Math.min(10, rr + 1); }, { w: 280, color: col });
          ui.button(56, 330, 280, 66, T(L, "Ölç, tabloya ekle", "Measure, add to table"), () => { if (!rows.some(o => o.r === rr)) { rows.push({ r: rr, d: 2 * rr, C: Math.round(2 * Math.PI * rr * 100) / 100 }); rows.sort((a, b) => a.r - b.r); sfx("open"); } dq = null; }, { fill: CA, size: 22 });
          ui.button(56, 410, 280, 56, T(L, "Tabloyu temizle", "Clear the table"), () => { rows = []; dq = null; }, { fill: "#8C7BA5", size: 20 });
          ui.text(T(L, "En az 5 farklı çember ölç. Sonra hangi sütunun hep aynı kaldığını bul.", "Measure at least 5 different circles. Then find the column that always stays the same."), 56, 490, { size: 21, maxW: 280, maxLines: 5 });
          const ccx = SX + 130, ccy = SY + 150, pr = 10 + rr * 11; ui.circle(ccx, ccy, pr, "#BFD7EA88", INK, 4); ui.line(ccx - pr, ccy, ccx + pr, ccy, "#457B9D", 3, [6, 5]); ui.text(T(L, "çap = ", "d = ") + 2 * rr + " cm", ccx, ccy + pr + 26, { size: 20, align: "center", weight: 800 });
          const H = [T(L, "Çap d", "Diam. d"), T(L, "Çevre Ç", "Circ. C"), "Ç × d", "Ç ÷ d", "Ç − d", "Ç + d"].map((h, i) => (L === "tr" || i < 2 ? h : h.replace(/Ç/g, "C"))), tx = SX + 270, cw = [90, 100, 110, 90, 90, 90];
          let xx = tx; H.forEach((h, i) => { ui.rect(xx, SY + 20, cw[i] - 6, 44, { fill: i === 3 && dq === "div" ? "#2A9D8F" : "#3D3B6E", r: 8 }); ui.text(h, xx + (cw[i] - 6) / 2, SY + 42, { size: 18, align: "center", baseline: "middle", weight: 900, color: "#fff" }); xx += cw[i]; });
          rows.slice(-8).forEach((o, j) => { const vals = [o.d, o.C, o.C * o.d, o.C / o.d, o.C - o.d, o.C + o.d], y = SY + 74 + j * 40; let x = tx; vals.forEach((v, i) => { ui.rect(x, y, cw[i] - 6, 34, { fill: i === 3 && dq === "div" ? "#D8F3EE" : "#fff", stroke: "#E6DCCB", r: 6 }); ui.text(nf(v, L, i === 0 ? 0 : 2), x + (cw[i] - 6) / 2, y + 17, { size: 18, align: "center", baseline: "middle", weight: 800 }); x += cw[i]; }); });
          if (!rows.length) ui.text(T(L, "Henüz ölçüm yok.", "No measurements yet."), tx, SY + 84, { size: 20, color: MUTED });
          if (rows.length >= 5) { const qy = SY + 420; ui.text(T(L, "Hangi sütun çap değişse de hep aynı?", "Which column stays the same whatever the diameter?"), SX + 24, qy, { size: 22, weight: 900 });
            [["mul", "Ç × d"], ["div", "Ç ÷ d"], ["sub", "Ç − d"], ["add", "Ç + d"]].forEach(([k, lab], i) => ui.button(SX + 24 + i * 205, qy + 40, 190, 56, L === "tr" ? lab : lab.replace(/Ç/g, "C"), () => { dq = k; sfx(k === "div" ? "ok" : "no"); if (k === "div") { seen.add("dedektif"); if (seen.size >= 3) env.award(); } }, { fill: dq === k ? (k === "div" ? CB : CA) : "#8C7BA5", size: 22 }));
            if (dq) ui.text(dq === "div" ? T(L, "Evet! Çevre ÷ çap her çemberde ≈ 3,14. Bu sabit orana π denir; çevre ile çap doğru orantılıdır.", "Yes! Circumference ÷ diameter ≈ 3.14 for every circle. This constant ratio is called π; circumference and diameter are directly proportional.") : T(L, "Bu sütundaki sayılara bak: çember büyüdükçe değişiyor.", "Look at that column: it changes as the circle grows."), SX + 24, qy + 112, { size: 21, weight: 900, maxW: SW - 48, maxLines: 2, color: dq === "div" ? "#1d7a6e" : "#B5523B" }); }
        } else if (mode === "alan") {
          ui.stepper(56, 196, T(L, "Dilim sayısı", "Number of slices"), slices, () => { slices = Math.max(4, slices - 4); }, () => { slices = Math.min(32, slices + 4); }, { w: 280, color: col });
          const r = 130, ccx = SX + 180, ccy = SY + 230, n = slices, da = 2 * Math.PI / n;
          for (let i = 0; i < n; i++) wedge(ctx, [ccx, ccy], r, -Math.PI / 2 + i * da, -Math.PI / 2 + (i + 1) * da, i % 2 ? "#E9C46Acc" : "#E76F51cc");
          // dilimleri sırayla ters-düz dizerek dikdörtgene benzeyen şekil
          const w = r * Math.PI / (n / 2), bx = SX + 360, by = SY + 440;
          for (let i = 0; i < n; i++) { const up = i % 2 === 0, x = bx + (i / 2) * w; const tip = up ? [x + w / 2, by - r] : [x + w / 2, by]; const base = up ? by : by - r; ctx.beginPath(); if (up) { ctx.moveTo(x + w / 2, by - r); ctx.arc(x + w / 2, by - r, r, Math.PI / 2 - da / 2, Math.PI / 2 + da / 2); } else { ctx.moveTo(x + w / 2, by); ctx.arc(x + w / 2, by, r, -Math.PI / 2 - da / 2, -Math.PI / 2 + da / 2); } ctx.closePath(); ctx.fillStyle = up ? "#E76F51cc" : "#E9C46Acc"; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke(); }
          ui.text("π · r", bx + (n / 4) * w, by + 40, { size: 26, weight: 900, align: "center" }); ui.text("r", bx - 22, by - r / 2, { size: 26, weight: 900, align: "center", baseline: "middle" });
          ui.text(T(L, "Dilimler çoğaldıkça şekil, kenarları π · r ve r olan bir dikdörtgene benzer.", "As the slices increase, the shape looks like a rectangle with sides π · r and r."), 56, 330, { size: 21, maxW: 280, maxLines: 5 });
          ui.text(T(L, "Alan = π · r · r = π · r²", "Area = π · r · r = π · r²"), 56, 480, { size: 26, weight: 900, maxW: 280, color: "#1d7a6e" });
          ui.text(T(L, "Çevrenin yarısı = π · r, çünkü çevre 2 · π · r.", "Half the circumference = π · r, because the circumference is 2 · π · r."), 56, 560, { size: 21, maxW: 280, maxLines: 4, color: MUTED });
        } else {
          ui.stepper(56, 196, T(L, "Yay (merkez açı)", "Arc (central angle)"), arc + "°", () => { arc = Math.max(20, arc - 10); }, () => { arc = Math.min(180, arc + 10); }, { w: 280, color: col });
          ui.stepper(56, 316, T(L, "P noktasını gezdir", "Move point P"), "↻", () => moveP(-15), () => moveP(15), { w: 280, color: "#457B9D" });
          const O = [SX + SW / 2 + 60, SY + SH / 2 + 20], R = 230, a0 = 90 - arc / 2, a1 = 90 + arc / 2, pt = deg => [O[0] + R * Math.cos(deg * Math.PI / 180), O[1] + R * Math.sin(deg * Math.PI / 180)];
          // P her zaman büyük yay üzerinde kalsın
          let pd = ((pAng % 360) + 360) % 360; if (pd > a0 - 8 && pd < a1 + 8) { pd = pd < 90 ? a0 - 8 : a1 + 8; } if (arc === 180 && pd > 270 - 1 && pd < 270 + 1) pd = 270;
          const A = pt(a0), B = pt(a1), Pp = pt(pd);
          ui.circle(O[0], O[1], R, "#BFD7EA55", INK, 4);
          ctx.beginPath(); ctx.arc(O[0], O[1], R, a0 * Math.PI / 180, a1 * Math.PI / 180); ctx.strokeStyle = CA; ctx.lineWidth = 9; ctx.stroke();
          ui.line(O[0], O[1], A[0], A[1], "#457B9D", 4); ui.line(O[0], O[1], B[0], B[1], "#457B9D", 4); ui.line(Pp[0], Pp[1], A[0], A[1], "#2A9D8F", 4); ui.line(Pp[0], Pp[1], B[0], B[1], "#2A9D8F", 4);
          wedge(ctx, O, 40, a0 * Math.PI / 180, a1 * Math.PI / 180, "#457B9Daa");
          const s1 = dir(Pp, A), s2 = dir(Pp, B); let dd = s2 - s1; while (dd > Math.PI) dd -= 2 * Math.PI; while (dd < -Math.PI) dd += 2 * Math.PI; wedge(ctx, Pp, 40, s1, s1 + dd, "#2A9D8Faa");
          [[O, "O"], [A, "A"], [B, "B"], [Pp, "P"]].forEach(([p, n]) => { ui.circle(p[0], p[1], 7, INK); const dx = p[0] - O[0], dy = p[1] - O[1], l = Math.hypot(dx, dy) || 1; ui.text(n, p[0] + (n === "O" ? -24 : dx / l * 26), p[1] + (n === "O" ? -20 : dy / l * 26), { size: 26, weight: 900, align: "center", baseline: "middle" }); });
          ui.hit(Pp[0] - 40, Pp[1] - 40, 80, 80, null, { drag: (type, x, y) => { if (type !== "up") pAng = Math.atan2(y - O[1], x - O[0]) * 180 / Math.PI; } });
          const ins = Math.abs(dd) * 180 / Math.PI;
          ui.text(T(L, `Merkez açı AOB = ${arc}°`, `Central angle AOB = ${arc}°`), 56, 450, { size: 24, weight: 900, color: "#457B9D" });
          ui.text(T(L, `Çevre açı APB = ${nf(ins, L, 0)}°`, `Inscribed angle APB = ${nf(ins, L, 0)}°`), 56, 492, { size: 24, weight: 900, color: "#1d7a6e" });
          ui.text(arc === 180 ? T(L, "Yay yarım çember: P nerede olursa olsun APB dik açı (90°).", "The arc is a semicircle: wherever P is, APB is a right angle (90°).") : T(L, "P'yi gezdir: çevre açı değişiyor mu? Merkez açıyla ilişkisi ne?", "Move P around: does the inscribed angle change? How is it related to the central angle?"), 56, 545, { size: 21, maxW: 280, maxLines: 6 });
        }
      }
    };
  },

  // ───────── Üçgende yardımcı elemanlar ─────────
  yardimci(S, env) {
    let mode = "kenar", P = cp3(PRESET.cesit), seen = new Set(["kenar"]);
    const cross = (p1, p2, p3, p4) => { const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]); if (Math.abs(d) < 1e-9) return null; const a = p1[0] * p2[1] - p1[1] * p2[0], b = p3[0] * p4[1] - p3[1] * p4[0]; return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d]; };
    const foot = (p, a, b) => { const ab = sub(b, a), t = ((p[0] - a[0]) * ab[0] + (p[1] - a[1]) * ab[1]) / (ab[0] ** 2 + ab[1] ** 2); return [a[0] + ab[0] * t, a[1] + ab[1] * t, t]; };
    return {
      demo() { mode = "aciortay"; env.redraw(); },
      draw(ui) {
        const L = env.lang(), col = env.color, ctx = ui.c;
        tabs(ui, [["kenar", T(L, "Kenarortay", "Medians")], ["aciortay", T(L, "Açıortay", "Angle bisectors")], ["yukseklik", T(L, "Yükseklik", "Altitudes")], ["euler", T(L, "BİLSEM: Euler doğrusu", "Gifted: Euler line")]], mode, k => { mode = k; seen.add(k); if (seen.size >= 3) env.award(); }, col);
        stage(ui); box(ui, 36, 184, 320, 586);
        const [A, B, C] = P, a = len(sub(B, C)), b = len(sub(A, C)), c = len(sub(A, B));
        const Gc = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
        const Hc = cross(A, foot(A, B, C), B, foot(B, A, C));
        const Oc = cross(mid(A, B), [mid(A, B)[0] - (B[1] - A[1]), mid(A, B)[1] + (B[0] - A[0])], mid(A, C), [mid(A, C)[0] - (C[1] - A[1]), mid(A, C)[1] + (C[0] - A[0])]);
        drawTri(ui, P);
        const tx = (s, y, o = {}) => ui.text(s, 56, y, Object.assign({ size: 21, maxW: 280, maxLines: 6 }, o));
        if (mode === "kenar") {
          const M = [mid(B, C), mid(A, C), mid(A, B)];
          P.forEach((p, i) => { ui.line(p[0], p[1], M[i][0], M[i][1], CA, 4); ui.circle(M[i][0], M[i][1], 7, CA); });
          ui.circle(Gc[0], Gc[1], 10, "#C0392B", "#fff", 3); ui.text("G", Gc[0] + 16, Gc[1] - 16, { size: 26, weight: 900, color: "#C0392B" });
          const AG = len(sub(A, Gc)), GD = len(sub(Gc, M[0]));
          tx(T(L, "Kenarortay: köşeyi karşı kenarın orta noktasına bağlar. Üçü tek noktada kesişir: ağırlık merkezi G.", "A median joins a corner to the midpoint of the opposite side. All three meet at one point: the centroid G."), 204);
          ui.text("BİLSEM", 56, 372, { size: 18, weight: 900, color: "#6B4A9E" }); ui.text(`AG ÷ GD = ${nf(AG / GD, L, 2)}`, 56, 400, { size: 28, weight: 900, color: "#1d7a6e" });
          tx(T(L, "Köşeleri sürükle: oran hep 2 mi? Kartondan bir üçgen G noktasından kalem ucunda dengede durur.", "Drag the corners: is the ratio always 2? A card triangle balances on a pencil tip at G."), 450);
        } else if (mode === "aciortay") {
          const I = [(a * A[0] + b * B[0] + c * C[0]) / (a + b + c), (a * A[1] + b * B[1] + c * C[1]) / (a + b + c)], s = (a + b + c) / 2, area = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / 2, r = area / s;
          const D = [(b * B[0] + c * C[0]) / (b + c), (b * B[1] + c * C[1]) / (b + c)];
          [[A, D], [B, [(a * A[0] + c * C[0]) / (a + c), (a * A[1] + c * C[1]) / (a + c)]], [C, [(a * A[0] + b * B[0]) / (a + b), (a * A[1] + b * B[1]) / (a + b)]]].forEach(([p, q]) => ui.line(p[0], p[1], q[0], q[1], CB, 4));
          ui.circle(I[0], I[1], r, null, "#457B9D", 3); ui.circle(I[0], I[1], 10, "#457B9D", "#fff", 3); ui.text("I", I[0] + 14, I[1] - 18, { size: 26, weight: 900, color: "#457B9D" }); ui.circle(D[0], D[1], 7, CB); ui.text("D", D[0] + 12, D[1] + 10, { size: 22, weight: 900 });
          tx(T(L, "Açıortay açıyı iki eş parçaya böler. Üçü tek noktada kesişir: iç teğet çemberin merkezi I.", "An angle bisector splits an angle into two equal parts. All three meet at one point: the centre I of the inscribed circle."), 204);
          ui.text("BİLSEM", 56, 352, { size: 18, weight: 900, color: "#6B4A9E" }); ui.text(`BD ÷ DC = ${nf(len(sub(B, D)) / len(sub(D, C)), L, 2)}`, 56, 380, { size: 24, weight: 900, color: "#1d7a6e" });
          ui.text(`AB ÷ AC = ${nf(c / b, L, 2)}`, 56, 418, { size: 24, weight: 900, color: "#1d7a6e" });
          tx(T(L, "A'dan çizilen açıortay karşı kenarı, A'ya komşu kenarların oranında böler.", "The bisector from A divides the opposite side in the ratio of the two sides next to A."), 470);
        } else if (mode === "yukseklik") {
          ctx.save(); ctx.beginPath(); ctx.rect(SX, SY, SW, SH); ctx.clip();
          P.forEach((p, i) => { const q = P[(i + 1) % 3], w = P[(i + 2) % 3], f = foot(p, q, w); ui.line(p[0], p[1], f[0], f[1], CC, 4); if (f[2] < 0 || f[2] > 1) ui.line(f[0], f[1], f[2] < 0 ? q[0] : w[0], f[2] < 0 ? q[1] : w[1], INK, 2, [6, 6]); ui.rect(f[0] - 6, f[1] - 6, 12, 12, { stroke: INK, lw: 2, r: 0 }); });
          ctx.restore();
          if (Hc) { ctx.save(); ctx.beginPath(); ctx.rect(SX, SY, SW, SH); ctx.clip(); P.forEach(p => ui.line(p[0], p[1], Hc[0], Hc[1], "#B7950B", 2, [5, 6])); ctx.restore(); }
          if (Hc) { const inS = Hc[0] > SX && Hc[0] < SX + SW && Hc[1] > SY && Hc[1] < SY + SH; if (inS) { ui.circle(Hc[0], Hc[1], 10, "#B7950B", "#fff", 3); ui.text("H", Hc[0] + 14, Hc[1] - 18, { size: 26, weight: 900, color: "#B7950B" }); } }
          const obt = [0, 1, 2].some(i => angAt(P, i) > 90.5), right = [0, 1, 2].some(i => Math.abs(angAt(P, i) - 90) <= 0.5);
          tx(T(L, "Yükseklik: köşeden karşı kenara (ya da uzantısına) dik inen doğru parçası. Üç yükseklik doğrusu H noktasında kesişir.", "An altitude drops from a corner perpendicular to the opposite side (or its extension). The three altitude lines meet at H."), 204);
          ui.text(obt ? T(L, "Geniş açılı: H üçgenin dışında.", "Obtuse: H is outside.") : right ? T(L, "Dik üçgen: H dik köşede.", "Right triangle: H is at the right corner.") : T(L, "Dar açılı: H üçgenin içinde.", "Acute: H is inside."), 56, 400, { size: 23, weight: 900, color: "#B7950B", maxW: 280, maxLines: 2 });
        } else {
          ctx.save(); ctx.beginPath(); ctx.rect(SX, SY, SW, SH); ctx.clip();
          if (Oc) { const R = len(sub(Oc, A)); ui.circle(Oc[0], Oc[1], R, null, "#8E6CC7", 2); }
          if (Oc && Hc) { const d = sub(Hc, Oc), l = len(d) || 1; ui.line(Oc[0] - d[0] / l * 900, Oc[1] - d[1] / l * 900, Oc[0] + d[0] / l * 900, Oc[1] + d[1] / l * 900, "#C0392B", 3, [10, 6]); }
          ctx.restore();
          [[Gc, "G", "#C0392B"], [Hc, "H", "#B7950B"], [Oc, "O", "#8E6CC7"]].forEach(([p, n, cc]) => { if (p && p[0] > SX && p[0] < SX + SW && p[1] > SY && p[1] < SY + SH) { ui.circle(p[0], p[1], 10, cc, "#fff", 3); ui.text(n, p[0] + 14, p[1] - 18, { size: 26, weight: 900, color: cc }); } });
          const OG = Oc ? len(sub(Gc, Oc)) : 0, GH = Oc && Hc ? len(sub(Hc, Gc)) : 0;
          tx(T(L, "O: çevrel çemberin merkezi (kenar orta dikmeleri). G: ağırlık merkezi. H: yüksekliklerin kesişimi.", "O: centre of the circumscribed circle (perpendicular bisectors). G: centroid. H: where the altitudes meet."), 204);
          ui.text(`GH ÷ OG = ${OG > 1 ? nf(GH / OG, L, 2) : "—"}`, 56, 400, { size: 26, weight: 900, color: "#1d7a6e" });
          tx(T(L, "Euler 1765'te bu üç noktanın hep aynı doğru üzerinde olduğunu gösterdi. Eşkenar üçgende ne olur?", "In 1765 Euler showed that these three points always lie on one line. What happens in an equilateral triangle?"), 450);
        }
        cornerLabels(ui, P); handles(ui, P, col);
        presetButtons(ui, L, 640, v => { P = v; });
      }
    };
  },

  // ───────── Sierpiński laboratuvarı ─────────
  sierpinski(S, env) {
    let mode = "kaos", sq = false, colorOn = true, lvl = 0, rows = 16, odd = true, n = 0, last = null, msg = "", awarded = false;
    const LV = [];
    const N = 560, off = document.createElement("canvas"); off.width = off.height = N; const oc = off.getContext("2d");
    const TRI = [[0.5, 0.06], [0.04, 0.9], [0.96, 0.9]], SQ = [[0.08, 0.08], [0.92, 0.08], [0.92, 0.92], [0.08, 0.92]], COL = ["#E76F51", "#2A9D8F", "#E9C46A", "#8E6CC7"];
    let p = [0.18, 0.62];
    const reset = () => { oc.fillStyle = "#1B1340"; oc.fillRect(0, 0, N, N); n = 0; last = null; p = sq ? [0.3, 0.7] : [0.18, 0.62]; msg = ""; };
    reset();
    const corner = face => sq ? (face <= 4 ? face - 1 : -1) : Math.floor((face - 1) / 2);
    const step = (face, show) => { const k = corner(face); if (k < 0) { if (show) msg = "5 / 6"; return false; } const V = (sq ? SQ : TRI)[k], from = p.slice(); p = [(p[0] + V[0]) / 2, (p[1] + V[1]) / 2]; oc.fillStyle = colorOn ? COL[k] : "#FFFFFF"; oc.fillRect(p[0] * N - 1, p[1] * N - 1, 2, 2); n++; if (show) last = { from, to: p.slice(), V, face, k }; return true; };
    const many = m => { let c = 0; while (c < m) { if (step(1 + Math.floor(Math.random() * 6), false)) c++; } last = null; if (!sq && n >= 1000 && lvl >= 5 && !awarded) { awarded = true; env.award(); } };
    const lvlTris = (ctx, x, y, s, d) => { if (d === 0) { ctx.moveTo(x, y); ctx.lineTo(x - s / 2, y + s * 0.866); ctx.lineTo(x + s / 2, y + s * 0.866); ctx.closePath(); return; } const h = s / 2; lvlTris(ctx, x, y, h, d - 1); lvlTris(ctx, x - h / 2, y + h * 0.866, h, d - 1); lvlTris(ctx, x + h / 2, y + h * 0.866, h, d - 1); };
    return {
      demo() { mode = "kaos"; many(3000); env.redraw(); },
      draw(ui) {
        const L = env.lang(), col = env.color, ctx = ui.c;
        tabs(ui, [["kaos", T(L, "🎲 Kaos oyunu", "🎲 Chaos game")], ["seviye", T(L, "🔺 Seviyeler", "🔺 Levels")], ["pascal", T(L, "🔢 Pascal üçgeni", "🔢 Pascal's triangle")]], mode, k => { mode = k; }, col);
        box(ui, 36, 184, 320, 586);
        const bx = SX + (SW - N) / 2, by = SY + 13;
        if (mode === "kaos") {
          ui.rect(bx - 6, by - 6, N + 12, N + 12, { fill: "#1B1340", r: 12 }); ui.c.drawImage(off, bx, by);
          (sq ? SQ : TRI).forEach((V, i) => { ui.circle(bx + V[0] * N, by + V[1] * N, 10, COL[i], "#fff", 2); ui.text("ABCD"[i], bx + V[0] * N + (V[0] < 0.3 ? 22 : V[0] > 0.7 ? -22 : 22), by + V[1] * N + (V[1] < 0.5 ? 0 : -24), { size: 24, weight: 900, color: "#fff", align: "center", baseline: "middle" }); });
          if (last) { ui.line(bx + last.from[0] * N, by + last.from[1] * N, bx + last.V[0] * N, by + last.V[1] * N, "#ffffff88", 2, [6, 6]); ui.circle(bx + last.to[0] * N, by + last.to[1] * N, 7, "#FFD166"); }
          else if (n === 0) ui.circle(bx + p[0] * N, by + p[1] * N, 7, "#FFD166");
          ui.text(T(L, "Sınıfın zarı:", "The class's die:"), 56, 196, { size: 22, weight: 900 });
          for (let f = 1; f <= 6; f++) ui.button(56 + ((f - 1) % 3) * 94, 230 + Math.floor((f - 1) / 3) * 64, 86, 56, String(f), () => { if (step(f, true)) { sfx("tick"); msg = T(L, `Zar ${f} → ${"ABCD"[corner(f)]} köşesine doğru yarı yol`, `Die ${f} → halfway to corner ${"ABCD"[corner(f)]}`); } else { msg = T(L, "5 ya da 6: zarı tekrar at!", "5 or 6: roll again!"); } }, { fill: "#457B9D", size: 20, r: 12 });
          ui.text(sq ? T(L, "1→A · 2→B · 3→C · 4→D", "1→A · 2→B · 3→C · 4→D") : T(L, "1–2 → A · 3–4 → B · 5–6 → C", "1–2 → A · 3–4 → B · 5–6 → C"), 56, 362, { size: 21, weight: 800 });
          ui.text(msg || T(L, "Seçilen köşeye doğru yolun yarısı kadar git, nokta koy.", "Go halfway towards the chosen corner and mark a point."), 56, 394, { size: 20, maxW: 280, maxLines: 3, color: MUTED });
          [["+100", 100], ["+1000", 1000], ["+10 000", 10000]].forEach(([lab, m], i) => ui.button(56 + i * 94, 470, 86, 56, lab, () => { many(m); sfx("tick"); }, { fill: "#E76F51", size: 18, r: 12 }));
          ui.text(T(L, "Nokta: ", "Points: ") + n, 56, 540, { size: 24, weight: 900 });
          ui.button(56, 580, 135, 54, T(L, "↺ Baştan", "↺ Reset"), () => reset(), { fill: "#8C7BA5", size: 20, r: 12 });
          ui.button(201, 580, 135, 54, colorOn ? T(L, "Renkli", "Colour") : T(L, "Beyaz", "White"), () => { colorOn = !colorOn; }, { fill: "#8C7BA5", size: 20, r: 12 });
          ui.button(56, 644, 280, 54, sq ? T(L, "△ Üçgene dön", "△ Back to triangle") : T(L, "□ Kare dene", "□ Try a square"), () => { sq = !sq; reset(); }, { fill: "#2F6690", size: 21, r: 12 });
          ui.text(sq ? T(L, "Yine yarı yol. Bir desen çıkacak mı?", "Still halfway. Will a pattern appear?") : T(L, "Rastgele zar, ama düzenli bir desen. Neden?", "Random rolls, yet a regular pattern. Why?"), 56, 712, { size: 20, maxW: 280, maxLines: 2, weight: 800, color: "#C0392B" });
        } else if (mode === "seviye") {
          ui.stepper(56, 196, T(L, "Seviye", "Level"), lvl, () => { lvl = Math.max(0, lvl - 1); sfx("tick"); }, () => { lvl = Math.min(8, lvl + 1); sfx("tick"); if (!awarded && lvl >= 5 && n >= 1000) { awarded = true; env.award(); } }, { w: 280, color: col });
          stage(ui); if (!LV[lvl]) { const cv = document.createElement("canvas"); cv.width = 540; cv.height = 470; const c2 = cv.getContext("2d"); for (let j = 0; j < 1; j++) { c2.beginPath(); lvlTris(c2, 270, 5, 520, lvl); c2.fillStyle = "#E76F51"; c2.fill(); } LV[lvl] = cv; } ctx.drawImage(LV[lvl], SX + SW / 2 - 270, SY + 35); // seviye çizimi önbellekte: her yeniden çizimde 6561 üçgen çizilmesin
          const pct = 100 * Math.pow(0.75, lvl);
          ui.text(T(L, "Boyalı üçgen: ", "Shaded triangles: ") + Math.pow(3, lvl).toLocaleString(L === "tr" ? "tr-TR" : "en-US"), 56, 330, { size: 23, weight: 900 });
          ui.text(T(L, "Boyalı alan: %", "Shaded area: ") + nf(pct, L, 2) + (L === "tr" ? "" : "%"), 56, 372, { size: 23, weight: 900 });
          ui.text(T(L, "Küçük üçgenin kenarı: 1/", "Small triangle's side: 1/") + Math.pow(2, lvl), 56, 414, { size: 23, weight: 900 });
          ui.text(T(L, "Her boyalı üçgenin ortasını çıkar. Kalan üç üçgene aynı kuralı uygula.", "Remove the middle of every shaded triangle. Apply the same rule to the three that remain."), 56, 470, { size: 21, maxW: 280, maxLines: 4 });
          ui.text(T(L, "Üçgen sayısı her adımda 3 katına çıkıyor, boyalı alan ise her adımda 3/4'üne iniyor. Sonsuz adımda alan kaç olur?", "The number of triangles triples each step, while the shaded area shrinks to 3/4 each step. After endless steps, what is the area?"), 56, 590, { size: 20, maxW: 280, maxLines: 6, color: MUTED });
        } else {
          [8, 16, 32, 64].forEach((r, i) => chip(ui, 56 + (i % 2) * 145, 200 + Math.floor(i / 2) * 62, 135, 54, r + T(L, " satır", " rows"), () => { rows = r; }, rows === r, col));
          chip(ui, 56, 334, 280, 54, odd ? T(L, "Tek / çift renkli", "Odd / even colours") : T(L, "Sayılar", "Numbers"), () => { odd = !odd; }, true, "#457B9D");
          stage(ui);
          const cs = Math.min(SW / rows, (SH - 30) / rows) * 0.98, row = [1]; let oddCount = 0;
          for (let r = 0; r < rows; r++) { const y = SY + 15 + r * cs; for (let j = 0; j <= r; j++) { const x = SX + SW / 2 + (j - r / 2) * cs - cs / 2, v = row[j], isOdd = v % 2 === 1; if (isOdd) oddCount++; if (odd || rows > 8) ui.rect(x + 1, y + 1, cs - 2, cs - 2, { fill: isOdd ? "#FFD166" : "#3A2F55", r: rows > 32 ? 0 : 4 }); else { ui.rect(x + 1, y + 1, cs - 2, cs - 2, { fill: isOdd ? "#FFF1C1" : "#EFE7FA", r: 4 }); ui.text(String(v), x + cs / 2, y + cs / 2, { size: Math.min(18, cs / 2.2), align: "center", baseline: "middle", weight: 800 }); } }
            const nx = [1]; for (let j = 1; j <= r; j++) nx.push((row[j - 1] + (row[j] || 0)) % 1000000); nx.push(1); row.length = 0; row.push(...nx); }
          ui.text(T(L, "Her sayı üstündeki iki sayının toplamı. Tek sayıları boya.", "Each number is the sum of the two above it. Colour the odd numbers."), 56, 410, { size: 21, maxW: 280, maxLines: 4 });
          ui.text(T(L, "tek + tek = çift, tek + çift = tek", "odd + odd = even, odd + even = odd"), 56, 520, { size: 21, weight: 900, maxW: 280, maxLines: 2 });
          ui.text(T(L, "Tek sayılar: ", "Odd numbers: ") + oddCount, 56, 590, { size: 24, weight: 900, color: "#1d7a6e" });
          if (rows > 8 && !odd) ui.text(T(L, "Bu kadar satırda sayılar sığmaz; renkler gösteriliyor.", "Numbers do not fit at this size; colours are shown."), 56, 640, { size: 19, maxW: 280, maxLines: 3, color: MUTED });
        }
      }
    };
  }
};
