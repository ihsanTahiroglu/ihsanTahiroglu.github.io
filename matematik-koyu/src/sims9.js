// 3. parti VR duvar simülatörleri: Polybius karesi, Maya ve Babil sayıları (Şifre Evi), güvercin yuvası ilkesi (Olasılık Evi),
// Hilbert'in sonsuz oteli (Fraktal Evi). İhsan Tahiroğlu'nun BİLSEM çalışmalarından (Polybius terminali, Maya sayı kulesi,
// Babil laboratuvarı, güvercin yuvası ve Hilbert oteli) uyarlandı.
import { sfx } from "./sfx.js";
const INK = "#2B2140", MUTED = "#6b5f80", OK = "#2A9D8F", BAD = "#B5523B";
const T = (L, tr, en) => (L === "tr" ? tr : en);
const tabs = (ui, items, cur, set, color, y = 112) => { const w = (1208 - (items.length - 1) * 10) / items.length; items.forEach(([k, lab], i) => ui.button(36 + i * (w + 10), y, w, 54, lab, () => set(k), { active: cur === k, fill: color, size: 20 })); };
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = (n, L) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, L === "tr" ? "." : ",");

export const SIM9 = {
  polybius: { tr: { title: "Polybios Karesi" }, en: { title: "The Polybius Square" } },
  eskisayi: { tr: { title: "Maya ve Babil Sayıları" }, en: { title: "Maya and Babylonian Numbers" } },
  guvercin: { tr: { title: "Güvercin Yuvası İlkesi" }, en: { title: "The Pigeonhole Principle" } },
  hilbert: { tr: { title: "Hilbert'in Sonsuz Oteli" }, en: { title: "Hilbert's Infinite Hotel" } }
};

const ABC = "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ"; // 29 harf, 6 × 5 tabloda son kutu boş

export const FACTORY9 = {
  // ───────── Polybius karesi: her harf (satır, sütun) sayı çifti ─────────
  polybius(S, env) {
    const WORDS = { tr: ["SAYI", "KÖY", "ŞİFRE", "ÜÇGEN", "BİLSEM", "ÇEMBER", "MATEMATİK"], en: ["CODE", "MATH", "PRIME", "VILLAGE", "TABLE"] };
    const st = { tab: "sifrele", msg: "POLYBİOS", word: "", ans: "", solved: new Set(), hint: false, fb: "" };
    const code = ch => { const i = ABC.indexOf(ch); return i < 0 ? "" : `${Math.floor(i / 5) + 1}${(i % 5) + 1}`; };
    const newWord = () => { const L = env.lang(), pool = WORDS[L].filter(w => !st.solved.has(w)); st.word = pick(pool.length ? pool : WORDS[L]); st.ans = ""; st.hint = false; st.fb = ""; };
    newWord();
    return {
      demo() { st.tab = "coz"; newWord(); },
      draw(ui) {
        const L = env.lang(), col = env.color;
        if (!WORDS[L].includes(st.word)) newWord();
        tabs(ui, [["sifrele", T(L, "Şifrele", "Encode")], ["coz", T(L, "Mesajı çöz", "Decode")]], st.tab, k => { st.tab = k; st.fb = ""; sfx("click"); }, col);
        // tablo
        const x0 = 96, y0 = 236, cw = 90, ch = 70;
        for (let c = 0; c < 5; c++) ui.text(String(c + 1), x0 + c * cw + cw / 2, y0 - 20, { size: 24, align: "center", baseline: "middle", weight: 900, color: "#E76F51" });
        for (let r = 0; r < 6; r++) ui.text(String(r + 1), x0 - 28, y0 + r * ch + ch / 2, { size: 24, align: "center", baseline: "middle", weight: 900, color: "#457B9D" });
        const next = st.tab === "coz" ? st.word[st.ans.length] : null, ni = next ? ABC.indexOf(next) : -1;
        for (let i = 0; i < 30; i++) { const r = Math.floor(i / 5), c = i % 5, x = x0 + c * cw, y = y0 + r * ch, letter = ABC[i];
          if (!letter) { ui.rect(x + 3, y + 3, cw - 6, ch - 6, { fill: "#EEE8F3", r: 10 }); continue; }
          const hl = st.hint && ni >= 0 && Math.floor(ni / 5) === r;
          ui.button(x + 3, y + 3, cw - 6, ch - 6, letter, () => {
            sfx("tick");
            if (st.tab === "sifrele") { if (st.msg.length < 16) st.msg += letter; }
            else if (st.ans.length < st.word.length) { st.ans += letter; st.fb = "";
              if (st.ans.length === st.word.length) { if (st.ans === st.word) { st.solved.add(st.word); st.fb = "ok"; sfx("ok"); if (st.solved.size >= 2) env.award(); } else { st.fb = "bad"; sfx("no"); } } }
          }, { fill: hl ? "#E9C46A" : "#3D3B6E", size: 28, r: 10 });
        }
        const rx = 600, rw = 640;
        if (st.tab === "sifrele") {
          ui.text(T(L, "Harflere dokun, mesajını yaz. Her harf önce satır, sonra sütun numarasıyla yazılır.", "Tap letters to write a message. Each letter is written as its row number, then its column number."), rx, 200, { size: 21, weight: 800, maxW: rw, maxLines: 2, color: MUTED });
          ui.rect(rx, 262, rw, 70, { fill: "#fff", stroke: col, lw: 3, r: 14 });
          ui.text(st.msg.replace(/ /g, "·") || "…", rx + 20, 297, { size: 34, baseline: "middle", weight: 900, maxW: rw - 40 });
          const codes = st.msg.split("").map(chr => (chr === " " ? "/" : code(chr)));
          ui.text(T(L, "Şifreli hâli:", "Encoded:"), rx, 360, { size: 20, weight: 800, color: MUTED });
          ui.text(codes.join(" ") || "…", rx, 396, { size: 30, weight: 900, color: "#E76F51", maxW: rw, maxLines: 3 });
          ui.button(rx, 520, 150, 56, T(L, "Boşluk", "Space"), () => { if (st.msg.length < 16 && st.msg && !st.msg.endsWith(" ")) st.msg += " "; }, { fill: "#8C7BA5", size: 20 });
          ui.button(rx + 164, 520, 150, 56, T(L, "Sil", "Delete"), () => { st.msg = st.msg.slice(0, -1); }, { fill: "#8C7BA5", size: 20 });
          ui.button(rx + 328, 520, 150, 56, T(L, "Temizle", "Clear"), () => { st.msg = ""; }, { fill: "#8C7BA5", size: 20 });
          ui.text(T(L, "Türk alfabesinde 29 harf var, bu yüzden tablo 6 × 5 = 30 kutu. Son kutu boş kalır.", "The Turkish alphabet has 29 letters, so the table has 6 × 5 = 30 boxes. The last box stays empty."), rx, 610, { size: 20, maxW: rw, maxLines: 2 });
        } else {
          ui.text(T(L, "Bu sayı çiftleri hangi kelimeyi gizliyor? Harflere sırayla dokun.", "Which word do these number pairs hide? Tap the letters in order."), rx, 200, { size: 21, weight: 800, maxW: rw, maxLines: 2, color: MUTED });
          ui.text(st.word.split("").map(code).join(" "), rx, 280, { size: 36, weight: 900, color: "#E76F51", maxW: rw, maxLines: 2 });
          for (let i = 0; i < st.word.length; i++) { const x = rx + i * 64; ui.rect(x, 360, 56, 66, { fill: "#fff", stroke: st.fb === "ok" ? OK : st.fb === "bad" ? BAD : col, lw: 3, r: 10 }); if (st.ans[i]) ui.text(st.ans[i], x + 28, 394, { size: 32, align: "center", baseline: "middle", weight: 900 }); }
          if (st.fb) ui.text(st.fb === "ok" ? T(L, "Çözdün!", "Solved!") : T(L, "En az bir harf yanlış. Satır ve sütunu yeniden kontrol et.", "At least one letter is wrong. Check the row and column again."), rx, 460, { size: 22, weight: 900, color: st.fb === "ok" ? OK : BAD, maxW: rw });
          ui.button(rx, 520, 150, 56, T(L, "Sil", "Delete"), () => { st.ans = st.ans.slice(0, -1); st.fb = ""; }, { fill: "#8C7BA5", size: 20 });
          ui.button(rx + 164, 520, 150, 56, T(L, "İpucu", "Hint"), () => { st.hint = true; }, { fill: "#E9A100", size: 20 });
          ui.button(rx + 328, 520, 200, 56, T(L, "Yeni kelime", "New word"), newWord, { fill: "#457B9D", size: 20 });
          if (st.hint && next) ui.text(T(L, "Sıradaki harf sarı satırda.", "The next letter is in the yellow row."), rx, 600, { size: 20, weight: 800, color: "#B07A00" });
          ui.text(T(L, "Çözülen kelime: ", "Words solved: ") + Math.min(st.solved.size, 2) + " / 2", rx, 640, { size: 21, weight: 800, color: MUTED });
        }
        ui.rect(36, 690, 1208, 90, { fill: "#F3EEFB", r: 18 });
        ui.text(T(L, "Yunan tarihçi Polybios, solda ve sağda kaldırılan meşale gruplarıyla satır ve sütun numarasını göstererek uzağa harf harf haber göndermeyi anlatmıştır.", "The Greek historian Polybius described sending messages letter by letter over a distance, raising groups of torches on the left and right to show the row and column."), 56, 706, { size: 21, maxW: 1170, maxLines: 3 });
      }
    };
  },

  // ───────── Maya (20 tabanı, sıfır kabuğu) ve Babil (60 tabanı, çivi yazısı) ─────────
  eskisayi(S, env) {
    const st = { tab: "maya", lv: [0, 0, 0], target: 0, mok: new Set(), bv: 0, bopts: [], bpick: null, bok: 0, bseen: new Set(), msg: "" };
    const newTarget = () => { let t; do { t = 21 + Math.floor(Math.random() * 1979); } while (st.mok.has(t)); st.target = t; st.msg = ""; };
    const newBabil = () => { let a, b; do { a = 1 + Math.floor(Math.random() * 40); b = 1 + Math.floor(Math.random() * 59); } while (a === b); st.bv = a * 60 + b; st.bpick = null; st.bopts = shuffle([...new Set([a * 60 + b, b * 60 + a, a * 100 + b, a + b])].slice(0, 3)); };
    newTarget(); newBabil();
    const total = () => st.lv[0] * 400 + st.lv[1] * 20 + st.lv[2];
    const check = () => { if (st.mok.size >= 2 && st.bok >= 2) env.award(); };
    const mayaDigit = (ui, cx, cy, v, s = 1) => {
      if (v === 0) { const c = ui.c; c.save(); c.translate(cx, cy); c.scale(s, s); c.beginPath(); c.ellipse(0, 0, 46, 22, 0, 0, Math.PI * 2); c.fillStyle = "#F4E1C1"; c.fill(); c.lineWidth = 4; c.strokeStyle = "#8B5E34"; c.stroke();
        for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(k * 14, -18); c.quadraticCurveTo(k * 16, 0, k * 14, 18); c.stroke(); } c.restore(); return; }
      const bars = Math.floor(v / 5), dots = v % 5, bh = 14 * s, gap = 8 * s, h = (dots ? 26 * s : 0) + bars * (bh + gap), y0 = cy - h / 2;
      for (let d = 0; d < dots; d++) ui.circle(cx + (d - (dots - 1) / 2) * 26 * s, y0 + 9 * s, 9 * s, "#2B2140");
      for (let b = 0; b < bars; b++) ui.rect(cx - 56 * s, y0 + (dots ? 26 * s : 0) + b * (bh + gap), 112 * s, bh, { fill: "#2B2140", r: 4 });
    };
    const wedge = (c, x, y, s, corner) => { c.save(); c.translate(x, y); c.fillStyle = "#5C3B1E"; c.beginPath();
      if (!corner) { c.moveTo(-9 * s, 0); c.lineTo(9 * s, 0); c.lineTo(0, 14 * s); c.closePath(); c.fill(); c.fillRect(-2 * s, 10 * s, 4 * s, 26 * s); }
      else { c.moveTo(10 * s, -12 * s); c.lineTo(10 * s, 12 * s); c.lineTo(-10 * s, 0); c.closePath(); c.fill(); c.fillRect(0, -2 * s, 18 * s, 4 * s); }
      c.restore(); };
    const babDigit = (c, x, cy, d, s = 1.4) => { const tens = Math.floor(d / 10), ones = d % 10, rT = Math.ceil(tens / 3), rO = Math.ceil(ones / 3);
      for (let i = 0; i < tens; i++) wedge(c, x + 15 * s + (i % 3) * 30 * s, cy - (rT - 1) * 14 * s + Math.floor(i / 3) * 28 * s, s, true);
      const ox = x + (tens ? Math.min(tens, 3) * 30 * s + 8 * s : 0);
      for (let i = 0; i < ones; i++) wedge(c, ox + 10 * s + (i % 3) * 22 * s, cy - rO * 20 * s + Math.floor(i / 3) * 40 * s, s, false);
      return ox - x + Math.min(ones, 3) * 22 * s; };
    return {
      demo() { st.tab = "maya"; st.lv = [1, 1, 17]; },
      draw(ui) {
        const L = env.lang(), col = env.color, c = ui.c;
        tabs(ui, [["maya", T(L, "Maya kulesi (20 tabanı)", "Maya tower (base 20)")], ["babil", T(L, "Babil tableti (60 tabanı)", "Babylonian tablet (base 60)")]], st.tab, k => { st.tab = k; sfx("click"); }, col);
        if (st.tab === "maya") {
          const PV = [400, 20, 1];
          for (let i = 0; i < 3; i++) { const y = 186 + i * 162;
            ui.rect(60, y, 300, 150, { fill: "#FFF6E3", stroke: "#8B5E34", lw: 4, r: 14 });
            mayaDigit(ui, 210, y + 75, st.lv[i]);
            ui.text(T(L, `${3 - i}. kat: × ${PV[i]}`, `Level ${3 - i}: × ${PV[i]}`), 380, y + 22, { size: 20, weight: 900, color: MUTED });
            ui.text(`${st.lv[i]} × ${PV[i]} = ${fmt(st.lv[i] * PV[i], L)}`, 380, y + 56, { size: 24, weight: 900 });
            const after = () => { if (total() === st.target) { st.mok.add(st.target); st.msg = "ok"; sfx("ok"); check(); } };
            const bump = d => { const v = st.lv[i] + d; if (v < 0) return; if (v > 19) { st.msg = T(L, "Bir katta en çok 19 olur. 20 olunca bir üst kata 1 geçer.", "A level holds at most 19. At 20, carry 1 to the level above."); sfx("no"); return; } st.lv[i] = v; st.msg = ""; sfx("tick"); after(); };
            ui.button(380, y + 88, 68, 52, "+ •", () => bump(1), { fill: col, size: 22 });
            ui.button(454, y + 88, 68, 52, "+ ▬", () => bump(5), { fill: col, size: 22 });
            ui.button(528, y + 88, 68, 52, "− •", () => bump(-1), { fill: col, size: 22 });
            ui.button(602, y + 88, 68, 52, "0", () => { st.lv[i] = 0; st.msg = ""; sfx("tick"); after(); }, { fill: "#8C7BA5", size: 22 }); }
          const rx = 690, rw = 550;
          ui.text(T(L, "Toplam", "Total"), rx, 200, { size: 22, weight: 800, color: MUTED });
          ui.text(fmt(total(), L), rx, 256, { size: 56, weight: 900, color: total() === st.target ? OK : INK });
          ui.rect(rx, 310, rw, 120, { fill: "#fff", stroke: "#E6DCCB", r: 16 });
          ui.text(T(L, "Görev: kuleyle bu sayıyı yaz", "Task: write this number with the tower"), rx + 20, 336, { size: 20, weight: 800, color: MUTED, maxW: 300 });
          ui.text(fmt(st.target, L), rx + 20, 392, { size: 42, weight: 900, color: "#E76F51" });
          ui.button(rx + 330, 352, 200, 56, T(L, "Yeni sayı", "New number"), newTarget, { fill: "#457B9D", size: 20 });
          if (st.msg) ui.text(st.msg === "ok" ? T(L, "Doğru! Kule bu sayıyı gösteriyor.", "Right! The tower shows this number.") : st.msg, rx, 456, { size: 21, weight: 900, color: st.msg === "ok" ? OK : BAD, maxW: rw, maxLines: 2 });
          ui.text(T(L, "Nokta 1, çizgi 5 demek. Bir katta hiçbir işaret yoksa oraya deniz kabuğu (sıfır) çizilir; böylece katlar karışmaz.", "A dot means 1, a bar means 5. An empty level gets a shell (zero), so the levels don't get mixed up."), rx, 520, { size: 20, maxW: rw, maxLines: 4 });
          ui.text(T(L, "Kurulan sayı: ", "Numbers built: ") + Math.min(st.mok.size, 2) + " / 2", rx, 640, { size: 21, weight: 800, color: MUTED });
        } else {
          const a = Math.floor(st.bv / 60), b = st.bv % 60;
          ui.rect(60, 190, 620, 230, { fill: "#D9B98A", stroke: "#8B5E34", lw: 5, r: 26 });
          c.save(); const w1 = babDigit(c, 90, 305, a); babDigit(c, 90 + w1 + 56, 305, b); c.restore();
          ui.text(T(L, "Bu tablette hangi sayı yazıyor?", "Which number is written on this tablet?"), 60, 460, { size: 23, weight: 900 });
          st.bopts.forEach((v, i) => ui.button(60 + i * 210, 500, 196, 64, fmt(v, L), () => { if (st.bpick !== null) return; st.bpick = v; const ok = v === st.bv; sfx(ok ? "ok" : "no"); if (ok) { st.bok++; check(); } }, { fill: st.bpick === v ? (v === st.bv ? OK : BAD) : col, size: 26 }));
          if (st.bpick !== null) ui.text(st.bpick === st.bv ? T(L, `Doğru: ${a} × 60 + ${b} = ${fmt(st.bv, L)}`, `Right: ${a} × 60 + ${b} = ${fmt(st.bv, L)}`) : T(L, `Doğrusu ${fmt(st.bv, L)}: soldaki grup 60'lar (${a} × 60), sağdaki grup birler (${b}).`, `It is ${fmt(st.bv, L)}: the left group is the sixties (${a} × 60), the right group the ones (${b}).`), 60, 582, { size: 20, weight: 900, color: st.bpick === st.bv ? OK : BAD, maxW: 620, maxLines: 2 });
          ui.button(60, 640, 220, 50, T(L, "Yeni tablet", "New tablet"), newBabil, { fill: "#457B9D", size: 20 });
          const rx = 720, rw = 520; c.save(); wedge(c, rx + 16, 200, 1, false); wedge(c, rx + 16, 270, 1, true); c.restore();
          ui.text(T(L, "Dik çivi = 1", "Upright wedge = 1"), rx + 50, 216, { size: 22, weight: 900 });
          ui.text(T(L, "Yatık çivi = 10", "Corner wedge = 10"), rx + 50, 272, { size: 22, weight: 900 });
          ui.text(T(L, "Babilliler yalnızca bu iki işaretle 1'den 59'a kadar yazar. 60 olunca bir sonraki basamağa geçilir, tıpkı bizde 10 olunca olduğu gibi.", "The Babylonians wrote 1 to 59 with just these two signs. At 60 they moved to the next place, just as we do at 10."), rx, 330, { size: 20, maxW: rw, maxLines: 4 });
          ui.text(T(L, "Uzun süre sıfır işaretleri yoktu: 1 ile 60 aynı tek çiviyle yazılırdı ve hangisi olduğu bağlamdan anlaşılırdı.", "For a long time they had no zero sign: 1 and 60 were written with the same single wedge, and the context told which."), rx, 450, { size: 20, maxW: rw, maxLines: 4, color: MUTED });
          ui.text(T(L, "İlk denemede okunan tablet: ", "Tablets read first time: ") + Math.min(st.bok, 2) + " / 2", rx, 640, { size: 21, weight: 800, color: MUTED });
        }
        ui.rect(36, 710, 1208, 72, { fill: "#F3EEFB", r: 18 });
        ui.text(T(L, "İki sistem de basamak değerlidir: bir işaretin değeri bulunduğu yere göre değişir. Maya'da 1, 20, 400 (takvimde 1, 20, 360); Babil'de 1, 60, 3600.", "Both systems use place value: a sign's value depends on where it stands. Maya: 1, 20, 400 (360 in the calendar); Babylon: 1, 60, 3600."), 56, 726, { size: 20, maxW: 1170, maxLines: 2 });
      }
    };
  },

  // ───────── Güvercin yuvası ilkesi (Dirichlet) ─────────
  guvercin(S, env) {
    const QS = [
      { tr: "13 öğrencilik bir sınıfta doğum ayı aynı olan en az iki öğrenci kesin var mı?", en: "In a class of 13, are there certainly two students born in the same month?", opts: [["Evet", "Yes"], ["Hayır", "No"], ["Bilinemez", "Can't tell"]], ok: 0, why: ["13 öğrenci 12 aya dağılınca bir ayda en az iki öğrenci olur.", "13 students in 12 months: some month gets at least two."] },
      { tr: "Çekmecede 3 renk çorap var. Karanlıkta en az kaç çorap alırsan aynı renkten bir çift kesin olur?", en: "A drawer has socks in 3 colours. In the dark, how many must you take to be sure of a matching pair?", opts: [["2", "2"], ["3", "3"], ["4", "4"]], ok: 2, why: ["İlk 3 çorap 3 ayrı renk olabilir; 4. çorap mutlaka birinin eşi olur.", "The first 3 could all differ; the 4th must match one."] },
      { tr: "30 öğrenci, haftanın hangi gününde doğduklarına göre gruplanıyor. Aynı günde doğan en az kaç öğrenci kesin vardır?", en: "30 students are grouped by the weekday they were born. At least how many share a day for sure?", opts: [["4", "4"], ["5", "5"], ["7", "7"]], ok: 1, why: ["30 ÷ 7 = 4,28…; yukarı yuvarlanınca 5. Her güne 4 kişi koysan 28 kişi eder, kalan 2 kişi bir günü 5'e çıkarır.", "30 ÷ 7 = 4.28…, rounded up is 5. Four per day is only 28; the other 2 push some day to 5."] }
    ];
    const st = { n: 5, k: 4, holes: [], q: 0, pick: null, score: 0, spread: false, flew: false, cur: null };
    const gen = () => { const k = 3 + Math.floor(Math.random() * 7), n = k + 2 + Math.floor(Math.random() * 30), c = Math.ceil(n / k), o = shuffle([...new Set([c, Math.max(1, c - 1), c + 1])]);
      return { tr: `${n} güvercin ${k} yuvaya giriyor. En kalabalık yuvada en az kaç güvercin olmak zorunda?`, en: `${n} pigeons fly into ${k} holes. At least how many must the fullest hole hold?`, opts: o.map(v => [String(v), String(v)]), ok: o.indexOf(c),
        why: [`${n} ÷ ${k} = ${(n / k).toFixed(2).replace(".", ",")}…; yukarı yuvarlanınca ${c}.`, `${n} ÷ ${k} = ${(n / k).toFixed(2)}…; rounded up is ${c}.`] }; };
    const award = () => { if (st.score >= 3 && st.spread) env.award(); };
    const fly = even => { st.holes = Array.from({ length: st.k }, () => 0); for (let i = 0; i < st.n; i++) st.holes[even ? i % st.k : Math.floor(Math.random() * st.k)]++; st.flew = true; if (even && st.n > st.k) { st.spread = true; award(); } sfx("open"); };
    fly(false);
    return {
      demo() { st.n = 13; st.k = 12; fly(true); },
      draw(ui) {
        const L = env.lang(), col = env.color, c = ui.c;
        ui.stepper(40, 112, T(L, "Güvercin", "Pigeons"), st.n, () => { st.n = Math.max(2, st.n - 1); fly(false); }, () => { st.n = Math.min(14, st.n + 1); fly(false); }, { w: 300, color: col });
        ui.stepper(370, 112, T(L, "Yuva", "Holes"), st.k, () => { st.k = Math.max(2, st.k - 1); fly(false); }, () => { st.k = Math.min(12, st.k + 1); fly(false); }, { w: 300, color: col });
        const per = 6, bw = 104, bh = 150, gx = 40, gy = 270, mx = Math.max(...st.holes);
        st.holes.forEach((cnt, i) => { const x = gx + (i % per) * (bw + 10), y = gy + Math.floor(i / per) * (bh + 16), many = cnt >= 2;
          ui.rect(x, y, bw, bh, { fill: many ? "#FFE9C7" : "#fff", stroke: many ? "#E76F51" : "#8B5E34", lw: many ? 5 : 3, r: 12 });
          const pc = cnt > 9 ? 4 : 3, pd = cnt > 9 ? 21 : 26, pr = cnt > 9 ? 8 : 11; for (let j = 0; j < cnt; j++) { const px = x + 20 + (j % pc) * pd, py = y + 26 + Math.floor(j / pc) * (pr * 2 + 6); ui.circle(px, py, pr, "#9AA5B8", INK, 2); ui.circle(px + pr * 0.5, py - pr * 0.35, 2.5, INK);
            c.beginPath(); c.moveTo(px + pr, py - 2); c.lineTo(px + pr + 6, py); c.lineTo(px + pr, py + 2); c.closePath(); c.fillStyle = "#E9A100"; c.fill(); }
          ui.text(String(cnt), x + bw / 2, y + bh - 20, { size: 22, align: "center", baseline: "middle", weight: 900, color: many ? "#E76F51" : MUTED }); });
        ui.button(40, 620, 200, 56, T(L, "Rastgele uçur", "Fly at random"), () => fly(false), { fill: "#457B9D", size: 20 });
        ui.button(254, 620, 260, 56, T(L, "Olabildiğince dağıt", "Spread them out"), () => fly(true), { fill: col, size: 20 });
        const need = Math.ceil(st.n / st.k);
        ui.text(st.n > st.k ? T(L, `${st.n} güvercin ${st.k} yuvaya: en kalabalık yuvada en az ${need} güvercin olmak zorunda. Şu an en kalabalık yuvada ${mx} var.`, `${st.n} pigeons in ${st.k} holes: the fullest hole must hold at least ${need}. Right now the fullest holds ${mx}.`) : T(L, `${st.n} güvercin ${st.k} yuvaya: herkes ayrı yuvaya sığabilir. Güvercin sayısını yuva sayısından fazla yap.`, `${st.n} pigeons in ${st.k} holes: each can have its own hole. Make the pigeons outnumber the holes.`), 40, 700 - 6, { size: 20, weight: 800, maxW: 680, maxLines: 3, color: st.n > st.k ? "#B5523B" : MUTED });
        const rx = 760, rw = 480, Q = st.q < QS.length ? QS[st.q] : (st.cur || (st.cur = gen()));
        ui.rect(rx, 186, rw, 470, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
        ui.text(T(L, `Soru ${st.q + 1}`, `Question ${st.q + 1}`), rx + 20, 214, { size: 18, weight: 800, color: MUTED });
        ui.text(Q[L], rx + 20, 250, { size: 22, weight: 900, maxW: rw - 40, maxLines: 4 });
        Q.opts.forEach((o, i) => ui.button(rx + 20 + i * 150, 380, 140, 60, L === "tr" ? o[0] : o[1], () => { if (st.pick !== null) return; st.pick = i; const ok = i === Q.ok; sfx(ok ? "ok" : "no"); if (ok) { st.score++; award(); } }, { fill: st.pick === i ? (i === Q.ok ? OK : BAD) : col, size: 22 }));
        if (st.pick !== null) ui.text(st.pick === Q.ok ? Q.why[L === "tr" ? 0 : 1] : T(L, "Bu sefer olmadı. ", "Not this time. ") + Q.why[L === "tr" ? 0 : 1], rx + 20, 466, { size: 20, weight: 800, maxW: rw - 40, maxLines: 4, color: st.pick === Q.ok ? OK : BAD });
        ui.button(rx + 20, 586, 200, 52, T(L, "Sonraki soru", "Next question"), () => { st.q++; st.cur = null; st.pick = null; }, { fill: "#457B9D", size: 20 });
        ui.text(T(L, "İlk denemede doğru: ", "Right first time: ") + Math.min(st.score, 3) + " / 3" + (st.spread ? " ✓" : T(L, " · bir kez dağıt", " · spread once")), rx + 236, 612, { size: 18, weight: 800, color: MUTED, baseline: "middle", maxW: 230, maxLines: 2 });
      }
    };
  },

  // ───────── Hilbert'in sonsuz oteli: n → n + 1 ve n → 2n ─────────
  hilbert(S, env) {
    const N = 10;
    const st = { guests: [], anim: 0, from: null, rule: "", did: new Set(), q: 0, pick: null, score: 0, yc: 0, oc: 0 };
    const reset = () => { st.guests = Array.from({ length: 2 * N }, (_, i) => ({ id: String(i + 1), room: i + 1, fresh: false })); st.rule = ""; st.anim = 0; st.yc = 0; st.oc = 0; };
    reset();
    const move = rule => { if (st.anim > 0 && st.anim < 1) st.anim = 1; st.guests = st.guests.filter(g => g.room <= 2 * N); st.from = st.guests.map(g => g.room); st.rule = rule;
      if (rule === "plus") { st.guests.forEach(g => (g.room += 1)); st.guests.unshift({ id: "Y" + (++st.yc), room: 1, fresh: true }); st.from.unshift(0); }
      else { st.guests.forEach(g => (g.room *= 2)); for (let j = 0; j < N; j++) { st.guests.push({ id: "O" + (st.oc + j + 1), room: 2 * j + 1, fresh: true }); st.from.push(0); } st.oc += N; }
      st.anim = 1e-4; st.did.add(rule); sfx("open"); };
    const QS = [
      { tr: "Kural n → 2n. 7. odadaki misafir hangi odaya geçer?", en: "Rule n → 2n. Where does the guest in room 7 go?", opts: ["8", "9", "14"], ok: 2 },
      { tr: "Kural n → n + 1. 99. odadaki misafir hangi odaya geçer?", en: "Rule n → n + 1. Where does the guest in room 99 go?", opts: ["98", "100", "198"], ok: 1 },
      { tr: "n → 2n kuralından sonra hangi odalar boşalır?", en: "After the rule n → 2n, which rooms become empty?", opts: [["Tek", "Odd"], ["Çift", "Even"], ["Hiçbiri", "None"]], ok: 0 }
    ];
    const check = () => { if (st.did.size >= 2 && st.score >= 2) env.award(); };
    return {
      demo() { reset(); move("double"); },
      update(dt) { if (st.anim > 0 && st.anim < 1) { st.anim = Math.min(1, st.anim + dt / 2.6); env.redraw(); } },
      draw(ui) {
        const L = env.lang(), col = env.color, c = ui.c;
        const x0 = 40, dw = 108, y0 = 170, roomX = r => x0 + (r - 1) * dw + dw / 2, ease = v => 0.5 - Math.cos(Math.PI * Math.max(0, Math.min(1, v))) / 2, done = st.anim >= 1 || st.anim === 0, e1 = done ? 1 : ease(st.anim / 0.42), e2 = done ? 1 : ease((st.anim - 0.66) / 0.34);
        const drawn = st.guests.map((g, i) => { const to = g.room, fr = st.from && st.anim > 0 ? st.from[i] : to; return fr === 0 ? { g, pos: to, drop: e2 } : { g, pos: fr + (to - fr) * e1, drop: 1 }; });
        ui.rect(x0 - 10, y0 - 20, N * dw + 20, 250, { fill: "#F7E7D0", stroke: "#8B5E34", lw: 4, r: 18 });
        ui.text("…", x0 + N * dw + 30, y0 + 110, { size: 54, weight: 900, color: "#8B5E34" });
        for (let r = 1; r <= N; r++) { const x = x0 + (r - 1) * dw + 10;
          const occ = drawn.some(o => o.drop >= 1 && Math.abs(o.pos - r) < 0.45);
          ui.rect(x, y0 + 30, dw - 20, 170, { fill: occ ? "#C9DDEE" : "#fff", stroke: "#5C3B1E", lw: 3, r: 10 });
          ui.text(String(r), x + (dw - 20) / 2, y0 + 4, { size: 22, align: "center", baseline: "middle", weight: 900, color: "#5C3B1E" });
          if (!occ) ui.text(T(L, "boş", "empty"), x + (dw - 20) / 2, y0 + 220, { size: 18, align: "center", weight: 900, color: OK }); }
        drawn.forEach(({ g, pos, drop }) => { if (pos > N + 0.45 || pos < 0.55 || drop <= 0) return; const x = roomX(pos), y = y0 + 120 - (1 - drop) * 110;
          ui.circle(x, y, 30, g.fresh ? "#E9C46A" : "#457B9D", INK, 3); ui.text(g.id, x, y + 1, { size: g.id.length > 2 ? 16 : 20, align: "center", baseline: "middle", weight: 900, color: g.fresh ? INK : "#fff" }); });
        ui.button(40, 440, 270, 60, T(L, "1 yeni misafir: n → n + 1", "1 new guest: n → n + 1"), () => move("plus"), { fill: col, size: 20 });
        ui.button(320, 440, 290, 60, T(L, "Sonsuz otobüs: n → 2n", "Infinite bus: n → 2n"), () => move("double"), { fill: "#E76F51", size: 20 });
        ui.button(620, 440, 180, 60, T(L, "Oteli doldur", "Fill the hotel"), () => { reset(); sfx("click"); }, { fill: "#8C7BA5", size: 20 });
        const say = st.rule === "plus" ? T(L, "Herkes bir sonraki odaya geçti, 1. oda boşaldı ve yeni misafir (Y) yerleşti. Sonlu bir otelde son odadaki misafir dışarıda kalırdı.", "Everyone moved one room up, room 1 emptied and the new guest (Y) moved in. In a finite hotel the guest in the last room would be left out.")
          : st.rule === "double" ? T(L, "Herkes oda numarasının iki katına geçti: 1 → 2, 2 → 4, 3 → 6… Bütün tek numaralı odalar boşaldı; otobüsteki sonsuz sayıda yolcu (O1, O2…) onlara yerleşti.", "Everyone moved to double their room number: 1 → 2, 2 → 4, 3 → 6… All odd rooms emptied, and the infinitely many bus passengers (O1, O2…) moved in.")
          : T(L, "Otel dolu: her odada bir misafir var ve odaların sonu yok. Yeni gelenlere yer açabilir misin?", "The hotel is full: every room has a guest and the rooms never end. Can you make room for newcomers?");
        ui.text(say, 40, 524, { size: 20, weight: 800, maxW: 740, maxLines: 4 });
        const rx = 820, rw = 420, Q = QS[st.q];
        ui.rect(rx, 434, rw, 260, { fill: "#fff", stroke: "#E6DCCB", r: 18 });
        ui.text(Q[L], rx + 16, 470, { size: 21, weight: 900, maxW: rw - 32, maxLines: 2 });
        Q.opts.forEach((o, i) => { const lab = Array.isArray(o) ? (L === "tr" ? o[0] : o[1]) : o; ui.button(rx + 16 + i * 130, 540, 124, 58, lab, () => { if (st.pick !== null) return; st.pick = i; const ok = i === Q.ok; sfx(ok ? "ok" : "no"); if (ok) { st.score++; check(); } }, { fill: st.pick === i ? (i === Q.ok ? OK : BAD) : col, size: 22 }); });
        if (st.pick !== null) ui.text(st.pick === Q.ok ? T(L, "Doğru!", "Right!") : T(L, "Bu sefer olmadı; kuralı numaraya uygula.", "Not this time; apply the rule to the number."), rx + 16, 606, { size: 17, weight: 900, color: st.pick === Q.ok ? OK : BAD, maxW: rw - 32, baseline: "middle" });
        ui.button(rx + 16, 630, 180, 50, T(L, "Sonraki soru", "Next question"), () => { st.q = (st.q + 1) % QS.length; st.pick = null; }, { fill: "#457B9D", size: 20 });
        ui.text(T(L, "Kurallar ", "Rules ") + Math.min(st.did.size, 2) + "/2 · " + T(L, "İlk denemede ", "First try ") + Math.min(st.score, 2) + "/2", rx + 206, 655, { size: 17, weight: 800, color: MUTED, baseline: "middle", maxW: 205, maxLines: 2 });
        ui.rect(36, 714, 1208, 68, { fill: "#F3EEFB", r: 18 });
        ui.text(T(L, "Sonsuz kümeleri saymak yerine eşleriz: n → 2n kuralı her doğal sayıya tam bir çift sayı verir. Cantor'un ölçütüne göre bu iki küme aynı büyüklüktedir.", "With infinite sets we pair instead of count: the rule n → 2n gives each natural number exactly one even number. By Cantor's definition, the two sets are the same size."), 56, 728, { size: 19, maxW: 1170, maxLines: 2 });
      }
    };
  }
};
