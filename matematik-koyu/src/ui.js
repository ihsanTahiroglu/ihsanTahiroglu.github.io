// Kanvas tabanlı panel arayüzü: aynı çizim hem telefonda/bilgisayarda hem VR'da kullanılır.
import * as THREE from "three";

export const FONT = '"Nunito", "Segoe UI", system-ui, sans-serif';

export class Panel {
  constructor({ w = 1280, h = 800, worldW = 4.8, name = "panel" } = {}) {
    this.w = w; this.h = h; this.name = name;
    this.canvas = document.createElement("canvas");
    this.canvas.width = w; this.canvas.height = h;
    this.ctx = this.canvas.getContext("2d");
    this.tex = new THREE.CanvasTexture(this.canvas);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.anisotropy = 4;
    this.tex.minFilter = THREE.LinearMipmapLinearFilter;
    const worldH = worldW * h / w;
    this.mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(worldW, worldH),
      new THREE.MeshBasicMaterial({ map: this.tex, toneMapped: false, alphaTest: 0.5 })
    );
    this.mesh.userData.panel = this;
    this.mesh.name = name;
    this.worldW = worldW; this.worldH = worldH;
    this.view = null; this.hits = []; this.dirty = true; this.hover = null; this.capture = null;
  }
  setView(v) { this.view = v; this.capture = null; this.dirty = true; }
  draw() {
    const c = this.ctx;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, this.w, this.h);
    this.hits = [];
    if (this.view) this.view.draw(new UI(this));
    this.tex.needsUpdate = true;
    this.dirty = false;
  }
  update() { if (this.view && this.view.animating && this.view.animating()) this.dirty = true; if (this.dirty) this.draw(); }
  toXY(uv) { return [uv.x * this.w, (1 - uv.y) * this.h]; }
  find(x, y) {
    for (let i = this.hits.length - 1; i >= 0; i--) {
      const h = this.hits[i];
      if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
    }
    return null;
  }
  // type: down | move | up ; döner: bir öğe yakalandıysa true
  pointer(type, uv) {
    const [x, y] = this.toXY(uv);
    if (type === "down") {
      const h = this.find(x, y);
      if (!h) return false;
      if (Panel.onPress) Panel.onPress(h);
      if (h.drag) { this.capture = h; h.drag("down", x, y); }
      else if (h.fn) h.fn(x, y);
      this.dirty = true;
      return true;
    }
    if (type === "move" && this.capture) { this.capture.drag("move", x, y); this.dirty = true; return true; }
    if (type === "up" && this.capture) { this.capture.drag("up", x, y); this.capture = null; this.dirty = true; return true; }
    return false;
  }
  hoverAt(uv) {
    let id = null;
    if (uv) { const [x, y] = this.toXY(uv); const h = this.find(x, y); id = h && String(h.id).startsWith("b") ? h.id : null; } // yalnız düğmeler vurgulanır: yoğun ızgaralarda her karede yeniden çizim olmasın
    if (id !== this.hover) { this.hover = id; this.dirty = true; }
  }
  isHit(uv) { const [x, y] = this.toXY(uv); return !!this.find(x, y); }
}

let autoId = 0;
export class UI {
  constructor(panel) { this.p = panel; this.c = panel.ctx; this.w = panel.w; this.h = panel.h; autoId = 0; }
  bg(fill = "#FFF8EC", border = null) {
    const c = this.c;
    c.fillStyle = fill; this.round(0, 0, this.w, this.h, 28); c.fill();
    if (border) { c.lineWidth = 10; c.strokeStyle = border; this.round(5, 5, this.w - 10, this.h - 10, 24); c.stroke(); }
  }
  round(x, y, w, h, r) {
    const c = this.c; r = Math.min(r, w / 2, h / 2);
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  rect(x, y, w, h, { fill = null, stroke = null, lw = 3, r = 14 } = {}) {
    this.round(x, y, w, h, r);
    if (fill) { this.c.fillStyle = fill; this.c.fill(); }
    if (stroke) { this.c.lineWidth = lw; this.c.strokeStyle = stroke; this.c.stroke(); }
  }
  font(size, weight = 700) { this.c.font = `${weight} ${size}px ${FONT}`; }
  // Satır kaydırmalı metin; çizilen yüksekliği döndürür
  text(str, x, y, { size = 30, color = "#2B2140", weight = 700, align = "left", maxW = 0, lh = 1.3, baseline = "top", maxLines = 99 } = {}) {
    const c = this.c; this.font(size, weight);
    c.fillStyle = color; c.textAlign = align; c.textBaseline = baseline;
    const lines = maxW ? this.wrap(String(str), maxW) : String(str).split("\n");
    const L = lines.slice(0, maxLines);
    L.forEach((ln, i) => c.fillText(ln, x, y + i * size * lh));
    return L.length * size * lh;
  }
  wrap(str, maxW) {
    const out = [];
    str.split("\n").forEach(par => {
      const words = par.split(" "); let line = "";
      words.forEach(wd => {
        const test = line ? line + " " + wd : wd;
        if (this.c.measureText(test).width > maxW && line) { out.push(line); line = wd; } else line = test;
      });
      out.push(line);
    });
    return out;
  }
  hit(x, y, w, h, fn, opts = {}) { const id = opts.id || "h" + (autoId++); this.p.hits.push({ x, y, w, h, fn, drag: opts.drag, id }); return id; }
  button(x, y, w, h, label, fn, { fill = "#6B4A9E", color = "#fff", size = 30, active = false, disabled = false, r = 18, weight = 800 } = {}) {
    const id = "b" + (autoId++);
    const hov = this.p.hover === id && !disabled;
    let f = disabled ? "#CFC6D9" : active ? "#FFB703" : fill;
    this.c.save();
    if (hov) { this.c.shadowColor = "rgba(0,0,0,.35)"; this.c.shadowBlur = 16; }
    this.rect(x, y + (hov ? -3 : 0), w, h, { fill: f, r });
    this.c.restore();
    if (hov) this.rect(x, y - 3, w, h, { stroke: "#FFFFFF", lw: 4, r });
    let fs = size; this.font(fs, weight); while (fs > 14 && this.c.measureText(String(label)).width > w - 16) { fs -= 1; this.font(fs, weight); } // uzun etiket düğmeye sığsın
    this.text(label, x + w / 2, y + h / 2 + (hov ? -3 : 0), { size: fs, color: active ? "#2B2140" : color, align: "center", baseline: "middle", weight });
    if (!disabled) this.p.hits.push({ x, y, w, h, fn, id });
    return id;
  }
  header(title, color = "#6B4A9E", sub = "") {
    this.rect(0, 0, this.w, 96, { fill: color, r: 28 });
    this.c.fillStyle = color; this.c.fillRect(0, 60, this.w, 36);
    this.text(title, 36, 48, { size: 44, color: "#fff", baseline: "middle", weight: 900, maxW: this.w - 72, maxLines: 1 });
    if (sub) this.text(sub, this.w - 36, 48, { size: 26, color: "#fff", align: "right", baseline: "middle", weight: 700 });
  }
  circle(x, y, r, fill, stroke, lw = 3) {
    const c = this.c; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.lineWidth = lw; c.strokeStyle = stroke; c.stroke(); }
  }
  line(x1, y1, x2, y2, color = "#2B2140", lw = 3, dash = null) {
    const c = this.c; c.save(); if (dash) c.setLineDash(dash);
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.strokeStyle = color; c.lineWidth = lw; c.stroke(); c.restore();
  }
  // +/- sayaç: [-] değer [+]
  stepper(x, y, label, value, onMinus, onPlus, { w = 380, color = "#6B4A9E" } = {}) {
    this.text(label, x, y, { size: 26, color: "#6b5f80" });
    this.button(x, y + 36, 80, 70, "−", onMinus, { fill: color, size: 44 });
    this.rect(x + 90, y + 36, w - 180, 70, { fill: "#fff", stroke: "#E6DCCB", r: 14 });
    this.text(String(value), x + w / 2, y + 71, { size: 38, align: "center", baseline: "middle", weight: 900 });
    this.button(x + w - 80, y + 36, 80, 70, "+", onPlus, { fill: color, size: 44 });
  }
  image(img, x, y, w, h, r = 0) {
    if (!img || !img.complete) return;
    const c = this.c; c.save();
    if (r) { this.round(x, y, w, h, r); c.clip(); }
    c.drawImage(img, x, y, w, h); c.restore();
  }
}

// ── Dil yardımcıları ──
export function fmt(str, vars = {}) { return String(str).replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : "{" + k + "}")); }

export function num(x, lang, digits = 2) {
  const r = Math.round(x * 10 ** digits) / 10 ** digits;
  let s = String(r);
  if (lang === "tr") s = s.replace(".", ",");
  return s.replace("-", "−");
}

const ON = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"];
const TEN = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"];
function tr3(n) {
  const h = Math.floor(n / 100), t = Math.floor((n % 100) / 10), o = n % 10; const p = [];
  if (h) p.push(h === 1 ? "yüz" : ON[h] + " yüz"); if (t) p.push(TEN[t]); if (o) p.push(ON[o]);
  return p.join(" ");
}
export function numToTr(n) {
  if (n === 0) return "sıfır";
  const th = Math.floor(n / 1000), r = n % 1000; const p = [];
  if (th) p.push(th === 1 ? "bin" : tr3(th) + " bin"); if (r) p.push(tr3(r));
  return p.join(" ");
}
const EO = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const ET = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
function en3(n) {
  const h = Math.floor(n / 100), r = n % 100; const p = [];
  if (h) p.push(EO[h] + " hundred");
  if (r) p.push(r < 20 ? EO[r] : ET[Math.floor(r / 10)] + (r % 10 ? "-" + EO[r % 10] : ""));
  return p.join(" ");
}
export function numToEn(n) {
  if (n === 0) return "zero";
  const th = Math.floor(n / 1000), r = n % 1000; const p = [];
  if (th) p.push(en3(th) + " thousand"); if (r) p.push(en3(r));
  return p.join(" ");
}
// Türkçe ek uyumu: 12'nin, 3'ün, 6'ya, 3'e
function lastVowel(word) { const m = word.match(/[aeıioöuü](?=[^aeıioöuü]*$)/); return m ? m[0] : "e"; }
export function trGen(n) {
  const w = numToTr(n).split(" ").pop(); const v = lastVowel(w); const endV = /[aeıioöuü]$/.test(w);
  const s = { a: "ın", ı: "ın", e: "in", i: "in", o: "un", u: "un", ö: "ün", ü: "ün" }[v];
  return n + "'" + (endV ? "n" : "") + s;
}
export function trDat(n) {
  const w = numToTr(n).split(" ").pop(); const v = lastVowel(w); const endV = /[aeıioöuü]$/.test(w);
  const s = "aıou".includes(v) ? "a" : "e";
  return n + "'" + (endV ? "y" : "") + s;
}
export function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; }
