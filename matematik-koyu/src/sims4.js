// Örüntü ve Cebir Mahallesi simülatörleri (2. aşama, 2. parti). İhsan Tahiroğlu'nun BİLSEM etkinliklerinden VR duvarına uyarlandı.
import { sfx } from "./sfx.js";
const INK = "#2B2140", MUTED = "#6b5f80";
const T = (L, tr, en) => (L === "tr" ? tr : en);
const FIB = [0, 1]; for (let i = 2; i < 40; i++) FIB.push(FIB[i - 1] + FIB[i - 2]);
const tabs = (ui, items, cur, set, color, y = 112) => { const w = (1208 - (items.length - 1) * 10) / items.length; items.forEach(([k, lab], i) => ui.button(36 + i * (w + 10), y, w, 54, lab, () => set(k), { active: cur === k, fill: color, size: 22 })); };
const chip = (ui, x, y, w, h, label, fn, on, color) => ui.button(x, y, w, h, label, fn, { fill: on ? color : "#8C7BA5", active: on, size: 22, r: 14 });
const box = (ui, x, y, w, h, fill = "#fff") => ui.rect(x, y, w, h, { fill, stroke: "#E6DCCB", r: 18 });
const nfr = (v, L, d = 3) => (Math.round(v * 10 ** d) / 10 ** d).toFixed(d).replace(".", L === "tr" ? "," : ".");
const bunny = (ui, x, y, k, c) => { const C = ui.c; C.fillStyle = c; C.beginPath(); C.ellipse(x - 6 * k, y - 20 * k, 4.5 * k, 12 * k, -0.2, 0, Math.PI * 2); C.ellipse(x + 6 * k, y - 20 * k, 4.5 * k, 12 * k, 0.2, 0, Math.PI * 2); C.fill(); ui.circle(x, y, 13 * k, c); ui.circle(x - 4 * k, y - 3 * k, 2.2 * k, "#2B2140"); ui.circle(x + 4 * k, y - 3 * k, 2.2 * k, "#2B2140"); ui.circle(x, y + 3 * k, 2.4 * k, "#E76F51"); };

export const SIM4 = {
  leonardo: { tr: { title: "Leonardo'nun Bahçesi" }, en: { title: "Leonardo's Garden" } },
  kumtahtasi: { tr: { title: "Kum Tahtası: Çokgensel Sayılar" }, en: { title: "Sand Board: Polygonal Numbers" } },
  kayipkare: { tr: { title: "Kayıp Kare Davası" }, en: { title: "The Case of the Missing Square" } },
  collatz: { tr: { title: "Collatz Yolculuğu: 3n + 1" }, en: { title: "Collatz Journey: 3n + 1" } }
};

export const FACTORY4 = {
  // ───────── Leonardo'nun Bahçesi ─────────
  leonardo(S, env) {
    let mode = "garden", m = 0, adultStart = false, guessOk = 0, opts = null, msg = "", n = 4, sq = 8, rule = 3, seen = new Set();
    const check = () => { if (seen.size >= 3 && guessOk >= 2) env.award(); };
    const total = k => (adultStart ? FIB[k + 2] : FIB[k + 1]); // k: geçen ay sayısı 0..12
    const adults = k => (adultStart ? FIB[k + 1] : FIB[k]);
    const newOpts = () => { const v = total(m + 1); const s = new Set([v, v + 1 + (m % 3), Math.max(1, total(m) * 2)]); while (s.size < 3) s.add(v + s.size + 2); opts = [...s].sort(() => Math.random() - 0.5); msg = ""; };
    const paths = k => { const out = []; const go = (rem, p) => { if (rem === 0) { out.push(p); return; } if (rem >= 1) go(rem - 1, p.concat(1)); if (rem >= 2) go(rem - 2, p.concat(2)); }; go(k, []); return out; };
    newOpts();
    return {
      demo() { mode = "garden"; adultStart = true; m = 12; env.redraw(); },
      draw(ui) {
        const L = env.lang(), col = env.color;
        tabs(ui, [["garden", T(L, "🐇 Duvarlı bahçe", "🐇 Walled garden")], ["stairs", T(L, "🪜 Merdiven", "🪜 Stairs")], ["ratio", T(L, "🔭 Oran", "🔭 Ratio")], ["rules", T(L, "🔎 Gizli kurallar", "🔎 Hidden rules")]], mode, k => { mode = k; seen.add(k); check(); }, col);
        if (mode === "garden") {
          const mm = Math.min(m, 12);
          chip(ui, 36, 184, 300, 52, T(L, "Başta yavru çift", "Start: young pair"), () => { adultStart = false; m = 0; newOpts(); }, !adultStart, col);
          chip(ui, 346, 184, 330, 52, T(L, "Başta yetişkin çift (Leonardo)", "Start: adult pair (Leonardo)"), () => { adultStart = true; m = 0; newOpts(); }, adultStart, "#E76F51");
          const ad = adults(mm), tot = total(mm), yg = tot - ad;
          box(ui, 36, 250, 640, 330, "#EAF6E3");
          ui.text((mm === 0 ? T(L, "Başta", "At the start") : T(L, mm + " ay sonra", "After " + mm + (mm === 1 ? " month" : " months"))) + ": " + tot + T(L, " çift", " pairs"), 56, 266, { size: 30, weight: 900 });
          ui.text(T(L, `yetişkin ${ad} · yavru ${yg}`, `adult ${ad} · young ${yg}`), 56, 306, { size: 22, color: MUTED, weight: 800 });
          const show = Math.min(tot, 40), adShow = tot > 40 ? Math.round(ad / tot * 40) : ad; for (let i = 0; i < show; i++) { const x = 72 + (i % 10) * 62, y = 378 + Math.floor(i / 10) * 50, a = i < adShow; bunny(ui, x, y, a ? 1 : 0.68, a ? "#8D6E63" : "#D7B9A5"); }
          if (tot > 40) ui.text(T(L, `Her simge yaklaşık ${nfr(tot / 40, L, 1)} çift`, `Each icon is about ${nfr(tot / 40, L, 1)} pairs`), 656, 556, { size: 22, align: "right", weight: 900, color: "#E76F51" });
          ui.button(36, 596, 150, 60, "◀", () => { m = Math.max(0, m - 1); newOpts(); }, { fill: "#8C7BA5", size: 30 });
          ui.button(526, 596, 150, 60, "▶", () => { m = Math.min(12, m + 1); newOpts(); }, { fill: col, size: 30 });
          ui.text(T(L, "Ay seç", "Pick a month"), 356, 626, { size: 22, align: "center", baseline: "middle", color: MUTED });
          // tahmin
          const rx = 700, rw = 544; box(ui, rx, 184, rw, 300);
          if (m < 12) { ui.text(T(L, "Gelecek ay kaç çift olur?", "How many pairs next month?"), rx + 20, 200, { size: 26, weight: 900 });
            opts.forEach((v, i) => ui.button(rx + 20 + i * 172, 250, 160, 70, String(v), () => { if (v === total(m + 1)) { guessOk++; const ok = T(L, "Doğru! Yetişkinler yavru doğurur, yavrular büyür: " + total(m) + " + " + adults(m) + " = " + v, "Right! Adults give birth, the young grow up: " + total(m) + " + " + adults(m) + " = " + v); m++; newOpts(); msg = ok; sfx("ok"); if (guessOk >= 3) env.award(); check(); } else { sfx("no"); msg = T(L, "İpucu: bu ay yetişkin olan her çift bir yavru çift doğurur. Bu ay kaç yetişkin var?", "Hint: every adult pair this month has one young pair. How many adults are there now?"); } }, { fill: "#2A9D8F", size: 30 }));
            ui.text(msg, rx + 20, 340, { size: 22, maxW: rw - 40, maxLines: 5, weight: 800, color: msg.startsWith("İpucu") || msg.startsWith("Hint") ? "#C0392B" : "#1d7a6e" });
          } else ui.text(adultStart ? T(L, "12 ay sonra 377 çift! Çift baştan doğurabildiği için dizi bir adım önde başlar. Leonardo'nun kitaptaki cevabı budur.", "377 pairs after 12 months! The pair can give birth from the start, so the sequence starts one step ahead. That is Leonardo's answer in the book.") : T(L, "12 ay sonra 233 çift. Şimdi 'Başta yetişkin çift'i dene: Leonardo neden 377 buldu?", "233 pairs after 12 months. Now try 'Start: adult pair': why did Leonardo get 377?"), rx + 20, 200, { size: 25, weight: 900, maxW: rw - 40, maxLines: 6 });
          ui.text(T(L, "Doğru tahmin: ", "Correct guesses: ") + guessOk, rx + 20, 450, { size: 22, weight: 900 });
          // şerit
          const seq = Array.from({ length: 13 }, (_, k) => total(k));
          seq.forEach((v, i) => { const x = rx + (i % 7) * 77, y = 500 + Math.floor(i / 7) * 70, cur = i === m; ui.rect(x, y, 70, 60, { fill: cur ? "#FFD166" : i <= m ? "#fff" : "#EFE7FA", stroke: "#E6DCCB", r: 10 }); ui.text(i <= m ? v : "?", x + 35, y + 30, { size: 20, align: "center", baseline: "middle", weight: 900 }); });
        } else if (mode === "stairs") {
          ui.stepper(36, 186, T(L, "Basamak sayısı", "Number of stairs"), n, () => { n = Math.max(1, n - 1); }, () => { n = Math.min(8, n + 1); }, { w: 360, color: col });
          const P = paths(n); box(ui, 36, 310, 360, 460, "#FFF1C1");
          ui.text(T(L, n + " basamak için", "Ways to climb " + n + " stairs"), 216, 340, { size: 24, align: "center", weight: 800 }); ui.text(P.length + T(L, " yol", " ways"), 216, 400, { size: 60, align: "center", baseline: "middle", weight: 900, color: "#E76F51" });
          ui.text(T(L, "Her adım 1 ya da 2 basamak.", "Each move is 1 or 2 steps."), 216, 460, { size: 21, align: "center", color: MUTED });
          ui.text(n > 2 ? `${P.length} = ${paths(n - 1).length} + ${paths(n - 2).length}` : "", 216, 520, { size: 32, align: "center", weight: 900 });
          ui.text(n > 2 ? T(L, "Son adım 1 ise önce " + (n - 1) + " basamak, 2 ise önce " + (n - 2) + " basamak çıkılmıştır.", "If the last move is 1, you first climbed " + (n - 1) + "; if it is 2, you first climbed " + (n - 2) + ".") : "", 56, 570, { size: 21, maxW: 320, maxLines: 5 });
          const rx = 420; box(ui, rx, 184, 824, 586);
          P.slice(0, 18).forEach((p, i) => { const x = rx + 20 + (i % 3) * 270, y = 200 + Math.floor(i / 3) * 80; let cx = x; ui.rect(x - 6, y - 4, 258, 68, { fill: "#F5EFE4", r: 12 }); p.forEach(s => { ui.rect(cx, y + 8, s * 30 - 4, 44, { fill: s === 1 ? "#2A9D8F" : "#E76F51", r: 8 }); ui.text(s, cx + (s * 30 - 4) / 2, y + 31, { size: 22, align: "center", baseline: "middle", weight: 900, color: "#fff" }); cx += s * 30; }); });
          if (P.length > 18) ui.text(T(L, `… ve ${P.length - 18} yol daha`, `… and ${P.length - 18} more`), rx + 20, 690, { size: 22, color: MUTED, weight: 800 });
        } else if (mode === "ratio") {
          ui.stepper(36, 186, T(L, "Karelerin sayısı", "Number of squares"), sq, () => { sq = Math.max(3, sq - 1); }, () => { sq = Math.min(10, sq + 1); }, { w: 360, color: col });
          // Fibonacci kareleri (dönen yerleşim)
          const ctx = ui.c, S0 = 300 / FIB[sq + 1]; let x0 = 0, y0 = 0, x1 = 0, y1 = 0; const R = [];
          for (let i = 1; i <= sq; i++) { const s = FIB[i]; let rx2, ry2; if (i === 1) { rx2 = 0; ry2 = 0; x1 = 1; y1 = 1; } else { const d = (i - 2) % 4; if (d === 0) { rx2 = x1; ry2 = y0; x1 += s; } else if (d === 1) { rx2 = x0; ry2 = y1; y1 += s; } else if (d === 2) { rx2 = x0 - s; ry2 = y0; x0 -= s; } else { rx2 = x0; ry2 = y0 - s; y0 -= s; } } R.push([rx2, ry2, s]); }
          const W = (x1 - x0) * S0, H = (y1 - y0) * S0, ox = 216 - W / 2 - x0 * S0, oy = 540 - H / 2 - y0 * S0, CC = ["#E76F51", "#F4A261", "#E9C46A", "#2A9D8F", "#457B9D", "#8E6CC7", "#E63946", "#06B6D4", "#22C55E", "#F59E0B"];
          R.forEach(([a, b, s], i) => { ui.rect(ox + a * S0, oy + b * S0, s * S0, s * S0, { fill: CC[i % 10] + "aa", stroke: "#fff", lw: 2, r: 0 }); if (s * S0 > 40) ui.text(s, ox + (a + s / 2) * S0, oy + (b + s / 2) * S0, { size: Math.min(30, Math.max(20, s * S0 / 2.5)), align: "center", baseline: "middle", weight: 900, color: "#fff" }); });
          ui.text(`${FIB[sq + 1]} × ${FIB[sq]}`, 216, 770, { size: 24, align: "center", baseline: "bottom", weight: 900 });
          const rx = 440, rw = 804; box(ui, rx, 184, rw, 586); const phi = (1 + Math.sqrt(5)) / 2;
          ui.text(T(L, "Ardışık terimlerin oranı", "Ratio of consecutive terms"), rx + 20, 200, { size: 24, weight: 900 });
          for (let i = 2; i <= 11; i++) { const r = FIB[i + 1] / FIB[i], y = 240 + (i - 2) * 42, bx = rx + 250, bw = 500, px = bx + (r - 1) / 1 * bw, fx = bx + (phi - 1) * bw;
            ui.text(`${FIB[i + 1]} ÷ ${FIB[i]} = ${nfr(r, L, 5)}`, rx + 20, y + 16, { size: 20, baseline: "middle", weight: 800, color: r > phi ? "#C0392B" : "#1d7a6e" }); ui.line(bx, y + 16, bx + bw, y + 16, "#E6DCCB", 2); ui.line(fx, y + 4, fx, y + 28, "#E09F00", 3); ui.circle(px, y + 16, 8, r > phi ? "#E63946" : "#2A9D8F"); }
          ui.text(T(L, "Sarı çizgi: 1,618… (altın oran). Oranlar bir üstünde (kırmızı) bir altında (yeşil) salınarak yaklaşır, hiçbir zaman tam eşit olmaz.", "Yellow line: 1.618… (golden ratio). The ratios swing above (red) and below (green) and get closer, but never equal it."), rx + 20, 680, { size: 21, maxW: rw - 40, maxLines: 3, color: MUTED });
        } else {
          const marks = k => rule && k % rule === 0, divs = { 3: 2, 4: 4, 5: 5 }; let sum = 0;
          [3, 4, 5].forEach((k, i) => chip(ui, 36 + i * 240, 184, 230, 52, T(L, `Her ${k}. terim`, `Every ${k === 3 ? "3rd" : k + "th"} term`), () => { rule = k; }, rule === k, col));
          for (let k = 1; k <= 20; k++) { const x = 36 + ((k - 1) % 5) * 140, y = 252 + Math.floor((k - 1) / 5) * 86, v = FIB[k], mk = marks(k); ui.rect(x, y, 130, 76, { fill: mk ? "#FFD166" : "#fff", stroke: "#E6DCCB", r: 12 }); ui.text("F" + k, x + 10, y + 6, { size: 20, color: MUTED, weight: 800 }); ui.text(v, x + 65, y + 46, { size: v > 999 ? 20 : 26, align: "center", baseline: "middle", weight: 900 }); }
          const rx = 760, rw = 484, d = divs[rule]; box(ui, rx, 184, rw, 586);
          const ok = [1, 2, 3, 4].every(j => FIB[j * rule] % d === 0);
          ui.text(T(L, `İşaretli terimler ${d}'${{ 2: "ye", 4: "e", 5: "e" }[d]} bölünüyor mu?`, `Are the marked terms divisible by ${d}?`), rx + 20, 204, { size: 24, weight: 900, maxW: rw - 40 });
          ui.text([1, 2, 3, 4].map(j => { const v = FIB[j * rule] / d; return `${FIB[j * rule]} ÷ ${d} = ${Number.isInteger(v) ? v : nfr(v, L, 2) + "  ✗"}`; }).join("\n"), rx + 20, 250, { size: 22, weight: 800, color: ok ? "#1d7a6e" : "#C0392B" });
          ui.text(rule === 3 ? T(L, "Her 3. terim çifttir: tek + tek = çift, sonra tek, tek… Desen hiç bozulmaz.", "Every 3rd term is even: odd + odd = even, then odd, odd… The pattern never breaks.") : rule === 4 ? T(L, "Tuzak: 'Her 4. terim 4'e bölünür' iddiası F4 = 3'te çöker. Bir karşı örnek bile yeter. Doğrusu: her 4. terim 3'e bölünür.", "Trap: 'every 4th term is divisible by 4' fails at F4 = 3. In fact every 4th term is divisible by 3.") : T(L, "Her 5. terim 5'e bölünür: 5, 55, 610, 6765. Örnekler ipucu verir, kesinlik kanıtla gelir.", "Every 5th term is divisible by 5: 5, 55, 610, 6765. Examples give a hint; certainty comes from proof."), rx + 20, 420, { size: 22, maxW: rw - 40, maxLines: 5 });
          for (let k = 1; k <= 10; k++) sum += FIB[k];
          ui.rect(rx + 20, 600, rw - 40, 150, { fill: "#EFE7FA", r: 14 }); ui.text(T(L, `İlk 10 terimin toplamı ${sum}`, `Sum of the first 10 terms: ${sum}`), rx + 36, 612, { size: 22, weight: 900 }); ui.text(`${sum} = F12 − 1 = ${FIB[12]} − 1`, rx + 36, 644, { size: 22, weight: 900 }); ui.text(T(L, "Kural her n için kanıtlanabilir; denemek tek başına yetmez.", "The rule can be proved for every n; testing alone is not enough."), rx + 36, 684, { size: 20, maxW: rw - 72, maxLines: 2, color: MUTED });
        }
      }
    };
  },

  // ───────── Kum Tahtası ─────────
  kumtahtasi(S, env) {
    let mode = "tri", n = 4, k = 3, p = 3, tn = 3, seen = new Set(), msgT = "", msgW = "";
    const Tn = x => x * (x + 1) / 2, Pn = x => x * (3 * x - 1) / 2;
    const dot = (ui, x, y, r, c) => ui.circle(x, y, r, c, "#00000033", 1.5);
    return {
      demo() { mode = "twin"; n = 6; env.redraw(); },
      draw(ui) {
        const L = env.lang(), col = env.color;
        tabs(ui, [["tri", T(L, "△ Üçgen", "△ Triangle")], ["twin", T(L, "△▽ İkiz", "△▽ Twin")], ["L", T(L, "⌐ L köşeleri", "⌐ L corners")], ["pent", T(L, "⬠ Beşgen", "⬠ Pentagon")], ["proof", T(L, "⚖ Kanıt makinesi", "⚖ Proof machine")]], mode, kk => { mode = kk; seen.add(kk); if (seen.size >= 4) env.award(); }, col);
        const sand = (x, y, w, h) => { const g = ui.c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, "#F3E3C3"); g.addColorStop(1, "#E7CF9F"); ui.rect(x, y, w, h, { fill: g, r: 18 }); };
        if (mode === "tri") {
          ui.stepper(36, 186, "n", n, () => { n = Math.max(1, n - 1); }, () => { n = Math.min(10, n + 1); }, { w: 320, color: col });
          ui.rect(36, 320, 320, 130, { fill: "#fff", stroke: "#E6DCCB", r: 18 }); ui.text(`T(${n}) = ${Array.from({ length: n }, (_, i) => i + 1).join(" + ")}`, 56, 340, { size: 20, maxW: 280, maxLines: 2, weight: 800 }); ui.text("= " + Tn(n), 56, 400, { size: 36, weight: 900, color: "#E76F51" });
          ui.text(T(L, "7. üçgende kaç çakıl var? Çizmeden bul.", "How many pebbles in the 7th triangle? Find it without drawing."), 36, 478, { size: 22, weight: 900, maxW: 320 });
          [21, 28, 35].forEach((v, i) => ui.button(36 + i * 110, 560, 100, 64, String(v), () => { sfx(v === 28 ? "ok" : "no"); msgT = v === 28 ? T(L, "Doğru: 21 + 7 = 28.", "Right: 21 + 7 = 28.") : T(L, "İpucu: 6. üçgen 21; yeni satırda kaç çakıl var?", "Hint: the 6th is 21; how many pebbles in the new row?"); }, { fill: "#2A9D8F", size: 28 }));
          ui.text(msgT, 36, 640, { size: 22, maxW: 320, maxLines: 4, weight: 800 });
          const sx = 380, sw = 864; sand(sx, 184, sw, 586); const r = Math.min(26, 520 / (n * 2.2));
          for (let row = 0; row < n; row++) for (let j = 0; j <= row; j++) dot(ui, sx + sw / 2 + (j - row / 2) * r * 2.3, 230 + row * r * 2.1 + r, r, row === n - 1 ? "#E76F51" : "#8D6E63");
        } else if (mode === "twin") {
          ui.stepper(36, 186, "n", n, () => { n = Math.max(1, n - 1); }, () => { n = Math.min(10, n + 1); }, { w: 320, color: col });
          box(ui, 36, 320, 320, 450, "#fff");
          ui.text(T(L, `İki eş üçgen birleşince ${n} × ${n + 1} dikdörtgen olur.`, `Two equal triangles make a rectangle of ${n} × ${n + 1}.`), 56, 340, { size: 22, maxW: 280, maxLines: 3, weight: 800 });
          ui.text(`2 · T(${n}) = ${n} · ${n + 1} = ${n * (n + 1)}`, 56, 430, { size: 24, weight: 900 }); ui.text(`T(${n}) = ${n * (n + 1)} ÷ 2 = ${Tn(n)}`, 56, 480, { size: 26, weight: 900, color: "#E76F51" });
          ui.button(56, 560, 280, 70, T(L, "100. üçgen?", "100th triangle?"), () => { msgW = "T(100) = 100 · 101 ÷ 2 = 5050"; }, { fill: "#2A9D8F", size: 26 });
          ui.text(msgW, 56, 650, { size: 24, maxW: 280, weight: 900, maxLines: 2 });
          const sx = 380, sw = 864; sand(sx, 184, sw, 586); const r = Math.min(26, 500 / ((n + 1) * 2.2)), gx = sx + sw / 2 - (n + 1) * r * 1.1, gy = 230;
          for (let row = 0; row < n; row++) for (let j = 0; j <= n; j++) dot(ui, gx + j * r * 2.2 + r, gy + row * r * 2.2 + r, r, j <= row ? "#8D6E63" : "#2A9D8F");
        } else if (mode === "L") {
          ui.stepper(36, 186, "k", k, () => { k = Math.max(1, k - 1); }, () => { k = Math.min(9, k + 1); }, { w: 320, color: col });
          box(ui, 36, 320, 320, 450, "#fff");
          ui.text(Array.from({ length: k }, (_, i) => 2 * i + 1).join(" + "), 56, 340, { size: 22, maxW: 280, maxLines: 3, weight: 800 });
          ui.text(`= ${k * k} = ${k}²`, 56, 440, { size: 40, weight: 900, color: "#E76F51" });
          ui.text(T(L, "Her L köşesi bir sonraki tek sayı kadar çakıldır: 1, 3, 5, 7… 1'den başlayan ardışık tek sayıların toplamı bir kare sayıdır.", "Each L corner has the next odd number of pebbles: 1, 3, 5, 7… Consecutive odd numbers starting from 1 add up to a square number."), 56, 520, { size: 21, maxW: 280, maxLines: 7 });
          const sx = 380, sw = 864; sand(sx, 184, sw, 586); const r = Math.min(28, 260 / k), CC = ["#E76F51", "#F4A261", "#E9C46A", "#2A9D8F", "#457B9D", "#8E6CC7", "#E63946", "#06B6D4", "#22C55E"], gx = sx + sw / 2 - k * r * 1.1, gy = 477 - k * r * 1.1;
          for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) dot(ui, gx + j * r * 2.2 + r, gy + i * r * 2.2 + r, r * 0.92, CC[Math.max(i, j) % 9]);
        } else if (mode === "pent") {
          ui.stepper(36, 186, "n", p, () => { p = Math.max(1, p - 1); }, () => { p = Math.min(6, p + 1); }, { w: 320, color: col });
          box(ui, 36, 320, 320, 450, "#fff");
          ui.text(Array.from({ length: 6 }, (_, i) => Pn(i + 1)).map((v, i) => i < p ? v : "?").join(", "), 56, 340, { size: 26, weight: 900, maxW: 280 });
          ui.text(T(L, "Eklenenler: ", "Added: ") + Array.from({ length: Math.max(0, p - 1) }, (_, i) => Pn(i + 2) - Pn(i + 1)).join(", "), 56, 400, { size: 22, weight: 800, maxW: 280, maxLines: 2 });
          ui.text(T(L, "Eklenen çakıl sayısı her adımda 3 artar: 4, 7, 10, 13… Sonraki beşgensel sayı kaç?", "The number of pebbles added grows by 3 each step: 4, 7, 10, 13… What is the next pentagonal number?"), 56, 470, { size: 21, maxW: 280, maxLines: 6 });
          const sx = 380, sw = 864; sand(sx, 184, sw, 586); const cx = sx + sw / 2, cy = 520, sp = 44;
          for (let s = 1; s <= p; s++) { const R = (s - 1) * sp, V = []; for (let v = 0; v < 5; v++) { const a = -Math.PI / 2 + v * 2 * Math.PI / 5; V.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
            // ortak köşe: alt-sol köşe sabit olsun diye kaydır
            const Rp = (p - 1) * sp, off = [cx - 0.588 * Rp - V[3][0], 480 + 0.809 * Rp - V[3][1]];
            const pts = new Set(); for (let e = 0; e < 5; e++) { const [ax, ay] = V[e], [bx, by] = V[(e + 1) % 5]; for (let t = 0; t <= s - 1; t++) { const q = s > 1 ? t / (s - 1) : 0; pts.add(Math.round(ax + (bx - ax) * q) + "," + Math.round(ay + (by - ay) * q)); } }
            [...pts].forEach(k2 => { const [x, y] = k2.split(",").map(Number); dot(ui, x + off[0], y + off[1], 14, s === p ? "#E76F51" : "#8D6E63"); }); }
          ui.text(T(L, "Dikkat: iç içe beşgenlerdeki çakıllar sayılırken ortak çakıllar bir kez sayılır.", "Careful: shared pebbles of nested pentagons are counted once."), sx + 20, 200, { size: 20, color: MUTED, maxW: sw - 40 });
        } else {
          ui.stepper(36, 186, "n", tn, () => { tn = Math.max(1, tn - 1); }, () => { tn = Math.min(12, tn + 1); }, { w: 320, color: col });
          box(ui, 36, 320, 740, 210, "#fff");
          ui.text(T(L, "İddia: Ardışık iki üçgensel sayının toplamı her zaman bir kare sayıdır.", "Claim: the sum of two consecutive triangular numbers is always a square number."), 56, 336, { size: 24, weight: 900, maxW: 700 });
          ui.text(`T(${tn}) + T(${tn + 1}) = ${Tn(tn)} + ${Tn(tn + 1)} = ${Tn(tn) + Tn(tn + 1)} = ${tn + 1}²`, 56, 440, { size: tn > 9 ? 28 : 32, weight: 900, color: "#1d7a6e", maxW: 700 });
          box(ui, 36, 546, 740, 224, "#FFF1C1");
          ui.text(T(L, "İtiraz: 1 + 6 = 7 kare değil. Ama 1 ile 6 ardışık üçgensel sayılar değil (arada 3 var). Kanıt: kahverengi T(n) ile ters çevrilmiş yeşil T(n+1) birleşince (n+1) × (n+1) kare olur. Denemeler destekler, kanıt kesinleştirir.", "Objection: 1 + 6 = 7 is not a square. But 1 and 6 are not consecutive triangular numbers (3 lies between). Proof: the brown T(n) and the green T(n+1) turned upside down join into an (n+1) × (n+1) square. Tests support the claim; the proof settles it."), 56, 562, { size: 22, maxW: 700, maxLines: 8 });
          const sx = 796, sw = 448; sand(sx, 320, sw, 450); const N = tn + 1, r = Math.min(24, 380 / (N * 2.2)), gx = sx + sw / 2 - N * r * 1.1, gy = 545 - N * r * 1.1;
          for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) dot(ui, gx + j * r * 2.2 + r, gy + i * r * 2.2 + r, r, j < i ? "#8D6E63" : "#2A9D8F");
        }
      }
    };
  },

  // ───────── Kayıp Kare Davası ─────────
  kayipkare(S, env) {
    let mode = "puzzle", size = 8, view = "sq", lens = false, slopes = false, cn = 6;
    const trip = { 5: [5, 3, 2], 8: [8, 5, 3], 13: [13, 8, 5] };
    return {
      demo() { mode = "puzzle"; size = 8; view = "rect"; lens = true; slopes = true; env.redraw(); },
      draw(ui) {
        const L = env.lang(), col = env.color, ctx = ui.c, [s, p, q] = trip[size];
        tabs(ui, [["puzzle", T(L, "🔍 Paradoks", "🔍 Paradox")], ["cassini", T(L, "📒 Cassini eşitliği", "📒 Cassini's identity")]], mode, k => { mode = k; }, col);
        if (mode === "puzzle") {
          [5, 8, 13].forEach((v, i) => chip(ui, 36 + i * 110, 184, 100, 52, `${v}×${v}`, () => { size = v; }, size === v, col));
          ui.button(36, 250, 320, 58, view === "sq" ? T(L, "⇄ Dikdörtgene diz", "⇄ Make the rectangle") : T(L, "⇄ Kareye dön", "⇄ Back to square"), () => { view = view === "sq" ? "rect" : "sq"; if (lens && view === "rect") env.award(); }, { fill: "#E76F51", size: 22 });
          chip(ui, 36, 318, 155, 52, T(L, "🔍 Büyüteç", "🔍 Lens"), () => { lens = !lens; if (lens && view === "rect") env.award(); }, lens, "#457B9D");
          chip(ui, 201, 318, 155, 52, T(L, "📐 Eğimler", "📐 Slopes"), () => { slopes = !slopes; }, slopes, "#457B9D");
          const A = s * s, B = (s + p) * p;
          box(ui, 36, 384, 320, 386, "#fff");
          ui.text(T(L, "Kare: ", "Square: ") + `${s} × ${s} = ${A}`, 56, 400, { size: 24, weight: 900 });
          ui.text(T(L, "Dikdörtgen: ", "Rectangle: ") + `${p} × ${s + p} = ${B}`, 56, 440, { size: 24, weight: 900 });
          ui.text(B > A ? T(L, "Bir kare nereden geldi?", "Where did one square come from?") : T(L, "Bir kare nereye gitti?", "Where did one square go?"), 56, 486, { size: 24, weight: 900, color: "#C0392B" });
          if (slopes) ui.text(T(L, `Üçgen: ${s} sağa, ${q} yukarı → ${q}/${s} = ${nfr(q / s, L)}\nYamuk: ${p} sağa, ${p - q} yukarı → ${p - q}/${p} = ${nfr((p - q) / p, L)}\nOranlar eşit değil: köşegen düz bir çizgi değil!`, `Triangle: ${s} across, ${q} up → ${q}/${s} = ${nfr(q / s, L)}\nTrapezoid: ${p} across, ${p - q} up → ${p - q}/${p} = ${nfr((p - q) / p, L)}\nThe ratios differ: the diagonal is not a straight line!`), 56, 530, { size: 21, maxW: 280, maxLines: 6, weight: 800 });
          else ui.text(T(L, "Parçaları dikdörtgene diz, büyüteçle köşegene bak.", "Arrange the pieces as a rectangle and look at the diagonal with the lens."), 56, 530, { size: 21, maxW: 280, maxLines: 4, color: MUTED });
          // çizim alanı
          const ax = 380, aw = 864, ah = 586, ay = 184; ui.rect(ax, ay, aw, ah, { fill: "#FDFBF6", stroke: "#E6DCCB", r: 18 });
          const W = view === "sq" ? s : s + p, H = view === "sq" ? s : p, U = Math.min((aw - 80) / W, (ah - 80) / H), ox = ax + aw / 2 - W * U / 2, oy = ay + ah / 2 + H * U / 2;
          const P = ([x, y]) => [ox + x * U, oy - y * U];
          const poly = (pts, fill) => { ctx.beginPath(); pts.map(P).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); };
          // ızgara
          ctx.strokeStyle = "#00000014"; ctx.lineWidth = 1; for (let i = 0; i <= W; i++) { const [x1, y1] = P([i, 0]), [x2, y2] = P([i, H]); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); } for (let j = 0; j <= H; j++) { const [x1, y1] = P([0, j]), [x2, y2] = P([W, j]); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
          const C1 = "#E76F51cc", C2 = "#2A9D8Fcc", C3 = "#E9C46Acc", C4 = "#457B9Dcc";
          if (view === "sq") { poly([[0, p], [s, p], [0, s]], C1); poly([[s, s], [0, s], [s, p]], C2); poly([[0, 0], [q, 0], [p, p], [0, p]], C3); poly([[q, 0], [s, 0], [s, p], [p, p]], C4); }
          else {
            poly([[0, 0], [s, 0], [s, q]], C1); poly([[s + p, p], [p, p], [p, p - q]], C2); poly([[s, 0], [s + p, 0], [s + p, p], [s, q]], C3); poly([[p, p], [0, p], [0, 0], [p, p - q]], C4);
            if (lens) { ctx.beginPath(); [[0, 0], [s, q], [s + p, p], [p, p - q]].map(P).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fillStyle = B > A ? "#FF000088" : "#7B00FF88"; ctx.fill();
              ctx.strokeStyle = "#C0392B"; ctx.lineWidth = 3; ctx.stroke();
              ui.text(B > A ? T(L, "İnce boşluk: alanı tam 1", "Thin gap: area exactly 1") : T(L, "Parçalar üst üste biniyor: 1 birimkare", "The pieces overlap: 1 square unit"), ax + aw / 2, ay + 18, { size: 24, align: "center", weight: 900, color: "#C0392B" });
              // büyüteç: kırılma noktası çevresini 8 kat büyüt
              const [kx, ky] = P([s, q]), Z = 8, rr = 92, lx = ax + aw - rr - 22, ly = ay + rr + 56;
              ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, rr, 0, Math.PI * 2); ctx.fillStyle = "#FDFBF6"; ctx.fill(); ctx.clip();
              ctx.translate(lx, ly); ctx.scale(Z, Z); ctx.translate(-kx, -ky);
              const pl = (pts, fill) => { ctx.beginPath(); pts.map(P).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2 / Z; ctx.stroke(); };
              pl([[0, 0], [s, 0], [s, q]], C1); pl([[s + p, p], [p, p], [p, p - q]], C2); pl([[s, 0], [s + p, 0], [s + p, p], [s, q]], C3); pl([[p, p], [0, p], [0, 0], [p, p - q]], C4);
              pl([[0, 0], [s, q], [s + p, p], [p, p - q]], B > A ? "#FF0000aa" : "#7B00FFaa");
              ctx.restore(); ui.circle(lx, ly, rr, null, "#2B2140", 5); ui.line(kx, ky, lx - rr * 0.7, ly + rr * 0.7, "#2B2140", 3, [8, 6]);
              ui.text(T(L, "8 kat büyütülmüş", "Zoomed 8×"), lx, ly + rr + 10, { size: 20, align: "center", weight: 800, color: MUTED }); }
          }
        } else {
          ui.stepper(36, 186, "n", cn, () => { cn = Math.max(2, cn - 1); }, () => { cn = Math.min(14, cn + 1); if (cn >= 10) env.award(); }, { w: 320, color: col });
          box(ui, 36, 320, 1208, 450, "#fff");
          ui.text(T(L, "Cassini (1680): F(n−1) · F(n+1) − F(n)² hep +1 ya da −1 çıkar.", "Cassini (1680): F(n−1) · F(n+1) − F(n)² is always +1 or −1."), 56, 336, { size: 24, weight: 900, maxW: 1160 });
          for (let i = 2; i <= cn; i++) { const a = FIB[i - 1], b = FIB[i + 1], c = FIB[i], d = a * b - c * c, y = 380 + (i - 2) * 30; if (y > 740) break; ui.text(`${a} · ${b} − ${c}² = ${a * b} − ${c * c} = ${d > 0 ? "+" : "−"}${Math.abs(d)}`, 56, y, { size: 22, weight: 800, color: d > 0 ? "#C0392B" : "#1d7a6e" }); }
          ui.text(T(L, "8 × 8 bulmacasında: 5 · 13 − 8² = +1, işte 'fazladan' kare! 5 × 5 ile: 3 · 8 − 5² = −1, bu kez bir kare 'kaybolur'. Fark hep +1 ya da −1 olduğu için göz yanılır.", "In the 8 × 8 puzzle: 5 · 13 − 8² = +1, the 'extra' square! With 5 × 5: 3 · 8 − 5² = −1, this time a square 'disappears'. The difference is always +1 or −1, so the eye is fooled."), 640, 400, { size: 23, maxW: 580, maxLines: 8, weight: 800 });
        }
      }
    };
  },

  // ───────── Collatz ─────────
  collatz(S, env) {
    let n0 = 6, seq = [6], mode = "run";
    const next = x => (x % 2 === 0 ? x / 2 : 3 * x + 1);
    const full = x => { const a = [x]; let k = 0; while (x !== 1 && k++ < 1000) { x = next(x); a.push(x); } return a; };
    const reset = v => { n0 = v; seq = [v]; };
    const step = () => { const x = seq[seq.length - 1]; if (x !== 1) seq.push(next(x)); };
    const MAP = Array.from({ length: 50 }, (_, i) => full(i + 1).length - 1);
    return {
      demo() { reset(27); seq = full(27); env.redraw(); },
      draw(ui) {
        const L = env.lang(), col = env.color;
        tabs(ui, [["run", T(L, "⛰ Yolculuk", "⛰ Journey")], ["map", T(L, "📊 1–50 arası adım sayıları", "📊 Steps for 1–50")]], mode, k => { mode = k; }, col);
        if (mode === "run") {
          ui.stepper(36, 186, T(L, "Başlangıç", "Start"), n0, () => reset(Math.max(1, n0 - 1)), () => reset(Math.min(999, n0 + 1)), { w: 360, color: col });
          ui.button(36, 310, 60, 52, "−10", () => reset(Math.max(1, n0 - 10)), { fill: "#8C7BA5", size: 20, r: 14 }); [6, 7, 27, 97].forEach((v, i) => chip(ui, 102 + i * 60, 310, 54, 52, String(v), () => { reset(v); }, n0 === v, col)); ui.button(342, 310, 54, 52, "+10", () => reset(Math.min(999, n0 + 10)), { fill: "#8C7BA5", size: 20, r: 14 });
          ui.button(36, 376, 174, 66, T(L, "Bir adım", "One step"), step, { fill: "#2A9D8F", size: 24 });
          ui.button(222, 376, 174, 66, T(L, "Sona kadar", "Run to end"), () => { seq = full(n0); if (n0 === 27) env.award(); }, { fill: "#E76F51", size: 24 });
          const x = seq[seq.length - 1], done = x === 1, mx = Math.max(...seq);
          box(ui, 36, 458, 360, 312, done ? "#E3F4EF" : "#fff");
          ui.text(T(L, "Kural: çiftse ÷ 2, tekse × 3 + 1", "Rule: even ÷ 2, odd × 3 + 1"), 56, 474, { size: 21, weight: 900, maxW: 320 });
          ui.text(T(L, "Adım: ", "Steps: ") + (seq.length - 1), 56, 520, { size: 30, weight: 900 });
          ui.text(T(L, "En yüksek: ", "Highest: ") + mx, 56, 566, { size: 26, weight: 900, color: "#E76F51" });
          if (seq.length > 1) { const a = seq[seq.length - 2]; ui.text(a % 2 === 0 ? `${a} ${T(L, "çift", "even")}: ${a} ÷ 2 = ${x}` : `${a} ${T(L, "tek", "odd")}: 3 · ${a} + 1 = ${x}`, 56, 620, { size: 22, weight: 800, maxW: 320 }); }
          if (done) ui.text(T(L, "1'e ulaştı. Devam etseydik 1 → 4 → 2 → 1 döngüsüne girerdi.", "Reached 1. If we kept going, it would enter the loop 1 → 4 → 2 → 1."), 56, 680, { size: 22, weight: 900, color: "#1d7a6e", maxW: 320, maxLines: 2 });
          // grafik
          const gx = 420, gw = 824, gy = 184, gh = 586; ui.rect(gx, gy, gw, gh, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
          const N = Math.max(seq.length, 2), ctx = ui.c, X = i => gx + 40 + i * (gw - 80) / (N - 1), Y = v => gy + gh - 40 - (v / mx) * (gh - 100);
          ctx.beginPath(); seq.forEach((v, i) => (i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v)))); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.stroke();
          seq.forEach((v, i) => { if (N <= 40 || v === mx) ui.circle(X(i), Y(v), v === mx ? 7 : 4, v === mx ? "#E76F51" : col); });
          ui.text(seq.length <= 14 ? seq.join(" → ") : seq.slice(0, 6).join(" → ") + " → … → " + seq.slice(-4).join(" → "), gx + 20, gy + 16, { size: 20, maxW: gw - 40, maxLines: 2, weight: 800 });
        } else {
          const mxs = Math.max(...MAP), bw = 30, h = 220;
          MAP.forEach((s, i) => { const row = Math.floor(i / 25), x = 56 + (i % 25) * bw, yb = 196 + row * 290 + h, bh = s / mxs * h; ui.rect(x, yb - bh, bw - 4, bh, { fill: i + 1 === 27 ? "#E76F51" : "#457B9D", r: 4 }); ui.hit(x, yb - h, bw, h + 34, () => { reset(i + 1); seq = full(i + 1); mode = "run"; if (i + 1 === 27) env.award(); }); if ((i + 1) % 5 === 0 || i === 0) ui.text(i + 1, x + 13, yb + 8, { size: 20, align: "center", color: MUTED, weight: 800 }); });
          ui.text(T(L, "Çubuğun yüksekliği, sayının 1'e kaç adımda ulaştığını gösterir. 27 (turuncu) 111 adım sürüyor ve 9232'ye kadar çıkıyor. Bir çubuğa dokun, yolculuğu izle.", "Bar height: steps needed to reach 1. 27 (orange) takes 111 steps and climbs to 9232. Tap a bar to watch the journey."), 840, 200, { size: 23, maxW: 400, maxLines: 8 });
          ui.rect(830, 470, 414, 300, { fill: "#FFF1C1", r: 16 }); ui.text(T(L, "Açık soru: Her sayı 1'e ulaşır mı? Bilgisayarlar çok büyük sayılara kadar denedi; hepsi ulaştı. Ama bu bir kanıt değil.", "Open question: does every number reach 1? Computers have checked up to huge numbers and all did. But that is not a proof."), 850, 490, { size: 23, maxW: 374, maxLines: 8, weight: 800 });
        }
      }
    };
  }
};
