/* The practice board: a square of paper you can write on with a mouse, finger or stylus. */
'use strict';

const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('shufa.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('shufa.' + k, JSON.stringify(v)); } catch { } }
};
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const isHan = ch => /\p{Script=Han}/u.test(ch);
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* The four steps of copying. This is the order calligraphers have always used. */
const LADDER = [
  ['trace', '描红', 'Trace', 'Write over a pale red model.'],
  ['outline', '双钩', 'Outline', 'Fill an empty outline.'],
  ['beside', '对临', 'Beside', 'Look at the model, write on clean paper.'],
  ['memory', '背临', 'Memory', 'The model is hidden. Check when you finish.']
];

const DIRS = { next: 'Next stroke', all: 'All strokes', off: 'Off' };

class Board {
  constructor(host, { items, mode = 'trace', any = false, demo = false, plain = false }) {
    Object.assign(this, { host, items, mode, any, i: 0, strokes: [], live: null, anim: 0, shown: null });
    this.set = { size: 78, ink: .85, grid: 'mi', water: false, brush: 'jian', dirs: 'next', hand: true, ...store.get('board', {}) };
    if (!BRUSHES[this.set.brush]) this.set.brush = 'jian';
    host.classList.add('board');
    host.innerHTML = `
      <div class="who"><canvas class="mini" aria-hidden="true"></canvas><div class="name"></div></div>
      ${plain ? '' : `<div class="chips" role="group" aria-label="Characters in this lesson"></div>
      <div class="ladder" role="group" aria-label="How much help the board gives">${LADDER.map(l => `<button type="button" data-m="${l[0]}" title="${l[3]}"><span lang="zh">${l[1]}</span>${l[2]}</button>`).join('')}</div>`}
      <div class="dir" aria-live="polite"></div>
      <div class="sheet"><canvas class="g"></canvas><canvas class="k"></canvas><canvas class="o"></canvas><canvas class="b" aria-hidden="true"></canvas></div>
      <div class="acts">
        <button type="button" data-a="watch">Watch</button><button type="button" data-a="undo">Undo</button>
        <button type="button" data-a="clear">Clear</button><button type="button" data-a="replay">Replay mine</button>
        <button type="button" data-a="check" class="go">Check</button>
      </div>
      <div class="verdict" aria-live="polite"></div>
      ${plain ? '' : `<div class="rack" role="group" aria-label="Brush">${Object.entries(BRUSHES).map(([k, B]) => `<button type="button" data-b="${k}" title="${B.hair}. ${B.use}"><canvas></canvas><span lang="zh">${B.h}</span>${B.en}</button>`).join('')}</div><p class="about"></p>
      <div class="sets">
        <label>Brush size<input type="range" data-s="size" min="18" max="170" value="${this.set.size}"></label>
        <label>Ink on brush<input type="range" data-s="ink" min="0" max="1" step=".05" value="${this.set.ink}"></label>
        <label>Paper<select data-s="grid">${Object.entries(GRIDS).map(([k, v]) => `<option value="${k}"${k === this.set.grid ? ' selected' : ''}>${v}</option>`).join('')}</select></label>
        <label>Directions<select data-s="dirs">${Object.entries(DIRS).map(([k, v]) => `<option value="${k}"${k === this.set.dirs ? ' selected' : ''}>${v}</option>`).join('')}</select></label>
        <label class="tick"><input type="checkbox" data-s="hand"${this.set.hand ? ' checked' : ''}>Show the brush</label>
        <label class="tick"><input type="checkbox" data-s="water"${this.set.water ? ' checked' : ''}>Water cloth: strokes dry and vanish</label>
      </div>`}`;
    const q = s => host.querySelector(s);
    this.sheet = q('.sheet'); this.G = q('.g'); this.K = q('.k'); this.O = q('.o'); this.B = q('.b'); this.mini = q('.mini');
    host.addEventListener('click', e => this.click(e));
    host.addEventListener('input', e => {
      const k = e.target.dataset.s; if (!k) return;
      this.set[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.tagName === 'SELECT' ? e.target.value : +e.target.value;
      store.set('board', this.set); if (k === 'grid') this.guide(); if (k === 'dirs') { this.overlay(); this.name(); } if (k === 'hand') this.hand();
    });
    const o = this.O;
    o.addEventListener('pointerdown', e => this.down(e));
    o.addEventListener('pointermove', e => this.move(e));
    for (const t of ['pointerup', 'pointercancel']) o.addEventListener(t, e => this.up(e));
    o.addEventListener('pointerleave', () => this.live || this.hand());
    host.querySelectorAll('.rack canvas').forEach(k => hangBrush(k, k.parentNode.dataset.b, 1.15));
    this.onBrush = e => this.useBrush(e.detail); document.addEventListener('brush', this.onBrush);
    this.ro = new ResizeObserver(() => this.size()); this.ro.observe(this.sheet); this.size(); this.useBrush(this.set.brush, this.set.size);
    this.pick(0, demo);
  }
  dispose() { this.ro.disconnect(); document.removeEventListener('brush', this.onBrush); cancelAnimationFrame(this.anim); cancelAnimationFrame(this.loop); this.dead = true; }

  click(e) {
    const b = e.target.closest('button'); if (!b) return;
    const { a, m, c, b: br } = b.dataset;
    if (br) this.useBrush(br);
    if (m) { this.mode = m; this.verdict(); this.guide(); this.name(); }
    if (c) this.pick(+c);
    if (a === 'undo') { this.strokes.pop(); this.verdict(); this.redraw(); }
    if (a === 'clear') this.clear();
    if (a === 'watch') this.watch();
    if (a === 'replay') this.replay();
    if (a === 'check') this.check();
  }
  /* Take up a brush. Each one has its own size, spring, ink and mark; see brushes.js. */
  useBrush(id, size) {
    const B = BRUSHES[id]; Object.assign(this.set, { brush: id, size: size || B.size }); store.set('board', this.set);
    const h = this.host, r = h.querySelector('[data-s=size]'); if (!r) return; r.value = this.set.size;
    h.querySelectorAll('.rack button').forEach(b => b.setAttribute('aria-pressed', b.dataset.b === id));
    h.querySelector('.about').innerHTML = `<b><span lang="zh">${B.h}</span> <i>${B.p}</i>, ${B.en.toLowerCase()}.</b> ${B.hair}. ${B.shape}. ${B.use}`;
  }
  /* Show the brush over the paper, or put it away when called with nothing. */
  hand(x, y, o = {}) {
    const c = this.cb; if (!c) return; c.clearRect(0, 0, U, U); const on = this.set.hand; this.O.style.cursor = on ? 'none' : ''; if (x === undefined || !on) return;
    drawBrush(c, this.set.brush, x, y, { size: this.set.size, ghost: true, ...o });
  }
  clear() { cancelAnimationFrame(this.anim); this.playing = false; this.hand(); this.strokes = []; this.verdict(); this.sheet.querySelectorAll('.fade').forEach(n => n.remove()); this.redraw(); this.overlay(); }
  async pick(i, demo) {
    const it = this.items[this.i = i]; this.model = null; this.clear(); this.name();
    const m = await loadModel(it); if (this.dead || this.items[this.i] !== it) return;
    this.model = m; this.name(); this.guide(); if (demo) this.watch();
  }
  addChar(ch) {
    let i = this.items.findIndex(x => x.ch === ch && !x.font && !x.keys);
    if (i < 0) i = this.items.push({ ch }) - 1;
    this.pick(i);
  }
  name() {
    const it = this.items[this.i], m = this.model, h = this.host;
    h.dataset.mode = this.mode;
    h.querySelector('.name').innerHTML = `<b lang="zh">${esc(it.ch)}</b><span>${it.py ? `<i>${esc(it.py)}</i> ` : ''}${esc(it.en || '')}</span><small>${!m ? 'Loading the model' : m.offline ? 'Stroke data did not load, so a font is shown. Check your connection.' : m.med ? `${m.med.length} stroke${m.med.length > 1 ? 's' : ''}` : 'Model from a brush font, no stroke order'}</small>`;
    const chips = h.querySelector('.chips');
    if (chips) chips.innerHTML = this.items.length > 1 ? this.items.map((x, i) => `<button type="button" data-c="${i}" lang="zh" aria-pressed="${i === this.i}" ${x.font ? `style="font-family:'${x.font}',serif"` : ''}>${esc(x.ch)}</button>`).join('') : '';
    h.querySelectorAll('.ladder button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === this.mode));
    h.querySelector('[data-a=watch]').hidden = !!m && !m.med;
    this.small();
  }
  small() {
    const m = this.model, n = this.strokes.length; if (!m || !this.mini.clientWidth) return;
    const c = fit(this.mini); drawGrid(c, 'mi'); if (this.mode === 'memory') return; const on = this.mode === 'beside' && m.med && this.set.dirs !== 'off';
    fillModel(c, m, on && n < m.med.length ? 'rgba(23,18,14,.45)' : INK); if (on) this.ways(c, 1.5);
  }
  size() { this.cg = fit(this.G); this.ck = fit(this.K); this.co = fit(this.O); this.cb = fit(this.B); this.guide(); this.redraw(); this.name(); }
  guide() {
    const c = this.cg; if (!c) return;
    c.clearRect(0, 0, U, U); drawGrid(c, this.set.grid);
    if (this.model && this.mode === 'trace') fillModel(c, this.model, GUIDE);
    if (this.model && this.mode === 'outline') outlineModel(c, this.model, 'rgba(203,32,38,.75)');
    this.overlay();
  }
  dot(c, x, y, n, col, k = 1) {
    c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 29 * k, 0, TAU); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(x, y, 25 * k, 0, TAU); c.fill();
    c.fillStyle = '#fff'; c.font = `700 ${32 * k}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(n, x, y + 2 * k);
  }
  /* Arrows for the strokes still to come. The next one is red. */
  ways(c, k = 1) {
    const m = this.model, D = m.dir || m.med, n = this.strokes.length, d = this.set.dirs; if (d === 'all') for (let i = m.med.length - 1; i > n; i--) { arrowLine(c, D[i], { col: '#7a6a5c', lw: 5 * k, head: 24 * k }); this.dot(c, ...D[i][0], i + 1, '#7a6a5c', .8 * k); }
    if (n >= m.med.length) return; if (d !== 'off') arrowLine(c, D[n], { lw: 8 * k, head: 32 * k, every: 230 }); this.dot(c, ...D[n][0], n + 1, RED, k);
  }
  /* The line above the paper: which stroke is next, its name, and the way it goes */
  tell(i = this.strokes.length) {
    const e = this.host.querySelector('.dir'), m = this.model, D = m?.dir || m?.med; let t = '';
    if (m && !m.med) t = '<span>This model comes from a brush font, so it has no stroke directions. Watch a teacher or a video for the route.</span>';
    else if (m && this.mode === 'memory') t = '<span>From memory, so no directions. Write it, then press Check.</span>';
    else if (m && this.set.dirs === 'off') t = '';
    else if (m && i >= m.med.length) t = `<b>All ${m.med.length > 1 ? m.med.length + ' strokes' : 'done'}${m.med.length > 1 ? ' written' : ''}.</b><span>Press Check to compare, or Clear to write it again.</span>`;
    else if (m) { const s = describe(D[i], m.kind === 'kai' && m.ch + (i + 1)); t = `<b>Stroke ${i + 1} of ${m.med.length}${s.name ? ` <span lang="zh">${s.name}</span> <i>${s.py}</i>` : ''} <em>${s.arrows}</em></b><span>${s.text}</span>`; }
    if (e.dataset.t !== t) { e.dataset.t = t; e.innerHTML = t; }
  }
  /* What lies over the ink: directions, or the result of a check */
  overlay(marks) {
    const c = this.co; if (!c) return; c.clearRect(0, 0, U, U);
    const dot = (x, y, n, col) => this.dot(c, x, y, n, col);
    if (marks) { if (this.model) outlineModel(c, this.model, 'rgba(203,32,38,.8)', 4); marks.forEach(k => dot(k.x, k.y, k.n, k.ok ? '#3d352e' : RED)); return; }
    this.tell(); if (this.model?.med && (this.mode === 'trace' || this.mode === 'outline')) this.ways(c); if (this.mode === 'beside') this.small();
  }
  redraw() { const c = this.ck; if (!c) return; c.clearRect(0, 0, U, U); this.strokes.forEach(s => s.gone || inkPath(c, s.pts)); }
  verdict(v) {
    this.host.querySelector('.verdict').innerHTML = v ? `<b>${v.head}</b><ul>${v.notes.map(t => `<li>${t}</li>`).join('')}</ul><small>This compares order, position and weight. It cannot judge how alive the line is; for that, trust your eye and a teacher.</small>` : '';
    if (!v) this.overlay();
  }
  check() {
    cancelAnimationFrame(this.anim); this.playing = false; this.hand(); this.redraw();
    if (!this.model) return;
    if (!this.strokes.length) return this.verdict({ head: 'Nothing written yet', notes: ['Write the character on the board, then press Check.'] });
    const v = judge(this.model, this.strokes); this.verdict(v); this.overlay(v.marks);
  }

  /* ---- writing ---- */
  at(e) { const r = this.O.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * U, (e.clientY - r.top) / r.height * U]; }
  down(e) {
    if (e.button || this.live) return;
    e.preventDefault(); cancelAnimationFrame(this.anim); this.playing = false; this.redraw(); this.verdict();
    try { this.O.setPointerCapture(e.pointerId); } catch { }
    const [x, y] = this.at(e), W = this.set.size;
    this.live = { ...newTouch(x, y, W), id: e.pointerId, pen: e.pointerType === 'pen', p: e.pressure || .5, t: performance.now(), pts: [] };
    this.push();
    const tick = () => { if (!this.live) return; const n = performance.now(); if (n - this.live.t > 12) this.step(n); this.loop = requestAnimationFrame(tick); };
    this.loop = requestAnimationFrame(tick);
  }
  move(e) {
    const s = this.live; if (!s) { if (e.pointerType !== 'touch') { cancelAnimationFrame(this.hov); const q = this.at(e); this.hov = requestAnimationFrame(() => this.live || this.playing || this.hand(...q, { lift: .22 })); } return; }
    if (e.pointerId !== s.id) return;
    const evs = e.getCoalescedEvents?.() || []; const now = performance.now(), n = evs.length || 1, t0 = s.t;
    (evs.length ? evs : [e]).forEach((v, i) => { [s.tx, s.ty] = this.at(v); s.p = v.pressure || s.p; this.step(t0 + (now - t0) * (i + 1) / n); });
  }
  step(now) {
    const s = this.live, dt = clamp(now - s.t, .5, 60); s.t = now; brushStep(s, BRUSHES[this.set.brush], this.set.size, dt); this.push();
    cancelAnimationFrame(this.hov); this.hov = requestAnimationFrame(() => this.live === s && this.hand(s.x, s.y, { press: s.w / this.set.size, dir: s.vs > .02 ? Math.atan2(s.vy, s.vx) : null }));
  }
  push() {
    const s = this.live, l = s.pts[s.pts.length - 1], p = brushPoint(s, BRUSHES[this.set.brush], this.set.ink, this.model?.kind === 'keys');
    if (l && Math.hypot(l.x - p.x, l.y - p.y) < .4 && Math.abs(l.w - p.w) < .5) return;
    s.pts.push(p); if (s.pts.length > 1 || !l) inkSeg(this.ck, l || p, p, INK);
  }
  up(e) {
    const s = this.live; if (!s || e.pointerId !== s.id) return;
    /* A flick leaves a point; a pause closes the stroke with a round end. */
    if (s.vs > .7 && e.type === 'pointerup') {
      const w0 = s.w, T = 150, g = 8 * Math.max(1, 1.5 / s.vs);
      for (let t = 8; t <= T; t += 8) { const f = 1 - t / T; s.x += s.vx * g * f; s.y += s.vy * g * f; s.L += s.vs * g * f; s.w = w0 * f ** 1.3; this.push(); }
    } else for (let i = 0; i < 6; i++) { s.x += (s.tx - s.x) * .4; s.y += (s.ty - s.y) * .4; this.push(); }
    cancelAnimationFrame(this.loop); this.live = null;
    const st = { pts: s.pts }; this.strokes.push(st); this.overlay(); e.pointerType === 'touch' || e.type === 'pointercancel' ? this.hand() : this.hand(s.x, s.y, { lift: .22 });
    if (this.set.water) this.fade(st);
  }
  fade(st) {
    const k = document.createElement('canvas'); k.className = 'fade'; this.sheet.insertBefore(k, this.O);
    inkPath(fit(k), st.pts); st.gone = true; this.redraw();
    requestAnimationFrame(() => requestAnimationFrame(() => k.style.opacity = 0)); setTimeout(() => k.remove(), 7500);
  }

  /* ---- playing strokes back ---- */
  play(total, frame) {
    cancelAnimationFrame(this.anim); let t0 = 0;
    if (calm()) { frame(total); return; } this.playing = true;
    const f = n => { if (this.dead) return; t0 ||= n; const t = Math.min(total, n - t0); frame(t); if (t < total) this.anim = requestAnimationFrame(f); else { this.playing = false; this.hand(); } };
    this.anim = requestAnimationFrame(f);
  }
  watch() {
    const m = this.model; if (!m?.med) return;
    this.strokes = []; this.verdict(); this.redraw();
    const len = m.med.map((l, i) => m.kind === 'keys' ? m.pts[i][m.pts[i].length - 1].t : 260 + resample(l).len * 1.5), at = [], GAP = 420; let T = 0;
    len.forEach(l => { at.push(T); T += l + GAP; });
    /* where the brush is, how hard it presses and which way it moves, f of the way through stroke i */
    const pose = (i, f) => {
      if (m.kind === 'keys') { const p = m.pts[i], t = p[p.length - 1].t * f; let n = p.findIndex(q => q.t >= t); if (n < 0) n = p.length - 1; const a = p[Math.max(0, n - 3)], b = p[n]; return [b.x, b.y, { press: b.w / 60, dir: Math.atan2(b.y - a.y, b.x - a.x) }]; }
      const q = m.way[i], x = f * (q.length - 1), k = Math.min(q.length - 2, x | 0), t = x - k; return [lerp(q[k][0], q[k + 1][0], t), lerp(q[k][1], q[k + 1][1], t), { press: Math.min(.85, .2 + f * 5, .15 + (1 - f) * 4), dir: Math.atan2(q[k + 1][1] - q[k][1], q[k + 1][0] - q[k][0]) }];
    };
    m.way = m.med.map(l => resample(l, 40));
    this.play(T + 900, t => {
      const c = this.ck; c.clearRect(0, 0, U, U);
      if (t >= T + 890) { this.overlay(); return; }
      const i = Math.max(0, at.findLastIndex(a => a <= t)), f = (t - at[i]) / len[i], o = this.co; o.clearRect(0, 0, U, U); if (this.set.dirs !== 'off') { arrowLine(o, (m.dir || m.med)[i], { every: 230 }); this.dot(o, ...(m.dir || m.med)[i][0], i + 1, RED); } this.tell(i);
      if (f <= 1) this.hand(...pose(i, f)); else if (m.med[i + 1]) { const g = clamp((t - at[i] - len[i]) / GAP, 0, 1), a = pose(i, 1), b = pose(i + 1, 0), e = g * g * (3 - 2 * g); this.hand(lerp(a[0], b[0], e), lerp(a[1], b[1], e), { lift: Math.sin(g * Math.PI) * .7 }); } else this.hand();
      m.med.forEach((l, i) => { const f = (t - at[i]) / len[i]; if (f > 0) f >= 1 && m.kind === 'kai' ? fillModel(c, m, INK, i, i + 1) : partStroke(c, m, i, Math.min(1, f), INK); });
    });
  }
  replay() {
    if (!this.strokes.length) return this.verdict({ head: 'Nothing to replay yet', notes: ['Write a few strokes first. Then replay them and look for where you rushed.'] });
    const all = this.strokes.map(s => s.pts), n = all.reduce((a, p) => a + p.length, 0); this.verdict(); this.co.clearRect(0, 0, U, U);
    this.play(n * 16, t => { let k = Math.ceil(t / 16), z; this.ck.clearRect(0, 0, U, U); for (const p of all) { if (k <= 0) break; const n = Math.min(p.length, k + 1); inkPath(this.ck, p, INK, 1, n); z = p[n - 1]; k -= p.length; } if (z) this.hand(z.x, z.y, { press: z.w / this.set.size, dir: z.a ?? null }); if (t >= n * 16) this.overlay(); });
  }
}
