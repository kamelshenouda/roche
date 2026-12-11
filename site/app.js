{
const P = window.ROCHE_PROJECTS || [];
const byId = Object.fromEntries(P.map(p => [p.id, p]));
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const wide = () => innerWidth > 900;
const img = (f, small) => `img/${f}${small ? '-s' : ''}.webp`;
const ss = (f, w, sizes) => `srcset="${img(f, true)} ${Math.min(900, w)}w, ${img(f)} ${w}w" sizes="${sizes}" decoding="async"`;
const dims = (p, f) => (p.imgs.find(m => m[0] === f) || [f, 1600, 1100]);
const kind = p => ({ Residential: 'Villa', Retail: 'Retail', 'F&B': 'Restaurant', Fitness: 'Gym', Education: 'School', Automotive: 'Showroom', Hospitality: 'Hospitality', Commercial: 'Commercial' })[p.sector] || p.sector;
const typeLine = p => [p.name.includes('Apartment') ? 'Apartment' : kind(p), p.loc].filter(Boolean).join('  ·  ');

const FEAT = [
  { id: 'ancient-sands', main: 'ancient-sands-4', side: ['ancient-sands-1', 'ancient-sands-10'] },
  { id: 'dina-saad', main: 'dina-saad-10', side: ['dina-saad-4', 'dina-saad-2'] },
  { id: 'merbey', main: 'merbey-4', side: ['merbey-2', 'merbey-3'] },
  { id: 'el-rehab', main: 'el-rehab-7', side: ['el-rehab-4', 'el-rehab-5'] },
  { id: 'big-olivo', main: 'big-olivo-7', side: ['big-olivo-2', 'big-olivo-10'] },
  { id: 'olivo-zamalek', main: 'olivo-zamalek-4', side: ['olivo-zamalek-2', 'olivo-zamalek-3'] }
];
const HS = '(max-width:900px) 300px, 100vw';
/* contact details: fill these in to switch the buttons to WhatsApp */
const CONTACT = { whatsapp: '' };
// Public address of the site, used for share links. Change when the site moves to rochecff.com.
const SITE = 'https://roche.kamelnabil.com';
// A short note from Karim, shown in the leadership section. Leave empty to hide it.
const KARIM_NOTE = '';
// Site photo and finished design taken from the same angle. Add more pairs as they come in.
const COMPARE = { 'palm-hills': [['palm-hills-site-2', 'palm-hills-6', 'The study arch, on site today and as designed']] };
const hit = (name, data) => { try { window.va && window.va('event', { name, data }); } catch (e) {} };
const thumb = f => `img/${f}-t.webp`;
const SLIDES = [
  { kind: 'seam', id: 'palm-hills', raw: 'palm-hills-site-2', f: 'palm-hills-6', dur: 8400, name: 'Palm Hills Villa', loc: 'On site now · the finish we’re building' },
  { kind: 'film', dur: 7600, name: 'The film', loc: 'One of our villas, after dark' },
  { kind: 'img', id: 'ancient-sands', f: 'ancient-sands-4', dur: 6500 },
  { kind: 'img', id: 'merbey', f: 'merbey-4', dur: 6500 },
  { kind: 'img', id: 'el-rehab', f: 'el-rehab-7', dur: 6500 },
  { kind: 'img', id: 'dina-saad', f: 'dina-saad-10', dur: 6500 }
];
const GROUPS = [
  { k: 'home', chip: 'home', tab: 'Homes', s: ['Residential'], pv: ['ancient-sands', 'ancient-sands-8'] },
  { k: 'fnb', chip: 'restaurant', tab: 'Restaurants & cafés', s: ['F&B'], pv: ['big-olivo', 'big-olivo-7'] },
  { k: 'shop', chip: 'shop', tab: 'Shops & showrooms', s: ['Retail', 'Automotive'], pv: ['dina-saad', 'dina-saad-11'] },
  { k: 'gym', chip: 'gym or school', tab: 'Gyms & schools', s: ['Fitness', 'Education'], pv: ['elevate', 'elevate-7'] },
  { k: 'biz', chip: 'hotel or office', tab: 'Hospitality & commercial', s: ['Hospitality', 'Commercial'], pv: ['iguall', 'iguall-1'] }
];
const inGroup = (p, k) => k === 'All' || (GROUPS.find(g => g.k === k) || { s: [] }).s.includes(p.sector);
/* rooms: photo positions in each project's image list */
const CH = {
  'ancient-sands': [['Living', [3, 5, 10, 0]], ['Kitchen & dining', [7, 1, 6, 9]], ['Bedroom & bath', [8, 11]], ['Details', [2, 4]]],
  'el-rehab': [['Garden & pool', [1, 2, 3]], ['Dining', [4, 5]], ['Living', [6, 7, 8, 0]], ['Private suite', [9, 10]]],
  'dina-saad': [['Shopfront', [0, 3, 4]], ['Showroom', [9, 1, 7, 8, 10, 11]], ['Displays', [2, 5, 6]]],
  'merbey': [['Dining room', [0, 5, 3, 4, 9]], ['Shopfront & terrace', [1, 10]], ['Details', [8, 2, 7, 6]]],
  'big-olivo': [['Dining room', [0, 4, 3, 1, 6, 10, 2]], ['Kitchen & details', [9, 5, 7, 8]]],
  'elevate': [['Reception', [1, 2]], ['Training floor', [0, 5, 8, 6, 7, 9]], ['Changing rooms', [4, 3, 10]]],
  'music-hub': [['Music rooms', [0, 11, 1, 9, 10, 3]], ['Common areas', [7, 4, 2, 6, 5, 8]]],
  'sodic-villette': [['Living & entrance', [0, 1, 2, 3, 5]], ['Kitchen & dining', [7, 6, 4]], ['Bathrooms', [9, 8]]],
  'palm-hills': [['Living & study', [0, 10, 11, 2]], ['Stairs & hall', [3, 4]], ['Bedrooms', [7, 9, 8]], ['Bathrooms', [1, 5, 6]], ['On site now', [13, 14, 12]]],
  'sodic-june': [['Outdoor', [0, 4, 1]], ['Living & kitchen', [7, 3, 6]], ['Stairs & hall', [2, 5, 12]], ['Bedrooms', [9, 10, 11, 13, 8]]],
  'madinaty': [['Living', [0, 1, 7]], ['Kitchen & dining', [5, 6, 2]], ['Details', [3, 4]]],
  'olivo-zamalek': [['Bar & dining', [0, 3, 4, 5]], ['Entrance', [1, 2]]],
  'sodic-villette-2': [['Hallways', [0, 1, 2, 5]], ['Bedroom', [3, 4]]]
};
/* map: areas with real project locations */
const AREAS = [
  { k: 'new-cairo', n: 'New Cairo', lon: 31.47, lat: 30.03, ids: ['palm-hills', 'el-rehab', 'sodic-villette', 'sodic-villette-2', 'dina-saad', 'merbey', 'big-olivo', 'elevate', 'el-shazly'], cairo: true, lp: [0, 40, 'middle'] },
  { k: 'madinaty', n: 'Madinaty', lon: 31.64, lat: 30.1, ids: ['madinaty'], cairo: true, lp: [0, -16, 'middle'] },
  { k: 'zamalek', n: 'Zamalek', lon: 31.222, lat: 30.064, ids: ['olivo-zamalek'], cairo: true, lp: [-13, -5, 'end'] },
  { k: 'dokki', n: 'Dokki', lon: 31.205, lat: 30.036, ids: ['music-hub'], cairo: true, lp: [-13, 13, 'end'] },
  { k: 'north-coast', n: 'North Coast', lon: 27.9, lat: 31.22, ids: ['sodic-june'] },
  { k: 'el-gouna', n: 'El Gouna', lon: 33.68, lat: 27.39, ids: ['ancient-sands'] }
];

/* ---------- intro ---------- */
const intro = $('#intro');
let seen = false; try { seen = sessionStorage.getItem('roche-intro') === '1'; } catch (e) {}
function ready() { document.body.classList.remove('is-loading'); document.body.classList.add('is-ready'); document.dispatchEvent(new Event('roche:ready')); }
if (reduce || seen) { intro.classList.add('is-gone'); ready(); }
else {
  setTimeout(() => { intro.classList.add('is-done'); ready(); try { sessionStorage.setItem('roche-intro', '1'); } catch (e) {} }, 1350);
  setTimeout(() => intro.classList.add('is-gone'), 2400);
}

/* ---------- nav + menu ---------- */
const nav = $('#nav'), menu = $('#menu'), menuBtn = $('#menuBtn');
$('#menuCount').textContent = P.length;
$('#menuFeatured').innerHTML = FEAT.map(f => `<li><button type="button" data-open="${f.id}">${esc(byId[f.id].name)}</button></li>`).join('');
function setMenu(open) {
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.querySelector('.nav__menu-label').textContent = open ? 'Close' : 'Menu';
  if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('is-open')); }
  else { menu.classList.remove('is-open'); setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, reduce ? 0 : 700); }
  nav.classList.toggle('is-menu', open);
  document.body.classList.toggle('is-locked', open);
}
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); const b = e.target.closest('[data-open]'); if (b) { setMenu(false); openProject(b.dataset.open); } });
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false); });

/* ---------- hero: raw site to finish, the film, then the work ---------- */
const slidesEl = $('#slides'), bars = $('#bars');
const HD = new Set(['palm-hills-site-2', 'palm-hills-6']);
const slideImg = (f, d, i) => { const set = HD.has(f) ? `srcset="${img(f, true)} 900w, img/${f}-hd.webp 1920w" sizes="${HS}" decoding="async"` : ss(f, d[1], HS); return `<img ${i ? 'data-' : ''}src="${img(f)}" ${i ? set.replace('srcset=', 'data-srcset=') : set} alt="" width="${d[1]}" height="${d[2]}" ${i ? '' : 'fetchpriority="high"'}>`; };
slidesEl.innerHTML = SLIDES.map((s, i) => {
  if (s.kind === 'seam') { const p = byId[s.id]; return `<figure class="hs-seam" aria-label="${esc(p.name)}: from raw site to the finished room">${slideImg(s.raw, dims(p, s.raw), i).replace('<img ', '<img class="hs-raw" ')}<div class="hs-done">${slideImg(s.f, dims(p, s.f), i)}</div><div class="hs-sweep" aria-hidden="true"><i></i><b><svg viewBox="0 0 24 24" width="20" height="20"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></b></div></figure>`; }
  if (s.kind === 'film') return `<figure class="hs-film"><video muted playsinline preload="none" poster="img/hero-loop${innerWidth < 900 ? '-s' : ''}.webp" data-src="video/hero-loop.mp4" aria-label="A Roche villa after dark: lounge, pool and garden"></video></figure>`;
  const p = byId[s.id]; return `<figure>${slideImg(s.f, dims(p, s.f), i).replace('alt=""', `alt="${esc(p.name)}"`)}</figure>`;
}).join('');
bars.innerHTML = SLIDES.map((s, i) => `<button type="button" style="--d:${s.dur}ms" aria-label="Show ${esc(s.name || byId[s.id].name)}"><i></i></button>`).join('');
const heroVid = $('.hs-film video'), heroEl = $('.hero');
let slide = -1, timer = null, heroOn = false;
function loadSlide(k) {
  const f = slidesEl.children[k]; if (!f) return;
  f.querySelectorAll('img[data-src]').forEach(im => { im.srcset = im.dataset.srcset; im.src = im.dataset.src; delete im.dataset.src; delete im.dataset.srcset; });
  const v = f.querySelector('video[data-src]'); if (v && !reduce) { v.src = v.dataset.src; v.preload = 'auto'; delete v.dataset.src; }
}
function showSlide(n) {
  const figs = [...slidesEl.children], bs = [...bars.children], prev = slide;
  slide = (n + SLIDES.length) % SLIDES.length;
  const s = SLIDES[slide];
  loadSlide(slide); const nx = (slide + 1) % SLIDES.length; setTimeout(() => loadSlide(nx), 1800);
  figs.forEach((f, i) => f.classList.toggle('on', i === slide));
  const sf = figs[slide];
  heroEl.classList.remove('seam-run');
  if (s.kind === 'seam') { sf.classList.remove('run'); void sf.offsetWidth; sf.classList.add('run'); heroEl.classList.add('seam-run'); }
  if (s.kind === 'film' && !reduce) { try { heroVid.currentTime = 0; } catch (e) {} heroVid.play().catch(() => {}); }
  if (prev >= 0 && SLIDES[prev].kind === 'film' && s.kind !== 'film') setTimeout(() => { if (SLIDES[slide].kind !== 'film') heroVid.pause(); }, 1500);
  bs.forEach((b, i) => { b.classList.remove('on', 'done'); if (i < slide) b.classList.add('done'); });
  void bs[slide].offsetWidth; bs[slide].classList.add('on');
  const p = s.id ? byId[s.id] : null;
  $('#slideName').textContent = s.name || p.name; $('#slideLoc').textContent = s.loc || p.loc;
  clearTimeout(timer); if (!reduce) timer = setTimeout(() => showSlide(slide + 1), s.dur);
}
function heroStart() { if (heroOn) return; heroOn = true; showSlide(0); }
if (document.body.classList.contains('is-ready')) heroStart(); else document.addEventListener('roche:ready', heroStart, { once: true });
bars.addEventListener('click', e => { const b = e.target.closest('button'); if (b) showSlide([...bars.children].indexOf(b)); });
$('#slideCap').addEventListener('click', e => {
  e.preventDefault(); const s = SLIDES[slide];
  if (s.kind === 'film') { $('#film').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); return; }
  const fig = slidesEl.children[slide], im = s.kind === 'seam' ? fig.querySelector('.hs-done img') : fig.querySelector('img');
  openProject(s.id, null, { el: im, f: s.f });
});
document.addEventListener('visibilitychange', () => { if (!heroOn) return; if (document.hidden) { clearTimeout(timer); heroVid.pause(); } else showSlide(slide); });

/* ---------- "I'm planning a…" ---------- */
$('#planChips').innerHTML = GROUPS.filter(g => P.some(p => inGroup(p, g.k))).map(g => `<button type="button" data-g="${g.k}">${esc(g.chip)}</button>`).join('');
$('#planChips').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) showGroup(b.dataset.g); });
{
  slidesEl.insertAdjacentHTML('beforeend', '<figure class="hs-pv" aria-hidden="true"><img alt=""></figure>');
  const pv = $('.hs-pv'), pvImg = pv.firstElementChild; let pvOn = false, pvT = 0;
  if (fine) $('#plan').addEventListener('pointerenter', () => GROUPS.forEach(g => { if (g.pv) { const i = new Image(); i.src = img(g.pv[1], true); } }), { once: true });
  const cap = () => { const s = SLIDES[slide]; const p = s.id ? byId[s.id] : null; $('#slideName').textContent = s.name || p.name; $('#slideLoc').textContent = s.loc || p.loc; $('#slideCap small').textContent = 'Featured project'; };
  function preview(k) {
    const g = GROUPS.find(x => x.k === k); if (!g || !g.pv) return;
    clearTimeout(pvT); clearTimeout(timer); pvOn = true;
    const d = dims(byId[g.pv[0]], g.pv[1]);
    pvImg.srcset = `${img(g.pv[1], true)} 900w, ${img(g.pv[1])} ${d[1]}w`; pvImg.sizes = '100vw'; pvImg.src = img(g.pv[1]);
    pv.classList.add('on'); heroEl.classList.add('is-pv');
    const ps = P.filter(p => inGroup(p, k));
    $('#slideCap small').textContent = `${g.tab} · ${ps.length} project${ps.length > 1 ? 's' : ''}`;
    $('#slideName').textContent = byId[g.pv[0]].name; $('#slideLoc').textContent = ps.slice(0, 3).map(p => p.name).join(', ') + (ps.length > 3 ? '…' : '');
    $$('#planChips button').forEach(b => b.classList.toggle('is-hot', b.dataset.g === k));
  }
  function unpreview() { pvT = setTimeout(() => { if (!pvOn) return; pvOn = false; pv.classList.remove('on'); heroEl.classList.remove('is-pv'); $$('#planChips button').forEach(b => b.classList.remove('is-hot')); cap(); if (heroOn && !reduce) { clearTimeout(timer); timer = setTimeout(() => showSlide(slide + 1), 3200); } }, 120); }
  if (fine) {
    $('#planChips').addEventListener('mouseover', e => { const b = e.target.closest('[data-g]'); if (b) preview(b.dataset.g); });
    $('#planChips').addEventListener('mouseleave', unpreview);
  }
}

/* ---------- featured spreads ---------- */
function spreads0() { return document.getElementById('featured'); }
const track = $('#track');
track.insertAdjacentHTML('beforeend', FEAT.map(f => {
  const p = byId[f.id], m = dims(p, f.main);
  return `<article class="spread"><div class="sp">
    <button type="button" class="sp__main" data-open="${p.id}" data-f="${f.main}" aria-label="Open ${esc(p.name)}"><img loading="lazy" src="${img(f.main)}" ${ss(f.main, m[1], '(max-width:900px) 100vw, 62vw')} alt="" width="${m[1]}" height="${m[2]}">
      <span class="sp__block"><b>${esc(p.name.replace(/ (Villa|Jewellery)$/, ''))}</b><span>${esc(typeLine(p))}</span></span></button>
    <div class="sp__side">
      ${f.side.map(s => { const d = dims(p, s); return `<figure><img loading="lazy" src="${img(s)}" ${ss(s, d[1], '(max-width:900px) 50vw, 26vw')} alt="${esc(p.name)} detail" width="${d[1]}" height="${d[2]}"></figure>`; }).join('')}
      <div class="sp__meta"><p>${esc(p.scope.join(' · '))}</p><button type="button" class="link-arrow" data-open="${p.id}">View <i>→</i></button></div>
    </div></div></article>`;
}).join('') + `<div class="spread spread--end"><h2 class="display">And <span class="outline">${P.length - FEAT.length} more</span> projects.</h2><a class="link-arrow" href="#projects">See all projects <i>→</i></a></div>`);
new IntersectionObserver((es, ob) => { if (es.some(e => e.isIntersecting)) { track.querySelectorAll('img[loading="lazy"]').forEach(i => i.loading = 'eager'); ob.disconnect(); } }, { rootMargin: '200% 0px' }).observe(spreads0());
track.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (!b) return; const m = b.classList.contains('sp__main') ? b : b.closest('.sp').querySelector('.sp__main'); openProject(b.dataset.open, null, { el: m.querySelector('img'), f: m.dataset.cur || m.dataset.f }); });
/* ---------- flip through a project's photos before opening it ---------- */
const flipSet = (p, first) => [first, ...p.imgs.filter(m => m[0] !== first && m[1] >= 880 && m[1] >= m[2] * 1.05).map(m => m[0])].slice(0, 8);
function wireFlip(btn) {
  const p = byId[btn.dataset.open], im = btn.querySelector('img'), set = flipSet(p, btn.dataset.f);
  if (set.length < 2) return;
  btn.insertAdjacentHTML('beforeend', `<span class="flip" aria-hidden="true">${set.map(() => '<i></i>').join('')}</span>`);
  const ticks = [...btn.querySelector('.flip').children], orig = { src: im.getAttribute('src'), srcset: im.getAttribute('srcset') };
  let k = 0, warmed = false, k0 = 0, x0 = 0, y0 = 0, dragging = false, moved = false;
  const warm = () => { if (warmed) return; warmed = true; set.slice(1).forEach(f => { const i = new Image(); i.src = img(f, true); }); };
  const show = n => {
    n = (n + set.length) % set.length; if (n === k) return; k = n;
    if (n === 0) { im.setAttribute('srcset', orig.srcset); im.src = orig.src; } else { im.removeAttribute('srcset'); im.src = img(set[n], true); }
    btn.dataset.cur = set[n]; ticks.forEach((t, i) => t.classList.toggle('on', i === n));
  };
  ticks[0].classList.add('on'); btn.dataset.cur = set[0];
  btn.addEventListener('pointerenter', e => { warm(); if (e.pointerType === 'mouse') btn.classList.add('is-flip'); });
  btn.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse') { const r = btn.getBoundingClientRect(); show(Math.min(set.length - 1, Math.floor((e.clientX - r.left) / r.width * set.length))); return; }
    if (!dragging) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    if (!moved && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) { moved = true; btn.classList.add('is-flip'); }
    if (moved) show(k0 + Math.round(-dx / 42));
  });
  btn.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { btn.classList.remove('is-flip'); show(0); } });
  btn.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; warm(); dragging = true; moved = false; x0 = e.clientX; y0 = e.clientY; k0 = k; });
  ['pointerup', 'pointercancel'].forEach(t => btn.addEventListener(t, () => { dragging = false; setTimeout(() => btn.classList.remove('is-flip'), 900); }));
  btn.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopImmediatePropagation(); moved = false; } }, true);
}
$$('.sp__main').forEach(wireFlip);
if (!fine && !reduce) {
  let hinted = false; try { hinted = sessionStorage.getItem('roche-flip') === '1'; } catch (e) {}
  if (!hinted) {
    const ob = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting || hinted) return; hinted = true; ob.disconnect(); try { sessionStorage.setItem('roche-flip', '1'); } catch (e) {}
      const btn = en.target, ev = (x, t) => btn.dispatchEvent(new PointerEvent(t, { pointerType: 'touch', clientX: x, clientY: 10, bubbles: true }));
      btn.insertAdjacentHTML('beforeend', '<span class="flip-hint">Swipe sideways to preview</span>');
      btn.classList.add('is-hint');
      let x = 300; ev(x, 'pointerdown');
      const steps = [1, 2, 3, 2, 1, 0]; steps.forEach((k, i) => setTimeout(() => { ev(300 - k * 43, 'pointermove'); if (i === steps.length - 1) { ev(300, 'pointerup'); btn.dispatchEvent(new MouseEvent('click', { bubbles: true })); setTimeout(() => { btn.classList.remove('is-hint'); btn.querySelector('.flip-hint')?.remove(); }, 1600); } }, 600 + i * 520));
    }), { threshold: .7 });
    $$('.sp__main').forEach(b => { if (b.querySelector('.flip')) ob.observe(b); });
  }
}

const spreads = spreads0(), sbar = $('#spreadBar');
let trackW = 0;
function sizeSpreads() {
  if (wide() && !reduce) { trackW = track.scrollWidth - innerWidth; spreads.style.height = (trackW + innerHeight) + 'px'; }
  else { trackW = 0; spreads.style.height = ''; track.style.transform = ''; }
}

/* ---------- seam ---------- */
const seam = $('#approach'), done = $('#seamDone'), handle = $('#seamHandle'), stages = $$('#stages li'), frameEl = $('#seamFrame');
let manual = null;
function setSeam(v) {
  v = clamp(v);
  done.style.clipPath = `inset(0 0 0 ${(1 - v) * 100}%)`;
  handle.style.left = `${(1 - v) * 100}%`;
  handle.setAttribute('aria-valuenow', Math.round(v * 100));
  let k = 0; stages.forEach((li, i) => { if (v >= +li.dataset.at - .001) k = i; });
  stages.forEach((li, i) => li.classList.toggle('on', i === k));
}
const fromX = x => { const r = frameEl.getBoundingClientRect(); return 1 - (x - r.left) / r.width; };
let drag = false;
handle.addEventListener('pointerdown', e => { drag = true; try { handle.setPointerCapture(e.pointerId); } catch (_) {} });
handle.addEventListener('pointermove', e => { if (drag) { manual = fromX(e.clientX); setSeam(manual); } });
['pointerup', 'pointercancel'].forEach(t => handle.addEventListener(t, () => drag = false));
frameEl.addEventListener('click', e => { if (handle.contains(e.target)) return; manual = fromX(e.clientX); setSeam(manual); });
handle.addEventListener('keydown', e => {
  const cur = +handle.getAttribute('aria-valuenow') / 100, d = { ArrowLeft: .1, ArrowRight: -.1 }[e.key];
  if (e.key === 'Home' || e.key === 'End' || d !== undefined) { e.preventDefault(); manual = e.key === 'Home' ? 1 : e.key === 'End' ? 0 : clamp(cur + d); setSeam(manual); }
});
setSeam(reduce ? .5 : 0);

/* ---------- scroll loop ---------- */
const hero = $('.hero'), title = $('.hero__title'), pics = $$('[data-par]');
/* ---------- film ---------- */
const film = $('#film'), fFrame = $('#filmFrame'), fVid = $('#filmVid'), fBtn = $('#filmToggle');
const mobile = matchMedia('(max-width:900px)');
let fUser = reduce ? 'paused' : null, fLoaded = false;
function filmLoad() { if (fLoaded) return; fLoaded = true; fVid.src = mobile.matches ? 'video/film-sound-720.mp4' : 'video/film-sound.mp4'; fVid.preload = 'auto'; }
function filmUI() { const p = fVid.paused; fBtn.setAttribute('aria-pressed', String(p)); fBtn.querySelector('.film__lbl').textContent = p ? 'Play film' : 'Pause film'; }
fBtn.addEventListener('click', () => { filmLoad(); if (fVid.paused) { fUser = null; fVid.play().catch(() => {}); } else { fUser = 'paused'; fVid.pause(); } });
fVid.addEventListener('play', filmUI); fVid.addEventListener('pause', filmUI);
new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { filmLoad(); if (!fUser) fVid.play().catch(() => {}); }
  else if (!fVid.paused) fVid.pause();
}), { rootMargin: '200px 0px', threshold: 0 }).observe(film);
new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { fVid.poster = fVid.dataset.poster.replace('.webp', mobile.matches ? '-s.webp' : '.webp'); o.disconnect(); } }, { rootMargin: '1400px 0px' }).observe(film);
filmUI();
const fSnd = $('#filmSound');
function sndUI() { const on = !fVid.muted; fSnd.setAttribute('aria-pressed', String(on)); fSnd.querySelector('.film__slbl').textContent = on ? 'Sound off' : 'Sound on'; }
fSnd.addEventListener('click', () => { filmLoad(); fVid.muted = !fVid.muted; if (!fVid.muted && fVid.paused) { fUser = null; fVid.play().catch(() => {}); } sndUI(); });
fVid.addEventListener('volumechange', sndUI); sndUI();
$('#filmFull').addEventListener('click', () => {
  filmLoad(); fUser = null; fVid.muted = false; fVid.currentTime = 0; fVid.play().catch(() => {});
  if (fVid.requestFullscreen) fVid.requestFullscreen().then(() => { try { screen.orientation.lock('landscape').catch(() => {}); } catch (e) {} }).catch(() => {});
  else if (fVid.webkitEnterFullscreen) fVid.webkitEnterFullscreen();
});
const fsOff = () => { if (!document.fullscreenElement) { fVid.muted = true; try { screen.orientation.unlock(); } catch (e) {} } };
document.addEventListener('fullscreenchange', fsOff);
fVid.addEventListener('webkitendfullscreen', () => { fVid.muted = true; fVid.play().catch(() => {}); });
function setFilm(vh) {
  if (mobile.matches) return;
  const r = film.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
  const span = film.offsetHeight - vh; const p = span > 0 ? clamp(-r.top / span) : 1;
  const k = clamp((p + .15) / .7), e = 1 - Math.pow(1 - k, 3);
  fFrame.style.setProperty('--fi-y', (14 * (1 - e)) + '%'); fFrame.style.setProperty('--fi-x', (16 * (1 - e)) + '%'); fFrame.style.setProperty('--fi-r', (4 * (1 - e)) + 'px');
  fFrame.style.setProperty('--fs', (1.12 - .12 * e).toFixed(4));
  film.style.setProperty('--fo', clamp((k - .55) / .35).toFixed(3));
}

let ticking = false;
function frame() {
  ticking = false;
  const vh = innerHeight;
  nav.classList.toggle('is-solid', scrollY > vh * .85 && !menu.classList.contains('is-open'));
  if (reduce) return;
  const hp = clamp(scrollY / vh);
  slidesEl.style.transform = `translate3d(0,${hp * 18}vh,0)`;
  title.style.transform = `translate3d(0,${hp * -12}vh,0)`;
  pics.forEach(el => { const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return; const c = (r.top + r.height / 2 - vh / 2) / vh; el.firstElementChild.style.transform = `translate3d(0,${c * +el.dataset.par * 100 - 8}%,0)`; });
  if (trackW) { const r = spreads.getBoundingClientRect(); const p = clamp(-r.top / trackW); track.style.transform = `translate3d(${-p * trackW}px,0,0)`; sbar.style.transform = `scaleX(${p})`; }
  setFilm(vh);
  if (manual === null) { const r = seam.getBoundingClientRect(), span = seam.offsetHeight - vh; setSeam(span > 0 ? clamp((-r.top / span - .1) / .78) : 0); }
}
const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
addEventListener('scroll', () => { manual = null; req(); }, { passive: true });
addEventListener('resize', () => { sizeSpreads(); req(); });
addEventListener('load', () => { sizeSpreads(); req(); });
sizeSpreads(); req();

/* ---------- services panels ---------- */
const panels = $$('.panel');
function openPanel(n) { panels.forEach((p, i) => { const on = i === n; p.classList.toggle('is-open', on); p.querySelector('.panel__tab').setAttribute('aria-expanded', String(on)); }); }
let hoverT = 0;
panels.forEach((p, i) => {
  p.querySelector('.panel__tab').addEventListener('click', () => { openPanel(i); p.querySelector('.panel__link').focus({ preventScroll: true }); });
  if (fine) { p.addEventListener('mouseenter', () => { clearTimeout(hoverT); hoverT = setTimeout(() => openPanel(i), 140); }); p.addEventListener('mouseleave', () => clearTimeout(hoverT)); }
});
$('#panels').addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (!b) return; const im = b.closest('.panel').querySelector('img'); openProject(b.dataset.open, null, { el: im, f: (im.getAttribute('src') || '').replace(/^img\/|(-s)?\.webp$/g, '') }); });
/* autoplay: walk through the three services while the section is on screen, until the visitor takes over */
{
  const box = $('#panels'), DWELL = 5200;
  panels.forEach(p => p.insertAdjacentHTML('beforeend', '<span class="panel__bar" aria-hidden="true"><i></i></span>'));
  const bars = panels.map(p => $('.panel__bar i', p));
  let on = !reduce, vis = false, over = false, t = 0, last = 0, raf = 0, shown = panels.findIndex(p => p.classList.contains('is-open'));
  const paint = () => bars.forEach((b, i) => b.style.transform = `scaleX(${i === shown ? t / DWELL : 0})`);
  const tick = now => {
    raf = 0; if (!on || !vis) return;
    const cur = panels.findIndex(p => p.classList.contains('is-open'));
    if (cur !== shown) { shown = cur; t = 0; }
    if (!over && !document.hidden) t += Math.min(80, now - (last || now));
    last = now;
    if (t >= DWELL) { t = 0; shown = (shown + 1) % panels.length; openPanel(shown); }
    paint(); raf = requestAnimationFrame(tick);
  };
  const stop = () => { if (!on) return; on = false; box.classList.remove('is-auto'); cancelAnimationFrame(raf); };
  if (on) {
    box.classList.add('is-auto');
    new IntersectionObserver(([en]) => { vis = en.isIntersecting; last = 0; if (vis && on && !raf) raf = requestAnimationFrame(tick); }, { threshold: .35 }).observe(box);
    if (fine) { let idle = 0; box.addEventListener('mousemove', () => { over = true; clearTimeout(idle); idle = setTimeout(() => over = false, 1800); }); box.addEventListener('mouseleave', () => { clearTimeout(idle); over = false; }); }
    box.addEventListener('click', stop);
    box.addEventListener('keydown', stop);
  }
}
$('#trades').innerHTML = (t => t + t)(['Structure', 'Masonry', 'MEP', 'Facades', 'Basements', 'Pools', 'Landscape', 'Partitions', 'Ceilings', 'Joinery', 'Sound proofing', 'Shopfronts', 'Stone', 'Mosaic', 'Plaster', 'Timber', 'Metalwork', 'Lighting', 'Handover'].map(w => `<span>${w}</span>`).join(''));

/* ---------- reveal + counters ---------- */
$$('.about .kicker,.about .display,.about .lede,.stats,.services__head,.index__head,.trust__names,.lead__text blockquote,.values,.onsite,.contact__grid > *').forEach(el => el.classList.add('rv'));
const io = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return; en.target.classList.add('in'); io.unobserve(en.target);
  en.target.querySelectorAll?.('[data-count]').forEach(dt => {
    const to = +dt.dataset.count, suf = dt.dataset.suffix || ''; if (reduce) return;
    const t0 = performance.now(); const tick = t => { const k = clamp((t - t0) / 1400); dt.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick);
  });
}), { threshold: .15, rootMargin: '0px 0px -8% 0px' });
$$('.rv').forEach(el => io.observe(el));

/* ---------- project index ---------- */
let fSec = 'All', list = P;
function showGroup(k) {
  fSec = k; renderIndex(true);
  $('#projects').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
}
function renderIndex(anim) {
  const tabs = [['All', 'All', P.length], ...GROUPS.map(g => [g.k, g.tab, P.filter(p => inGroup(p, g.k)).length]).filter(t => t[2])];
  $('#tabs').innerHTML = tabs.map(([k, n, c]) => `<button type="button" data-s="${k}" aria-pressed="${k === fSec}">${esc(n)}<sup>${c}</sup></button>`).join('');
  list = P.filter(p => inGroup(p, fSec));
  $('#rows').innerHTML = list.map((p, i) => `<li${anim && !reduce ? ` class="row-in" style="--i:${i}"` : ''}><button type="button" class="row" data-open="${p.id}">
    <span class="row__name">${esc(p.name)}</span><span class="row__c row__c--sec">${esc(p.sector)}</span><span class="row__c">${esc(p.loc || 'Egypt')}</span>
    <span class="row__s ${p.status === 'In progress' ? 'wip' : ''}">${p.status === 'In progress' ? 'On site now' : 'Completed'}</span><span class="row__a" aria-hidden="true">→</span></button></li>`).join('');
}
$('#tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; fSec = b.dataset.s; renderIndex(true); });
renderIndex();
const peek = $('#peek'), peekImg = $('#peekImg');
peek.insertAdjacentHTML('beforeend', '<span class="flip flip--peek"></span>');
const peekTicks = peek.querySelector('.flip');
let peekF = '';
$('#rows').addEventListener('click', e => {
  const b = e.target.closest('[data-open]'); if (!b) return;
  const vis = fine && peek.classList.contains('on') && peekF;
  openProject(b.dataset.open, list, vis ? { el: peekImg, f: peekF } : null);
});
if (fine) {
  let mx = 0, my = 0, x = 0, y = 0, raf = 0, rowId = '';
  const loop = () => { x += (mx - x) * .18; y += (my - y) * .18; peek.style.left = x + 'px'; peek.style.top = y + 'px'; raf = Math.abs(mx - x) + Math.abs(my - y) > .5 ? requestAnimationFrame(loop) : 0; };
  $('#rows').addEventListener('pointermove', e => {
    mx = e.clientX + 170; my = e.clientY; if (!raf) raf = requestAnimationFrame(loop);
    const r = e.target.closest('.row'); if (!r) return;
    const p = byId[r.dataset.open], set = flipSet(p, p.imgs[0][0]), rr = r.getBoundingClientRect();
    const k = Math.min(set.length - 1, Math.max(0, Math.floor((e.clientX - rr.left) / rr.width * set.length)));
    if (rowId !== p.id) { rowId = p.id; peekTicks.innerHTML = set.map(() => '<i></i>').join(''); set.forEach(f => { const i = new Image(); i.src = img(f, true); }); }
    [...peekTicks.children].forEach((t, i) => t.classList.toggle('on', i === k));
    const src = img(set[k], true); peekF = set[k]; if (!peekImg.src.endsWith(src)) peekImg.src = src; peek.classList.add('on');
  });
  $('#rows').addEventListener('pointerleave', () => { peek.classList.remove('on'); peekF = ''; });
}

/* ---------- where we build ---------- */
{
  const k = 52, LON0 = 24.4, LAT0 = 31.95, CX = Math.cos(27 * Math.PI / 180);
  const X = lon => ((lon - LON0) * CX * k).toFixed(1), Y = lat => ((LAT0 - lat) * k).toFixed(1);
  const path = pts => pts.map(([lo, la], i) => `${i ? 'L' : 'M'}${X(lo)} ${Y(la)}`).join('');
  const EG = [[25.15, 31.65], [25.9, 31.6], [27.25, 31.38], [28.0, 31.1], [28.95, 30.85], [29.9, 31.2], [30.35, 31.45], [31.0, 31.6], [31.83, 31.52], [32.3, 31.27], [32.6, 31.08], [33.1, 31.12], [33.8, 31.13], [34.22, 31.32], [34.9, 29.5], [34.65, 28.7], [34.45, 28.1], [34.25, 27.73], [33.75, 28.25], [33.2, 28.75], [32.9, 29.4], [32.57, 29.95], [32.4, 29.6], [32.65, 29.1], [33.08, 28.35], [33.6, 27.6], [33.83, 27.2], [34.28, 26.1], [34.9, 25.07], [35.47, 23.95], [35.7, 23.1], [36.9, 22.0], [31.4, 22.0], [25.0, 22.0], [25.0, 30.0], [24.75, 31.3], [25.15, 31.65]];
  const NILE = [[31.4, 22.0], [31.9, 22.6], [32.6, 23.3], [32.85, 23.9], [32.9, 24.1], [32.87, 24.98], [32.64, 25.69], [32.72, 26.16], [32.24, 26.05], [31.7, 26.56], [31.18, 27.18], [30.75, 28.1], [31.1, 29.07], [31.23, 30.05]];
  const R1 = [[31.23, 30.05], [30.95, 30.6], [30.6, 31.0], [30.36, 31.47]], R2 = [[31.23, 30.05], [31.25, 30.6], [31.55, 31.05], [31.83, 31.52]];
  const W = X(37.3), H = Y(21.7);
  /* Greater Cairo, magnified */
  const IC = { x: +X(26.7), y: +Y(25.3), r: 118 }, CL = { lon: 31.38, lat: 30.06 }, ZK = 430;
  const IX = lon => (IC.x + (lon - CL.lon) * CX * ZK).toFixed(1), IY = lat => (IC.y + (CL.lat - lat) * ZK).toFixed(1);
  const inl = AREAS.filter(a => a.cairo), out = AREAS.filter(a => !a.cairo);
  let pinN = 0;
  const pin = (a, x, y, big) => `<g class="pin${big ? ' pin--big' : ''}" data-a="${a.k}" transform="translate(${x} ${y})"><g class="pin__in" style="--pi:${pinN++}"><circle class="pin__ring" r="${big ? 22 : 15}"/><circle class="pin__dot" r="${big ? 13 : 7}"/>${big ? `<text class="pin__n" dy="4.5">${a.ids.length}</text>` : ''}</g></g>`;
  const lbl = (a, x, y, dx, anchor, dy = 4) => `<text class="map__lbl" data-a="${a.k}" x="${(+x + dx).toFixed(1)}" y="${(+y + dy).toFixed(1)}" text-anchor="${anchor}">${esc(a.n)}</text>`;
  const cairoX = X(31.3), cairoY = Y(30.05);
  $('#map').innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Map of Egypt showing where Roche has built">
    <defs><clipPath id="icClip"><circle cx="${IC.x}" cy="${IC.y}" r="${IC.r}"/></clipPath></defs>
    <path class="map__land" pathLength="1" d="${path(EG)}Z"/>
    <path class="map__nile map__nile--main" pathLength="1" d="${path(NILE)}${path(R1)}${path(R2)}"/>
    <text class="map__sea" x="${X(28.6)}" y="${Y(32.35)}">Mediterranean Sea</text>
    <text class="map__sea" x="${X(35.2)}" y="${Y(25.4)}" transform="rotate(52 ${X(35.2)} ${Y(25.4)})">Red Sea</text>
    <line class="map__lead" x1="${cairoX}" y1="${cairoY}" x2="${(IC.x + IC.r * .62).toFixed(1)}" y2="${(IC.y - IC.r * .78).toFixed(1)}"/>
    <circle class="map__focus" cx="${cairoX}" cy="${cairoY}" r="9"/>
    <g class="map__inset"><circle class="map__ic" cx="${IC.x}" cy="${IC.y}" r="${IC.r}"/>
      <g clip-path="url(#icClip)"><path class="map__nile map__nile--in" d="M${IX(31.24)} ${IY(29.7)}L${IX(31.225)} ${IY(29.98)}L${IX(31.226)} ${IY(30.05)}L${IX(31.24)} ${IY(30.12)}L${IX(31.2)} ${IY(30.3)}"/>
      ${inl.map(a => pin(a, IX(a.lon), IY(a.lat), a.ids.length > 2)).join('')}
</g>
      ${inl.map(a => lbl(a, IX(a.lon), IY(a.lat), a.lp[0], a.lp[2], a.lp[1])).join('')}
      <text class="map__ict" x="${IC.x}" y="${IC.y + IC.r + 24}" text-anchor="middle">Greater Cairo</text></g>
    ${out.map(a => pin(a, X(a.lon), Y(a.lat))).join('')}
    ${out.map(a => lbl(a, X(a.lon), Y(a.lat), a.lon > 33 ? -16 : 16, a.lon > 33 ? 'end' : 'start')).join('')}
  </svg>`;
  const mapped = new Set(AREAS.flatMap(a => a.ids)), rest = P.filter(p => !mapped.has(p.id)).map(p => p.id);
  const areas = [...AREAS, ...(rest.length ? [{ k: 'more', n: 'Elsewhere in Egypt', ids: rest }] : [])];
  $('#areas').innerHTML = areas.map(a => `<li><button type="button" data-a="${a.k}" aria-pressed="false"><span>${esc(a.n)}</span><sup>${a.ids.length}</sup></button></li>`).join('');
  const cards = $('#areaCards');
  let curA = '';
  function pick(k) {
    if (k === curA) return; curA = k;
    const a = areas.find(x => x.k === k);
    $$('#areas [data-a]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.a === k)));
    $$('#map [data-a]').forEach(g => g.classList.toggle('on', g.dataset.a === k));
    cards.innerHTML = `<p class="where__cap"><b>${esc(a.n)}</b> · ${a.ids.length} project${a.ids.length > 1 ? 's' : ''}</p><div class="where__row">${a.ids.map((id, i) => { const p = byId[id], c = p.imgs[0]; return `<button type="button" class="acard" data-open="${id}" style="--i:${i}"><span class="acard__img"><img loading="lazy" src="${img(c[0], true)}" alt="" width="${c[1]}" height="${c[2]}"></span><b>${esc(p.name)}</b><small>${p.status === 'In progress' ? 'On site now' : esc(kind(p))}</small></button>`; }).join('')}</div>`;
  }
  $('#areas').addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) pick(b.dataset.a); });
  $('#areas').addEventListener('pointerover', e => { const b = e.target.closest('[data-a]'); if (b && fine) pick(b.dataset.a); });
  $('#map').addEventListener('click', e => { const g = e.target.closest('[data-a]'); if (g) pick(g.dataset.a); });
  cards.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) { const a = areas.find(x => x.k === curA); openProject(b.dataset.open, a.ids.map(id => byId[id]), { el: b.querySelector('img'), f: byId[b.dataset.open].imgs[0][0] }); } });
  pick('new-cairo');
  if (fine) $('#map').addEventListener('mouseover', e => { const g = e.target.closest('[data-a]'); if (g) pick(g.dataset.a); });
  if (!reduce) { const w = $('#where'); w.classList.add('pre'); new IntersectionObserver(([en], ob) => { if (en.isIntersecting) { w.classList.add('in'); ob.disconnect(); } }, { threshold: .25 }).observe(w); }
}

/* ---------- floating "start a project" ---------- */
const fab = $('#fab'), ppAsk = $('#ppAsk');
const wa = text => CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}` : '';
if (CONTACT.whatsapp) { fab.href = wa('Hi Karim, I saw the Roche website and would like to talk about a project.'); fab.target = '_blank'; fab.rel = 'noopener'; fab.querySelector('.fab__lbl').textContent = 'WhatsApp Karim'; }
{
  let contactIn = false;
  new IntersectionObserver(([e]) => { contactIn = e.isIntersecting; fabUI(); }, { threshold: .05 }).observe($('#contact'));
  let lastY = scrollY, hideT = 0, down = false;
  function fabUI() { fab.classList.toggle('on', scrollY > innerHeight * .9 && !contactIn && !down); }
  addEventListener('scroll', () => {
    const dy = scrollY - lastY; lastY = scrollY;
    if (Math.abs(dy) > 4) { down = dy > 0; clearTimeout(hideT); if (down) hideT = setTimeout(() => { down = false; fabUI(); }, 900); }
    fabUI();
  }, { passive: true });
}
const TYPE = { Residential: 'Home', Retail: 'Retail', Automotive: 'Retail', 'F&B': 'F&B', Hospitality: 'Hospitality', Commercial: 'Office', Fitness: 'Fitness', Education: 'Fitness' };
ppAsk.addEventListener('click', e => {
  const p = src[cur]; if (!p) return;
  if (CONTACT.whatsapp) { ppAsk.href = wa(`Hi Karim, I saw ${p.name} on the Roche website. Can we talk about my project?`); ppAsk.target = '_blank'; return; }
  e.preventDefault();
  const f = $('#form'), t = f.querySelector(`input[name="type"][value="${TYPE[p.sector] || 'Development'}"]`); if (t) t.checked = true;
  if (!f.elements.msg.value.trim()) f.elements.msg.value = `I'm interested in work like ${p.name}.`;
  hit('Ask about project', { project: p.id }); gf.go(1);
  closeProject(() => $('#contact').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }));
});

/* ---------- project page ---------- */
const pp = $('#pp'), grid = $('#ppGrid'), chapsEl = $('#ppChaps');
let cur = 0, src = P, lastFocus = null, coverF = '', V = { list: [], names: [], i: 0 };
const PAIRS = [[7, 5], [5, 7], [12], [6, 6], [4, 8], [8, 4], [12]];
function layout(imgs) {
  const out = []; let i = 0, r = 0;
  while (i < imgs.length) {
    let pat = PAIRS[r % PAIRS.length];
    if (pat.length === 1 && imgs[i][1] < imgs[i][2] * 1.2) pat = [6, 6];
    if (pat.length === 2 && i === imgs.length - 1) pat = [12];
    const h = pat.length === 1 ? 5.4 : 5;
    pat.forEach(s => { if (i < imgs.length) out.push({ m: imgs[i++], s, ar: `${s}/${h}` }); });
    r++;
  }
  return out;
}
function chaptersOf(p, cf) {
  const rest = p.imgs.filter(m => m[0] !== cf), def = CH[p.id];
  if (!def) return [{ n: '', imgs: rest }];
  const used = new Set([cf]), out = [];
  def.forEach(([n, idx]) => { const ims = idx.map(i => p.imgs[i]).filter(m => m && !used.has(m[0])); ims.forEach(m => used.add(m[0])); if (ims.length) out.push({ n, imgs: ims }); });
  const left = p.imgs.filter(m => !used.has(m[0])); if (left.length) out.push({ n: 'More', imgs: left });
  return out.length > 1 ? out : [{ n: '', imgs: rest }];
}
function fillProject(p, cf) {
  coverF = cf;
  const cover = p.imgs.find(m => m[0] === cf) || p.imgs[0], nxt = src[(cur + 1) % src.length];
  $('#ppName').textContent = p.name;
  $('#ppType').textContent = typeLine(p);
  const ci = $('#ppCover'); ci.removeAttribute('srcset'); ci.sizes = '100vw'; ci.alt = p.name; ci.width = cover[1]; ci.height = cover[2];
  ci.dataset.srcset = `${img(cover[0], true)} ${Math.min(900, cover[1])}w, ${img(cover[0])} ${cover[1]}w`;
  $('#ppLoc').textContent = p.loc || 'Egypt';
  $('#ppScope').textContent = p.scope.length ? p.scope.join(', ') + '.' : 'Scope to be confirmed.';
  $('#ppFacts').innerHTML = [['Sector', p.sector], ['Status', p.status === 'In progress' ? 'On site now' : 'Completed'], ['Photos', String(p.imgs.length)], p.dev ? [p.dev.startsWith('Developer') ? 'Developer' : 'Community', p.dev.replace(/^Developer: | community$/g, '')] : null].filter(Boolean).map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('');
  $('#ppNote').textContent = p.status === 'In progress' ? 'Work in progress. Images show the approved design we are building, and our site.' : '';
  $('#ppCount').textContent = `${cur + 1} / ${src.length}`;
  const chs = chaptersOf(p, cover[0]);
  V.list = [cover, ...chs.flatMap(c => c.imgs)];
  V.names = [chs.find(c => c.imgs.some(m => m[0] === cover[0]))?.n || (CH[p.id] ? (CH[p.id].find(([, ix]) => ix.some(i => p.imgs[i] && p.imgs[i][0] === cover[0])) || [''])[0] : ''), ...chs.flatMap(c => c.imgs.map(() => c.n))];
  let k = 0;
  grid.innerHTML = chs.map((c, ci2) => (c.n ? `<h3 class="pp__ch" id="pch-${ci2}"><span>${esc(c.n)}</span><small>${c.imgs.length} photo${c.imgs.length > 1 ? 's' : ''}</small></h3>` : '') +
    layout(c.imgs).map(o => { k++; return `<button type="button" class="pp__ph" style="--s:${o.s};--ar:${o.ar}" data-k="${k}" aria-label="Open photo ${k + 1}"><img loading="lazy" src="${img(o.m[0])}" ${ss(o.m[0], o.m[1], `(max-width:900px) 100vw, ${Math.round(o.s / 12 * 100)}vw`)} alt="${esc(p.name)}${c.n ? `, ${esc(c.n.toLowerCase())}` : ''}" width="${o.m[1]}" height="${o.m[2]}"></button>`; }).join('')).join('');
  const named = chs.filter(c => c.n);
  if (named.length > 1) grid.insertAdjacentHTML('afterbegin', `<div class="pp__rooms"><p class="pp__rk">${named.length} spaces in this project</p><div class="pp__rrow">${chs.map((c, i) => `<button type="button" class="room" data-ch="${i}" style="--i:${i}"><span class="room__img"><img loading="lazy" src="${img(c.imgs[0][0], true)}" alt="" width="${c.imgs[0][1]}" height="${c.imgs[0][2]}"></span><b>${esc(c.n)}</b><small>${c.imgs.length} photo${c.imgs.length > 1 ? 's' : ''}</small></button>`).join('')}</div></div>`);
  (COMPARE[p.id] || []).forEach(([raw, done, cap]) => {
    const r = dims(p, raw), d = dims(p, done), html = `<figure class="cmp" style="--ar:${d[1]}/${d[2]}"><div class="cmp__box"><img class="cmp__raw" loading="lazy" src="${img(raw)}" alt="${esc(cap)}: on site"><div class="cmp__done"><img loading="lazy" src="${img(done)}" alt="${esc(cap)}: the design"></div><span class="cmp__tag cmp__tag--l">On site</span><span class="cmp__tag cmp__tag--r">Designed</span><button type="button" class="cmp__h" role="slider" aria-label="Compare site and design" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><i></i><b><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></b></button></div><figcaption>${esc(cap)}. Drag to compare.</figcaption></figure>`;
    const rooms = grid.querySelector('.pp__rooms'); rooms ? rooms.insertAdjacentHTML('afterend', html) : grid.insertAdjacentHTML('afterbegin', html);
  });
  $$('#ppGrid .cmp').forEach(wireCmp);
  chapsEl.hidden = named.length < 2;
  chapsEl.innerHTML = named.length < 2 ? '' : `<div class="pp__chips">${chs.map((c, i) => `<button type="button" data-ch="${i}">${esc(c.n)}<sup>${c.imgs.length}</sup></button>`).join('')}</div>`;
  $('#ppNextImg').src = img(nxt.imgs[0][0], true); $('#ppNextName').textContent = nxt.name;
  vwBuilt = false;
}
/* the photo you tap grows into the project page */
function ghost(rect, url, host) {
  const g = document.createElement('div'); g.className = 'mghost'; g.innerHTML = `<img src="${url}" alt="">`;
  Object.assign(g.style, { left: rect.left + 'px', top: rect.top + 'px', width: rect.width + 'px', height: rect.height + 'px' });
  host.appendChild(g); return g;
}
function fly(g, to, dur = 760) {
  const from = g.getBoundingClientRect();
  const a = g.animate([{ left: from.left + 'px', top: from.top + 'px', width: from.width + 'px', height: from.height + 'px', borderRadius: '6px' },
    { left: to.left + 'px', top: to.top + 'px', width: to.width + 'px', height: to.height + 'px', borderRadius: '0px' }], { duration: dur, easing: 'cubic-bezier(.77,0,.18,1)', fill: 'forwards' });
  return a.finished.catch(() => {});
}
let morphing = false, backTo = null;
function openProject(id, from, origin, opt = {}) {
  if (morphing) return;
  src = from && from.some(p => p.id === id) ? from : P;
  cur = src.findIndex(p => p.id === id); if (cur < 0) return;
  const p = src[cur];
  const om = origin && origin.f && p.imgs.find(m => m[0] === origin.f), good = om && om[1] >= 1100 && om[1] >= om[2] * 1.15;
  const cf = good ? origin.f : p.imgs[0][0];
  const el = origin && origin.el, r = el && el.getBoundingClientRect();
  const canMorph = !reduce && el && r && r.width > 40 && r.bottom > 0 && r.top < innerHeight;
  const url = canMorph ? (el.currentSrc || el.src) : '';
  const wasOpen = pp.open, ci = $('#ppCover');
  backTo = canMorph ? el : null;
  if (canMorph) { pp.classList.add('m-on'); if (wasOpen) pp.classList.add('m-keep'); }
  fillProject(p, cf);
  const same = canMorph && good;
  ci.src = same ? url : img(cf);
  if (!same) ci.srcset = ci.dataset.srcset;
  if (!wasOpen) { lastFocus = document.activeElement; pp.showModal(); document.body.classList.add('is-locked'); }
  pp.scrollTop = 0; hideViewer(true);
  const h = '#p-' + p.id;
  try { window.va && window.va('pageview', { route: '/work/[project]', path: '/work/' + p.id }); } catch (e) {}
  if (opt.noPush) {} else if (opt.deep) history.replaceState({ deep: 1 }, '', h); else if (!wasOpen) history.pushState({ pp: 1 }, '', h); else history.replaceState(history.state, '', h);
  pp.style.setProperty('--barH', $('.pp__bar').offsetHeight + 'px');
  watchChaps();
  if (!canMorph) { if (!reduce && wasOpen) { pp.classList.remove('is-swap'); void pp.offsetWidth; pp.classList.add('is-swap'); } return; }
  morphing = true;
  const g = ghost(r, url, pp);
  requestAnimationFrame(() => {
    pp.classList.add('m-in');
    fly(g, $('.pp__cover').getBoundingClientRect()).then(() => {
      pp.classList.add('m-done');
      if (same) { ci.srcset = ci.dataset.srcset; requestAnimationFrame(() => { g.remove(); morphing = false; }); }
      else Promise.race([ci.decode().catch(() => {}), new Promise(r => setTimeout(r, 1200))]).then(() => { g.style.transition = 'opacity .5s'; g.style.opacity = '0'; setTimeout(() => { g.remove(); morphing = false; }, 500); });
      setTimeout(() => pp.classList.remove('m-on', 'm-in', 'm-done', 'm-keep'), 1000);
    });
  });
}
function doClose(after) {
  if (!pp.open) { after && after(); return; }
  const fin = () => { pp.classList.remove('is-out'); pp.close(); after && after(); };
  if (reduce) return fin();
  const ci = $('#ppCover'), t = backTo && backTo.isConnected && !after ? backTo.getBoundingClientRect() : null;
  if (t && t.width > 30 && t.bottom > 0 && t.top < innerHeight && pp.scrollTop < innerHeight * .5) {
    const g = ghost(ci.getBoundingClientRect(), ci.currentSrc || ci.src, document.body); g.classList.add('mghost--back');
    pp.classList.add('is-out'); setTimeout(fin, 200);
    fly(g, t, 700).then(() => { g.style.transition = 'opacity .35s'; g.style.opacity = '0'; setTimeout(() => g.remove(), 360); });
    backTo = null; return;
  }
  pp.classList.add('is-out'); setTimeout(fin, 320);
}
function closeProject(after) {
  if (history.state && history.state.pp) { afterClose = after || null; history.back(); }
  else { history.replaceState(null, '', location.pathname + location.search); doClose(after); }
}
let afterClose = null;
const step = d => { const n = src[(cur + d + src.length) % src.length]; openProject(n.id, src); };
$('#ppPrev').onclick = () => step(-1); $('#ppNext').onclick = () => step(1);
$('#ppNextBig').onclick = () => { const n = src[(cur + 1) % src.length]; openProject(n.id, src, { el: $('#ppNextImg'), f: n.imgs[0][0] }); };
$('#ppClose').onclick = () => closeProject();
pp.addEventListener('close', () => { document.body.classList.remove('is-locked'); pp.classList.remove('m-on', 'm-in', 'm-done', 'm-keep', 'is-out'); hideViewer(true); lastFocus?.focus?.({ preventScroll: true }); });
pp.addEventListener('cancel', e => { e.preventDefault(); if (!vw.hidden) closeViewer(); else closeProject(); });
grid.addEventListener('click', e => { const b = e.target.closest('.pp__ph'); if (b) openViewer(+b.dataset.k, b.querySelector('img')); });
$('#ppShare').addEventListener('click', async () => {
  const p = src[cur], url = `${SITE}/work/${p.id}`, btn = $('#ppShare'), lbl = btn.querySelector('span'); hit('Share', { project: p.id });
  if (navigator.share && !fine) { try { await navigator.share({ title: `${p.name} | Roche CFF`, url }); } catch (e) {} return; }
  try { await navigator.clipboard.writeText(url); } catch (e) { const t = document.createElement('textarea'); t.value = url; t.style.cssText = 'position:fixed;opacity:0'; pp.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
  lbl.textContent = 'Link copied';
  btn.classList.add('is-done'); clearTimeout(btn._t); btn._t = setTimeout(() => { lbl.textContent = 'Share'; btn.classList.remove('is-done'); }, 2200);
});
$('#ppCover').addEventListener('click', e => openViewer(0, e.currentTarget));
/* rooms */
let chapIO = null;
function watchChaps() {
  chapIO && chapIO.disconnect(); if (chapsEl.hidden) return;
  const hs = $$('.pp__ch'), bs = $$('#ppChaps button');
  chapIO = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { const i = hs.indexOf(en.target); bs.forEach((b, j) => b.classList.toggle('on', j === i)); const b = bs[i]; if (b) b.parentNode.scrollTo({ left: b.offsetLeft - 20, behavior: 'smooth' }); } }), { root: pp, rootMargin: '-25% 0px -65% 0px' });
  hs.forEach(h => chapIO.observe(h));
}
function jumpCh(e) {
  const b = e.target.closest('[data-ch]'); if (!b) return;
  const h = $('#pch-' + b.dataset.ch); if (!h) return;
  const top = h.getBoundingClientRect().top - pp.getBoundingClientRect().top + pp.scrollTop - $('.pp__bar').offsetHeight - chapsEl.offsetHeight - 8;
  pp.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
}
chapsEl.addEventListener('click', jumpCh);
grid.addEventListener('click', e => { if (e.target.closest('.room')) jumpCh(e); });

/* ---------- photo viewer: swipe, pinch, swipe down to close ---------- */
const vw = $('#vw'), vtrack = $('#vwTrack'), vthumbs = $('#vwThumbs'), vbg = $('#vwBg');
let vwBuilt = false, W = innerWidth, Hh = innerHeight, Z = { s: 1, x: 0, y: 0 }, pendingNext = null;
const N = () => V.list.length + 1;
function vwBuild() {
  const p = src[cur], nxt = src[(cur + 1) % src.length];
  vtrack.innerHTML = V.list.map((m, k) => `<div class="vw__slide"><img data-src="${img(m[0])}" data-srcset="${img(m[0], true)} ${Math.min(900, m[1])}w, ${img(m[0])} ${m[1]}w" sizes="100vw" alt="${esc(p.name)}, photo ${k + 1}" width="${m[1]}" height="${m[2]}" draggable="false"></div>`).join('') +
    `<div class="vw__slide vw__end"><div class="vw__endin"><p class="vw__endk">That was ${esc(p.name)}</p><button type="button" class="vw__next" data-next="${nxt.id}"><span class="vw__nimg"><img src="${img(nxt.imgs[0][0], true)}" alt=""></span><span class="vw__ntxt"><small>Next project</small><b>${esc(nxt.name)}</b><em>${esc(typeLine(nxt))}</em></span><i aria-hidden="true">→</i></button><button type="button" class="vw__again">See ${esc(p.name)} again</button></div></div>`;
  vthumbs.innerHTML = V.list.map((m, k) => `<button type="button" data-k="${k}" aria-label="Photo ${k + 1}"><img src="${thumb(m[0])}" alt="" loading="lazy" draggable="false"></button>`).join('') + `<button type="button" data-k="${V.list.length}" class="vw__tnext" aria-label="Next project">→</button>`;
  vwBuilt = true;
}
const slideEl = i => vtrack.children[i], slideImg2 = i => slideEl(i)?.querySelector('img');
function loadV(i) { const im = slideImg2(i); if (im && im.dataset.src) { im.src = im.dataset.src; im.srcset = im.dataset.srcset; delete im.dataset.src; } }
function placeTrack(dx = 0, anim = true) { vtrack.style.transition = anim ? 'transform .5s cubic-bezier(.2,.8,.2,1)' : 'none'; vtrack.style.transform = `translate3d(${-V.i * W + dx}px,0,0)`; }
function resetZ(anim) { if (Z.s !== 1 || Z.x || Z.y) { Z = { s: 1, x: 0, y: 0 }; applyZ(anim); } }
function applyZ(anim) { const im = slideImg2(V.i); if (!im) return; im.style.transition = anim ? 'transform .4s cubic-bezier(.2,.8,.2,1)' : 'none'; im.style.transform = `translate3d(${Z.x}px,${Z.y}px,0) scale(${Z.s})`; vw.classList.toggle('vw--zoom', Z.s > 1.01); }
function boundsZ() { const m = V.list[V.i]; if (!m) return { mx: 0, my: 0 }; const c = containRect(m), w = c.width * Z.s, h = c.height * Z.s; return { mx: Math.max(0, (w - W) / 2), my: Math.max(0, (h - Hh) / 2) }; }
function clampZ() { const b = boundsZ(); Z.x = clamp(Z.x, -b.mx, b.mx); Z.y = clamp(Z.y, -b.my, b.my); }
function go(i, anim = true) {
  const prev = V.i; V.i = clamp(i, 0, N() - 1);
  if (prev !== V.i) { const pim = slideImg2(prev); if (pim) { pim.style.transform = ''; } Z = { s: 1, x: 0, y: 0 }; vw.classList.remove('vw--zoom'); }
  [V.i, V.i + 1, V.i - 1, V.i + 2].forEach(loadV);
  placeTrack(0, anim && !reduce);
  const end = V.i >= V.list.length;
  $('#vwCount').textContent = end ? 'Up next' : `${V.i + 1} / ${V.list.length}`;
  $('#vwChap').textContent = end ? '' : (V.names[V.i] || '');
  vw.classList.toggle('vw--end', end);
  const nm = end ? '' : (V.names[V.i] || ''), toast = $('#vwToast');
  if (anim && nm && nm !== V.lastName && prev !== V.i) { toast.textContent = nm; toast.classList.remove('on'); void toast.offsetWidth; toast.classList.add('on'); }
  V.lastName = nm;
  $('#vwPrev').disabled = V.i === 0; $('#vwNext').disabled = end;
  [...vthumbs.children].forEach((b, k) => b.classList.toggle('on', k === V.i));
  const tb = vthumbs.children[V.i]; if (tb) vthumbs.scrollTo({ left: tb.offsetLeft - vthumbs.clientWidth / 2 + tb.offsetWidth / 2, behavior: anim ? 'smooth' : 'auto' });
}
function containRect(m) { const r = Math.min(W / m[1], Hh / m[2]); const w = m[1] * r, h = m[2] * r; return { left: (W - w) / 2, top: (Hh - h) / 2, width: w, height: h }; }
function openViewer(k, fromEl) {
  if (!vwBuilt) vwBuild();
  V.lastName = V.names[k] || '';
  W = innerWidth; Hh = innerHeight;
  vw.hidden = false; vw.classList.remove('vw--out', 'vw--clean'); V.i = k; go(k, false);
  history.pushState({ ...(history.state || {}), vw: 1 }, '', location.hash);
  const im = slideImg2(k), r = fromEl && fromEl.getBoundingClientRect();
  if (!reduce && im && r && r.width > 30) {
    const url = fromEl.currentSrc || fromEl.src; im.src = url; im.removeAttribute('srcset'); im.dataset.later = '1';
    vw.classList.add('vw--fly');
    const g = ghost(r, url, vw); g.classList.add('mghost--contain');
    requestAnimationFrame(() => { vw.classList.add('vw--in'); fly(g, containRect(V.list[k]), 560).then(() => { vw.classList.remove('vw--fly'); im.srcset = `${img(V.list[k][0], true)} ${Math.min(900, V.list[k][1])}w, ${img(V.list[k][0])} ${V.list[k][1]}w`; requestAnimationFrame(() => g.remove()); }); });
  } else vw.classList.add('vw--in');
  if (!fine) { try { if (!localStorage.getItem('roche-vw')) { vw.classList.add('vw--hint'); localStorage.setItem('roche-vw', '1'); setTimeout(() => vw.classList.remove('vw--hint'), 3200); } } catch (e) {} }
  $('#vwClose').focus({ preventScroll: true });
}
function hideViewer(now, fling = 0) {
  if (vw.hidden) return;
  if (!now && !fling && !reduce && V.i < V.list.length && flyBack()) return;
  const fin = () => { vw.hidden = true; vw.classList.remove('vw--in', 'vw--out', 'vw--drag', 'vw--zoom', 'vw--end', 'vw--hint'); vbg.style.opacity = ''; const s = slideEl(V.i); if (s) { s.style.transform = ''; s.style.transition = ''; } resetZ(false); };
  if (now || reduce) return fin();
  const s = slideEl(V.i);
  if (s) { s.style.transition = 'transform .38s cubic-bezier(.4,0,.2,1), opacity .38s'; s.style.transform = fling ? `translate3d(0,${Math.sign(fling) * Hh * .7}px,0) scale(.86)` : 'scale(.94)'; s.style.opacity = '0'; }
  vw.classList.add('vw--out'); setTimeout(() => { if (s) s.style.opacity = ''; fin(); }, 380);
}
function flyBack() {
  const cell = V.i === 0 ? $('#ppCover') : grid.querySelector(`.pp__ph[data-k="${V.i}"] img`), im = slideImg2(V.i);
  if (!cell || !im) return false;
  resetZ(false);
  if (V.i === 0) pp.scrollTop = 0; else cell.closest('.pp__ph').scrollIntoView({ block: 'center' });
  const from = containRect(V.list[V.i]), to = cell.getBoundingClientRect();
  const g = ghost(from, im.currentSrc || im.src, vw); g.style.borderRadius = '0';
  im.style.opacity = '0'; vw.classList.add('vw--out', 'vw--clean');
  fly(g, to, 520).then(() => { vw.hidden = true; im.style.opacity = ''; g.remove(); vw.classList.remove('vw--in', 'vw--out', 'vw--drag', 'vw--zoom', 'vw--end', 'vw--hint', 'vw--clean'); vbg.style.opacity = ''; });
  return true;
}
let flingDir = 0;
function closeViewer(fling = 0) { flingDir = fling; if (history.state && history.state.vw) history.back(); else hideViewer(false, fling); }
$('#vwClose').onclick = () => closeViewer();
$('#vwPrev').onclick = () => go(V.i - 1); $('#vwNext').onclick = () => go(V.i + 1);
vthumbs.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) go(+b.dataset.k); });
vtrack.addEventListener('click', e => {
  const n = e.target.closest('.vw__next'); if (n) { pendingNext = { id: n.dataset.next, el: n.querySelector('img') }; closeViewer(); return; }
  if (e.target.closest('.vw__again')) go(0);
});
addEventListener('keydown', e => { if (vw.hidden) return; if (e.key === 'ArrowRight') go(V.i + 1); if (e.key === 'ArrowLeft') go(V.i - 1); });
addEventListener('resize', () => { if (vw.hidden) return; W = innerWidth; Hh = innerHeight; resetZ(false); placeTrack(0, false); });
{
  let wheelT = 0;
  const pts = new Map(); let g = null, lastTap = 0, tapT = 0, lx = 0, ly = 0, lt = 0, vx = 0, vy = 0;
  const mid = () => { const a = [...pts.values()]; return { x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2, d: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) }; };
  const zoomAt = (s2, fx, fy, s0 = Z.s, t0 = Z) => { const cx = W / 2, cy = Hh / 2; Z = { s: s2, x: fx - cx - (fx - cx - t0.x) * s2 / s0, y: fy - cy - (fy - cy - t0.y) * s2 / s0 }; };
  vw.addEventListener('pointerdown', e => {
    if (e.target.closest('button') || V.i >= V.list.length && !e.target.closest('.vw__slide')) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); try { vw.setPointerCapture(e.pointerId); } catch (_) {}
    if (pts.size === 2) { const m = mid(); g = { t: 'pinch', s0: Z.s, t0: { x: Z.x, y: Z.y }, m0: m }; }
    else if (pts.size === 1) { g = { t: '?', x0: e.clientX, y0: e.clientY, zx: Z.x, zy: Z.y }; lx = e.clientX; ly = e.clientY; lt = e.timeStamp; vx = vy = 0; }
  });
  vw.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId) || !g) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const dtm = Math.max(1, e.timeStamp - lt); vx = vx * .6 + (e.clientX - lx) / dtm * .4; vy = vy * .6 + (e.clientY - ly) / dtm * .4; lx = e.clientX; ly = e.clientY; lt = e.timeStamp;
    if (g.t === 'pinch' && pts.size >= 2) { const m = mid(); const s2 = clamp(g.s0 * m.d / g.m0.d, .85, 5); zoomAt(s2, m.x, m.y, g.s0, g.t0); Z.x += m.x - g.m0.x; Z.y += m.y - g.m0.y; applyZ(false); return; }
    const dx = e.clientX - g.x0, dy = e.clientY - g.y0;
    if (g.t === '?') {
      if (Z.s > 1.01) g.t = 'pan';
      else if (Math.abs(dx) > 8 || Math.abs(dy) > 8) g.t = Math.abs(dx) > Math.abs(dy) ? 'swipe' : 'down';
      if (g.t !== '?') vw.classList.add('vw--drag');
    }
    if (g.t === 'swipe') { const edge = (V.i === 0 && dx > 0) || (V.i === N() - 1 && dx < 0); placeTrack(edge ? dx * .3 : dx, false); }
    else if (g.t === 'down') { const s = slideEl(V.i), k = Math.min(1, Math.abs(dy) / (Hh * .6)); s.style.transition = 'none'; s.style.transform = `translate3d(${dx * .3}px,${dy}px,0) scale(${1 - k * .25})`; vbg.style.opacity = String(1 - k); }
    else if (g.t === 'pan') { const b = boundsZ(); let x = g.zx + dx, y = g.zy + dy; const rub = (v, m) => v > m ? m + (v - m) * .3 : v < -m ? -m + (v + m) * .3 : v; Z.x = rub(x, b.mx); Z.y = rub(y, b.my); applyZ(false); }
  });
  const up = e => {
    if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId);
    if (!g) return;
    if (g.t === 'pinch') {
      if (pts.size === 1) { const a = [...pts.values()][0]; g = { t: 'pan', x0: a.x, y0: a.y, zx: Z.x, zy: Z.y }; return; }
      if (Z.s < 1.05) Z = { s: 1, x: 0, y: 0 }; else { Z.s = Math.min(Z.s, 4); clampZ(); } applyZ(true); g = null; return;
    }
    if (pts.size) return;
    const dx = e.clientX - g.x0, dy = e.clientY - g.y0;
    vw.classList.remove('vw--drag');
    if (g.t === 'swipe') { if (V.i === N() - 1 && (dx < -W * .2 || vx < -.5)) { const n = $('.vw__next'); pendingNext = { id: n.dataset.next, el: n.querySelector('img') }; closeViewer(); } else if (dx < -W * .16 || vx < -.45) go(V.i + 1); else if (dx > W * .16 || vx > .45) go(V.i - 1); else placeTrack(0, true); }
    else if (g.t === 'down') { if (Math.abs(dy) > Hh * .14 || Math.abs(vy) > .6) closeViewer(dy); else { const s = slideEl(V.i); s.style.transition = 'transform .4s cubic-bezier(.2,.8,.2,1)'; s.style.transform = ''; vbg.style.transition = 'opacity .4s'; vbg.style.opacity = ''; setTimeout(() => vbg.style.transition = '', 400); } }
    else if (g.t === 'pan') { clampZ(); applyZ(true); }
    else if (g.t === '?' && e.type === 'pointerup') {
      const now = e.timeStamp;
      if (now - lastTap < 300 && V.i < V.list.length) { clearTimeout(tapT); lastTap = 0; if (Z.s > 1.01) Z = { s: 1, x: 0, y: 0 }; else { zoomAt(2.6, e.clientX, e.clientY); clampZ(); } applyZ(true); }
      else { lastTap = now; tapT = setTimeout(() => vw.classList.toggle('vw--clean'), 300); }
    }
    g = null;
  };
  vw.addEventListener('pointerup', up); vw.addEventListener('pointercancel', up);
  vw.addEventListener('wheel', e => { if (vw.hidden) return; e.preventDefault(); if (e.ctrlKey) { const s2 = clamp(Z.s * Math.exp(-e.deltaY * .012), 1, 5); zoomAt(s2, e.clientX, e.clientY); if (s2 === 1) Z = { s: 1, x: 0, y: 0 }; clampZ(); applyZ(false); } else if (Z.s > 1.01) { Z.x -= e.deltaX; Z.y -= e.deltaY; clampZ(); applyZ(false); } else if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 18 && e.timeStamp - wheelT > 450) { wheelT = e.timeStamp; go(V.i + (e.deltaX > 0 ? 1 : -1)); } }, { passive: false });
}

/* ---------- history: back closes the photo, then the project ---------- */
addEventListener('popstate', () => {
  const st = history.state || {};
  if (!vw.hidden && !st.vw) {
    hideViewer(!!pendingNext, flingDir); flingDir = 0;
    if (pendingNext) { const n = pendingNext; pendingNext = null; openProject(n.id, src, { el: n.el, f: byId[n.id].imgs[0][0] }); }
    return;
  }
  const h = location.hash;
  if (pp.open && !h.startsWith('#p-')) { const a = afterClose; afterClose = null; doClose(a); return; }
  if (h.startsWith('#p-') && byId[h.slice(3)] && (!pp.open || src[cur]?.id !== h.slice(3))) openProject(h.slice(3), null, null, { noPush: true });
});
function route() { const h = location.hash.slice(1); if (h.startsWith('p-') && byId[h.slice(2)]) openProject(h.slice(2), null, null, { deep: true }); }
route();

/* ---------- compare slider (project pages) ---------- */
function wireCmp(fig) {
  const box = fig.querySelector('.cmp__box'), h = fig.querySelector('.cmp__h');
  const set = v => { v = Math.max(0, Math.min(100, v)); box.style.setProperty('--x', v + '%'); h.setAttribute('aria-valuenow', Math.round(v)); };
  let drag = false;
  const at = e => { const r = box.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); };
  box.addEventListener('pointerdown', e => { drag = true; box.setPointerCapture(e.pointerId); box.classList.add('is-drag'); at(e); });
  box.addEventListener('pointermove', e => { if (drag) at(e); });
  box.addEventListener('pointerup', () => { drag = false; box.classList.remove('is-drag'); });
  box.addEventListener('pointercancel', () => { drag = false; box.classList.remove('is-drag'); });
  box.addEventListener('click', e => e.stopPropagation());
  h.addEventListener('keydown', e => { const v = +h.getAttribute('aria-valuenow'), d = { ArrowLeft: -5, ArrowRight: 5, Home: -100, End: 100 }[e.key]; if (d !== undefined) { e.preventDefault(); set(v + d); } });
  set(50);
  if (!reduce) new IntersectionObserver((es, o) => { if (!es[0].isIntersecting) return; o.disconnect(); box.classList.add('is-intro'); set(82); setTimeout(() => set(18), 900); setTimeout(() => { set(50); setTimeout(() => box.classList.remove('is-intro'), 900); }, 1800); }, { root: pp, threshold: .6 }).observe(box);
}

/* ---------- how we work ---------- */
{
  const steps = $$('.proc__step'), pics = $$('#procFrame img'), capEl = $('#procCap'), line = $('#procLine'); let on = 0;
  const show = i => { if (i === on) return; on = i; steps.forEach((s, j) => s.classList.toggle('on', j <= i)); pics.forEach((p, j) => p.classList.toggle('on', j === i)); capEl.textContent = pics[i].alt; line.style.transform = `scaleY(${(i + 1) / steps.length})`; };
  line.style.transform = `scaleY(${1 / steps.length})`;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) show(+e.target.dataset.i); }), { rootMargin: '-45% 0px -45% 0px' }); steps.forEach(st => io.observe(st));
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { pics.forEach(p => { p.loading = 'eager'; }); o.disconnect(); } }, { rootMargin: '600px 0px' }).observe($('#process'));
}

/* ---------- in the details ---------- */
{
  const row = $('#detRow');
  $$('#detRow small[data-name]').forEach(el => { el.textContent = byId[el.dataset.name]?.name || ''; });
  row.addEventListener('click', e => { const b = e.target.closest('.det__tile'); if (!b || row.dataset.dragged) return; hit('Open detail', { project: b.dataset.open }); openProject(b.dataset.open, null, { el: b.querySelector('img'), f: b.dataset.f }); });
  const page = d => row.scrollBy({ left: d * row.clientWidth * .8, behavior: reduce ? 'auto' : 'smooth' });
  $('#detPrev').onclick = () => page(-1); $('#detNext').onclick = () => page(1);
  const ends = () => { $('#detPrev').disabled = row.scrollLeft < 8; $('#detNext').disabled = row.scrollLeft > row.scrollWidth - row.clientWidth - 8; };
  row.addEventListener('scroll', ends, { passive: true }); ends();
  if (fine) { // drag to scroll with a mouse
    let x0 = 0, s0 = 0, down = false;
    row.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; x0 = e.clientX; s0 = row.scrollLeft; delete row.dataset.dragged; });
    addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - x0; if (Math.abs(dx) > 6) { row.dataset.dragged = '1'; row.classList.add('is-drag'); } if (row.dataset.dragged) row.scrollLeft = s0 - dx; });
    addEventListener('pointerup', () => { if (!down) return; down = false; row.classList.remove('is-drag'); setTimeout(() => delete row.dataset.dragged, 0); });
  }
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { row.classList.add('in'); o.disconnect(); } }, { threshold: .2 }).observe(row);
}

document.addEventListener('click', e => { const a = e.target.closest('[data-hit]'); if (a) hit(a.dataset.hit); });

/* ---------- a note from Karim ---------- */
if (KARIM_NOTE.trim()) { $('#karimNoteBody').innerHTML = KARIM_NOTE.trim().split(/\n\s*\n/).map(p => `<p>${esc(p)}</p>`).join(''); $('#karimNote').hidden = false; }

/* ---------- form ---------- */
const form = $('#form'), note = $('#formNote');
const gf = (() => {
  const steps = $$('.gf__step', form), back = $('#gfBack'), next = $('#gfNext'), nl = next.querySelector('.gf__nl'), bar = $('#gfBar'), count = $('#gfCount'), sum = $('#gfSum');
  let k = 0;
  const pickTxt = n => { const i = form.querySelector(`input[name="${n}"]:checked`); return i ? i.nextElementSibling.textContent : ''; };
  const val = n => (form.elements[n].value || '').trim();
  const rows = () => [['Planning', pickTxt('type'), 0], ['Location', [pickTxt('area'), val('loc')].filter(Boolean).join(', '), 1], ['Stage', pickTxt('stage'), 1], ['Size', pickTxt('size'), 1], ['Start', pickTxt('when'), 2], ['Notes', val('msg'), 2]].filter(r => r[1]);
  function go(n, dir) {
    const from = k; k = Math.max(0, Math.min(steps.length - 1, n));
    steps.forEach((s, i) => { s.classList.toggle('is-on', i === k); s.classList.remove('from-l', 'from-r'); });
    if (from !== k) steps[k].classList.add((dir ?? k - from) > 0 ? 'from-r' : 'from-l');
    bar.style.transform = `scaleX(${(k + 1) / steps.length})`; count.textContent = `Step ${k + 1} of ${steps.length}`;
    back.hidden = k === 0; nl.textContent = k === steps.length - 1 ? (CONTACT.whatsapp ? 'Send on WhatsApp' : 'Send to Karim') : 'Next';
    note.textContent = '';
    if (k === steps.length - 1) sum.innerHTML = rows().length ? `<p class="gf__lbl">Your project</p><dl>${rows().map(r => `<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd><button type="button" data-go="${r[2]}">Edit</button></div>`).join('')}</dl>` : '';
  }
  sum.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) { go(+b.dataset.go); steps[k].querySelector('input,textarea')?.focus({ preventScroll: true }); } });
  back.addEventListener('click', () => go(k - 1));
  steps[0].addEventListener('change', e => { if (e.target.name === 'type') setTimeout(() => k === 0 && go(1), 260); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (k === 0 && !pickTxt('type')) { note.textContent = 'Pick the one that fits best.'; return; }
    if (k < steps.length - 1) { go(k + 1); return; }
    let ok = true;
    ['name', 'phone'].forEach(n => { const el = form.elements[n], bad = !el.value.trim(); el.setAttribute('aria-invalid', bad); if (bad) ok = false; });
    const em = form.elements.email, badEm = !!em.value && !/^\S+@\S+\.\S+$/.test(em.value); em.setAttribute('aria-invalid', badEm); if (badEm) ok = false;
    if (!ok) { note.textContent = 'Please add your name and phone number so Karim can reach you.'; form.querySelector('[aria-invalid="true"]').focus(); return; }
    const text = ["Hi Karim, I'd like to talk about a project.", '', ...rows().map(r => `${r[0]}: ${r[1]}`), '', `Name: ${val('name')}`, `Phone: ${val('phone')}`, val('email') ? `Email: ${val('email')}` : ''].filter((l, i, a) => l || a[i - 1]).join('\n');
    hit('Enquiry', { type: form.querySelector('input[name="type"]:checked')?.value || '' });
    if (CONTACT.whatsapp) { open(wa(text), '_blank', 'noopener'); note.textContent = 'Opening WhatsApp with your project details. Press send there and Karim will get back to you.'; return; }
    note.textContent = 'Thank you. This preview is not yet connected to the Roche inbox, so nothing was sent. Enquiries go live at launch.';
  });
  go(0);
  return { go };
})();
}
