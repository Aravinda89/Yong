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

class Board {
  constructor(host, { items, mode = 'trace', any = false, demo = false, plain = false }) {
    Object.assign(this, { host, items, mode, any, i: 0, strokes: [], live: null, anim: 0, shown: null });
    this.set = { size: 78, ink: .85, grid: 'mi', water: false, ...store.get('board', {}) };
    host.classList.add('board');
    host.innerHTML = `
      <div class="who"><canvas class="mini" aria-hidden="true"></canvas><div class="name"></div></div>
      ${plain ? '' : `<div class="chips" role="group" aria-label="Characters in this lesson"></div>
      <div class="ladder" role="group" aria-label="How much help the board gives">${LADDER.map(l => `<button type="button" data-m="${l[0]}" title="${l[3]}"><span lang="zh">${l[1]}</span>${l[2]}</button>`).join('')}</div>`}
      <div class="sheet"><canvas class="g"></canvas><canvas class="k"></canvas><canvas class="o"></canvas></div>
      <div class="acts">
        <button type="button" data-a="watch">Watch</button><button type="button" data-a="undo">Undo</button>
        <button type="button" data-a="clear">Clear</button><button type="button" data-a="replay">Replay mine</button>
        <button type="button" data-a="check" class="go">Check</button>
      </div>
      <div class="verdict" aria-live="polite"></div>
      ${plain ? '' : `<div class="sets">
        <label>Brush size<input type="range" data-s="size" min="24" max="150" value="${this.set.size}"></label>
        <label>Ink on brush<input type="range" data-s="ink" min="0" max="1" step=".05" value="${this.set.ink}"></label>
        <label>Paper<select data-s="grid">${Object.entries(GRIDS).map(([k, v]) => `<option value="${k}"${k === this.set.grid ? ' selected' : ''}>${v}</option>`).join('')}</select></label>
        <label class="tick"><input type="checkbox" data-s="water"${this.set.water ? ' checked' : ''}>Water cloth: strokes dry and vanish</label>
      </div>`}`;
    const q = s => host.querySelector(s);
    this.sheet = q('.sheet'); this.G = q('.g'); this.K = q('.k'); this.O = q('.o'); this.mini = q('.mini');
    host.addEventListener('click', e => this.click(e));
    host.addEventListener('input', e => {
      const k = e.target.dataset.s; if (!k) return;
      this.set[k] = e.target.type === 'checkbox' ? e.target.checked : k === 'grid' ? e.target.value : +e.target.value;
      store.set('board', this.set); if (k === 'grid') this.guide();
    });
    const o = this.O;
    o.addEventListener('pointerdown', e => this.down(e));
    o.addEventListener('pointermove', e => this.move(e));
    for (const t of ['pointerup', 'pointercancel']) o.addEventListener(t, e => this.up(e));
    this.ro = new ResizeObserver(() => this.size()); this.ro.observe(this.sheet); this.size();
    this.pick(0, demo);
  }
  dispose() { this.ro.disconnect(); cancelAnimationFrame(this.anim); cancelAnimationFrame(this.loop); this.dead = true; }

  click(e) {
    const b = e.target.closest('button'); if (!b) return;
    const { a, m, c } = b.dataset;
    if (m) { this.mode = m; this.verdict(); this.guide(); this.name(); }
    if (c) this.pick(+c);
    if (a === 'undo') { this.strokes.pop(); this.verdict(); this.redraw(); }
    if (a === 'clear') this.clear();
    if (a === 'watch') this.watch();
    if (a === 'replay') this.replay();
    if (a === 'check') this.check();
  }
  clear() { cancelAnimationFrame(this.anim); this.strokes = []; this.verdict(); this.sheet.querySelectorAll('.fade').forEach(n => n.remove()); this.redraw(); this.overlay(); }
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
    if (m && this.mini.clientWidth) { const c = fit(this.mini); drawGrid(c, 'mi'); if (this.mode !== 'memory') fillModel(c, m, INK); }
  }
  size() { this.cg = fit(this.G); this.ck = fit(this.K); this.co = fit(this.O); this.guide(); this.redraw(); this.name(); }
  guide() {
    const c = this.cg; if (!c) return;
    c.clearRect(0, 0, U, U); drawGrid(c, this.set.grid);
    if (this.model && this.mode === 'trace') fillModel(c, this.model, GUIDE);
    if (this.model && this.mode === 'outline') outlineModel(c, this.model, 'rgba(203,32,38,.75)');
    this.overlay();
  }
  /* Next stroke's starting dot, or the result of a check */
  overlay(marks) {
    const c = this.co; if (!c) return; c.clearRect(0, 0, U, U);
    const dot = (x, y, n, col) => {
      c.fillStyle = col; c.beginPath(); c.arc(x, y, 25, 0, TAU); c.fill();
      c.fillStyle = '#fff'; c.font = '700 32px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(n, x, y + 2);
    };
    if (marks) { if (this.model) outlineModel(c, this.model, 'rgba(203,32,38,.8)', 4); marks.forEach(k => dot(k.x, k.y, k.n, k.ok ? '#3d352e' : RED)); return; }
    const m = this.model, n = this.strokes.length;
    if (m?.med && n < m.med.length && (this.mode === 'trace' || this.mode === 'outline')) dot(...m.med[n][0], n + 1, RED);
  }
  redraw() { const c = this.ck; if (!c) return; c.clearRect(0, 0, U, U); this.strokes.forEach(s => s.gone || inkPath(c, s.pts)); }
  verdict(v) {
    this.host.querySelector('.verdict').innerHTML = v ? `<b>${v.head}</b><ul>${v.notes.map(t => `<li>${t}</li>`).join('')}</ul><small>This compares order, position and weight. It cannot judge how alive the line is; for that, trust your eye and a teacher.</small>` : '';
    if (!v) this.overlay();
  }
  check() {
    cancelAnimationFrame(this.anim); this.redraw();
    if (!this.model) return;
    if (!this.strokes.length) return this.verdict({ head: 'Nothing written yet', notes: ['Write the character on the board, then press Check.'] });
    const v = judge(this.model, this.strokes); this.verdict(v); this.overlay(v.marks);
  }

  /* ---- writing ---- */
  at(e) { const r = this.O.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * U, (e.clientY - r.top) / r.height * U]; }
  down(e) {
    if (e.button || this.live) return;
    e.preventDefault(); cancelAnimationFrame(this.anim); this.redraw(); this.verdict();
    try { this.O.setPointerCapture(e.pointerId); } catch { }
    const [x, y] = this.at(e), W = this.set.size;
    this.live = { id: e.pointerId, pen: e.pointerType === 'pen', p: e.pressure || .5, x, y, tx: x, ty: y, w: W * .22, vs: 0, vx: 0, vy: 0, L: 0, t: performance.now(), pts: [] };
    this.co.clearRect(0, 0, U, U); this.push();
    const tick = () => { if (!this.live) return; const n = performance.now(); if (n - this.live.t > 12) this.step(n); this.loop = requestAnimationFrame(tick); };
    this.loop = requestAnimationFrame(tick);
  }
  move(e) {
    const s = this.live; if (!s || e.pointerId !== s.id) return;
    const evs = e.getCoalescedEvents?.() || []; const now = performance.now(), n = evs.length || 1, t0 = s.t;
    (evs.length ? evs : [e]).forEach((v, i) => { [s.tx, s.ty] = this.at(v); s.p = v.pressure || s.p; this.step(t0 + (now - t0) * (i + 1) / n); });
  }
  /* The brush trails the pointer. Slow is wide, fast is thin; a pen uses its own pressure. */
  step(now) {
    const s = this.live, dt = clamp(now - s.t, .5, 60), W = this.set.size, k = 1 - Math.exp(-dt / 20); s.t = now;
    const dx = (s.tx - s.x) * k, dy = (s.ty - s.y) * k, dist = Math.hypot(dx, dy), e = 1 - Math.exp(-dt / 40);
    s.x += dx; s.y += dy; s.L += dist;
    s.vs += (dist / dt - s.vs) * e; s.vx += (dx / dt - s.vx) * e; s.vy += (dy / dt - s.vy) * e;
    const want = s.pen ? W * (.1 + 1.15 * s.p) : W * clamp(1.12 - .3 * s.vs, .22, 1.08);
    s.w += (want - s.w) * (1 - Math.exp(-dt / (want > s.w ? 75 : 50)));
    this.push();
  }
  push() {
    const s = this.live, ink = this.set.ink, l = s.pts[s.pts.length - 1];
    const d = clamp((1 - ink) * .8 + s.L / 7000 * (1.25 - ink) + Math.max(0, s.vs - 1.5) * .12 - .14, 0, .8);
    const p = { x: s.x, y: s.y, w: s.w, d, L: s.L, a: s.vs > .02 ? Math.atan2(s.vy, s.vx) : undefined, o: this.model?.kind === 'keys' ? 1 : 0 };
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
    const st = { pts: s.pts }; this.strokes.push(st); this.overlay();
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
    if (calm()) { frame(total); return; }
    const f = n => { if (this.dead) return; t0 ||= n; const t = Math.min(total, n - t0); frame(t); if (t < total) this.anim = requestAnimationFrame(f); };
    this.anim = requestAnimationFrame(f);
  }
  watch() {
    const m = this.model; if (!m?.med) return;
    this.strokes = []; this.verdict(); this.redraw();
    const len = m.med.map((l, i) => m.kind === 'keys' ? m.pts[i][m.pts[i].length - 1].t : 260 + resample(l).len * 1.5), at = []; let T = 0;
    len.forEach(l => { at.push(T); T += l + 260; });
    this.play(T + 900, t => {
      const c = this.ck; c.clearRect(0, 0, U, U);
      if (t >= T + 890) { this.overlay(); return; }
      this.co.clearRect(0, 0, U, U);
      m.med.forEach((l, i) => { const f = (t - at[i]) / len[i]; if (f > 0) f >= 1 && m.kind === 'kai' ? fillModel(c, m, INK, i, i + 1) : partStroke(c, m, i, Math.min(1, f), INK); });
    });
  }
  replay() {
    if (!this.strokes.length) return this.verdict({ head: 'Nothing to replay yet', notes: ['Write a few strokes first. Then replay them and look for where you rushed.'] });
    const all = this.strokes.map(s => s.pts), n = all.reduce((a, p) => a + p.length, 0); this.verdict(); this.co.clearRect(0, 0, U, U);
    this.play(n * 16, t => { let k = Math.ceil(t / 16); this.ck.clearRect(0, 0, U, U); for (const p of all) { if (k <= 0) break; inkPath(this.ck, p, INK, 1, Math.min(p.length, k + 1)); k -= p.length; } if (t >= n * 16) this.overlay(); });
  }
}
