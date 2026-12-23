// The game engine for the modal-verb lessons: shooting gallery, sentence builder, choice, sort and race.
// A lesson page calls Jeux.start({...}) with its tabs; every game works with taps, so it runs on an iPad.
window.Jeux = (() => {
  const M = window.MODAUX, $ = s => document.querySelector(s);
  const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.random() * a.length | 0];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’`]/g, "'").replace(/[.!?,«»]/g, '').replace(/\s+/g, ' ').trim();
  const loose = s => s.toLowerCase().replace(/[’`]/g, "'").replace(/[.!?,«»]/g, '').replace(/\s+/g, ' ').trim();
  let AC;
  function beep(ok, big) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const t = AC.currentTime, notes = big ? [523, 659, 784, 1047] : ok ? [660, 990] : [180];
    notes.forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.value = .035; o.connect(g).connect(AC.destination); o.start(t + i * .09); o.stop(t + i * .09 + (ok ? .12 : .25)); }); } catch (e) {} }
  // the wrong answer a pupil gives most: conjugating the second verb too
  const CONJ = { faire: 'fait', boire: 'boit', prendre: 'prend', voir: 'voit', lire: 'lit', conduire: 'conduit', attendre: 'attend', acheter: 'achète', payer: 'paie' };
  const conjInf = inf => CONJ[inf] || inf.replace(/er$/, 'e');
  const ownerOf = (verb, f) => { const i = M.VERBS[verb].f.indexOf(f); return i < 0 ? null : ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'][i]; };
  const whoHas = f => { for (const v in M.VERBS) { const o = ownerOf(v, f); if (o) return `${f} goes with ${o} (${v})`; } return f === Object.keys(M.VERBS).find(v => v === f) ? `${f} is the infinitive` : ''; };
  const table = verbs => `<table><tr><th></th>${verbs.map(v => `<th>${v}</th>`).join('')}</tr>${['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'].map((p, i) => `<tr><td>${p}</td>${verbs.map(v => `<td>${(i === 0 && M.vowel(M.VERBS[v].f[0])) ? "j'" : ''}${M.VERBS[v].f[i]}</td>`).join('')}</tr>`).join('')}</table>`;

  let CFG, done = [], cur = 0;
  const save = () => { try { localStorage.setItem(CFG.key, JSON.stringify(done)); } catch (e) {} };
  function renderTop() {
    $('#stars').innerHTML = CFG.tabs.map((_, i) => `<span class="${done[i] ? 'on' : ''}">${M.spr('star')}</span>`).join('');
    $('#tabs').innerHTML = CFG.tabs.map((t, i) => `<button class="tab" role="tab" id="t${i}" aria-selected="${i === cur}">${M.spr(t.icon)}${esc(t.name)}<small>${esc(t.en)}${done[i] ? ' · ★' : ''}</small></button>`).join('');
  }
  function show(i) { cur = i; CFG.tabs.forEach((_, k) => $('#a' + k).hidden = k !== i); renderTop(); try { history.replaceState(null, '', '#' + (i + 1)); } catch (e) {} }
  function finish(i, score, n) {
    done[i] = 1; save(); renderTop(); beep(true, true);
    const p = score / n;
    $('#wh').textContent = p >= .8 ? 'Excellent !' : p >= .5 ? 'Bien joué !' : 'Continue !';
    $('#wp').textContent = `${score} / ${n} du premier coup. ${p >= .8 ? 'You have got this.' : 'Play again to beat your score.'}`;
    $('#win').hidden = false; $('#wok').focus();
  }
  const prog = (n, res) => `<div class="prog">${Array.from({ length: n }, (_, i) => `<i class="${res[i] === 1 ? 'on' : res[i] === 0 ? 'x' : ''}"></i>`).join('')}</div>`;
  const helpBtn = (i, t) => t.help ? `<button class="mc-btn" data-help="${i}">Aide</button><div class="helpbox" id="h${i}" hidden>${t.help}</div>`
    : `<button class="mc-btn" data-help="${i}">Aide : les verbes</button><div class="helpbox" id="h${i}" hidden>${table(t.verbs)}<p style="margin:8px 0 0">The first verb changes. The second verb stays in the infinitive: je peux <b>nager</b>. <b>ne … pas</b> goes round the first verb: je <b>ne</b> peux <b>pas</b> nager.</p></div>`;

  // ── the shooting gallery: hit the right form ──
  function shoot(i, el, t) {
    let q = 0, score = 0, res = [], cur = null, first = true;
    const N = t.n || 12;
    function next() {
      if (q >= N) { finish(i, score, N); start(); return; }
      const verb = pick(t.verbs), p = pick(['je', 'tu', 'il', 'elle', 'on', 'nous', 'vous', 'ils', 'elles']), a = M.form(verb, p);
      const others = t.verbs.filter(v => v !== verb).map(v => M.form(v, p));
      const pool = shuf([...new Set([...M.VERBS[verb].f, ...others, verb])].filter(f => f !== a)).slice(0, 5);
      cur = { verb, p, a }; first = true; el.dataset.answer = a;
      const opts = shuf([a, ...pool]);
      el.querySelector('.ask').innerHTML = `<span>Shoot the right form:</span><b>${p} + ${verb}</b><span class="en">${M.PEN[p]} · ${M.VERBS[verb].en}</span>`;
      const lanes = [opts.slice(0, 2), opts.slice(2, 4), opts.slice(4, 6)];
      el.querySelector('.gallery').innerHTML = lanes.map((l, k) => { const tg = l.map(f => `<button class="target" data-f="${esc(f)}">${esc(f)}</button>`).join('');
        return `<div class="lane${k % 2 ? ' rev' : ''}" style="top:${18 + k * 82}px"><div class="track" style="animation-duration:${t.speed ? t.speed[k] : [16, 20, 18][k]}s;padding-left:${40 + k * 70}px">${tg}${tg}${tg}${tg}</div></div>`; }).join('');
      el.querySelector('.gallery').classList.remove('paused');
      el.querySelector('.p').innerHTML = prog(N, res);
    }
    function start() { q = 0; score = 0; res = []; next(); }
    el.innerHTML = `<h2>${esc(t.name)} · ${esc(t.en)}</h2><p class="inst">${t.inst || 'Read the pronoun and the verb. Tap the target with the right form.'}</p><div class="ask"></div><div class="gallery"></div><div class="p"></div><div class="msg" aria-live="polite"></div>${helpBtn(i, t)}`;
    el.querySelector('.gallery').addEventListener('pointerdown', e => {
      const b = e.target.closest('.target'); if (!b || el.querySelector('.gallery').classList.contains('paused')) return;
      const f = b.dataset.f, m = el.querySelector('.msg');
      if (f === cur.a) {
        el.querySelectorAll(`.target[data-f="${CSS.escape(f)}"]`).forEach(x => x.classList.add('hit')); el.querySelector('.gallery').classList.add('paused');
        if (first) score++; res[q] = first ? 1 : 0; beep(true);
        m.className = 'msg'; m.textContent = `Oui ! ${M.subj(cur.p, cur.a)}${cur.a}`; q++; setTimeout(next, 900);
      } else { first = false; b.classList.remove('miss'); void b.offsetWidth; b.classList.add('miss'); beep(false); m.className = 'msg no'; m.textContent = `Non. ${whoHas(f)}`; }
    });
    start();
  }

  // ── the sentence builder ──
  function build(i, el, t) {
    let items = [], q = 0, score = 0, res = [], put = [], pool = [], tries = 0;
    function deal() { items = t.make(); q = 0; score = 0; res = []; next(); }
    function next() {
      if (q >= items.length) { finish(i, score, items.length); deal(); return; }
      const s = items[q]; tries = 0; el.dataset.answer = s.parts.join('|');
      const wrongForm = pick(M.VERBS[s.verb].f.filter(f => f !== s.f && !(s.negative && "n'" + f === s.parts[1])));
      const extra = [s.negative ? wrongForm : (s.parts[0].startsWith("j'") ? M.VERBS[s.verb].f[1] : wrongForm), conjInf(s.act.inf)];
      pool = shuf([...s.parts.map((w, k) => ({ w, k })), ...extra.map(w => ({ w, k: -1 }))]); put = [];
      draw();
    }
    function draw() {
      const s = items[q];
      el.querySelector('.ask').innerHTML = `${s.pic ? `<span class="pic">${s.pic}</span>` : ''}<b style="font-size:clamp(17px,2.6vw,24px)">${esc(s.en)}</b>`;
      const blk = (o, where) => `<button class="blk${M.VERBS[o.w.replace("n'", '').replace("j'", '')] || Object.values(M.VERBS).some(v => v.f.includes(o.w.replace("n'", '').replace("j'", ''))) ? ' v' : ''}" data-w="${where}" data-i="${where === 'p' ? pool.indexOf(o) : put.indexOf(o)}">${esc(o.w)}</button>`;
      el.querySelector('.line').innerHTML = put.map(o => blk(o, 'l')).join('');
      el.querySelector('.pool').innerHTML = pool.map(o => blk(o, 'p')).join('');
      el.querySelector('.p').innerHTML = prog(items.length, res);
    }
    el.innerHTML = `<h2>${esc(t.name)} · ${esc(t.en)}</h2><p class="inst">${t.inst || 'Tap the blocks to build the sentence in French. Two blocks are traps!'}<small>Yellow-topped blocks are verbs. Tap a block in your sentence to send it back.</small></p><div class="ask"></div><div class="line" aria-label="Ta phrase"></div><div class="pool" aria-label="Les blocs"></div><div class="row"><button class="mc-btn go" data-c>Vérifier ✓</button><button class="mc-btn" data-x>Effacer</button></div><div class="p"></div><div class="msg" aria-live="polite"></div>${helpBtn(i, t)}`;
    el.addEventListener('click', e => {
      const b = e.target.closest('.blk'), m = el.querySelector('.msg');
      if (b) { const k = +b.dataset.i; if (b.dataset.w === 'p') put.push(pool.splice(k, 1)[0]); else pool.push(put.splice(k, 1)[0]); draw(); return; }
      if (e.target.closest('[data-x]')) { pool = shuf([...pool, ...put]); put = []; draw(); return; }
      if (!e.target.closest('[data-c]')) return;
      const s = items[q], got = put.map(o => o.w).join(' '), want = s.parts.join(' ');
      if (got === want) { if (!tries) score++; res[q] = tries ? 0 : 1; beep(true); m.className = 'msg'; m.textContent = `Oui ! ${s.fr}`; q++; setTimeout(next, 1300); return; }
      tries++; beep(false); m.className = 'msg no';
      const words = put.map(o => o.w);
      if (words.includes(conjInf(s.act.inf))) m.textContent = `Watch out: the second verb stays in the infinitive (${s.act.inf}).`;
      else if (put.some(o => o.k === -1)) m.textContent = `Check the first verb: ${M.subj(s.p, s.f).trim()} goes with ${s.f}.`;
      else if (put.length < s.parts.length) m.textContent = 'Not finished: use every block you need.';
      else if (s.negative) m.textContent = 'ne … pas goes round the first verb.';
      else m.textContent = 'Pas encore! Check the word order.';
      if (tries >= 3) { m.textContent += ` The answer: ${s.fr}`; res[q] = 0; q++; setTimeout(next, 2600); }
    });
    deal();
  }

  // ── multiple choice (signs, questions, dialogue) ──
  function choice(i, el, t) {
    let items = [], q = 0, score = 0, res = [], tries = 0;
    function deal() { items = t.make(); q = 0; score = 0; res = []; next(); }
    function next() {
      if (q >= items.length) { finish(i, score, items.length); deal(); return; }
      const it = items[q]; tries = 0; el.dataset.answer = it.a;
      el.querySelector('.head').innerHTML = it.head;
      el.querySelector('.opts').innerHTML = shuf(it.opts).map(o => `<button class="mc-btn" data-o="${esc(o)}">${esc(o)}</button>`).join('');
      el.querySelector('.p').innerHTML = prog(items.length, res); el.querySelector('.msg').textContent = '';
    }
    el.innerHTML = `<h2>${esc(t.name)} · ${esc(t.en)}</h2><p class="inst">${t.inst}</p><div class="head"></div><div class="opts"></div><div class="p"></div><div class="msg" aria-live="polite"></div>${helpBtn(i, t)}`;
    el.querySelector('.opts').addEventListener('click', e => {
      const b = e.target.closest('.mc-btn'); if (!b || b.disabled) return; const it = items[q], m = el.querySelector('.msg');
      if (b.dataset.o === it.a) { b.classList.add('ok'); el.querySelectorAll('.opts .mc-btn').forEach(x => x.disabled = true); if (!tries) score++; res[q] = tries ? 0 : 1; beep(true); m.className = 'msg'; m.textContent = `Oui ! ${it.en || ''}`; q++; setTimeout(next, 1400); }
      else { tries++; b.classList.add('no'); b.disabled = true; beep(false); m.className = 'msg no'; m.textContent = it.why ? it.why(b.dataset.o) : 'Pas encore !'; }
    });
    deal();
  }

  // ── sort cards into bins ──
  function sort(i, el, t) {
    let items = [], q = 0, score = 0, res = [], tries = 0;
    function deal() { items = t.make(); q = 0; score = 0; res = []; next(); }
    function next() {
      if (q >= items.length) { finish(i, score, items.length); deal(); return; }
      tries = 0; const it = items[q]; el.dataset.answer = it.bin;
      el.querySelector('.card').outerHTML = `<div class="card">${it.html || esc(it.text)}</div>`;
      el.querySelectorAll('.bin').forEach(b => b.classList.remove('ok', 'no'));
      el.querySelector('.p').innerHTML = prog(items.length, res); el.querySelector('.msg').textContent = '';
    }
    el.innerHTML = `<h2>${esc(t.name)} · ${esc(t.en)}</h2><p class="inst">${t.inst}</p><div class="card"></div><div class="bins">${t.bins.map(b => `<button class="bin" data-b="${b.k}">${esc(b.label)}<small>${esc(b.en)}</small></button>`).join('')}</div><div class="p"></div><div class="msg" aria-live="polite"></div>${helpBtn(i, t)}`;
    el.querySelector('.bins').addEventListener('click', e => {
      const b = e.target.closest('.bin'); if (!b) return; const it = items[q], m = el.querySelector('.msg');
      if (b.dataset.b === it.bin) { b.classList.add('ok'); if (!tries) score++; res[q] = tries ? 0 : 1; beep(true); m.className = 'msg'; m.textContent = `Oui ! ${it.fr}`; q++; setTimeout(next, 1500); }
      else { tries++; b.classList.add('no'); beep(false); m.className = 'msg no'; m.textContent = it.why || 'Pas encore !'; }
    });
    deal();
  }

  // ── the big race: mixed questions, the rollercoaster climbs with each answer ──
  const TRACK = 'M20 170 C 80 170, 90 60, 150 60 S 220 160, 270 150 S 330 30, 390 40 S 470 170, 520 150 S 590 70, 640 80 S 700 150, 740 120';
  function race(i, el, t) {
    let items = [], q = 0, score = 0, res = [], tries = 0, path, len;
    function deal() { items = t.make(); q = 0; score = 0; res = []; next(); }
    function cart() { const p = path.getPointAtLength(len * Math.min(1, q / items.length)), p2 = path.getPointAtLength(Math.min(len, len * q / items.length + 1)); const a = Math.atan2(p2.y - p.y, p2.x - p.x) * 180 / Math.PI;
      el.querySelector('#cart').setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${a})`); }
    function next() {
      cart();
      if (q >= items.length) { finish(i, score, items.length); setTimeout(deal, 600); return; }
      const it = items[q]; tries = 0; el.dataset.answer = it.kind === 'typed' ? it.accept[0] : it.a;
      el.querySelector('.head').innerHTML = `<div class="ask"><b style="font-size:clamp(17px,2.6vw,24px)">${it.q}</b>${it.en ? `<span class="en">${esc(it.en)}</span>` : ''}</div>`;
      el.querySelector('.ans').innerHTML = it.kind === 'typed'
        ? `<form class="typed"><input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Ta réponse" placeholder="${esc(it.ph || '')}"><button class="mc-btn go">Valider</button></form><div class="acc">${['é', 'è', 'ê', 'à', 'ç', 'î', 'ô', "'"].map(a => `<button type="button" class="mc-btn" data-a="${a}">${a}</button>`).join('')}</div>`
        : `<div class="opts">${shuf(it.opts).map(o => `<button class="mc-btn" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
      el.querySelector('.p').innerHTML = prog(items.length, res); el.querySelector('.msg').textContent = '';
      const inp = el.querySelector('input'); if (inp) inp.focus();
    }
    function right(note) { const m = el.querySelector('.msg'); if (!tries) score++; res[q] = tries ? 0 : 1; beep(true); m.className = 'msg'; m.textContent = `Oui ! ${items[q].show}${note ? ' · ' + note : ''}`; q++; setTimeout(next, 1500); }
    function wrong(text) { const m = el.querySelector('.msg'); tries++; beep(false); m.className = 'msg no'; m.textContent = text; if (tries >= 3) { m.textContent += ` The answer: ${items[q].show}`; res[q] = 0; q++; setTimeout(next, 2600); } }
    el.innerHTML = `<h2>${esc(t.name)} · ${esc(t.en)}</h2><p class="inst">${t.inst}</p>
      <svg class="coaster" viewBox="0 0 760 200"><path d="${TRACK}" fill="none" stroke="#7a4a2a" stroke-width="10"/><path d="${TRACK}" fill="none" stroke="#c9c9c9" stroke-width="4" stroke-dasharray="2 10"/>
      ${Array.from({ length: 14 }, (_, k) => `<rect x="${40 + k * 52}" y="${60 + (k % 3) * 30}" width="6" height="${150 - (k % 3) * 30}" fill="#8a5a34"/>`).join('')}
      <rect x="0" y="186" width="760" height="14" fill="#5a9c47"/><text x="740" y="28" text-anchor="end" font-size="18" font-weight="700" fill="#d33a2c">ARRIVÉE</text>
      <g id="cart"><rect x="-22" y="-30" width="44" height="22" fill="#d33a2c" stroke="#000" stroke-width="3"/><circle cx="-12" cy="-6" r="6" fill="#222"/><circle cx="12" cy="-6" r="6" fill="#222"/><rect x="-14" y="-44" width="12" height="14" fill="#f2c29b" stroke="#000" stroke-width="2"/><rect x="2" y="-44" width="12" height="14" fill="#f2c29b" stroke="#000" stroke-width="2"/></g></svg>
      <div class="head"></div><div class="ans"></div><div class="p"></div><div class="msg" aria-live="polite"></div>${helpBtn(i, t)}`;
    path = el.querySelector('path'); len = path.getTotalLength();
    el.addEventListener('click', e => {
      const a = e.target.closest('[data-a]'); if (a) { const inp = el.querySelector('input'); const s = inp.selectionStart ?? inp.value.length; inp.value = inp.value.slice(0, s) + a.dataset.a + inp.value.slice(inp.selectionEnd ?? s); inp.focus(); inp.setSelectionRange(s + 1, s + 1); return; }
      const b = e.target.closest('.opts .mc-btn'); if (!b || b.disabled) return; const it = items[q];
      if (b.dataset.o === it.a) { b.classList.add('ok'); el.querySelectorAll('.opts .mc-btn').forEach(x => x.disabled = true); right(); }
      else { b.classList.add('no'); b.disabled = true; wrong(it.why ? it.why(b.dataset.o) : 'Pas encore !'); }
    });
    el.addEventListener('submit', e => {
      e.preventDefault(); const it = items[q], v = el.querySelector('input').value; if (!v.trim()) return;
      if (it.accept.some(x => loose(x) === loose(v))) right();
      else if (it.accept.some(x => norm(x) === norm(v))) right('watch the accents');
      else wrong(it.why ? it.why(v) : 'Pas encore !');
    });
    deal();
  }

  // ── matching pairs: tap a word on the left, then its partner on the right ──
  function match(i, el, t) {
    let pairs = [], sel = null, score = 0, done = 0, missed = new Set();
    el.innerHTML = `<h2>${esc(t.name)} · ${esc(t.en)}</h2><p class="inst">${t.inst}</p><div class="mt"><div class="col" data-side="l"></div><div class="col" data-side="r"></div></div><div class="p"></div><div class="msg" aria-live="polite"></div>${helpBtn(i, t)}`;
    function deal() {
      pairs = t.make(); sel = null; score = 0; done = 0; missed = new Set(); el.dataset.answer = pairs.map(p => p.l + '=' + p.r).join('|');
      el.querySelector('[data-side=l]').innerHTML = shuf(pairs).map(p => `<button class="mc-btn" data-k="${esc(p.l)}">${p.pic || ''}${esc(p.l)}</button>`).join('');
      el.querySelector('[data-side=r]').innerHTML = shuf(pairs).map(p => `<button class="mc-btn" data-k="${esc(p.l)}" data-r>${esc(p.r)}</button>`).join('');
      prog_(); el.querySelector('.msg').textContent = '';
    }
    const prog_ = () => el.querySelector('.p').innerHTML = prog(pairs.length, pairs.map(p => p.ok === undefined ? undefined : p.ok));
    el.querySelector('.mt').addEventListener('click', e => {
      const b = e.target.closest('.mc-btn'); if (!b || b.disabled) return; const m = el.querySelector('.msg');
      if (!b.hasAttribute('data-r')) { el.querySelectorAll('[data-side=l] .mc-btn').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = b; m.textContent = ''; return; }
      if (!sel) { m.className = 'msg no'; m.textContent = 'Tap a French word first.'; return; }
      const p = pairs.find(x => x.l === sel.dataset.k);
      if (b.dataset.k === sel.dataset.k) {
        [sel, b].forEach(x => { x.classList.remove('sel'); x.classList.add('ok'); x.disabled = true; });
        p.ok = missed.has(p.l) ? 0 : 1; if (p.ok) score++; done++; beep(true); m.className = 'msg'; m.textContent = `Oui ! ${p.l} = ${p.r}`; sel = null; prog_();
        if (done === pairs.length) { finish(i, score, pairs.length); setTimeout(deal, 700); }
      } else { missed.add(p.l); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); beep(false); m.className = 'msg no'; m.textContent = `Non: ${b.textContent} is ${pairs.find(x => x.l === b.dataset.k).l}.`; }
    });
    deal();
  }

  const TYPES = { shoot, build, choice, sort, race, match };
  function start(cfg) {
    CFG = cfg;
    try { done = JSON.parse(localStorage.getItem(cfg.key)) || []; } catch (e) { done = []; }
    $('#main').innerHTML = cfg.tabs.map((t, i) => `<section class="gui act" id="a${i}" role="tabpanel" hidden></section>`).join('');
    cfg.tabs.forEach((t, i) => TYPES[t.type](i, $('#a' + i), t));
    document.addEventListener('click', e => { const h = e.target.closest('[data-help]'); if (h) { const box = $('#h' + h.dataset.help); box.hidden = !box.hidden; } });
    $('#tabs').addEventListener('click', e => { const t = e.target.closest('.tab'); if (t) show(+t.id.slice(1)); });
    $('#wok').addEventListener('click', () => $('#win').hidden = true);
    show(Math.min(cfg.tabs.length - 1, Math.max(0, (parseInt(location.hash.slice(1)) || 1) - 1)));
  }
  return { start, shuf, pick, esc, conjInf, whoHas };
})();
