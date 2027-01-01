const still = matchMedia('(prefers-reduced-motion: reduce)'), small = matchMedia('(max-width: 820px)');
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const pic = (src, cls, alt = '') => { const i = el('img', cls); i.src = src; i.alt = alt; i.decoding = 'async'; i.draggable = false; return i; };
/* Pixel icons drawn for the site, one for each kind of link. */
const GLYPH = {
  curseforge:['.#.........','.#.#.......','###.##.....','###########','.########..','...####....','...####....','..######...','.########..','.##....##..'],
  youtube:['...........','.#########.','####.######','####..#####','####...####','####..#####','####.######','.#########.'],
  marketplace:['.#########.','###.###.###','###.###.###','.#..#.#..#.','.#########.','.#...#...#.','.#...#####.','.#...#...#.','.#########.'],
  mcpedl:['.....#.....','.....#.....','.....#.....','..#..#..#..','...#.#.#...','....###....','.....#.....','##.......##','##.......##','###########'],
  web:['...#####...','..#..#..#..','.#..#.#..#.','###########','#...#.#...#','#...#.#...#','###########','.#..#.#..#.','..#..#..#..','...#####...'],
  chunk:['....###....','..#######..','####...####','#..#####..#','#....#....#','#....#....#','##...#...##','..##.#.##..','....###....']
};
const HOSTS = [['curseforge','curseforge'],['youtu','youtube'],['minecraft.net','marketplace'],['mcpedl','mcpedl'],['chunk.gg','chunk']];
const glyph = n => { const m = GLYPH[n], t = document.createElement('span'); t.innerHTML = `<svg class="ic" viewBox="0 0 11 ${m.length}" width="22" height="${m.length * 2}" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="${m.map((r, y) => [...r].map((c, x) => c === '#' ? `M${x} ${y}h1v1h-1z` : '').join('')).join('')}"/></svg>`; return t.firstChild; };
const iconOf = href => { const h = href.toLowerCase(); if (h.includes('eternalcreations')) { const i = pic('assets/icons/studio-eternal-creations.webp', 'ic'); i.width = i.height = 24; return i; } return glyph((HOSTS.find(x => h.includes(x[0])) || [0, 'web'])[1]); };
// Java editions: each one is its own published project, so it has its own row and counts in the total.
const JAVA = {'Mystical Ocarina':'mc-mods/mystical-ocarina-java-the-legend-of-zelda','Explorer Texture Pack':'texture-packs/explorer-texture-pack-java-edition','Super Sky Block':'worlds/super-sky-block-java-edition','Beautiful Beds Texture Pack':'texture-packs/beautiful-beds-java-edition','Breath of the Nature':'texture-packs/breath-of-the-nature-java-edition','Crazy Chest':'mc-mods/crazy-chest-java-edition','Rainbow Wool Harvest':'mc-mods/rainbow-wool-harvest-java-edition','Prision Portable: Magic Prison for Mobs':'mc-mods/prision-portable-java-edition','Triforce Texture Pack':'texture-packs/triforce-texture-pack-java-edition','Better Fireflys':'mc-mods/better-fireflys-java-edition'};
const javaOf = t => JAVA[t] && {label:'Java edition', href:'https://www.curseforge.com/minecraft/' + JAVA[t]};
const link = l => { const a = el('a', '', l.label.replace('Youtube', 'YouTube')); a.href = l.href; a.target = '_blank'; a.rel = 'noopener'; a.prepend(iconOf(l.href)); return a; };
const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const rng = seed => () => (seed = seed * 16807 % 2147483647) / 2147483647;
const ease = (x, a, b) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
if (!SHOW_BOSSES_RISE) document.querySelectorAll('[data-bosses]').forEach(n => n.remove());

/* ---------- Projects: strongest first inside each studio ---------- */
const BOSSES = {title:'Bosses Rise', company:'Block Factory', role:'Contributed to an update. The original add-on was made by the studio.', links:[{label:'See add-on', href:'https://chunk.gg/@block-factory/bosses-rise'}]};
const posts = [...(window.POSTS || []), BOSSES], find = t => posts.find(p => p.title === t) || {title:t};
const boss = (scene, n) => ({t:'Bosses Rise', scene, thumb:'bosses-rise-' + n, logo:'assets/logos/bf.webp', what:'Souls-like boss fights for Minecraft Bedrock. The original add-on was made by the studio.', did:['Contributed to an update of the add-on']});
document.querySelectorAll('.arrive .btn').forEach(a => a.prepend(iconOf(a.href)));
const LOGO = {'Neon Sprout Studios':'studio-neon-sprout-2026.webp', 'Eternal Creations':'studio-eternal-creations.webp', 'Block Factory':'studio-block-factory.svg', 'Starfish Studios':'studio-starfish.svg'};
const studios = [
  {root:'s1', name:'Neon Sprout Studios', items:[
    {t:'Mystical Ocarina', scene:'ocarina', logo:'assets/scenes/ocarina-logo.webp', what:'Play melodies on an ocarina to cast magic, with a fairy that travels with you.', did:['Created and developed on my own','Playable melodies','Magical abilities','10.7K downloads']},
    {t:'Explorer Texture Pack', scene:'explorer', logo:'assets/logos/explorer.webp', what:'A visual overhaul that keeps the familiar style of Minecraft. Move across the image to see the same place with and without the pack.', did:['Pack creation and visual direction','Implementation and maintenance','44.7K downloads']},
    {t:'Super Sky Block', scene:'sky', logo:'assets/logos/sky.webp', what:'A SkyBlock adventure across themed islands.', did:['Island challenges','Shop progression','14.8K downloads']},
    {t:'Sheikah Legacy', scene:'castle', logo:'assets/logos/castle.webp', what:'A fantasy adventure map with exploration, puzzles and combat.', did:['Map direction and level design','Gameplay systems','3.1K downloads']},
    {t:'Beautiful Beds Texture Pack', scene:'bed', logo:'assets/logos/bed.webp', what:'Sixteen custom bed designs inspired by mobs and biomes. Click the bed to change the sheets.', did:['Original textures','Pack development','31.2K downloads']},
    {t:'Breath of the Nature', scene:'breath', logo:'assets/logos/breath.webp', what:'Plants and leaves that move with the wind. Move the pointer to blow on them. They are the real animated textures of the pack.', did:['Animated vegetation','Environmental visuals','21.5K downloads']},
    {t:'Crazy Chest', scene:'chest', what:'An animated chest companion that follows you with portable storage.', did:['Companion entity','Portable storage','737 downloads']},
    {t:'Rainbow Wool Harvest', scene:'sheep', logo:'assets/logos/sheep.webp', what:'Shear a jeb_ sheep, the one that cycles through every color, to collect rainbow wool and decorative blocks.', did:['Wool harvesting mechanic','Animated decorative block','1.1K downloads']},
    {t:'Prision Portable: Magic Prison for Mobs', h:'Prision Portable', scene:'prison', logo:'assets/logos/prison.webp', what:'Capture a mob, carry it in your hand and release it somewhere else. Each tier holds stronger mobs, from animals to bosses.', did:['Entity capture and transport','Three prison tiers','1K downloads']},
    {t:'Triforce Texture Pack', scene:'tri', what:'Zelda-inspired visual customization for Minecraft.', did:['Items, shield and interface','Pack development','1.7K downloads']},
    {t:'Better Fireflys', scene:'firefly', logo:'assets/logos/firefly.webp', what:'Colorful firefly particles for the night.', did:['Particle effects','333 downloads']}]},
  {root:'s2', name:'Eternal Creations', items:[
    {t:'Item Physics & More Add-On', h:'Item Physics', scene:'tree', logo:'assets/logos/tree.webp', what:'Realistic items, falling trees and clean mob deaths, all adjustable in the settings.', did:['3D item mechanics built with the Script API','Precise tree-felling system','Death and animation mechanics','User interface and debugging']},
    {t:'Vibrant Adventures', scene:'va', logo:'assets/logos/va.webp', what:'An adventure world made to celebrate Vibrant Visuals.', did:['Mini-game and quest systems','Interactive NPCs','Gameplay logic and testing']},
    {t:'More Enchants', scene:'me', logo:'assets/logos/me.webp', what:'More than 26 new enchantments, forged at the Sculk Altar.', did:['Enchantment mechanics','Item logic','Script API']},
    {t:'More Utilities', scene:'mu', logo:'assets/logos/mu.webp', what:'New tools and utilities for survival worlds.', did:['Item mechanics and utility systems','Gameplay logic','Bug fixes']},
    {t:'Better Structures', scene:'bs', logo:'assets/logos/bs.webp', what:'New structures to explore, with their own mobs and blocks.', did:['Implementation of mobs','Generation logic','Implementation of blocks']},
    {t:'BiomeCraft', scene:'bio', logo:'assets/logos/bio.webp', what:'Four new biomes and two reimagined classics, each with its own blocks and scenery.', did:['Implementation of blocks','Basic biome optimization systems']},
    {t:'Survival Essentials', scene:'se', logo:'assets/logos/se.webp', what:'New mobs, bosses, blocks, tools and dungeons for survival.', did:['Post-production bug fixes']},
    {t:'Realism Reimagined', scene:'rr', logo:'assets/logos/rr.webp', what:'HD textures, animated foliage and visual effects for every biome.', did:['Post-production bug fixes']},
    {t:'Chroma Visuals', scene:'cv', logo:'assets/logos/cv.webp', what:'A Vibrant Visuals pack focused on color and light.', did:['Post-production bug fixes']},
    {t:"Ecko's Hub", scene:'ecko', logo:'assets/logos/ecko.webp', what:'A new experience made in collaboration with Eckosoldier. In development.', did:['Development as part of Eternal Creations']},
    {t:"Archie's Dinos", scene:'archie', logo:'assets/logos/archie.webp', what:'A dinosaur experience for Java and Bedrock. Coming soon.', did:['Contributed to development']}]},
  ...(SHOW_BOSSES_RISE ? [{root:'s3', name:'Block Factory', items:[boss('bf1', 1), boss('bf4', 4), boss('bf7', 7)]}] : []),
  // Nothing from this studio is public yet. When a project is released, put it here like the ones above and remove the soon entry.
  {root:'s4', name:'Starfish Studios', items:[{t:'Projects coming soon', scene:'reef', soon:1, what:'Nothing I worked on at Starfish Studios has been released yet. The projects will show up here as soon as they are public.', did:['Bedrock developer, contract','2026 to now'], links:[{label:'Visit website', href:'https://starfishstudios.com/'}]}]}
];

/* ---------- Scene builder ---------- */
let mx = .3, my = 0, cx = 0, cy = 0, active = 0, frame = 0, hidden = false, covered = false, slow = 0, odd = 0, lastFrame = 0, late = 0;
const file = (n, full) => DIR + n + (full === 1 && small.matches ? '-m' : '') + '.webp';
const setFrame = (p, i) => { if (p.at === i) return; p.at = i; const r = Math.ceil(p.n / p.c); p.el.style.backgroundPosition = `${p.c > 1 ? i % p.c / (p.c - 1) * 100 : 0}% ${r > 1 ? Math.floor(i / p.c) / (r - 1) * 100 : 0}%`; };

function sunRays(c) {
  const e = el('canvas'), g = e.getContext('2d'); if (!g.createConicGradient) return null; const n = e.width = e.height = small.matches ? 640 : 1200, r = n / 2, q = g.createConicGradient(-Math.PI / 2, r, r), m = g.createRadialGradient(r, r, 0, r, r, n * .70711);
  for (let k = 0; k < 10; k++) [[0,.55],[7,.55],[11,0],[20,0],[24,.3],[27,.3],[31,0],[36,0]].forEach(([a, o]) => q.addColorStop(Math.min(1, (k * 36 + a) / 360), `rgba(${c},${o})`));
  g.fillStyle = q; g.beginPath(); g.arc(r, r, r, 0, 7); g.fill(); m.addColorStop(.12, '#000'); m.addColorStop(.7, 'transparent'); g.globalCompositeOperation = 'destination-in'; g.fillStyle = m; g.fillRect(0, 0, n, n); return e;
}
/* The dark with a circle of light of the Triforce scene, as a small soft picture that moves with the pointer. */
function lampLight() {
  const e = el('canvas'), g = e.getContext('2d'); e.width = 768; e.height = 432; const R = 256 * 1.14, q = g.createRadialGradient(384, 216, 0, 384, 216, R);
  [[0,'rgba(255,236,170,.2)'],[.13,'rgba(3,12,10,.12)'],[.36,'rgba(3,12,10,.62)'],[.6,'rgba(2,8,7,.78)']].forEach(a => q.addColorStop(...a)); g.fillStyle = q; g.fillRect(0, 0, 768, 432); return e;
}

function build(name) {
  if (name === 'explorer') return buildSplit();
  const S = SCENES[name], node = el('div', 'world'), cam = el('div', 'cam'), inn = el('div', 'in' + (S.flip ? ' flip' : '')), parts = [], by = {}, wait = [];
  node.dataset.s = name;
  node.addEventListener('click', e => w.tap?.(e));
  if (S.sky) node.style.background = `linear-gradient(${S.sky})`;
  const load = src => { const i = pic(src); wait.push(i.decode().catch(() => {})); return i; };
  S.l.forEach((d, i) => {
    let p, n;
    if (Array.isArray(d) || d.img) {
      const a = d.img ? {s:d.img, full:1} : ART[name][d[0]], m = d[2] || {}, img = load(file(a.s, a.full));
      if (a.full) {
        n = el('div', 'full'); n.append(img);
        if (!i || d.img === 'castle') { const c = img.cloneNode(); c.className = 'mir'; n.prepend(c); }
      } else {
        const b = m.b || a.b, c = a.c || a.n || 1; n = el('div', 'part');
        n.style.cssText = `left:${b[0]}%;top:${b[1]}%;width:${b[2]}%;height:${b[3]}%;background-image:url(${img.src});background-size:${c * 100}% ${Math.ceil((a.n || 1) / c) * 100}%`;
        if (m.o) n.style.transformOrigin = m.o;
      }
      p = {...m, el:n, d:d.img ? d.d : d[1], n:a.n || 1, c:a.c || a.n || 1, key:m.k || d.img || d[0]};
      if (m.blend) { const q = n.cloneNode(); q.style.left = q.style.top = 0; q.style.width = q.style.height = '100%'; n.append(q); p.twin = {el:q, n:p.n, c:p.c}; }
    } else if (d.glow) {
      const [x, y, w, c, mode] = d.glow; n = el('div', 'glow'); n.style.cssText = `left:${x}%;top:${y}%;width:${w}%;background:radial-gradient(circle,${c},transparent 68%)`; p = {el:n, d:d.d, key:d.k, mode, p:i};
    } else if (d.rays) {
      const [x, y, w, c] = d.rays, g = sunRays(c) || el('i'); n = el('div', 'rays' + (g.width ? ' baked' : '')); n.append(g); n.style.cssText = `left:${x}%;top:${y}%;width:${w}%` + (d.solid ? ';mix-blend-mode:normal' : '');
      if (!g.width) g.style.background = `repeating-conic-gradient(rgba(${c},.55) 0 7deg,rgba(${c},0) 11deg 20deg,rgba(${c},.3) 24deg 27deg,rgba(${c},0) 31deg 36deg)`; p = {el:n, d:d.d || 6, key:d.k, spin:g};
    } else if (d.aurora) { n = el('div', 'aurora'); p = {el:n, d:4, x:70, s:.35, mode:'aurora'}; }
    else if (d.tag) { n = el('b', 'tag', d.tag); n.style.cssText = `left:${d.at[0]}%;top:${d.at[1]}%`; p = {el:n, d:d.d, key:d.k, y:d.y, s:d.s}; }
    else if (d.div) { n = el('div', d.div); p = {el:n, d:d.d || 0, key:d.div}; if (d.div === 'lamp') { n.append(lampLight()); p.own = 1; } }
    else if (d.cloth) { n = el('canvas', 'fx'); p = {el:n, d:d.d, cloth:load(file(ART[name].sheet.s)), beds:load(file(ART[name].bed.s)), bare:load(file(ART[name].bare.s)), front:load(file(ART[name].front.s)), key:'cloth', p:i}; wait.push(Promise.all([p.cloth, p.beds, p.bare, p.front].map(x => x.decode().catch(() => {})))); }
    else if (d.blur) { n = el('div', 'leafy'); p = {el:n, d:d.d}; }
    else if (d.box) { n = el('div', d.box); if (d.box === 'fairy') n.append(el('i')); p = {el:n, d:d.d, key:d.box, own:d.box === 'fairy'}; wait.push(load(DIR + 'ocarina-' + d.box + '.webp').decode().catch(() => {})); }
    else { n = el('canvas', 'fx'); p = {el:n, d:d.d, host:name, fx:d.fx, cloud:d.clouds, o1:d.o || .9, burst:d.burst ? [] : null, p:i};
      if (d.fx === 'plants') p.img = load(DIR + 'plants.webp');
      if (d.burst) by.burst = p; }
    inn.append(n); parts.push(p); if (p.key) by[p.key] = p;
  });
  cam.append(inn); node.append(cam);
  const w = {name, S, node, cam, parts, by, t0:0, tap:TAP[S.custom], tick:CUSTOM[S.custom], ready:Promise.race([Promise.all(wait), new Promise(r => setTimeout(r, 6000))])};
  w.size = () => {
    const W = cam.clientWidth, vw = innerWidth, g = small.matches && S.fm || S.f, f = S.flip ? 1 - g : g;
    if (S.mid) cam.style.left = (vw - W) / 2 + 'px'; else
    // Puts the subject in the free area beside the text, always covering the right side of the screen.
    cam.style.left = Math.min(small.matches ? -34 : vw * .2, Math.max(vw + 34 - W, vw * (small.matches ? .5 : .73) - f * W)) + 'px';
    const box = node.getBoundingClientRect(), c0 = cam.getBoundingClientRect(), Hc = cam.clientHeight, L = c0.left - box.left, T = c0.top - box.top;
    parts.forEach(p => {
      if (p.el.tagName !== 'CANVAS') return;
      if (p.cloth) { const z = Math.min(2, devicePixelRatio || 1), a = Math.floor(W * z), b = Math.floor(Hc * z); if (p.el.width !== a || p.el.height !== b) { p.el.width = a; p.el.height = b; p.idle = ''; } return; }
      const m = Math.abs(p.d || 0) + 10; let x0 = Math.max(0, Math.floor(-L - m)), x1 = Math.min(W, Math.ceil(vw - L + m)); if (S.flip) [x0, x1] = [W - x1, W - x0];
      const y0 = Math.max(0, Math.floor(-T - m)), y1 = Math.min(Hc, Math.ceil(box.height - T + m)), id = [W, Hc, x0, x1, y0, y1].join(); if (p.id === id || x1 <= x0 || y1 <= y0) return;
      p.id = id; p.W = W; p.H = Hc; p.x0 = x0; p.y0 = y0; p.el.width = x1 - x0; p.el.height = y1 - y0; p.el.style.cssText += `;inset:auto;left:${x0}px;top:${y0}px;width:${x1 - x0}px;height:${y1 - y0}px`; seedFx(p, W);
    });
  };
  w.paint = t => {
    if (!w.t0) w.t0 = still.matches ? 1 : t;
    const dir = S.flip ? -1 : 1, k = cam.clientWidth / 1600;
    if (w.tick) w.tick(t - w.t0, by, w, t);
    parts.forEach(p => {
      if (!p.own) {
        const s = (p.s || 1) * .001, q = p.p || 0, X = p.X || {};
        const land = w.land ??= parts.some(o => /near$/.test(o.key || '')), dx = land ? 14 + (p.d - 14) * .4 : p.d, dy = land ? 14 : p.d, tx = -cx * dx * dir + (p.x || 0) * k * Math.sin(t * s + q) + (X.x || 0) * k, ty = -cy * dy * .5 + (p.y || 0) * k * Math.sin(t * s * 1.17 + q + 1) + (X.y || 0) * k, r = (p.r || 0) * Math.sin(t * s * .83 + q) + (X.r || 0);
        p.el.style.transform = `translate3d(${tx.toFixed(2)}px,${ty.toFixed(2)}px,0)` + (r ? ` rotate(${r.toFixed(3)}deg)` : '') + (X.k !== undefined ? ` scale(${X.k})` : '');
        if (X.o !== undefined) { p.el.style.opacity = X.o; p.el.style.visibility = X.o < .004 ? 'hidden' : ''; }
      }
      if (p.mode === 'flicker') p.el.style.opacity = .74 + .16 * Math.sin(t * .013 + p.p) + .1 * Math.sin(t * .031 + p.p * 2);
      if (p.mode === 'pulse') p.el.style.opacity = .7 + .3 * Math.sin(t * .0017 + p.p);
      if (p.mode === 'aurora') p.el.style.opacity = .65 + .35 * Math.sin(t * .0007);
      if (p.spin) p.spin.style.transform = `rotate(${t * .003}deg)`;
      if (p.fps) setFrame(p, Math.floor(t * .001 * p.fps) % p.n);
      if (p.el.tagName === 'CANVAS') p.cloth ? drawCloth(p, w, t) : drawFx(p, t);
    });
  };
  return w;
}

/* The same view without and with the texture pack. The bar follows the pointer from one edge of the screen to the other, also behind the text. */
function buildSplit() {
  const small1 = small.matches ? '-m' : '', node = el('div', 'world'), box = el('div', 'split'), two = el('div', 'two'), bar = el('div', 'bar2'), a = pic(DIR + 'explorer-off' + small1 + '.webp'), b = pic(DIR + 'explorer-on' + small1 + '.webp'), v1 = el('b', 'v1', 'Without the pack'), v2 = el('b', 'v2', 'With the pack, v2');
  node.dataset.s = 'explorer'; const back = el('div', 'back'); back.append(b); two.append(back); box.append(a, two, bar, v1, v2); node.append(box);
  let x = 60, seen = 0, last = -1; const cut = el('i', 'cut');
  const follow = e => { const home = node.closest('.scene'); if (!home) { if (seen) ['pointermove','pointerdown'].forEach(k => removeEventListener(k, follow)); return; } const r = box.getBoundingClientRect(); if (!home.contains(e.target) || e.clientY > r.bottom) return; seen = performance.now(); w.goal = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)); };
  ['pointermove','pointerdown'].forEach(k => addEventListener(k, follow, {passive:true}));
  const w = {name:'explorer', node, goal:60, ready:Promise.all([a.decode(), b.decode()]).catch(() => {}), size() {}, paint(t) {
    if (!seen || t - seen > 6000) w.goal = (small.matches ? 50 : 72) + Math.sin(t * .0008) * (small.matches ? 34 : 20);
    x += (w.goal - x) * .16; if (Math.abs(w.goal - x) < .05) x = w.goal;
    const W = box.clientWidth, at = W * x / 100, tr = v => `translate3d(${v}px,0,0)`; if (at !== last) { last = at; two.style.transform = bar.style.transform = tr(at); back.style.transform = tr(-at); const pn = node.closest('.scene')?.querySelector('.panel'); if (pn && !small.matches) { if (cut.parentNode !== pn) pn.append(cut); cut.style.transform = tr(at); } }
    if (W !== w.W) { w.W = W; w.a = v1.offsetLeft + v1.offsetWidth + 16; w.b = v2.offsetLeft - 16; last = -1; } v1.style.opacity = +(at > w.a); v2.style.opacity = +(at < w.b);
    a.style.transform = b.style.transform = `translate(${-cx * 8}px,${-cy * 5}px)`;
  }};
  return w;
}

/* ---------- Particles ---------- */
function seedFx(p, W) {
  const r = rng(29 + p.p * 7), f = FX[p.fx];
  if (f) { const n = Math.round(f.n * (small.matches ? .5 : 1)), [ax, ay, aw, ah] = f.at || [.5, .5, 1, 1]; p.dots = Array.from({length:n}, () => ({x:ax + (r() - .5) * aw, y:ay + (r() - .5) * ah, s:(f.s[0] + r() * (f.s[1] - f.s[0])) * W / 1800 + .6, p:r() * 6.28, v:.55 + r() * .9, c:f.c[Math.floor(r() * f.c.length)]})); }
  if (p.cloud) { p.puffs = []; for (let i = 0; i < 6; i++) { const x = i / 6 + r() * .08, y = p.cloud / 100 + (r() - .5) * .1, b = W * .012 * (.8 + r() * .7); const cells = []; for (let k = 0; k < 9; k++) { const h = Math.max(0, Math.round(1.6 - Math.abs(k - 4) * .38 + r())); cells.push(h); } p.puffs.push({x, y, b, cells}); } }
  if (p.fx === 'plants') plantRows(p);
}
/* Pointer speed becomes wind, and the last position is where some fireflies go. */
let gust = 0, push = 0, blown = 0, px0 = null, seenAt = -9e9, hx = 0, hy = 0;
function feelMove(x, y) { if (px0 !== null) push += Math.max(-60, Math.min(60, x - px0)) / 60; px0 = x; hx = x; hy = y; seenAt = performance.now(); }
addEventListener('pointermove', e => feelMove(e.clientX, e.clientY), {passive:true});
addEventListener('touchmove', e => feelMove(e.touches[0].clientX, e.touches[0].clientY), {passive:true});
addEventListener('touchstart', e => { px0 = null; feelMove(e.touches[0].clientX, e.touches[0].clientY); }, {passive:true});
document.documentElement.addEventListener('pointerleave', () => { seenAt = -9e9; px0 = null; });
function blow() { push = Math.max(-2.4, Math.min(2.4, push * .9)); gust += (push * .62 - gust) * .07; blown += gust * .0022; }
/* Up to nine of the nearest fireflies circle around the pointer, each one late and at its own distance. */
function lure(p, W, H, t) {
  const r = p.el.getBoundingClientRect(), X = hx - r.left + p.x0, Y = hy - r.top + p.y0, on = t - seenAt < 2600 && !still.matches; let n = 0;
  p.dots.forEach((d, i) => {
    d.ox = d.ox || 0; d.oy = d.oy || 0; const bx = d.lx || 0, by = d.ly || 0, near = Math.hypot(bx - X, by - Y) < W * (d.held ? .3 : .2);
    d.held = on && near && i % 5 < 3 && n < 9; let gx = 0, gy = 0;
    if (d.held) { n++; const a = d.p * 3 + t * .0007 * (d.v - .3) * (i % 2 ? 1 : -1), R = W * (.034 + .034 * d.v + .014 * Math.sin(t * .0013 + d.p * 5)); gx = X + Math.cos(a) * R - bx; gy = Y + Math.sin(a * 1.3) * R * .8 - by; }
    const k = d.held ? .010 + .012 * d.v : .012; d.ox += (gx - d.ox) * k; d.oy += (gy - d.oy) * k;
  });
}
function drawFx(p, t) {
  const W = p.W, H = p.H, f = FX[p.fx], sec = t * .001; if (!W) return;
  if (p.fx === 'plants' && drawPlantsGL(p, W, H, t)) return;
  if (p.burst && !p.burst.length) { if (!p.off) { p.off = 1; p.el.style.visibility = 'hidden'; } return; } if (p.off) { p.off = 0; p.el.style.visibility = ''; }
  const g = p.g ||= p.el.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, p.el.width, p.el.height); g.translate(-p.x0, -p.y0);
  if (p.cloud) { g.fillStyle = '#fff'; g.globalAlpha = p.o1; p.puffs.forEach(c => { const x = ((c.x + sec * .0035) % 1.25 - .18) * W; g.beginPath(); c.cells.forEach((h, k) => { if (h) g.rect(Math.round(x + k * c.b), Math.round(c.y * H - h * c.b), Math.ceil(c.b), Math.ceil(h * c.b)); }); g.rect(Math.round(x), Math.round(c.y * H), Math.ceil(9 * c.b), Math.ceil(c.b * .6)); g.fill(); }); g.globalAlpha = 1; return; }
  if (p.burst) { p.burst = p.burst.filter(b => t - b.t < b.life); p.burst.forEach(b => { const a = (t - b.t) / b.life, s = (t - b.t) * .001; g.globalAlpha = 1 - a * a; g.fillStyle = b.c; g.fillRect((b.x + b.vx * s) * W, (b.y + b.vy * s + b.g * s * s) * H, b.s, b.s); }); g.globalAlpha = 1; return; }
  if (p.fx === 'plants') return drawPlants(p, g, W, H, t);
  const pull = p.host === 'firefly' && !f.at; if (pull) lure(p, W, H, t);
  p.dots.forEach(d => {
    const mod = v => ((v % 1) + 1) % 1; let x, y, a = 1;
    if (f.at) { const q = mod(sec * .16 * d.v + d.p); x = d.x + Math.sin(sec * .7 + d.p) * .012 * q; y = f.at[1] + .16 - q * .4; a = Math.sin(q * 3.14) * .5; }
    else { x = mod(d.x + (p.host === 'breath' ? blown * d.v * 3 : 0) + (f.x || 0) * sec * d.v + Math.sin(sec * .8 * d.v + d.p) * f.w); y = mod(d.y + (f.y || 0) * sec * d.v + (f.y ? 0 : Math.cos(sec * .6 * d.v + d.p) * f.w)); }
    if (f.blink) a = .2 + .8 * Math.max(0, Math.sin(sec * f.blink * d.v + d.p));
    let px = x * W, py = y * H; if (pull) { d.lx = px; d.ly = py; px += d.ox; py += d.oy; if (d.held) a = Math.max(a, .7); } g.globalAlpha = a;
    if (f.halo) { const h = d.s * (f.big ? 6 : 4); g.globalAlpha = a * (f.big ? .13 : .2); g.fillStyle = f.big ? d.c : f.halo; g.fillRect(px - h / 2, py - h / 2, h, h); if (f.big) { g.globalAlpha = a * .2; g.fillRect(px - h / 3.4, py - h / 3.4, h / 1.7, h / 1.7); } g.globalAlpha = a; }
    g.fillStyle = d.c;
    if (f.spin) { g.save(); g.translate(px, py); g.rotate(sec * d.v + d.p); g.fillRect(-d.s / 2, -d.s / 2, d.s, d.s * .7); g.restore(); } else g.fillRect(px - d.s / 2, py - d.s / 2, d.s, d.s);
  });
  g.globalAlpha = 1;
}
function burst(w, x, y, colors, n, power = 1) { const p = w.by.burst, k = w.cam.clientWidth / 1600; if (!p) return; for (let i = 0; i < n; i++) p.burst.push({t:w.now, x:x / 100 + (Math.random() - .5) * .05 * power, y:y / 100 + (Math.random() - .5) * .06 * power, vx:(Math.random() - .5) * .3 * power, vy:-Math.random() * .32 * power, g:.32, s:(4 + Math.random() * 10) * k, c:colors[i % colors.length], life:700 + Math.random() * 900}); }

/* The plants of Breath of the Nature: real frames of the texture pack, on the ground of the scene. */
function plantRows(p) {
  const r = rng(311), rows = []; const D = 1.0723, tall = [[8,9],[10,11],[12,13]];
  for (let z = 12.4; z > 3; z -= z > 7 ? .8 : .95) for (let x = -10; x < 9; x++) {
    if (r() > (z > 5 ? .62 : .42)) continue; const q = r();
    rows.push({x:x + r() * .6, z, k:q < .34 ? 0 : q < .42 ? 1 : q < .8 ? 2 + Math.floor(r() * 6) : -1, tall:tall[Math.floor(r() * 3)], p:r() * 6});
  }
  p.rows = rows; p.D = D;
}
/* The same plants drawn by the graphics card in one go. Without WebGL the canvas below does it. */
function plantsGL(p) {
  const gl = p.el.getContext('webgl', {alpha:true, premultipliedAlpha:true, antialias:false, depth:false, stencil:false}); if (!gl) return null;
  const sh = (k, c) => { const x = gl.createShader(k); gl.shaderSource(x, c); gl.compileShader(x); return x; }, pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec4 a;uniform vec2 r;varying vec2 v;void main(){v=a.zw;gl_Position=vec4(a.x/r.x*2.-1.,1.-a.y/r.y*2.,0,1);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;uniform sampler2D s;varying vec2 v;void main(){gl_FragColor=texture2D(s,v);}')); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); const at = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 4, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b));
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, p.img); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); return {gl, r:gl.getUniformLocation(pr, 'r'), v:new Float32Array(p.rows.length * 48)};
}
function drawPlantsGL(p, W, H, t) {
  if (p.gl === undefined) {
    if (!p.img.complete || !p.img.naturalWidth) return true; try { p.gl = plantsGL(p); } catch { p.gl = null; }
    if (p.gl) p.el.addEventListener('webglcontextlost', e => { e.preventDefault(); p.lost = 1; }), p.el.addEventListener('webglcontextrestored', () => { p.lost = 0; p.gl = plantsGL(p); });
  }
  if (!p.gl) return false; if (p.lost) return true;
  const {gl, r, v} = p.gl, vw = p.el.width, vh = p.el.height, iw = p.img.naturalWidth, ih = p.img.naturalHeight; let n = 0; blow(); const lean = Math.max(-1, Math.min(1, gust)), rush = Math.abs(lean);
  p.rows.forEach(o => {
    const s = p.D * H / o.z, x = W * .63 + o.x * s - p.x0, y = .544 * H + 2.1 * s - p.y0; if (x < -s * 1.6 || x > vw + s * 1.6) return;
    const wind = Math.sin(t * .0017 - o.x * .55 + o.z * .4), f = Math.floor(t / 110 + o.x * 1.3 + 40) % 12, k = wind * .13 * (1 - rush * .5) + .03 - lean * (.78 + .1 * Math.sin(t * .011 + o.p)), q = 1 - rush * .12;
    const put = (row, up) => { const a = -s * (up + 1), b = a + s, l = x - s / 2, u0 = f * 96 / iw, u1 = (f + 1) * 96 / iw, w0 = (row * 96 + 1) / ih, w1 = (row * 96 + 96) / ih, c = [[l + k * a, y + q * a, u0, w0], [l + s + k * a, y + q * a, u1, w0], [l + k * b, y + q * b, u0, w1], [l + s + k * b, y + q * b, u1, w1]]; for (const i of [0, 1, 2, 2, 1, 3]) { v.set(c[i], n); n += 4; } };
    if (o.k < 0) { put(o.tall[0], 0); put(o.tall[1], 1); } else put(o.k, 0);
  });
  gl.viewport(0, 0, vw, vh); gl.uniform2f(r, vw, vh); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.bufferData(gl.ARRAY_BUFFER, v.subarray(0, n), gl.DYNAMIC_DRAW); gl.drawArrays(gl.TRIANGLES, 0, n / 4); return true;
}
function drawPlants(p, g, W, H, t) {
  const im = p.img; if (!im.complete || !im.naturalWidth) return; g.imageSmoothingEnabled = true;
  blow(); const lean = Math.max(-1, Math.min(1, gust)), rush = Math.abs(lean);
  p.rows.forEach(o => {
    const s = p.D * H / o.z, x = W * .63 + o.x * s - p.x0, y = .544 * H + 2.1 * s - p.y0; if (x < -s * 1.6 || x > p.el.width + s * 1.6) return;
    const wind = Math.sin(t * .0017 - o.x * .55 + o.z * .4) , f = Math.floor(t / 110 + o.x * 1.3 + 40) % 12;
    g.setTransform(1, 0, wind * .13 * (1 - rush * .5) + .03 - lean * (.78 + .1 * Math.sin(t * .011 + o.p)), 1 - rush * .12, x, y);
    const put = (row, up) => g.drawImage(im, f * 96, row * 96 + 1, 96, 95, -s / 2, -s * (up + 1), s, s);
    if (o.k < 0) { put(o.tall[0], 0); put(o.tall[1], 1); } else put(o.k, 0);
  });
  }

/* ---------- Scenes with a story ---------- */
const once = (w, id, cond, fn) => { if (cond && !w[id]) { w[id] = 1; fn(); } else if (!cond) w[id] = 0; };
let fx = 72, fy = 38;
// Blends two neighbour frames, so the color changes without steps.
const fade = (p, at) => { const i = Math.floor(at), f = at - i; setFrame(p, ((i % p.n) + p.n) % p.n); setFrame(p.twin, (i + 1) % p.n); p.twin.el.style.opacity = f.toFixed(3); };
function swap(w, t) { if (t - w.bed.t < FALL) return false; w.bed.old = w.bed.i; w.bed.i = (w.bed.i + 1) % 16; w.bed.t = still.matches ? -9e9 : t; if (still.matches) { setFrame(w.by.bed, w.bed.i); } return true; }
const TAP = {bed(e) { const q = this.by.bed.el.getBoundingClientRect(); if (e.clientX < q.left || e.clientX > q.right || e.clientY < q.top || e.clientY > q.bottom) return; this.bed.used = 1; if (swap(this, performance.now())) feel.fire('cloth'); else this.bed.next = 1; if (still.matches) this.paint(1500); }};
const FALL = 1300, shop = {};
const pad = (id, W, H) => { const c = shop[id] ||= document.createElement('canvas'); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); return g; };
/* Draws a picture as a cloth: a grid of small triangles, each corner moved by lift(u, v). With no lift it is the exact original picture. */
function drape(g, im, sx, sy, sw, sh, X, Y, w, h, lift) {
  const N = 8, M = 7, P = []; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const u = i / N, v = j / M, [dx, dy] = lift(u, v); P.push([X + u * w + dx, Y + v * h + dy, dx, dy]); }
  const cw = sw / N, ch = sh / M, tri = (o, a, b, x, y, k) => {
    // o is the square corner of the triangle, a is its neighbour sideways and b its neighbour up or down
    const mx = (o[0] + a[0] + b[0]) / 3, my = (o[1] + a[1] + b[1]) / 3, out = q => { const l = Math.hypot(q[0] - mx, q[1] - my) || 1; return [q[0] + (q[0] - mx) / l, q[1] + (q[1] - my) / l]; };
    g.save(); g.beginPath(); [o, a, b].forEach((q, n) => { const [m, z] = out(q); n ? g.lineTo(m, z) : g.moveTo(m, z); }); g.closePath(); g.clip();
    const s = k ? -1 : 1; g.transform((a[0] - o[0]) / cw * s, (a[1] - o[1]) / cw * s, (b[0] - o[0]) / ch * s, (b[1] - o[1]) / ch * s, o[0], o[1]);
    const ox = Math.max(0, x - 1), oy = Math.max(0, y - 1), rx = k ? x + cw : x, ry = k ? y + ch : y, ew = Math.min(im.naturalWidth, x + cw + 1) - ox, eh = Math.min(im.naturalHeight, y + ch + 1) - oy; g.drawImage(im, ox, oy, ew, eh, ox - rx, oy - ry, ew, eh);
    const fold = (a[3] - o[3]) * s / h * 1.6; if (Math.abs(fold) > .004) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = fold > 0 ? `rgba(0,0,0,${Math.min(.32, fold)})` : `rgba(255,255,255,${Math.min(.2, -fold * .6)})`; g.fillRect(ox - rx, oy - ry, ew, eh); }
    g.restore();
  };
  for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const q = j * (N + 1) + i, a = P[q], b = P[q + 1], c = P[q + N + 1], d = P[q + N + 2], x = sx + i * cw, y = sy + j * ch; tri(a, b, c, x, y, 0); tri(d, c, b, x, y, 1); }
}
/* The old sheet is pulled away and the new one falls, touches the middle first and settles to the edges. */
function drawCloth(p, w, t) {
  const g = p.el.getContext('2d'), W = p.el.width, H = p.el.height, {i:now, old, t:t0} = w.bed, q = t - t0, B = ART.bed, key = q > FALL ? now + '' : '';
  if (!p.beds.naturalWidth || !p.cloth.naturalWidth || (key && p.idle === key)) return; p.idle = key;
  const cell = (im, a, n) => { const c = a.c || 1, fw = im.naturalWidth / c, fh = im.naturalHeight / Math.ceil((a.n || 1) / c); return [im, n % c * fw, Math.floor(n / c) * fh, fw, fh, a.b[0] * W / 100, a.b[1] * H / 100, a.b[2] * W / 100, a.b[3] * H / 100]; };
  const bed = (x, n, o) => { x.globalAlpha = o; x.drawImage(...cell(p.beds, B.bed, n)); x.globalAlpha = 1; };
  g.clearRect(0, 0, W, H); if (key) { bed(g, now, 1); return; }
  const mix = ease(q, 380, 900), up = H * .4; bed(g, old, 1); bed(g, now, mix); g.drawImage(...cell(p.bare, B.bare, 0));
  const sheet = (n, o, lift) => { if (o <= 0) return; const x = pad('sheet', W, H); drape(x, ...cell(p.cloth, B.sheet, n), lift); g.globalAlpha = o; g.drawImage(x.canvas, 0, 0); g.globalAlpha = 1; };
  const sw = B.sheet.b[2] * W / 100, sh = B.sheet.b[3] * H / 100;
  if (q < 640) { const T = q / 640; sheet(old, 1 - ease(T, .55, 1), (u, v) => { const z = ease(T, (1 - v) * .12 + (1 - u) * .1, 1) ** 1.4; return [-z * W * .2 + (u - .5) * sw * z * .2, -z * up * .9 + Math.sin(u * 7 + v * 3 - T * 9) * sh * .09 * Math.min(1, z * 4) * (1 - z * .4)]; }); }
  if (q > 400) { const T = Math.min(1, (q - 400) / 760); sheet(now, ease(T, 0, .16), (u, v) => { const far = Math.abs(u - .5) * .3 + Math.abs(v - .45) * .16, k = Math.max(0, Math.min(1, (T - far) / (1 - .235))), z = 1 - k * k * (1.6 - .6 * k); return [(u - .46) * sw * z * .34, -z * up + (v - .5) * sh * z * .3 + Math.sin(u * 8 + v * 2 + T * 8) * sh * .1 * Math.min(1, z * 2)]; }); }
  // The footboard stays in front of the cloth.
  const x = pad('front', W, H); bed(x, old, 1); bed(x, now, mix); x.globalCompositeOperation = 'destination-in'; x.drawImage(...cell(p.front, B.front, 0)); g.drawImage(x.canvas, 0, 0);
  if (q > 1160) bed(g, now, ease(q, 1160, 1290));
}
/* ---------- Opening: a film made for this page (assets/opening), and then a living cave ----------
   PORTFOLIO, the camera leaves through the cave, the name (the model made in Blockbench) locks into place and the resume comes in. After that a silent loop keeps water, lava, rain
   and torches moving, and the lightning, the bats and the drops happen here at uneven times. */
const FILM = {
  intro:{ratio:16 / 9, letters:[[20.1,7.8,9.9,17.4],[30.9,7.8,7.3,17.4],[38.4,18.7,3.9,6.5],[44.6,7.8,8.0,17.4],[52.5,7.8,8.3,17.4],[60.3,7.8,4.6,17.4],[64.2,7.8,8.9,17.4],[72.1,7.8,9.3,17.4]], drop:[84.6,66.4], lava:[95.1,53.0], hole:[38.6,15.1]},
  introp:{ratio:1 / 2, letters:[[10.1,18.6,13.9,6.7],[24.5,18.6,10.2,6.7],[34.8,22.8,5.2,2.5],[42.8,18.6,10.5,6.7],[53.3,18.6,10.7,6.7],[63.7,18.6,5.6,6.7],[69.0,18.6,11.0,6.7],[79.5,18.6,11.2,6.7]], drop:[81.5,58.9], lava:[90.4,49.8], hole:[40.7,27.2]}
}, FIRST = .3, INFO = 6.87, OPEN = 'assets/opening/', root = document.documentElement;
// The opening shows on every visit, and a reload always goes back to its start. Only a link straight to a part of the page skips it.
if (performance.getEntriesByType('navigation')[0]?.type === 'reload' && location.hash) history.replaceState(null, '', location.pathname + location.search);
let openingDone = still.matches || location.hash.length > 1;
if (!openingDone) { history.scrollRestoration = 'manual'; scrollTo(0, 0); }
const wasOpen = openingDone;
function endOpening() {
  if (openingDone) return; openingDone = true; $('top').classList.remove('opening'); root.classList.remove('film'); begin.remove(); skip.remove();
  feel.score(-1); intro?.live();
}
const begin = el('button', 'begin'), skip = el('button', 'skip', 'Skip'); begin.type = skip.type = 'button'; begin.innerHTML = '<svg viewBox="0 0 11 11" width="22" height="22" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M0 4h2v3H0zM2 3h1v5H2zM3 2h1v7H3zM4 1h1v9H4zM6 4h1v3H6zM8 2h1v1H8zM9 3h1v5H9zM8 8h1v1H8z"/></svg><span>Click to start</span>';
if (!openingDone) { $('top').classList.add('opening'); root.classList.add('film'); $('top').append(begin, skip); }
function buildOpening(name) {
  const F = FILM[name], node = el('div', 'world'), cam = el('div', 'cam'), vid = (src, loop) => { const v = el('video'); v.muted = v.defaultMuted = true; v.playsInline = true; v.loop = loop; v.preload = 'auto'; v.disablePictureInPicture = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.src = OPEN + src; return v; };
  node.dataset.s = name; const last = pic(OPEN + name + '.webp', 'last'), flash = pic(OPEN + name + '-flash.webp', 'bolt'), fx = el('canvas', 'fx'), bat = pic(OPEN + 'bat.webp');
  cam.append(last, flash, fx); node.append(cam); let main, loop, W = 0, H = 0, t1 = 0, bats = [], bits = [], next = {}, bolts = [], dirty = 0, glow = '', dropAt = 0, seen = 0, gone = false;
  const g = fx.getContext('2d'), rand = (a, b) => a + Math.random() * (b - a);
  const w = {name, node, cam, by:{}, hop:[], F, ready:last.decode().catch(() => {}), size() { W = cam.clientWidth; H = cam.clientHeight; cam.style.left = (innerWidth - W) / 2 + 'px'; fx.width = W; fx.height = H; }, close() { gone = true; [main, loop].forEach(v => { if (v) { v.pause(); v.removeAttribute('src'); v.load(); } }); } };
  // The loop has the same water, lava and rain as the last picture of the film, so the change cannot be seen.
  w.live = () => {
    if (gone || w.on) return; w.on = 1; cam.classList.add('live'); if (still.matches) return;
    if (!loop) { loop = vid(name + '-loop.mp4', true); loop.className = 'lp'; last.after(loop); }
    const show = () => { loop.classList.add('on'); if (main) setTimeout(() => { main?.remove(); main = null; }, 500); }; loop.addEventListener('playing', show, {once:true}); loop.play().catch(() => {});
    if (main && !main.ended && main.currentTime < 7.4) { main.pause(); main.classList.add('off'); }
    const t = performance.now(); next = {bolt:t + (main?.ended ? 1300 : rand(3500, 6000)), bat:t + rand(900, 2200), pop:t + rand(1500, 4000)}; feel.scape(true);
  };
  w.film = () => {
    main = vid(name + '.mp4', false); main.className = 'mn'; main.poster = OPEN + name + '-first.webp'; main.currentTime = FIRST; cam.append(main); w.main = main;
    loop = vid(name + '-loop.mp4', true); loop.className = 'lp'; loop.preload = 'metadata'; last.after(loop);
    main.addEventListener('ended', () => { endOpening(); }); main.addEventListener('error', endOpening); main.addEventListener('canplaythrough', () => { loop.preload = 'auto'; }, {once:true});
    let asked = 0, playing = 0; const go = () => { if (playing || openingDone) return; playing = 1; main.currentTime = 0; main.play().then(() => { begin.classList.add('gone'); }).catch(endOpening); };
    const enough = () => main.readyState >= 4 || (main.readyState >= 3 && performance.now() - asked > 1000);
    // The film only starts with a click or a tap, on the button or on the empty screen. After that, if it does not come, the page opens anyway.
    const start = async () => { if (asked || openingDone) return; asked = performance.now(); begin.disabled = true; feel.start(); setTimeout(() => { if (!playing) begin.lastChild.textContent = 'Loading'; }, 700); await feel.loaded(); heard = 1; };
    let heard = 0; begin.onclick = start; $('top').addEventListener('click', e => { if (!openingDone && !e.target.closest('a,button')) start(); });
    const wait = setInterval(() => { if (openingDone || main?.currentTime > FIRST + .2 && playing) return clearInterval(wait); if (!asked) return; const T = performance.now() - asked; if (!playing && heard && (enough() || T > 2500)) go(); else if (T > 9000) endOpening(); }, 60);
  };
  function addBats(t) { const n = 1 + Math.floor(Math.random() * 3), dir = Math.random() < .5 ? 1 : -1, hole = Math.random() < .45, deep = rand(.45, 1.15), y = rand(.12, .56), far = rand(.1, .55); for (let i = 0; i < n; i++) bats.push({t:t + i * rand(130, 340), d:rand(3000, 4600) / (.6 + deep * .4), s:deep * rand(.85, 1.1), dir, p:Math.random() * 6, a:hole ? [F.hole[0] / 100, F.hole[1] / 100] : [dir > 0 ? -.08 : 1.08, y + rand(-.05, .05)], c:[rand(.25, .75), y + rand(-.28, .22)], b:[dir > 0 ? 1.1 : -.1, far + rand(-.06, .06)], z:hole ? .2 : 1}); feel.fire('bats', dir > 0 ? -.5 : .5); }
  function chips(x, y, n, c, up = 1) { for (let i = 0; i < n; i++) bits.push({t:t1, x, y, vx:rand(-.09, .09), vy:-rand(.05, .3) * up, s:rand(3, 9), c:c[i % c.length], l:rand(500, 1000)}); }
  w.rest = () => { if (loop && !loop.paused) loop.pause(); };
  w.hit = i => { const [x, y, a, b] = F.letters[i]; chips((x + a / 2) / 100, (y + b) / 100, 16, ['#d8d0cc','#a89e99','#6e6662'], .5); };
  w.paint = t => {
    t1 = t; const px = small.matches ? 0 : cx; cam.style.transform = `translate3d(${(-px * W * .012).toFixed(1)}px,0,0)`;
    if (main && !openingDone) { const T = main.currentTime; if (!main.paused) { feel.score(T); if (feel.ready()) begin.classList.add('gone'); } if (T > 5) root.classList.remove('film'); if (T >= INFO) { $('top').classList.remove('opening'); begin.classList.add('gone'); } if (main.ended) endOpening(); return; }
    if (!w.on || still.matches) return;
    if (seen && t - seen > 1500) { const s = t - seen; next.bolt += s; next.bat += s; next.pop += s; bats = []; } seen = t;
    if (loop?.paused && !document.hidden) loop.play().catch(() => {});
    // lightning: one soft flash and a weaker one, never closer than seven seconds, the thunder comes later
    if (t > next.bolt) { const far = Math.random(); bolts = [{t, v:.85 - far * .45}, {t:t + rand(260, 420), v:.42 - far * .2}]; next.bolt = t + rand(8000, 17000); setTimeout(() => active || feel.fire('thunder', far), 350 + far * 1900); }
    let f = 0; bolts.forEach(b => { const q = t - b.t; if (q > 0 && q < 1200) f += b.v * Math.min(1, q / 70) * Math.exp(-q / 210); }); const lit = Math.min(.9, f).toFixed(3); if (lit !== glow) { glow = lit; flash.style.opacity = lit; flash.style.visibility = +lit ? '' : 'hidden'; }
    if (t > next.bat) { addBats(t); next.bat = t + rand(4200, 9500); }
    if (t > next.pop) { chips(F.lava[0] / 100 + rand(-.03, .03), F.lava[1] / 100, 7, ['#ffb43c','#ff6a1c','#ffe08a'], 1.1); feel.fire('lava'); next.pop = t + rand(2600, 7000); }
    const k = W / 1600; if (dirty) { g.clearRect(0, 0, W, H); dirty = 0; }
    // the drop that makes the ring on the water of the loop, every three seconds
    if (loop?.classList.contains('on')) { const q = ((loop.currentTime + 7.5) % 3) / 3; if (q > .82) { dirty = 1; const u = (q - .82) / .18, y = F.drop[1] / 100 * H * u * u; g.fillStyle = 'rgba(190,225,255,.8)'; g.fillRect(F.drop[0] / 100 * W, y, 2.5 * k + 1, 9 * k + 2); } if (q < .3 && t - dropAt > 1200) { dropAt = t; feel.fire('drip'); } }
    bits = bits.filter(b => t - b.t < b.l); if (bits.length || bats.length) dirty = 1; bits.forEach(b => { const q = (t - b.t) / 1000; g.globalAlpha = 1 - (t - b.t) / b.l; g.fillStyle = b.c; const s = b.s * k + 1; g.fillRect((b.x + b.vx * q) * W, b.y * H + (b.vy * q + .32 * q * q) * W * .6, s, s); }); g.globalAlpha = 1;
    bats = bats.filter(b => t - b.t < b.d); if (bat.naturalWidth) bats.forEach(b => { const u = (t - b.t) / b.d; if (u < 0) return; const v = 1 - u, X = v * v * b.a[0] + 2 * v * u * b.c[0] + u * u * b.b[0] + Math.sin(u * 17 + b.p) * .008, Y = v * v * b.a[1] + 2 * v * u * b.c[1] + u * u * b.b[1] + Math.sin(u * 23 + b.p) * .014, s = 150 * k * b.s * (b.z + (1 - b.z) * u) * (small.matches ? 2 : 1), f1 = Math.floor(t / 34 + b.p * 3) % 8; g.save(); g.translate(X * W, Y * H); if (b.dir < 0) g.scale(-1, 1); g.rotate(Math.sin(u * 13 + b.p) * .16); g.drawImage(bat, f1 * 160, 0, 160, 160, -s / 2, -s / 2, s, s); g.restore(); });
  };
  return w;
}
begin.addEventListener('pointerdown', e => e.stopPropagation()); skip.onclick = endOpening;
const CUSTOM = {
  // The fairy follows the pointer inside the clearing, and the hero turns the head to look at it.
  ocarina(ms, b, w, t) {
    const r = w.cam.getBoundingClientRect(), tx = small.matches ? 74 : Math.max(62, Math.min(86, ((mx + 1) / 2 * innerWidth - r.left) / r.width * 100)), ty = small.matches ? 36 : Math.max(20, Math.min(58, ((my + 1) / 2 * innerHeight - r.top) / r.height * 100));
    fx += (tx + Math.sin(t * .0009) * 2.4 - fx) * .035; fy += (ty + Math.sin(t * .0021) * 2.2 - fy) * .035;
    b.fairy.el.style.transform = `translate3d(${(fx / 100 - .075) * r.width}px,${fy / 100 * r.height - .075 * r.width}px,0) rotate(${(tx - fx) * .8}deg)`;
    b.fairy.el.firstChild.style.backgroundPosition = Math.floor(t / 45) % 8 / 7 * 100 + '% 0';
    b.hero.el.style.backgroundPosition = Math.round(Math.max(0, Math.min(6, (fx - 62) / 22 * 6))) / 6 * 100 + '% 0';
  },
  // Three hits, the tree falls to the side, bounces and leaves the items on the ground.
  tree(ms, b, w, t) {
    const T = ms % 10200, green = ['#4f7d2c','#36601f','#6b9a3c'], wood = ['#9c7a45','#6b5130']; w.now = t;
    const hit = T < 2550 ? T % 850 : 999, down = Math.max(0, Math.min(1, (T - 2650) / 1250)), rest = T > 3900 && T < 8600;
    setFrame(b.steve, T < 2550 ? (hit < 480 ? 0 : 1) : 2);
    [0, 1, 2].forEach(i => once(w, 'h' + i, T > i * 850 + 480 && T < i * 850 + 800, () => { burst(w, 58.5, 74, wood, 12, .55); burst(w, 60, 14, green, 8, 1.4); }));
    let fr = Math.round(Math.pow(down, 2.3) * 11); if (T > 3900 && T < 4140) fr = 10; b.fall.X = {x:hit > 480 && hit < 620 ? Math.sin(T * .09) * 4 : 0, o:T < 8600 ? ease(T, -1, 1) : 1 - ease(T, 8600, 9100) + ease(T, 9400, 9900)};
    if (T > 9100) fr = 0; setFrame(b.fall, fr);
    once(w, 'dn', rest, () => { burst(w, 88, 66, green, 60, 2); burst(w, 76, 84, ['#8b7a5a','#6d8c3b'], 26, 1.4); });
    const pop = ease(T, 4100, 4500); b.drops.X = {y:-60 * Math.sin(pop * 3.14), o:T < 8600 ? pop : 1 - ease(T, 8600, 9000)};
  },
  chest(ms, b) { const go = Math.sin(ms * .00042); b.a.X = {x:go * 34}; b.b.X = {x:Math.sin(ms * .00042 - .7) * 48}; b.c.X = {x:Math.sin(ms * .0003 + 2) * 26}; },
  // The wool goes through every color without steps, is sheared, becomes blocks and grows back.
  sheep(ms, b, w, t) {
    const T = ms % 11000, cut = T > 6000 && T < 9900; w.now = t;
    fade(b.wool, ms / 850); fade(b.stack, ms / 850 + 2); if (T < 6000 || T > 10300) w.hue = ms / 850; fade(b.drop, w.hue + (ms - (w.cutAt || ms)) / 850 * (cut ? 1 : 0));
    b.wool.X = {o:T < 6000 ? 1 : ease(T, 9900, 10500)}; if (T < 6000) w.cutAt = 0;
    once(w, 'ct', cut, () => { w.cutAt = ms; burst(w, 67, 62, ['#ff5b5b','#ffd23f','#58d66b','#4aa8ff','#c56bff'], 60, 1.5); });
    const pop = ease(T, 6000, 6500); b.drop.X = {y:-90 * Math.sin(pop * 3.14), o:T < 9900 ? pop : 1 - ease(T, 9900, 10300)};
  },
  // Day, night and Nether. Each tier of the prison holds a stronger mob, then it goes back to the day.
  prison(ms, b, w, t) {
    const L = 7000, full = ms % (L * 3), n = Math.floor(full / L), T = full % L, up = still.matches ? 1 : ease(T, 0, 700); w.now = t;
    [['dfar','dmid','dnear','dmob','ditem'], ['far','mid','near','zombie','item'], ['nfar','nmid','nnear','nmob','nitem']].forEach((names, i) => {
      // The next scene fades in over the previous one. The day is always at the back.
      const o = i === n ? (i || ms < L ? (i ? up : 1) : 1) : i === (n + 2) % 3 ? (i > n ? 1 - up : up < 1 ? 1 : 0) : 0, now = i === n, k = now ? 1 - ease(T, 2700, 3300) + ease(T, 5000, 5500) : 1, into = 1 - k, back = T > 4400;
      names.slice(0, 3).forEach(x => b[x].X = {o});
      const mob = b[names[3]], item = b[names[4]], y = [-85, -20, 135][i];
      setFrame(mob, now && (T < 2700 || T > 5500) ? Math.floor(ms / (i === 2 ? 240 : 170)) % 4 : 0); setFrame(item, Math.floor(ms / 130 + i * 3) % 8);
      mob.X = {x:(now ? -ease(T, 300, 2700) * 50 * (back ? 0 : 1) : 0) - into * (back ? 60 : 230), y:into * y * (back ? .3 : 1) + (i === 2 ? Math.sin(t * .002) * 8 : 0), k:Math.max(.02, k), o:o * Math.min(1, k * 3)};
      item.X = {r:now && T > 3300 && T < 4300 ? Math.sin(T * .05) * 5 : 0, k:1 + (now ? .14 * Math.max(0, 1 - Math.abs(T - 3350) / 260) : 0), o};
    });
    const c = [['#d8ffd0','#7dff6a','#fff'], ['#7dff6a','#d7ff4a','#37c84a','#fff'], ['#c79bff','#7dff6a','#fff']][n], name = ['Basic','Intermediate','Advanced'][n]; if (b.tier.el.textContent !== name) b.tier.el.textContent = name;
    b.tier.X = {o:Math.min(up, 1 - ease(T, 6600, 7000))};
    once(w, 'in', T > 3100 && T < 4900, () => burst(w, 68, 60, c, 60, 1.5)); once(w, 'ou', T > 5050 && T < 6500, () => burst(w, 85, [70, 70, 50][n], c, 46, 1.4));
  },
  // The bed changes its sheets on click, or by itself while nobody has clicked.
  bed(ms, b, w, t) {
    w.now = t; if (!w.bed) { w.bed = {i:3, old:3, t:-9e9, auto:t}; setFrame(b.bed, 3); }
    if (!w.bed.used && !still.matches && t - w.bed.auto > 4800) { w.bed.auto = t; swap(w, t); }
    if (w.bed.next && t - w.bed.t >= FALL) { w.bed.next = 0; if (swap(w, t)) feel.fire('cloth'); }
    const q = t - w.bed.t; b.bed.X = {o:.005}; once(w, 'pf', q > 1040 && q < 1300, () => burst(w, 67, 72, ['#ffffff','#f1e6d2','#d9c7a8'], 22, .9));
    b.hint.X = {o:w.bed.used ? 0 : .8 + .2 * Math.sin(t * .003)};
  },
  // The three golden pieces arrive apart, spinning, and lock together. The light follows the pointer.
  tri(ms, b, w, t) {
    const T = still.matches ? 4000 : ms % 11500, r = w.cam.getBoundingClientRect(), lx = small.matches ? 66 + 9 * Math.sin(t * .0006) : ((cx + 1) / 2 * innerWidth - r.left) / r.width * 100, ly = small.matches ? 42 : ((cy + 1) / 2 * innerHeight - r.top) / r.height * 100;
    { const X = lx / 100, Y = ly / 100, W = r.width, H = r.height; b.lamp.el.style.transform = `translate3d(${((X - .5) * W).toFixed(1)}px,${((Y - .5) * H).toFixed(1)}px,0) scale(${(Math.hypot(Math.max(X, 1 - X) * W, Math.max(Y, 1 - Y) * H) / W / 1.14).toFixed(4)})`; } w.now = t;
    [[0, -420, 0], [-620, 190, 1], [560, 210, 2]].forEach(([x, y, i]) => {
      const q = Math.max(0, Math.min(1, (T - i * 520) / 2300)), far = Math.pow(1 - q, 2.4), out = ease(T, 9300, 10700), a = out ? out * out : far, hover = Math.sin(t * .0016) * 7;
      b['p' + i].X = {x:x * a, y:y * a + hover, k:1 + a * .5, o:out ? 1 - ease(T, 10000, 10700) : ease(q, 0, .22)};
      setFrame(b['p' + i], Math.round((out ? out : Math.pow(1 - q, 1.7)) * 40) % 12);
    });
    const lock = T > 3340 && T < 9300, f = Math.max(0, 1 - Math.abs(T - 3400) / 420); once(w, 'lk', lock && T < 5000, () => burst(w, 63, 28, ['#fff6c4','#ffd83d','#ffb300'], 70, 2.1));
    b.flash.X = {o:Math.min(1, f + (lock ? .3 + .07 * Math.sin(t * .003) : 0)), k:.6 + f * .8 + (lock ? .3 : 0)}; b.halo.X = {o:lock ? ease(T, 3340, 3900) * (1 - ease(T, 8700, 9300)) : 0};
  },
  // Archie shakes, more and more while the dinosaur gets close. The torch light shakes with him.
  archie(ms, b, w, t) {
    const air = still.matches ? 0 : Math.sin(t * .0011); b.dino.X = {y:air * .8}; b.man.X = {y:air * 1.6, r:air * .12}; b.torch.X = {k:1 + Math.sin(t * .006) * .03 + Math.sin(t * .0131) * .02};
  }
};

/* ---------- Studios: panel, thumbs and arrows ---------- */
studios.forEach(s => {
  const root = $(s.root), logo = LOGO[s.name], view = el('div', 'view'), panel = el('div', 'panel'), reel = el('div', 'reel'), thumbs = el('div', 'thumbs'), count = el('span', 'count');
  panel.setAttribute('aria-live', 'polite'); let ticket = 0;
  s.items.forEach((it, i) => { it.p = it.soon ? {links:it.links} : find(it.t); if (it.soon) return; const b = el('button'), im = pic(`assets/thumbs/${it.thumb || slug(it.t)}.webp`); im.loading = 'lazy'; b.type = 'button'; b.setAttribute('aria-label', it.t + (it.thumb ? ', scene ' + (i + 1) : '')); b.append(im); b.onclick = () => s.go(i); thumbs.append(b); });
  const key = (txt, label, d) => { const b = el('button', 'key', txt); b.type = 'button'; b.setAttribute('aria-label', label); b.onclick = () => s.step(d); return b; };
  reel.append(key('<', 'Previous project', -1), thumbs, key('>', 'Next project', 1), count); root.append(view, panel); if (s.items.length > 1) root.append(reel);
  s.step = d => s.go((s.at + d + s.items.length) % s.items.length);
  s.open = () => { if (s.at === undefined) s.go(0); };
  s.go = async i => {
    if (i === s.at) return; const first = s.at === undefined, it = s.items[i], h = el('h2', '', it.logo ? '' : it.h || it.t), did = el('ul', 'did'), links = el('div', 'links'), my = ++ticket; s.at = i;
    if (!first) feel.fire('scene', it.scene);
    if (it.logo) h.append(pic(it.logo, '', it.t));
    it.did.forEach(d => did.append(el('li', '', d))); [...(it.p.links || []).slice(0, 1), javaOf(it.t), ...(it.p.links || []).slice(1), ...(it.p.videos || [])].filter(Boolean).slice(0, 3).forEach((l, k) => { const a = link(l); a.className = k ? 'btn' : 'btn main'; links.append(a); });
    const from = el('p', 'from', s.name); from.prepend(pic('assets/icons/' + logo)); s.acc = ACCENT[it.scene] || GRASS; tint();
    panel.replaceChildren(from, h, el('p', 'what', it.what), did, links); count.textContent = `${i + 1}/${s.items.length}`;
    [...thumbs.children].forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
    const b = thumbs.children[i]; if (!first && b) thumbs.scrollLeft = b.offsetLeft - thumbs.offsetLeft - thumbs.clientWidth / 2 + b.clientWidth / 2;
    const w = build(it.scene); await w.ready; if (my !== ticket) return;
    const old = s.cur; view.append(w.node); s.cur = w; w.size(); w.paint(still.matches ? 1500 : performance.now()); wake();
    requestAnimationFrame(() => { w.node.classList.add('on'); root.dataset.now = it.scene; }); if (old) setTimeout(() => old.node.remove(), still.matches ? 0 : 480);
    if (!small.matches) setTimeout(() => { if (my === ticket) preload(s.items[(i + 1) % s.items.length].scene); }, 900);
  };
  let sx = 0, sy = 0, inSplit = false;
  root.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; inSplit = !!e.target.closest('.split'); }, {passive:true});
  root.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (!inSplit && !thumbs.contains(e.target) && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) s.step(dx < 0 ? 1 : -1); }, {passive:true});
});
/* Each project brings its own accent color to the buttons, details and cursor. Everything else uses the Mr. Spike green. */
const GRASS = '#5fe14b', ACCENT = {ocarina:'#6fb9ff', explorer:'#ffb45e', sky:'#8fd0ff', castle:'#ffd95a', bed:'#ff9f7a', breath:'#a8e05a', chest:'#f0b65c', sheep:'#ff9ccf', prison:'#c3a5ff', tri:'#ffe066', firefly:'#d3ff6b', tree:'#ffb067', va:'#d9b3ff', me:'#4fe3e0', mu:'#ffd37a', bs:'#6fe6ea', bio:'#ffa75c', se:'#ff9058', rr:'#ffe08f', cv:'#8fe9ff', ecko:'#ffd52e', archie:'#ffbe5c', bf1:'#7ff0f5', bf4:'#ff9a4a', bf7:'#a9d8ff', reef:'#ff8a4d'};
let tinted = ''; function tint() { const s = hidden ? null : studios[active - 1], c = s?.acc || GRASS, k = s?.items[s.at]?.scene || 'intro'; if (c + k !== tinted) { tinted = c + k; feel.accent(c, k); } }
const loaded = new Set();
function preload(name) { if (loaded.has(name) || !SCENES[name]) return; loaded.add(name); SCENES[name].l.forEach(d => { const a = d.img ? {s:d.img, full:1} : Array.isArray(d) && ART[name][d[0]]; if (a) new Image().src = file(a.s, a.full); }); }
addEventListener('keydown', e => { const s = studios[active - 1]; if (s && !hidden && !e.altKey && !e.ctrlKey && !e.metaKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); s.step(e.key === 'ArrowLeft' ? -1 : 1); } });

/* ---------- Block walls: the outline and the colors are the ones of the next studio ---------- */
const ICON = {
  fairy:['##.......##','###.....###','.###.#.###.','..#######..','....###....','..#######..','..##.#.##..','.....#.....'],
  // Front view of the ocarina of the add-on, with its holes and the ring of the mouthpiece.
  ocarina:['....##..........','...####.........','...####.........','................','..#########.....','.#####.######...','####.##########.','########.#######','######.####.####','.####.#########.','..###########...','....######......'],
  note:['..####','..#..#','..#..#','..#..#','###.##','###.##'],
  cactus:['...###...','...###...','...###.##','##.###.##','##.###.##','##.######','##.#####.','######...','.#####...','...###...','...###...','...###...'],
  axe:['.....###..','....#####.','...######.','...##.###.','......##..','.....##...','....##....','...##.....','..##......','.##.......','##........'],
  apple:['....#..','...#...','.##.##.','#######','#######','#######','.#####.','..#.#..'],
  stick:['......##','.....###','....###.','...###..','..###...','.###....','###.....','##......'],
  sword:['....#....','...###...','....#....','....#....','....#....','.#######.','#########','...###...','...###...','...###...','...###...','...###...','...###...','...###...','...###...'],
  helm:['##...........##','##...........##','###.........###','.####.....####.','..###########..','...#########...','...#########...','...#..###..#...','...#..###..#...','...#########...','....##.#.##....','....##.#.##....','..###########..','.#############.','###############'],
  mNeon:['........##..##......*...','........##oo##...*..*...','......##oo**oo##..*.....','......##oo**oo##........','........##oo##.....###..','........##oo##....#####.','.......oooooooo...#####.','.......#########..#####.','..##..###########.#####.','.####.###########.#####.','.####.##oo###oo##.#####.','.####.##oo###oo########.','.####.################..','.####.###o##o#########..','.#########oo#########...','.################.......','..###############.......','...##############.......','......##########........','.......#########........','....##oo#######oo##.....','....##ooo#####ooo##.....','....####ooooooo####.....','....###############.....','....###############.....','....###############.....','.....ooooooooooooo......','.....#############......','.....#############......','......###########.......','......###########.......','......###########.......','.......#########........'],
  mEternal:['................#########','............################','..........####################','.........######################','.......##########################','......############################','.....##############################','....##############.....#############','....############........############','...###########............###########','..#############.............##########','..########..#####.............########','.########.....#####............########','.#######........#####...........#######','.#######.........######.........#######','.#######.......##########.......########','########.....##############.....########','########.....##############.....########','########.....##############...##########','########.....#############..############','########.....##################.########','########.....################...########','########.....###############....########','########......#############.....########','.#######......###########.......#######','.#######......#########.........#######','.#######......##..####..........#######','.########.....##...............########','..########....##..............########','..##########..##............##########','...#############..........###########','....############.........###########','....#############......#############','.....##############################','......############################','.......##########################','.........######################','..........####################','............################','................########'],
  mFactory:['...........###','.........#######','........#########','......######.######','....######.....######','..######.........######','.#####.............#####','######.............######','########.........########','##########.....##########','############.############','#########################','#########################','#########################','#########################','#########################','#########################','####...##################','####....#################','####....#################','####....#################','.###....################','..##....###############','........#############','........###########','........#########','.........#######','...........###'],
  tnt:['.........##','........#','.......##','################','################','################','################','','################','##...#.##.#...##','###.##..#.##.###','###.##.#..##.###','###.##.##.##.###','################','','################','################','################','################'],
  dragon:['..............................######','........................################','...................######################','.................#######################','..................####################','..................###################','...................###################','.............##....###################..##########','.............##.##..#############################','.......###########..#############...############','......############..#############..############','....####..#########..############.############','...#####..##########.#########################','...###########################################','...###########################################','....#####################################','.....###################################','.....########..#########################','................#######################','.................########################','..................#########################','...................#########################','....................#########################','.....................#########################','.......................########################','........................########..#####..#######','........................####......#####.....#####','.......................#####.......####........##','.......................####........####.........##','.......................####........####...........#','......................####........#####','.....................#####.......#####','....................#####',''],
  factory:['...######','...######','....####','....####....#####','....####....#####','....####.....###','....####.....###','....####.....###','.#..####..#..###...#........#','.##.####..##.###...##.......##','.#######..######...####.....####','.#######..######...#####....#####','.#######..#######..#######..#######','.########.########.########.########','.######################################','.######################################','.######################################','.######################################','.###....###....###....###....###....###','.###....###....###....###....###....###','.###....###....###....###....###....###','.###....###....###....###....###....###','.######################################','.######################################','.######################################','.###############........###############','.###############........###############','.###############........###############','.###############........###############','.###############........###############'],
  crate:['############','############','####....####','#####..#####','##.######.##','##..####..##','##..####..##','##.######.##','#####..#####','####....####','############','############'],
  crane:['......###','......##########','......##......########','.....###.............#######','################################','################################','################################','####.###..................#','####.###..................#','####.###..................#','.....###..................#','.....###..................#','.....###..................#','.....###..................#','.....###.............###########','.....###.............###########','.....###.............##.......##','.....###.............###########','.....###.............###########','.....###.............###########','.....###.............###########','.....###.............##.......##','.....###.............###########','.....###.............###########','.....###','.....###','.....###','.....###','.....###','.....###','.....###','.....###','.....###','.....###','.....###','.....###','.....###','..#########','..#########','..#########'],
  mStar:['.............####.............','............######............','...........###..##............','.........####...###...........','....########.....####.........','...#######.......#######......','..###..............########...','..##...................#####..','..##......................###.','...##.....................###.','...###....................####','...###.................#######','..###...............##########','.###...............###########','###................##########.','##.................##########.','##.......#.........######.....','##....######.......####.......','#############......####.......','.#############.....####.......','.##############....####.......','..##############...####.......','...##############..####.......','..............#########.......','...............########.......','................#######.......','.................#####........','..................###.........'],
  coral:['.....##......','.....##...##.','.##..##...##.','.##..####.##.','.##..####.##.','.######.####.','..#####.###..','....######...','.....####....','.....###.....','.....###.....','....#####....'],
  kelp:['..##...','.###...','..##.#.','...###.','...##..','.####..','###....','..##...','..####.','...####','...##..','.####..','###....','..##...','..###..','...####','...##..','..##...','.####..','###....','..##...','..##...'],
  fish:['.....###......','#...######....','##.########...','############..','#######.####..','############..','##.########...','#...######....','.....###......'],
  crystal:['','','.....#','....###','....####','....#####','....#####','...######','...######','...######','..#######','..#######...#','..#######..###','..############','..############','.#############','.#############','##############','##############','.############','.############','.############','..###########','..###########','..##########','...#########'],
  sprout:['.....................###','................########','#######........#########','########......##########','#########....##########','.#########...##########','.##########..##########','.##########.##########','.####################','..##################','...#############','....#########','...........##','...........##','...........##','...........##','...........##','...........##','...........##','...........##','...........##','...........##','...........##','...........##'],
  bigcactus:['......#####','......#####','......#####','......#####','......#####','......#####..####','......#####..####','......#####..####','......#####..####','####..#####..####','####..#####..####','####..###########','####..###########','####..###########','#################','###########','###########','###########','......#####','......#####','......#####','......#####','......#####','......#####','......#####','......#####','......#####','......#####'],
  planted:['.....#####','.....#####','.....#####','......###','......###','......###','......###','......###','......###','###############','###############','###############','.....#####','.....##.##','.....##.##','.....##.##','.....##.##','.....##.##','.....##.##','.....##.##','.....##.##','.....##.##','.....##.##','.....##.##','.....##.##','.....##.##','.....##.##','.....##.##','.....#####','.....#####','.....#####','......###','.......##','.......#']
};
// front: [shape, position across the screen, size of each cell in blocks, height above the ground]. The studio emblem comes from its official logo.
const THEMES = {
  neon:{rim:['#a8ff2a'], paint:{'#':'#f5f7f2', '*':'#a8ff2a'}, ink:'#070c03', haze:'#2f4a14', back:['tree','cactus','tree'], hang:'vine', front:[['mNeon',.5,.42],['bigcactus',.1,.5],['ocarina',.265,.85],['sprout',.74,.5],['bigcactus',.93,.5]], small:[['mNeon',.5,.45],['sprout',.06,.5],['bigcactus',.93,.45]]},
  eternal:{rim:['#a45cff','#efe3ff'], ink:'#0d0f17', haze:'#33205f', back:['tower','tree','gate'], hang:'chain', front:[['mEternal',.5,.38,1],['planted',.085,.42,-1.5],['dragon',.25,.4,1.6],['tnt',.735,.6],['planted',.905,.42,-1.5]], small:[['mEternal',.5,.38,1],['planted',.09,.4,-1.5],['tnt',.93,.42]]},
  factory:{rim:['#ff9db8'], ink:'#12080c', haze:'#58293b', back:['tower','gate','tower'], hang:'chain', front:[['mFactory',.5,.52,1],['factory',.17,.5],['crane',.77,.4],['crate',.93,.45]], small:[['mFactory',.5,.52,1],['crate',.09,.4],['crate',.92,.4]]},
  starfish:{rim:['#fe4f00','#ffffff','#ffffff'], ink:'#120803', haze:'#4e2410', back:['tree','gate','tree'], hang:'vine', front:[['mStar',.5,.46,1],['coral',.12,.55],['kelp',.25,.5],['coral',.77,.6],['kelp',.91,.55]], small:[['mStar',.5,.46,1],['coral',.08,.42],['kelp',.93,.4]]},
  home:{ink:'#050605', haze:'#3d4a3e', list:['tree','cactus','tree','tree','cactus','tree'], back:['tree','tree'], hang:'vine'}
};
const block = () => small.matches ? 16 : Math.round(Math.min(26, innerHeight * .031) / 2) * 2;
function sheet(c) { const b = block(), W = innerWidth, H = Math.ceil(innerHeight * .55 / b) * b; c.width = W; c.height = H; c.style.height = H + 'px'; return [c.getContext('2d'), b, W, H]; }
function skyline(c, seed, color, lift, list, set) {
  const [x, b, W, H] = sheet(c), r = rng(seed), cols = Math.ceil(W / b) + 2, h = []; x.fillStyle = color;
  const R = (i, j, w, k) => x.fillRect(Math.round(i * b), H - Math.round((j + k) * b), Math.ceil(w * b), Math.ceil(k * b)), hole = (i, j, w, k) => x.clearRect(Math.round(i * b), H - Math.round((j + k) * b), w * b, k * b);
  let g = 3 + lift; for (let i = 0; i < cols; i++) { if (r() < .34) g = Math.max(2 + lift, Math.min(5 + lift, g + (r() < .5 ? -1 : 1))); h.push(g); }
  const flat = (a, w) => { const y = h[Math.min(cols - 1, Math.max(0, a + (w >> 1)))]; for (let i = a; i < a + w && i < cols; i++) h[i] = y; return y; }, jobs = [];
  if (set) set.forEach(([k, u, z, up = 0]) => { const m = ICON[k]; if (/^m[A-Z]/.test(k)) z = Math.min(z, (H / b - 6.2 - up) / m.length); const q = Math.max(1, Math.floor(b * z + .01)) / b, w = m.reduce((a, l) => Math.max(a, l.length), 0) * q, a = Math.max(0, Math.min(W / b - w, u * W / b - w / 2)); const y = flat(Math.floor(a), Math.ceil(w) + 1) + up, mark = /^m[A-Z]/.test(k); jobs.push([m, a, y, z, mark && set.rim, mark && set.paint]); });
  let at = 1, n = 0;
  while (!set && at < cols) {
    let k = list[n++ % list.length]; const air = k.endsWith('^'); if (air) k = k.slice(0, -1);
    if (ICON[k]) { const m = ICON[k], z = k === 'ocarina' ? .7 : .5, w = Math.ceil(m[0].length * z), y = air ? h[Math.min(cols - 1, at)] + 5 + Math.floor(r() * 2) : flat(at, w); jobs.push([m, at, y - (k === 'sword' ? 1 : 0), z]); at += w + 1 + Math.floor(r() * 2); }
    else if (k === 'tree') { const y = flat(at, 5), t = 3 + Math.floor(r() * 3); jobs.push(() => { R(at0 + 2, y, 1, t); for (let d = 0; d < 4; d++) { const q = d < 2 ? 2 : 1; for (let e = -q; e <= q; e++) if (Math.abs(e) < q || !d || r() < .75) R(at0 + 2 + e, y + t - 1 + d, 1, 1); } }); jobs.at(-1).at = at; at += 6 + Math.floor(r() * 2); }
    else if (k === 'stump') { const y = flat(at, 2); jobs.push(() => R(at0, y, 1.5, 1)); jobs.at(-1).at = at; at += 3; }
    else if (k === 'felled') { const y = flat(at, 13); jobs.push(() => { R(at0, y, 1.5, 1); for (let q = 0; q < 14; q++) R(at0 + 1 + q * .5, y + 1 + Math.floor(q * .7) * .5, 1.5, 1.5); for (let a = -3; a <= 3; a++) for (let e = -3; e <= 3; e++) if (a * a + e * e < 9.5) R(at0 + 9.5 + a, y + 6 + e, 1, 1); }); jobs.at(-1).at = at; at += 15; }
    else if (k === 'tower' || k === 'gate') { const w = k === 'gate' ? 9 : 5, y = flat(at, w), t = (k === 'gate' ? 5 : 9) + Math.floor(r() * 2); jobs.push(() => { R(at0 + .5, y, w - 1, t); R(at0, y + t, w, 1); for (let q = 0; q < w; q += 2) R(at0 + q, y + t + 1, 1, 1); if (w === 5) { hole(at0 + 2, y + t - 3, 1, 1.5); R(at0 + 2, y + t + 2, .5, 3.5); R(at0 + 2.5, y + t + 4, 1.5, 1.5); } else { hole(at0 + 3, y, 3, 2.5); hole(at0 + 3.5, y + 2.5, 2, .5); } }); jobs.at(-1).at = at; at += w + 1 + Math.floor(r() * 2); }
  }
  h.forEach((v, i) => R(i, 0, 1, v)); let at0 = 0; if (set) jobs.sort((p, q) => !!p[4] - !!q[4]);
  jobs.forEach(j => { if (typeof j === 'function') { at0 = j.at; j(); } else { const [m, a, y, z, rim, paint] = j, q = rim ? Math.max(1, Math.floor(b * z + .01)) : Math.round(b * z), W1 = m.reduce((n, l) => Math.max(n, l.length), 0), px = (ry, rx, e) => x.fillRect(Math.round(a * b) + rx * q - e, H - Math.round(y * b) - (m.length - ry) * q - e, q + 2 * e, q + 2 * e); if (paint) { const e = Math.max(2, Math.round(b * .16)), all = (t, c, g) => { x.fillStyle = c; m.forEach((row, ry) => [...row].forEach((ch, rx) => t(ch) && px(ry, rx, g))); }; all(ch => ch === '#' || ch === 'o', rim[0], e); all(ch => ch === 'o', color, 0); for (const k in paint) all(ch => ch === k, paint[k], 0); x.fillStyle = color; return; } if (rim) { x.fillStyle = rim[0]; m.forEach((row, ry) => [...row].forEach((ch, rx) => ch === '#' && px(ry, rx, Math.max(2, Math.round(b * .14))))); x.fillStyle = rim[2] || rim[0]; if (rim[1]) m.forEach((row, ry) => { for (let rx = row.indexOf('#'); rx < row.lastIndexOf('#'); rx++) if (row[rx] !== '#') px(ry, rx, 0); }); x.fillStyle = color; } m.forEach((row, ry) => [...row].forEach((ch, rx) => { if (ch === '#') x.fillRect(Math.round(a * b) + rx * q, H - Math.round(y * b) - (m.length - ry) * q, q, q); })); } });
}
function canopy(c, seed, kind, ink) {
  const [x, b, W] = sheet(c), r = rng(seed); x.fillStyle = ink; let h = 4;
  for (let i = 0; i * b < W; i++) {
    h = Math.max(2, Math.min(kind === 'chain' ? 4 : 7, h + Math.round((r() - .5) * 3))); x.fillRect(i * b, 0, b, h * b);
    if (kind === 'chain') { if (i % 5 === 2) { const n = 4 + Math.floor(r() * 8); for (let k = 0; k < n; k++) k % 2 ? x.fillRect(i * b + b * .25, (h + k * .75) * b, b * .5, b * .75) : (x.fillRect(i * b, (h + k * .75) * b, b * .25, b * .75), x.fillRect(i * b + b * .75, (h + k * .75) * b, b * .25, b * .75), x.fillRect(i * b, (h + k * .75) * b, b, b * .25)); if (r() < .4) { const y = (h + n * .75) * b; x.fillRect((i - 1) * b, y, 3 * b, 3 * b); x.fillRect((i - 1) * b, y, b, 4 * b); x.fillRect((i + 1) * b, y, b, 4 * b); } } }
    else if (r() < (kind === 'root' ? .3 : .2)) { const n = 2 + Math.floor(r() * 6), q = kind === 'root' ? b / 2 : b; for (let k = 0; k < n * (kind === 'root' ? 2 : 1); k++) x.fillRect(i * b + (kind === 'root' ? Math.round(Math.sin(k * .9 + i) + 1) * q / 2 : 0), h * b + k * q, q, q); }
  }
}
const themeOf = {neon:'neon', eternal:'eternal', blockfactory:'factory', starfish:'starfish', all:'home'};
const walls = [...document.querySelectorAll('.wall')].map((w, i) => {
  const back = el('canvas'), front = el('canvas'), out = el('canvas'); w.prepend(back, front); if (!w.classList.contains('last')) w.append(out);
  return {w, rock:w.querySelector('.rock'), back, front, out, i, th:THEMES[themeOf[w.id]]};
});
function drawWalls() {
  walls.forEach(({w, rock, back, front, out, i, th}) => {
    skyline(back, 91 + i * 37, th.haze, 4, th.back, th.front && []); skyline(front, 17 + i * 53, th.ink, 0, th.list, th.front && Object.assign([...(small.matches ? th.small : th.front)], {rim:th.rim, paint:th.paint}));
    front.style.top = back.style.top = rock.offsetTop - front.height + 1 + 'px';
    if (out.parentNode) { canopy(out, 7 + i * 11, th.hang, th.ink); walls[i].b = block(); out.style.top = rock.offsetTop + rock.offsetHeight - 1 + 'px'; }
  });
}

/* The opening of each studio: shapes of the brand float in its colors and move away from the pointer. */
const DRIFT = {neon:[['ocarina','sprout','bigcactus','note','fairy'], ['#a8ff2a','#5d8f14','#f5f5f5']], eternal:[['planted','tnt','dragon','axe','crate'], ['#9e42fe','#5b2a9c','#d9bdff']], blockfactory:[['crate','factory','crane','helm','sword'], ['#ffb3c8','#8f3f58','#e0607f']], starfish:[['fish','coral','kelp','fish','coral'], ['#fe4f00','#a33a0a','#ffd9c2']]};
const drifts = walls.filter(o => DRIFT[o.w.id]).map((o, n) => {
  const [names, colors] = DRIFT[o.w.id], c = el('canvas', 'drift'), r = rng(71 + n * 13); o.w.querySelector('.arrive').prepend(c);
  const spots = [[.09,.3],[.2,.74],[.88,.26],[.8,.72],[.31,.14],[.69,.12],[.95,.52],[.04,.56]].map(([x, y], i) => ({m:ICON[names[i % names.length]], x, y, c:colors[i % 3], z:.7 + r() * .7, p:r() * 6}));
  return {o, c, spots, bits:Array.from({length:34}, () => ({x:r(), y:r(), v:.4 + r(), s:1 + Math.floor(r() * 3), c:colors[Math.floor(r() * 3)]}))};
});
let driftFrame = 0;
function drawDrift(t) {
  driftFrame = 0; let any = false;
  drifts.forEach(({o, c, spots, bits}) => {
    const q = o.rock.getBoundingClientRect(); if (q.bottom < 0 || q.top > innerHeight) return; any = true;
    const W = innerWidth, H = c.clientHeight, g = c.getContext('2d'), u = small.matches ? 2 : Math.max(3, Math.round(W / 420)); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } g.clearRect(0, 0, W, H);
    bits.forEach(d => { const y = ((d.y - t * .000022 * d.v) % 1 + 1) % 1; g.globalAlpha = .55 * Math.sin(y * 3.14); g.fillStyle = d.c; g.fillRect(Math.round((d.x + Math.sin(t * .0004 + d.y * 9) * .01) * W), Math.round(y * H), d.s * u, d.s * u); });
    spots.forEach((d, i) => { if (small.matches && i > 5) return; const z = Math.max(1, Math.round(u * d.z)), w = d.m[0].length * z, h = d.m.length * z, x = Math.round(d.x * W - w / 2 - cx * 26 * d.z), y = Math.round(d.y * H - h / 2 + Math.sin(t * .0009 + d.p) * 14 - cy * 14 * d.z); g.globalAlpha = .5; g.fillStyle = d.c; if (d.z1 !== z) { d.z1 = z; const e = d.pic = document.createElement('canvas'), q = e.getContext('2d'); e.width = Math.max(...d.m.map(l => l.length)) * z; e.height = h; q.fillStyle = d.c; d.m.forEach((row, b) => [...row].forEach((ch, a) => { if (ch === '#') q.fillRect(a * z, b * z, z, z); })); } g.drawImage(d.pic, x, y); });
    g.globalAlpha = 1;
  });
  if (any && !still.matches && !document.hidden) driftFrame = requestAnimationFrame(drawDrift);
}

/* ---------- Scene swap: happens while the wall covers the screen ---------- */
const scenes = ['top', ...studios.map(s => s.root)].map($), last = scenes.length - 1;
const hint = document.querySelector('.down');
let intro;
function openIntro() {
  const name = small.matches ? 'introp' : 'intro'; if (intro?.name === name) return;
  const w = buildOpening(name), old = intro; intro = w; $('top').querySelector('.view').append(w.node); w.size();
  old?.close(); const show = () => { w.node.classList.add('on'); old?.node.remove(); wake(); if (still.matches) w.paint(1500); }; if (openingDone) { w.live(); w.ready.then(show); } else { w.film(); show(); }
}
const letterAt = e => { if (active || !intro || !openingDone) return -1; const f = intro.cam.getBoundingClientRect(), x = (e.clientX - f.left) / f.width * 100, y = (e.clientY - f.top) / f.height * 100; return intro.F.letters.findIndex(([a, b, c, d]) => x > a && x < a + c && y > b - 1 && y < b + d + 1); };
['wheel','touchmove'].forEach(k => addEventListener(k, endOpening, {passive:true})); addEventListener('keydown', e => { if (['Escape','ArrowDown','PageDown','End'].includes(e.key)) endOpening(); });
addEventListener('scroll', () => { if (scrollY > 8) endOpening(); }, {passive:true});
$('top').addEventListener('pointermove', e => $('top').classList.toggle('letters', letterAt(e) >= 0));
$('top').addEventListener('click', e => { const i = letterAt(e); if (i >= 0 && !e.target.closest('a,button')) { intro.hit(i); feel.fire('note', i); feel.fire('place'); } });
/* The texts leave before the blocks arrive, and come back only after the blocks have passed, so nothing is ever drawn over them. */
const stage = document.querySelector('.stage'), resume = document.querySelector('.cv'), part = v => Math.max(0, Math.min(1, v)), smooth = v => v * v * (3 - 2 * v);
function clearWay(tops) {
  const H = stage.clientHeight, y = scrollY, on = y > 4;
  const a = 1 - smooth(part((y - 4) / (H * .13))); resume.style.transition = on ? 'none' : ''; resume.style.opacity = on ? a : ''; resume.style.transform = on ? `translateY(${(a - 1) * 40}px)` : '';
  const dusk = smooth(part((y / H - .12) / .55)) * .94; if (dusk !== clearWay.d) { clearWay.d = dusk; $('top').style.setProperty('--dusk', dusk); }
  if (!active || hidden) return; const s = scenes[active], from = s.querySelector('.from'), before = walls[active - 1], next = walls[active]; if (!from || !next) return;
  const leave = part((tops[active] - next.rock.offsetTop - H) / (H * .13)), low = tops[active - 1] + before.rock.offsetHeight + 8 * block(), enter = innerWidth > 820 ? part((H * .5 - low) / (H * .2)) : part((from.offsetTop + 30 - low) / (H * .12)), v = smooth(Math.min(leave, enter));
  if (s.in !== v) { s.in = v; s.style.setProperty('--in', v); s.classList.toggle('away', v < .4); }
}
let warm = openingDone;
function onScroll() {
  let n = 0; const tops = walls.map(o => o.rock.getBoundingClientRect().top);
  tops.forEach((y, i) => { if (y <= 0) n = i + 1; if (y < innerHeight * 1.8 && studios[i] && (i || warm || scrollY > 8)) studios[i].open(); });
  hint.style.opacity = Math.max(0, 1 - scrollY / (innerHeight * .1));
  hidden = n > last; n = Math.min(n, last);
  if (n !== active) { active = n; feel.scape(openingDone && !n); scenes.forEach((s, i) => s.classList.toggle('on', i === n)); if (n) studios[n - 1].cur?.size(); feel.fire('wall'); }
  covered = walls.some((o, i) => tops[i] <= 0 && tops[i] + o.rock.offsetHeight >= stage.clientHeight); if (openingDone && (active || covered)) intro?.rest();
  root.classList.toggle('past', active > 0 || scrollY > 40);
  tint();
  if (last) scenes[last].classList.toggle('on', n === last && !hidden);
  if (!still.matches) walls.forEach(({back}, i) => { const y = tops[i] - innerHeight * .55; if (y < innerHeight && y > -innerHeight) back.style.transform = `translateY(${Math.max(0, Math.min(1, y / innerHeight + .3)) * innerHeight * .12}px)`; });
  // The hanging blocks fade once the solid part has left, so no loose piece stays over the project.
  walls.forEach(({out, b}) => { if (out.parentNode) out.style.opacity = Math.max(0, Math.min(1, 1.6 + (out.getBoundingClientRect().top + 4 * b) / (innerHeight * .12))); });
  clearWay(tops);
  if (!driftFrame) driftFrame = requestAnimationFrame(drawDrift);
  wake();
}
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; } });
function loop(t) {
  frame = 0; const gap = t - lastFrame; lastFrame = t; if (gap < 250) { late += ((gap > 31) - late) * .02; if (!slow && late > .72) slow = 1; } if (slow && (odd ^= 1)) return wake();
  cx += (mx - cx) * .07; cy += (my - cy) * .07; const w = active ? studios[active - 1]?.cur : intro; if (w && (active || w.node.classList.contains('on'))) w.paint(t); wake(); }
function wake() {
  if (hidden || covered) return;
  if (still.matches) { mx = my = cx = cy = 0; (active ? studios[active - 1].cur : intro)?.paint(1500); }
  else if (!frame && !document.hidden) frame = requestAnimationFrame(loop);
}
document.addEventListener('visibilitychange', () => { feel.scape(openingDone && !active && !document.hidden); wake(); if (!driftFrame) drawDrift(performance.now()); });

/* ---------- Full list, strongest first ---------- */
['Item Physics & More Add-On','Vibrant Adventures','Mystical Ocarina','More Enchants','Bosses Rise','More Utilities','Explorer Texture Pack','Better Structures','BiomeCraft','Super Sky Block','Sheikah Legacy','Beautiful Beds Texture Pack','Breath of the Nature','Survival Essentials','Realism Reimagined','Chroma Visuals','Rainbow Wool Harvest','Prision Portable: Magic Prison for Mobs','Crazy Chest','Triforce Texture Pack','Better Fireflys',"Ecko's Hub","Archie's Dinos"].forEach(t => {
  if (t === 'Bosses Rise' && !SHOW_BOSSES_RISE) return;
  const p = find(t), li = el('li'), name = el('div'), dl = (p.tags || []).find(x => /downloads/.test(x)), state = ['In development', 'Coming soon'].includes(p.status) ? p.status : dl;
  const img = pic(`assets/thumbs/${slug(t)}.webp`); img.loading = 'lazy';
  name.append(el('h3', '', t), el('small', '', (p.company || 'Eternal Creations') + (state ? ', ' + state : '')));
  li.append(img, name, el('p', '', (p.role || '').replace('Bug Fixes – Post-production', 'Post-production bug fixes.')));
  const l = (p.links || [])[0]; if (l) { const a = link({label:'See project', href:l.href}); a.setAttribute('aria-label', 'See ' + t); a.className = 'btn'; li.append(a); }
  $('rows').append(li);
  const j = javaOf(t); if (j) { const r = el('li'), n = el('div'), i = pic(`assets/thumbs/${slug(t)}.webp`), a = link({label:'See project', href:j.href}), jt = t.replace(/ Texture Pack$|: Magic.*/, '') + ': Java Edition'; i.loading = 'lazy'; n.append(el('h3', '', jt), el('small', '', p.company)); a.className = 'btn'; a.setAttribute('aria-label', 'See ' + jt); r.append(i, n, el('p', '', 'The same project, made for Minecraft Java.'), a); $('rows').append(r); }
});
$('total').textContent = $('total').dataset.n = $('rows').children.length;
if (!still.matches) document.querySelectorAll('[data-n]').forEach(n => { let t0 = 0; n.textContent = 0; const up = t => { if ($('top').classList.contains('opening')) return setTimeout(() => requestAnimationFrame(up), 90); t0 ||= t + 350; const q = Math.max(0, Math.min(1, (t - t0) / 1100)); n.textContent = Math.round(+n.dataset.n * (1 - (1 - q) ** 3)); if (q < 1) requestAnimationFrame(up); }; requestAnimationFrame(up); });

/* ---------- Start ---------- */
hint.addEventListener('click', e => { e.preventDefault(); scrollTo({top:document.querySelector('.hold.long').offsetTop + innerHeight * .1, behavior:still.matches ? 'instant' : 'smooth'}); });
let lastW = 0, lastT = 0;
function fit() { const T = walls[0].rock.offsetTop; if (innerWidth !== lastW) { lastW = innerWidth; lastT = T; drawWalls(); openIntro(); } else if (T !== lastT) { lastT = T; drawWalls(); } intro.size(); studios.forEach(s => s.cur?.size()); onScroll(); }
addEventListener('resize', fit); addEventListener('scroll', onScroll, {passive:true}); fit();
const LIST = ['all','projects','all-work'];
function toHash(h) { const id = decodeURIComponent(h.slice(1)), n = LIST.includes(id) ? $('list') : $(id); if (n) n.scrollIntoView({behavior:'instant'}); return n; }
document.addEventListener('click', e => { const a = e.target.closest?.('a[href^="#"]'); if (!a || a === hint) return; if (toHash(a.getAttribute('href'))) { e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); onScroll(); } });
addEventListener('hashchange', () => toHash(location.hash));
if (location.hash.length > 1) { toHash(location.hash); let moved = 0; ['wheel','touchstart','keydown'].forEach(k => addEventListener(k, () => moved = 1, {once:true, passive:true})); [document.fonts?.ready, new Promise(r => addEventListener('load', r))].forEach(q => q?.then(() => setTimeout(() => moved || toHash(location.hash), 60))); }
{ const go = () => { if (!warm || studios[0].at === undefined) { warm = true; studios[0].open(); } }, film = intro?.main; if (film && !openingDone) { film.addEventListener('canplaythrough', go, {once:true}); setTimeout(go, 7000); } else (window.requestIdleCallback || setTimeout)(go); }

/* ---------- Downloads: the numbers of assets/data/downloads.json. Without the file, the ones above stay ---------- */
fetch('assets/data/downloads.json', {cache:'no-cache'}).then(r => r.ok ? r.json() : null).then(j => {
  if (!j?.projects) return; const nice = n => (n < 1000 ? n : n < 1e6 ? String(Math.floor(n / 100) / 10) + 'K' : String(Math.floor(n / 1e5) / 10) + 'M') + ' downloads';
  studios[0].items.forEach(it => { const n = j.projects[it.t]?.downloads; if (!(n > 0)) return; const now = nice(n), swap = a => { const i = (a || []).findIndex(x => / downloads$/.test(x)); if (i < 0) return; const old = a[i]; a[i] = now; return old; }, old = swap(it.did); swap(it.p?.tags);
    [...$('rows').children].forEach(r => { if (r.querySelector('h3')?.textContent === it.t) { const m = r.querySelector('small'); m.textContent = m.textContent.replace(/[\d.]+[KM]? downloads/, now); } });
    if (old && old !== now) document.querySelectorAll('#s1 li').forEach(e => { if (!e.children.length && e.textContent === old) e.textContent = now; }); });
  const k = Math.floor((j.total || 0) / 1000), d = $('dl'); if (k > +d.dataset.n) { d.dataset.n = k; if (d.textContent !== '0') d.textContent = k; }
}).catch(() => {});
