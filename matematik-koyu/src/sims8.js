// Kesirler, Ölçme, Şekiller ve Doğal Sayılar evleri için yeni VR duvar simülatörleri:
// Kesirden ondalığa (Elanur ve Hasan), kesirlerle çarpma (alan modeli), birim merdiveni (tavşan), paralel doğrular ve kesen (geometri tahtası),
// eski çarpma yöntemleri (kafes, Rus köylü, çizgilerle). İhsan Tahiroğlu'nun ders materyallerinden ve BİLSEM Destek-2 / BYF-1 çalışmalarından uyarlandı.
import { sfx } from "./sfx.js";
const INK = "#2B2140", MUTED = "#6b5f80", OK = "#2A9D8F", BAD = "#B5523B";
const T = (L, tr, en) => (L === "tr" ? tr : en);
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const dec = (s, L) => (L === "tr" ? s.replace(".", ",") : s);
const tabs = (ui, items, cur, set, color, y = 112) => { const w = (1208 - (items.length - 1) * 10) / items.length; items.forEach(([k, lab], i) => ui.button(36 + i * (w + 10), y, w, 54, lab, () => set(k), { active: cur === k, fill: color, size: 22 })); };
// kesrin ondalık açılımı: uzun bölme ile basamaklar ve (varsa) devreden kısım
function longDiv(a, b, max = 12) {
  const ip = Math.floor(a / b); let r = a % b; const digs = [], seen = new Map(), steps = [];
  while (r && digs.length < max) { if (seen.has(r)) return { ip, digs, rep: seen.get(r), steps }; seen.set(r, digs.length); const n = r * 10, q = Math.floor(n / b); steps.push([n, q, n - q * b]); digs.push(q); r = n - q * b; }
  return { ip, digs, rep: r ? -1 : null, steps }; // rep: devrin başladığı basamak; -1 = gösterilenden uzun
}
const decStr = (o, L) => { const c = L === "tr" ? "," : "."; if (!o.digs.length) return String(o.ip); if (o.rep === null) return o.ip + c + o.digs.join(""); if (o.rep >= 0) return o.ip + c + o.digs.slice(0, o.rep).join("") + "(" + o.digs.slice(o.rep).join("") + ")"; return o.ip + c + o.digs.join("") + "…"; };

export const SIM8 = {
  ondalik: { tr: { title: "Kesirden Ondalığa: Elanur ve Hasan" }, en: { title: "Fractions to Decimals: Elanur and Hasan" } },
  kesircarp: { tr: { title: "Kesirlerle Çarpma: Alan Modeli" }, en: { title: "Multiplying Fractions: Area Model" } },
  birim: { tr: { title: "Tavşanla Birim Merdiveni" }, en: { title: "Unit Ladder with the Rabbit" } },
  paralel: { tr: { title: "Paralel Doğrular ve Kesen" }, en: { title: "Parallel Lines and a Transversal" } },
  eskicarpma: { tr: { title: "Eski Çarpma Yöntemleri" }, en: { title: "Old Multiplication Methods" } }
};

export const FACTORY8 = {
  // ───────── Kesirden ondalığa: genişletme (Elanur) ve bölme (Hasan) ─────────
  ondalik(S, env) {
    const EX = [[7, 5], [1, 2], [3, 4], [2, 5], [4, 20], [3, 8], [1, 3], [5, 6]];
    const st = { a: 7, b: 5, tab: "elanur", used: new Set(["elanur"]), right: new Set(), kinds: new Set(), qmsg: "" };
    const mark = () => { st.qmsg = ""; };
    const ends = () => { const g = gcd(st.a, st.b) || 1; let q = st.b / g; while (q % 2 === 0) q /= 2; while (q % 5 === 0) q /= 5; return st.a === 0 || q === 1; };
    const answer = yes => { const ok = yes === ends(); st.qmsg = ok ? "ok" : "bad"; sfx(ok ? "ok" : "no"); if (ok) { st.right.add(st.a + "/" + st.b); st.kinds.add(yes); if (st.right.size >= 3 && st.kinds.size >= 2 && st.used.size >= 2) env.award(); } };
    return {
      demo() { st.a = 3; st.b = 4; },
      draw(ui) {
        const L = env.lang(), col = env.color, { a, b } = st;
        tabs(ui, [["elanur", T(L, "Elanur'un yolu: paydayı genişlet", "Elanur's way: expand the denominator")], ["hasan", T(L, "Hasan'ın yolu: payı paydaya böl", "Hasan's way: divide")]], st.tab, k => { st.tab = k; st.used.add(k); }, col);
        // kesir seçimi
        EX.forEach(([p, q], i) => ui.button(36 + i * 76, 184, 68, 54, p + "/" + q, () => { st.a = p; st.b = q; mark(); sfx("tick"); }, { active: st.a === p && st.b === q, fill: "#8C7BA5", size: 20 }));
        ui.text(T(L, "Pay", "Numerator"), 660, 186, { size: 18, color: MUTED, weight: 800 }); ui.button(656, 204, 56, 54, "−", () => { st.a = Math.max(0, st.a - 1); mark(); }, { fill: col, size: 26 }); ui.text(a, 742, 231, { size: 28, align: "center", baseline: "middle", weight: 900 }); ui.button(772, 204, 56, 54, "+", () => { st.a = Math.min(50, st.a + 1); mark(); }, { fill: col, size: 26 });
        ui.text(T(L, "Payda", "Denominator"), 850, 186, { size: 18, color: MUTED, weight: 800 }); ui.button(846, 204, 56, 54, "−", () => { st.b = Math.max(1, st.b - 1); mark(); }, { fill: col, size: 26 }); ui.text(b, 932, 231, { size: 28, align: "center", baseline: "middle", weight: 900 }); ui.button(962, 204, 56, 54, "+", () => { st.b = Math.min(50, st.b + 1); mark(); }, { fill: col, size: 26 });
        // büyük kesir ve model
        const fx = 120; ui.text(a, fx, 330, { size: 72, align: "center", baseline: "middle", weight: 900 }); ui.line(fx - 60, 378, fx + 60, 378, INK, 6); ui.text(b, fx, 430, { size: 72, align: "center", baseline: "middle", weight: 900 });
        const whole = Math.floor(a / b), rest = a % b; let mx = 230; const bw = 300, bh = 46;
        for (let k = 0; k <= Math.min(whole, 2); k++) { const fill = k < whole ? b : rest; if (k === whole && !rest) break; for (let i = 0; i < b; i++) ui.rect(mx + i * bw / b, 300 + k * 60, bw / b - 2, bh, { fill: i < fill ? "#E9C46A" : "#F3EEFB", stroke: "#C9B28A", lw: 1, r: 4 }); }
        ui.text(T(L, "Her şerit bir bütün", "Each strip is one whole") + (whole > 3 || (whole === 3 && rest) ? T(L, " (toplam " + whole + " bütün" + (rest ? " ve " + rest + "/" + b : "") + ")", " (" + whole + " wholes" + (rest ? " and " + rest + "/" + b : "") + " in all)") : ""), mx, 300 + Math.min(whole + (rest ? 1 : 0), 3) * 60 + 4, { size: 18, color: MUTED, maxW: 340, maxLines: 2 });
        const D = longDiv(a, b), rx = 600, rw = 640;
        ui.rect(rx, 280, rw, 380, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
        if (st.tab === "elanur") {
          const g = gcd(a, b) || 1, a2 = a / g, b2 = b / g; let k = 0, P = 0, n = 0; for (let e = 1, p = 10; e <= 6; e++, p *= 10) if (p % b2 === 0) { k = p / b2; P = p; n = e; break; }
          ui.text(T(L, "Elanur: \"Önce sadeleştiririm, sonra paydayı 10, 100, 1000… yapacak sayıyı bulurum.\"", "Elanur: \"I simplify first, then find the number that makes the denominator 10, 100, 1000…\""), rx + 20, 298, { size: 21, weight: 800, maxW: rw - 40, maxLines: 2, color: "#7B2CBF" });
          let y = 372; if (g > 1 && a) { ui.text(T(L, "Sadeleştir: ", "Simplify: ") + `${a}/${b} = ${a2}/${b2}`, rx + 20, y, { size: 26, weight: 900 }); y += 46; }
          if (a === 0) ui.text(T(L, "Pay 0 olduğu için kesir 0'a eşittir.", "With numerator 0 the fraction equals 0."), rx + 20, y, { size: 26, weight: 900, color: OK, maxW: rw - 40 });
          else if (b2 === 1) ui.text(T(L, `Payda 1 oldu: ${a}/${b} = ${a2}, bir doğal sayı.`, `The denominator became 1: ${a}/${b} = ${a2}, a whole number.`), rx + 20, y, { size: 28, weight: 900, color: OK, maxW: rw - 40 });
          else if (k) { const N = a2 * k, ip = Math.floor(N / P), fr = String(N % P).padStart(n, "0"), fixed = ip + (L === "tr" ? "," : ".") + fr, short = decStr(D, L);
            ui.text(`${b2} × ${k} = ${P}`, rx + 20, y, { size: 28, weight: 900 });
            ui.text(`${a2}/${b2} = (${a2} × ${k})/(${b2} × ${k}) = ${N}/${P}`, rx + 20, y + 46, { size: 26, weight: 900, color: "#3D3B6E", maxW: rw - 40 });
            ui.text("= " + fixed + (short !== fixed ? " = " + short : ""), rx + 20, y + 96, { size: 38, weight: 900, color: OK });
            ui.text(T(L, `Payda 10'un ${n}. kuvveti (${P}): virgülden sonra ${n} basamak yazılır.`, `The denominator is 10 to the power ${n} (${P}): ${n} digit${n > 1 ? "s" : ""} after the decimal point.`), rx + 20, y + 156, { size: 20, color: MUTED, maxW: rw - 40, maxLines: 2 }); }
          else { ui.text(T(L, `${b2} sayısını hangi doğal sayıyla çarparsan çarp 10, 100, 1000… elde edemezsin.`, `No whole number times ${b2} gives 10, 100, 1000…`), rx + 20, y, { size: 23, weight: 900, color: BAD, maxW: rw - 40, maxLines: 2 });
            ui.text(T(L, `Sadeleşmiş payda ${b2}'de 2 ve 5'ten başka bir asal çarpan var. Bu kesrin ondalık gösterimi sonsuza kadar sürer ve devreder. Hasan'ın yolunu dene.`, `The simplified denominator ${b2} has a prime factor other than 2 and 5. This fraction's decimal goes on forever and repeats. Try Hasan's way.`), rx + 20, y + 70, { size: 21, maxW: rw - 40, maxLines: 5 }); }
        } else {
          ui.text(T(L, `Hasan: "Payı paydaya bölerim: ${a} ÷ ${b}. Kalan 0 olana ya da tekrar edene kadar sürdürürüm."`, `Hasan: "I divide the numerator by the denominator: ${a} ÷ ${b}, until the remainder is 0 or repeats."`), rx + 20, 298, { size: 21, weight: 800, maxW: rw - 40, maxLines: 2, color: "#2F6690" });
          ui.text(`${a} ÷ ${b} = ${D.ip}` + T(L, ", kalan ", ", remainder ") + (a % b), rx + 20, 360, { size: 24, weight: 900 });
          D.steps.slice(0, 8).forEach(([n, q, r], i) => ui.text(`${n} ÷ ${b} = ${q}` + T(L, ", kalan ", ", rem. ") + r, rx + 20 + (i >= 4 ? 310 : 0), 398 + (i % 4) * 30, { size: 20, weight: 800, color: MUTED })); if (D.steps.length > 8) ui.text("…", rx + 330, 488, { size: 20, color: MUTED });
          ui.text("= " + decStr(D, L), rx + 20, 520, { size: 40, weight: 900, color: OK });
          if (D.rep === -1) ui.text(T(L, "Devreden kısım burada gösterilemeyecek kadar uzun; bölme sonsuza kadar sürer.", "The repeating block is too long to show here; the division never ends."), rx + 20, 580, { size: 19, maxW: rw - 40, maxLines: 3, color: MUTED });
          else if (D.rep !== null) ui.text(T(L, "Parantez içindeki basamaklar sonsuza kadar tekrar eder (devirli ondalık gösterim). Defterde parantez yerine rakamların üstüne çizgi çizilir.", "The digits in brackets repeat forever (a repeating decimal). In class a bar is drawn over them instead of brackets."), rx + 20, 580, { size: 19, maxW: rw - 40, maxLines: 3, color: MUTED });
        }
        ui.text(T(L, "Soru: Bu kesrin ondalık gösterimi biter mi, devreder mi?", "Question: does this fraction's decimal end or repeat?"), 40, 560, { size: 20, weight: 900, maxW: 540, maxLines: 2 });
        ui.button(40, 618, 200, 56, T(L, "Biter", "Ends"), () => answer(true), { fill: "#457B9D", size: 22 }); ui.button(256, 618, 200, 56, T(L, "Devreder", "Repeats"), () => answer(false), { fill: "#E76F51", size: 22 });
        if (st.qmsg) ui.text(st.qmsg === "ok" ? T(L, "Doğru!", "Right!") : T(L, "Paydayı sadeleştir, asal çarpanlarına bak.", "Simplify, then look at the prime factors."), 470, 630, { size: 19, weight: 900, maxW: 120, maxLines: 3, color: st.qmsg === "ok" ? OK : BAD });
        ui.rect(36, 690, 1208, 90, { fill: "#F3EEFB", r: 18 });
        ui.text(T(L, "Paydası 10'un bir kuvvetine genişletilebilen kesirlerde iki yol aynı sonuca varır. Sadeleşmiş paydada 2 ve 5'ten başka asal çarpan varsa ondalık gösterim devreder.", "When the denominator can be expanded to a power of ten, both ways agree. Any prime factor other than 2 and 5 in the simplified denominator makes the decimal repeat."), 56, 704, { size: 20, maxW: 1170, maxLines: 3 });
      }
    };
  },

  // ───────── Kesirlerle çarpma: alan modeli ─────────
  kesircarp(S, env) {
    const st = { a: 2, b: 3, c: 3, d: 4, seen: new Set(), pick: null };
    const note = () => { st.pick = null; };
    const step = (k, dv) => { const lim = { a: st.b, b: 8, c: st.d, d: 8 }; st[k] = Math.max(1, Math.min(lim[k], st[k] + dv)); if (st.a > st.b) st.a = st.b; if (st.c > st.d) st.c = st.d; note(); sfx("tick"); };
    return {
      demo() { st.a = 1; st.b = 2; st.c = 1; st.d = 2; },
      draw(ui) {
        const L = env.lang(), col = env.color, { a, b, c, d } = st;
        const ctl = (x, k, lab, fill) => { ui.text(lab, x, 116, { size: 18, color: MUTED, weight: 800 }); ui.button(x, 140, 52, 50, "−", () => step(k, -1), { fill, size: 26 }); ui.text(st[k], x + 80, 165, { size: 30, align: "center", baseline: "middle", weight: 900 }); ui.button(x + 108, 140, 52, 50, "+", () => step(k, 1), { fill, size: 26 }); };
        ctl(40, "a", T(L, "1. kesrin payı", "1st numerator"), "#E76F51"); ctl(230, "b", T(L, "1. kesrin paydası", "1st denominator"), "#E76F51");
        ctl(450, "c", T(L, "2. kesrin payı", "2nd numerator"), "#457B9D"); ctl(640, "d", T(L, "2. kesrin paydası", "2nd denominator"), "#457B9D");
        // birim kare
        const X = 60, Y = 230, W = 440, H = 440;
        ui.rect(X, Y, W, H, { fill: "#fff", stroke: INK, lw: 4, r: 4 });
        for (let i = 0; i < b; i++) for (let j = 0; j < d; j++) { const x = X + i * W / b, y = Y + j * H / d, inA = i < a, inC = j < c;
          ui.rect(x + 1, y + 1, W / b - 2, H / d - 2, { fill: inA && inC ? "#8E5BC1" : inA ? "#F4B5A3" : inC ? "#A9C7E0" : "#FFFFFF", r: 2 }); }
        for (let i = 1; i < b; i++) ui.line(X + i * W / b, Y, X + i * W / b, Y + H, INK, 2);
        for (let j = 1; j < d; j++) ui.line(X, Y + j * H / d, X + W, Y + j * H / d, INK, 2);
        ui.text(`${a}/${b}`, X + (a * W / b) / 2, Y + H + 26, { size: 24, align: "center", weight: 900, color: "#E76F51" });
        ui.text(`${c}/${d}`, X - 30, Y + (c * H / d) / 2, { size: 24, align: "center", baseline: "middle", weight: 900, color: "#457B9D" });
        // açıklama
        const rx = 560, rw = 680, g = gcd(a * c, b * d);
        const red = (p, q) => { const h = gcd(p, q); return q / h === 1 ? String(p / h) : `${p / h}/${q / h}`; }, right = red(a * c, b * d), opts = [...new Set([right, red(a + c, b + d), red(a * c, b + d), red(a + c, b * d)])].slice(0, 3).sort();
        if (st.pick === right) ui.text(`${a}/${b} × ${c}/${d} = ${a * c}/${b * d}` + (right !== `${a * c}/${b * d}` ? " = " + right : ""), rx, 250, { size: 40, weight: 900, color: "#6B2E9E" });
        else { ui.text(`${a}/${b} × ${c}/${d} = ?`, rx, 236, { size: 36, weight: 900, color: "#6B2E9E" }); opts.forEach((o, i) => ui.button(rx + 300 + i * 126, 226, 116, 56, o, () => { st.pick = o; const ok = o === right; sfx(ok ? "ok" : "no"); if (ok) { st.seen.add(`${a}/${b}x${c}/${d}`); if (st.seen.size >= 3) env.award(); } }, { fill: st.pick === o ? BAD : "#8C7BA5", size: 22 })); }
        ui.text(T(L, `Kare ${b * d} eş parçaya bölündü (${b} × ${d}). İki rengin kesiştiği mor bölge ${a * c} parça (${a} × ${c}).`, `The square is cut into ${b * d} equal parts (${b} × ${d}). The purple overlap is ${a * c} parts (${a} × ${c}).`), rx, 320, { size: 23, maxW: rw, maxLines: 3 });
        ui.text(T(L, "Pay ile pay, payda ile payda çarpılır.", "Multiply numerator by numerator and denominator by denominator."), rx, 420, { size: 24, weight: 900, color: "#3D3B6E", maxW: rw });
        ui.text(T(L, `${c}/${d} ile çarpmak, ${a}/${b} kesrinin ${c}/${d} kadarını almak demektir: turuncu bölgenin içinden ${c}/${d} kadarı mor oldu.`, `Multiplying by ${c}/${d} means taking ${c}/${d} of ${a}/${b}: ${c}/${d} of the orange part turned purple.`), rx, 470, { size: 21, maxW: rw, maxLines: 3, color: MUTED });
        if (a < b || c < d) { ui.rect(rx, 580, rw, 100, { fill: "#F3EEFB", r: 16 });
        ui.text(T(L, "1'den küçük bir kesirle çarpınca sonuç küçülür: bir şeyin bir parçasını alıyoruz.", "Multiplying by a fraction smaller than one makes the result smaller: we take part of something."), rx + 16, 596, { size: 21, maxW: rw - 32, maxLines: 3 }); }
        ui.text(T(L, "Doğru bulunan çarpım: ", "Products found: ") + Math.min(st.seen.size, 3) + " / 3", 40, 740, { size: 21, weight: 800, color: MUTED });
      }
    };
  },

  // ───────── Tavşanla birim merdiveni: uzunluk (×10) ve alan (×100) ─────────
  birim(S, env) {
    const U = ["km", "hm", "dam", "m", "dm", "cm", "mm"];
    const st = { mode: "uz", i: 3, n: 35, e: -1, task: null, ok: 0, msg: "", done: new Set() };
    // değer = n × 10^e (n tam sayı): kayan nokta hatası olmadan virgülü kaydırırız
    const fmtV = (n, e, L) => { let s = String(Math.abs(n)); if (e >= 0) s = s + "0".repeat(e); else { while (s.length <= -e) s = "0" + s; s = s.slice(0, s.length + e) + (L === "tr" ? "," : ".") + s.slice(s.length + e); s = s.replace(/0+$/, "").replace(/[,.]$/, ""); }
      const [ip, fp] = s.split(/[,.]/); const g = ip.replace(/\B(?=(\d{3})+(?!\d))/g, L === "tr" ? "." : ","); return (n < 0 ? "−" : "") + g + (fp ? (L === "tr" ? "," : ".") + fp : ""); };
    const k = () => (st.mode === "uz" ? 1 : 2); // basamak başına 10 ya da 100
    const newTask = () => { const from = 1 + Math.floor(Math.random() * 5), to = Math.max(0, Math.min(6, from + (Math.random() < 0.5 ? -1 : 1) * (1 + Math.floor(Math.random() * 2)))), n = [35, 7, 125, 48, 6, 250][Math.floor(Math.random() * 6)], e = n % 5 === 0 && n > 10 ? -1 : 0;
      const ans = [n, e + (to - from) * k()]; const wrong = [[n, e + (to - from) * k() + 1], [n, e - (to - from) * k()]]; const opts = [ans, ...wrong].sort(() => Math.random() - 0.5); st.task = { from, to, n, e, ans, opts }; st.msg = ""; };
    newTask();
    const move = d => { const ni = st.i + d; if (ni < 0 || ni > 6) { sfx("no"); return; } st.i = ni; st.e += d * k(); sfx("step"); };
    return {
      demo() { st.mode = "uz"; },
      draw(ui) {
        const L = env.lang(), col = env.color, sq = st.mode === "uz" ? "" : "²";
        tabs(ui, [["uz", T(L, "Uzunluk: her basamak ×10", "Length: each step ×10")], ["alan", T(L, "Alan: her basamak ×100", "Area: each step ×100")]], st.mode, m => { if (m !== st.mode) { st.mode = m; st.i = 3; st.n = 35; st.e = -1; newTask(); } }, col);
        // merdiven
        const x0 = 40, y0 = 250, sw = 104, sh = 54;
        U.forEach((u, j) => { const x = x0 + j * sw, y = y0 + j * sh; ui.rect(x, y, sw - 4, 628 - y, { fill: j === st.i ? "#FFE5A3" : j % 2 ? "#E0C3FC" : "#D7C3EA", stroke: "#7B2CBF", lw: 2, r: 6 }); ui.text(u + sq, x + sw / 2 - 2, y + 26, { size: 24, align: "center", baseline: "middle", weight: 900 }); });
        const rx = x0 + st.i * sw + sw / 2, ry = y0 + st.i * sh - 26; // tavşan
        ui.circle(rx, ry, 22, "#fff", INK, 3); ui.rect(rx - 13, ry - 58, 9, 36, { fill: "#fff", stroke: INK, lw: 3, r: 5 }); ui.rect(rx + 4, ry - 58, 9, 36, { fill: "#fff", stroke: INK, lw: 3, r: 5 }); ui.circle(rx - 7, ry - 3, 3, INK); ui.circle(rx + 7, ry - 3, 3, INK); ui.circle(rx, ry + 6, 4, "#E76F51");
        ui.rect(40, 640, 700, 74, { fill: "#fff", stroke: col, lw: 4, r: 16 }); ui.text(fmtV(st.n, st.e, L) + " " + U[st.i] + sq, 390, 677, { size: 38, align: "center", baseline: "middle", weight: 900 });
        ui.button(40, 724, 340, 60, "⬆ " + T(L, "Yukarı çık: ÷" + (sq ? "100" : "10"), "Go up: ÷" + (sq ? "100" : "10")), () => move(-1), { fill: "#457B9D", size: 22 });
        ui.button(400, 724, 340, 60, "⬇ " + T(L, "Aşağı in: ×" + (sq ? "100" : "10"), "Go down: ×" + (sq ? "100" : "10")), () => move(1), { fill: "#E76F51", size: 22 });
        // görev
        const tx = 780, tw = 460, t = st.task;
        ui.rect(tx, 190, tw, 440, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
        ui.text(T(L, "Görev", "Task"), tx + 20, 206, { size: 22, weight: 900, color: col });
        ui.text(fmtV(t.n, t.e, L) + " " + U[t.from] + sq + " = ? " + U[t.to] + sq, tx + 20, 246, { size: 34, weight: 900, maxW: tw - 40 });
        ui.text(T(L, "Önce sayıyı tavşana ver, sonra tavşanı istenen birime götür.", "First give the number to the rabbit, then move the rabbit to the unit asked for."), tx + 20, 300, { size: 19, color: MUTED, maxW: tw - 40, maxLines: 2 });
        ui.button(tx + 20, 356, tw - 40, 50, T(L, "Tavşana bu sayıyı ver", "Give this number to the rabbit"), () => { st.n = t.n; st.e = t.e; st.i = t.from; sfx("open"); }, { fill: "#8C7BA5", size: 20 });
        t.opts.forEach((o, j) => ui.button(tx + 20 + j * 144, 424, 132, 62, fmtV(o[0], o[1], L), () => { const ok = o[0] === t.ans[0] && o[1] === t.ans[1]; if (ok) { const key = t.n + "|" + t.e + "|" + t.from + "|" + t.to + st.mode; if (!st.done.has(key)) { st.done.add(key); st.ok++; } st.msg = "ok"; sfx("ok"); if (st.ok >= 3) env.award(); } else { st.msg = "bad"; sfx("no"); } }, { fill: col, size: 22 }));
        if (st.msg) ui.text(st.msg === "ok" ? T(L, "Doğru! ", "Correct! ") + Math.abs(t.to - t.from) + T(L, " basamak ", Math.abs(t.to - t.from) > 1 ? " steps " : " step ") + (t.to > t.from ? T(L, "aşağı: virgül sağa kayar.", "down: the decimal point moves right.") : T(L, "yukarı: virgül sola kayar.", "up: the decimal point moves left.")) : T(L, "Her basamakta virgül " + k() + " basamak kayar. Tavşanla dene.", "At each step the decimal point moves " + k() + " place" + (k() > 1 ? "s" : "") + ". Try it with the rabbit."), tx + 20, 506, { size: 21, weight: 900, maxW: tw - 40, maxLines: 3, color: st.msg === "ok" ? OK : BAD });
        ui.button(tx + 20, 566, 200, 50, T(L, "Yeni görev", "New task"), newTask, { fill: "#457B9D", size: 20 });
        ui.text(T(L, "Doğru: ", "Correct: ") + Math.min(st.ok, 3) + " / 3", tx + 250, 580, { size: 21, weight: 800, color: MUTED });
        ui.text(sq ? T(L, "1 m² = 100 dm²: 1 m'lik karenin bir kenarına 10 dm, alanına 10 × 10 = 100 dm² sığar.", "1 m² = 100 dm²: a 1 m square has 10 dm along a side and 10 × 10 = 100 dm² inside.") : T(L, "1 m = 10 dm = 100 cm = 1000 mm", "1 m = 10 dm = 100 cm = 1000 mm"), 780, 660, { size: 20, weight: 800, maxW: 460, maxLines: 3, color: "#3D3B6E" });
      }
    };
  },

  // ───────── Paralel doğrular ve kesen: açı ilişkileri ─────────
  paralel(S, env) {
    const st = { ang: 60, par: true, rel: "yondes", q: null, ok: 0, done: new Set(), msg: "" };
    // açılar: üst kesişimde 1 sağ üst, 2 sol üst, 3 sol alt, 4 sağ alt; alt kesişimde 5-8 aynı düzende
    const REL = { yondes: [[1, 5], [2, 6], [3, 7], [4, 8]], icters: [[3, 5], [4, 6]], disters: [[1, 7], [2, 8]], ters: [[1, 3], [2, 4], [5, 7], [6, 8]], komsu: [[1, 2], [1, 4], [5, 6], [5, 8]] };
    const newQ = () => { const pairs = REL[st.rel], pr = pairs[Math.floor(Math.random() * pairs.length)]; st.q = Math.random() < 0.5 ? { show: pr[0], ask: pr[1] } : { show: pr[1], ask: pr[0] }; st.msg = ""; };
    newQ();
    const norm = d => { while (d <= 0) d += 2 * Math.PI; while (d > 2 * Math.PI) d -= 2 * Math.PI; return d; };
    return {
      demo() { st.rel = "yondes"; newQ(); },
      draw(ui) {
        const L = env.lang(), col = env.color, c = ui.c, th = st.ang * Math.PI / 180, tilt = st.par ? 0 : 0.14;
        const NAMES = { yondes: T(L, "Yöndeş", "Corresponding"), icters: T(L, "İç ters", "Alternate interior"), disters: T(L, "Dış ters", "Alternate exterior"), ters: T(L, "Ters", "Vertical"), komsu: T(L, "Komşu bütünler", "Linear pair") };
        tabs(ui, Object.keys(NAMES).map(k => [k, NAMES[k]]), st.rel, k => { st.rel = k; newQ(); sfx("tick"); }, col);
        const M = [420, 420], u = [Math.cos(th), -Math.sin(th)], X0 = 40, X1 = 800;
        const y2 = x => 540 + (x - M[0]) * tilt;
        const I1 = [M[0] + (120 / Math.sin(th)) * u[0], 300], t2 = -120 / (Math.sin(th) + Math.cos(th) * tilt), I2 = [M[0] + t2 * u[0], M[1] + t2 * u[1]];
        ui.line(X0, 300, X1, 300, "#2F6690", 5); ui.line(X0, y2(X0), X1, y2(X1), "#2F6690", 5);
        ui.text("d₁", X1 + 10, 286, { size: 24, weight: 900, color: "#2F6690" }); ui.text("d₂", X1 + 10, y2(X1) - 14, { size: 24, weight: 900, color: "#2F6690" });
        const A = [M[0] + 225 / Math.sin(th) * u[0], M[1] - 225], B = [M[0] - 225 / Math.sin(th) * u[0], M[1] + 225];
        ui.line(A[0], A[1], B[0], B[1], "#B5523B", 5); ui.text("k", A[0] + 12, A[1] + 4, { size: 24, weight: 900, color: "#B5523B" });
        const U = -th, D = Math.PI - th;
        const sect = (P, phi, base) => [[U, phi, base + 1], [phi + Math.PI, U + 2 * Math.PI, base + 2], [D, phi + Math.PI, base + 3], [phi, D, base + 4]].map(([s0, s1, n]) => ({ P, s0, d: norm(s1 - s0), n }));
        const all = sect(I1, 0, 0).concat(sect(I2, Math.atan(tilt), 4)), deg = n => Math.round(all.find(o => o.n === n).d * 180 / Math.PI);
        all.forEach(o => { const isQ = st.q && (o.n === st.q.show || o.n === st.q.ask), fill = !isQ ? "rgba(0,0,0,0.06)" : o.n === st.q.show ? "rgba(233,196,106,0.85)" : "rgba(142,91,193,0.7)";
          c.beginPath(); c.moveTo(o.P[0], o.P[1]); c.arc(o.P[0], o.P[1], 46, o.s0, o.s0 + o.d); c.closePath(); c.fillStyle = fill; c.fill();
          const m = o.s0 + o.d / 2; ui.text(String(o.n), o.P[0] + Math.cos(m) * 68, o.P[1] + Math.sin(m) * 68, { size: 22, align: "center", baseline: "middle", weight: 900 }); });
        const rx = 860, rw = 380;
        ui.text(T(L, "Kesenin açısı", "Angle of the transversal"), rx, 186, { size: 20, color: MUTED, weight: 800 });
        ui.button(rx, 214, 88, 56, "−5°", () => { st.ang = Math.max(30, st.ang - 5); if (st.ang === 90) st.ang = 85; st.msg = ""; }, { fill: "#B5523B", size: 22 }); ui.text(st.ang + "°", rx + 190, 242, { size: 32, align: "center", baseline: "middle", weight: 900 }); ui.button(rx + 292, 214, 88, 56, "+5°", () => { st.ang = Math.min(150, st.ang + 5); if (st.ang === 90) st.ang = 95; st.msg = ""; }, { fill: "#B5523B", size: 22 });
        ui.button(rx, 284, rw, 54, st.par ? T(L, "d₁ ∥ d₂ (paralel)", "d₁ ∥ d₂ (parallel)") : T(L, "d₂ eğik (paralel değil)", "d₂ tilted (not parallel)"), () => { st.par = !st.par; st.msg = ""; sfx("click"); }, { fill: st.par ? OK : BAD, size: 20 });
        if (st.q) { const vs = deg(st.q.show), va = deg(st.q.ask);
          ui.rect(rx, 356, rw, 300, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
          ui.text(!st.par && ["yondes", "icters", "disters"].includes(st.rel) ? T(L, `${st.q.show}. açı ile ${st.q.ask}. açı eş mi?`, `Are angle ${st.q.show} and angle ${st.q.ask} equal?`) : T(L, `${st.q.show}. açı = ${vs}°. ${st.q.ask}. açı kaç derece?`, `Angle ${st.q.show} = ${vs}°. How big is angle ${st.q.ask}?`), rx + 16, 372, { size: 22, weight: 900, maxW: rw - 32, maxLines: 2 });
          const yesno = !st.par && ["yondes", "icters", "disters"].includes(st.rel), key = st.rel + st.q.show + st.q.ask + st.ang + st.par;
          const win = () => { if (!st.done.has(key)) { st.done.add(key); st.ok++; } if (st.ok >= 4) env.award(); };
          if (yesno) { [[T(L, "Eş", "Equal"), true], [T(L, "Eş değil", "Not equal")]].forEach(([lab, eq], j) => ui.button(rx + 16 + j * 176, 446, 166, 58, lab, () => { const ok = !!eq === (va === vs); st.msg = ok ? "ok" : "bad"; sfx(ok ? "ok" : "no"); if (ok) win(); }, { fill: col, size: 22 })); }
          else { const opts = [...new Set([vs, 180 - vs, va])].sort((p, q) => p - q);
            opts.forEach((v, j) => ui.button(rx + 16 + j * 118, 446, 108, 58, v + "°", () => { const ok = v === va; st.msg = ok ? "ok" : "bad"; sfx(ok ? "ok" : "no"); if (ok) win(); }, { fill: col, size: 24 })); }
          if (st.msg) ui.text(st.msg === "ok" ? (yesno ? T(L, "Doğru! Doğrular paralel olmadığı için bu açılar eş değil.", "Right! The lines are not parallel, so these angles are not equal.") : va === vs ? T(L, "Doğru: bu iki açı eş.", "Right: these two angles are equal.") : T(L, "Doğru: bu iki açı bütünler, toplamları 180°.", "Right: these angles are supplementary, they add to 180°.")) : T(L, "Açılara bak: eş mi, toplamları 180° mi? Doğrular paralel mi?", "Look at the angles: equal, or adding to 180°? Are the lines parallel?"), rx + 16, 520, { size: 20, weight: 900, maxW: rw - 32, maxLines: 3, color: st.msg === "ok" ? OK : BAD });
          ui.button(rx + 16, 590, 200, 52, T(L, "Yeni soru", "New question"), newQ, { fill: "#457B9D", size: 20 }); }
        ui.text(T(L, "Doğru: ", "Correct: ") + Math.min(st.ok, 4) + " / 4", rx, 680, { size: 21, weight: 800, color: MUTED });
        ui.rect(40, 700, 800, 84, { fill: "#F3EEFB", r: 16 });
        ui.text(T(L, "Paralel iki doğruyu bir kesen kesince yöndeş, iç ters ve dış ters açılar eş olur. Bir doğru üzerindeki komşu açılar bütünlerdir; ters açılar her zaman eştir.", "When a transversal cuts two parallel lines, corresponding, alternate interior and alternate exterior angles are equal. Adjacent angles on a line add to 180°; vertical angles are always equal."), 56, 712, { size: 19, maxW: 770, maxLines: 3 });
      }
    };
  },

  // ───────── Eski çarpma yöntemleri: kafes (Gelosia), Rus köylü, çizgilerle çarpma ─────────
  eskicarpma(S, env) {
    const st = { tab: "kafes", x: 47, y: 23, seen: new Set(["kafes"]), acts: new Set(), rk: 0 };
    const setN = (k, v) => { st[k] = Math.max(11, Math.min(99, v)); sfx("tick"); st.acts.add(st.tab); if (st.acts.size >= 3) env.award(); };
    const digits = n => String(n).split("").map(Number);
    return {
      demo() { st.tab = "kafes"; },
      draw(ui) {
        const L = env.lang(), col = env.color, c = ui.c;
        tabs(ui, [["kafes", T(L, "Kafes (Gelosia)", "Lattice (Gelosia)")], ["rus", T(L, "Rus köylü çarpması", "Russian peasant")], ["cizgi", T(L, "Çizgilerle çarpma", "Line multiplication")]], st.tab, k => { st.tab = k; st.seen.add(k); }, col);
        const ctl = (x, k) => { ui.button(x, 186, 60, 54, "−10", () => setN(k, st[k] - 10), { fill: col, size: 20 }); ui.button(x + 66, 186, 50, 54, "−", () => setN(k, st[k] - 1), { fill: col, size: 28 }); ui.text(st[k], x + 158, 213, { size: 34, align: "center", baseline: "middle", weight: 900 }); ui.button(x + 200, 186, 50, 54, "+", () => setN(k, st[k] + 1), { fill: col, size: 28 }); ui.button(x + 256, 186, 60, 54, "+10", () => setN(k, st[k] + 10), { fill: col, size: 20 }); };
        ctl(36, "x"); ui.text("×", 384, 213, { size: 36, align: "center", baseline: "middle", weight: 900 }); ctl(416, "y");
        ui.text("= " + st.x * st.y, 760, 213, { size: 36, baseline: "middle", weight: 900, color: OK });
        ui.text(st.acts.has(st.tab) ? T(L, "Bu yöntemle denedin ✓", "Tried with this method ✓") : T(L, "Sayıları değiştir, bu yöntemle dene.", "Change the numbers and try this method."), 960, 213, { size: 18, baseline: "middle", weight: 800, maxW: 290, maxLines: 2, color: st.acts.has(st.tab) ? OK : MUTED });
        const X = digits(st.x), Y = digits(st.y);
        if (st.tab === "kafes") {
          const cs = 150, gx = 140, gy = 300;
          X.forEach((dx, i) => ui.text(dx, gx + i * cs + cs / 2, gy - 26, { size: 36, align: "center", baseline: "middle", weight: 900, color: "#E76F51" }));
          Y.forEach((dy, j) => ui.text(dy, gx + 2 * cs + 30, gy + j * cs + cs / 2, { size: 36, align: "center", baseline: "middle", weight: 900, color: "#457B9D" }));
          for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const x = gx + i * cs, y = gy + j * cs, p = X[i] * Y[j];
            ui.rect(x, y, cs, cs, { fill: "#fff", stroke: INK, lw: 3, r: 0 }); ui.line(x + cs, y, x, y + cs, "#9a8fae", 2);
            ui.text(Math.floor(p / 10), x + 38, y + 44, { size: 32, align: "center", baseline: "middle", weight: 900 }); ui.text(p % 10, x + cs - 38, y + cs - 40, { size: 32, align: "center", baseline: "middle", weight: 900 }); }
          // köşegen toplamları (sağdan sola), eldeli
          const cell = (i, j) => X[i] * Y[j]; const diag = [cell(1, 1) % 10, Math.floor(cell(1, 1) / 10) + cell(0, 1) % 10 + cell(1, 0) % 10, Math.floor(cell(0, 1) / 10) + Math.floor(cell(1, 0) / 10) + cell(0, 0) % 10, Math.floor(cell(0, 0) / 10)];
          let carry = 0; const out = diag.map(v => { const s = v + carry; carry = Math.floor(s / 10); return s % 10; }); if (carry) out.push(carry);
          ui.text(T(L, "Köşegen boyunca topla (sağ alttan başla, eldeyi bir sonraki köşegene aktar):", "Add along the diagonals (start bottom right, carry to the next diagonal):"), 520, 300, { size: 21, maxW: 720, maxLines: 2, weight: 800, color: MUTED });
          diag.forEach((v, k) => ui.text(T(L, `${k + 1}. köşegen: ${v}`, `Diagonal ${k + 1}: ${v}`), 540, 370 + k * 40, { size: 24, weight: 800 }));
          ui.text(T(L, "Sonuç (soldan okunur): ", "Result (read from the left): ") + out.reverse().join("").replace(/^0+/, ""), 540, 540, { size: 28, weight: 900, color: OK });
          ui.text(T(L, "Her kutuda iki rakamın çarpımı var; onlar basamağı üst üçgende, birler alt üçgende. Bu yöntem 15. yüzyılda İtalya'da 'gelosia' (pencere kafesi) adıyla yaygındı.", "Each box holds the product of two digits: tens in the upper triangle, ones in the lower. The method was popular in 15th-century Italy as 'gelosia' (a window lattice)."), 540, 600, { size: 19, maxW: 700, maxLines: 4, color: MUTED });
        } else if (st.tab === "rus") {
          const rows = []; let a = st.x, b = st.y; while (a >= 1) { rows.push([a, b]); a = Math.floor(a / 2); b *= 2; }
          const tx = 60, ty = 290; ui.text(T(L, "Yarıla", "Halve"), tx + 60, ty - 20, { size: 22, align: "center", weight: 900, color: "#E76F51" }); ui.text(T(L, "İkiye katla", "Double"), tx + 240, ty - 20, { size: 22, align: "center", weight: 900, color: "#457B9D" });
          rows.forEach(([p, q], i) => { const y = ty + 18 + i * 52, even = p % 2 === 0; ui.rect(tx, y, 360, 46, { fill: even ? "#EEE8F3" : "#FFF3D6", r: 8 }); ui.text(p, tx + 60, y + 23, { size: 26, align: "center", baseline: "middle", weight: 900, color: even ? "#b8adc8" : INK }); ui.text(q, tx + 240, y + 23, { size: 26, align: "center", baseline: "middle", weight: 900, color: even ? "#b8adc8" : INK }); if (even) ui.line(tx + 170, y + 23, tx + 320, y + 23, BAD, 3); });
          const keep = rows.filter(([p]) => p % 2).map(r => r[1]);
          ui.text(T(L, "Yarılarken kalanı at (13 → 6). Soldaki sayı çiftse satırın üstünü çiz; kalan sağ sayıları topla:", "When halving, drop the remainder (13 → 6). Cross out rows with an even left number; add the remaining right numbers:"), 480, 300, { size: 21, maxW: 760, maxLines: 2, weight: 800, color: MUTED });
          ui.text(keep.join(" + ") + " = " + keep.reduce((s, v) => s + v, 0), 480, 370, { size: 30, weight: 900, color: OK, maxW: 760, maxLines: 2 });
          ui.text(T(L, "Neden çalışır? Soldaki tek/çift sırasını aşağıdan yukarı okursan (tek = 1, çift = 0) " + st.x + " sayısının ikili yazılışını bulursun: " + st.x.toString(2) + "₂. Böylece " + st.y + " sayısının 1, 2, 4, 8… katlarından doğru olanlar toplanır. Bilgisayarlar da çarpmayı buna benzer biçimde yapar.", "Why does it work? Read the odd/even pattern on the left from bottom to top (odd = 1, even = 0) and you get " + st.x + " in binary: " + st.x.toString(2) + "₂. So the right multiples 1, 2, 4, 8… of " + st.y + " are added. Computers multiply in a similar way."), 480, 470, { size: 20, maxW: 760, maxLines: 6 });
        } else {
          // çizgilerle çarpma: x'in basamakları bir yönde, y'nin basamakları öbür yönde çizgi demeti; kesişim noktaları sayılır
          const ox = 330, oy = 510, s2 = Math.SQRT1_2, nmax = Math.max(X[0] + X[1], Y[0] + Y[1]) + 1, sp = Math.min(16, 230 / nmax);
          const offs = D => { const o = []; D.forEach((dg, gi) => { for (let t = 0; t < dg; t++) o.push([gi * (D[0] + 2) * sp + t * sp, gi]); }); const m = o.length ? (o[0][0] + o[o.length - 1][0]) / 2 : 0; return o.map(([v, g]) => [v - m, g]); };
          const A = offs(X), B = offs(Y), hA = Math.max(...B.map(v => Math.abs(v[0])), 0) + 34, hB = Math.max(...A.map(v => Math.abs(v[0])), 0) + 34;
          A.forEach(([a]) => { const cx = ox + a * s2, cy = oy - a * s2; ui.line(cx - s2 * hA, cy - s2 * hA, cx + s2 * hA, cy + s2 * hA, "#E76F51", 3); });
          B.forEach(([b]) => { const cx = ox + b * s2, cy = oy + b * s2; ui.line(cx - s2 * hB, cy + s2 * hB, cx + s2 * hB, cy - s2 * hB, "#457B9D", 3); });
          const GC = ["#7B2CBF", "#2A9D8F", "#E9A100"];
          A.forEach(([a, ga]) => B.forEach(([b, gb]) => ui.circle(ox + (a + b) * s2, oy + (b - a) * s2, Math.max(3, sp * 0.28), GC[ga + gb])));
          const groups = [X[0] * Y[0], X[0] * Y[1] + X[1] * Y[0], X[1] * Y[1]];
          ui.text(T(L, "Kesişim noktalarını gruplara göre say:", "Count the crossing points group by group:"), 640, 300, { size: 21, weight: 800, color: MUTED, maxW: 600 });
          ui.text(T(L, `Sol grup, mor (yüzler): ${X[0]} × ${Y[0]} = ${groups[0]}`, `Left group, purple (hundreds): ${X[0]} × ${Y[0]} = ${groups[0]}`), 640, 350, { size: 23, weight: 800, color: GC[0] });
          ui.text(T(L, `Orta gruplar, yeşil (onlar): ${X[0]} × ${Y[1]} + ${X[1]} × ${Y[0]} = ${groups[1]}`, `Middle groups, green (tens): ${X[0]} × ${Y[1]} + ${X[1]} × ${Y[0]} = ${groups[1]}`), 640, 392, { size: 23, weight: 800, color: GC[1], maxW: 600 });
          ui.text(T(L, `Sağ grup, sarı (birler): ${X[1]} × ${Y[1]} = ${groups[2]}`, `Right group, yellow (ones): ${X[1]} × ${Y[1]} = ${groups[2]}`), 640, 434, { size: 23, weight: 800, color: "#B07A00" });
          ui.text(`${groups[0]} × 100 + ${groups[1]} × 10 + ${groups[2]} = ${st.x * st.y}`, 640, 494, { size: 28, weight: 900, color: OK, maxW: 600 });
          ui.text(T(L, "Rakamı 0 olan sayılarda bu yöntem zorlaşır, çünkü 0 çizgi çizilemez. Büyük rakamlarda da çok fazla nokta sayılır.", "The method gets awkward with a 0 digit, because you cannot draw 0 lines. Large digits also mean many points to count."), 640, 560, { size: 19, maxW: 600, maxLines: 4, color: MUTED });
          if (X.includes(0) || Y.includes(0)) ui.text(T(L, "0 rakamı var: o grup için çizgi yok.", "There is a 0 digit: no lines for that group."), 640, 650, { size: 20, weight: 900, color: BAD, maxW: 600 });
        }
      }
    };
  }
};
