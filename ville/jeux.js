// The game engine for the Dans ma ville lessons: town map, sort, sentence builder, choice, shooting gallery and bus race.
// A lesson page calls Jeux.start({...}); each tab's make() returns ready-made items, so the engine knows no grammar.
// Every game works with taps, so it runs on an iPad.
window.Jeux = (() => {
  const V = window.VILLE, $ = s => document.querySelector(s);
  const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.random() * a.length | 0];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’`]/g, "'").replace(/[.!?,«»]/g, '').replace(/\s+/g, ' ').replace(/' /g, "'").trim();
  const loose = s => s.toLowerCase().replace(/[’`]/g, "'").replace(/[.!?,«»]/g, '').replace(/\s+/g, ' ').replace(/' /g, "'").trim();
  let AC;
  function beep(ok, big) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const t = AC.currentTime, notes = big ? [523, 659, 784, 1047] : ok ? [660, 990] : [180];
    notes.forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.value = .035; o.connect(g).connect(AC.destination); o.start(t + i * .09); o.stop(t + i * .09 + (ok ? .12 : .25)); }); } catch (e) {} }

  let CFG, done = [], cur = 0;
  const save = () => { try { localStorage.setItem(CFG.key, JSON.stringify(done)); } catch (e) {} };
  function renderTop() {
    $('#stars').innerHTML = CFG.tabs.map((_, i) => `<span class="${done[i] ? 'on' : ''}">${V.spr('star')}</span>`).join('');
    $('#tabs').style.setProperty('--n', CFG.tabs.length);
    $('#tabs').innerHTML = CFG.tabs.map((t, i) => `<button class="tab" role="tab" id="t${i}" aria-selected="${i === cur}">${V.spr(t.icon)}${esc(t.name)}<small>${esc(t.en)}${done[i] ? ' · ★' : ''}</small></button>`).join('');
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
  const helpBtn = i => `<button class="mc-btn" data-help="${i}">Aide</button><div class="helpbox" id="h${i}" hidden>${CFG.help}</div>`;
  const head = (t, inst) => `<h2>${esc(t.name)} · ${esc(t.en)}</h2><p class="inst">${inst}</p>`;
  // shared scoring for a run of items
  function runner(i, el, t, render, onDeal) {
    const r = { items: [], q: 0, score: 0, res: [], tries: 0 };
    r.deal = () => { const m = t.make(); r.items = m.items || m; r.q = 0; r.score = 0; r.res = []; if (onDeal) onDeal(m); r.next(); };
    r.next = () => {
      if (r.q >= r.items.length) { finish(i, r.score, r.items.length); setTimeout(r.deal, 400); return; }
      r.tries = 0; const it = r.items[r.q]; el.dataset.answer = it.kind === 'typed' ? it.accept[0] : (it.parts ? it.parts.join('|') : it.a);
      render(it); el.querySelector('.p').innerHTML = prog(r.items.length, r.res); const m = el.querySelector('.msg'); m.textContent = ''; m.className = 'msg';
    };
    r.right = (text, delay) => { const m = el.querySelector('.msg'); if (!r.tries) r.score++; r.res[r.q] = r.tries ? 0 : 1; beep(true); m.className = 'msg'; m.textContent = 'Oui ! ' + (text || ''); r.q++; setTimeout(r.next, delay || 1400); };
    r.wrong = (text, giveUp) => { const m = el.querySelector('.msg'); r.tries++; beep(false); m.className = 'msg no'; m.textContent = text || 'Pas encore !';
      if (giveUp && r.tries >= 3) { m.textContent += ` The answer: ${giveUp}`; r.res[r.q] = 0; r.q++; setTimeout(r.next, 2600); } };
    return r;
  }

  // ── the town map: tap the place ──
  function map(i, el, t) {
    let board = [];
    el.innerHTML = head(t, t.inst) + `<div class="ask"></div><div class="map"></div><div class="p"></div><div class="msg" aria-live="polite"></div>${helpBtn(i)}`;
    const r = runner(i, el, t, it => {
      el.querySelector('.ask').innerHTML = `<b>${esc(it.q)}</b>${it.en ? `<span class="en">${esc(it.en)}</span>` : ''}`;
      el.querySelectorAll('.house').forEach(h => h.classList.remove('ok', 'no'));
    }, m => { board = m.board; el.querySelector('.map').innerHTML = board.map(p => `<button class="house" data-k="${esc(p.fr)}" aria-label="${esc(p.en)}">${V.spr(p.pic)}<span></span></button>`).join(''); });
    el.querySelector('.map').addEventListener('click', e => {
      const h = e.target.closest('.house'); if (!h) return; const it = r.items[r.q]; if (!it) return;
      const p = board.find(x => x.fr === h.dataset.k);
      if (p.fr === it.a) { h.classList.add('ok'); h.querySelector('span').textContent = V.the(p); r.right(`${V.cap(V.the(p))} · ${p.en}`); }
      else { h.classList.remove('no'); void h.offsetWidth; h.classList.add('no'); r.wrong(`That is ${V.the(p)} (${p.en}).`, V.the(board.find(x => x.fr === it.a))); }
    });
    r.deal();
  }

  // ── sort cards into bins ──
  function sort(i, el, t) {
    el.innerHTML = head(t, t.inst) + `<div class="card"></div><div class="bins">${t.bins.map(b => `<button class="bin" data-b="${esc(b.k)}">${esc(b.label)}<small>${esc(b.en)}</small></button>`).join('')}</div><div class="p"></div><div class="msg" aria-live="polite"></div>${helpBtn(i)}`;
    const r = runner(i, el, t, it => { el.querySelector('.card').outerHTML = `<div class="card">${it.html}</div>`; el.querySelectorAll('.bin').forEach(b => b.classList.remove('ok', 'no')); });
    el.querySelector('.bins').addEventListener('click', e => {
      const b = e.target.closest('.bin'); if (!b) return; const it = r.items[r.q]; if (!it) return;
      if (b.dataset.b === it.a) { b.classList.add('ok'); r.right(it.fr, 1500); } else { b.classList.add('no'); r.wrong(it.why ? it.why(b.dataset.b) : '', it.fr); }
    });
    r.deal();
  }

  // ── the sentence builder: blocks, with traps ──
  function build(i, el, t) {
    let put = [], pool = [];
    el.innerHTML = head(t, t.inst || 'Tap the blocks to build the sentence in French. Some blocks are traps!') + `<div class="ask"></div><div class="line" aria-label="Ta phrase"></div><div class="pool" aria-label="Les blocs"></div><div class="row"><button class="mc-btn go" data-c>Vérifier ✓</button><button class="mc-btn" data-x>Effacer</button></div><div class="p"></div><div class="msg" aria-live="polite"></div>${helpBtn(i)}`;
    function draw() {
      const blk = (o, w, k) => `<button class="blk${o.v ? ' v' : ''}" data-w="${w}" data-i="${k}">${esc(o.w)}</button>`;
      el.querySelector('.line').innerHTML = put.map((o, k) => blk(o, 'l', k)).join('');
      el.querySelector('.pool').innerHTML = pool.map((o, k) => blk(o, 'p', k)).join('');
    }
    const r = runner(i, el, t, it => {
      el.querySelector('.ask').innerHTML = `${it.pic ? `<span class="pic">${it.pic}</span>` : ''}<b style="font-size:clamp(17px,2.6vw,24px)">${esc(it.en)}</b>`;
      pool = shuf([...it.parts.map(w => ({ w, v: (it.key || []).includes(w) })), ...it.traps.map(w => ({ w, trap: true, v: (it.key || []).includes(w) }))]); put = []; draw();
    });
    el.addEventListener('click', e => {
      const b = e.target.closest('.blk');
      if (b) { const k = +b.dataset.i; if (b.dataset.w === 'p') put.push(pool.splice(k, 1)[0]); else pool.push(put.splice(k, 1)[0]); draw(); return; }
      if (e.target.closest('[data-x]')) { pool = shuf([...pool, ...put]); put = []; draw(); return; }
      if (!e.target.closest('[data-c]')) return;
      const it = r.items[r.q]; if (!it) return; const got = put.map(o => o.w);
      if (got.join('|') === it.parts.join('|')) { r.right(it.fr, 1500); return; }
      const trap = put.find(o => o.trap);
      r.wrong(trap && it.why ? it.why(trap.w) : put.length < it.parts.length ? 'Not finished: use every block you need.' : 'Pas encore! Check the word order.', it.fr);
    });
    r.deal();
  }

  // ── multiple choice ──
  function choice(i, el, t) {
    el.innerHTML = head(t, t.inst) + `<div class="head"></div><div class="opts"></div><div class="p"></div><div class="msg" aria-live="polite"></div>${helpBtn(i)}`;
    const r = runner(i, el, t, it => {
      el.querySelector('.head').innerHTML = it.head;
      el.querySelector('.opts').innerHTML = shuf(it.opts).map(o => `<button class="mc-btn" data-o="${esc(o)}">${esc(o)}</button>`).join('');
    });
    el.querySelector('.opts').addEventListener('click', e => {
      const b = e.target.closest('.mc-btn'); if (!b || b.disabled) return; const it = r.items[r.q]; if (!it) return;
      if (b.dataset.o === it.a) { b.classList.add('ok'); el.querySelectorAll('.opts .mc-btn').forEach(x => x.disabled = true); r.right(it.en, 1500); }
      else { b.classList.add('no'); b.disabled = true; r.wrong(it.why ? it.why(b.dataset.o) : ''); }
    });
    r.deal();
  }

  // ── the shooting gallery: hit the right word ──
  function shoot(i, el, t) {
    el.innerHTML = head(t, t.inst) + `<div class="ask"></div><div class="gallery"></div><div class="p"></div><div class="msg" aria-live="polite"></div>${helpBtn(i)}`;
    const g = el.querySelector('.gallery');
    const r = runner(i, el, t, it => {
      el.querySelector('.ask').innerHTML = it.ask;
      const opts = shuf(it.opts), lanes = [opts.slice(0, 2), opts.slice(2, 4), opts.slice(4, 6)].filter(l => l.length);
      g.innerHTML = lanes.map((l, k) => { const tg = l.map(f => `<button class="target" data-f="${esc(f)}">${esc(f)}</button>`).join('');
        return `<div class="lane${k % 2 ? ' rev' : ''}" style="top:${18 + k * 82}px"><div class="track" style="animation-duration:${[16, 20, 18][k]}s;padding-left:${40 + k * 70}px">${tg}${tg}${tg}${tg}</div></div>`; }).join('');
      g.classList.remove('paused');
    });
    g.addEventListener('pointerdown', e => {
      const b = e.target.closest('.target'); if (!b || g.classList.contains('paused')) return; const it = r.items[r.q]; if (!it) return;
      if (b.dataset.f === it.a) { el.querySelectorAll(`.target[data-f="${CSS.escape(it.a)}"]`).forEach(x => x.classList.add('hit')); g.classList.add('paused'); r.right(it.fr, 1000); }
      else { b.classList.remove('miss'); void b.offsetWidth; b.classList.add('miss'); r.wrong(it.why ? it.why(b.dataset.f) : ''); }
    });
    r.deal();
  }

  // ── the bus race: mixed questions, the bus drives across town with each answer ──
  function race(i, el, t) {
    const stops = 10;
    el.innerHTML = head(t, t.inst) + `<svg class="road" viewBox="0 0 760 170">
      ${Array.from({ length: 9 }, (_, k) => `<rect x="${10 + k * 84}" y="${30 + (k % 3) * 12}" width="66" height="${70 - (k % 3) * 12}" fill="${['#f4efe4', '#e8c8a8', '#cfe3ff'][k % 3]}" stroke="#000" stroke-width="2"/><rect x="${10 + k * 84}" y="${22 + (k % 3) * 12}" width="66" height="10" fill="#b5523b" stroke="#000" stroke-width="2"/><rect x="${36 + k * 84}" y="78" width="14" height="22" fill="#5b3a1a"/>`).join('')}
      <rect x="0" y="100" width="760" height="56" fill="#3a3a3a"/>${Array.from({ length: 19 }, (_, k) => `<rect x="${k * 40 + 8}" y="126" width="22" height="4" fill="#f4efe4"/>`).join('')}
      <rect x="0" y="156" width="760" height="14" fill="#a7a39b"/><text x="748" y="18" text-anchor="end" font-size="16" font-weight="700" fill="#d33a2c">TERMINUS</text>
      <g id="bus"><rect x="-34" y="-30" width="68" height="28" rx="4" fill="#f5c518" stroke="#000" stroke-width="3"/><rect x="-26" y="-25" width="14" height="10" fill="#cfe3ff"/><rect x="-8" y="-25" width="14" height="10" fill="#cfe3ff"/><rect x="10" y="-25" width="14" height="10" fill="#cfe3ff"/><circle cx="-20" cy="-1" r="7" fill="#222"/><circle cx="20" cy="-1" r="7" fill="#222"/></g></svg>
      <div class="head"></div><div class="ans"></div><div class="p"></div><div class="msg" aria-live="polite"></div>${helpBtn(i)}`;
    const bus = () => el.querySelector('#bus').setAttribute('transform', `translate(${40 + 680 * Math.min(1, r.q / Math.max(1, r.items.length))} 138)`);
    const r = runner(i, el, t, it => {
      bus();
      el.querySelector('.head').innerHTML = `<div class="ask">${it.pic ? `<span class="pic">${it.pic}</span>` : ''}<b style="font-size:clamp(17px,2.6vw,24px)">${it.q}</b>${it.en ? `<span class="en">${esc(it.en)}</span>` : ''}</div>`;
      el.querySelector('.ans').innerHTML = it.kind === 'typed'
        ? `<form class="typed"><input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Ta réponse" placeholder="${esc(it.ph || '')}"><button class="mc-btn go">Valider</button></form><div class="acc">${['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ô', "'"].map(a => `<button type="button" class="mc-btn" data-a="${a}">${a}</button>`).join('')}</div>`
        : `<div class="opts">${shuf(it.opts).map(o => `<button class="mc-btn" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
      const inp = el.querySelector('input'); if (inp) inp.focus();
    });
    const _next = r.next; r.next = () => { _next(); bus(); };
    el.addEventListener('click', e => {
      const a = e.target.closest('[data-a]'); if (a) { const inp = el.querySelector('input'); const s = inp.selectionStart ?? inp.value.length; inp.value = inp.value.slice(0, s) + a.dataset.a + inp.value.slice(inp.selectionEnd ?? s); inp.focus(); inp.setSelectionRange(s + 1, s + 1); return; }
      const b = e.target.closest('.opts .mc-btn'); if (!b || b.disabled) return; const it = r.items[r.q]; if (!it) return;
      if (b.dataset.o === it.a) { b.classList.add('ok'); el.querySelectorAll('.opts .mc-btn').forEach(x => x.disabled = true); r.right(it.show); }
      else { b.classList.add('no'); b.disabled = true; r.wrong(it.why ? it.why(b.dataset.o) : '', it.show); }
    });
    el.addEventListener('submit', e => {
      e.preventDefault(); const it = r.items[r.q], v = el.querySelector('input').value; if (!v.trim() || !it) return;
      if (it.accept.some(x => loose(x) === loose(v))) r.right(it.show);
      else if (it.accept.some(x => norm(x) === norm(v))) r.right(it.show + ' · watch the accents');
      else r.wrong(it.why ? it.why(v) : '', it.show);
    });
    r.deal();
  }

  const TYPES = { map, sort, build, choice, shoot, race };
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
  return { start, shuf, pick, esc, norm };
})();
