'use strict';

const C = window.CONFIG;
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } },
};
const page = document.body.dataset.page;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

function toast(msg) {
  let t = $('#toast');
  if (!t) { t = el('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200);
}

/* =====================================================================
   SHARED SHELL: sprite, header, footer, skins, pictures
   ===================================================================== */
document.body.insertAdjacentHTML('afterbegin',
  '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
  '<symbol id="s-sparkle" viewBox="0 0 24 24"><path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z"/></symbol>' +
  '<symbol id="s-heart" viewBox="0 0 24 22"><path d="M12 21C-6 9 4 -2 12 6C20 -2 30 9 12 21Z"/></symbol>' +
  '<symbol id="s-bow" viewBox="0 0 48 32"><path d="M24 16C14 1 1 2 2 11C3 22 15 24 24 16Z M24 16C34 1 47 2 46 11C45 22 33 24 24 16Z M20 11H28V21H20Z M22 20L13 31L20 29L24 22Z M26 20L35 31L28 29L24 22Z"/></symbol>' +
  '</defs></svg>');

const NAV = [
  { page: 'index', href: 'index.html', label: '♡ home' },
  { page: 'about', href: 'about.html', label: '✿ about' },
  { page: 'kodomare', href: 'kodomare.html', label: '♪ ' + C.band.name.toLowerCase() },
  { page: 'music', href: 'music.html', label: '☆ music' },
  { page: 'art', href: 'art.html', label: '✎ art' },
  { page: 'more', href: 'more.html', label: '[ + ]' },
];
const inNav = NAV.some(n => n.page === page);

$('#top').innerHTML =
  '<div class="lace-heavy"></div><div class="lace-edge"></div>' +
  `<header class="head"><a class="logo" href="index.html">${C.name}<span>✿</span></a>` +
  '<nav class="nav" aria-label="main">' +
  NAV.map(n => `<a href="${n.href}"${(n.page === page || (!inNav && n.page === 'more')) ? ' aria-current="page"' : ''}>${n.label}</a>`).join('') +
  '</nav></header>';

const SITEMAP = [
  ['index.html', 'home'], ['about.html', 'about'], ['kodomare.html', C.band.name.toLowerCase()], ['music.html', 'music'],
  ['art.html', 'art'], ['shows.html', 'shows'], ['guestbook.html', 'guestbook'], ['contact.html', 'contact'], ['more.html', 'extras'],
];
$('#bottom').innerHTML =
  '<footer class="foot">' +
  SITEMAP.map(s => `<a href="${s[0]}">${s[1]}</a>`).join(' · ') +
  `<br>made by ${C.name} · <span id="year"></span> · <a href="#">back to top ↑</a></footer>` +
  '<div class="lace-edge flip"></div><div class="lace-heavy"></div>';
$('#year').textContent = new Date().getFullYear();

function setSkin(s) {
  document.documentElement.dataset.skin = s;
  try { localStorage.setItem('skin', s); } catch { /* ignore */ }
  $$('.skins button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.skin === s)));
}
$$('.skins button').forEach(b => b.addEventListener('click', () => setSkin(b.dataset.skin)));
setSkin(document.documentElement.dataset.skin || 'rose');

/* ---------- placeholder pictures (inline SVG that follows the skin) ---------- */
function rng(seed) {
  return function () {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function ph(seed, label) {
  const r = rng(seed * 131 + 7), id = 'h' + seed + Math.floor(r() * 1e5);
  let s = '<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="placeholder: ' + label.replace(/"/g, '') + '">' +
    `<defs><pattern id="${id}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="2.5" cy="2.5" r="1.5" style="fill:var(--pink)"/></pattern></defs>` +
    '<rect width="400" height="400" style="fill:var(--blush)"/>';
  for (let i = 0; i < 4; i++) s += `<circle cx="${r() * 400}" cy="${r() * 400}" r="${60 + r() * 110}" fill="url(#${id})"/>`;
  for (let i = 0; i < 3; i++) s += `<circle cx="${r() * 400}" cy="${r() * 400}" r="${20 + r() * 50}" style="fill:var(--pink);opacity:.55"/>`;
  for (let i = 0; i < 2; i++) {
    const y = 90 + r() * 220;
    s += `<path d="M-10 ${y} Q 100 ${y - 60} 200 ${y} T 410 ${y}" style="fill:none;stroke:var(--wine);stroke-width:3;opacity:.5"/>`;
  }
  s += `<path d="M${60 + r() * 280} 60 l6 16 l16 6 l-16 6 l-6 16 l-6 -16 l-16 -6 l16 -6 Z" style="fill:var(--card);stroke:var(--wine);stroke-width:2"/>`;
  s += '<rect x="90" y="182" width="220" height="36" rx="18" style="fill:var(--card);stroke:var(--wine);stroke-width:2.5"/>' +
       `<text x="200" y="206" text-anchor="middle" style="fill:var(--wine);font-family:var(--body);font-size:15px">${label}</text></svg>`;
  return s;
}
function fillPic(node, seed, label, img) {
  node.innerHTML = '';
  if (img) { const i = new Image(); i.src = img; i.alt = label; i.loading = 'lazy'; node.append(i); }
  else node.innerHTML = ph(seed, label);
}
$$('.pic').forEach(p => {
  if (p.dataset.ar) p.style.setProperty('--ar', p.dataset.ar);
  fillPic(p, +p.dataset.seed || 1, p.dataset.label || 'your image here', p.dataset.img);
});

/* =====================================================================
   AUDIO ENGINE (music + bass pages)
   ===================================================================== */
const A = { ctx: null, master: null, analyser: null };
function ensureAudio() {
  if (!A.ctx) {
    A.ctx = new (window.AudioContext || window.webkitAudioContext)();
    A.master = A.ctx.createGain(); A.master.gain.value = $('#vol') ? +$('#vol').value : .7;
    A.analyser = A.ctx.createAnalyser(); A.analyser.fftSize = 256;
    A.master.connect(A.analyser); A.analyser.connect(A.ctx.destination);
  }
  if (A.ctx.state === 'suspended') A.ctx.resume();
}
const TONES = {
  finger: { w: 'triangle', w2: 'sine',     cut: 650,  env: 300,  att: .012 },
  pick:   { w: 'sawtooth', w2: 'triangle', cut: 1500, env: 1400, att: .004 },
  synth:  { w: 'square',   w2: 'sawtooth', cut: 500,  env: 2400, att: .006 },
};
function pluck(freq, t, dur, tone) {
  const c = A.ctx, T = TONES[tone] || TONES.finger;
  const o = c.createOscillator(), o2 = c.createOscillator(), g2 = c.createGain(), f = c.createBiquadFilter(), g = c.createGain();
  o.type = T.w; o2.type = T.w2; o.frequency.value = freq; o2.frequency.value = freq * 2; g2.gain.value = .22;
  f.type = 'lowpass'; f.Q.value = 2;
  f.frequency.setValueAtTime(T.cut + T.env, t); f.frequency.exponentialRampToValueAtTime(T.cut, t + .25);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.55, t + T.att); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(f); o2.connect(g2); g2.connect(f); f.connect(g); g.connect(A.master);
  o.start(t); o2.start(t); o.stop(t + dur + .05); o2.stop(t + dur + .05);
}

/* =====================================================================
   PAGES
   ===================================================================== */
const PAGES = {};

/* ---------- home ---------- */
PAGES.index = () => {
  $('#nowListening').textContent = C.currently.listening;
  $('#nowFeeling').textContent = C.currently.feeling;
  $('#nowPlaying').textContent = C.currently.playing;
  C.updates.forEach(u => {
    const li = el('li'); li.innerHTML = '<b></b><span></span>';
    $('b', li).textContent = u.d; $('span', li).textContent = u.t; $('#log').append(li);
  });
  C.socials.forEach(s => {
    const a = el('a', '', s.label); a.href = s.href; a.target = '_blank'; a.rel = 'noopener'; $('#sitely').append(a);
  });
};

/* ---------- kodomare ---------- */
PAGES.kodomare = () => {
  C.band.links.forEach(l => { const a = el('a', '', l.label); a.href = l.href; a.target = '_blank'; a.rel = 'noopener'; $('#bandLinks').append(a); });
};

/* ---------- music ---------- */
PAGES.music = () => {
  const ROOTS = { C: 65.4064, D: 36.7081, E: 41.2034, F: 43.6535, G: 48.9994, A: 55, B: 61.7354 };
  const P = { idx: 0, playing: false, audio: null, timer: null, t0: 0 };
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  C.tracks.forEach((t, i) => {
    const li = el('li'), b = el('button');
    b.type = 'button';
    b.innerHTML = `<span class="tn">${String(i + 1).padStart(2, '0')}</span><span class="tt"></span><span class="tb">${t.src ? 'audio' : t.bpm + ' bpm demo'}</span>`;
    $('.tt', b).textContent = t.title;
    b.addEventListener('click', () => playTrack(i));
    li.append(b); $('#tracks').append(li);
  });
  C.listen.forEach(l => { const a = el('a', '', l.label); a.href = l.href; a.target = '_blank'; a.rel = 'noopener'; $('#listen').append(a); });

  function mark() {
    const active = P.playing || P.audio || P.timer;
    $$('#tracks li').forEach((li, i) => li.classList.toggle('on', i === P.idx && !!active));
    $('#npTitle').textContent = active ? C.tracks[P.idx].title : 'nothing yet';
    $('#play').textContent = P.playing ? '❚❚' : '▶';
    $('#deck').classList.toggle('playing', P.playing);
  }
  function startDemo(t) {
    const step = 60 / t.bpm / 4; let n = 0, next = A.ctx.currentTime + .05;
    P.t0 = next;
    P.timer = setInterval(() => {
      while (next < A.ctx.currentTime + .15) {
        const s = t.pattern[n % t.pattern.length];
        if (s !== null) pluck(ROOTS[t.root] * Math.pow(2, s / 12), next, step * 1.8, t.tone);
        next += step; n++;
      }
    }, 25);
  }
  function stop() {
    if (P.audio) { P.audio.pause(); P.audio = null; }
    if (P.timer) { clearInterval(P.timer); P.timer = null; }
  }
  function playTrack(i) {
    const n = C.tracks.length;
    stop(); P.idx = (i + n) % n;
    const t = C.tracks[P.idx];
    ensureAudio();
    if (t.src) {
      // files from another domain need CORS headers to be audible through WebAudio
      const a = new Audio(); a.crossOrigin = 'anonymous'; a.src = t.src;
      A.ctx.createMediaElementSource(a).connect(A.master);
      a.onended = () => playTrack(P.idx + 1);
      a.play().catch(() => {}); P.audio = a;
    } else startDemo(t);
    P.playing = true; mark();
  }
  $('#play').addEventListener('click', () => {
    if (P.playing) {
      if (P.audio) P.audio.pause();
      if (P.timer) { clearInterval(P.timer); P.timer = null; }
      P.playing = false; mark();
    } else if (P.audio && P.audio.paused) { ensureAudio(); P.audio.play(); P.playing = true; mark(); }
    else playTrack(P.idx);
  });
  $('#next').addEventListener('click', () => playTrack(P.idx + 1));
  $('#prev').addEventListener('click', () => playTrack(P.idx - 1));
  $('#vol').addEventListener('input', e => { if (A.master) A.master.gain.value = +e.target.value; });
  mark();

  const cv = $('#viz'), cx = cv.getContext('2d');
  let last = '';
  (function draw(ts) {
    requestAnimationFrame(draw);
    if (document.hidden) return;
    const W = cv.width, H = cv.height, col = getComputedStyle(document.documentElement).getPropertyValue('--pink').trim() || '#d98c99';
    cx.clearRect(0, 0, W, H);
    cx.lineWidth = 2; cx.strokeStyle = col; cx.beginPath();
    if (A.analyser && P.playing) {
      const d = new Uint8Array(A.analyser.fftSize); A.analyser.getByteTimeDomainData(d);
      for (let i = 0; i < d.length; i++) { const x = i / (d.length - 1) * W, y = H / 2 + (d[i] / 128 - 1) * H * .45; i ? cx.lineTo(x, y) : cx.moveTo(x, y); }
    } else {
      for (let x = 0; x <= W; x += 4) { const y = H / 2 + Math.sin(ts / 700 + x / 30) * 3; x ? cx.lineTo(x, y) : cx.moveTo(x, y); }
    }
    cx.stroke();
    const e = P.audio ? P.audio.currentTime : (P.timer && A.ctx ? A.ctx.currentTime - P.t0 : 0);
    const txt = fmt(Math.max(0, e));
    if (txt !== last) { $('#npTime').textContent = txt; last = txt; }
  })(0);
};

/* ---------- art ---------- */
PAGES.art = () => {
  const RATIOS = ['3 / 4', '1 / 1', '4 / 5', '3 / 4', '5 / 4', '1 / 1', '4 / 5', '3 / 4'];
  const ART = C.art.map((a, i) => ({ ...a, seed: i + 1, ar: RATIOS[i % RATIOS.length] }));
  let filter = 'all';
  const LB = { list: [], i: 0 };

  function render() {
    const cats = ['all', ...new Set(ART.map(a => a.cat))];
    const f = $('#filters'); f.innerHTML = '';
    cats.forEach(c => {
      const b = el('button', 'chip' + (c === filter ? ' on' : ''), c); b.type = 'button';
      b.addEventListener('click', () => { filter = c; render(); });
      f.append(b);
    });
    const list = ART.filter(a => filter === 'all' || a.cat === filter);
    const g = $('#artGrid'); g.innerHTML = '';
    list.forEach((a, i) => {
      const b = el('button', 'piece'); b.type = 'button';
      b.innerHTML = '<span class="frame"><span class="pic"></span></span><span class="plaque"></span>';
      const pic = $('.pic', b); pic.style.setProperty('--ar', a.ar);
      fillPic(pic, a.seed, a.title, a.src);
      $('.plaque', b).textContent = a.title;
      b.addEventListener('click', () => open(list, i));
      g.append(b);
    });
  }
  function show() {
    const a = LB.list[LB.i];
    const box = $('#lbPic'); box.style.setProperty('--ar', a.ar || '1 / 1');
    fillPic(box, a.seed, a.title, a.src);
    $('#lbCap').textContent = `${a.title} — ${a.cat}, ${a.year}`;
  }
  function open(list, i) { LB.list = list; LB.i = i; show(); $('#lightbox').hidden = false; $('#lbClose').focus(); }
  function step(d) { LB.i = (LB.i + d + LB.list.length) % LB.list.length; show(); }
  $('#lbClose').addEventListener('click', () => { $('#lightbox').hidden = true; });
  $('#lbPrev').addEventListener('click', () => step(-1));
  $('#lbNext').addEventListener('click', () => step(1));
  $('#lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') $('#lightbox').hidden = true; });
  document.addEventListener('keydown', e => {
    if ($('#lightbox').hidden) return;
    if (e.key === 'Escape') $('#lightbox').hidden = true;
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
  $('#luckyBtn').addEventListener('click', () => open(ART, Math.floor(Math.random() * ART.length)));
  render();
};

/* ---------- shows ---------- */
PAGES.shows = () => {
  const ul = $('#showsList');
  if (!C.shows.length) { ul.innerHTML = '<li class="show">no shows booked right now. check back soon!</li>'; return; }
  C.shows.forEach(s => {
    const li = el('li', 'show');
    li.innerHTML = '<span class="date"></span><span class="grow"><b></b><small></small></span>';
    $('.date', li).textContent = s.date; $('b', li).textContent = s.venue;
    $('small', li).textContent = [s.city, s.note].filter(Boolean).join(' · ');
    if (s.link) { const a = el('a', 'btn', 'tickets'); a.href = s.link; a.target = '_blank'; a.rel = 'noopener'; li.append(a); }
    ul.append(li);
  });
};

/* ---------- guestbook (saved in this browser only) ---------- */
PAGES.guestbook = () => {
  const PICS = ['♡', '✿', '☆', '♪', '☁', '✦'];
  let chosen = PICS[0];
  PICS.forEach((s, i) => {
    const b = el('button', i === 0 ? 'on' : '', s); b.type = 'button'; b.setAttribute('aria-label', 'sticker ' + s);
    b.addEventListener('click', () => { chosen = s; $$('#picker button').forEach(x => x.classList.toggle('on', x === b)); });
    $('#picker').append(b);
  });
  const SAMPLES = [
    { n: 'a friend', t: 'the bass tone on moth hours is so warm', s: '♪', d: '' },
    { n: 'someone at the show', t: 'thank you for the lovely set!', s: '♡', d: '' },
  ];
  const all = () => [...store.get('book', []), ...SAMPLES];
  function render() {
    const ul = $('#entries'); ul.innerHTML = '';
    all().forEach(en => {
      const li = el('li'); li.innerHTML = '<span class="st"></span><div><div class="msg"></div><div class="who"></div></div>';
      $('.st', li).textContent = en.s || '♡'; $('.msg', li).textContent = en.t || '';
      $('.who', li).textContent = '— ' + (en.n || 'anon') + (en.d ? ', ' + en.d : '');
      ul.append(li);
    });
  }
  $('#bookForm').addEventListener('submit', e => {
    e.preventDefault();
    const t = $('#bMsg').value.trim(); if (!t) return;
    const mine = store.get('book', []);
    mine.unshift({ n: $('#bName').value.trim() || 'anon', t, s: chosen, d: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) });
    store.set('book', mine.slice(0, 30));
    $('#bMsg').value = ''; render(); toast('signed! ♡');
  });
  render();
};

/* ---------- contact ---------- */
PAGES.contact = () => {
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const subject = `[${$('#cReason').value}] from ${$('#cName').value}`;
    const body = `${$('#cMsg').value}\n\n— ${$('#cName').value} (${$('#cEmail').value})`;
    location.href = `mailto:${C.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
  $('#copyEmail').addEventListener('click', async e => {
    try { await navigator.clipboard.writeText(C.email); e.target.textContent = 'copied!'; } catch { e.target.textContent = C.email; }
    setTimeout(() => { e.target.textContent = 'copy email'; }, 1800);
  });
  C.socials.forEach(s => {
    const li = el('li'), a = el('a', '', s.label); a.href = s.href; a.target = '_blank'; a.rel = 'noopener'; li.append(a); $('#socials').append(li);
  });
};

/* ---------- more ([+] folder) ---------- */
PAGES.more = () => {
  C.links.forEach(l => {
    const li = el('li'), a = el('a'); a.href = l.href; a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = '<b></b><span></span><small></small>';
    $('b', a).textContent = l.icon; $('span', a).textContent = l.label; $('small', a).textContent = l.desc;
    li.append(a); $('#linkTiles').append(li);
  });
  $('#sitemap').innerHTML = SITEMAP.map(s => `<li><a href="${s[0]}">${s[1]}</a></li>`).join('');
};

(PAGES[page] || (() => {}))();
