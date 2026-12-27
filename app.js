/* Pages, progress and navigation. */
'use strict';
{
  const $ = s => document.querySelector(s), view = $('#view');
  const terms = s => s.replace(/\{([^|{}]+)\|([^{}]+)\}/g, '<span class="term"><span lang="zh">$1</span> <i>$2</i></span>');
  let board = null;

  /* ---------- progress: this browser, plus the viewer's own private copy when published ---------- */
  let done = store.get('done', {}), cloud = null;
  const isDone = id => !!done[id]?.d, count = () => LESSONS.filter(l => isDone(l.id)).length;
  const merge = o => { for (const [k, v] of Object.entries(o || {})) if (v && typeof v.t === 'number' && (!done[k] || v.t > done[k].t)) done[k] = { d: !!v.d, t: v.t }; };
  const mark = (id, d) => { done[id] = { d, t: Date.now() }; store.set('done', done); if (cloud) cloud.set({ done }).catch(() => { }); };
  (async () => {
    if (!self.claude?.use) return;
    try {
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return;
      const id = await user.id(); if (!id) return;
      const doc = db.doc(`data/users/${id}/course`), s = await doc.get(), old = JSON.stringify(done);
      if (s.exists) merge(s.data().done); else if (s.metadata?.fromCache) return;
      cloud = doc; store.set('done', done); if (JSON.stringify(done) !== old) refresh();
      if (count() && JSON.stringify(s.exists ? s.data().done : {}) !== JSON.stringify(done)) doc.set({ done }).catch(() => { });
    } catch { /* progress stays in this browser */ }
  })();
  const refresh = () => {
    document.querySelectorAll('[data-l]').forEach(a => a.classList.toggle('done', isDone(a.dataset.l)));
    const p = $('#prog'); if (p) p.textContent = progress();
    const b = $('#mark'); if (b) paintMark(b);
  };
  const progress = () => { const n = count(); return n ? `${n} of ${LESSONS.length} lessons done` : `${LESSONS.length} lessons`; };
  const paintMark = b => { const d = isDone(b.dataset.id); b.textContent = d ? 'Done. Mark as not done' : 'I can do this. Mark as done'; b.classList.toggle('go', !d); };

  /* ---------- pages ---------- */
  function home() {
    const next = LESSONS.find(l => !isDone(l.id)) || LESSONS[0];
    view.innerHTML = `<section class="band hero"><canvas class="flecks" aria-hidden="true"></canvas><div class="in">
      <div class="say1"><p class="big" lang="zh" aria-hidden="true">书法</p><h1>Learn Chinese calligraphy, from your first stroke to a finished scroll</h1>
      <p>${LESSONS.length} lessons in <i>shūfǎ</i>, with a brush you can use right here. Follow the red arrow: go slowly for a thick line and flick away for a point.</p>
      <p class="row"><a class="btn pale" href="#${next.id}">${count() ? 'Continue: ' + next.t : 'Start lesson one'}</a><a class="btn line" href="#studio">Practise any character</a></p></div>
      <div id="heroB"></div></div></section>
    <section class="band"><div class="in"><h2>About two years, at half an hour a day</h2><p class="lead">You will write 福 for a door after a few months and choose your own texts in the second year. <span id="prog">${progress()}</span>.</p>
      <p class="lead">Every stage is open. Follow them in order, or start with the one you want.</p>
      <nav class="road" aria-label="Stages">${STAGES.map((s, i) => { const L = LESSONS.filter(l => l.st === i), to = L.find(l => !isDone(l.id)) || L[0]; return `<a href="#${to.id}" style="flex:${2.4 + s.months} 1 0"><b>${s.t}</b><small>${s.when}</small><small class="open">Open ${L.length} lessons</small></a>`; }).join('')}</nav>
      ${STAGES.map((s, i) => `<div class="stage"><canvas data-big="${s.ch}" aria-hidden="true"></canvas><div><h3>${s.t} <span lang="zh">${s.h}</span></h3><p>${s.d}</p><small>${s.when}</small></div>
        <ul>${LESSONS.filter(l => l.st === i).map(l => `<li><a href="#${l.id}" data-l="${l.id}" class="${isDone(l.id) ? 'done' : ''}"><span lang="zh">${l.h}</span>${l.t}</a></li>`).join('')}</ul></div>`).join('')}</div></section>
    <section class="band stone"><div class="in"><h2>A daily half hour</h2><p class="lead">Short and daily beats long and weekly. Keep the same order in every stage.</p>
      <div class="day">${[[5, 'Warm up', 'Even lines, lift and press, spiral. Elbow raised for the last minute.'], [5, 'Read', 'Look at four characters of your model. Find the main stroke, the centre and the largest white space.'], [15, 'Copy', 'Write one, compare it, correct one thing, and write it again.'], [5, 'Compare', 'Write the four from memory. Circle the best one and date the sheet.']].map(d => `<div style="flex:${d[0]} 1 0"><b>${d[0]} min</b><h3>${d[1]}</h3><p>${d[2]}</p></div>`).join('')}</div></div></section>`;
    board = new Board($('#heroB'), { items: [{ ch: '永', py: 'yǒng', en: 'eternal' }], demo: true, plain: true });
    view.querySelectorAll('[data-big]').forEach(async cv => tile(cv, await loadModel({ ch: cv.dataset.big }), (c, m) => fillModel(c, m, getComputedStyle(cv).color), null));
    const f = $('.flecks'), go = () => {
      const w = f.width = f.clientWidth, h = f.height = f.clientHeight, c = f.getContext('2d'); c.fillStyle = '#f0c155';
      /* keep the gold away from the words */
      const o = f.getBoundingClientRect(), text = [...view.querySelectorAll('.say1>*:not(.big)')].map(e => e.getBoundingClientRect()).map(r => [r.left - o.left - 14, r.right - o.left + 14, r.top - o.top - 12, r.bottom - o.top + 12]);
      for (let i = 0; i < w * h / 4200; i++) { const a = frac(Math.sin(i * 12.99) * 43758.5), b = frac(Math.sin(i * 78.23) * 23421.6), r = 1 + frac(Math.sin(i * 3.71) * 991.3) ** 5 * 11; if (text.some(t => a * w > t[0] && a * w < t[1] && b * h > t[2] && b * h < t[3])) continue; c.globalAlpha = .25 + b * .6; c.beginPath(); for (let k = 0; k < 5; k++) c.lineTo(a * w + r * Math.cos(a * 6 + k * 1.25), b * h + r * (.6 + .4 * Math.sin(i + k)) * Math.sin(a * 6 + k * 1.25)); c.fill(); }
    }; go(); const ro = new ResizeObserver(go); ro.observe(f);
  }

  function lesson(l) {
    const i = LESSONS.indexOf(l), S = STAGES[l.st], prev = LESSONS[i - 1], next = LESSONS[i + 1];
    view.innerHTML = `<section class="band head"><div class="in"><div><p>${S.t}, lesson ${LESSONS.filter(x => x.st === l.st).indexOf(l) + 1} of ${LESSONS.filter(x => x.st === l.st).length}</p><h1>${l.t}</h1><p class="goal">${l.goal}</p></div><p class="big" lang="zh">${l.h}<i>${l.p}</i></p></div></section>
    <section class="band"><div class="in les"><article class="body">${terms(l.b)}</article>
      <aside><div class="stick"><h2>Practice board</h2><div id="board"></div></div></aside>
      <article class="rest">${l.faults ? `<h2>When it goes wrong</h2><div class="scroll"><table class="stack"><thead><tr><th>You see</th><th>Because</th><th>Do this</th></tr></thead><tbody>${l.faults.map(f => `<tr><td><b>${f[0]}</b></td><td>${f[1]}</td><td>${f[2]}</td></tr>`).join('')}</tbody></table></div>` : ''}
        <h2>On paper this week</h2><ul>${l.hw.map(h => `<li>${terms(h)}</li>`).join('')}</ul>
        <div class="pass"><p><b>Move on when:</b> ${l.pass}</p><button type="button" id="mark" data-id="${l.id}"></button></div>
        <nav class="pn" aria-label="Lessons">${prev ? `<a href="#${prev.id}"><small>Previous</small>${prev.t}</a>` : '<span></span>'}${next ? `<a href="#${next.id}"><small>Next</small>${next.t}</a>` : '<a href="#compose"><small>Next</small>Compose a finished work</a>'}</nav></article></div></section>`;
    view.querySelectorAll('[data-fig]').forEach(f => FIG[f.dataset.fig](f, f.dataset.arg));
    board = new Board($('#board'), { items: l.items.map(x => ({ ...x })), mode: l.mode || 'trace' });
    const m = $('#mark'); paintMark(m); m.onclick = () => { mark(l.id, !isDone(l.id)); refresh(); };
  }

  function studio() {
    const start = store.get('studio', '上善若水');
    view.innerHTML = `<section class="band head"><div class="in"><div><h1>Practise any character</h1><p class="goal">Type or paste Chinese text. More than 9,000 characters come with a model, stroke order and stroke directions.</p></div><p class="big" lang="zh">练字<i>liànzì</i></p></div></section>
    <section class="band"><div class="in studio"><form id="sf"><label for="sText">Characters to practise<input id="sText" lang="zh" maxlength="40" value="${esc(start)}"></label><button class="go">Load</button></form>
      <p class="row">${['永字八法', '春夏秋冬', '山水花鳥', '仁義禮智信', '龍飛鳳舞'].map(t => `<button type="button" data-t="${t}" lang="zh">${t}</button>`).join('')}</p><div id="board"></div></div></section>`;
    const load = t => {
      const cs = [...new Set([...t].filter(isHan))]; if (!cs.length) return; store.set('studio', cs.join('')); $('#sText').value = cs.join('');
      board?.dispose(); const n = document.createElement('div'); n.id = 'board'; $('#board').replaceWith(n); board = new Board(n, { items: cs.map(ch => ({ ch })), mode: 'trace' });
    };
    $('#sf').onsubmit = e => { e.preventDefault(); load($('#sText').value); };
    view.querySelectorAll('[data-t]').forEach(b => b.onclick = () => load(b.dataset.t)); load(start);
  }

  function compose() {
    view.innerHTML = `<section class="band head"><div class="in"><div><h1>Compose a finished work</h1><p class="goal">Plan the sheet here, then write it on paper. Try the same text in three formats before you choose.</p></div><p class="big" lang="zh">章法<i>zhāngfǎ</i></p></div></section><section class="band"><div class="in" id="comp"></div></section>`;
    composer($('#comp'));
  }

  function route() {
    board?.dispose(); board = null; const h = location.hash.slice(1), l = LESSONS.find(x => x.id === h);
    l ? lesson(l) : h === 'studio' ? studio() : h === 'compose' ? compose() : home();
    document.querySelectorAll('header a').forEach(a => a.toggleAttribute('aria-current', a.hash.slice(1) === (h === 'studio' || h === 'compose' ? h : 'course')));
    const pk = $('#jump'); pk.value = l ? l.id : ''; scrollTo(0, 0);
  }
  $('#jump').innerHTML = '<option value="">Go to a lesson</option>' + STAGES.map((s, i) => `<optgroup label="${s.t}">${LESSONS.filter(l => l.st === i).map(l => `<option value="${l.id}">${l.t}</option>`).join('')}</optgroup>`).join('');
  $('#jump').onchange = e => { if (e.target.value) location.hash = e.target.value; };
  addEventListener('hashchange', route); route();
}
