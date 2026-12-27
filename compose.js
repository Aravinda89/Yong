/* The composer: lay out a finished work with text, signature and seal. */
'use strict';

const FORMATS = {
  doufang: ['斗方 Square', 1200, 1200], zhongtang: ['中堂 Hall scroll', 900, 1700], tiaofu: ['条幅 Hanging strip', 500, 1800],
  hengpi: ['横披 Horizontal sheet', 1800, 620], duilian: ['对联 Couplet', 860, 1800], shanmian: ['扇面 Fan', 1700, 960]
};
const SCRIPTS = { kai: ['楷书 Regular', ''], xingkai: ['行楷 Running-regular', 'Ma Shan Zheng'], xing: ['行书 Running', 'Zhi Mang Xing'], cao: ['草书 Cursive', 'Liu Jian Mao Cao'] };
const PAPERS = { white: ['Plain xuan', '#fbf9f3', INK], antique: ['Antique tan', '#dcc290', INK], red: ['Red with gold flecks', '#c4161c', INK] };
const TEXTS = [
  ['福', 'Blessing', 'doufang'], ['寧靜致遠', 'Calm carries you far', 'hengpi'], ['天道酬勤', 'Heaven rewards effort', 'doufang'], ['上善若水', 'The highest good is like water. Laozi', 'hengpi'],
  ['大漠孤煙直長河落日圓', 'Straight smoke over the great desert, round sun over the long river. Wang Wei', 'tiaofu'],
  ['床前明月光疑是地上霜舉頭望明月低頭思故鄉', 'Quiet Night Thought. Li Bai', 'zhongtang'],
  ['春風大雅能容物秋水文章不染塵', 'Couplet by Deng Shiru', 'duilian'], ['天增歲月人增壽春滿乾坤福滿門', 'Spring Festival couplet', 'duilian'],
  ['空山新雨後天氣晚來秋明月松間照清泉石上流', 'Autumn evening in the mountains. Wang Wei', 'shanmian']
];
const SIMP = Object.fromEntries('寧宁靜静遠远風风長长煙烟圓圆書书處处無无塵尘滿满門门歲岁壽寿龍龙鳳凤雲云氣气樂乐國国學学開开東东萬万愛爱飛飞鳥鸟馬马魚鱼見见來来時时間间夢梦華华漢汉動动頭头舉举鄉乡後后鶴鹤蘭兰義义禮礼聖圣詩诗畫画齋斋陽阳'.match(/../gu).map(p => [...p]));
const STEMS = ['甲jiǎ', '乙yǐ', '丙bǐng', '丁dīng', '戊wù', '己jǐ', '庚gēng', '辛xīn', '壬rén', '癸guǐ'], BRANCHES = ['子zǐ', '丑chǒu', '寅yín', '卯mǎo', '辰chén', '巳sì', '午wǔ', '未wèi', '申shēn', '酉yǒu', '戌xū', '亥hài'];
const ganzhi = y => { const i = ((y - 4) % 60 + 60) % 60, s = STEMS[i % 10], b = BRANCHES[i % 12]; return { h: s[0] + b[0], p: s.slice(1) + b.slice(1) }; };

function composer(host) {
  const now = new Date(), early = now.getMonth() === 0 || (now.getMonth() === 1 && now.getDate() < 5), mo = now.getMonth();
  const S = { text: '寧靜致遠', format: 'hengpi', script: 'kai', paper: 'white', name: '墨友', year: now.getFullYear() - (early ? 1 : 0), season: '冬春夏秋'[Math.floor(((mo + 1) % 12) / 3)], seal: '墨友之印', white: true, ...store.get('compose', {}) };
  const opt = (o, v) => Object.entries(o).map(([k, x]) => `<option value="${k}"${k === v ? ' selected' : ''}>${x[0]}</option>`).join('');
  host.innerHTML = `<div class="comp"><form class="form" onsubmit="return false">
    <label for="cPre">Start from a classic text<select id="cPre"><option value="">Choose a text</option>${TEXTS.map((t, i) => `<option value="${i}">${t[0].length > 8 ? t[0].slice(0, 7) + '…' : t[0]} ${t[1]}</option>`).join('')}</select></label>
    <label for="cText">Text, up to 40 characters<textarea id="cText" rows="2" lang="zh" data-k="text"></textarea></label>
    <div class="two"><label for="cFormat">Format<select id="cFormat" data-k="format">${opt(FORMATS, S.format)}</select></label>
    <label for="cScript">Script<select id="cScript" data-k="script">${opt(SCRIPTS, S.script)}</select></label>
    <label for="cPaper">Paper<select id="cPaper" data-k="paper">${opt(PAPERS, S.paper)}</select></label>
    <label for="cName">Your name in Chinese<input id="cName" data-k="name" maxlength="6" lang="zh"></label>
    <label for="cYear">Year<input id="cYear" data-k="year" type="number" min="1" max="2999"></label>
    <label for="cSeason">Season<select id="cSeason" data-k="season">${[...'春夏秋冬'].map((s, i) => `<option value="${s}"${s === S.season ? ' selected' : ''}>${s} ${['Spring', 'Summer', 'Autumn', 'Winter'][i]}</option>`).join('')}</select></label>
    <label for="cSeal">Seal, 1 to 4 characters<input id="cSeal" data-k="seal" maxlength="4" lang="zh"></label>
    <label for="cWhite">Seal style<select id="cWhite" data-k="white"><option value="1">白文 White characters</option><option value="">朱文 Red characters</option></select></label></div>
    <p class="note" aria-live="polite"></p><button type="button" class="go" id="cSave" hidden>Save as image</button></form>
    <div class="wall"><canvas role="img" aria-label="Preview of the finished work"></canvas></div></div>`;
  const q = s => host.querySelector(s), cv = q('.wall canvas'), note = q('.note');
  const put = () => { q('#cText').value = S.text; q('#cName').value = S.name; q('#cYear').value = S.year; q('#cSeal').value = S.seal; q('#cFormat').value = S.format; q('#cWhite').value = S.white ? '1' : ''; };
  put();
  let turn = 0;
  const change = () => { store.set('compose', S); paint(); };
  host.addEventListener('input', e => {
    const k = e.target.dataset.k; if (!k) return;
    S[k] = k === 'white' ? !!e.target.value : k === 'year' ? +e.target.value || S.year : e.target.value; change();
  });
  q('#cPre').addEventListener('change', e => { const t = TEXTS[e.target.value]; if (!t) return; S.text = t[0]; S.format = t[2]; if (t[1].includes('Spring')) { S.paper = 'red'; q('#cPaper').value = 'red'; } put(); change(); });

  /* A model for one character in the chosen script. Brush fonts mostly hold simplified forms. */
  async function pick(ch, font, warn = []) {
    if (!font) return loadModel({ ch });
    for (const x of [ch, SIMP[ch]]) if (x) {
      if (await hasGlyph(x, font)) { if (x !== ch) warn.push(`${ch} is shown as ${x}`); return { kind: 'glyph', ch: x, font }; }
    }
    warn.push(`${ch} is shown in regular script`); return loadModel({ ch });
  }
  const put1 = (c, m, x, y, size, col, rot = 0, bold = 0) => {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(size / 1024, size / 1024); c.translate(-512, -512); fillModel(c, m, col);
    if (bold) outlineModel(c, m, col, bold); c.restore();
  };
  function seal(c, ms, x, y, s, white) {
    const dye = S.paper === 'red' ? '#7a0a0e' : '#c3201f'; c.save(); c.fillStyle = c.strokeStyle = dye; c.beginPath(); c.roundRect(x, y, s, s, s * .07);
    if (white) c.fill(); else { c.lineWidth = s * .06; c.stroke(); }
    const n = ms.length, col = white ? '#fbf3e8' : dye, p = s * .09, i = s - p * 2, rows = n === 1 ? 1 : 2, cols = n > 2 ? 2 : 1;
    ms.forEach((m, k) => {
      const cw = i / cols, ch = i / rows, cx = x + s - p - cw * (Math.floor(k / 2) + .5), solo = n === 3 && k === 2, cy = solo ? y + s / 2 : y + p + ch * (k % 2 + .5);
      c.save(); c.translate(cx, cy); c.scale(cw / 1000, (solo ? i : ch) / 1000); c.translate(-512, -512); fillModel(c, m, col); outlineModel(c, m, col, 26); c.restore();
    }); c.restore();
  }
  async function paint() {
    const me = ++turn, [, W, H] = FORMATS[S.format], P = PAPERS[S.paper], font = SCRIPTS[S.script][1], red = S.paper === 'red', warn = [];
    const chars = [...S.text].filter(isHan).slice(0, 40), g = ganzhi(S.year), sign = [...`${g.h}年${S.season}月${S.name}書`].filter(isHan);
    const main = await Promise.all(chars.map(x => pick(x, font, warn))), w1 = [...new Set(warn)];
    const sg = await Promise.all(sign.map(x => pick(x, 'Ma Shan Zheng'))), sl = await Promise.all([...S.seal].filter(isHan).slice(0, 4).map(ch => loadModel({ ch })));
    if (me !== turn) return;
    note.textContent = `${S.year} is ${g.h} (${g.p}). The name changes at Lunar New Year, so before it use the previous year. ${w1.length ? 'In this brush font, ' + w1.join(', ') + '.' : ''}${chars.length ? '' : ' Type some Chinese characters to begin.'}`;
    const pad = 46; cv.width = W + pad * 2; cv.height = H + pad * 2; const c = cv.getContext('2d'); c.translate(pad, pad);
    const sheet = (x, y, w, h) => { c.save(); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 26; c.shadowOffsetY = 8; c.fillStyle = P[1]; c.fillRect(x, y, w, h); c.restore(); if (red) flecks(c, x, y, w, h); };
    /* lay text into a box, columns right to left; returns where to sign */
    const lay = (ms, x, y, w, h, extra) => {
      const n = ms.length || 1; let best = { s: 0 };
      for (let k = 1; k <= (S.format === 'tiaofu' ? n > 14 ? 2 : 1 : n); k++) { const r = Math.ceil(n / k), s = Math.min(w / ((k + extra) * 1.14), h / (r * 1.07)); if (s > best.s) best = { s, k, r }; }
      const { k, r } = best, s = Math.min(best.s, Math.min(w, h) * .92), cp = Math.min(s * 1.3, w / (k + extra)), rp = Math.min(s * 1.5, h / r), tw = cp * (k + extra), x1 = x + w - (w - tw) / 2, y1 = y + (h - rp * r) / 2;
      ms.forEach((m, i) => put1(c, m, x1 - cp * (Math.floor(i / r) + .5), y1 + rp * (i % r + .5), s, P[2]));
      return { s, x: x1 - cp * k - cp * extra * .5, top: y1, bot: y1 + rp * r };
    };
    const signAt = (x, top, bot, size) => {
      const q = Math.min(size, (bot - top) / (sg.length * 1.08 + 1.9)); let y = Math.max(top, bot - q * (sg.length * 1.08 + 1.9));
      sg.forEach((m, i) => put1(c, m, x, y + q * (i * 1.08 + .5), q, P[2])); y += q * (sg.length * 1.08 + .35);
      if (sl.length) seal(c, sl, x - q * .62, y, q * 1.24, S.white);
    };
    if (S.format === 'duilian') {
      const w = 370, half = Math.ceil(main.length / 2); sheet(W - w, 0, w, H); sheet(0, 0, w, H);
      lay(main.slice(0, half), W - w + 30, 90, w - 60, H - 180, 0); const s = lay(main.slice(half), 30, 90, w - 60, H - 180, 0);
      signAt(w * .115, H * .42, H * .86, Math.min(48, s.s * .24));
    } else if (S.format === 'shanmian') {
      const cx = W / 2, cy = 1010, R = 950, r = 380, A = 1.08;
      c.save(); c.beginPath(); c.arc(cx, cy, R, -Math.PI / 2 - A, -Math.PI / 2 + A); c.arc(cx, cy, r, -Math.PI / 2 + A, -Math.PI / 2 - A, true); c.closePath();
      c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 26; c.fillStyle = P[1]; c.fill(); c.shadowColor = 'transparent'; c.clip(); if (red) flecks(c, 0, 0, W, H);
      c.strokeStyle = 'rgba(90,70,50,.16)'; c.lineWidth = 2; for (let i = -9; i <= 9; i++) { const a = -Math.PI / 2 + i * A / 9.5; c.beginPath(); c.moveTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); c.lineTo(cx + R * Math.cos(a), cy + R * Math.sin(a)); c.stroke(); }
      const n = main.length, long = n <= 6 ? 1 : n <= 14 ? 2 : 3, cols = []; for (let i = 0, k = 0; i < n; k++) { const t = long === 1 ? 1 : k % 2 ? 1 : long; cols.push(main.slice(i, i + t)); i += t; }
      const step = A * 1.86 / (cols.length + 1), s = Math.min(step * (long === 1 ? 700 : 760) * .95, (R - r) / (long + .55), 330);
      cols.forEach((col, k) => { const a = A * .93 - step * (k + .5); col.forEach((m, j) => { const d = long === 1 ? (R + r) / 2 + 20 : R - 46 - s * (j * 1.02 + .5); put1(c, m, cx + d * Math.sin(a), cy - d * Math.cos(a), s, P[2], a); }); });
      const a = A * .93 - step * (cols.length + .42), q = Math.min(44, (R - r - 110) / (sg.length + 2)); c.save(); c.translate(cx, cy); c.rotate(a);
      sg.forEach((m, i) => put1(c, m, 0, -R + 70 + q * (i * 1.06 + .5), q, P[2])); if (sl.length) seal(c, sl, -q * .6, -R + 70 + q * (sg.length * 1.06 + .4), q * 1.2, S.white); c.restore(); c.restore();
    } else if (S.format === 'doufang' && main.length === 1) {
      sheet(0, 0, W, H); put1(c, main[0], W * .54, H * .5, W * .8, P[2]); signAt(W * .1, H * .4, H * .93, 48);
    } else {
      sheet(0, 0, W, H); const mx = S.format === 'tiaofu' ? 34 : W * .075, my = H * (S.format === 'hengpi' ? .13 : .085), s = lay(main, mx, my, W - mx * 2, H - my * 2, .42);
      const size = clamp(s.s * .27, 26, 66); signAt(s.x, lerp(s.top, s.bot, .1), lerp(s.top, s.bot, .97), size);
    }
  }
  function flecks(c, x, y, w, h) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = '#e9b949';
    for (let i = 0; i < w * h / 5200; i++) { const a = frac(Math.sin(i * 12.99 + x) * 43758.5), b = frac(Math.sin(i * 78.23 + 1) * 23421.6), r = 1.5 + frac(Math.sin(i * 3.7) * 991.3) ** 4 * 11, t = a * 6; c.globalAlpha = .45 + b * .5; c.beginPath(); for (let k = 0; k < 5; k++) c.lineTo(x + a * w + r * Math.cos(t + k * 1.25), y + b * h + r * (.6 + .4 * Math.sin(i + k)) * Math.sin(t + k * 1.25)); c.fill(); }
    c.restore();
  }
  paint();
  /* Saving: through the host page when published, a plain download when opened as a file */
  const btn = q('#cSave'), blob = () => new Promise(r => cv.toBlob(r, 'image/png'));
  (async () => {
    let dl = null; if (self.claude?.use) { try { dl = await claude.use('downloads'); } catch { } if (!dl) return; }
    btn.hidden = false; btn.onclick = async () => {
      const b = await blob(), name = 'shufa-work.png'; btn.textContent = 'Saving';
      try { if (dl) await dl.save({ filename: name, data: b }); else { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; a.click(); } btn.textContent = 'Saved'; } catch { btn.textContent = 'Not saved'; }
      setTimeout(() => btn.textContent = 'Save as image', 2000);
    };
  })();
}
