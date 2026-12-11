// Şifre Evi simülatörleri: Sezar çarkı, fener sinyalleri (ikili sayılar), frekans dedektifi, sayı tabanları.
// İhsan Tahiroğlu'nun BİLSEM Kripto-Matematik atölyesi ve BYF-2 çalışmalarından VR duvarına uyarlandı.
import { sfx } from "./sfx.js";
const INK = "#2B2140", MUTED = "#6b5f80";
const T = (L, tr, en) => (L === "tr" ? tr : en);
const AB = "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ", N = AB.length; // Türk alfabesi: 29 harf
const shift = (s, k) => [...s].map(ch => { const i = AB.indexOf(ch); return i < 0 ? ch : AB[((i + k) % N + N) % N]; }).join("");
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export const SIM6 = {
  sezar: { tr: { title: "Sezar Çarkı" }, en: { title: "Caesar Wheel" } },
  fener: { tr: { title: "Fener Sinyalleri: İkili Sayılar" }, en: { title: "Lighthouse Signals: Binary Numbers" } },
  frekans: { tr: { title: "Frekans Dedektifi" }, en: { title: "Frequency Detective" } },
  taban: { tr: { title: "Sayı Tabanları Çarkı" }, en: { title: "Number Bases Wheel" } }
};

export const FACTORY6 = {
  // ───────── Sezar çarkı: anahtar K kadar kaydır (mod 29) ─────────
  sezar(S, env) {
    const MSG = ["BANDIRMA BİLSEM", "MATEMATİK KÖYÜ", "ŞİFRE ÇÖZÜLDÜ"];
    const SECRET = ["KÖPRÜDE BULUŞALIM", "FENERİN ALTINA BAK", "SAAT ÜÇTE LİMANDA", "MAVİ KAPAKLI KİTAP"];
    const st = { k: 3, mi: 0, mode: "sifrele", sec: "", secK: 0, solved: new Set(), auto: -1, at: 0, msg: "", prevK: 0, chg: 0 };
    const newSecret = () => { st.sec = SECRET[Math.floor(Math.random() * SECRET.length)]; st.secK = 1 + Math.floor(Math.random() * (N - 1)); st.k = 0; st.msg = ""; };
    const setK = k => { st.prevK = st.k; st.chg = performance.now(); st.k = ((k % N) + N) % N; sfx("tick"); };
    return {
      demo() { st.mode = "sifrele"; st.auto = -1; setK(3); },
      update(dt) { if (st.auto < 0) return; st.at += dt; if (st.at > 1.8) { st.at = 0; setK(st.k + 1); if (++st.auto >= N - 1) st.auto = -1; env.redraw(); } },
      draw(ui) {
        const L = env.lang(), col = env.color, c = ui.c;
        // çark
        const cx = 300, cy = 428, R1 = 236, R2 = 180, R3 = 124;
        ui.circle(cx, cy, R1, "#3D3B6E"); ui.circle(cx, cy, R2, "#E9E4F7"); ui.circle(cx, cy, R3, "#FFF8EC", "#3D3B6E", 3);
        for (let i = 0; i < N; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / N, s = Math.sin(a), co = Math.cos(a);
          ui.text(AB[i], cx + (R1 + R2) / 2 * co, cy + (R1 + R2) / 2 * s, { size: 23, color: "#fff", align: "center", baseline: "middle", weight: 900 });
          ui.text(AB[(i + st.k) % N], cx + (R2 + R3) / 2 * co, cy + (R2 + R3) / 2 * s, { size: 21, color: i === 0 ? "#E76F51" : INK, align: "center", baseline: "middle", weight: 900 });
          ui.line(cx + R2 * co, cy + R2 * s, cx + R1 * co, cy + R1 * s, "rgba(255,255,255,.25)", 1); }
        ui.text("K = " + st.k, cx, cy - 18, { size: 44, align: "center", baseline: "middle", weight: 900, color: "#3D3B6E" });
        ui.text(T(L, "dış: düz harf · iç: şifreli", "outer: plain · inner: cipher"), cx, cy + 30, { size: 18, align: "center", baseline: "middle", color: MUTED });
        ui.button(40, 120, 120, 64, "◀ −1", () => setK(st.k - 1), { fill: "#3D3B6E", size: 26 });
        ui.button(440, 120, 120, 64, "+1 ▶", () => setK(st.k + 1), { fill: "#3D3B6E", size: 26 });
        // sağ panel
        const rx = 610, rw = 630;
        ui.button(rx, 116, 300, 60, T(L, "Şifrele", "Encrypt"), () => { st.mode = "sifrele"; st.auto = -1; }, { active: st.mode === "sifrele", fill: col, size: 26 });
        ui.button(rx + 320, 116, 310, 60, T(L, "Mesajı çöz", "Crack a message"), () => { st.mode = "coz"; st.auto = -1; newSecret(); }, { active: st.mode === "coz", fill: col, size: 26 });
        if (st.mode === "sifrele") {
          MSG.forEach((m, i) => ui.button(rx + i * 212, 196, 202, 54, m, () => { st.mi = i; }, { active: st.mi === i, fill: "#8C7BA5", size: 18 }));
          ui.text(T(L, "Düz metin", "Plain text"), rx, 272, { size: 22, color: MUTED, weight: 800 });
          ui.text(MSG[st.mi], rx, 302, { size: 40, weight: 900 });
          ui.text(T(L, "Şifreli metin (K = ", "Cipher text (K = ") + st.k + ")", rx, 370, { size: 22, color: MUTED, weight: 800 });
          ui.text(shift(MSG[st.mi], st.k), rx, 400, { size: 40, weight: 900, color: "#E76F51" });
          ui.rect(rx, 474, rw, 150, { fill: "#fff", stroke: "#E6DCCB", r: 16 });
          ui.text(T(L, "Her harfin sıra numarasına K eklenir. 29'u geçerse baştan sayılır (mod 29): Z'den sonra yeniden A gelir.", "Add K to each letter's position. Past 29 we count again from the start (mod 29): after Z comes A."), rx + 18, 490, { size: 22, maxW: rw - 36, maxLines: 3 });
          ui.text(T(L, "şifre no = (harf no + K) mod 29", "cipher no. = (letter no. + K) mod 29"), rx + 18, 574, { size: 24, weight: 900, color: "#3D3B6E" });
          ui.text(T(L, "Harf numaraları: A = 0, B = 1, C = 2, … Z = 28", "Letter numbers: A = 0, B = 1, C = 2, … Z = 28"), rx + 18, 606, { size: 18, weight: 800, color: MUTED });
          ui.text(T(L, "Alıcı aynı K'yı geri sayarak (−K) mesajı açar. K = 0 ya da K = 29 hiçbir şeyi değiştirmez.", "The receiver counts back by K (−K) to open the message. K = 0 or K = 29 changes nothing."), rx, 636, { size: 20, maxW: rw, color: MUTED, maxLines: 2 });
        } else {
          ui.text(T(L, "Yakalanan şifreli mesaj (anahtarı bilmiyoruz):", "Intercepted cipher text (key unknown):"), rx, 196, { size: 22, color: MUTED, weight: 800, maxW: rw });
          ui.text(shift(st.sec, st.secK), rx, 232, { size: 38, weight: 900, color: "#E76F51", maxW: rw });
          ui.text(T(L, "Çarkı çevir: iç halkadaki harfi dış halkada oku. K = ", "Turn the wheel: read the inner letter on the outer ring. K = ") + st.k, rx, 306, { size: 22, color: MUTED, weight: 800, maxW: rw });
          ui.text(shift(shift(st.sec, st.secK), -st.k), rx, 342, { size: 38, weight: 900, color: INK, maxW: rw });
          ui.button(rx, 420, 300, 64, st.auto >= 0 ? T(L, "Deneniyor…", "Trying…") : T(L, "Tüm anahtarları dene", "Try every key"), () => { st.k = 0; st.auto = 0; st.at = 0; }, { fill: "#457B9D", size: 22 });
          ui.button(rx + 320, 420, 310, 64, T(L, "Bu okunuyor!", "This one is readable!"), () => { st.auto = -1; const hit = st.k === st.secK || (st.prevK === st.secK && performance.now() - st.chg < 2500); if (hit) { st.k = st.secK; const isNew = !st.solved.has(st.sec); st.solved.add(st.sec); st.msg = T(L, "Doğru! Anahtar K = ", "Correct! The key is K = ") + st.secK + "." + (isNew ? "" : T(L, " Bu mesajı daha önce çözdün.", " You solved this one before.")); sfx("ok"); if (st.solved.size >= 2) env.award(); } else { st.msg = T(L, "Bu metin anlamlı mı? Çarkı çevirmeye devam et.", "Does that text make sense? Keep turning the wheel."); sfx("no"); } }, { fill: "#2A9D8F", size: 22 });
          if (st.msg) ui.text(st.msg, rx, 500, { size: 22, weight: 900, maxW: rw, maxLines: 2, color: st.msg.startsWith("Doğru") || st.msg.startsWith("Correct") ? "#2A9D8F" : "#B5523B" });
          if (st.solved.size) ui.button(rx + 330, 550, 300, 56, T(L, "Yeni mesaj", "New message"), newSecret, { fill: "#8C7BA5", size: 22 });
          ui.text(T(L, "Yalnızca 28 farklı anahtar var; hepsini denemek (kaba kuvvet yöntemi) birkaç dakika sürer. Bu yüzden bugün önemli sırlar Sezar şifresiyle saklanmaz.", "There are only 28 keys; trying them all (brute force) takes a few minutes. That is why important secrets are not kept with a Caesar cipher today."), rx, 620, { size: 19, maxW: rw, color: MUTED, maxLines: 3 });
        }
        // alt şerit: düz harf → şifreli harf eşlemesi
        const sw = 1200 / N; for (let i = 0; i < N; i++) { const x = 40 + i * sw; ui.rect(x + 1, 700, sw - 2, 40, { fill: "#3D3B6E", r: 6 }); ui.text(AB[i], x + sw / 2, 720, { size: 20, align: "center", baseline: "middle", weight: 900, color: "#fff" });
          ui.rect(x + 1, 744, sw - 2, 40, { fill: "#E9E4F7", r: 6 }); ui.text(AB[(i + st.k) % N], x + sw / 2, 764, { size: 20, align: "center", baseline: "middle", weight: 900, color: INK }); }
      }
    };
  },

  // ───────── Fener sinyalleri: 16-8-4-2-1 lambalarıyla ikili sayılar ─────────
  fener(S, env) {
    const VAL = [16, 8, 4, 2, 1];
    const st = { on: [0, 0, 0, 0, 0], target: 0, ok: 0, done: new Set(), msg: "", mode: "rihtim" };
    const sum = () => st.on.reduce((a, b, i) => a + b * VAL[i], 0);
    const newT = () => { let t; do t = 1 + Math.floor(Math.random() * 31); while (t === st.target); st.target = t; st.on = [0, 0, 0, 0, 0]; st.msg = ""; };
    newT();
    return {
      demo() { st.on = [1, 0, 1, 0, 1]; },
      draw(ui) {
        const L = env.lang(), col = env.color, s = sum();
        // deniz ve fenerler
        ui.rect(30, 116, 760, 400, { fill: "#1D3557", r: 20 }); ui.rect(30, 420, 760, 96, { fill: "#2A6F97", r: 20 });
        VAL.forEach((v, i) => { const x = 110 + i * 150, on = st.on[i];
          ui.rect(x - 34, 250, 68, 170, { fill: "#F1FAEE", r: 10 }); ui.rect(x - 34, 300, 68, 22, { fill: "#E63946", r: 4 }); ui.rect(x - 34, 360, 68, 22, { fill: "#E63946", r: 4 });
          if (on) { ui.c.save(); ui.c.globalAlpha = 0.35; ui.circle(x, 214, 70, "#FFD166"); ui.c.restore(); }
          ui.circle(x, 214, 36, on ? "#FFD166" : "#3A4A63", "#F1FAEE", 4);
          ui.text(v, x, 152, { size: 34, align: "center", baseline: "middle", weight: 900, color: "#F1FAEE" });
          ui.text(on ? "1" : "0", x, 466, { size: 40, align: "center", baseline: "middle", weight: 900, color: "#fff" });
          ui.hit(x - 70, 130, 140, 300, () => { st.on[i] = 1 - st.on[i]; st.msg = ""; sfx(st.on[i] ? "open" : "tick"); }); });
        ui.text(T(L, "Lambaya dokun: yak ya da söndür.", "Tap a lamp to switch it on or off."), 40, 530, { size: 22, color: MUTED });
        ui.text(st.on.join("") + "₂ = " + (st.on.map((b, i) => (b ? VAL[i] : 0)).filter(Boolean).join(" + ") || "0") + (s ? " = " + s : ""), 40, 572, { size: 34, weight: 900 });
        // sağ: görev
        const rx = 820, rw = 420;
        ui.rect(rx, 116, rw, 260, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
        ui.text(T(L, "Kaptan şu rıhtıma yanaşacak:", "The captain will dock at berth:"), rx + 18, 134, { size: 22, color: MUTED, weight: 800, maxW: rw - 36 });
        ui.text(st.target, rx + rw / 2, 214, { size: 78, align: "center", baseline: "middle", weight: 900, color: "#1D3557" });
        ui.text(T(L, "Hangi lambaları yakarsan toplam bu sayı olur?", "Which lamps add up to this number?"), rx + 18, 272, { size: 21, maxW: rw - 36, maxLines: 2 });
        ui.button(rx, 392, 200, 62, T(L, "Sinyali gönder", "Send signal"), () => { if (s === st.target) { st.done.add(st.target); st.ok = st.done.size; st.msg = T(L, "Gemi sinyali aldı: ", "The ship got the signal: ") + st.on.join(""); sfx("ok"); if (st.ok >= 4) env.award(); } else { st.msg = s > st.target ? T(L, "Toplam fazla. Hangi lambayı söndürmeli, hangilerini yakmalısın?", "Too much. Which lamp should go off, and which should go on?") : T(L, "Toplam az. Bir lamba daha yak.", "Too little. Switch another lamp on."); sfx("no"); } }, { fill: "#2A9D8F", size: 22 });
        ui.button(rx + 220, 392, 200, 62, T(L, "Yeni rıhtım", "New berth"), newT, { fill: col, size: 22 });
        if (st.msg) ui.text(st.msg, rx, 472, { size: 23, weight: 900, maxW: rw, color: st.msg.includes("aldı") || st.msg.includes("got") ? "#2A9D8F" : "#B5523B" });
        ui.text(T(L, "Doğru sinyal: ", "Correct signals: ") + st.ok + " / 4", rx, 540, { size: 22, weight: 800, color: MUTED });
        ui.rect(30, 620, 1210, 166, { fill: "#F3EEFB", r: 18 });
        ui.text(T(L, "Soldaki her lamba sağındakinin iki katı değerinde. 5 lamba 0 ile 31 arasındaki her sayıyı tek bir yolla gösterir: 2⁵ = 32 farklı sinyal. Türk alfabesinin 29 harfine 32 sinyal yeter, 4 lamba (16 sinyal) yetmez.",
          "Each lamp is worth twice the one to its right. Five lamps show every number from 0 to 31 in exactly one way: 2⁵ = 32 different signals. 32 signals are enough for the 29 letters of the Turkish alphabet; 4 lamps (16 signals) are not."), 50, 638, { size: 22, maxW: 1170, maxLines: 4 });
      }
    };
  },

  // ───────── Frekans dedektifi: en sık harf A mı? Sezar anahtarını bul ─────────
  frekans(S, env) {
    const PLAIN = ["BANDIRMA LİMANINDA BEKLEYEN GEMİNİN ADI MAVİ YILDIZ KAPTANI YARIN SABAH ERKENDEN YOLA ÇIKACAK",
      "KAPTAN SANDIĞI LİMANDAKİ ESKİ FENERİN ALTINA SAKLADI SANDIĞIN ANAHTARI KÜTÜPHANEDE MAVİ KAPAKLI KİTABIN ARASINDA"];
    const st = { i: 0, k: 0, counted: false, guess: null, tries: 0, solved: new Set(), msg: "" };
    const newCase = i => { st.i = i; st.k = 3 + Math.floor(Math.random() * 24); st.counted = false; st.guess = null; st.tries = 0; st.msg = ""; };
    newCase(0);
    const cipher = () => shift(PLAIN[st.i], st.k);
    const freq = () => { const f = {}; [...cipher()].forEach(ch => { if (AB.includes(ch)) f[ch] = (f[ch] || 0) + 1; }); return Object.entries(f).sort((a, b) => b[1] - a[1]); };
    return {
      demo() { st.counted = true; },
      draw(ui) {
        const L = env.lang(), col = env.color, C = cipher();
        ui.button(40, 116, 280, 54, T(L, "1. vaka: Liman", "Case 1: Harbour"), () => newCase(0), { active: st.i === 0, fill: col, size: 22 });
        ui.button(336, 116, 280, 54, T(L, "2. vaka: Sandık", "Case 2: Chest"), () => newCase(1), { active: st.i === 1, fill: col, size: 22 });
        ui.text(T(L, "Şifreli mesaj (Sezar, anahtar bilinmiyor):", "Cipher text (Caesar, key unknown):"), 40, 190, { size: 21, color: MUTED, weight: 800 });
        ui.text(C, 40, 222, { size: 27, weight: 900, color: "#E76F51", maxW: 1200, maxLines: 3 });
        const dec = st.guess === null ? null : shift(C, -st.guess);
        if (dec) { ui.text(T(L, "Senin çözümün:", "Your decryption:"), 40, 330, { size: 21, color: MUTED, weight: 800 }); ui.text(dec, 40, 360, { size: 27, weight: 900, color: dec === PLAIN[st.i] ? "#2A9D8F" : INK, maxW: 1200, maxLines: 3 }); }
        // sütun grafiği
        const gx = 40, gy = 470, gh = 230;
        if (!st.counted) { ui.button(gx, gy + 60, 360, 70, T(L, "Harfleri say", "Count the letters"), () => { st.counted = true; sfx("open"); }, { fill: "#457B9D", size: 26 }); }
        else { const F = freq().slice(0, 10), mx = F[0][1];
          F.forEach(([ch, n], j) => { const x = gx + j * 74, h = gh * n / mx;
            ui.rect(x, gy + gh - h, 60, h, { fill: j === 0 ? "#E76F51" : "#8C7BA5", r: 8 }); ui.text(n, x + 30, gy + gh - h - 22, { size: 18, align: "center", weight: 800 });
            ui.text(ch, x + 30, gy + gh + 22, { size: 28, align: "center", baseline: "middle", weight: 900 });
            ui.hit(x - 6, gy, 72, gh + 50, () => { // bu şifreli harf düz metinde "A" olsun
              st.guess = (AB.indexOf(ch) - AB.indexOf("A") + N) % N; st.tries++;
              if (shift(C, -st.guess) === PLAIN[st.i]) { st.msg = T(L, "Çözüldü! Anahtar K = ", "Solved! The key is K = ") + st.guess + T(L, ". En sık harf gerçekten A imiş.", ". The most frequent letter really was A."); sfx("ok"); st.solved.add(st.i); if (st.solved.size >= 2) env.award(); }
              else { st.msg = T(L, "Metin anlamsız. Bu harf A değilmiş; başka bir uzun sütunu dene.", "The text is nonsense. That letter was not A; try another tall bar."); sfx("no"); } }); });
          ui.text(T(L, "Bir sütuna dokun: “Bu harf aslında A” diye dene.", "Tap a bar: try “this letter is really A”."), gx, gy + gh + 46, { size: 20, color: MUTED }); }
        const rx = 820, rw = 420;
        ui.rect(rx, gy - 10, rw, 316, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
        ui.text(T(L, "Türkçe metinlerde en sık geçen harfler genellikle A ve E'dir. Uzun bir metinde en uzun sütun büyük olasılıkla A'yı gizler.", "In Turkish texts the most frequent letters are usually A and E. In a long text the tallest bar most likely hides A."), rx + 18, gy + 6, { size: 21, maxW: rw - 36, maxLines: 5 });
        if (st.msg) ui.text(st.msg, rx + 18, gy + 150, { size: 21, weight: 900, maxW: rw - 36, maxLines: 4, color: st.solved.has(st.i) ? "#2A9D8F" : "#B5523B" });
      }
    };
  },

  // ───────── Sayı tabanları: basamak değerleri, Horner, ardışık bölme ─────────
  taban(S, env) {
    const BASES = [2, 5, 8, 10, 16], DIG = "0123456789ABCDEF";
    const st = { b: 5, d: [2, 3, 4], tab: "acilim", n: 69, seen: new Set(), tabs: new Set(["acilim"]) };
    const val = () => st.d.reduce((a, x) => a * st.b + x, 0);
    const toB = (v, b) => { const d = []; do { d.unshift(v % b); v = Math.floor(v / b); } while (v > 0); return d; };
    const check = () => { if (st.seen.size >= 3 && st.tabs.size >= 3) env.award(); };
    const setB = b => { const v = val(), nd = toB(v, b); st.b = b; st.warn = nd.length > 5 ? v : 0; st.d = nd.length <= 5 ? nd : st.d.map(x => Math.min(x, b - 1)); st.seen.add(b); check(); sfx("click"); }; // değer korunur, yeni tabanda yazılır
    const sup = k => String(k).split("").map(ch => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+ch]).join("");
    return {
      demo() { setB(2); st.d = [1, 1, 0, 1]; },
      draw(ui) {
        const L = env.lang(), col = env.color, v = val(), b = st.b;
        ui.text(T(L, "Taban:", "Base:"), 40, 130, { size: 24, weight: 900 });
        BASES.forEach((x, i) => ui.button(140 + i * 118, 116, 108, 56, String(x), () => setB(x), { active: b === x, fill: col, size: 28 }));
        ui.text(T(L, "Rakamlar: ", "Digits: ") + "{" + DIG.slice(0, b).split("").join(", ") + "}", 760, 132, { size: 22, color: MUTED, weight: 800, maxW: 480, maxLines: 1 });
        ["acilim", "horner", "bolme"].forEach((k, i) => ui.button(40 + i * 230, 186, 220, 52, [T(L, "Basamak açılımı", "Place values"), T(L, "Horner zinciri", "Horner chain"), T(L, "Ardışık bölme", "Repeated division")][i], () => { st.tab = k; st.tabs.add(k); check(); }, { active: st.tab === k, fill: "#8C7BA5", size: 20 }));
        if (st.tab !== "bolme") {
          // basamak kartları
          const n = st.d.length, cw = 150, x0 = 40;
          st.d.forEach((dg, i) => { const k = n - 1 - i, x = x0 + i * (cw + 14), y = 262;
            ui.rect(x, y, cw, 184, { fill: "#fff", stroke: col, lw: 4, r: 16 });
            ui.button(x + 10, y + 6, cw - 20, 52, "▲", () => { st.d[i] = (dg + 1) % b; st.warn = 0; sfx("tick"); }, { fill: "#457B9D", size: 22, r: 10 });
            ui.text(DIG[dg], x + cw / 2, y + 92, { size: 50, align: "center", baseline: "middle", weight: 900 });
            ui.button(x + 10, y + 126, cw - 20, 52, "▼", () => { st.d[i] = (dg - 1 + b) % b; st.warn = 0; sfx("tick"); }, { fill: "#457B9D", size: 22, r: 10 });
            ui.text(b + sup(k) + " = " + Math.pow(b, k), x + cw / 2, y + 206, { size: 20, align: "center", weight: 800, color: MUTED }); });
          const bx = x0 + n * (cw + 14);
          if (n < 5) ui.button(bx, 290, 60, 54, "+", () => { st.d.unshift(1); }, { fill: col, size: 30 });
          if (n > 1) ui.button(bx, 360, 60, 54, "−", () => { st.d.shift(); if (!st.d.length) st.d = [0]; }, { fill: col, size: 30 });
          if (st.warn) ui.text(T(L, st.warn + " sayısı " + b + " tabanında 5 basamağa sığmıyor (" + toB(st.warn, b).map(x => DIG[x]).join("") + "). Kartlar yeni bir sayı gösteriyor.", st.warn + " needs more than 5 digits in base " + b + " (" + toB(st.warn, b).map(x => DIG[x]).join("") + "). The cards now show a new number."), bx + 80, 300, { size: 19, weight: 800, color: "#B5523B", maxW: 1240 - bx - 80, maxLines: 6 });
          const word = "(" + st.d.map(x => DIG[x]).join("") + ")" + T(L, " taban ", " base ") + b;
          ui.text(word + " = " + v + T(L, " (onluk)", " (decimal)"), 40, 500, { size: 32, weight: 900 });
          if (st.tab === "acilim") ui.text(st.d.map((x, i) => DIG[x] + "·" + b + sup(n - 1 - i)).join(" + ") + " = " + st.d.map((x, i) => x * Math.pow(b, n - 1 - i)).join(" + ") + " = " + v, 40, 548, { size: 24, weight: 800, color: "#3D3B6E", maxW: 1200, maxLines: 2 });
          else { let acc = 0; const parts = st.d.map((x, i) => { const prev = acc; acc = i ? acc * b + x : x; return i ? "(" + prev + "×" + b + " + " + x + ") = " + acc : String(x); });
            ui.text(T(L, "Soldan başla: çarp, sonra ekle.", "Start from the left: multiply, then add."), 40, 548, { size: 22, color: MUTED, weight: 800 });
            ui.text(parts.join("  →  "), 40, 584, { size: 24, weight: 800, color: "#3D3B6E", maxW: 1200, maxLines: 2 }); }
        } else {
          ui.stepper(40, 256, T(L, "Onluk sayı", "Decimal number"), st.n, () => { st.n = Math.max(1, st.n - 1); }, () => { st.n = Math.min(999, st.n + 1); }, { w: 360, color: col });
          ui.button(420, 292, 90, 70, "−10", () => { st.n = Math.max(1, st.n - 10); }, { fill: col, size: 24 }); ui.button(520, 292, 90, 70, "+10", () => { st.n = Math.min(999, st.n + 10); }, { fill: col, size: 24 });
          let m = st.n; const rem = [], EK = { 2: "'ye", 5: "'e", 8: "'e", 10: "'a", 16: "'ya" };
          ui.text(T(L, b + EK[b] + " böl, kalanı yaz; bölüm 0 olana kadar sürdür:", "Divide by " + b + ", write the remainder; continue until the quotient is 0:"), 40, 384, { size: 21, color: MUTED, weight: 800 });
          const nrow = toB(st.n, b).length, dy = Math.min(38, 232 / nrow), fs = dy < 30 ? 19 : 23; let row = 0; while (m > 0) { const q = Math.floor(m / b), r = m % b, cx = 60, y = 420 + row * dy; rem.push(r);
            ui.text(`${m} ÷ ${b} = ${q}`, cx, y, { size: fs, weight: 800 }); ui.text(T(L, "kalan ", "remainder ") + DIG[r], cx + 270, y, { size: fs, weight: 900, color: "#E76F51" }); m = q; row++; }
          ui.text("↑", 470, 420 + Math.max(0, row - 1) * dy / 2, { size: 30, weight: 900, color: "#E76F51" });
          ui.text(T(L, "Kalanları aşağıdan yukarı oku: ", "Read the remainders from bottom to top: ") + "(" + rem.slice().reverse().map(r => DIG[r]).join("") + ")" + T(L, " taban ", " base ") + b, 640, 256, { size: 26, weight: 900, maxW: 600, color: "#3D3B6E" });
        }
        ui.rect(40, 660, 1200, 124, { fill: "#F3EEFB", r: 18 });
        ui.text(T(L, "Her basamak tabanın bir kuvvetidir. Bilgisayar 2 tabanını (yalnızca 0 ve 1) kullanır; 16 tabanında 10'dan 15'e kadar olan rakamlar A, B, C, D, E, F harfleriyle yazılır.",
          "Each place is a power of the base. Computers use base 2 (only 0 and 1); in base 16 the digits from 10 to 15 are written A, B, C, D, E, F."), 60, 676, { size: 21, maxW: 1160, maxLines: 3 });
      }
    };
  }
};
