// Algoritma Evi simülatörleri: Hanoi Kuleleri, Pıtır'ın Sabahı (akış şeması), sıralama ağı, terazi yarışı, kibrit örüntüsü algoritması.
// İhsan Tahiroğlu'nun BİLSEM Yapay Zekâ ve Algoritmik Düşünme atölyesi ile ortaokul etkinliklerinden VR duvarına uyarlandı.
import { sfx } from "./sfx.js";
const INK = "#2B2140", MUTED = "#6b5f80", OK = "#2A9D8F", BAD = "#B5523B";
const T = (L, tr, en) => (L === "tr" ? tr : en);
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export const SIM7 = {
  hanoi: { tr: { title: "Hanoi Kuleleri" }, en: { title: "Towers of Hanoi" } },
  akis: { tr: { title: "Pıtır'ın Sabahı: Akış Şeması" }, en: { title: "Pıtır's Morning: Flowcharts" } },
  siralama: { tr: { title: "Sıralama Ağı" }, en: { title: "Sorting Network" } },
  terazi: { tr: { title: "Terazi Yarışı" }, en: { title: "Balance Race" } },
  kibrit: { tr: { title: "Kibrit Örüntüsünün Algoritması" }, en: { title: "The Algorithm of a Matchstick Pattern" } }
};

export const FACTORY7 = {
  // ───────── Hanoi Kuleleri ─────────
  hanoi(S, env) {
    const st = { n: 3, pegs: [[], [], []], sel: -1, moves: 0, done: false, plan: null, at: 0, msg: "" };
    const reset = () => { st.pegs = [[], [], []]; for (let d = st.n; d >= 1; d--) st.pegs[0].push(d); st.sel = -1; st.moves = 0; st.done = false; st.plan = null; st.msg = ""; };
    const solve = (n, a, b, c, out) => { if (!n) return out; solve(n - 1, a, c, b, out); out.push([a, c]); solve(n - 1, b, a, c, out); return out; };
    const move = (a, b) => { const A = st.pegs[a], B = st.pegs[b]; if (!A.length) return false; const d = A[A.length - 1]; if (B.length && B[B.length - 1] < d) return false; B.push(A.pop()); st.moves++; sfx("grab");
      if (st.pegs[2].length === st.n) { st.done = true; sfx("ok"); if (st.n >= 3 && !st.plan) env.award(); } return true; };
    reset();
    return {
      demo() { reset(); st.plan = solve(st.n, 0, 1, 2, []); st.at = 0; },
      update(dt) { if (!st.plan) return; st.at += dt; if (st.at > 0.6) { st.at = 0; const m = st.plan.shift(); if (m) move(...m); if (!st.plan.length) st.plan = null; env.redraw(); } },
      draw(ui) {
        const L = env.lang(), col = env.color, best = Math.pow(2, st.n) - 1;
        const PX = [200, 520, 840], baseY = 600, C = ["#E76F51", "#F4A261", "#E9C46A", "#2A9D8F", "#457B9D", "#8C7BA5"];
        ui.rect(40, baseY, 960, 26, { fill: "#6D4C41", r: 8 });
        PX.forEach((x, p) => { ui.rect(x - 8, 250, 16, baseY - 250, { fill: "#8D6E63", r: 6 });
          st.pegs[p].forEach((d, k) => { const w = 60 + d * 36, y = baseY - 36 - k * 38, lift = st.sel === p && k === st.pegs[p].length - 1 ? -40 : 0;
            ui.rect(x - w / 2, y + lift, w, 32, { fill: C[d - 1], stroke: INK, lw: 2, r: 12 }); });
          ui.text(["A", "B", "C"][p], x, baseY + 52, { size: 30, align: "center", baseline: "middle", weight: 900 });
          ui.hit(x - 150, 200, 300, baseY - 170, () => { if (st.plan || st.done) return;
            if (st.sel < 0) { if (st.pegs[p].length) { st.sel = p; sfx("tick"); } }
            else if (st.sel === p) st.sel = -1;
            else { if (!move(st.sel, p)) { st.msg = T(L, "Büyük disk küçüğün üstüne konamaz.", "A larger disk cannot go on a smaller one."); sfx("no"); } else st.msg = ""; st.sel = -1; } }); });
        ui.text(T(L, "Bütün diskleri A'dan C'ye taşı. Bir kerede tek disk; büyük disk küçüğün üstüne konmaz.", "Move every disk from A to C. One disk at a time; never put a larger disk on a smaller one."), 40, 120, { size: 23, maxW: 960, maxLines: 2 });
        ui.text(T(L, "Bir direğe dokun, sonra diskin gideceği direğe dokun.", "Tap a peg, then tap the peg where the disk should go."), 40, 186, { size: 20, color: MUTED });
        if (st.msg) ui.text(st.msg, 40, 214, { size: 20, color: BAD, weight: 900 });
        const rx = 1030, rw = 210;
        ui.text(T(L, "Disk sayısı", "Disks"), rx, 116, { size: 22, color: MUTED, weight: 800 }); ui.button(rx, 150, 56, 64, "−", () => { st.n = Math.max(2, st.n - 1); reset(); }, { fill: col, size: 34 }); ui.rect(rx + 64, 150, 82, 64, { fill: "#fff", stroke: "#E6DCCB", r: 14 }); ui.text(st.n, rx + 105, 183, { size: 34, align: "center", baseline: "middle", weight: 900 }); ui.button(rx + 154, 150, 56, 64, "+", () => { st.n = Math.min(6, st.n + 1); reset(); }, { fill: col, size: 34 });
        ui.rect(rx, 250, rw, 150, { fill: "#fff", stroke: "#E6DCCB", r: 16 });
        ui.text(T(L, "Hamle", "Moves"), rx + rw / 2, 270, { size: 20, align: "center", color: MUTED, weight: 800 });
        ui.text(st.moves, rx + rw / 2, 330, { size: 54, align: "center", baseline: "middle", weight: 900, color: st.done ? OK : INK });
        ui.text(T(L, "en az: ", "minimum: ") + best, rx + rw / 2, 378, { size: 20, align: "center", baseline: "middle", weight: 800, color: MUTED });
        ui.button(rx, 420, rw, 60, T(L, "Baştan", "Restart"), reset, { fill: "#8C7BA5", size: 22 });
        ui.button(rx, 494, rw, 60, T(L, "Çözümü izle", "Watch solution"), () => { reset(); st.plan = solve(st.n, 0, 1, 2, []); st.at = 0; }, { fill: "#457B9D", size: 20 });
        if (st.done) ui.text(st.moves === best ? T(L, "En kısa çözüm!", "The shortest solution!") : T(L, "Bitti! Daha az hamlede yapabilir misin?", "Done! Can you do it in fewer moves?"), rx, 572, { size: 22, weight: 900, color: OK, maxW: rw });
        ui.text("2ⁿ − 1", rx, 700, { size: 32, weight: 900, color: "#3D3B6E" });
        ui.text(T(L, "1, 3, 7, 15, 31…", "1, 3, 7, 15, 31…"), rx, 744, { size: 22, weight: 800, color: MUTED });
      }
    };
  },

  // ───────── Pıtır'ın Sabahı: sıra, karar, döngü ─────────
  akis(S, env) {
    const STEPS = [["uyan", "Uyan", "Wake up"], ["macun", "Fırçaya macun sür", "Put paste on the brush"], ["fircala", "Dişlerini fırçala", "Brush your teeth"], ["corap", "Çoraplarını giy", "Put on socks"], ["ayakkabi", "Ayakkabılarını giy", "Put on shoes"], ["kahvalti", "Kahvaltı yap", "Have breakfast"], ["canta", "Çantanı al", "Take your bag"], ["kapi", "Kapıdan çık", "Go out of the door"]];
    const st = { tab: "sira", pool: shuffle(STEPS.map(s => s[0])), seq: [], msg: "", okSeq: false, found: new Set(), temp: 0, dmsg: "", dok: 0, dset: new Set(), need: 4, rep: 1, run: -1, at: 0, lmsg: "", lok: false };
    const newTemp = () => { st.temp = Math.round(-4 + Math.random() * 28); st.dmsg = ""; };
    const newStairs = () => { st.need = 3 + Math.floor(Math.random() * 5); st.rep = 1; st.run = -1; st.lmsg = ""; };
    newTemp(); newStairs();
    const name = (id, L) => { const s = STEPS.find(x => x[0] === id); return T(L, s[1], s[2]); };
    const check = L => { const q = st.seq, ix = id => q.indexOf(id);
      if (q.length < 8) return T(L, "Bütün kartları sıraya koy.", "Put every card in the sequence.");
      if (q[0] !== "uyan") return T(L, "1. adımda hata: Pıtır uyanmadan hiçbir şey yapamaz.", "Error at step 1: Pıtır can do nothing before waking up.");
      if (q[7] !== "kapi") return T(L, "Pıtır kapıdan çıktıktan sonra evdeki işleri yapamaz.", "Once Pıtır is out of the door, it cannot do the jobs at home.");
      if (ix("macun") > ix("fircala")) return T(L, (ix("fircala") + 1) + ". adımda hata: fırçada macun yok.", "Error at step " + (ix("fircala") + 1) + ": there is no paste on the brush.");
      if (ix("corap") > ix("ayakkabi")) return T(L, (ix("corap") + 1) + ". adımda hata: ayakkabının üstüne çorap giyilmez.", "Error at step " + (ix("corap") + 1) + ": socks do not go over shoes.");
      return ""; };
    return {
      demo() { st.tab = "sira"; },
      update(dt) { if (st.run < 0) return; st.at += dt; if (st.at > 0.5) { st.at = 0; st.run++; sfx("step"); env.redraw();
        if (st.run >= st.rep) { const ok = st.rep === st.need; st.lok = st.lok || ok; st.lmsg = ok ? "ok" : st.rep < st.need ? "az" : "cok"; sfx(ok ? "ok" : "no"); st.runEnd = st.run; st.run = -1; maybe(); } } },
      draw(ui) {
        const L = env.lang(), col = env.color;
        [["sira", T(L, "1. Sıra", "1. Order")], ["karar", T(L, "2. Karar", "2. Decision")], ["dongu", T(L, "3. Döngü", "3. Loop")]].forEach(([k, lab], i) => ui.button(40 + i * 230, 112, 220, 54, lab + ([st.okSeq, st.dok >= 2, st.lok][i] ? " ✓" : ""), () => { st.tab = k; }, { active: st.tab === k, fill: col, size: 22 }));
        if (st.tab === "sira") {
          ui.text(T(L, "Pıtır bir robot: söylediğini harfiyen yapar. Kartlara sırayla dokun, sonra Çalıştır.", "Pıtır is a robot: it does exactly what you say. Tap the cards in order, then Run."), 40, 184, { size: 21, maxW: 1200, maxLines: 2, color: MUTED });
          st.pool.forEach((id, i) => { const used = st.seq.includes(id), x = 40 + (i % 4) * 300, y = 230 + Math.floor(i / 4) * 70;
            ui.button(x, y, 286, 58, name(id, L), () => { if (!used) { st.seq.push(id); st.msg = ""; sfx("tick"); } }, { fill: "#457B9D", size: 21, disabled: used }); });
          ui.text(T(L, "Pıtır'ın programı:", "Pıtır's program:"), 40, 384, { size: 22, weight: 900 });
          for (let i = 0; i < 8; i++) { const x = 40 + (i % 4) * 300, y = 420 + Math.floor(i / 4) * 70, id = st.seq[i];
            ui.rect(x, y, 286, 58, { fill: id ? "#fff" : "#F3EEFB", stroke: id ? "#457B9D" : "#D9CFEA", lw: 3, r: 14 });
            ui.text((i + 1) + ". " + (id ? name(id, L) : ""), x + 14, y + 29, { size: 20, baseline: "middle", weight: 800, maxW: 266, maxLines: 1 });
            if (id) ui.hit(x, y, 286, 58, () => { st.seq.splice(i, 1); st.msg = ""; }); }
          ui.button(40, 576, 240, 62, T(L, "▶ Çalıştır", "▶ Run"), () => { const e = check(L); if (e) { st.msg = e; sfx("no"); } else { const key = st.seq.join(","); const isNew = !st.found.has(key); st.found.add(key); st.msg = T(L, "Pıtır okula hazır! ", "Pıtır is ready for school! ") + (isNew ? T(L, "Yeni bir doğru sıra buldun.", "You found a new correct order.") : T(L, "Bu sırayı daha önce buldun.", "You found this order before.")); st.okSeq = true; sfx("ok"); maybe(); } }, { fill: OK, size: 24 });
          ui.button(296, 576, 200, 62, T(L, "Temizle", "Clear"), () => { st.seq = []; st.msg = ""; }, { fill: "#8C7BA5", size: 22 });
          if (st.msg) ui.text(st.msg, 520, 586, { size: 22, weight: 900, maxW: 720, maxLines: 2, color: st.msg.startsWith("Pıtır okula") || st.msg.startsWith("Pıtır is") ? OK : BAD });
          ui.text(T(L, "Farklı doğru sıra: ", "Different correct orders found: ") + st.found.size, 40, 672, { size: 22, weight: 800 });
          ui.text(T(L, "Tek bir doğru sıra yok. Kaç farklı doğru sıra olabilir?", "There is no single correct order. How many different correct orders can there be?"), 40, 712, { size: 21, color: MUTED, maxW: 1200 });
        } else if (st.tab === "karar") {
          const cold = st.temp < 10;
          ui.rect(60, 190, 90, 330, { fill: "#fff", stroke: INK, lw: 3, r: 40 }); const lvl = (st.temp + 10) / 40; ui.rect(84, 190 + 270 * (1 - lvl), 42, 270 * lvl + 40, { fill: "#E63946", r: 18 });
          ui.text(st.temp + "°C", 105, 538, { size: 34, align: "center", weight: 900 });
          const fx = 600; ui.rect(fx - 90, 190, 180, 56, { fill: "#2A6F62", r: 28 }); ui.text(T(L, "Başla", "Start"), fx, 218, { size: 22, align: "center", baseline: "middle", color: "#fff", weight: 900 });
          ui.line(fx, 246, fx, 300); const c = ui.c; c.beginPath(); c.moveTo(fx, 300); c.lineTo(fx + 170, 370); c.lineTo(fx, 440); c.lineTo(fx - 170, 370); c.closePath(); c.fillStyle = "#E9C46A"; c.fill();
          ui.text(T(L, "Sıcaklık 10 °C'den düşük mü?", "Is it colder than 10 °C?"), fx, 370, { size: 20, align: "center", baseline: "middle", weight: 900, maxW: 230, maxLines: 2 });
          ui.line(fx - 170, 370, fx - 260, 370); ui.line(fx - 260, 370, fx - 260, 480); ui.line(fx + 170, 370, fx + 260, 370); ui.line(fx + 260, 370, fx + 260, 480);
          ui.text(T(L, "EVET", "YES"), fx - 215, 350, { size: 18, align: "center", weight: 900 }); ui.text(T(L, "HAYIR", "NO"), fx + 215, 350, { size: 18, align: "center", weight: 900 });
          ui.button(fx - 380, 480, 240, 70, T(L, "Mont giy", "Put on a coat"), () => { const ok = cold; st.dmsg = ok ? "ok" : "bad"; if (ok) { st.dset.add(st.temp); st.dok = st.dset.size; } sfx(ok ? "ok" : "no"); if (ok) { maybe(); } }, { fill: "#457B9D", size: 22 });
          ui.button(fx + 140, 480, 240, 70, T(L, "Tişörtle çık", "Go in a T-shirt"), () => { const ok = !cold; st.dmsg = ok ? "ok" : "bad"; if (ok) { st.dset.add(st.temp); st.dok = st.dset.size; } sfx(ok ? "ok" : "no"); if (ok) { maybe(); } }, { fill: "#F4A261", size: 22 });
          if (st.dmsg) ui.text(st.dmsg === "ok" ? T(L, "Doğru dal! Pıtır havaya göre giyindi.", "Right branch! Pıtır is dressed for the weather.") : T(L, "Termometreye yeniden bak: " + st.temp + " sayısı 10'dan " + (cold ? "küçük." : "küçük değil."), "Look at the thermometer again: " + st.temp + (cold ? " is less than 10." : " is not less than 10.")), fx - 380, 590, { size: 22, weight: 900, maxW: 760, color: st.dmsg === "ok" ? OK : BAD });
          ui.button(fx - 380, 660, 300, 58, T(L, "Yeni sabah (yeni sıcaklık)", "New morning (new temperature)"), newTemp, { fill: "#8C7BA5", size: 19 });
          ui.text(T(L, "Karar kutusu (eşkenar dörtgen) bir soru sorar; cevaba göre akış iki yoldan birine gider.", "A decision box (diamond) asks a question; the flow takes one of two paths depending on the answer."), 1010, 200, { size: 20, maxW: 240, maxLines: 8, color: MUTED });
          ui.text(T(L, "Doğru karar: ", "Correct decisions: ") + Math.min(st.dok, 2) + " / 2", 1010, 420, { size: 22, weight: 900 });
        } else {
          const sx = 80, sy = 640, w = 80, h = 50, ran = st.run >= 0 ? st.run : (st.runEnd || 0);
          for (let i = 0; i < st.need; i++) ui.rect(sx + i * w, sy - (i + 1) * h, w, (i + 1) * h, { fill: i % 2 ? "#D7C3EA" : "#E0C3FC", stroke: "#7B2CBF", lw: 2, r: 4 });
          ui.rect(sx + st.need * w, sy - st.need * h - 60, 120, st.need * h + 60, { fill: "#B5523B", r: 6 }); ui.text(T(L, "OKUL", "SCHOOL"), sx + st.need * w + 60, sy - st.need * h - 34, { size: 20, align: "center", baseline: "middle", weight: 900, color: "#fff" });
          const pos = Math.min(ran, st.need + 2), px = sx - 40 + pos * w + 45, py = sy - Math.min(pos, st.need) * h - 30;
          ui.rect(px - 22, py - 22, 44, 40, { fill: "#FFB703", stroke: INK, lw: 3, r: 10 }); ui.circle(px - 9, py - 4, 5, INK); ui.circle(px + 9, py - 4, 5, INK); ui.line(px, py - 22, px, py - 34, INK, 3); ui.circle(px, py - 36, 5, "#E63946");
          const rx = 820;
          ui.rect(rx, 190, 420, 230, { fill: "#fff", stroke: "#7B2CBF", lw: 4, r: 18 });
          ui.text(T(L, "TEKRARLA", "REPEAT"), rx + 24, 212, { size: 24, weight: 900, color: "#7B2CBF" });
          ui.button(rx + 200, 200, 60, 50, "−", () => { st.rep = Math.max(1, st.rep - 1); st.lmsg = ""; }, { fill: "#7B2CBF", size: 30 });
          ui.text(st.rep, rx + 300, 226, { size: 36, align: "center", baseline: "middle", weight: 900 });
          ui.button(rx + 340, 200, 60, 50, "+", () => { st.rep = Math.min(9, st.rep + 1); st.lmsg = ""; }, { fill: "#7B2CBF", size: 30 });
          ui.text(T(L, "kez", "times"), rx + 24, 256, { size: 22, weight: 800, color: MUTED });
          ui.rect(rx + 40, 300, 340, 60, { fill: "#457B9D", r: 12 }); ui.text(T(L, "Bir basamak çık", "Climb one step"), rx + 210, 330, { size: 22, align: "center", baseline: "middle", weight: 900, color: "#fff" });
          ui.button(rx, 440, 200, 62, T(L, "▶ Çalıştır", "▶ Run"), () => { if (st.run < 0) { st.run = 0; st.at = 0; st.lmsg = ""; } }, { fill: OK, size: 24 });
          ui.button(rx + 220, 440, 200, 62, T(L, "Yeni merdiven", "New stairs"), newStairs, { fill: "#8C7BA5", size: 20 });
          if (st.lmsg) ui.text(st.lmsg === "ok" ? T(L, "Okula vardı! Tek blok, " + st.need + " kez tekrar.", "Arrived at school! One block repeated " + st.need + " times.") : st.lmsg === "az" ? T(L, "Pıtır durdu ama okula varamadı.", "Pıtır stopped before reaching school.") : T(L, "Pıtır fazla adım attı ve okulun duvarına takıldı.", "Pıtır took too many steps and bumped into the school wall."), rx, 524, { size: 22, weight: 900, maxW: 420, color: st.lmsg === "ok" ? OK : BAD });
          ui.text(T(L, "Aynı komutu tekrar tekrar yazmak yerine döngü kullanırız. Merdiveni say, döngüyü ayarla.", "Instead of writing the same command again and again we use a loop. Count the stairs and set the loop."), 40, 120 + 60, { size: 21, maxW: 740, maxLines: 2, color: MUTED });
        }
      }
    };
    function maybe() { if (st.okSeq && st.dok >= 2 && st.lok) env.award(); }
  },

  // ───────── Sıralama ağı: 6 hat, 12 karşılaştırıcı, 5 kademe ─────────
  siralama(S, env) {
    const NET = [[[0, 5], [1, 3], [2, 4]], [[1, 2], [3, 4]], [[0, 3], [2, 5]], [[0, 1], [2, 3], [4, 5]], [[1, 2], [3, 4]]];
    const st = { a: [], stage: 0, swaps: [], auto: false, at: 0, start: [] };
    const set = arr => { st.a = arr.slice(); st.start = arr.slice(); st.stage = 0; st.swaps = []; st.auto = false; };
    const rand = () => shuffle([3, 9, 14, 21, 27, 35, 42, 50, 58, 66, 73, 88]).slice(0, 6);
    const step = () => { if (st.stage >= NET.length) return; st.swaps = []; NET[st.stage].forEach(([i, j]) => { if (st.a[i] > st.a[j]) { [st.a[i], st.a[j]] = [st.a[j], st.a[i]]; st.swaps.push(i, j); } }); st.stage++; sfx(st.swaps.length ? "grab" : "tick");
      if (st.stage === NET.length) { sfx("ok"); env.award(); } };
    set(rand());
    return {
      demo() { set(rand()); st.auto = true; st.at = 0; },
      update(dt) { if (!st.auto) return; st.at += dt; if (st.at > 1.1) { st.at = 0; step(); if (st.stage >= NET.length) st.auto = false; env.redraw(); } },
      draw(ui) {
        const L = env.lang(), col = env.color, x0 = 160, x1 = 900, y0 = 170, dy = 82;
        for (let i = 0; i < 6; i++) { const y = y0 + i * dy; ui.line(x0, y, x1, y, "#9a8fae", 4);
          ui.rect(40, y - 28, 100, 56, { fill: "#fff", stroke: "#E6DCCB", r: 12 }); ui.text(st.start[i], 90, y, { size: 26, align: "center", baseline: "middle", weight: 800, color: MUTED });
          ui.rect(x1 + 20, y - 30, 110, 60, { fill: st.swaps.includes(i) ? "#FAD4CC" : "#fff", stroke: st.stage === NET.length ? OK : col, lw: 4, r: 12 });
          ui.text(st.a[i], x1 + 75, y, { size: 30, align: "center", baseline: "middle", weight: 900 }); }
        NET.forEach((stg, s) => { const xs = x0 + 70 + s * 140; stg.forEach(([i, j], k) => { const x = xs + (k % 2 ? 26 : 0) + (k === 2 ? 52 : 0), done = s < st.stage, c = done ? OK : s === st.stage ? "#F4A261" : "#c9bfd8";
          ui.line(x, y0 + i * dy, x, y0 + j * dy, c, 6); ui.circle(x, y0 + i * dy, 10, c); ui.circle(x, y0 + j * dy, 10, c); });
          ui.text((s + 1) + ".", xs + 20, y0 + 6 * dy - 30, { size: 20, align: "center", weight: 900, color: s < st.stage ? OK : MUTED }); });
        ui.text(T(L, "Kademe: ", "Stage: ") + st.stage + " / 5", x0, 120, { size: 24, weight: 900 });
        const rx = 1060, rw = 180;
        ui.button(rx, 116, rw, 56, T(L, "Adım", "Step"), () => { st.auto = false; step(); }, { fill: OK, size: 24, disabled: st.stage >= NET.length });
        ui.button(rx, 184, rw, 56, T(L, "▶ Oynat", "▶ Play"), () => { st.auto = true; st.at = 1; }, { fill: "#457B9D", size: 22, disabled: st.stage >= NET.length });
        ui.button(rx, 252, rw, 56, T(L, "Karışık", "Random"), () => set(rand()), { fill: col, size: 22 });
        ui.button(rx, 320, rw, 56, T(L, "Ters dizi", "Reversed"), () => set([66, 50, 42, 27, 14, 3]), { fill: col, size: 22 });
        ui.button(rx, 388, rw, 56, T(L, "Baştan", "Reset"), () => set(st.start), { fill: "#8C7BA5", size: 22 });
        ui.rect(40, 680, 1200, 106, { fill: "#F3EEFB", r: 18 });
        ui.text(st.stage === NET.length ? T(L, "Sıralandı! 12 karşılaştırıcı yalnızca 5 kademede çalıştı, çünkü aynı kademedekiler aynı anda (paralel) çalışır. Her karşılaştırıcı küçük sayıyı üste, büyük sayıyı alta gönderir.", "Sorted! The 12 comparators worked in only 5 stages, because those in the same stage work at the same time (in parallel). Each comparator sends the smaller number up and the larger one down.")
          : T(L, "Dikey çubuk bir karşılaştırıcıdır: iki hattaki sayıları karşılaştırır, küçüğü üste alır. Turuncu çubuklar sıradaki kademe.", "A vertical bar is a comparator: it compares the numbers on two lines and puts the smaller one on top. Orange bars are the next stage."), 60, 696, { size: 21, maxW: 1160, maxLines: 3 });
      }
    };
  },

  // ───────── Terazi yarışı: en ağır kutuyu en az tartıyla bul ─────────
  terazi(S, env) {
    const IDS = "ABCÇDEFG".split("");
    const st = { w: [], pick: [], cnt: 0, last: null, log: [], msg: "", wins: 0, cand: -1, lost: new Set() };
    const reset = () => { st.w = shuffle([1, 2, 3, 4, 5, 6, 7, 8]); st.pick = []; st.cnt = 0; st.last = null; st.log = []; st.msg = ""; st.cand = -1; st.lost = new Set(); };
    reset();
    return {
      demo() { reset(); },
      draw(ui) {
        const L = env.lang(), col = env.color;
        // terazi
        const cx = 420, cy = 300; let tilt = 0; if (st.last) tilt = st.w[st.last[0]] > st.w[st.last[1]] ? -0.18 : 0.18;
        ui.rect(cx - 10, cy, 20, 230, { fill: "#6D4C41", r: 6 }); ui.rect(cx - 90, cy + 230, 180, 20, { fill: "#5D4037", r: 6 });
        const ex = Math.cos(tilt) * 230, ey = Math.sin(tilt) * 230; ui.line(cx - ex, cy - ey, cx + ex, cy + ey, "#6D4C41", 12);
        [[-1, 0], [1, 1]].forEach(([sg, k]) => { const px = cx + sg * ex, py = cy + sg * ey; ui.line(px, py, px - 50, py + 80, "#6D4C41", 3); ui.line(px, py, px + 50, py + 80, "#6D4C41", 3);
          ui.rect(px - 80, py + 80, 160, 14, { fill: "#C9B28A", r: 6 }); if (st.last) { const b = st.last[k]; ui.rect(px - 40, py + 6, 80, 74, { fill: "#E9C46A", stroke: INK, lw: 3, r: 10 }); ui.text(IDS[b], px, py + 44, { size: 34, align: "center", baseline: "middle", weight: 900 }); } });
        ui.text(T(L, "Kutular aynı görünüyor ama ağırlıkları farklı. Terazide iki kutu karşılaştır; en ağırını en az tartıyla bul.", "The boxes look alike but weigh differently. Compare two boxes on the balance; find the heaviest with as few weighings as possible."), 40, 116, { size: 21, maxW: 760, maxLines: 3, color: MUTED });
        // kutular
        IDS.forEach((id, i) => { const x = 40 + i * 96, y = 600, sel = st.pick.includes(i), cand = st.cand === i;
          ui.rect(x, y, 84, 84, { fill: cand ? "#FFB703" : sel ? "#F4A261" : "#E9C46A", stroke: INK, lw: sel || cand ? 5 : 3, r: 12 }); ui.text(id, x + 42, y + 42, { size: 36, align: "center", baseline: "middle", weight: 900 });
          ui.hit(x, y, 84, 84, () => { st.msg = ""; if (sel) st.pick = st.pick.filter(k => k !== i); else { st.pick.push(i); if (st.pick.length > 2) st.pick.shift(); } st.cand = i; sfx("tick"); }); });
        ui.text(T(L, "Kutuya dokun: seç. İki kutu seçince tart.", "Tap a box to select it. With two selected, weigh them."), 40, 700, { size: 20, color: MUTED });
        const rx = 830, rw = 410;
        ui.button(rx, 116, rw, 64, T(L, "⚖ Tart", "⚖ Weigh") + (st.pick.length === 2 ? " " + IDS[st.pick[0]] + " – " + IDS[st.pick[1]] : ""), () => { if (st.pick.length !== 2) { st.msg = T(L, "İki kutu seç.", "Select two boxes."); return; } st.last = st.pick.slice(); st.cnt++; const [a, b] = st.last, h = st.w[a] > st.w[b] ? a : b; st.lost.add(h === a ? b : a); st.log.unshift(IDS[a] + " – " + IDS[b] + ": " + IDS[h] + T(L, " daha ağır", " is heavier")); st.log.length = Math.min(st.log.length, 7); sfx("grab"); st.cand = h; }, { fill: col, size: 24, disabled: st.pick.length !== 2 });
        ui.text(T(L, "Tartı sayısı: ", "Weighings: ") + st.cnt, rx, 200, { size: 26, weight: 900 });
        st.log.forEach((s, i) => ui.text(s, rx, 244 + i * 32, { size: 21, weight: 800, color: i ? MUTED : INK }));
        ui.button(rx, 480, rw, 62, T(L, "En ağır bu: ", "This is the heaviest: ") + (st.cand >= 0 ? IDS[st.cand] : "?"), () => { if (st.cand < 0) return; const c = st.cand;
          if (st.lost.has(c)) { st.msg = T(L, IDS[c] + " bir tartıda kaybetti; en ağır olamaz.", IDS[c] + " lost a weighing, so it cannot be the heaviest."); sfx("no"); return; }
          const open = IDS.filter((_, i) => i !== c && !st.lost.has(i)); if (open.length) { st.msg = T(L, "Henüz emin olamazsın: " + open.join(", ") + " hiç kaybetmedi. Diğer 7 kutunun her biri en az bir kez kaybetmeli.", "You cannot be sure yet: " + open.join(", ") + " never lost. Each of the other 7 boxes must lose at least once."); sfx("no"); return; }
          st.msg = T(L, "Doğru! " + IDS[c] + " en ağır kutu. " + st.cnt + " tartı kullandın.", "Correct! " + IDS[c] + " is the heaviest. You used " + st.cnt + " weighings.") + (st.cnt === 7 ? T(L, " Bu en az sayı!", " That is the minimum!") : T(L, " 7 tartıyla da olur.", " It can be done with 7.")); sfx("ok"); env.award(); }, { fill: OK, size: 22, disabled: st.cand < 0 });
        ui.button(rx, 556, rw, 56, T(L, "Yeni kutular", "New boxes"), reset, { fill: "#8C7BA5", size: 22 });
        if (st.msg) ui.text(st.msg, rx, 628, { size: 21, weight: 900, maxW: rw, maxLines: 3, color: st.msg.startsWith("Doğru") || st.msg.startsWith("Correct") ? OK : BAD });
        ui.text(T(L, "İpucu: Kazanan kutuyu tut, sıradaki kutuyla tart. Her tartı bir kutuyu eler.", "Hint: keep the winner and weigh it against the next box. Each weighing knocks out one box."), rx, 720, { size: 18, maxW: rw, maxLines: 3, color: MUTED });
      }
    };
  },

  // ───────── Kibrit örüntüsü: tablo, kural, akış şeması ─────────
  kibrit(S, env) {
    const PAT = [
      { id: "cizgi", tr: "Kibrit çiftleri", en: "Matchstick pairs", a: 2, d: 2, rule: "2n" },
      { id: "ucgen", tr: "Üçgen dizisi", en: "Row of triangles", a: 3, d: 2, rule: "2n + 1" },
      { id: "kare", tr: "Kare dizisi", en: "Row of squares", a: 4, d: 3, rule: "3n + 1" }];
    const RULES = ["n + 2", "2n", "2n + 1", "3n", "3n + 1", "n + 3"];
    const st = { p: 0, steps: 3, guess: null, solved: new Set(), run: -1, out: [], at: 0, msg: "" };
    const P = () => PAT[st.p], term = n => P().a + (n - 1) * P().d, LIM = 18;
    const match = (ui, x, y, ang) => { const c = ui.c, L2 = 46; c.save(); c.translate(x, y); c.rotate(ang); c.fillStyle = "#E9C46A"; c.fillRect(-L2 / 2, -3, L2, 6); c.fillStyle = "#D62828"; c.beginPath(); c.arc(L2 / 2, 0, 5, 0, 7); c.fill(); c.restore(); };
    const drawPat = (ui, n, x, y) => { const s = 46;
      if (P().id === "kare") { for (let i = 0; i <= n; i++) match(ui, x + i * s, y + s / 2, Math.PI / 2); for (let i = 0; i < n; i++) { match(ui, x + i * s + s / 2, y, 0); match(ui, x + i * s + s / 2, y + s, 0); } }
      else if (P().id === "ucgen") { // n üçgen sırayla yukarı ve aşağı bakar: n + 1 eğik + n yatay = 2n + 1 kibrit
        const hw = 23, th = 40, Pt = j => [x + j * hw, j % 2 ? y : y + th];
        for (let j = 0; j <= n; j++) { const [x1, y1] = Pt(j), [x2, y2] = Pt(j + 1); match(ui, (x1 + x2) / 2, (y1 + y2) / 2, Math.atan2(y2 - y1, x2 - x1)); }
        for (let i = 0; i < n; i++) { const [x1, y1] = Pt(i), [x2] = Pt(i + 2); match(ui, (x1 + x2) / 2, y1, 0); } }
      else { for (let i = 0; i < n; i++) { match(ui, x + i * 34, y + s / 2, Math.PI / 2); match(ui, x + i * 34 + 14, y + s / 2, Math.PI / 2); } } };
    return {
      demo() { st.run = 0; st.out = []; st.at = 0; },
      update(dt) { if (st.run < 0) return; st.at += dt; if (st.at > 0.55) { st.at = 0; const v = term(st.out.length + 1); st.out.push(v); if (v > LIM) { st.run = -1; sfx("ok"); } else sfx("tick"); env.redraw(); } },
      draw(ui) {
        const L = env.lang(), col = env.color;
        PAT.forEach((p, i) => ui.button(40 + i * 236, 112, 226, 52, T(L, p.tr, p.en) + (st.solved.has(i) ? " ✓" : ""), () => { st.p = i; st.guess = null; st.msg = ""; st.out = []; st.run = -1; }, { active: st.p === i, fill: col, size: 20 }));
        // ilk üç adım
        let px = 40; for (let n = 1; n <= 3; n++) { ui.text(T(L, n + ". adım", "Step " + n), px, 186, { size: 20, weight: 900, color: MUTED }); drawPat(ui, n, px + 10, 230); px += n * 56 + 110; }
        // tablo
        const tx = 40, ty = 330; ui.text(T(L, "Adım", "Step"), tx, ty, { size: 20, weight: 900 }); ui.text(T(L, "Kibrit", "Matches"), tx, ty + 48, { size: 20, weight: 900 });
        for (let n = 1; n <= 6; n++) { const x = tx + 90 + (n - 1) * 74; ui.text(n, x + 30, ty, { size: 22, align: "center", weight: 800 }); ui.rect(x, ty + 38, 60, 44, { fill: n <= st.steps ? "#fff" : "#F3EEFB", stroke: "#E6DCCB", r: 10 }); if (n <= st.steps) ui.text(term(n), x + 30, ty + 60, { size: 24, align: "center", baseline: "middle", weight: 900 }); }
        ui.button(tx + 540, ty + 34, 60, 52, "+", () => { st.steps = Math.min(6, st.steps + 1); }, { fill: "#457B9D", size: 28 });
        ui.text(T(L, "Her adımda kaç kibrit ekleniyor? n. adımın kuralı hangisi?", "How many matches does each step add? Which rule gives step n?"), 40, 430, { size: 21, weight: 800, maxW: 640, maxLines: 2 });
        RULES.forEach((r, i) => ui.button(40 + (i % 3) * 210, 470 + Math.floor(i / 3) * 62, 198, 52, r, () => { st.guess = r; const ok = r === P().rule; st.msg = ok ? T(L, "Doğru! ", "Correct! ") + r + " → " + [1, 2, 3].map(n => term(n)).join(", ") + T(L, ", … 10. adım: ", ", … step 10: ") + term(10) : T(L, "Bir adımı dene: n = 2 için kural " + P().a + " + " + P().d + " = " + term(2) + " vermeli.", "Test one step: for n = 2 the rule should give " + term(2) + "."); sfx(ok ? "ok" : "no"); if (ok) { st.solved.add(st.p); if (st.solved.size >= 2) env.award(); } }, { fill: st.guess === r ? (r === P().rule ? OK : BAD) : "#8C7BA5", size: 24 }));
        if (st.msg) ui.text(st.msg, 40, 604, { size: 21, weight: 900, maxW: 640, maxLines: 2, color: st.msg.startsWith("Doğru") || st.msg.startsWith("Correct") ? OK : BAD });
        // akış şeması
        const fx = 950, c = ui.c, box = (y, s, fill, shape) => { if (shape === "o") { c.beginPath(); c.ellipse(fx, y, 150, 26, 0, 0, 7); c.fillStyle = fill; c.fill(); } else if (shape === "d") { c.beginPath(); c.moveTo(fx, y - 38); c.lineTo(fx + 170, y); c.lineTo(fx, y + 38); c.lineTo(fx - 170, y); c.closePath(); c.fillStyle = fill; c.fill(); } else ui.rect(fx - 150, y - 26, 300, 52, { fill, r: 10 }); ui.text(s, fx, y, { size: 18, align: "center", baseline: "middle", weight: 900, color: "#fff", maxW: 280, maxLines: 2 }); };
        const arrow = (x1, y1, x2, y2) => { ui.line(x1, y1, x2, y2, INK, 3); const a = Math.atan2(y2 - y1, x2 - x1); c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - 12 * Math.cos(a - 0.45), y2 - 12 * Math.sin(a - 0.45)); c.lineTo(x2 - 12 * Math.cos(a + 0.45), y2 - 12 * Math.sin(a + 0.45)); c.closePath(); c.fillStyle = INK; c.fill(); };
        arrow(fx, 226, fx, 276); arrow(fx, 328, fx, 382); arrow(fx, 434, fx, 436); arrow(fx, 510, fx, 566);
        box(200, T(L, "Başla", "Start"), "#2A6F62", "o"); box(302, "t = " + P().a, "#457B9D");
        c.beginPath(); c.moveTo(fx - 130, 382); c.lineTo(fx + 150, 382); c.lineTo(fx + 130, 434); c.lineTo(fx - 150, 434); c.closePath(); c.fillStyle = "#457B9D"; c.fill(); ui.text(T(L, "t'yi yazdır", "Print t"), fx, 408, { size: 18, align: "center", baseline: "middle", weight: 900, color: "#fff" });
        box(472, "t > " + LIM + " ?", "#C98A1A", "d"); box(592, "t = t + " + P().d, "#457B9D");
        arrow(fx + 170, 472, fx + 205, 472); c.beginPath(); c.ellipse(fx + 248, 472, 42, 22, 0, 0, 7); c.fillStyle = "#B5523B"; c.fill(); ui.text(T(L, "Bitir", "Stop"), fx + 248, 472, { size: 18, align: "center", baseline: "middle", weight: 900, color: "#fff" });
        ui.text(T(L, "evet", "yes"), fx + 176, 440, { size: 18, weight: 900 });
        ui.line(fx - 150, 592, fx - 200, 592, INK, 3); ui.line(fx - 200, 592, fx - 200, 408, INK, 3); arrow(fx - 200, 408, fx - 140, 408); ui.text(T(L, "hayır", "no"), fx + 12, 528, { size: 18, weight: 900 });
        ui.text(T(L, "t: kibrit sayısı", "t: matches"), fx - 200, 650 - 4, { size: 18, color: MUTED, weight: 800 });
        ui.button(fx - 40, 640, 300, 56, T(L, "▶ Akışı çalıştır", "▶ Run the flowchart"), () => { st.run = 0; st.out = []; st.at = 0; }, { fill: OK, size: 22 });
        ui.text(st.out.join(", ") + (st.run < 0 && st.out.length ? T(L, "  (dur: son yazdırılan " + st.out[st.out.length - 1] + " > " + LIM + ")", "  (stop: last printed " + st.out[st.out.length - 1] + " > " + LIM + ")") : ""), 690, 716, { size: 22, weight: 900, maxW: 560, maxLines: 2, color: "#3D3B6E" });
      }
    };
  }
};
