/* Pixel cursor and accent color for all pages. Sounds only in the Minecraft portfolio (<html data-sounds>): the other pages load none.
   The sounds are original Minecraft sounds (Mojang). If a file cannot load, a generated one plays. The visitor can turn them off with the button. */
(() => {
  const root = document.documentElement, SOUNDS = 'sounds' in root.dataset, mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let on = true, ctx, out, noise, last = 0, moved = 0, y0 = scrollY;
  try { on = localStorage.getItem('spike-sound') !== 'off'; } catch {}

  /* ---------- Cursor: one pixel art pointer. Arrow, hand over what can be clicked, pressed hand, and two arrows where a bar can be dragged ---------- */
  const SHAPE = {
    arrow:[1, 1, ['w.........','ww........','www.......','wwww......','wwwww.....','wwwwww....','wwwwwww...','wwwwwwww..','wwwww.....','ww.www....','w..www....','....ww....']],
    hand:[2, 1, ['...ww......','...ww......','...ww......','...ww......','...wwoww...','...wwowwoww','ww.wwowwoww','wwowwwwwwww','.wwwwwwwwww','.wwwwwwwwww','..wwwwwwwww','...wwwwwww.','...aaaaaaa.']],
    press:[2, 4, ['...ww......','...wwoww...','...wwowwoww','ww.wwowwoww','wwowwwwwwww','.wwwwwwwwww','..wwwwwwwww','...wwwwwww.','...aaaaaaa.']],
    drag:[1, 4, ['...w......w...','..ww......ww..','.wwwwwwwwwwww.','wwwwwwwwwwwwww','.wwwwwwwwwwww.','..ww......ww..','...w......w...']]
  }, SPOT = {arrow:'2 2', hand:'11 3', press:'11 9', drag:'16 15'};
  // Drawn once for each screen scale (100%, 125%, 150%...), always with an empty border, so nothing is cut or blurred.
  function draw(name, tint) {
    const [ox, oy, rows] = SHAPE[name], one = scale => {
      const c = document.createElement('canvas'), g = c.getContext('2d'), n = c.width = c.height = Math.round(32 * scale), u = n / 16, at = (x, y) => rows[y - oy]?.[x - ox] || '.';
      for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { let k = at(x, y); if (k === '.' && [[1,0],[-1,0],[0,1],[0,-1]].some(([a, b]) => at(x + a, y + b) !== '.')) k = 'o'; if (k === '.') continue; g.fillStyle = {o:'#0b0d0b', w:'#fff', a:tint}[k]; const l = Math.round(x * u), t = Math.round(y * u); g.fillRect(l, t, Math.round((x + 1) * u) - l, Math.round((y + 1) * u) - t); }
      return `url(${c.toDataURL()})`;
    };
    const set = `image-set(${[1, 1.25, 1.5, 1.75, 2, 3].map(s => one(s) + ' ' + s + 'x').join(',')}) ${SPOT[name]}`;
    return CSS.supports('cursor', set + ',auto') ? set : one(1) + ' ' + SPOT[name];
  }
  let item = 'intro', drawn = '';
  function accent(color, scene = 'intro') {
    root.style.setProperty('--acc', color); item = scene;
    if (!mouse || drawn === color) return; if (!drawn) { root.style.setProperty('--cur', draw('arrow')); root.style.setProperty('--cur-drag', draw('drag')); } drawn = color;
    root.style.setProperty('--cur-link', draw('hand', color)); root.style.setProperty('--cur-press', draw('press', color));
  }
  const css = document.createElement('style');
  css.textContent = (mouse ? 'html{cursor:var(--cur),auto}a,button,.letters,.world[data-s=bed] .part{cursor:var(--cur-link),pointer!important}.split{cursor:var(--cur-drag),ew-resize!important}.press a,.press button,.press .letters,.press .world[data-s=bed] .part{cursor:var(--cur-press),pointer!important}' : '') +
    '.snd{all:unset;box-sizing:border-box;display:grid;place-items:center;width:46px;height:44px;padding-bottom:3px;border:2px solid #000;background:#6d726c repeating-conic-gradient(rgba(0,0,0,.05) 0 25%,transparent 0 50%) 0 0/8px 8px;color:#fff;box-shadow:inset 0 -5px 0 rgba(0,0,0,.36),inset 3px 3px 0 rgba(255,255,255,.34),inset -3px 0 0 rgba(255,255,255,.12);pointer-events:auto}.snd:hover{background-color:#868c85;outline:2px solid #fff}.snd:focus-visible{outline:3px solid var(--acc);outline-offset:3px}.snd svg{width:22px;height:22px;display:block}.snd[aria-pressed=false] .w{display:none}.snd[aria-pressed=true] .x{display:none}body>.snd{position:fixed;right:18px;bottom:18px;z-index:9}';
  document.head.append(css);

  /* ---------- Sounds ---------- */
  const FILES = {click:'assets/sounds/click.ogg', pop:'assets/sounds/pop.ogg', harp:'assets/sounds/harp.ogg', grass1:'assets/sounds/grass1.ogg', grass2:'assets/sounds/grass2.ogg', grass3:'assets/sounds/grass3.ogg', stone1:'assets/sounds/stone1.ogg', stone2:'assets/sounds/stone2.ogg', stone3:'assets/sounds/stone3.ogg', wood1:'assets/sounds/wood1.ogg', cloth1:'assets/sounds/cloth1.ogg', cloth2:'assets/sounds/cloth2.ogg', sheep:'assets/sounds/sheep.ogg', chest:'assets/sounds/chest.ogg', enchant:'assets/sounds/enchant.ogg', fire:'assets/sounds/fire.ogg', thunder2:'assets/sounds/thunder2.ogg', thunder3:'assets/sounds/thunder3.ogg', lavapop:'assets/sounds/lavapop.ogg', bat1:'assets/sounds/bat1.ogg', bat2:'assets/sounds/bat2.ogg', bat3:'assets/sounds/bat3.ogg', takeoff:'assets/sounds/takeoff.ogg', drip1:'assets/sounds/drip1.ogg', drip2:'assets/sounds/drip4.ogg', drip3:'assets/sounds/drip7.ogg'};
  const raw = {}, buf = {}; let decoded;
  const fetchAll = () => Object.entries(FILES).forEach(([n, u]) => raw[n] ||= fetch(u).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null));
  if (SOUNDS) addEventListener('load', () => setTimeout(fetchAll, 300));
  // Plays one original sound. Answers false when it is not there, and then the generated one is used.
  function sample(n, vol, rate = 1, at = 0, max = 0) { const b = buf[n]; if (!b) return false; const s = ctx.createBufferSource(), g = ctx.createGain(), t = ctx.currentTime + at; s.buffer = b; s.playbackRate.value = rate; g.gain.value = vol; if (max) { g.gain.setValueAtTime(vol, t + max * .5); g.gain.linearRampToValueAtTime(0, t + max); } s.connect(g); g.connect(out); s.start(t); if (max) s.stop(t + max); return true; }
  const any = (n, k) => n + (1 + Math.floor(Math.random() * k)), vary = (a = .9, b = .2) => a + Math.random() * b;
  const STONE = ['intro','castle','prison','mu','bs','cv','bf','tri'], SCENE = {sheep:'sheep', chest:'chest', me:'enchant', mu:'enchant', bs:'fire', bed:'cloth1'};
  function start() {
    if (!SOUNDS) return;
    if (ctx) { if (ctx.state === 'suspended') ctx.resume().then(() => scape(wantCave)); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    ctx = new A(); ctx.onstatechange = () => { if (ready()) scape(wantCave); }; out = ctx.createGain(); out.gain.value = .32; out.connect(ctx.destination);
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noise.getChannelData(0); let v = 0;
    fetchAll(); decoded = Promise.all(Object.entries(raw).map(([n, p]) => p.then(a => a && ctx.decodeAudioData(a)).then(b => { if (b) buf[n] = b; }).catch(() => {})));
    for (let i = 0; i < d.length; i++) { if (i % 3 === 0) v = Math.random() * 2 - 1; d[i] = v; }   // rough, low resolution noise
  }
  const ready = () => on && ctx && ctx.state === 'running';
  function env(vol, at, len, to) { const g = ctx.createGain(), t = ctx.currentTime + at; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + len); g.connect(to || out); return g; }
  function hiss(freq, q, vol, at, len) { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), t = ctx.currentTime + at; s.buffer = noise; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q; s.connect(f); f.connect(env(vol, at, len)); s.start(t, Math.random() * .8); s.stop(t + len); }
  function tone(type, a, b, vol, at, len) { const o = ctx.createOscillator(), t = ctx.currentTime + at; o.type = type; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + len); o.connect(env(vol, at, len)); o.start(t); o.stop(t + len); }
  /* Opening: one track that follows the film, and a quiet cave that stays while the top is on the screen. Only the page that uses them loads them. */
  const LONG = {opening:'assets/sounds/opening.ogg', ambient:'assets/sounds/ambient.ogg'}, tale = {}; let scoreOn = null, cave = null, wantCave = false;
  const long = n => tale[n] ||= fetch(LONG[n]).then(r => r.arrayBuffer()).then(a => ctx.decodeAudioData(a)).then(b => tale[n].buf = b).catch(() => null);
  function score(t) {
    if (t < 0) { if (scoreOn) { const {g, s} = scoreOn, n = ctx.currentTime, rest = scoreOn.at + scoreOn.len - n; scoreOn = null; if (rest > 4) { g.gain.setValueAtTime(g.gain.value, n); g.gain.linearRampToValueAtTime(0, n + .5); s.stop(n + .6); } } return; }
    if (!ready() || scoreOn) return; long('opening'); const b = tale.opening.buf; if (!b) return;
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; g.gain.setValueAtTime(t > .3 ? 0 : 2.6, ctx.currentTime); if (t > .3) g.gain.linearRampToValueAtTime(2.6, ctx.currentTime + .15); s.connect(g); g.connect(out); s.start(0, t); scoreOn = {s, g, at:ctx.currentTime - t, len:b.duration};
  }
  function scape(want) {
    wantCave = want; if (!ready()) return; const n = ctx.currentTime;
    if (want && !cave) { long('ambient').then(b => { if (!b || cave || !wantCave || !ready()) return; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.loop = true; g.gain.setValueAtTime(0, ctx.currentTime); g.gain.linearRampToValueAtTime(1.7, ctx.currentTime + 2.2); s.connect(g); g.connect(out); s.start(0, Math.random() * b.duration); cave = {s, g}; }); }
    if (!want && cave) { const {s, g} = cave; cave = null; g.gain.cancelScheduledValues(n); g.gain.setValueAtTime(g.gain.value, n); g.gain.linearRampToValueAtTime(0, n + .7); s.stop(n + .8); }
  }
  const play = {
    thunder(far = .5) { sample(Math.random() < .5 ? 'thunder2' : 'thunder3', .95 - far * .6, .95 - far * .22); },
    bats() { sample('takeoff', .3, vary(.9, .3)); for (let i = 0; i < 2; i++) sample(any('bat', 3), .2, vary(.9, .25), .25 + i * .5 + Math.random() * .5); },
    lava() { sample('lavapop', .7, vary(.75, .4)); },
    drip() { sample(any('drip', 3), .5, vary(.85, .3)); },
    click() { if (sample('click', .8)) return; hiss(2300, 1.2, .5, 0, .03); tone('triangle', 720, 380, .5, 0, .06); tone('square', 1450, 900, .05, .004, .025); },
    step() { const s = STONE.some(k => item.startsWith(k)); if (sample(any(s ? 'stone' : 'grass', 3), .55, vary())) return; const f = 420 + Math.random() * 380; for (let i = 0; i < 3; i++) hiss(f * (1 + Math.random() * .7), .9, .17 - i * .04, i * .026 + Math.random() * .01, .06); },
    wall() { if (sample(any('stone', 3), 1, vary(.6, .1)) && sample('wood1', .7, vary(.6, .1), .06)) return; hiss(150, .7, .9, 0, .4); tone('sine', 96, 44, .7, 0, .35); hiss(520, .8, .22, .05, .16); },
    cloth() { if (sample('cloth1', 1.1, .9) && sample('cloth2', 1.1, 1, .22) && sample('cloth1', 1.1, .8, .46)) return; hiss(900, .6, .5, 0, .2); hiss(1700, .7, .34, .1, .22); hiss(480, .8, .5, .42, .16); },
    place() { sample(any(Math.random() < .3 ? 'grass' : 'stone', 3), .5, vary(.8, .3)); },
    scene(s) { const n = SCENE[s]; n ? sample(n, .8, 1, 0, n === 'fire' ? 1.4 : 0) : sample('pop', .55, vary(.8, .4)); },
    note(i = 0) { const up = Math.pow(2, [0, 2, 4, 7, 9, 12, 14, 16][i % 8] / 12), f = 392 * up; if (sample('harp', 1.1, up * .75)) return; tone('triangle', f, f * .999, .55, 0, .7); tone('sine', f * 2, f * 2, .18, 0, .35); hiss(3000, 2, .12, 0, .015); }
  };
  const fire = (n, a) => { if (ready()) play[n](a); };
  addEventListener('pointerdown', e => { start(); if (e.target.closest?.('a,button')) { if (buf.click && ctx.state === 'running') fire('click'); else if (ctx) Promise.race([Promise.all([ctx.resume(), decoded]), new Promise(r => setTimeout(r, 250))]).then(() => fire('click')); } }, true);
  addEventListener('pointerdown', () => root.classList.add('press'), true); ['pointerup','pointercancel','dragend','blur'].forEach(k => addEventListener(k, () => root.classList.remove('press'), true));
  addEventListener('keydown', e => { start(); if ((e.key === 'Enter' || e.key === ' ') && document.activeElement?.closest('a,button')) fire('click'); }, true);
  addEventListener('scroll', () => { const y = scrollY, t = performance.now(); moved += Math.abs(y - y0); y0 = y; if (moved > 130 && t - last > 150) { moved = 0; last = t; fire('step'); } }, {passive:true});

  /* ---------- Button ---------- */
  const b = document.createElement('button'); b.type = 'button'; b.className = 'snd';
  b.innerHTML = '<svg viewBox="0 0 11 11" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M0 4h2v3H0zM2 3h1v5H2zM3 2h1v7H3zM4 1h1v9H4z"/><path class="w" d="M6 4h1v3H6zM8 2h1v1H8zM9 3h1v5H9zM8 8h1v1H8z"/><path class="x" d="M6 3h1v1H6zM7 4h1v1H7zM8 5h1v1H8zM9 6h1v1H9zM10 7h1v1h-1zM10 3h1v1h-1zM9 4h1v1H9zM7 6h1v1H7zM6 7h1v1H6z"/></svg>';
  const show = () => { b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', 'Sound'); b.title = on ? 'Sound on' : 'Sound off'; };
  b.onclick = () => { on = !on; try { localStorage.setItem('spike-sound', on ? 'on' : 'off'); } catch {} show(); if (on) { fire('click'); scape(wantCave); } else { score(-1); const w = wantCave; scape(false); wantCave = w; } };
  show(); const slot = document.querySelector('[data-sound]'); if (!SOUNDS) slot?.remove(); else slot ? slot.replaceWith(b) : document.body.append(b);
  window.feel = {accent, fire, buf, start, score, scape, ready, loaded:() => Promise.race([Promise.all([ctx?.resume(), ctx && long('opening')]), new Promise(r => setTimeout(r, 1500))]), get ctx() { return ctx; }}; accent(getComputedStyle(root).getPropertyValue('--grass').trim() || '#5fe14b');
})();
