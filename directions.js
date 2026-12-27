/* Stroke directions: which way each stroke goes, what it is called, and how to write it. */
'use strict';

const ARROW = { E: '→', SE: '↘', S: '↓', SW: '↙', W: '←', NW: '↖', N: '↑', NE: '↗' };
const WAY = { E: 'right', SE: 'down to the right', S: 'down', SW: 'down to the left', W: 'left', NW: 'up to the left', N: 'up', NE: 'up to the right' };

/* Characters, reading and instruction for the strokes of regular script */
const STROKE_NAMES = {
  heng: ['横', 'héng', 'Go right, rising slightly. Press at both ends.'], shu: ['竖', 'shù', 'Pull straight down.'], pie: ['撇', 'piě', 'Press, sweep down to the left, and lift to a point.'],
  na: ['捺', 'nà', 'Go down to the right, pressing more and more. Pause at the foot, then leave to the right.'], dian: ['点', 'diǎn', 'Press down in a short slant, then turn back.'], ti: ['提', 'tí', 'Press, then lift up to the right to a point.'],
  hengzhe: ['横折', 'héng zhé', 'Go right, lift at the corner, press, then pull down.'], hengpie: ['横撇', 'héng piě', 'Go right, turn at the corner, and sweep down to the left.'], henggou: ['横钩', 'héng gōu', 'Go right, press at the end, and hook down to the left.'],
  shugou: ['竖钩', 'shù gōu', 'Pull down, pause, and hook up to the left.'], hengzhegou: ['横折钩', 'héng zhé gōu', 'Go right, turn the corner, pull down, and hook up to the left.'],
  shuzhe: ['竖折', 'shù zhé', 'Pull down, turn the corner, and go right.'], shuwangou: ['竖弯钩', 'shù wān gōu', 'Pull down, curve to the right, and hook straight up.'], shuti: ['竖提', 'shù tí', 'Pull down, pause, and flick up to the right.'],
  piedian: ['撇点', 'piě diǎn', 'Sweep down to the left, turn, and press down to the right.'], piezhe: ['撇折', 'piě zhé', 'Sweep down to the left, turn, and go right.'], xiegou: ['斜钩', 'xié gōu', 'Pull a long bow down to the right, and hook straight up.'],
  wogou: ['卧钩', 'wò gōu', 'Curve down and to the right like a bowl, and hook back towards the centre.'], hengzhewangou: ['横折弯钩', 'héng zhé wān gōu', 'Go right, turn down, curve right again, and hook up.'],
  pingna: ['平捺', 'píng nà', 'Enter lightly and travel right, almost level, pressing more and more. Pause at the foot, then leave to the right.'], wangou: ['弯钩', 'wān gōu', 'Pull down in a curve that bows to the right, and hook up to the left.'], hengzhezhepie: ['横折折撇', 'héng zhé zhé piě', 'Go right, turn back down to the left, then pull down in a small curve.'],
  hengxiegou: ['横斜钩', 'héng xié gōu', 'Go right, turn, bow down to the right, and hook up.'], shuzhezhegou: ['竖折折钩', 'shù zhé zhé gōu', 'Go down, right, down again, and hook up to the left.'], hengzheti: ['横折提', 'héng zhé tí', 'Go right, turn down, and flick up to the right.']
};
const PATTERN = {
  E: 'heng', S: 'shu', SW: 'pie', SE: 'na', NE: 'ti', W: 'pie', 'W SW': 'pie', 'S SW': 'pie', 'SW S': 'pie', 'SE E': 'na', 'SE E NE': 'na', 'SW S E': 'piezhe', 'E S SW NW': 'hengzhegou', 'E S SW': 'hengzhe', 'E S': 'hengzhe', 'E SW': 'hengpie', 'E S NW': 'hengzhegou', 'E SW NW': 'hengzhegou', 'E S W': 'hengzhegou', 'S NW': 'shugou', 'S W': 'shugou', 'S SW NW': 'shugou',
  'S E': 'shuzhe', 'S E N': 'shuwangou', 'S SE E N': 'shuwangou', 'S SE E NE': 'shuwangou', 'S E NE N': 'shuwangou', 'S E NW': 'shuwangou', 'S NE': 'shuti', 'SW SE': 'piedian', 'SW E': 'piezhe', 'SW NE': 'piezhe', 'SE N': 'xiegou', 'S SE N': 'xiegou', 'SE NE': 'xiegou', 'S SE NE': 'xiegou',
  'SE E NW': 'wogou', 'S SE E NW': 'wogou', 'S E NE NW': 'wogou', 'SE E NE NW': 'wogou', 'SE E N': 'wogou', 'SE NW': 'wogou', 'E NW': 'wogou', 'E NE NW': 'wogou', 'E SW S': 'hengzhezhepie', 'SW SE E': 'piezhe', 'SW SE NE': 'piezhe', 'S SE NW': 'wogou', 'SE NE NW': 'wogou', 'S SE NE NW': 'wogou', 'E S E N': 'hengzhewangou', 'E SW E N': 'hengzhewangou', 'E S SE N': 'hengxiegou', 'E SE N': 'hengxiegou', 'E S SE E N': 'hengxiegou',
  'S E S NW': 'shuzhezhegou', 'S E SW NW': 'shuzhezhegou', 'SW E S NW': 'shuzhezhegou', 'SW E SW NW': 'shuzhezhegou', 'E S NE': 'hengzheti'
};

/* Horizontals rise a little and verticals are plumb, so the eight sectors are not equal. */
function heading(dx, dy) {
  const a = Math.atan2(dy, dx) * 180 / Math.PI;
  return a > 165 || a <= -165 ? 'W' : a > 105 ? 'SW' : a > 73 ? 'S' : a > 20 ? 'SE' : a > -23 ? 'E' : a > -70 ? 'NE' : a > -108 ? 'N' : 'NW';
}
/* Drop points that lie close to a straight line (Ramer, Douglas, Peucker) */
function plain(l, tol) {
  if (l.length < 3) return l;
  const [a, b] = [l[0], l[l.length - 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; let m = 0, k = 0;
  l.forEach((p, i) => { const d = Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / L; if (d > m) { m = d; k = i; } });
  return m > tol ? [...plain(l.slice(0, k + 1), tol).slice(0, -1), ...plain(l.slice(k), tol)] : [a, b];
}
/* Strokes in the course whose shape alone does not settle the name, checked by hand: character and stroke number */
const KNOWN = {};
for (const [id, list] of Object.entries({
  dian: '心1 必1 安2 寧2 寧4 雲2 無9 点6 点7 点8 墨9 紙4 思6 德12 為9 鶴1 鶴18 鶴19 鶴20 字2', shu: '國4 風4 遠4 福6 福12 德6 德8 德9 寧8 寧10 寧11 鶴9 事2',
  ti: '國7 致6 風8', pie: '小2', hengzhe: '硯7 道6', hengzhegou: '靜6', henggou: '鶴2', shugou: '靜16', hengzhezhepie: '道11', hengpie: '子1 字4 好4', wangou: '子2 字5 好5 了2 手4', '': '德5'
})) for (const k of list.split(' ')) KNOWN[k] = id;

/* Name a stroke and say which way it goes. A name is given only when the shape is clear. */
function describe(l, named = true) {
  const len = resample(l).len, pts = plain(l, Math.min(34, len * .12)); let way = [];
  pts.slice(1).forEach((p, i) => {
    const dx = p[0] - pts[i][0], dy = p[1] - pts[i][1], n = Math.hypot(dx, dy), h = heading(dx, dy), z = way[way.length - 1];
    if (z?.h === h) { z.n += n; z.dx += dx; z.dy += dy; } else if (n > Math.max(26, len * .055)) way.push({ h, n, dx, dy });
  });
  if (!way.length) way.push({ h: heading(l[l.length - 1][0] - l[0][0], l[l.length - 1][1] - l[0][1]), n: len, dx: 0, dy: 0 });
  /* leave out the small press at the head of a stroke and at a corner: it is not a change of direction */
  if (way.length > 1 && way[0].n < Math.max(60, Math.min(150, len * .3)) && (/^(SE|E)$/.test(way[0].h) && /^(S|SW|W)$/.test(way[1].h) && (way[0].h === 'SE' || way[0].n < 60) || /^(N|NW)$/.test(way[0].h) && way[1].h === 'NE' || way[0].h === 'SE' && way[1].h === 'E' && way[0].n < len * .25)) way.shift();
  way = way.filter((w, i) => !(i && i < way.length - 1 && w.h === 'SE' && way[i - 1].h === 'E' && /^(S|SW)$/.test(way[i + 1].h) && w.n < len * .25));
  const hs = way.map(w => w.h), key = hs.join(' '), deg = w => Math.atan2(w.dy, w.dx) * 180 / Math.PI, z = way[way.length - 1]; let id = named ? PATTERN[key] : null;
  if (named) {
    const g = deg(z), part = z.n / len;
    /* short strokes can be a dot or a line, so those go without a name */
    if (id === 'hengpie') id = part > .33 ? (g < 116 ? 'hengzhe' : part > .45 ? id : null) : g > 130 ? 'henggou' : 'hengzhe';
    if (key === 'E S W' && z.n < 80) id = null;
    if (key === 'E' && g > 3 && len > 600) id = 'pingna';
    if (key === 'SE') id = g > 60 ? (z.n > 200 ? 'shu' : null) : len < 330 ? 'dian' : id;
    if (key === 'S' && len < 245) id = null;
    if (/^(SW|S SW|SW S)$/.test(key) && len < 240 && g < 122) id = null;
    if (key === 'E' && g < -14) id = null;
    if (key === 'S SW NW' && z.n > 100 && way[1].n > len * .07) id = null;
    if (named in KNOWN) id = KNOWN[named] || null;
  }
  const arrows = hs.map(h => ARROW[h]).join(' '), say = hs.map(h => WAY[h]);
  const lean = id === 'shu' && key !== 'S' && (hs[0] === 'SE' ? 'right' : hs[0] === 'SW' ? 'left' : '');
  const text = lean ? `Pull down, leaning a little to the ${lean}.` : id ? STROKE_NAMES[id][2] : hs.length > 5 ? 'Follow the arrow in one unbroken movement.' : `Go ${say.join(', then ')}.`;
  return { id, name: id ? STROKE_NAMES[id][0] : '', py: id ? STROKE_NAMES[id][1] : '', arrows: hs.length > 5 ? '' : arrows, text, key, way, len };
}
/* Cut off the tucked-in start and end of a drawn stroke, so that arrows show the main movement only. */
function mainWay(l) {
  const cut = p => { let s = 0, k = 0, i = 1, far = null; for (; i < p.length && s < 150; i++) s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); far = p[i - 1]; if (s < 150) return p; s = 0; let best = Math.hypot(far[0] - p[0][0], far[1] - p[0][1]); for (let j = 1; j < i && s < 90; j++) { s += Math.hypot(p[j][0] - p[j - 1][0], p[j][1] - p[j - 1][1]); const d = Math.hypot(far[0] - p[j][0], far[1] - p[j][1]); if (d > best) { best = d; k = j; } } return p.slice(k); };
  return cut([...cut(l)].reverse()).reverse();
}

/* A line along a stroke with arrowheads, at its end and, for long ones, on the way. */
function arrowLine(c, l, { col = RED, lw = 8, head = 30, every = 0, end = true, halo = 'rgba(255,255,255,.92)' } = {}) {
  const N = 60, q = resample(l, N), L = q.len; if (L < 8) return;
  head = Math.min(head, L * .45); const stop = Math.max(2, Math.round((1 - head * .7 / L) * (N - 1)));
  const run = () => { c.beginPath(); q.slice(0, stop + 1).forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.stroke(); };
  const tip = (i, s) => { const b = Math.max(0, i - Math.max(2, Math.round(s * (i === N - 1 ? 1.9 : .9) / L * N))), a = Math.atan2(q[i][1] - q[b][1], q[i][0] - q[b][0]), [x, y] = q[i]; c.beginPath(); c.moveTo(x, y); for (const d of [2.6, -2.6]) c.lineTo(x + s * 1.1 * Math.cos(a + d), y + s * 1.1 * Math.sin(a + d)); c.closePath(); };
  const at = end ? [[N - 1, head]] : []; if (every) for (let d = every; d < L - every * .6; d += every) at.push([Math.round(d / L * (N - 1)), head * .85]);
  c.save(); c.lineCap = c.lineJoin = 'round';
  if (halo) { c.strokeStyle = halo; c.lineWidth = lw + 8; run(); at.forEach(([i, s]) => { tip(i, s); c.lineWidth = 9; c.stroke(); }); }
  c.strokeStyle = c.fillStyle = col; c.lineWidth = lw; run(); at.forEach(([i, s]) => { tip(i, s); c.fill(); });
  c.restore();
}
