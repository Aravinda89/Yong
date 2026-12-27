/* Figures used inside the lessons. Each takes an empty element and draws into it. */
'use strict';

/* ---------- hand-written strokes: [x, y, width, step] in a 1000 x 560 frame ---------- */
const STROKES = {
  heng: { h: '横', p: 'héng', en: 'Horizontal', way: '→', keys: [[252, 298, 10, 0], [224, 284, 36, 0], [224, 300, 66, 1], [246, 312, 80, 1], [310, 306, 70, 2], [500, 288, 66, 2], [700, 268, 68, 2], [756, 252, 70, 3], [792, 268, 96, 3], [784, 280, 88, 4], [744, 280, 60, 4], [700, 278, 10, 4]],
    steps: ['Touch down moving left, against the stroke. This hides the tip.', 'Turn down to the right and press.', 'Lift to about two thirds and travel right, rising a little.', 'Lift again, then press to the lower right.', 'Turn back to the left and lift off inside the stroke.'] },
  shu: { h: '竖', p: 'shù', en: 'Vertical, dewdrop end', way: '↓', keys: [[508, 104, 10, 0], [490, 76, 36, 0], [486, 88, 70, 1], [504, 112, 88, 1], [504, 170, 70, 2], [500, 300, 66, 2], [500, 408, 68, 2], [499, 446, 74, 3], [500, 470, 82, 3], [503, 448, 54, 4], [502, 416, 10, 4]],
    steps: ['Touch down moving up, against the stroke.', 'Turn right and press.', 'Lift a little and pull straight down with the arm.', 'Slow down and settle. The end swells like a drop.', 'Return upward and lift off.'] },
  needle: { h: '悬针', p: 'xuán zhēn', en: 'Vertical, needle end', way: '↓', keys: [[508, 92, 10, 0], [490, 64, 36, 0], [486, 76, 70, 1], [504, 100, 88, 1], [504, 158, 70, 2], [500, 290, 68, 2], [500, 390, 62, 2], [500, 460, 34, 3], [500, 524, 2, 3]],
    steps: ['Touch down moving up, against the stroke.', 'Turn right and press.', 'Pull straight down with even weight.', 'Keep moving and lift slowly over the last third. Never flick.'] },
  pie: { h: '撇', p: 'piě', en: 'Left sweep', way: '↙', keys: [[632, 92, 10, 0], [612, 70, 36, 0], [616, 92, 72, 1], [606, 150, 58, 2], [552, 272, 54, 2], [464, 382, 42, 3], [380, 450, 25, 3], [296, 498, 2, 3]],
    steps: ['Touch down moving up and left.', 'Turn and press to the lower right.', 'Travel down first, then curve left. The arm leads.', 'Carry the ink all the way to the point. Lift as you go.'] },
  na: { h: '捺', p: 'nà', en: 'Right sweep', way: '↘', keys: [[326, 122, 8, 0], [350, 130, 30, 0], [420, 188, 56, 1], [520, 288, 88, 1], [622, 390, 132, 2], [668, 426, 140, 2], [734, 438, 92, 3], [806, 432, 44, 3], [880, 424, 2, 3]],
    steps: ['Enter lightly.', 'Move to the lower right and press more with every centimetre.', 'Stop at the heaviest point, the foot.', 'Turn level and lift slowly to a point.'] },
  dian: { h: '点', p: 'diǎn', en: 'Dot', way: '↘', keys: [[436, 190, 5, 0], [470, 220, 46, 0], [512, 268, 100, 1], [546, 308, 128, 1], [548, 324, 112, 2], [520, 318, 60, 3], [486, 298, 10, 3]],
    steps: ['Enter lightly, pointing to the lower right.', 'Press in one smooth move.', 'Pause for a moment.', 'Turn back under the dot and lift off.'] },
  ti: { h: '提', p: 'tí', en: 'Rising stroke', way: '↗', keys: [[362, 380, 10, 0], [338, 362, 36, 0], [356, 386, 94, 1], [420, 358, 66, 2], [540, 288, 38, 2], [668, 208, 2, 2]],
    steps: ['Touch down moving left.', 'Turn and press to the lower right.', 'Travel up to the right and lift to a sharp point.'] },
  gou: { h: '钩', p: 'gōu', en: 'Vertical with hook', way: '↓ ↖', keys: [[528, 92, 10, 0], [510, 64, 36, 0], [506, 76, 70, 1], [524, 100, 88, 1], [524, 158, 70, 2], [520, 300, 66, 2], [520, 408, 70, 2], [514, 448, 76, 3], [502, 466, 84, 3], [478, 446, 62, 4], [430, 404, 30, 4], [388, 372, 2, 4]],
    steps: ['Touch down moving up.', 'Turn right and press.', 'Pull down with even weight.', 'Drift left a little, press and gather the tip.', 'Push to the upper left and lift to a point.'] },
  zhe: { h: '横折', p: 'héng zhé', en: 'Horizontal with turn', way: '→ ↓', keys: [[300, 150, 10, 0], [264, 136, 34, 0], [262, 150, 64, 0], [288, 160, 76, 0], [340, 154, 64, 1], [500, 138, 58, 1], [640, 122, 60, 1], [684, 108, 62, 2], [722, 130, 100, 2], [720, 166, 88, 3], [710, 240, 72, 3], [698, 340, 68, 3], [690, 430, 72, 4], [686, 466, 80, 4], [692, 446, 50, 4], [694, 420, 10, 4]],
    steps: ['Start like a horizontal.', 'Travel right, rising a little.', 'Lift, then press to the lower right. This makes the shoulder.', 'Pull down and slightly inward.', 'Settle, return and lift off.'] },
  bo: { round: 1, h: '波磔', p: 'bō zhé', en: 'Clerical wave', way: '→', keys: [[256, 296, 8, 0], [206, 294, 44, 0], [190, 314, 72, 1], [240, 326, 70, 1], [340, 302, 48, 2], [500, 290, 48, 2], [640, 308, 60, 2], [752, 344, 106, 3], [822, 332, 84, 4], [884, 296, 36, 4], [936, 256, 2, 4]],
    steps: ['Touch down moving left.', 'Turn under and press: the silkworm head.', 'Travel right in a shallow arch.', 'Sink and press.', 'Turn up and lift: the swallow’s tail.'] },
  yuan: { round: 1, h: '圆笔', p: 'yuán bǐ', en: 'Seal line', way: '↓ → ↑', keys: [[300, 130, 10, 0], [300, 94, 40, 0], [300, 130, 48, 1], [300, 240, 48, 1], [320, 350, 48, 1], [400, 420, 48, 1], [500, 440, 48, 1], [600, 420, 48, 1], [680, 350, 48, 1], [700, 240, 48, 1], [700, 100, 48, 1], [700, 88, 40, 2], [700, 130, 10, 2]],
    steps: ['Touch down against the stroke, so that the end is round.', 'Travel at one speed and one width. Turn the brush in your fingers around each bend.', 'Return along the line and lift off.'] },
  lian: { h: '连笔', p: 'lián bǐ', en: 'Linked strokes, as in 三', way: '→ ↙ → ↙ →', keys: [[292, 116, 8, 0], [272, 114, 48, 0], [340, 118, 66, 0], [470, 100, 58, 0], [566, 96, 80, 0], [536, 140, 15, 1], [440, 192, 8, 1], [350, 236, 13, 1], [340, 246, 58, 2], [430, 238, 54, 2], [548, 222, 76, 2], [510, 268, 15, 3], [380, 340, 8, 3], [262, 396, 16, 3], [256, 412, 76, 4], [400, 410, 68, 4], [600, 384, 70, 4], [736, 380, 102, 4], [712, 404, 20, 4]],
    steps: ['First stroke. Do not close it.', 'Let the tip skate back. The thread is thin because the brush is lifted, not because it is fast.', 'Second stroke starts where the thread lands.', 'Skate back again.', 'Last stroke. Close it, so that the character comes to rest.'] },
  rao: { round: 1, h: '缠绕', p: 'chán rào', en: 'Continuous loops', way: '↻', keys: Array.from({ length: 41 }, (_, i) => { const a = i / 40 * TAU * 5 + Math.PI; return [180 + i * 15.6 + 92 * Math.cos(a) + 40, 280 + 150 * Math.sin(a), i === 0 || i === 40 ? 4 : 26 + 20 * Math.sin(a + .5), i < 14 ? 0 : i < 28 ? 1 : 2]; }),
    steps: ['Move from the shoulder. The wrist does not touch anything.', 'Press on the way down and lift on the way up, without a stop.', 'Keep the tip in the middle of the line at every turn.'] }
};

const STROKES_DRILL = { ch: '缠绕', py: 'chán rào', en: 'continuous loops', keys: [STROKES.rao.keys.map(([x, y, w]) => [x - 20, y + 232, w])] };

/* ---------- drawn models for the board, 1024 units ---------- */
const line = (x1, y1, x2, y2, w = 46) => { const l = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / l * 22, uy = (y2 - y1) / l * 22; return [[x1 + ux, y1 + uy, w * .4], [x1, y1, w * .9], [x1 + ux, y1 + uy, w], [x2 - ux, y2 - uy, w], [x2, y2, w * .9], [x2 - ux, y2 - uy, w * .4]]; };
const even = (pts, w = 44) => pts.map(([x, y], i) => [x, y, i && i < pts.length - 1 ? w : w * .86]);
const flip = l => l.map(([x, ...r]) => [1024 - x, ...r]);
const DRILLS = [
  { ch: '横线', py: 'héng xiàn', en: 'even horizontal lines', keys: [180, 346, 512, 678, 844].map(y => line(130, y, 894, y)) },
  { ch: '竖线', py: 'shù xiàn', en: 'even vertical lines', keys: [180, 346, 512, 678, 844].map(x => line(x, 130, x, 894)) },
  { ch: '提按', py: 'tí àn', en: 'lift and press', keys: [230, 512, 794].map(y => Array.from({ length: 13 }, (_, i) => [120 + i * 65, y, i % 2 ? 104 : 18])) },
  { ch: '回旋', py: 'huí xuán', en: 'even spiral', keys: [Array.from({ length: 61 }, (_, i) => { const a = i / 60 * TAU * 3.2, r = 24 + i * 6.3; return [512 + r * Math.cos(a), 512 + r * Math.sin(a), i && i < 60 ? 38 : 24]; })] }
];
const SEAL = [
  { ch: '山', py: 'shān', en: 'mountain', keys: [even([[512, 170], [512, 480], [512, 800]]), even([[262, 420], [262, 620], [266, 760], [310, 800], [512, 802]]), even([[762, 420], [762, 620], [758, 760], [714, 800], [512, 802]])] },
  { ch: '水', py: 'shuǐ', en: 'water', keys: [even([[512, 130], [482, 250], [484, 380], [512, 512], [540, 640], [540, 770], [512, 894]]), even([[372, 200], [330, 290], [330, 380], [366, 466]]), even([[366, 566], [330, 650], [330, 740], [372, 830]]), even(flip([[372, 200], [330, 290], [330, 380], [366, 466]])), even(flip([[366, 566], [330, 650], [330, 740], [372, 830]]))] },
  { ch: '日', py: 'rì', en: 'sun', keys: [even([[512, 176], [380, 180], [318, 230], [312, 400], [312, 620], [320, 790], [384, 842], [512, 846]]), even([[512, 176], [644, 180], [706, 230], [712, 400], [712, 620], [704, 790], [640, 842], [512, 846]]), even([[312, 512], [512, 512], [712, 512]])] },
  { ch: '木', py: 'mù', en: 'tree', keys: [even([[512, 120], [512, 512], [512, 904]]), even([[290, 250], [300, 340], [350, 420], [430, 462], [512, 470]]), even([[734, 250], [724, 340], [674, 420], [594, 462], [512, 470]]), even([[512, 560], [430, 568], [350, 610], [300, 690], [290, 780]]), even([[512, 560], [594, 568], [674, 610], [724, 690], [734, 780]])] }
];
const wave = (y, x0 = 110, x1 = 914) => { const s = (x1 - x0) / 746, X = v => x0 + (v - 190) * s, Y = v => y + (v - 310); return [[256, 296, 8], [206, 294, 40], [190, 314, 66], [240, 326, 64], [340, 304, 46], [500, 294, 46], [640, 310, 56], [752, 342, 98], [822, 330, 78], [884, 296, 34], [936, 262, 2]].map(([a, b, w]) => [X(a), Y(b), w]); };
const CLERIC = [
  { ch: '一', py: 'yī', en: 'one', keys: [wave(520)] },
  { ch: '三', py: 'sān', en: 'three', keys: [line(290, 330, 734, 330, 54), line(320, 506, 704, 506, 52), wave(700)] },
  { ch: '山', py: 'shān', en: 'mountain', keys: [line(512, 270, 512, 700, 58), [...line(236, 450, 236, 690, 56).slice(0, 4), [244, 716, 56], [320, 724, 54], [760, 724, 54], [782, 724, 48]], line(788, 450, 788, 722, 56)] },
  { ch: '水', py: 'shuǐ', en: 'water', keys: [line(512, 250, 512, 780, 58), [[190, 430, 14], [176, 424, 46], [230, 426, 50], [392, 420, 48], [410, 440, 46], [350, 560, 46], [262, 640, 52], [180, 684, 74], [138, 672, 62], [120, 640, 20]], [[800, 356, 14], [812, 340, 48], [740, 408, 44], [650, 460, 34], [588, 484, 12]], [[566, 470, 14], [620, 520, 40], [720, 610, 64], [810, 676, 104], [872, 664, 72], [930, 616, 2]]] },
  { ch: '大', py: 'dà', en: 'big', keys: [line(220, 420, 804, 420, 54), [[512, 270, 20], [512, 250, 52], [510, 400, 52], [456, 540, 50], [340, 650, 54], [212, 706, 76], [160, 692, 62], [140, 656, 18]], [[540, 450, 12], [590, 520, 42], [700, 620, 66], [800, 694, 108], [868, 680, 74], [930, 626, 2]]] }
];

/* ---------- helpers ---------- */
const pin = (h, p) => `<span lang="zh">${h}</span> <i>${p}</i>`;
/* Draw a model into its own small canvas and keep it sharp when the size changes. */
function tile(cv, model, draw, grid = 'mi') {
  const go = () => { if (!cv.clientWidth) return; const c = fit(cv); if (grid) drawGrid(c, grid); draw ? draw(c, model) : fillModel(c, model, INK); };
  go(); const ro = new ResizeObserver(go); ro.observe(cv);
}

const FIG = {
  /* the same two characters in five scripts */
  scripts(el) {
    const rows = [['篆书', 'zhuànshū', 'Seal', 'Before and during Qin, to 206 BC', 'Even lines, round turns', SEAL], ['隶书', 'lìshū', 'Clerical', 'Han, 206 BC to AD 220', 'Wide and flat, with a wave', CLERIC], ['楷书', 'kǎishū', 'Regular', 'Mature by Tang, 618 to 907', 'Every stroke separate', 0], ['行书', 'xíngshū', 'Running', 'Used daily from late Han on', 'Strokes begin to link', 'Zhi Mang Xing'], ['草书', 'cǎoshū', 'Cursive', 'Used from Han on', 'Characters are abbreviated', 'Liu Jian Mao Cao']];
    el.innerHTML = `<div class="five">${rows.map(r => `<div><canvas></canvas><canvas></canvas><p><b>${r[2]}</b> ${pin(r[0], r[1])}<br>${r[4]}<br><small>${r[3]}</small></p></div>`).join('')}</div><figcaption>山水 <i>shānshuǐ</i>, “mountains and water”, in the five scripts. Seal and clerical are drawn for this course. Running and cursive use brush fonts.</figcaption>`;
    el.querySelectorAll('.five>div').forEach((d, i) => ['山', '水'].forEach(async (ch, k) => {
      const s = rows[i][5], it = Array.isArray(s) ? s.find(x => x.ch === ch) : { ch, font: s || undefined };
      tile(d.querySelectorAll('canvas')[k], await loadModel(it), null, null);
    }));
  },

  brush(el) {
    el.innerHTML = `<svg viewBox="0 0 720 190" role="img" aria-label="Parts of a brush: handle, root, belly and tip">
      <rect x="20" y="66" width="392" height="26" rx="6" fill="#a8763e"/><rect x="20" y="66" width="392" height="9" rx="4" fill="#c4935a"/>
      <path d="M20 79h-14" stroke="#cb2026" stroke-width="3"/><rect x="404" y="61" width="26" height="36" rx="3" fill="#2a211b"/>
      <path d="M430 62C480 50 540 56 600 72C630 79 650 80 664 79C650 80 630 84 600 90C540 104 480 108 430 96Z" fill="#efe6d8" stroke="#8b7a66"/>
      <path d="M560 63C580 67 610 76 664 79C620 84 590 93 560 97C566 86 566 74 560 63Z" fill="#17120e"/>
      <g fill="none" stroke="currentColor"><path d="M215 100v22M452 112v14M524 112v14M620 96v30"/></g>
      <g fill="currentColor" font-size="20" text-anchor="middle"><text x="215" y="146">Handle 笔杆</text><text x="428" y="146">Root 笔根</text><text x="535" y="146">Belly 笔腹</text><text x="642" y="146">Tip 笔锋</text><text x="428" y="172" font-size="17">never press this far</text><text x="636" y="172" font-size="17">does the writing</text></g></svg>
      <figcaption>Load the whole head with ink, then write with the front half of it.</figcaption>`;
  },

  /* six traditional brushes: their shape, and what each makes of the same movement */
  brushes(el) {
    el.innerHTML = `<div class="gallery">${Object.entries(BRUSHES).map(([k, B]) => `<div><canvas class="hang"></canvas><div><h4>${pin(B.h, B.p)} ${B.en}</h4><canvas class="mark"></canvas><p>${B.hair}. ${B.shape}. <b>${B.use}</b></p><button type="button" data-use="${k}">Use this brush</button></div></div>`).join('')}</div><figcaption>Each line above was made by the same movement of the hand: slow, a turn, then a quick exit. Only the brush is different.</figcaption>`;
    const way = [[70, 105], [330, 80], [430, 92], [470, 150], [560, 182], [760, 150], [930, 70]];
    el.querySelectorAll('.gallery>div').forEach((d, i) => {
      const k = Object.keys(BRUSHES)[i], cv = d.querySelector('.mark'), pts = sampleStroke(k, way, BRUSHES[k].size * .78);
      hangBrush(d.querySelector('.hang'), k, 2.5, 1.55);
      const go = () => { if (cv.clientWidth) inkPath(fit(cv, 1000, .25), pts); }; go(); new ResizeObserver(go).observe(cv);
    });
    const now = id => el.querySelectorAll('[data-use]').forEach(b => { const on = b.dataset.use === id; b.setAttribute('aria-pressed', on); b.textContent = on ? 'On the practice board' : 'Use this brush'; });
    now(store.get('board', {}).brush || 'jian');
    el.addEventListener('click', e => { const b = e.target.closest('[data-use]'); if (!b) return; document.dispatchEvent(new CustomEvent('brush', { detail: b.dataset.use })); now(b.dataset.use); });
    el.closest('.les')?.addEventListener('click', e => { const b = e.target.closest('.rack button'); if (b) now(b.dataset.b); });
  },

  /* the way each basic stroke travels */
  ways(el) {
    const R = [['heng', '→', 'Left to right, rising a little'], ['shu', '↓', 'Top to bottom'], ['pie', '↙', 'Down to the left, lifting'], ['na', '↘', 'Down to the right, pressing'], ['dian', '↘', 'A short press, then back'], ['ti', '↗', 'Up to the right, lifting'], ['gou', '↓ ↖', 'Down, then hook up to the left'], ['zhe', '→ ↓', 'Right, then down']];
    el.innerHTML = `<div class="ways">${R.map(([k, a, t]) => `<div><canvas></canvas><p><b>${pin(STROKES[k].h, STROKES[k].p)} <em>${a}</em></b><br>${t}</p></div>`).join('')}</div><figcaption>The red dot is where the brush lands. Everything runs left to right or top to bottom. Only sweeps and hooks travel to the left, and only hooks and the rising stroke go up.</figcaption>`;
    el.querySelectorAll('canvas').forEach((cv, i) => {
      const k = R[i][0], pts = dense(STROKES[k].keys, 6), X = pts.map(p => p.x), Y = pts.map(p => p.y), cx = (Math.min(...X) + Math.max(...X)) / 2, cy = (Math.min(...Y) + Math.max(...Y)) / 2;
      /* the main movement only: leave out the tucked-in entry and exit */
      const main = { heng: [[262, 306], [500, 288], [752, 262]], shu: [[504, 112], [500, 300], [500, 462]], pie: [[612, 100], [592, 180], [552, 272], [464, 382], [340, 474]], na: [[372, 150], [520, 288], [640, 404], [734, 436], [850, 428]], dian: [[462, 214], [512, 268], [550, 314]], ti: [[362, 384], [420, 358], [540, 288], [640, 226]], gou: [[522, 100], [520, 300], [516, 440], [496, 458], [404, 384]], zhe: [[284, 158], [500, 138], [690, 118], [718, 140], [698, 340], [690, 450]] }[k];
      const go = () => { if (!cv.clientWidth) return; const c = fit(cv, 660, .8); c.translate(330 - cx, 264 - cy); inkPath(c, pts, '#cdc4b8'); arrowLine(c, main, { lw: 9, head: 36, halo: null }); c.fillStyle = RED; c.beginPath(); c.arc(...main[0], 17, 0, TAU); c.fill(); }; go(); new ResizeObserver(go).observe(cv);
    });
  },

  /* fingers seen from above */
  grip(el) {
    const F = [[182, 'Thumb', '擫', 'yè', 'presses outward', 62, 0], [38, 'Index', '押', 'yā', 'presses inward', 54, 0], [88, 'Middle', '钩', 'gōu', 'hooks toward you', 56, 0], [300, 'Ring', '格', 'gé', 'pushes away from you', 52, 0], [300, 'Little', '抵', 'dǐ', 'supports the ring finger', 46, 62]];
    const P = { Thumb: [252, 194, 'end'], Index: [520, 92, 'start'], Middle: [356, 62, 'end'], Ring: [486, 282, 'start'], Little: [518, 352, 'start'] };
    el.innerHTML = `<svg viewBox="70 20 660 400" role="img" aria-label="Five fingers around the brush handle, seen from above, with the direction each one pushes">
      <defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#cb2026"/></marker></defs>
      ${F.map(([a, n, h, p, t, r, off]) => { const A = -a * Math.PI / 180, R = 40 + r * .78 + off, x = 400 + R * Math.cos(A), y = 200 + R * Math.sin(A), l = 86;
      const [tx, ty, an] = P[n];
      return `<g transform="translate(${x} ${y}) rotate(${-a})"><rect x="${-r * .7}" y="${-r * .46}" width="${l}" height="${r * .92}" rx="${r * .46}" fill="#e6b995" stroke="#7c4f33" stroke-width="2"/>${off ? '' : `<path d="M${r * .5} 0H${-r * .34}" stroke="#cb2026" stroke-width="5" marker-end="url(#ah)"/>`}</g>
        <text x="${tx}" y="${ty}" text-anchor="${an}" fill="currentColor" font-size="22" font-weight="700">${n} <tspan lang="zh">${h}</tspan> <tspan font-style="italic" font-weight="400">${p}</tspan></text><text x="${tx}" y="${ty + 24}" text-anchor="${an}" fill="currentColor" font-size="19">${t}</text>`; }).join('')}
      <circle cx="400" cy="200" r="36" fill="#a8763e" stroke="#5b3b1b" stroke-width="3"/><circle cx="400" cy="200" r="20" fill="none" stroke="#c4935a" stroke-width="3"/>
      <text x="330" y="408" text-anchor="middle" fill="currentColor" font-size="19">You sit here</text></svg>
      <figcaption>Right hand, looking straight down at the end of the handle. The pushes cancel out, so the brush stands upright with little force.</figcaption>`;
  },

  wrist(el) {
    const A = [['Resting wrist', '枕腕', 'zhěn wàn', 'Characters under 2 cm', 0], ['Raised wrist', '提腕', 'tí wàn', '3 to 8 cm. Start here.', 1], ['Raised elbow', '悬肘', 'xuán zhǒu', 'Over 8 cm, and all fast scripts', 2]];
    el.innerHTML = `<div class="three">${A.map(([n, h, p, t, k]) => {
      const el_ = k === 2 ? [186, 74] : [196, 126], wr = k === 0 ? [98, 124] : k === 1 ? [96, 96] : [94, 78];
      return `<div><svg viewBox="0 0 240 170" role="img" aria-label="${n}"><rect x="0" y="138" width="240" height="8" fill="#6d4a2b"/><rect x="24" y="134" width="80" height="4" fill="#fff" stroke="#8b7a66"/>
      ${k === 0 ? '<rect x="78" y="128" width="40" height="10" rx="4" fill="#cb2026"/>' : ''}
      <path d="M${el_[0]} ${el_[1]}L${wr[0]} ${wr[1]}" stroke="#e6b995" stroke-width="24" stroke-linecap="round"/><path d="M${el_[0]} ${el_[1]}L${k === 2 ? 236 : 236} ${k === 2 ? 26 : 62}" stroke="#d3a07a" stroke-width="28" stroke-linecap="round"/>
      <path d="M${wr[0]} ${wr[1]}L${66} ${wr[1] - 12}" stroke="#e6b995" stroke-width="24" stroke-linecap="round"/>
      <path d="M58 ${wr[1] - 70}V${k === 0 ? 118 : 112}" stroke="#a8763e" stroke-width="8"/><path d="M53 110h10l-5 26z" fill="#17120e"/></svg><p><b>${n}</b> ${pin(h, p)}<br>${t}</p></div>`; }).join('')}</div>`;
  },

  /* pressure and tip position */
  tip(el) {
    el.innerHTML = `<svg viewBox="0 0 720 380" role="img" aria-label="A brush pressed on paper, and the mark it leaves"><g class="v"></g></svg>
      <div class="ctl"><label for="tipP">Lift<input id="tipP" type="range" min="0" max="100" value="45">Press</label>
      <div class="ladder" role="group" aria-label="Tip position"><button type="button" data-t="0" aria-pressed="true"><span lang="zh">中锋</span>Centre tip</button><button type="button" data-t="1" aria-pressed="false"><span lang="zh">侧锋</span>Side tip</button></div></div><p class="say" aria-live="polite"></p>`;
    let side = 0; const P = el.querySelector('input'), v = el.querySelector('.v'), say = el.querySelector('.say');
    const draw = () => {
      const p = P.value / 100, y0 = 214, yf = y0 - 128 + p * 62, x = 430, lean = side ? 34 : 0, w = 5 + p * 78, tx = x - 6 - p * 74, my = 306;
      const q = Array.from({ length: 41 }, (_, i) => { const px = 70 + i * (tx - 70) / 40, r = side ? Math.sin(i * 7.3) * w * .07 + Math.sin(i * 3.1) * w * .05 : 0; return `${px.toFixed(1)} ${(my + w / 2 + r).toFixed(1)}`; });
      v.innerHTML = `<rect x="30" y="${y0}" width="660" height="7" fill="#8b7a66"/>
        <g transform="rotate(${lean} ${x} ${yf})"><rect x="${x - 11}" y="${yf - 260}" width="22" height="262" fill="#a8763e"/><rect x="${x - 11}" y="${yf - 260}" width="8" height="262" fill="#c4935a"/><rect x="${x - 15}" y="${yf - 14}" width="30" height="20" rx="2" fill="#2a211b"/></g>
        <path d="M${x - 14} ${yf + 4}C${x - 24} ${yf + 40} ${x - 26 - p * 20} ${y0 - 26} ${tx} ${y0}L${x + p * 12} ${y0}C${x + 22 + p * 14} ${y0 - 34} ${x + 22} ${yf + 34} ${x + 14} ${yf + 4}Z" fill="#17120e" stroke="currentColor" stroke-opacity=".35"/>
        <path d="M${x - 8} ${yf + 8}C${x - 10} ${yf + 50} ${x - 14 - p * 20} ${y0 - 12} ${tx} ${y0 - 1}" fill="none" stroke="#cb2026" stroke-width="3"/>
        <rect x="30" y="${my - 54}" width="660" height="108" fill="#fdfcf8"/>
        <path d="M70 ${my - w / 2}L${tx} ${my - w / 2}A${w / 2} ${w / 2} 0 0 1 ${tx} ${my + w / 2}L${q.reverse().join('L')}A${w / 2} ${w / 2} 0 0 1 70 ${my - w / 2}Z" fill="#17120e"/>
        <path d="M70 ${side ? my - w / 2 + 2 : my}H${tx}" stroke="#ff5b52" stroke-width="3" stroke-dasharray="9 6"/>
        <g fill="currentColor" class="big-t"><text x="30" y="${y0 - 14}">From the side</text><text x="30" y="378">On the paper. The dashed line is the path of the tip.</text></g>
        <path d="M560 ${y0 - 46}h90m-14 -8l14 8l-14 8" fill="none" stroke="currentColor" stroke-width="3"/><text x="604" y="${y0 - 58}" fill="currentColor" class="big-t" text-anchor="middle">Moving</text>`;
      say.innerHTML = (p < .3 ? 'Only the front third touches. Use this for fine lines, links and points.' : p < .72 ? 'Up to half the hair touches. Most strokes live here.' : p < .9 ? 'Two thirds down. Use this for the foot of a <i>nà</i> or a heavy dot, and only for a moment.' : 'Too far. The root is on the paper, the hair splays and will not spring back.') + (side ? ' With the brush tilted, the tip runs along one edge: that edge is sharp and the other is rough and thin in ink.' : ' With the brush upright, the tip runs down the middle and ink spreads evenly to both edges.');
    };
    P.addEventListener('input', draw);
    el.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b) return; side = +b.dataset.t; el.querySelectorAll('[data-t]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
    draw();
  },

  /* a stroke, step by step */
  lab(el, arg) {
    const ids = arg.split(','); let id, pts, T, raf;
    el.innerHTML = `${ids.length > 1 ? `<div class="chips">${ids.map(i => `<button type="button" data-i="${i}"><span lang="zh">${STROKES[i].h}</span> ${STROKES[i].en}</button>`).join('')}</div>` : ''}<canvas class="lab"></canvas>
      <p class="way"></p><div class="ctl"><button type="button" class="go">Play</button><label>Step through<input type="range" min="0" max="1000" value="1000" aria-label="Position in the stroke"></label></div><ol class="steps"></ol>`;
    const cv = el.querySelector('canvas'), R = el.querySelector('input'), ol = el.querySelector('ol');
    const draw = () => {
      if (!cv.clientWidth) return; const c = fit(cv, 1000, .56), t = R.value / 1000 * T; let n = pts.findIndex(p => p.t > t); if (n < 0) n = pts.length; n = Math.max(2, n);
      inkPath(c, pts, '#e6e0d8'); inkPath(c, pts, INK, 1, n);
      const tip = p => [p.x - p.w * .02, p.y - p.w * .02];
      arrowLine(c, pts.slice(0, n).map(tip), { col: '#ff5b52', lw: 4, head: 26, every: 120, end: n >= pts.length, halo: null });
      const p = pts[n - 1], q = pts[Math.max(0, n - 4)]; if (n < pts.length) drawBrush(c, STROKES[id].round ? 'yang' : 'jian', p.x, p.y, { size: STROKES[id].round ? 58 : 74, press: p.w / 88, dir: Math.atan2(p.y - q.y, p.x - q.x), ghost: true, len: 700 });
      c.fillStyle = RED; c.beginPath(); c.arc(pts[0].x, pts[0].y, 9, 0, TAU); c.fill();
      [...ol.children].forEach((li, i) => li.classList.toggle('on', n < pts.length && i === p.s));
    };
    const play = () => {
      cancelAnimationFrame(raf); if (calm()) { R.value = 1000; return draw(); } let t0 = 0, D = T * 1.9;
      const f = n => { if (!el.isConnected) return; t0 ||= n; R.value = Math.min(1000, (n - t0) / D * 1000); draw(); if (n - t0 < D) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f);
    };
    const pick = i => {
      id = i; pts = dense(STROKES[i].keys, 5, STROKES[i].round); T = pts[pts.length - 1].t; cancelAnimationFrame(raf); R.value = 1000;
      el.querySelector('.way').innerHTML = `<b>${pin(STROKES[i].h, STROKES[i].p)} <em>${STROKES[i].way}</em></b> The arrows show the path of the tip.`; ol.innerHTML = STROKES[i].steps.map(s => `<li>${s}</li>`).join(''); el.querySelectorAll('[data-i]').forEach(b => b.setAttribute('aria-pressed', b.dataset.i === i)); draw();
    };
    el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.i) pick(b.dataset.i); play(); });
    R.addEventListener('input', () => { cancelAnimationFrame(raf); draw(); });
    pick(ids[0]); const ro = new ResizeObserver(draw); ro.observe(cv);
  },

  /* the eight strokes named on yong */
  async yong8(el) {
    const L = [['侧', 'cè', 'Dot', 'Leans like a rock about to fall. Press, then turn back.', 612, 104], ['勒', 'lè', 'Horizontal', 'Reined in like a horse. Do not let it slide.', 392, 323], ['努', 'nǔ', 'Vertical', 'Drawn like a bow. Slightly curved, never rigid.', 505, 540], ['趯', 'tì', 'Hook', 'Gather the tip, then kick it out.', 408, 916], ['策', 'cè', 'Rising stroke', 'A touch of the whip. Lift to the right.', 214, 512], ['掠', 'lüè', 'Long left sweep', 'Combs down to the left. Ink reaches the point.', 262, 690], ['啄', 'zhuó', 'Short left sweep', 'A bird pecking. Quick and sharp.', 690, 366], ['磔', 'zhé', 'Right sweep', 'Press to the foot, then open to the right.', 726, 652]];
    el.innerHTML = `<div class="yong"><svg viewBox="50 40 930 930" role="img" aria-label="The character yong with its eight strokes numbered and an arrow along each one"></svg><ol>${L.map((l, i) => `<li><b>${pin(l[0], l[1])}</b> ${l[2]}. ${l[3]}</li>`).join('')}</ol></div>`;
    try {
      const m = await loadKai('永');
      /* cut strokes 2 and 3 at their corners to get the eight movements */
      const top = (l, g) => l.reduce((b, p, i) => g(p) > g(l[b]) ? i : b, 0), R = m.med.map(l => resample(l, 60)), a = top(R[1], p => p[0] - p[1]), z = top(R[1], p => p[1]), k = top(R[2], p => p[0] - p[1] * .5);
      const ways = [R[0], R[1].slice(0, a + 1), R[1].slice(a, z + 1), R[1].slice(z), R[2].slice(0, k + 1), R[2].slice(k), R[3], R[4]].map(l => 'M' + l.slice(0, Math.max(2, l.length - 2)).map(p => p.map(Math.round).join(' ')).join('L'));
      el.querySelector('svg').innerHTML = `<defs><marker id="a8" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="44" markerHeight="44" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="#cb2026" stroke="#fff" stroke-width="1.4"/></marker></defs><g transform="matrix(1 0 0 -1 0 900)" fill="currentColor">${m.d.map(d => `<path d="${d}"/>`).join('')}</g><g fill="none" stroke-linejoin="round" stroke-linecap="round">${ways.map(d => `<path d="${d}" stroke="#fff" stroke-width="17"/><path d="${d}" stroke="#cb2026" stroke-width="10" marker-end="url(#a8)"/>`).join('')}</g>${L.map((l, i) => `<circle cx="${l[4]}" cy="${l[5]}" r="42" fill="#cb2026" stroke="#fff" stroke-width="6"/><text x="${l[4]}" y="${l[5] + 19}" text-anchor="middle" font-size="54" font-weight="700" fill="#fff">${i + 1}</text>`).join('')}`;
    } catch { el.querySelector('svg').remove(); }
  },

  order(el) {
    const R = [['三', 'Top before bottom'], ['川', 'Left before right'], ['十', 'Horizontal before the vertical that crosses it'], ['人', 'Left sweep before right sweep'], ['小', 'Centre before the two sides'], ['月', 'Outside before inside'], ['田', 'Fill the box, then close it'], ['近', 'Walking radical last']];
    el.innerHTML = `<div class="order">${R.map(r => `<div><p>${r[1]}</p><div data-ch="${r[0]}"></div></div>`).join('')}</div>`;
    el.querySelectorAll('[data-ch]').forEach(async d => {
      const m = await loadModel({ ch: d.dataset.ch }); if (!m.med) { d.textContent = m.ch; return; }
      d.innerHTML = m.med.map(() => '<canvas></canvas>').join('');
      d.querySelectorAll('canvas').forEach((cv, i) => tile(cv, m, c => { fillModel(c, m, 'rgba(120,105,92,.16)'); fillModel(c, m, INK, 0, i); fillModel(c, m, RED, i, i + 1); arrowLine(c, m.med[i], { col: INK, lw: 20, head: 120, halo: null }); }, null));
    });
  },

  /* spot the better structure */
  quiz(el) {
    const Q = [
      { ch: '三', g: [{ s: [0], sx: 1.34 }, { s: [1], sx: 1.72, dy: -58 }], why: 'Gaps are equal, lengths are not. The middle stroke is shortest and the last is longest.' },
      { ch: '十', g: [{ s: [1], dx: 128 }], why: 'The vertical stands on the centre line and divides the horizontal evenly. Move it and the character falls over.' },
      { ch: '林', g: [{ s: [0, 1, 2, 3], sx: 1.3, dx: 62 }, { s: [4, 5, 6, 7], sx: .78, dx: 66 }], why: 'The left part gives way. It is narrower, and its last stroke shrinks to a dot to make room for the right part.' },
      { ch: '書', g: [{ s: [6, 7, 8, 9], dx: -128 }], why: 'Every layer hangs on one centre line, although the layers differ in width.' },
      { ch: '國', g: [{ s: [2, 3, 4, 5, 6, 7, 8, 9], sx: .62, sy: .62, dx: 72, dy: 86 }], why: 'The inside fills the frame evenly and comes close to its walls without touching them.' }
    ];
    let k = 0, right = 0; el.innerHTML = '<div class="quiz"></div>'; const box = el.firstChild;
    const bent = (c, m, g) => m.paths.forEach((p, i) => {
      const t = g.find(x => x.s.includes(i)); c.save(); c.fillStyle = INK;
      if (t) { const a = t.s.flatMap(j => m.med[j]), X = a.map(q => q[0]), Y = a.map(q => q[1]), cx = (Math.min(...X) + Math.max(...X)) / 2, cy = (Math.min(...Y) + Math.max(...Y)) / 2; c.translate(cx + (t.dx || 0), cy + (t.dy || 0)); c.scale(t.sx || 1, t.sy || 1); c.translate(-cx, -cy); }
      c.fill(p); c.restore();
    });
    const show = async () => {
      const q = Q[k], m = await loadModel({ ch: q.ch }), good = [1, 0, 0, 1, 0][k];
      if (!m.paths) { box.textContent = 'This exercise needs the stroke data, which did not load.'; return; }
      box.innerHTML = `<p><b>Which one is better built?</b> ${k + 1} of ${Q.length}</p><div class="pair">${[0, 1].map(i => `<button type="button" data-p="${i}" aria-label="${i ? 'Right' : 'Left'} version"><canvas></canvas></button>`).join('')}</div><p class="say" aria-live="polite">Pick one.</p>`;
      box.querySelectorAll('canvas').forEach((cv, i) => tile(cv, m, c => i === good ? fillModel(c, m, INK) : bent(c, m, q.g), 'tian'));
      box.onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.n) { k = (k + 1) % Q.length; if (!k) right = 0; return show(); }
        if (box.dataset.done === String(k)) return; box.dataset.done = k; const ok = +b.dataset.p === good; right += ok;
        box.querySelectorAll('[data-p]').forEach((x, i) => x.classList.add(i === good ? 'yes' : 'no'));
        box.querySelector('.say').innerHTML = `<b>${ok ? 'Yes.' : 'The other one.'}</b> ${q.why} ${k === Q.length - 1 ? `You got ${right} of ${Q.length}. ` : ''}<button type="button" data-n="1">${k === Q.length - 1 ? 'Start again' : 'Next pair'}</button>`;
      }; box.dataset.done = '';
    };
    show();
  },

  /* how components share the square */
  parts(el) {
    const R = [['江', 3, 'lr', 'river', 'Water radical: narrow'], ['好', 3, 'lr', 'good', 'Two near equals'], ['都', 8, 'lr', 'capital', 'Left wide, right narrow'], ['思', 5, 'tb', 'to think', 'Heart spreads wider below'], ['雲', 8, 'tb', 'cloud', 'Rain covers what is under it'], ['書', 6, 'tb', 'to write', 'Tall top, compact base']];
    el.innerHTML = `<div class="parts">${R.map(r => `<div><canvas></canvas><p><b lang="zh">${r[0]}</b> ${r[3]}<br>${r[4]}<br><small></small></p></div>`).join('')}</div>`;
    el.querySelectorAll('.parts>div').forEach(async (d, i) => {
      const [ch, n, t] = R[i], m = await loadModel({ ch }); if (!m.med) return tile(d.firstChild, m);
      const k = t === 'lr' ? 0 : 1, ext = a => { const v = a.flat().map(p => p[k]); return [Math.min(...v), Math.max(...v)]; }, A = ext(m.med.slice(0, n)), B = ext(m.med.slice(n)), cut = (A[1] + B[0]) / 2;
      const lo = Math.min(A[0], B[0]) - 20, hi = Math.max(A[1], B[1]) + 20, share = Math.round((cut - lo) / (hi - lo) * 100);
      d.querySelector('small').textContent = `${t === 'lr' ? 'Left' : 'Top'} ${share}%, ${t === 'lr' ? 'right' : 'bottom'} ${100 - share}%`;
      tile(d.firstChild, m, c => { fillModel(c, m, INK); c.strokeStyle = RED; c.lineWidth = 9; c.setLineDash([26, 18]); c.beginPath(); k ? (c.moveTo(40, cut), c.lineTo(984, cut)) : (c.moveTo(cut, 40), c.lineTo(cut, 984)); c.stroke(); }, null);
    });
  },

  compose(el) { el.innerHTML = '<p><a class="btn" href="#compose">Open the composer</a></p>'; }
};
