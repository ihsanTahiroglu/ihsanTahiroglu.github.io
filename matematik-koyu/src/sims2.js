// Sayılar Mahallesi simülatörleri (2. aşama). İhsan Tahiroğlu'nun BİLSEM etkinliklerinden VR duvarına uyarlandı.
// Her simülatör 1280×800 kanvasa çizer; dokunma/tetik/bakış aynı isabet bölgeleriyle çalışır.
const INK = "#2B2140", MUTED = "#6b5f80";
const T = (L, tr, en) => (L === "tr" ? tr : en);
const isPrime = n => { if (n < 2) return false; if (n % 2 === 0) return n === 2; for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false; return true; };
const divisors = n => { const a = [], b = []; for (let d = 1; d * d <= n; d++) if (n % d === 0) { a.push(d); if (d * d !== n) b.unshift(n / d); } return a.concat(b); };
const dsum = n => String(n).split("").reduce((s, c) => s + +c, 0);
const sq = n => String(n).split("").reduce((s, c) => s + c * c, 0);
const nf = (n, L) => (L === "tr" ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202F") : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","));
const tabs = (ui, items, cur, set, color, y = 112) => { const w = (1208 - (items.length - 1) * 10) / items.length; items.forEach(([k, lab], i) => ui.button(36 + i * (w + 10), y, w, 54, lab, () => set(k), { active: cur === k, fill: color, size: 24 })); };
const chip = (ui, x, y, w, h, label, fn, on, color) => ui.button(x, y, w, h, label, fn, { fill: on ? color : "#8C7BA5", active: on, size: 22, r: 14 });
const sup = n => String(n).split("").map(c => "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]).join("");

export const SIM2 = {
  ulam: { tr: { title: "Ulam Sarmalı" }, en: { title: "Ulam Spiral" } },
  bolen: { tr: { title: "Bölen Fabrikası" }, en: { title: "Divisor Factory" } },
  palindrom: { tr: { title: "Palindrom Makinesi" }, en: { title: "Palindrome Machine" } },
  mutlu: { tr: { title: "Sayı Adası: Fener mi, Girdap mı?" }, en: { title: "Number Island: Lighthouse or Whirlpool?" } },
  harshad: { tr: { title: "Sevinç Çarşısı: Harshad Sayıları" }, en: { title: "Joy Bazaar: Harshad Numbers" } },
  kovan: { tr: { title: "Kusursuz Kovan ve Nikomakhos'un Terazisi" }, en: { title: "Perfect Hive and Nicomachus' Scale" } },
  horus: { tr: { title: "Horus'un Gözü ve Mısır Kesirleri" }, en: { title: "Eye of Horus and Egyptian Fractions" } }
};

export const FACTORY2 = {
  // ───────── Ulam sarmalı ─────────
  ulam(S, env) {
    let N = 21, start = 1, showP = true, showSq = false, showE = false, mode = "spiral", pick = null, en = 0, seen = new Set();
    const coords = n => { const out = [[0, 0]]; let x = 0, y = 0, d = 0, run = 1; const D = [[1, 0], [0, -1], [-1, 0], [0, 1]]; while (out.length < n) { for (let r = 0; r < 2 && out.length < n; r++) { for (let k = 0; k < run && out.length < n; k++) { x += D[d][0]; y += D[d][1]; out.push([x, y]); } d = (d + 1) % 4; } run++; } return out; };
    let C = coords(N * N); const setN = n => { N = n; C = coords(N * N); pick = null; };
    const euler = new Set(); for (let n = 0; n < 400; n++) euler.add(n * n + n + 41);
    const isSq = v => Math.round(Math.sqrt(v)) ** 2 === v;
    return {
      demo() { mode = "spiral"; setN(61); showP = true; env.redraw(); },
      draw(ui) {
        const L = env.lang(), c = env.color;
        tabs(ui, [["spiral", T(L, "🌀 Sarmal", "🌀 Spiral")], ["six", T(L, "6 sütun", "6 columns")], ["euler", T(L, "Euler makinesi", "Euler machine")]], mode, k => { mode = k; seen.add(k); }, c);
        if (mode === "spiral") {
          const box = 590, x0 = 36, y0 = 182, cs = box / N, ctx = ui.c;
          ui.rect(x0 - 6, y0 - 6, box + 12, box + 12, { fill: "#1B1340", r: 12 });
          C.forEach(([cx, cy], i) => {
            const v = start + i, px = x0 + (cx + (N - 1) / 2) * cs, py = y0 + (cy + (N - 1) / 2) * cs;
            let f = null; if (showP && isPrime(v)) f = "#FFD166"; if (showSq && isSq(v)) f = "#5EE7FF"; if (showE && euler.has(v)) f = "#FF6B6B";
            if (f) { ctx.fillStyle = f; ctx.fillRect(px + 0.5, py + 0.5, Math.max(1, cs - 1), Math.max(1, cs - 1)); }
            if (N <= 11) ui.text(v, px + cs / 2, py + cs / 2 + 1, { size: 20, align: "center", baseline: "middle", color: f ? INK : "#B8AED0", weight: 800 });
            if (pick === v) { ctx.strokeStyle = "#fff"; ctx.lineWidth = 3; ctx.strokeRect(px, py, cs, cs); }
          });
          if (N <= 61) C.forEach(([cx, cy], i) => ui.hit(x0 + (cx + (N - 1) / 2) * cs, y0 + (cy + (N - 1) / 2) * cs, cs, cs, () => { pick = start + i; }));
          const rx = 660, rw = 584;
          ui.text(T(L, "Boyut", "Size"), rx, 186, { size: 24, color: MUTED });
          [11, 21, 61, 151].forEach((n, i) => chip(ui, rx + i * 146, 220, 136, 56, n + "×" + n, () => setN(n), N === n, c));
          ui.text(T(L, "Göster", "Show"), rx, 296, { size: 24, color: MUTED });
          chip(ui, rx, 330, 186, 56, T(L, "Asallar", "Primes"), () => { showP = !showP; }, showP, "#E09F00");
          chip(ui, rx + 196, 330, 186, 56, T(L, "Kareler", "Squares"), () => { showSq = !showSq; seen.add("sq"); }, showSq, "#2A9D8F");
          chip(ui, rx + 392, 330, 192, 56, "n²+n+41", () => { showE = !showE; seen.add("e"); }, showE, "#E63946");
          ui.text(T(L, "Merkez", "Centre"), rx, 406, { size: 24, color: MUTED });
          chip(ui, rx, 440, 286, 56, T(L, "1'den başla", "Start at 1"), () => { start = 1; }, start === 1, c);
          chip(ui, rx + 298, 440, 286, 56, T(L, "41'den başla", "Start at 41"), () => { start = 41; seen.add("41"); }, start === 41, c);
          const tip = start === 41 && showE ? T(L, "41'den başlayınca n²+n+41 değerleri tek bir köşegende diziliyor. Kırmızı çizgide hepsi asal mı? Euler makinesinde n = 40'ı dene.", "Starting at 41, the values of n²+n+41 line up on one diagonal. Are they all prime? Try n = 40 in the Euler machine.")
            : showSq ? T(L, "Tek kareler (1, 9, 25…) bir köşegende, çift kareler (4, 16, 36…) karşı yöndeki, merkezin hemen yanından geçen köşegende. Sarmal her turda bir kareyi tamamlar.", "Odd squares (1, 9, 25…) sit on one diagonal, even squares (4, 16, 36…) on the opposite-direction diagonal just beside the centre. Each turn of the spiral completes a square.")
              : T(L, "Asallar çapraz çizgilerde toplanıyor gibi. Bu bir kanıt mı, yoksa gözümüzün bulduğu bir örüntü mü?", "The primes seem to gather on diagonal lines. Is that a proof, or a pattern our eyes find?");
          ui.rect(rx, 520, rw, 150, { fill: "#fff", stroke: "#E6DCCB", r: 16 }); ui.text(tip, rx + 18, 536, { size: 23, maxW: rw - 36, maxLines: 5 });
          if (pick != null) { const ds = divisors(pick); ui.rect(rx, 684, rw, 90, { fill: "#EFE7FA", r: 16 }); ui.text(`${pick}: ` + (pick === 1 ? T(L, "ne asal ne bileşik", "neither prime nor composite") : isPrime(pick) ? T(L, "asal", "prime") : T(L, "bileşik · bölenler: ", "composite · divisors: ") + ds.slice(0, 10).join(", ") + (ds.length > 10 ? "…" : "")), rx + 18, 700, { size: 24, maxW: rw - 36, maxLines: 2, weight: 800 }); }
          else ui.text(N <= 61 ? T(L, "Bir kareye dokun, sayısını gör.", "Tap a cell to see its number.") : T(L, "Bu boyutta kareler çok küçük; dokunmak için 61×61 boyutuna geç.", "Cells are tiny at this size; go down to 61 to tap."), rx, 700, { size: 22, color: MUTED, maxW: rw });
        } else if (mode === "six") {
          const x0 = 60, y0 = 190, cw = 92, ch = 26, cnt = [0, 0, 0, 0, 0, 0];
          for (let k = 0; k < 6; k++) ui.text(k === 5 ? "6k" : "6k+" + (k + 1), x0 + k * cw + cw / 2, y0 - 26, { size: 20, align: "center", weight: 900, color: k === 0 || k === 4 ? "#E09F00" : MUTED });
          for (let n = 1; n <= 120; n++) { const r = Math.floor((n - 1) / 6), k = n % 6, col = (k + 5) % 6, x = x0 + ((n - 1) % 6) * cw, y = y0 + r * ch; const p = isPrime(n); if (p) cnt[n % 6]++; ui.rect(x + 2, y + 1, cw - 4, ch - 2, { fill: p ? "#FFD166" : "#fff", stroke: "#E6DCCB", lw: 1, r: 6 }); ui.text(n, x + cw / 2, y + ch / 2 + 1, { size: 17, align: "center", baseline: "middle", weight: p ? 900 : 600, color: p ? INK : "#9a8fae" }); }
          const rx = 660, rw = 584; seen.add("six");
          ui.text(T(L, "1-120 arasında sütunlara düşen asal sayısı", "Primes from 1 to 120 in each column"), rx, 190, { size: 25, weight: 900, maxW: rw });
          [1, 2, 3, 4, 5, 0].forEach((k, i) => { const v = cnt[k], bw = v * 12; ui.text(k === 0 ? "6k" : "6k+" + k, rx, 250 + i * 46, { size: 22, weight: 800 }); ui.rect(rx + 110, 246 + i * 46, Math.max(4, bw), 32, { fill: k === 1 || k === 5 ? "#E09F00" : "#CFC6D9", r: 8 }); ui.text(v, rx + 120 + bw, 262 + i * 46, { size: 22, baseline: "middle", weight: 900 }); });
          ui.rect(rx, 540, rw, 230, { fill: "#fff", stroke: "#E6DCCB", r: 16 });
          ui.text(T(L, "6k, 6k+2, 6k+4 çifttir; 6k+3, 3'e bölünür. Bu yüzden 2 ve 3 dışındaki her asal 6k+1 ya da 6k+5 (yani 6k−1) sütunundadır. Dikkat: bu sütunlardaki her sayı asal değil, örneğin 25 ve 35.", "6k, 6k+2, 6k+4 are even; 6k+3 is a multiple of 3. So every prime except 2 and 3 is in the 6k+1 or 6k+5 (that is, 6k−1) column. Careful: not every number there is prime, for example 25 and 35."), rx + 18, 556, { size: 23, maxW: rw - 36, maxLines: 8 });
        } else {
          const v = en * en + en + 41, p = isPrime(v), x0 = 60;
          ui.stepper(x0, 190, "n", en, () => { en = Math.max(0, en - 1); }, () => { en = Math.min(200, en + 1); if (en === 40) env.award(); }, { w: 420, color: c });
          [0, 10, 39, 40, 41, 100].forEach((k, i) => chip(ui, x0 + (i % 3) * 142, 320 + Math.floor(i / 3) * 66, 132, 56, "n = " + k, () => { en = k; if (k === 40) env.award(); }, en === k, c));
          ui.rect(x0, 470, 560, 150, { fill: p ? "#E3F4EF" : "#FDE8E8", r: 20 });
          ui.text(`${en}² + ${en} + 41 = ${nf(v, L)}`, x0 + 280, 520, { size: 36, align: "center", baseline: "middle", weight: 900 });
          ui.text(p ? T(L, "asal ✔", "prime ✔") : T(L, "asal DEĞİL ✘ ", "NOT prime ✘ ") + (en === 40 ? "= 41 × 41" : "= " + (() => { for (let d = 2; d * d <= v; d++) if (v % d === 0) return d + " × " + v / d; })()), x0 + 280, 580, { size: 30, align: "center", baseline: "middle", weight: 900, color: p ? "#1d7a6e" : "#C0392B" });
          let run = 0; while (isPrime(run * run + run + 41)) run++;
          ui.rect(680, 190, 564, 580, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
          ui.text(T(L, "Euler 1772'de bu ifadenin n = 0'dan 39'a kadar hep asal verdiğini not etti: art arda " + run + " asal. Peki n = 40? Çok sayıda doğru örnek, bir genellemeyi kanıtlamaz. Tek bir karşı örnek ise yanlışlamaya yeter.", "In 1772 Euler noted that this expression gives a prime for every n from 0 to 39: " + run + " primes in a row. And n = 40? Many true examples do not prove a general claim. A single counterexample is enough to disprove it."), 700, 210, { size: 25, maxW: 524, maxLines: 9 });
          const bars = []; for (let k = 0; k <= 60; k++) bars.push(isPrime(k * k + k + 41));
          ui.text(T(L, "n = 0…60 (yeşil: asal)", "n = 0…60 (green: prime)"), 700, 560, { size: 22, color: MUTED });
          bars.forEach((b, k) => ui.rect(700 + k * 8.6, 600, 7, 60, { fill: b ? "#2A9D8F" : "#E63946", r: 2 }));
          if (en <= 60) ui.line(700 + en * 8.6 + 3.5, 590, 700 + en * 8.6 + 3.5, 670, INK, 3);
        }
      }
    };
  },

  // ───────── Bölen Fabrikası ─────────
  bolen(S, env) {
    let mode = "factory", a = 3, b = 2, c5 = 0, t1 = 3, t2 = 2, t3 = 2, pick = null, done = new Set();
    const n = () => 2 ** a * 3 ** b * 5 ** c5;
    const preset = v => { const f = { 72: [3, 2, 0], 60: [2, 1, 1], 36: [2, 2, 0], 7200: [5, 2, 2] }[v]; [a, b, c5] = f; done.add(v); if (done.size >= 3) env.award(); };
    return {
      demo() { mode = "factory"; preset(72); env.redraw(); },
      draw(ui) {
        const L = env.lang(), col = env.color;
        tabs(ui, [["outfit", T(L, "👕 Kıyafet ağacı", "👕 Outfit tree")], ["factory", T(L, "🏭 Bölen fabrikası", "🏭 Divisor factory")], ["map", T(L, "🗺 1-100 haritası", "🗺 1-100 map")]], mode, k => { mode = k; }, col);
        if (mode === "outfit") {
          ui.stepper(36, 186, T(L, "Tişört", "T-shirts"), t1, () => { t1 = Math.max(1, t1 - 1); }, () => { t1 = Math.min(5, t1 + 1); }, { w: 300, color: "#E76F51" });
          ui.stepper(36, 306, T(L, "Pantolon", "Trousers"), t2, () => { t2 = Math.max(1, t2 - 1); }, () => { t2 = Math.min(4, t2 + 1); }, { w: 300, color: "#457B9D" });
          ui.stepper(36, 426, T(L, "Ayakkabı", "Shoes"), t3, () => { t3 = Math.max(1, t3 - 1); }, () => { t3 = Math.min(4, t3 + 1); }, { w: 300, color: "#6D4C41" });
          ui.rect(36, 560, 300, 200, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
          ui.text(`${t1} × ${t2} × ${t3}`, 186, 610, { size: 40, align: "center", baseline: "middle", weight: 900 });
          ui.text(`= ${t1 * t2 * t3} ${T(L, "kıyafet", "outfits")}`, 186, 670, { size: 34, align: "center", baseline: "middle", weight: 900, color: "#2A9D8F" });
          const TC = ["#E76F51", "#F4A261", "#E9C46A", "#2A9D8F", "#8E6CC7"], PC = ["#457B9D", "#1D3557", "#6D597A", "#264653"], SC = ["#6D4C41", "#2B2140", "#B08968", "#9E2A2B"];
          const x0 = 400, y0 = 190, W = 830, total = t1 * t2 * t3, lw = W / total;
          ui.text(T(L, "Her dal bir seçim. Dalları say: çarpma ilkesi.", "Each branch is a choice. Count the branches: the multiplication principle."), x0, y0 - 6, { size: 22, color: MUTED });
          const yA = 260, yB = 430, yC = 600;
          for (let i = 0; i < t1; i++) { const xa = x0 + (i + 0.5) * W / t1; ui.line(x0 + W / 2, 236, xa, yA, "#CFC6D9", 3);
            for (let j = 0; j < t2; j++) { const xb = x0 + (i * t2 + j + 0.5) * W / (t1 * t2); ui.line(xa, yA + 26, xb, yB, "#CFC6D9", 2);
              for (let k = 0; k < t3; k++) { const xc = x0 + ((i * t2 + j) * t3 + k + 0.5) * lw; ui.line(xb, yB + 18, xc, yC, "#E6DCCB", 1.5); ui.rect(xc - Math.min(9, lw / 2 - 1), yC, Math.min(18, lw - 2), 22, { fill: SC[k], r: 4 }); }
              ui.rect(xb - 12, yB - 4, 24, 26, { fill: PC[j], r: 5 }); }
            ui.circle(xa, yA + 12, 16, TC[i], "#fff", 3); }
          ui.circle(x0 + W / 2, 228, 12, INK);
          ui.rect(x0, 660, W, 110, { fill: "#FFF1C1", r: 16 });
          ui.text(T(L, "Bağlantı: 72 = 2³ · 3². Her bölen 2'nin bir kuvveti (2⁰, 2¹, 2², 2³: 4 seçenek) ile 3'ün bir kuvvetinin (3 seçenek) çarpımı. 4 tişört ve 3 pantolon gibi: 4 · 3 = 12 bölen.", "Connection: 72 = 2³ · 3². Each divisor is a power of 2 (2⁰, 2¹, 2², 2³: 4 choices) times a power of 3 (3 choices). Like 4 shirts and 3 trousers: 4 · 3 = 12 divisors."), x0 + 18, 674, { size: 22, maxW: W - 36, maxLines: 3 });
        } else if (mode === "factory") {
          const v = n(), ds = divisors(v), cnt = (a + 1) * (b + 1) * (c5 + 1);
          [72, 60, 36, 7200].forEach((p, i) => chip(ui, 36 + i * 150, 184, 140, 56, String(p), () => preset(p), v === p, col));
          ui.stepper(36, 256, T(L, "2'nin üssü", "exponent of 2"), a, () => { a = Math.max(0, a - 1); }, () => { a = Math.min(5, a + 1); }, { w: 290, color: "#E76F51" });
          ui.stepper(336, 256, T(L, "3'ün üssü", "exponent of 3"), b, () => { b = Math.max(0, b - 1); }, () => { b = Math.min(3, b + 1); }, { w: 290, color: "#457B9D" });
          ui.stepper(36, 376, T(L, "5'in üssü", "exponent of 5"), c5, () => { c5 = Math.max(0, c5 - 1); }, () => { c5 = Math.min(2, c5 + 1); }, { w: 290, color: "#2A9D8F" });
          ui.rect(36, 500, 590, 270, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
          const fac = [[2, a], [3, b], [5, c5]].filter(([, e]) => e).map(([p, e]) => p + (e > 1 ? sup(e) : "")).join(" · ") || "1";
          ui.text(`${nf(v, L)} = ${fac}`, 56, 520, { size: 34, weight: 900, maxW: 550 });
          ui.text(T(L, "Bölen sayısı", "Number of divisors"), 56, 580, { size: 24, color: MUTED });
          ui.text(`(${a}+1) · (${b}+1) · (${c5}+1) = ${cnt}`, 56, 615, { size: 34, weight: 900, color: "#2A9D8F" });
          ui.text(T(L, "Sayarak kontrol: ", "Check by counting: ") + ds.length + (ds.length === cnt ? " ✔" : ""), 56, 680, { size: 26, weight: 800 });
          const rx = 660, rw = 584;
          if (!c5 && a <= 5 && b <= 3) { // 2^i · 3^j tablosu
            const cw = Math.min(92, rw / (a + 2)), chh = 64; ui.text(T(L, "Bölen tablosu: satır 3ʲ, sütun 2ⁱ", "Divisor table: rows 3ʲ, columns 2ⁱ"), rx, 190, { size: 23, weight: 900 });
            for (let i = 0; i <= a; i++) ui.text("2" + sup(i), rx + (i + 1) * cw + cw / 2, 238, { size: 22, align: "center", weight: 900, color: "#E76F51" });
            for (let j = 0; j <= b; j++) { ui.text("3" + sup(j), rx + cw / 2, 290 + j * chh, { size: 22, align: "center", baseline: "middle", weight: 900, color: "#457B9D" }); for (let i = 0; i <= a; i++) { const d = 2 ** i * 3 ** j; ui.rect(rx + (i + 1) * cw + 3, 262 + j * chh, cw - 6, chh - 8, { fill: "#FFF1C1", stroke: "#E9C46A", r: 10 }); ui.text(d, rx + (i + 1) * cw + cw / 2, 290 + j * chh, { size: 24, align: "center", baseline: "middle", weight: 900 }); } }
          } else { ui.text(T(L, "Bölenler", "Divisors"), rx, 190, { size: 23, weight: 900 }); ui.text(ds.join(", "), rx, 230, { size: 22, maxW: rw, maxLines: 14 }); }
          ui.rect(rx, 610, rw, 160, { fill: "#EFE7FA", r: 16 }); ui.text(T(L, "Gözden kaçan: bölen sayısı, üslerin çarpımı DEĞİL; her üsse 1 eklenip çarpılır. Çünkü 2⁰ = 1 de bir seçenektir.", "Often missed: the number of divisors is NOT the product of the exponents; add 1 to each exponent, then multiply. 2⁰ = 1 is also a choice."), rx + 18, 626, { size: 22, maxW: rw - 36, maxLines: 5 });
        } else {
          const x0 = 36, y0 = 184, cs = 58;
          for (let k = 1; k <= 100; k++) { const r = Math.floor((k - 1) / 10), cc = (k - 1) % 10, x = x0 + cc * cs, y = y0 + r * cs, d = divisors(k).length, odd = d % 2 === 1;
            ui.rect(x + 2, y + 2, cs - 4, cs - 4, { fill: odd ? "#FFD166" : "#fff", stroke: pick === k ? INK : "#E6DCCB", lw: pick === k ? 4 : 1.5, r: 8 });
            ui.text(k, x + cs / 2, y + 20, { size: 19, align: "center", baseline: "middle", weight: 800 }); ui.text(d, x + cs / 2, y + 42, { size: 15, align: "center", baseline: "middle", color: MUTED, weight: 800 }); ui.hit(x, y, cs, cs, () => { pick = k; if (odd) done.add("sq" + k); }); }
          const rx = 640, rw = 604;
          ui.text(T(L, "Küçük rakam: bölen sayısı. Sarı kareler: bölen sayısı tek olanlar. Ortak özellikleri ne?", "Small digit: number of divisors. Yellow cells: an odd number of divisors. What do they share?"), rx, 186, { size: 23, maxW: rw, maxLines: 3 });
          if (pick) { const ds = divisors(pick), pairs = []; for (let i = 0; i < Math.ceil(ds.length / 2); i++) pairs.push([ds[i], ds[ds.length - 1 - i]]);
            ui.rect(rx, 280, rw, 300, { fill: "#fff", stroke: "#E6DCCB", r: 18 }); ui.text(`${pick}: ${ds.length} ${T(L, "bölen", "divisors")}`, rx + 20, 296, { size: 30, weight: 900 });
            pairs.forEach(([p, q], i) => { const y = 350 + i * 34; if (y > 560) return; ui.text(p === q ? `${p} × ${q}  ← ${T(L, "eşsiz!", "unpaired!")}` : `${p} × ${q}`, rx + 30, y, { size: 26, weight: 800, color: p === q ? "#C0392B" : INK }); }); }
          ui.rect(rx, 600, rw, 170, { fill: "#FFF1C1", r: 16 }); ui.text(T(L, "Bölenler çiftler hâlinde gelir: d ve sayı ÷ d. Tek bir bölen kendisiyle eşleşirse sayı d × d olur, yani tam karedir.", "Divisors come in pairs: d and number ÷ d. If one divisor pairs with itself, the number is d × d: a perfect square."), rx + 18, 616, { size: 23, maxW: rw - 36, maxLines: 5 });
        }
      }
    };
  },

  // ───────── Palindrom makinesi ─────────
  palindrom(S, env) {
    let n0 = 57, seq = [57n], stop = "", mode = "run";
    const rev = x => BigInt(String(x).split("").reverse().join(""));
    const isPal = x => { const s = String(x); return s === s.split("").reverse().join(""); };
    const reset = v => { n0 = v; seq = [BigInt(v)]; stop = ""; };
    const step = () => { if (stop) return; const x = seq[seq.length - 1]; if (isPal(x) && (seq.length > 1 || x > 9n)) { stop = "pal"; return; } if (seq.length > 100) { stop = "limit"; return; } const y = x + rev(x); seq.push(y); if (isPal(y)) { stop = "pal"; if (n0 === 89 || n0 === 98 || n0 >= 80) env.award(); } };
    const run = () => { let k = 0; while (!stop && k++ < 120) step(); if (n0 === 196) env.award(); };
    const steps = v => { let x = BigInt(v), k = 0; if (isPal(x) && v > 9) return 0; while (k < 60) { x = x + rev(x); k++; if (isPal(x)) return k; } return -1; };
    const MAP = []; for (let v = 10; v <= 99; v++) MAP.push(steps(v));
    return {
      demo() { reset(89); run(); env.redraw(); },
      draw(ui) {
        const L = env.lang(), col = env.color;
        tabs(ui, [["run", T(L, "⚙ Makine", "⚙ Machine")], ["map", T(L, "🗺 10-99 haritası", "🗺 10-99 map")]], mode, k => { mode = k; }, col);
        if (mode === "run") {
          ui.stepper(36, 186, T(L, "Başlangıç sayısı", "Starting number"), n0, () => reset(Math.max(10, n0 - 1)), () => reset(Math.min(9999, n0 + 1)), { w: 400, color: col });
          [13, 48, 57, 79, 89, 196].forEach((v, i) => chip(ui, 36 + (i % 3) * 136, 310 + Math.floor(i / 3) * 64, 126, 54, String(v), () => reset(v), n0 === v, col));
          ui.button(36, 450, 196, 74, T(L, "Bir adım", "One step"), step, { fill: "#2A9D8F", size: 28 });
          ui.button(244, 450, 192, 74, T(L, "Sona kadar", "Run to end"), run, { fill: "#E76F51", size: 28 });
          ui.button(36, 536, 400, 60, T(L, "Baştan", "Restart"), () => reset(n0), { fill: "#8C7BA5", size: 24 });
          const last = seq[seq.length - 1];
          ui.rect(36, 612, 400, 160, { fill: stop === "pal" ? "#E3F4EF" : stop === "limit" ? "#FDE8E8" : "#fff", stroke: "#E6DCCB", r: 18 });
          ui.text(T(L, "Adım: ", "Steps: ") + (seq.length - 1), 56, 630, { size: 30, weight: 900 });
          ui.text(stop === "pal" ? T(L, "Palindrom bulundu! ✔", "Palindrome found! ✔") : stop === "limit" ? T(L, "100 adımda palindrom yok. Bu, hiç olmayacağını kanıtlar mı?", "No palindrome in 100 steps. Does that prove there never will be?") : T(L, "Tersini ekle, palindrom ara.", "Add the reverse, look for a palindrome."), 56, 676, { size: 23, maxW: 360, maxLines: 3, weight: 800, color: stop === "limit" ? "#C0392B" : INK });
          const rx = 470, rw = 774; ui.rect(rx, 186, rw, 586, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
          const show = seq.length > 13 ? seq.slice(-13) : seq, off = seq.length - show.length;
          show.forEach((x, i) => { const k = off + i, s = String(x), short = s.length > 40 ? s.slice(0, 18) + "…" + s.slice(-18) + ` (${s.length} ${T(L, "basamak", "digits")})` : nf(s, L); const pal = k > 0 && isPal(x);
            ui.text(k === 0 ? short : `${String(k).padStart(2, " ")}.  ${short}`, rx + 20, 202 + i * 43, { size: 25, weight: pal ? 900 : 700, color: pal ? "#1d7a6e" : INK, maxW: rw - 40, maxLines: 1 }); });
          if (n0 === 196 && stop === "limit") ui.text(T(L, "196 için bilgisayarlar milyonlarca adım denedi; palindrom bulunmadı, ama hiç bulunmayacağı da kanıtlanmadı.", "For 196 computers have tried millions of steps; no palindrome was found, but it has not been proved that none exists."), rx + 20, 720, { size: 21, maxW: rw - 40, maxLines: 2, color: "#C0392B", weight: 800 });
        } else {
          const x0 = 36, y0 = 220, cw = 66, ch = 56, mx = Math.max(...MAP);
          ui.text(T(L, "Her kare: kaç adımda palindrom? (0: zaten palindrom)", "Each cell: how many steps to a palindrome? (0: already one)"), x0, 184, { size: 22, color: MUTED });
          for (let v = 10; v <= 99; v++) { const s = MAP[v - 10], r = Math.floor(v / 10) - 1, cc = v % 10, x = x0 + cc * cw, y = y0 + r * ch, h = s / mx;
            ui.rect(x + 2, y + 2, cw - 4, ch - 4, { fill: s === 0 ? "#E9E4EF" : `hsl(${140 - h * 140},70%,${78 - h * 25}%)`, stroke: n0 === v ? INK : "#fff", lw: n0 === v ? 4 : 1, r: 8 });
            ui.text(v, x + cw / 2, y + 18, { size: 18, align: "center", baseline: "middle", weight: 800 }); ui.text(s, x + cw / 2, y + 38, { size: 15, align: "center", baseline: "middle", color: MUTED, weight: 800 });
            ui.hit(x, y, cw, ch, () => { reset(v); mode = "run"; }); }
          const rx = 720, rw = 524; ui.rect(rx, 186, rw, 586, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
          ui.text(T(L, "İki basamaklı ab sayısı için ab + ba = 11\u00A0·\u00A0(a\u00A0+\u00A0b). Rakamlarının toplamı aynı olan sayılar (zaten palindrom olanlar hariç) ilk adımdan sonra aynı yolu izler: 29, 38, 47, 56, 65, 74, 83, 92 hepsi 1 adımda 121'e varır.\n\n89 ve 98 en uzun yolu izler: 24 adım, sonuç 8\u202F813\u202F200\u202F023\u202F188.\n\nBir kareye dokun, makinede dene.", "For a two-digit number ab, ab + ba = 11\u00A0·\u00A0(a\u00A0+\u00A0b). Numbers with the same digit sum (except those already palindromes) follow the same path after the first step: 29, 38, 47, 56, 65, 74, 83, 92 all reach 121 in 1 step.\n\n89 and 98 take the longest path: 24 steps, ending at 8,813,200,023,188.\n\nTap a cell to try it in the machine."), rx + 20, 204, { size: 23, maxW: rw - 40, maxLines: 18 });
        }
      }
    };
  },

  // ───────── Sayı adası (mutlu sayılar) ─────────
  mutlu(S, env) {
    const CYC = [4, 16, 37, 58, 89, 145, 42, 20];
    let n0 = 7, guess = null, chain = [7], end = "", right = 0, mode = "boat", pick = null;
    const happy = v => { const seen = new Set(); while (v !== 1 && !seen.has(v)) { seen.add(v); v = sq(v); } return v === 1; };
    const reset = v => { n0 = v; chain = [v]; end = ""; guess = null; };
    const step = () => { if (end) return; const x = chain[chain.length - 1]; if (x === 1) { end = "light"; return; } if (CYC.includes(x) && chain.indexOf(x) !== chain.length - 1) { end = "pool"; return; } const y = sq(x); chain.push(y); if (y === 1) end = "light"; else if (CYC.includes(y) && chain.slice(0, -1).some(z => CYC.includes(z))) end = "pool"; if (end && guess) { if ((guess === "light") === (end === "light")) { right++; if (right >= 3) env.award(); } } };
    const run = () => { let k = 0; while (!end && k++ < 40) step(); };
    return {
      demo() { reset(7); guess = "light"; run(); env.redraw(); },
      draw(ui) {
        const L = env.lang(), col = env.color;
        tabs(ui, [["boat", T(L, "⛵ Tekne yolculuğu", "⛵ Boat trip")], ["map", T(L, "🗺 1-50 haritası", "🗺 1-50 map")]], mode, k => { mode = k; }, col);
        if (mode === "boat") {
          ui.stepper(36, 186, T(L, "Teknenin sayısı", "The boat's number"), n0, () => reset(Math.max(1, n0 - 1)), () => reset(Math.min(999, n0 + 1)), { w: 380, color: col });
          [7, 4, 13, 19, 89, 100].forEach((v, i) => chip(ui, 36 + (i % 3) * 130, 310 + Math.floor(i / 3) * 62, 120, 52, String(v), () => reset(v), n0 === v, col));
          ui.text(T(L, "Önce tahmin et:", "Predict first:"), 36, 446, { size: 24, color: MUTED, weight: 800 });
          ui.button(36, 480, 184, 70, "🗼 " + T(L, "Fener", "Lighthouse"), () => { if (!end) guess = "light"; }, { fill: "#E09F00", active: guess === "light", size: 24 });
          ui.button(232, 480, 184, 70, "🌀 " + T(L, "Girdap", "Whirlpool"), () => { if (!end) guess = "pool"; }, { fill: "#457B9D", active: guess === "pool", size: 24 });
          ui.button(36, 564, 184, 64, T(L, "Bir adım", "One step"), step, { fill: "#2A9D8F", size: 24, disabled: !guess });
          ui.button(232, 564, 184, 64, T(L, "Sona kadar", "Run to end"), run, { fill: "#E76F51", size: 24, disabled: !guess });
          ui.text(T(L, "Doğru tahmin: ", "Correct guesses: ") + right + " / 3", 36, 650, { size: 24, weight: 900 });
          if (!guess) ui.text(T(L, "Tahmin seçince düğmeler açılır.", "Pick a prediction to unlock the buttons."), 36, 690, { size: 21, color: MUTED, maxW: 380 });
          if (end) ui.text(end === "light" ? T(L, "1'e ulaştı: mutlu sayı 🗼", "Reached 1: a happy number 🗼") : T(L, "Döngüye girdi: mutlu olmayan sayı 🌀", "Caught in the loop: unhappy 🌀"), 36, 690, { size: 24, weight: 900, color: end === "light" ? "#1d7a6e" : "#2F5D8A", maxW: 400 });
          // deniz ve rota
          const rx = 450, rw = 794, ry = 186, rh = 586, ctx = ui.c;
          const g = ctx.createLinearGradient(0, ry, 0, ry + rh); g.addColorStop(0, "#BDE7F5"); g.addColorStop(1, "#6FB7D8"); ui.rect(rx, ry, rw, rh, { fill: g, r: 22 });
          ui.circle(rx + rw - 70, ry + 70, 42, "#FFF1C1", "#E09F00", 5); ui.text("1 🗼", rx + rw - 70, ry + 72, { size: 26, align: "center", baseline: "middle", weight: 900 });
          const cx = rx + rw - 150, cy = ry + rh - 140; CYC.forEach((v, i) => { const a = i / 8 * Math.PI * 2 - Math.PI / 2, x = cx + Math.cos(a) * 96, y = cy + Math.sin(a) * 96; ui.circle(x, y, 26, chain.includes(v) ? "#FFD166" : "#E3F2F8", "#2F5D8A", 3); ui.text(v, x, y + 1, { size: 18, align: "center", baseline: "middle", weight: 900 }); });
          ui.text("🌀", cx, cy + 2, { size: 40, align: "center", baseline: "middle" });
          const path = chain.slice(-10); path.forEach((v, i) => { const x = rx + 60 + (i % 5) * 104, y = ry + 70 + Math.floor(i / 5) * 120; ui.rect(x - 44, y - 26, 88, 52, { fill: "#fff", stroke: col, r: 14, lw: 3 }); ui.text(v, x, y + 1, { size: 24, align: "center", baseline: "middle", weight: 900 }); if (i < path.length - 1) ui.text(i % 5 === 4 ? "↓" : "→", x + (i % 5 === 4 ? 0 : 52), y + (i % 5 === 4 ? 44 : 0), { size: 24, align: "center", baseline: "middle", weight: 900 }); });
          if (chain.length >= 2) { const x = chain[chain.length - 2]; ui.rect(rx + 20, ry + rh - 90, 420, 70, { fill: "#ffffffd0", r: 14 }); ui.text(String(x).split("").map(d => d + "²").join(" + ") + " = " + sq(x), rx + 36, ry + rh - 55, { size: 26, baseline: "middle", weight: 900, maxW: 400, maxLines: 1 }); }
        } else {
          const x0 = 36, y0 = 190, cs = 70;
          for (let v = 1; v <= 50; v++) { const r = Math.floor((v - 1) / 10), cc = (v - 1) % 10, x = x0 + cc * cs, y = y0 + r * cs, h = happy(v);
            ui.rect(x + 3, y + 3, cs - 6, cs - 6, { fill: h ? "#FFD166" : "#CFE6F2", stroke: pick === v ? INK : "#fff", lw: pick === v ? 4 : 1, r: 10 }); ui.text(v, x + cs / 2, y + cs / 2 + 1, { size: 24, align: "center", baseline: "middle", weight: 900 }); ui.hit(x, y, cs, cs, () => { pick = v; }); }
          const rx = 760, rw = 484; ui.rect(rx, 186, rw, 586, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
          let s = T(L, "Sarı: fenere ulaşan (mutlu) sayılar. 1-50 arasında 11 tane.\n\nAynı rakamlardan oluşan sayılar aynı yolu izler: 13 ve 31, 19 ve 91.\n\nArdışık mutlu sayılar: 31 ve 32.", "Yellow: numbers that reach the lighthouse (happy). There are 11 between 1 and 50.\n\nNumbers with the same digits follow the same path: 13 and 31, 19 and 91.\n\nConsecutive happy numbers: 31 and 32.");
          if (pick) { const ch = [pick]; let x = pick; for (let k = 0; k < 12 && x !== 1; k++) { x = sq(x); ch.push(x); if (CYC.includes(x) && ch.filter(z => CYC.includes(z)).length > 8) break; } s = `${pick}: ${ch.join(" → ")}${x === 1 ? " 🗼" : " …🌀"}\n\n` + s; }
          ui.text(s, rx + 20, 204, { size: 23, maxW: rw - 40, maxLines: 20 });
        }
      }
    };
  },

  // ───────── Sevinç çarşısı (Harshad) ─────────
  harshad(S, env) {
    let n = 18, mode = "stall", checks = new Set();
    const set = v => { n = v; checks.add(v); if (checks.size >= 5) env.award(); };
    const H = v => v % dsum(v) === 0;
    return {
      demo() { set(21); env.redraw(); },
      draw(ui) {
        const L = env.lang(), col = env.color;
        tabs(ui, [["stall", T(L, "🌰 Fındık tezgâhı", "🌰 Nut stall")], ["map", T(L, "🗺 1-40 haritası", "🗺 1-40 map")], ["chain", T(L, "🔗 Ardışık zincirler", "🔗 Consecutive chains")]], mode, k => { mode = k; }, col);
        if (mode === "stall") {
          const s = dsum(n), q = Math.floor(n / s), r = n % s;
          [18, 19, 24, 25, 21, 14].forEach((v, i) => chip(ui, 36 + (i % 3) * 136, 186 + Math.floor(i / 3) * 64, 126, 54, String(v), () => set(v), n === v, col));
          ui.stepper(36, 320, T(L, "Sayı", "Number"), n, () => set(Math.max(1, n - 1)), () => set(Math.min(999, n + 1)), { w: 400, color: col });
          ui.rect(36, 450, 400, 320, { fill: r === 0 ? "#E3F4EF" : "#FDE8E8", r: 18 });
          ui.text(T(L, "Rakamlarının toplamı: ", "Digit sum: ") + String(n).split("").join(" + ") + " = " + s, 56, 470, { size: 25, weight: 900, maxW: 360 });
          ui.text(`${n} ÷ ${s} = ${q}` + (r ? T(L, ", kalan ", ", remainder ") + r : ""), 56, 530, { size: 32, weight: 900 });
          ui.text(r === 0 ? T(L, "Harshad! Fındıklar " + s + " çocuğa artmadan paylaşıldı.", "Harshad! The nuts are shared among " + s + " children with none left over.") : T(L, "Harshad değil: " + r + " fındık arttı.", "Not Harshad: " + r + " nuts left over."), 56, 590, { size: 25, maxW: 360, maxLines: 4, weight: 800, color: r === 0 ? "#1d7a6e" : "#C0392B" });
          const rx = 470, rw = 774; ui.rect(rx, 186, rw, 586, { fill: "#FFF8EC", stroke: "#E6DCCB", r: 18 });
          ui.text(T(L, "Rakamlarının toplamı kadar çocuğa sırayla birer fındık dağıt:", "Deal one nut at a time to as many children as the digit sum:"), rx + 20, 200, { size: 22, color: MUTED, maxW: rw - 40 });
          const shown = Math.min(n, 120), cw = Math.min(110, (rw - 40) / s);
          for (let k = 0; k < s; k++) { const x = rx + 20 + k * cw; ui.text("🧒", x + cw / 2, 260, { size: Math.min(34, cw * 0.7), align: "center", baseline: "middle" }); }
          for (let i = 0; i < shown; i++) { const k = i % s, row = Math.floor(i / s), x = rx + 20 + k * cw + cw / 2, y = 300 + row * 22; const extra = i >= n - r && r > 0; if (y < 740) ui.circle(x, y, Math.min(9, cw / 3), extra ? "#E63946" : "#B5835A", "#6D4C41", 1.5); }
          if (n > shown) ui.text(`(+${n - shown})`, rx + rw - 30, 740, { size: 20, align: "right", color: MUTED });
        } else if (mode === "map") {
          const x0 = 36, y0 = 190, cs = 80;
          for (let v = 1; v <= 40; v++) { const r = Math.floor((v - 1) / 8), cc = (v - 1) % 8, x = x0 + cc * cs, y = y0 + r * cs, h = H(v);
            ui.rect(x + 3, y + 3, cs - 6, cs - 6, { fill: h ? "#FFD166" : "#fff", stroke: n === v ? INK : "#E6DCCB", lw: n === v ? 4 : 1.5, r: 12 }); ui.text(v, x + cs / 2, y + 30, { size: 26, align: "center", baseline: "middle", weight: 900 }); ui.text("÷" + dsum(v), x + cs / 2, y + 56, { size: 16, align: "center", baseline: "middle", color: MUTED, weight: 800 }); ui.hit(x, y, cs, cs, () => { set(v); mode = "stall"; }); }
          const rx = 700, rw = 544; ui.rect(rx, 186, rw, 586, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
          ui.text(T(L, "Sarı: Harshad sayıları. 1'den 10'a hepsi Harshad. 19 neden sönük?\n\nRaflar: rakamlarının toplamı 3, 6 veya 9 olan sayılara bak. 3'e ya da 9'a bölünebilme kuralı ile Harshad ilişkisi ne?\n\nGözden kaçan: 'Rakamlarının toplamına bölünür' demek, 'rakamlarının toplamı 3'e bölünür' demek değildir.", "Yellow: Harshad numbers. Every number from 1 to 10 is Harshad. Why is 19 dark?\n\nShelves: look at numbers whose digit sum is 3, 6 or 9. How does the rule for 3 or 9 relate to Harshad?\n\nOften missed: 'divisible by its digit sum' is not the same as 'its digit sum is divisible by 3'."), rx + 20, 204, { size: 23, maxW: rw - 40, maxLines: 20 });
        } else {
          const chains = [[20, 21], [110, 111, 112], [510, 511, 512, 513]];
          chains.forEach((ch, i) => { const y = 200 + i * 170; ui.rect(36, y, 1208, 150, { fill: "#fff", stroke: "#E6DCCB", r: 18 }); ch.forEach((v, j) => { const x = 60 + j * 290; ui.rect(x, y + 20, 270, 110, { fill: "#FFF1C1", stroke: "#E9C46A", r: 16 }); ui.text(v, x + 135, y + 55, { size: 36, align: "center", baseline: "middle", weight: 900 }); ui.text(`÷ ${dsum(v)} = ${v / dsum(v)}`, x + 135, y + 100, { size: 24, align: "center", baseline: "middle", weight: 800, color: MUTED }); }); });
          ui.text(T(L, "Art arda en fazla 20 Harshad sayısı gelebilir; 21 ardışık Harshad sayısı yoktur (1993-94'te kanıtlandı).", "At most 20 Harshad numbers can come in a row; there are no 21 consecutive ones (proved in 1993-94)."), 36, 720, { size: 24, maxW: 1208, weight: 800 });
        }
      }
    };
  },

  // ───────── Kusursuz kovan + Nikomakhos'un terazisi + Öklid makinesi ─────────
  kovan(S, env) {
    let mode = "hive", pick = 6, p = 2, tilt = 0;
    const prop = v => divisors(v).slice(0, -1), ps = v => prop(v).reduce((s, d) => s + d, 0);
    const kind = v => { const s = ps(v); return s === v ? "p" : s > v ? "a" : "d"; };
    const KC = { p: "#FFD166", a: "#F4A261", d: "#CFE6F2" };
    const target = () => { const s = ps(pick); return Math.max(-1, Math.min(1, (s - pick) / Math.max(4, pick * 0.6))); };
    return {
      demo() { mode = "scale"; pick = 28; env.redraw(); },
      animating: () => Math.abs(tilt - target()) > 0.002,
      update(dt) { tilt += (target() - tilt) * Math.min(1, dt * 5); },
      draw(ui) {
        const L = env.lang(), col = env.color, KN = { p: T(L, "mükemmel", "perfect"), a: T(L, "bol", "abundant"), d: T(L, "eksik", "deficient") };
        tabs(ui, [["hive", T(L, "🐝 Kovan 1-30", "🐝 Hive 1-30")], ["scale", T(L, "⚖ Terazi", "⚖ Scale")], ["euclid", T(L, "⚙ Öklid makinesi", "⚙ Euclid machine")]], mode, k => { mode = k; }, col);
        if (mode === "hive") {
          const R = 38, ctx = ui.c;
          for (let v = 1; v <= 30; v++) { const r = Math.floor((v - 1) / 6), cc = (v - 1) % 6, x = 90 + cc * R * 1.78 + (r % 2) * R * 0.89, y = 230 + r * R * 1.55, k = kind(v);
            ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; ctx.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); } ctx.closePath(); ctx.fillStyle = KC[k]; ctx.fill(); ctx.lineWidth = pick === v ? 5 : 2; ctx.strokeStyle = pick === v ? INK : "#C9A227"; ctx.stroke();
            ui.text(v, x, y + 1, { size: 22, align: "center", baseline: "middle", weight: 900 }); ui.hit(x - R * 0.8, y - R * 0.8, R * 1.6, R * 1.6, () => { pick = v; if (kind(v) === "p" && v === 28) env.award(); }); }
          [["p", 60], ["a", 260], ["d", 420]].forEach(([k, x]) => { ui.rect(x, 720, 30, 30, { fill: KC[k], r: 6 }); ui.text(KN[k], x + 40, 735, { size: 22, baseline: "middle", weight: 800 }); });
          const rx = 660, rw = 584, pr = prop(pick), s = ps(pick); ui.rect(rx, 186, rw, 586, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
          ui.text(`${pick}: ${KN[kind(pick)]}`, rx + 20, 206, { size: 34, weight: 900 });
          ui.text(T(L, "Kendisi hariç bölenler: ", "Proper divisors: ") + (pr.join(" + ") || "—") + (pr.length ? " = " + s : ""), rx + 20, 262, { size: 25, maxW: rw - 40, maxLines: 4, weight: 800 });
          ui.text(T(L, "Toplam sayıya eşitse mükemmel, büyükse bol, küçükse eksik.\n\n1-30 arasında iki mükemmel sayı var: 6 ve 28. Sonraki 496.\n\nBol sayılar 12, 18, 20, 24, 30: hepsi çift. İlk tek bol sayı 945; çok uzakta.", "Equal sum: perfect. Larger: abundant. Smaller: deficient.\n\nThere are two perfect numbers from 1 to 30: 6 and 28. The next is 496.\n\nThe abundant ones are 12, 18, 20, 24, 30: all even. The first odd abundant number is 945, far away."), rx + 20, 400, { size: 23, maxW: rw - 40, maxLines: 14 });
        } else if (mode === "scale") {
          [6, 8, 12, 15, 18, 20, 28, 496].forEach((v, i) => chip(ui, 36 + (i % 4) * 150, 186 + Math.floor(i / 4) * 62, 140, 52, String(v), () => { pick = v; if (v === 28 || v === 496) env.award(); }, pick === v, col));
          const s = ps(pick), cx = 640, cy = 470, a = tilt * 0.35, arm = 330, ctx = ui.c;
          ui.rect(cx - 14, cy, 28, 280, { fill: "#6D4C41", r: 8 }); ui.rect(cx - 90, 740, 180, 26, { fill: "#4E342E", r: 8 });
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ui.rect(-arm, -9, arm * 2, 18, { fill: "#8D6E63", r: 9 }); ctx.restore();
          const lx = cx - Math.cos(a) * arm, ly = cy - Math.sin(a) * arm, rx2 = cx + Math.cos(a) * arm, ry2 = cy + Math.sin(a) * arm;
          [[lx, ly, String(pick), T(L, "sayı", "number"), "#E9C46A"], [rx2, ry2, String(s), T(L, "bölenler toplamı", "sum of divisors"), "#2A9D8F"]].forEach(([x, y, v, lab, c]) => { ui.line(x, y, x - 70, y + 90, "#6D4C41", 3); ui.line(x, y, x + 70, y + 90, "#6D4C41", 3); ui.rect(x - 110, y + 90, 220, 70, { fill: c, r: 14 }); ui.text(v, x, y + 125, { size: 34, align: "center", baseline: "middle", weight: 900, color: "#fff" }); ui.text(lab, x, y + 182, { size: 20, align: "center", baseline: "middle", weight: 800 }); });
          ui.text(s === pick ? T(L, "Denge! " + pick + " mükemmel bir sayı.", "Balanced! " + pick + " is a perfect number.") : s > pick ? T(L, "Bölenler ağır basıyor: " + pick + " bol bir sayı.", "The divisors are heavier: " + pick + " is abundant.") : T(L, "Sayı ağır basıyor: " + pick + " eksik bir sayı.", "The number is heavier: " + pick + " is deficient."), 680, 200, { size: 27, weight: 900, maxW: 560, maxLines: 2 });
          ui.text(T(L, "Bölenler: ", "Divisors: ") + prop(pick).join(" + ") + " = " + s, 680, 280, { size: 22, maxW: 560, maxLines: 3, color: MUTED });
        } else {
          const m = 2 ** p - 1, pr = isPrime(m), perf = 2 ** (p - 1) * m;
          ui.stepper(36, 186, "p", p, () => { p = Math.max(2, p - 1); }, () => { p = Math.min(13, p + 1); if (p === 11) env.award(); }, { w: 380, color: col });
          ui.rect(36, 320, 560, 440, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
          ui.text(`2${sup(p)} − 1 = ${nf(m, L)}`, 56, 342, { size: 34, weight: 900 });
          let f = ""; if (!pr) for (let d = 2; d * d <= m; d++) if (m % d === 0) { f = `${d} × ${m / d}`; break; }
          ui.text(pr ? T(L, "asal ✔", "prime ✔") : T(L, "asal değil: ", "not prime: ") + f, 56, 400, { size: 30, weight: 900, color: pr ? "#1d7a6e" : "#C0392B" });
          ui.text(pr ? `2${sup(p - 1)} · ${nf(m, L)} = ${nf(perf, L)}` : T(L, "Makine durdu: mükemmel sayı çıkmaz.", "The machine stops: no perfect number."), 56, 470, { size: 30, weight: 900, maxW: 520 });
          if (pr) ui.text(T(L, "mükemmel sayı ✔", "perfect number ✔"), 56, 530, { size: 26, weight: 800, color: "#1d7a6e" });
          if (!isPrime(p)) ui.text(T(L, "İpucu: p asal değilse 2ᵖ − 1 de asal olamaz.", "Hint: if p is not prime, 2ᵖ − 1 cannot be prime either."), 56, 600, { size: 23, maxW: 520, color: MUTED });
          if (p === 11) ui.text(T(L, "Tuzak! p = 11 asal ama 2047 = 23 × 89. Bunu 1536'da Regius gösterdi.", "Trap! p = 11 is prime but 2047 = 23 × 89. Regius showed this in 1536."), 56, 650, { size: 23, maxW: 520, maxLines: 3, weight: 800, color: "#C0392B" });
          const rx = 630, rw = 614; ui.rect(rx, 186, rw, 586, { fill: "#EFE7FA", r: 18 });
          ui.text(T(L, "Öklid (Elemanlar, IX. kitap): 2ᵖ − 1 asal ise 2ᵖ⁻¹ · (2ᵖ − 1) mükemmeldir.\n\nNikomakhos'un iddiaları (MS 100 dolayları): mükemmel sayılar sırayla 6 ve 8 ile biter; her basamak aralığında bir tane vardır. Beşinci mükemmel sayı 33\u202F550\u202F336 (8 basamaklı) ikinci iddiayı çürütür. Altıncısı 8\u202F589\u202F869\u202F056 de 6 ile biter; 'sırayla 6 ve 8' iddiası da çöker.\n\nTek mükemmel sayı var mı? Bilgisayarlar çok büyük sınırlara kadar taradı, bulamadı. Ama tarama kanıt değildir: soru bugün açık.", "Euclid (Elements, Book IX): if 2ᵖ − 1 is prime, then 2ᵖ⁻¹ · (2ᵖ − 1) is perfect.\n\nNicomachus' claims (around AD 100): perfect numbers end alternately in 6 and 8; there is one in each range of digits. The fifth perfect number, 33,550,336 (8 digits), breaks the second claim. The sixth, 8,589,869,056, also ends in 6, so the first claim fails too.\n\nIs there an odd perfect number? Computers searched up to huge limits and found none. But a search is not a proof: the question is still open."), rx + 20, 206, { size: 23, maxW: rw - 40, maxLines: 22 });
        }
      }
    };
  },

  // ───────── Horus'un Gözü ve Mısır kesirleri ─────────
  horus(S, env) {
    const PARTS = [[2, "#E76F51"], [4, "#2A9D8F"], [8, "#8E6CC7"], [16, "#E9C46A"], [32, "#457B9D"], [64, "#B5838D"]];
    let on = new Set(), mode = "eye", a = 4, b = 5;
    const greedy = (p, q) => { const out = []; let k = 0; while (p > 0 && k++ < 8) { const d = Math.ceil(q / p); out.push(d); p = p * d - q; q = q * d; const g = gcdF(p, q); p /= g; q /= g; } return out; };
    const gcdF = (x, y) => (y ? gcdF(y, x % y) : x);
    return {
      demo() { mode = "eye"; on = new Set([2, 4, 8, 16, 32, 64]); env.redraw(); },
      draw(ui) {
        const L = env.lang(), col = env.color, ctx = ui.c;
        tabs(ui, [["eye", T(L, "👁 Horus'un Gözü", "👁 Eye of Horus")], ["greedy", T(L, "📜 Mısır kesri yaz", "📜 Write an Egyptian fraction")]], mode, k => { mode = k; }, col);
        if (mode === "eye") {
          const ox = 70, oy = 230, sc = 1.15; ctx.save(); ctx.translate(ox, oy); ctx.scale(sc, sc); ctx.lineCap = "round"; ctx.lineJoin = "round";
          const part = (d, draw, bx, by, bw, bh) => { const c = PARTS.find(x => x[0] === d)[1], act = on.has(d); ctx.strokeStyle = act ? c : "#CFC6D9"; ctx.fillStyle = act ? c : "#EDE8F2"; draw(); ui.text("1/" + d, (bx + bw / 2), by - 4, { size: 18, align: "center", weight: 900, color: act ? INK : MUTED }); };
          // özgün, sade çizim: göz ve işaretleri
          part(8, () => { ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(40, 60); ctx.quadraticCurveTo(210, 0, 400, 50); ctx.stroke(); }, 160, 6, 120, 40);
          part(16, () => { ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(60, 150); ctx.quadraticCurveTo(110, 100, 180, 120); ctx.stroke(); }, 60, 96, 120, 50);
          part(4, () => { ctx.beginPath(); ctx.arc(230, 140, 46, 0, Math.PI * 2); ctx.fill(); }, 184, 86, 92, 100);
          part(2, () => { ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(280, 120); ctx.quadraticCurveTo(360, 110, 420, 150); ctx.stroke(); }, 290, 100, 120, 50);
          part(64, () => { ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(220, 200); ctx.lineTo(200, 330); ctx.stroke(); }, 170, 210, 80, 120);
          part(32, () => { ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(270, 195); ctx.quadraticCurveTo(320, 300, 380, 260); ctx.quadraticCurveTo(400, 230, 370, 220); ctx.stroke(); }, 270, 200, 130, 100);
          ctx.restore();
          const box = (d, x, y, w, h) => ui.hit(ox + x * sc, oy + y * sc, w * sc, h * sc, () => { on.has(d) ? on.delete(d) : on.add(d); if (on.size === 6) env.award(); });
          box(8, 40, 0, 370, 60); box(16, 40, 90, 140, 70); box(4, 180, 90, 100, 100); box(2, 280, 100, 150, 70); box(64, 170, 195, 70, 150); box(32, 260, 190, 150, 120);
          ui.text(T(L, "Gözün parçalarına dokun.", "Tap the parts of the eye."), 70, 640, { size: 22, color: MUTED });
          const num = [...on].reduce((s, d) => s + 64 / d, 0);
          ui.text(`${T(L, "Toplam", "Sum")} = ${[...on].sort((x, y) => x - y).map(d => "1/" + d).join(" + ") || "0"} = ${num}/64`, 70, 680, { size: 24, weight: 900, maxW: 560, maxLines: 2 });
          const rx = 700, rw = 470, cw = 52; let k = 0;
          for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const i = r * 8 + c; let fill = "#fff", acc = 0; for (const [d, cc] of PARTS) { if (!on.has(d)) { acc += 64 / d; continue; } if (i >= acc && i < acc + 64 / d) fill = cc; acc += 64 / d; } ui.rect(rx + c * (cw + 6), 190 + r * (cw + 6), cw, cw, { fill: i === 63 ? "#fff" : fill, stroke: i === 63 ? "#C0392B" : "#E6DCCB", lw: i === 63 ? 3 : 1.5, r: 6 }); k++; }
          ui.text(num === 63 ? T(L, "63/64! Bir bütün için 1/64 eksik.", "63/64! One sixty-fourth short of a whole.") : T(L, "64 küçük kare = 1 bütün", "64 small squares = 1 whole"), rx, 190 + 8 * (cw + 6) + 10, { size: 25, weight: 900, color: num === 63 ? "#C0392B" : INK, maxW: rw });
        } else {
          ui.stepper(36, 186, T(L, "Pay", "Numerator"), a, () => { a = Math.max(1, a - 1); }, () => { a = Math.min(b - 1, a + 1); }, { w: 300, color: col });
          ui.stepper(36, 306, T(L, "Payda", "Denominator"), b, () => { b = Math.max(a + 1, b - 1); }, () => { b = Math.min(20, b + 1); }, { w: 300, color: col });
          [[3, 4], [2, 5], [4, 5], [5, 8], [7, 12]].forEach(([p, q], i) => chip(ui, 36 + (i % 3) * 102, 430 + Math.floor(i / 3) * 60, 94, 50, `${p}/${q}`, () => { a = p; b = q; }, a === p && b === q, col));
          const G = greedy(a, b);
          ui.rect(36, 560, 560, 210, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
          ui.text(`${a}/${b} = ` + G.map(d => "1/" + d).join(" + "), 56, 580, { size: 32, weight: 900, maxW: 520, maxLines: 2 });
          ui.text(T(L, "Açgözlü yöntem (Fibonacci, 1202): her adımda kalana sığan en büyük birim kesri al.", "Greedy method (Fibonacci, 1202): at each step take the largest unit fraction that fits."), 56, 680, { size: 21, color: MUTED, maxW: 520, maxLines: 3 });
          const rx = 640, rw = 604, bar = 70; let rem = a / b, x = rx; ui.text(T(L, "Bütün", "Whole"), rx, 190, { size: 22, weight: 900 });
          ui.rect(rx, 224, rw, bar, { fill: "#fff", stroke: INK, lw: 2, r: 8 }); ui.rect(rx, 224, rw * a / b, bar, { fill: "#E9C46A", r: 8 });
          G.forEach((d, i) => { const w = rw / d, c = PARTS[i % PARTS.length][1]; ui.rect(x, 330, w - 2, bar, { fill: c, r: 6 }); if (w > 40) ui.text("1/" + d, x + w / 2, 330 + bar / 2, { size: w > 70 ? 22 : 15, align: "center", baseline: "middle", weight: 900, color: "#fff" }); x += w; rem -= 1 / d; });
          ui.text(T(L, "Üstte " + a + "/" + b + ", altta birim kesirler. Uzunlukları aynı mı?", "Top: " + a + "/" + b + ". Bottom: unit fractions. Same length?"), rx, 420, { size: 22, maxW: rw, color: MUTED });
          ui.rect(rx, 470, rw, 300, { fill: "#EFE7FA", r: 16 }); ui.text(T(L, "Rhind Papirüsü (MÖ 1550 dolayları) 2/n kesirlerini birim kesirlerle veren bir tablo içerir: 2/5 = 1/3 + 1/15. Mısır yazımında aynı birim kesir iki kez kullanılmazdı; bu yüzden 1/5 + 1/5 yazılmaz.\n\nGözden kaçan: 1/2 + 1/3 ≠ 2/5. Kesirler toplanırken paylar ve paydalar ayrı ayrı toplanmaz.", "The Rhind Papyrus (about 1550 BC) has a table giving 2/n as unit fractions: 2/5 = 1/3 + 1/15. In Egyptian writing the same unit fraction was not used twice, so 1/5 + 1/5 was not written.\n\nOften missed: 1/2 + 1/3 ≠ 2/5. When adding fractions you do not add numerators and denominators separately."), rx + 18, 486, { size: 22, maxW: rw - 36, maxLines: 12 });
        }
      }
    };
  }
};
