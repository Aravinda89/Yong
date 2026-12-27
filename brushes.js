/* Six traditional brushes: how each one looks, and how it behaves under the hand.
   size   natural width of its mark          dia, long  thickness and length of the hair
   belly  where the hair is thickest, 0 root .. 1 tip     waist  how much the root narrows
   lag    how far the tip trails the hand    up, down   how slowly it widens and thins
   lo, hi thinnest and widest mark           thin       how much speed thins the line
   cap    how far it writes before it dries  leaf       fullness of its mark, 1.2 slim .. 2.2 round */
'use strict';

const BRUSHES = {
  jian: { h: '兼毫', p: 'jiānháo', en: 'Mixed hair', hair: 'Soft goat hair and springy hair together', shape: 'Even cone, like a bamboo shoot', use: 'Regular script. Start with this one.',
    size: 78, dia: 1.02, long: 3.1, belly: .2, waist: .92, stem: .62, lag: 20, up: 75, down: 50, lo: .22, hi: 1.08, thin: .3, cap: 7000, leaf: 1.5, col: ['#f3ead9', '#8a5a34'], pole: ['#d9ae6b', '#a87738'], node: 1 },
  lang: { h: '狼毫', p: 'lángháo', en: 'Weasel hair', hair: 'Springy hair from a weasel’s tail', shape: 'Slim, with a sharp point', use: 'Crisp regular and running script. Runs dry sooner.',
    size: 62, dia: .92, long: 3.5, belly: .38, waist: .84, stem: .6, lag: 13, up: 42, down: 26, lo: .13, hi: .96, thin: .34, cap: 4600, leaf: 1.2, col: ['#d08a45', '#a35a22'], pole: ['#7c3b2a', '#4a1e16'] },
  yang: { h: '羊毫', p: 'yángháo', en: 'Goat hair', hair: 'Soft white goat hair', shape: 'Full belly, like a gourd', use: 'Seal and clerical script. Holds the most ink and forgives the least.',
    size: 86, dia: 1.18, long: 2.9, belly: .5, waist: .74, stem: .56, lag: 27, up: 135, down: 115, lo: .36, hi: 1.28, thin: .25, cap: 11000, leaf: 2, col: ['#fffaf0', '#efe3cd'], pole: ['#d9ae6b', '#a87738'], node: 1 },
  chang: { h: '长锋', p: 'chángfēng', en: 'Long tip', hair: 'Long goat hair', shape: 'Long and slender', use: 'Running and cursive script. The tip trails far behind the hand.',
    size: 74, dia: .84, long: 5.2, belly: .3, waist: .86, stem: .7, lag: 42, up: 95, down: 70, lo: .12, hi: 1.24, thin: .36, cap: 12500, leaf: 1.4, col: ['#fffaf0', '#e9dabd'], pole: ['#5b2a1f', '#30130d'] },
  xiao: { h: '小楷', p: 'xiǎokǎi', en: 'Small regular', hair: 'Springy hair, very little of it', shape: 'Short, fine point', use: 'Small characters, signatures and fine lines.',
    size: 30, dia: 1.15, long: 3.2, belly: .25, waist: .9, stem: .9, lag: 10, up: 38, down: 26, lo: .2, hi: 1, thin: .28, cap: 3600, leaf: 1.3, col: ['#c98849', '#8f4f1f'], pole: ['#d9ae6b', '#a87738'], node: 1 },
  dou: { h: '斗笔', p: 'dǒubǐ', en: 'Bowl brush', hair: 'Thick goat or mixed hair, set in a bowl', shape: 'Wide and short', use: 'Very large characters, written standing up.',
    size: 138, dia: 1.12, long: 1.9, belly: .3, waist: .96, stem: .34, lag: 32, up: 125, down: 95, lo: .42, hi: 1.14, thin: .2, cap: 8200, leaf: 2.1, col: ['#f3ead9', '#a9815a'], pole: ['#6b3526', '#3c1a12'], bowl: 1 }
};

/* Move the brush for dt milliseconds towards s.tx, s.ty. Slow is wide, fast is thin;
   a stylus uses its own pressure, s.p. */
function brushStep(s, B, W, dt) {
  const k = 1 - Math.exp(-dt / B.lag), e = 1 - Math.exp(-dt / 40), dx = (s.tx - s.x) * k, dy = (s.ty - s.y) * k, dist = Math.hypot(dx, dy);
  s.x += dx; s.y += dy; s.L += dist;
  s.vs += (dist / dt - s.vs) * e; s.vx += (dx / dt - s.vx) * e; s.vy += (dy / dt - s.vy) * e;
  const want = W * (s.pen ? clamp(B.lo * .4 + B.hi * 1.08 * s.p, B.lo * .5, B.hi * 1.1) : clamp(B.hi + .04 - B.thin * s.vs, B.lo, B.hi));
  s.w += (want - s.w) * (1 - Math.exp(-dt / (want > s.w ? B.up : B.down)));
}
/* The brush point for the current state: .d is dryness, .o the shape of the mark */
const brushPoint = (s, B, ink, round) => ({
  x: s.x, y: s.y, w: s.w, L: s.L, a: s.vs > .02 ? Math.atan2(s.vy, s.vx) : undefined, o: round ? 1 : B.leaf,
  d: clamp((1 - ink) * .8 + s.L / B.cap * (1.25 - ink) + Math.max(0, s.vs - 1.5) * .12 - .14, 0, .8)
});
const newTouch = (x, y, W) => ({ x, y, tx: x, ty: y, w: W * .22, vs: 0, vx: 0, vy: 0, L: 0 });

/* What a brush makes of one and the same movement: used for the samples in lesson two */
function sampleStroke(id, path, W, ink = .85) {
  const B = BRUSHES[id], way = resample(path, 120), s = newTouch(...way[0], W), out = [];
  way.forEach((q, i) => { [s.tx, s.ty] = q; const slow = i < 8 || (i > 46 && i < 56) ? 34 : i > 84 ? 5 : 12; brushStep(s, B, W, slow); out.push(brushPoint(s, B, ink)); });
  for (let k = 0, w = s.w; k < 12; k++) { const f = 1 - (k + 1) / 12; s.x += s.vx * 9 * f; s.y += s.vy * 9 * f; s.L += 8; s.w = w * f ** 1.2; out.push(brushPoint(s, B, ink)); }
  return out;
}

/* Draw the brush itself with its tip at x, y.
   press 0..1 bends the hair, dir is the direction of travel, lift raises it off the paper,
   lean tilts the handle, ghost lets the paper show through the handle. */
function drawBrush(c, id, x, y, { size, press = 0, dir = null, lift = 0, lean = .36, len = 1100, inked = true, ghost = false } = {}) {
  const B = BRUSHES[id], W = size || B.size, dia = W * B.dia, ax = Math.sin(lean), ay = -Math.cos(lean), nx = -ay, ny = ax;
  const p = clamp(press, 0, 1.2) * (1 - Math.min(1, lift * 3)), px = x + ax * lift * W, py = y + ay * lift * W;
  const E = dia * B.long * (1 - .3 * p), at = (t, o) => [px + ax * E * t + nx * o, py + ay * E * t + ny * o];
  const trail = dir === null ? 0 : W * p * .5, tip = [px - Math.cos(dir || 0) * trail, py - Math.sin(dir || 0) * trail];
  const root = dia * .5 * B.waist, bel = dia * .5 * (1 + .16 * p), t = 1 - B.belly, heel = W * p * .34, rgba = (h, a) => h + Math.round(a * 255).toString(16).padStart(2, '0');
  c.save(); c.lineCap = 'butt'; c.lineJoin = 'round';
  /* shadow on the paper */
  if (ghost) { c.strokeStyle = 'rgba(40,25,15,.09)'; c.lineWidth = dia * .6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 6 + lift * 30, y + 8 + lift * 22); c.lineTo(x + E * .95 + lift * 30, y - E * .5); c.stroke(); c.lineCap = 'butt'; }
  /* handle */
  const bowl = B.bowl ? dia * .62 : dia * .2, half = dia * B.stem * .5, far = 1 + len / E, near = 1 + bowl / E, g = c.createLinearGradient(...at(near, 0), ...at(near + Math.min(len, dia * 7) / E, 0));
  const slab = (o1, o2, col, a) => { g2(col, a); c.beginPath(); c.moveTo(...at(near, o1)); c.lineTo(...at(far, o1)); c.lineTo(...at(far, o2)); c.lineTo(...at(near, o2)); c.fill(); };
  const g2 = (col, a = 1) => { const q = c.createLinearGradient(...at(near, 0), ...at(near + dia * 6 / E, 0)); q.addColorStop(0, rgba(col, a)); q.addColorStop(1, rgba(col, ghost ? a * .3 : a)); c.fillStyle = q; };
  slab(-half, half, B.pole[1], 1); slab(-half * .78, half * .28, B.pole[0], 1); slab(-half * .5, -half * .2, '#ffffff', .28);
  if (B.node) for (let k = 1; k < 5; k++) { const q = near + dia * (2.4 * k) / E; if (q > far) break; c.strokeStyle = rgba('#6e4a1e', ghost ? .5 / k : .8); c.lineWidth = dia * .06; c.beginPath(); c.moveTo(...at(q, -half * 1.08)); c.lineTo(...at(q, half * 1.08)); c.stroke(); }
  /* bowl or collar */
  const w1 = B.bowl ? half * 1.1 : half * 1.12, w0 = Math.max(root * 1.04, w1);
  c.fillStyle = B.bowl ? B.pole[1] : '#2a211b'; c.beginPath(); c.moveTo(...at(1 - .02, -w0)); c.quadraticCurveTo(...at(1 + bowl / E * .75, -w0), ...at(near + .01, -w1)); c.lineTo(...at(near + .01, w1)); c.quadraticCurveTo(...at(1 + bowl / E * .75, w0), ...at(1 - .02, w0)); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = dia * .05; c.beginPath(); c.moveTo(...at(1.01, -w0 * .7)); c.lineTo(...at(near, -w1 * .7)); c.stroke();
  /* hair */
  const hair = c.createLinearGradient(...at(1, 0), px, py);
  if (inked) [[0, B.col[0]], [.2, B.col[0]], [.42, INK], [1, INK]].forEach(q => hair.addColorStop(...q)); else [[0, B.col[0]], [.55, B.col[0]], [1, B.col[1]]].forEach(q => hair.addColorStop(...q));
  c.fillStyle = hair; c.strokeStyle = 'rgba(60,38,20,.55)'; c.lineWidth = Math.max(.6, dia * .02); c.beginPath(); c.moveTo(...at(1, -root));
  c.bezierCurveTo(...at(lerp(1, t, .45), -root), ...at(lerp(1, t, .6), -bel), ...at(t, -bel));
  c.bezierCurveTo(...at(t * .55, -bel), ...at(t * .24, -lerp(bel * .3, heel, Math.min(1, p * 1.6))), ...(p > .04 ? at(.0, -heel) : [px, py]));
  c.lineTo(...tip); if (p > .04) c.lineTo(...at(.0, heel));
  c.bezierCurveTo(...at(t * .24, lerp(bel * .3, heel, Math.min(1, p * 1.6))), ...at(t * .55, bel), ...at(t, bel));
  c.bezierCurveTo(...at(lerp(1, t, .6), bel), ...at(lerp(1, t, .45), root), ...at(1, root)); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = inked ? 'rgba(255,255,255,.2)' : 'rgba(80,50,25,.28)'; c.lineWidth = Math.max(.5, dia * .018); c.beginPath();
  for (const o of [-.55, -.2, .2, .55]) { c.moveTo(...at(.97, root * o)); c.quadraticCurveTo(...at(t, bel * o), ...at(t * .34, bel * o * .4)); } c.stroke();
  c.restore();
}

/* A brush hanging straight down, for buttons and the gallery. Units: 100 wide. */
function hangBrush(cv, id, ratio, scale = 1) {
  const go = () => { if (!cv.clientWidth) return; const c = fit(cv, 100, ratio), B = BRUSHES[id], W = { xiao: 11, lang: 21, jian: 25, chang: 23, yang: 26, dou: 44 }[id] * scale; drawBrush(c, id, 50, 100 * ratio - 5, { size: W, lean: 0, len: 400, inked: false }); };
  go(); const ro = new ResizeObserver(go); ro.observe(cv);
}
