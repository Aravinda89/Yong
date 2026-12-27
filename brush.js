/* Brush engine and character models.
   Everything is measured in a 1024 x 1024 square, y pointing down.
   A brush point is {x, y, w, d}: position, width of the mark, dryness 0..1. */
'use strict';

const U = 1024, TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const INK = '#17120e', GUIDE = 'rgba(203,32,38,.26)', RED = '#cb2026';

/* ---------- ink ---------- */

const frac = v => v - Math.floor(v);
const BRISTLES = Array.from({ length: 46 }, (_, i) => ({
  o: (i + .5) / 46 * 2 - 1 + (frac(Math.sin(i * 127.1 + 3.7) * 43758.5) - .5) * .06,
  th: frac(Math.sin(i * 311.7 + 1.3) * 9631.7),
  ph: frac(Math.sin(i * 74.7 + 5.1) * 1571.3) * 9
}));

/* The mark of a pressed brush is a leaf that points to the upper left. It gives regular
   script its slanted heads. shape 1 is a round mark, for seal and clerical; any other number
   is how full the leaf is, which differs from brush to brush. */
function foot(c, x, y, r, shape) {
  const q = r * .7071;
  if (shape === 1) { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); return; }
  const k = q * (shape || 1.5);
  c.moveTo(x - q, y - q);
  c.bezierCurveTo(x - q * .1 + k * .5, y - q * 1.12 - k * .1, x + q * 1.12 + k * .1, y + q * .1 - k * .5, x + q, y + q);
  c.bezierCurveTo(x + q * .1 - k * .5, y + q * 1.12 + k * .1, x - q * 1.12 - k * .1, y - q * .1 + k * .5, x - q, y - q);
}
/* One step of the brush. Wet ink is a run of marks, dry ink is separate bristle tracks. */
function inkSeg(c, a, b, col) {
  const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy), d = (a.d + b.d) / 2 || 0;
  c.fillStyle = c.strokeStyle = col;
  if (d < .12 || len < .01) {
    const n = Math.max(1, Math.ceil(len / Math.max(.9, Math.min(a.w, b.w) * .06)));
    c.beginPath();
    for (let i = 0; i <= n; i++) {
      const t = i / n, r = Math.max(.3, lerp(a.w, b.w, t) / 2), x = a.x + dx * t, y = a.y + dy * t;
      foot(c, x, y, r, a.o);
    }
    c.fill();
    return;
  }
  /* Each bristle runs dry and picks up ink again in long, uneven streaks. The tracks follow
     the smoothed direction .a, so that they bend round corners instead of breaking. */
  const n = Math.ceil(len / 5), a0 = a.a ?? Math.atan2(dy, dx), a1 = b.a ?? a0, turn = Math.atan2(Math.sin(a1 - a0), Math.cos(a1 - a0)), La = a.L || 0, Lb = b.L ?? La + len;
  const at = (h, t) => { const g = a0 + turn * t + Math.PI / 2, o = h.o * lerp(a.w, b.w, t) * .45; return [a.x + dx * t + Math.cos(g) * o, a.y + dy * t + Math.sin(g) * o]; };
  c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = Math.max(.7, (a.w + b.w) / 2 / BRISTLES.length * 1.75);
  c.beginPath();
  for (const h of BRISTLES) {
    let on = false;
    for (let k = 0; k <= n; k++) {
      const t = k / n, L = lerp(La, Lb, t), dry = lerp(a.d, b.d, t);
      const ink = h.th * .62 + .38 * (.5 + .5 * Math.sin(L / 83 + h.ph) * Math.sin(L / 37 + h.ph * 2.3)) - Math.abs(h.o) ** 6 * .12;
      if (ink < dry * 1.12 - .1) { on = false; continue; }
      on ? c.lineTo(...at(h, t)) : c.moveTo(...at(h, t)); on = true;
    }
  }
  c.stroke();
}
function inkPath(c, pts, col = INK, from = 1, to = pts.length) {
  if (pts.length === 1) return inkSeg(c, pts[0], pts[0], col);
  for (let i = Math.max(1, from); i < to; i++) inkSeg(c, pts[i - 1], pts[i], col);
}

/* Turn hand-written key points [x, y, width, step] into a smooth run of brush points.
   Each point also carries .t, the time a hand would take to reach it: presses and
   turns are slow, the middle of a stroke is quicker. */
function dense(keys, gap = 7, round = 0) {
  const out = [], K = keys, g = i => K[clamp(i, 0, K.length - 1)];
  const cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  let time = 0;
  for (let i = 0; i < K.length - 1; i++) {
    const [p0, p1, p2, p3] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    const len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), dw = Math.abs(p2[2] - p1[2]);
    const n = Math.max(3, Math.ceil(len / gap)), dt = (len / .55 + dw * 6) / n;
    for (let k = i ? 1 : 0; k <= n; k++) {
      const t = k / n;
      if (out.length) time += dt;
      out.push({
        x: cr(p0[0], p1[0], p2[0], p3[0], t), y: cr(p0[1], p1[1], p2[1], p3[1], t),
        w: clamp(cr(p0[2], p1[2], p2[2], p3[2], t), Math.min(p1[2], p2[2]) * .96, Math.max(p1[2], p2[2]) * 1.04), d: 0, o: round, t: time, s: p2[3] ?? p1[3] ?? 0
      });
    }
  }
  return out;
}

/* ---------- models: what you copy ---------- */

/* Kai models: outlines and centre lines for 9,000+ characters, from the Make Me a Hanzi
   project via hanzi-writer-data. Loaded one character at a time as a script module. */
const kaiCache = new Map();
function loadKai(ch) {
  if (!kaiCache.has(ch)) {
    const flip = new DOMMatrix([1, 0, 0, -1, 0, 900]);
    const p = import(`https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/${encodeURIComponent(ch)}.json/+esm`)
      .then(m => ({
        kind: 'kai', ch, d: m.strokes,
        paths: m.strokes.map(s => { const q = new Path2D(); q.addPath(new Path2D(s), flip); return q; }),
        med: m.medians.map(l => l.map(([x, y]) => [x, 900 - y]))
      }));
    p.catch(() => kaiCache.delete(ch));
    kaiCache.set(ch, p);
  }
  return kaiCache.get(ch);
}
function keysModel(ch, strokes) {
  const pts = strokes.map(k => dense(k, 7, 1));
  const med = pts.map(p => p.map(q => [q.x, q.y])); return { kind: 'keys', ch, pts, med, dir: med.map(mainWay) };
}
async function glyphModel(ch, font) {
  try { await document.fonts.load(`80px "${font}"`, ch); } catch { }
  return { kind: 'glyph', ch, font };
}
/* Does this font really hold the character, or would the browser quietly swap in another? */
const glyphCache = new Map();
async function hasGlyph(ch, font) {
  const id = font + ch; if (glyphCache.has(id)) return glyphCache.get(id);
  try { await document.fonts.load(`40px "${font}"`, ch); } catch { return false; }
  const shot = f => { const k = document.createElement('canvas'); k.width = k.height = 48; const c = k.getContext('2d', { willReadFrequently: true }); c.font = `40px ${f}`; c.fillText(ch, 4, 38); return c.getImageData(0, 0, 48, 48).data.join(); };
  const ok = shot(`"${font}", serif`) !== shot('serif'); glyphCache.set(id, ok); return ok;
}
/* item: {ch, keys?} hand-drawn, {ch, font} from a brush font, or {ch} regular script */
function loadModel(it) {
  if (it.keys) return Promise.resolve(keysModel(it.ch, it.keys));
  if (it.font) return glyphModel(it.ch, it.font);
  return loadKai(it.ch).catch(() => glyphModel(it.ch, 'Ma Shan Zheng').then(m => ({ ...m, offline: true })));
}
function setGlyph(c, m, size = m.font === 'Ma Shan Zheng' ? 1010 : 920) {
  c.font = `${size}px "${m.font}","KaiTi","STKaiti",serif`;
  c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  const b = c.measureText(m.ch);
  return [512 - (b.actualBoundingBoxRight - b.actualBoundingBoxLeft) / 2, 512 + (b.actualBoundingBoxAscent - b.actualBoundingBoxDescent) / 2];
}
function fillModel(c, m, col, from = 0, to = 99) {
  c.fillStyle = col;
  if (m.kind === 'kai') m.paths.slice(from, to).forEach(p => c.fill(p));
  else if (m.kind === 'keys') {
    /* paint solid on a side canvas first, so that overlapping stamps do not build up */
    const s = c.getTransform().a, k = document.createElement('canvas');
    k.width = k.height = Math.ceil(U * s);
    const x = k.getContext('2d'); x.scale(s, s);
    m.pts.slice(from, to).forEach(p => inkPath(x, p, '#000'));
    x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, U, U);
    c.drawImage(k, 0, 0, U, U);
  } else { const [x, y] = setGlyph(c, m); c.fillText(m.ch, x, y); }
}
function outlineModel(c, m, col, lw = 5) {
  c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = 'round';
  if (m.kind === 'kai') m.paths.forEach(p => c.stroke(p));
  else if (m.kind === 'keys') {
    const s = c.getTransform().a, k = document.createElement('canvas');
    k.width = k.height = Math.ceil(U * s);
    const x = k.getContext('2d'); x.scale(s, s);
    m.pts.forEach(p => inkPath(x, p, '#000'));
    x.globalCompositeOperation = 'destination-out';
    m.pts.forEach(p => inkPath(x, p.map(q => ({ ...q, w: Math.max(0, q.w - lw * 2.4) })), '#000'));
    x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, U, U);
    c.drawImage(k, 0, 0, U, U);
  } else { const [x, y] = setGlyph(c, m); c.strokeText(m.ch, x, y); }
}
/* Stroke i of a model, written as far as f (0..1). */
function partStroke(c, m, i, f, col) {
  if (m.kind === 'keys') {
    const p = m.pts[i], T = p[p.length - 1].t * f;
    let n = p.findIndex(q => q.t > T); if (n < 0) n = p.length;
    return inkPath(c, p, col, 1, Math.max(2, n));
  }
  const l = m.med[i], L = [0];
  for (let k = 1; k < l.length; k++) L.push(L[k - 1] + Math.hypot(l[k][0] - l[k - 1][0], l[k][1] - l[k - 1][1]));
  const end = L[L.length - 1] * f;
  c.save(); c.clip(m.paths[i]);
  c.strokeStyle = col; c.lineWidth = 190; c.lineCap = c.lineJoin = 'round';
  c.beginPath(); c.moveTo(...l[0]);
  for (let k = 1; k < l.length; k++) {
    if (L[k] <= end) { c.lineTo(...l[k]); continue; }
    const t = (end - L[k - 1]) / (L[k] - L[k - 1] || 1);
    c.lineTo(lerp(l[k - 1][0], l[k][0], t), lerp(l[k - 1][1], l[k][1], t)); break;
  }
  c.stroke(); c.restore();
}

/* ---------- paper ---------- */

const GRIDS = { mi: '米字格 Rice grid', tian: '田字格 Field grid', jiu: '九宫格 Nine squares', none: 'Blank paper' };
function drawGrid(c, type) {
  if (type === 'none') return;
  c.save();
  c.strokeStyle = 'rgba(203,32,38,.8)'; c.lineWidth = 6; c.strokeRect(3, 3, U - 6, U - 6);
  c.strokeStyle = 'rgba(203,32,38,.42)'; c.lineWidth = 2.6; c.setLineDash([16, 13]);
  const ln = (...p) => { c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[2], p[3]); c.stroke(); };
  if (type === 'jiu') { for (const k of [U / 3, U * 2 / 3]) { ln(k, 0, k, U); ln(0, k, U, k); } }
  else {
    ln(512, 0, 512, U); ln(0, 512, U, 512);
    if (type === 'mi') { ln(0, 0, U, U); ln(U, 0, 0, U); }
  }
  c.restore();
}

/* Size a canvas to its box and scale it so that `units` fit the width. */
function fit(cv, units = U, ratio = 1) {
  const w = cv.clientWidth || 300, s = Math.min(2, devicePixelRatio || 1);
  cv.width = Math.round(w * s); cv.height = Math.round(w * ratio * s);
  const c = cv.getContext('2d'); c.setTransform(cv.width / units, 0, 0, cv.width / units, 0, 0);
  return c;
}

/* ---------- checking a written character against its model ---------- */

function resample(l, n = 20) {
  const L = [0];
  for (let k = 1; k < l.length; k++) L.push(L[k - 1] + Math.hypot(l[k][0] - l[k - 1][0], l[k][1] - l[k - 1][1]));
  const T = L[L.length - 1], out = []; out.len = T;
  for (let i = 0, k = 1; i < n; i++) {
    const d = T * i / (n - 1);
    while (k < l.length - 1 && L[k] < d) k++;
    const t = l.length > 1 ? clamp((d - L[k - 1]) / (L[k] - L[k - 1] || 1), 0, 1) : 0, a = l[k - 1], b = l[k] || a;
    out.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t)]);
  }
  return out;
}
const gapOf = (a, b) => a.reduce((s, p, i) => s + Math.hypot(p[0] - b[i][0], p[1] - b[i][1]), 0) / a.length;

function pixels(draw) {
  const N = 160, k = document.createElement('canvas'); k.width = k.height = N;
  const c = k.getContext('2d', { willReadFrequently: true }); c.scale(N / U, N / U); draw(c);
  const a = c.getImageData(0, 0, N, N).data, on = new Uint8Array(N * N);
  let n = 0, x = 0, y = 0;
  for (let i = 0; i < N * N; i++) if (a[i * 4 + 3] > 110) { on[i] = 1; n++; x += i % N; y += i / N | 0; }
  return { on, n, x: n ? x / n * U / N : 512, y: n ? y / n * U / N : 512 };
}

function judge(m, strokes) {
  const notes = [], marks = [];
  const M = pixels(c => fillModel(c, m, '#000')), W = pixels(c => strokes.forEach(s => inkPath(c, s.pts.map(p => ({ ...p, d: 0 })), '#000')));
  let both = 0; for (let i = 0; i < M.on.length; i++) both += M.on[i] & W.on[i];
  const cover = Math.round(100 * both / (M.n || 1)), spill = Math.round(100 * (W.n - both) / (W.n || 1));
  let ok = 0, n = m.med ? m.med.length : 0;
  if (m.med) {
    const mm = m.med.map(l => resample(l)), us = strokes.map(s => resample(s.pts.map(p => [p.x, p.y])));
    if (us.length !== n) notes.push(`You used ${us.length} stroke${us.length > 1 ? 's' : ''} and the model has ${n}. Press “Watch” to see where the brush leaves the paper.`);
    for (let i = 0; i < Math.min(n, us.length); i++) {
      const u = us[i], q = mm[i], d = gapOf(u, q), r = gapOf([...u].reverse(), q), all = mm.map(x => gapOf(u, x)), j = all.indexOf(Math.min(...all));
      const dx = u.reduce((s, p, k) => s + p[0] - q[k][0], 0) / 20, dy = u.reduce((s, p, k) => s + p[1] - q[k][1], 0) / 20, len = u.len / (q.len || 1);
      let bad = '';
      if (r < d * .6 && r < 180) bad = 'runs backwards. Start from the numbered dot.';
      else if (j !== i && all[j] < d * .55 && all[j] < 140) bad = `is out of order. You wrote stroke ${j + 1} here.`;
      else if (q.len > 180 && len < .74 && Math.hypot(u[0][0] - q[0][0], u[0][1] - q[0][1]) < 80) bad = `stops too soon, at about ${Math.round(len * 100)}% of its length.`;
      else if (Math.hypot(dx, dy) > 62) {
        const where = [Math.abs(dy) > 40 ? (dy > 0 ? 'low' : 'high') : '', Math.abs(dx) > 40 ? (dx > 0 ? 'far right' : 'far left') : ''].filter(Boolean).join(' and too ');
        bad = `sits too ${where || (Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'far right' : 'far left') : (dy > 0 ? 'low' : 'high'))}.`;
      }
      else if (q.len > 180 && len < .74) bad = `is too short, about ${Math.round(len * 100)}% of its length.`;
      else if (q.len > 180 && len > 1.38) bad = 'is too long.';
      else if (d > 80) bad = 'bends in the wrong place.';
      if (bad) notes.push(`Stroke ${i + 1} ${bad}`); else ok++;
      marks.push({ x: q[0][0], y: q[0][1], n: i + 1, ok: !bad });
    }
  }
  const weight = W.n / (M.n || 1);
  if (weight > 1.38) notes.push('The strokes are heavier than the model. Lift the brush in the middle of each stroke, or choose a smaller brush.');
  else if (weight < .68) notes.push('The strokes are thinner than the model. Press more and move more slowly.');
  const ox = W.x - M.x, oy = W.y - M.y;
  if (!notes.some(t => t.includes('sits too')) && Math.hypot(ox, oy) > 42) notes.push(`The whole character leans ${Math.abs(ox) > Math.abs(oy) ? (ox > 0 ? 'right' : 'left') : (oy > 0 ? 'low' : 'high')} in its square.`);
  const head = m.med ? `${ok} of ${n} strokes in place, ${cover}% of the model covered` : `${cover}% of the model covered, ${spill}% of your ink outside it`;
  if (!notes.length) notes.push('Order, position and weight all match. Now try it with less help: move one step right on the copying ladder.');
  return { head, notes: notes.slice(0, 5), marks };
}
