// Evlerin duvar tabloları: her evin konusuna uygun iki tablo (A: dikey, B: yatay).
// Hepsi canvas ile çizilir; dosya yok. drawArt(evId, "A"|"B", ctx, w, h, FONT)
const INK = "#3b2f4a", RED = "#b5473a", TEAL = "#2f6f73", GOLD = "#c98a1a", BLUE = "#2F6690", GREEN = "#3A7D44", PURPLE = "#6a3fa0";

function paper(c, w, h, bg = "#f7f1e3") { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = "#8a7a60"; c.lineWidth = 2; c.strokeRect(14, 14, w - 28, h - 28); }
function cap(c, w, h, F, s, size = 26, y = h - 34, col = INK) { c.fillStyle = col; c.font = `800 ${size}px ${F}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(s, w / 2, y); }
function txt(c, F, s, x, y, size = 22, col = INK, wt = 700, al = "center") { c.fillStyle = col; c.font = `${wt} ${size}px ${F}`; c.textAlign = al; c.textBaseline = "middle"; c.fillText(s, x, y); }
function poly(c, cx, cy, r, n, rot = -Math.PI / 2) { c.beginPath(); for (let i = 0; i < n; i++) { const a = rot + i * 2 * Math.PI / n; i ? c.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)) : c.moveTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); } c.closePath(); }
const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };

const ART = {
  // ── Doğal Sayılar Evi ──
  dogal: {
    A(c, w, h, F) { paper(c, w, h); txt(c, F, "Eratosthenes Kalburu", w / 2, 44, 24, INK, 800);
      const n0 = 1, cols = 6, s = 50, x0 = (w - cols * s) / 2, y0 = 72;
      for (let i = 0; i < 30; i++) { const n = n0 + i, x = x0 + (i % cols) * s, y = y0 + Math.floor(i / cols) * s, p = isPrime(n);
        c.fillStyle = p ? "#f4c27a" : "#ece3d0"; c.fillRect(x + 3, y + 3, s - 6, s - 6); if (p) { c.strokeStyle = RED; c.lineWidth = 3; c.strokeRect(x + 4, y + 4, s - 8, s - 8); }
        txt(c, F, String(n), x + s / 2, y + s / 2 + 1, 20, p ? RED : "#8a7f70", p ? 900 : 600); }
      cap(c, w, h, F, "Asallar: 2, 3, 5, 7, 11, 13…", 22, h - 52); txt(c, F, "1 asal değildir.", w / 2, h - 28, 17, "#6b5f80", 700); },
    B(c, w, h, F) { paper(c, w, h, "#eef4f7"); const L = ["yüzler", "onlar", "birler"], D = ["4", "0", "5"], col = [RED, TEAL, BLUE];
      for (let i = 0; i < 3; i++) { const x = 70 + i * 122; c.fillStyle = col[i]; c.globalAlpha = 0.14; c.fillRect(x - 50, 44, 100, 120); c.globalAlpha = 1; txt(c, F, D[i], x, 104, 80, col[i], 900); txt(c, F, L[i], x, 186, 20, INK, 700); }
      cap(c, w, h, F, "405 = 4 × 100 + 0 × 10 + 5", 21, h - 40); }
  },
  // ── Sayı Karakterleri Evi ──
  karakter: {
    A(c, w, h, F) { paper(c, w, h, "#fbf5e6"); txt(c, F, "Mükemmel Sayı", w / 2, 46, 26, INK, 800);
      const pts = [[0, 0], [1, 0], [-1, 0], [0.5, 0.87], [-0.5, 0.87], [0.5, -0.87], [-0.5, -0.87]], R = 46, cx = w / 2, cy = 200;
      pts.forEach(([u, v], i) => { poly(c, cx + u * R * 1.75, cy + v * R * 1.75, R, 6, 0); c.fillStyle = i ? "#f2c14e" : "#e09f1f"; c.fill(); c.strokeStyle = "#9c6b12"; c.lineWidth = 3; c.stroke(); });
      txt(c, F, "6", cx, cy + 2, 46, "#5a3d05", 900);
      [["1", 1, 0], ["2", -1, 0], ["3", 0.5, 0.87]].forEach(([s, u, v]) => txt(c, F, s, cx + u * R * 1.75, cy + v * R * 1.75 + 2, 30, "#5a3d05", 800));
      cap(c, w, h, F, "6 = 1 + 2 + 3", 30, h - 70); txt(c, F, "Kendisi hariç bölenlerinin toplamı", w / 2, h - 36, 16, "#6b5f80", 700); },
    B(c, w, h, F) { paper(c, w, h, "#f3eefb"); txt(c, F, "Palindrom", w / 2, 46, 24, INK, 800);
      const s = "12321"; for (let i = 0; i < 5; i++) txt(c, F, s[i], 82 + i * 55, 124, 64, i === 2 ? PURPLE : INK, 900);
      c.strokeStyle = PURPLE; c.setLineDash([6, 6]); c.lineWidth = 3; c.beginPath(); c.moveTo(w / 2, 76); c.lineTo(w / 2, 172); c.stroke(); c.setLineDash([]);
      cap(c, w, h, F, "Tersten okununca da aynı", 21, h - 44); }
  },
  // ── Kesirler Evi ──
  kesirler: {
    A(c, w, h, F) { paper(c, w, h); txt(c, F, "Yarımın Yarısı", w / 2, 44, 24, INK, 800);
      const x0 = 50, y0 = 74, W = w - 100, H = 260; let x = x0, y = y0, ww = W, hh = H; const C = ["#e76f51", "#f4a261", "#e9c46a", "#2a9d8f", "#5aa9e6", "#9b5de5"], lab = ["1/2", "1/4", "1/8", "1/16", "", ""];
      for (let i = 0; i < 6; i++) { c.fillStyle = C[i]; if (i % 2 === 0) { c.fillRect(x, y, ww / 2, hh); if (lab[i]) txt(c, F, lab[i], x + ww / 4, y + hh / 2, i ? 22 : 34, "#fff", 900); x += ww / 2; ww /= 2; }
        else { c.fillRect(x, y, ww, hh / 2); if (lab[i]) txt(c, F, lab[i], x + ww / 2, y + hh / 4, 24, "#fff", 900); y += hh / 2; hh /= 2; } }
      c.fillStyle = "#ece3d0"; c.fillRect(x, y, ww, hh); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(x0, y0, W, H);
      cap(c, w, h, F, "1/2 + 1/4 + 1/8 + … = 1", 22, h - 54); txt(c, F, "Kalan parça her adımda yarıya iner.", w / 2, h - 28, 15, "#6b5f80", 700); },
    B(c, w, h, F) { paper(c, w, h, "#eef7f1"); const x0 = 40, W = w - 80;
      for (let i = 0; i < 4; i++) { c.fillStyle = i < 3 ? "#2a9d8f" : "#dfe9e4"; c.fillRect(x0 + i * W / 4 + 2, 60, W / 4 - 4, 70); }
      txt(c, F, "3/4 = 0,75 = %75", w / 2, 176, 30, INK, 900); cap(c, w, h, F, "Aynı miktar, üç yazılış", 18, h - 40, "#6b5f80"); }
  },
  // ── Örüntü Evi ──
  oruntu: {
    A(c, w, h, F) { paper(c, w, h); // altın sarmal: her çeyrek turda φ kat büyür
      c.strokeStyle = RED; c.lineWidth = 5; c.beginPath(); for (let t = 0; t <= 4.25 * Math.PI; t += 0.04) { const r = 3.0 * Math.pow(1.618034, 2 * t / Math.PI), x = w / 2 + r * Math.cos(t), y = h / 2 - 20 + r * Math.sin(t); t ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
      cap(c, w, h, F, "φ ≈ 1,618", 34, h - 70); txt(c, F, "Altın oran sarmalı", w / 2, h - 36, 18, "#6b5f80", 700); },
    B(c, w, h, F) { paper(c, w, h, "#f3eefb"); const u = 18, X = 129, Y = 150; // Fibonacci kareleri: 1, 1, 2, 3, 5, 8 yan yana dizilir
      const sq = [[0, 0, 1], [1, 0, 1], [0, 1, 2], [-3, 0, 3], [-3, -5, 5], [2, -5, 8]];
      sq.forEach(([a, b, s], i) => { c.fillStyle = ["#e0c3fc", "#d2b3f7", "#b79cec", "#a084e0", "#8a6dd4", "#7356c4"][i]; c.fillRect(X + a * u, Y + b * u, s * u, s * u); c.strokeStyle = "#fff"; c.lineWidth = 2; c.strokeRect(X + a * u, Y + b * u, s * u, s * u); txt(c, F, String(s), X + (a + s / 2) * u, Y + (b + s / 2) * u + 1, s === 1 ? 12 : 12 + s * 3, s === 1 ? INK : "#fff", 900); });
      txt(c, F, "1, 1, 2, 3, 5, 8, 13…", w / 2, h - 40, 22, INK, 800); }
  },
  // ── Cebir Evi ──
  cebir: {
    A(c, w, h, F) { paper(c, w, h); txt(c, F, "Denge", w / 2, 44, 26, INK, 800);
      const cx = w / 2, by = 200; c.fillStyle = "#6D4C41"; c.fillRect(cx - 6, by, 12, 150); c.fillRect(cx - 60, by + 150, 120, 14); c.fillRect(cx - 140, by - 6, 280, 10);
      [-1, 1].forEach(s => { c.strokeStyle = "#6D4C41"; c.lineWidth = 2; c.beginPath(); c.moveTo(cx + s * 120, by); c.lineTo(cx + s * 120 - 56, by + 60); c.moveTo(cx + s * 120, by); c.lineTo(cx + s * 120 + 56, by + 60); c.stroke(); c.fillStyle = "#c9b28a"; c.fillRect(cx + s * 120 - 62, by + 60, 124, 8); });
      // sol kefe: x x + 3 birim; sağ kefe: 11 birim
      [0, 1].forEach(i => { c.fillStyle = PURPLE; c.fillRect(cx - 178 + i * 32, by + 22, 28, 38); txt(c, F, "x", cx - 164 + i * 32, by + 41, 20, "#fff", 900); });
      for (let i = 0; i < 3; i++) { c.fillStyle = GOLD; c.fillRect(cx - 110 + i * 14, by + 46, 12, 14); }
      for (let i = 0; i < 11; i++) { c.fillStyle = GOLD; c.fillRect(cx + 70 + (i % 6) * 17, by + 46 - Math.floor(i / 6) * 16, 14, 14); }
      cap(c, w, h, F, "2x + 3 = 11", 32, h - 72); txt(c, F, "İki kefeden de 3 al: 2x = 8, x = 4", w / 2, h - 36, 17, "#6b5f80", 700); },
    B(c, w, h, F) { paper(c, w, h, "#eef4f7"); txt(c, F, "İşlem Önceliği", w / 2, 50, 24, INK, 800);
      txt(c, F, "2 + 3 × 4 = 14", w / 2, 122, 38, TEAL, 900); txt(c, F, "Önce çarpma: 3 × 4 = 12", w / 2, 180, 19, INK, 700); cap(c, w, h, F, "Sonra toplama: 2 + 12 = 14", 19, h - 44, "#6b5f80"); }
  },
  // ── Şekiller Evi ──
  sekiller: {
    A(c, w, h, F) { paper(c, w, h); txt(c, F, "İç Açılar Toplamı", w / 2, 44, 24, INK, 800);
      [[3, "180°"], [4, "360°"], [5, "540°"], [6, "720°"]].forEach(([n, s], i) => { const y = 102 + i * 82; poly(c, 110, y, 32, n); c.fillStyle = ["#e76f51", "#2a9d8f", "#e9c46a", "#5aa9e6"][i]; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); txt(c, F, s, 250, y, 30, INK, 900, "center"); });
      cap(c, w, h, F, "(n − 2) × 180°", 26, h - 40); },
    B(c, w, h, F) { paper(c, w, h, "#fbf5e6"); const u = 15, P = [112, 188], Q = [P[0] + 3 * u, P[1]], R = [P[0], P[1] - 4 * u]; // 3-4-5 üçgeni ve kenarlarındaki kareler
      const grid = (x, y, nx, ny, col) => { for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { c.fillStyle = col; c.fillRect(x + i * u + 1, y + j * u + 1, u - 2, u - 2); } };
      grid(P[0], P[1], 3, 3, "#5aa9e6"); grid(P[0] - 4 * u, R[1], 4, 4, "#e9c46a");
      const n = [4 * u, -3 * u], S1 = [Q[0] + n[0], Q[1] + n[1]], S2 = [R[0] + n[0], R[1] + n[1]];
      c.beginPath(); c.moveTo(...Q); c.lineTo(...R); c.lineTo(...S2); c.lineTo(...S1); c.closePath(); c.fillStyle = "rgba(231,111,81,0.85)"; c.fill();
      c.beginPath(); c.moveTo(...P); c.lineTo(...Q); c.lineTo(...R); c.closePath(); c.fillStyle = "#f2ede4"; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
      txt(c, F, "9", P[0] + 1.5 * u, P[1] + 1.5 * u, 20, "#fff", 900); txt(c, F, "16", P[0] - 2 * u, R[1] + 2 * u, 20, "#5a3d05", 900); txt(c, F, "25", (Q[0] + S2[0]) / 2, (Q[1] + S2[1]) / 2, 20, "#fff", 900);
      txt(c, F, "9 + 16 = 25", 300, 110, 26, INK, 900); txt(c, F, "3² + 4² = 5²", 300, 150, 22, RED, 800); cap(c, w, h, F, "Pisagor bağıntısı", 18, h - 34, "#6b5f80"); }
  },
  // ── Ölçme Evi ──
  olcme: {
    A(c, w, h, F) { paper(c, w, h, "#eef4f7"); const cx = w / 2, cy = 196, r = 110;
      c.beginPath(); c.arc(cx, cy, r, 0, 7); c.strokeStyle = TEAL; c.lineWidth = 5; c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(cx, cy, 5, 0, 7); c.fill();
      c.strokeStyle = RED; c.lineWidth = 3; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + r, cy); c.stroke(); txt(c, F, "r", cx + r / 2, cy - 16, 26, RED, 900);
      txt(c, F, "π", cx, 64, 46, TEAL, 900); cap(c, w, h, F, "Çevre = 2 × π × r", 26, h - 70); txt(c, F, "π = 3,14159265…", w / 2, h - 36, 18, "#6b5f80", 700); },
    B(c, w, h, F) { paper(c, w, h, "#fbf5e6"); const A = [70, 200], B = [320, 200], C = [210, 60];
      c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.lineTo(...C); c.closePath(); c.fillStyle = "#f4dcc4"; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke();
      [[A, B, C, "#e76f51"], [B, C, A, "#2a9d8f"], [C, A, B, "#e9c46a"]].forEach(([p, q, r, col]) => { const a1 = Math.atan2(q[1] - p[1], q[0] - p[0]), a2 = Math.atan2(r[1] - p[1], r[0] - p[0]); let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; c.beginPath(); c.moveTo(...p); c.arc(p[0], p[1], 30, a1, a1 + d, d < 0); c.closePath(); c.fillStyle = col; c.fill(); });
      c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.lineTo(...C); c.closePath(); c.stroke();
      cap(c, w, h, F, "Üç iç açının toplamı 180°", 20, h - 38); }
  },
  // ── Fraktal Evi ──
  fraktal: {
    A(c, w, h, F) { paper(c, w, h, "#f2f8ee");
      const tri = (x1, y1, x2, y2, x3, y3, d) => { if (d === 0) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); c.fill(); return; }
        const a = [(x1 + x2) / 2, (y1 + y2) / 2], b = [(x2 + x3) / 2, (y2 + y3) / 2], e = [(x1 + x3) / 2, (y1 + y3) / 2]; tri(x1, y1, ...a, ...e, d - 1); tri(...a, x2, y2, ...b, d - 1); tri(...e, ...b, x3, y3, d - 1); };
      c.fillStyle = GREEN; tri(w / 2, 50, 36, 360, w - 36, 360, 5); cap(c, w, h, F, "Sierpiński üçgeni", 24, h - 68); txt(c, F, "Her parça bütünün küçük kopyası", w / 2, h - 36, 16, "#6b5f80", 700); },
    B(c, w, h, F) { paper(c, w, h, "#eef4f7"); const R = 8, s = 22; let row = [1];
      for (let i = 0; i < R; i++) { row.forEach((v, j) => { const x = w / 2 + (j - i / 2) * s * 1.5, y = 40 + i * s; c.fillStyle = v % 2 ? GREEN : "#dfe9e4"; c.beginPath(); c.arc(x, y, s / 2, 0, 7); c.fill(); txt(c, F, String(v), x, y + 1, v > 9 ? 10 : 12, v % 2 ? "#fff" : "#6b7a70", 800); }); const n = [1]; for (let j = 1; j < row.length; j++) n.push(row[j - 1] + row[j]); n.push(1); row = n; }
      cap(c, w, h, F, "Pascal üçgeninde tekler", 18, h - 30, "#6b5f80"); }
  },
  // ── Olasılık ve Sayma Evi ──
  olasilik: {
    A(c, w, h, F) { paper(c, w, h); txt(c, F, "İki Madeni Para", w / 2, 44, 24, INK, 800);
      const root = [w / 2, 90], L1 = [[110, 180, "Y"], [274, 180, "T"]];
      L1.forEach(([x, y, s]) => { c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(...root); c.lineTo(x, y); c.stroke(); });
      let k = 0; L1.forEach(([x, y, s]) => { [["Y", -50], ["T", 50]].forEach(([s2, dx]) => { c.beginPath(); c.moveTo(x, y); c.lineTo(x + dx, 280); c.stroke(); txt(c, F, s + s2, x + dx, 310, 22, BLUE, 900); k++; }); });
      [root, ...L1].forEach((p, i) => { c.beginPath(); c.arc(p[0], p[1], 20, 0, 7); c.fillStyle = i ? GOLD : "#8a7a60"; c.fill(); if (i) txt(c, F, p[2], p[0], p[1] + 1, 20, "#fff", 900); });
      cap(c, w, h, F, "Olası durumlar: 4", 24, h - 56); txt(c, F, "Y: yazı, T: tura", w / 2, h - 28, 16, "#6b5f80", 700); },
    B(c, w, h, F) { paper(c, w, h, "#eef7f1"); txt(c, F, "Kaç farklı kıyafet?", w / 2, 46, 22, INK, 800);
      ["#e76f51", "#2a9d8f", "#e9c46a"].forEach((col, i) => { c.fillStyle = col; c.fillRect(54 + i * 52, 80, 40, 40); });
      ["#264653", "#8d6e63"].forEach((col, i) => { c.fillStyle = col; c.fillRect(250 + i * 50, 80, 30, 54); });
      txt(c, F, "3 tişört × 2 pantolon = 6", w / 2, 178, 22, INK, 900); cap(c, w, h, F, "Çarpma ilkesi", 17, h - 36, "#6b5f80"); }
  },
  // ── Algoritma Evi ──
  algoritma: {
    A(c, w, h, F) { paper(c, w, h, "#eef7f4"); txt(c, F, "Hanoi Kuleleri", w / 2, 44, 24, INK, 800);
      [70, 192, 314].forEach(x => { c.fillStyle = "#6D4C41"; c.fillRect(x - 4, 120, 8, 190); }); c.fillStyle = "#5d4037"; c.fillRect(24, 306, w - 48, 14);
      ["#e76f51", "#f4a261", "#e9c46a", "#2a9d8f"].reverse().forEach((col, i) => { const ww = 96 - i * 20; c.fillStyle = col; c.fillRect(70 - ww / 2, 282 - i * 26, ww, 22); });
      cap(c, w, h, F, "4 disk: en az 15 hamle", 22, h - 60); txt(c, F, "n disk: en az 2ⁿ − 1 hamle", w / 2, h - 30, 18, "#6b5f80", 700); },
    B(c, w, h, F) { paper(c, w, h, "#f3eefb"); const box = (x, y, s, col, shape) => { c.fillStyle = col; if (shape === "d") { c.beginPath(); c.moveTo(x, y - 30); c.lineTo(x + 64, y); c.lineTo(x, y + 30); c.lineTo(x - 64, y); c.closePath(); c.fill(); } else if (shape === "o") { c.beginPath(); c.ellipse(x, y, 54, 20, 0, 0, 7); c.fill(); } else c.fillRect(x - 58, y - 18, 116, 36); txt(c, F, s, x, y + 1, 15, "#fff", 800); };
      const ar = (x1, y1, x2, y2) => { c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
      ar(96, 54, 96, 84); ar(96, 120, 96, 146); ar(160, 176, 270, 176); ar(96, 206, 96, 236);
      box(96, 40, "Başla", GREEN, "o"); box(96, 102, "n = 1", BLUE); box(96, 176, "n > 5 ?", GOLD, "d"); box(300, 176, "Bitir", RED, "o"); box(96, 250, "n = n + 1", BLUE);
      txt(c, F, "evet", 210, 162, 13, INK, 700); txt(c, F, "hayır", 124, 222, 13, INK, 700); c.strokeStyle = INK; c.beginPath(); c.moveTo(38, 250); c.lineTo(20, 250); c.lineTo(20, 176); c.lineTo(32, 176); c.stroke(); }
  },
  // ── Şifre Evi ──
  sifre: {
    A(c, w, h, F) { paper(c, w, h, "#f0eef8"); txt(c, F, "Sezar Çarkı", w / 2, 44, 24, INK, 800);
      const AB = "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ", cx = w / 2, cy = 214, n = AB.length;
      c.beginPath(); c.arc(cx, cy, 142, 0, 7); c.fillStyle = "#3D3B6E"; c.fill(); c.beginPath(); c.arc(cx, cy, 104, 0, 7); c.fillStyle = "#d6d1e8"; c.fill();
      for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / n; txt(c, F, AB[i], cx + 124 * Math.cos(a), cy + 124 * Math.sin(a), 15, "#fff", 800); txt(c, F, AB[(i + 3) % n], cx + 86 * Math.cos(a), cy + 86 * Math.sin(a), 13, INK, 800); }
      txt(c, F, "+3", cx, cy, 34, "#3D3B6E", 900); cap(c, w, h, F, "A → Ç, B → D, C → E", 20, h - 30); },
    B(c, w, h, F) { paper(c, w, h, "#eef4f7"); txt(c, F, "İkili Sayılar", w / 2, 46, 22, INK, 800);
      const bits = "1101", val = [8, 4, 2, 1];
      for (let i = 0; i < 4; i++) { const x = 78 + i * 76; c.fillStyle = bits[i] === "1" ? "#3D3B6E" : "#d6d1e8"; c.fillRect(x - 28, 76, 56, 64); txt(c, F, bits[i], x, 109, 40, bits[i] === "1" ? "#fff" : "#8a85a8", 900); txt(c, F, String(val[i]), x, 160, 18, INK, 700); }
      cap(c, w, h, F, "1101₂ = 8 + 4 + 1 = 13", 22, h - 40); }
  }
};

export function drawArt(id, which, c, w, h, FONT) {
  const a = ART[id] || ART.oruntu; (a[which] || ART.oruntu[which])(c, w, h, FONT);
}
export const ART_IDS = Object.keys(ART);
