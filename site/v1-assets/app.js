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
const SLIDES = [['ancient-sands', 'ancient-sands-4'], ['merbey', 'merbey-4'], ['el-rehab', 'el-rehab-7'], ['big-olivo', 'big-olivo-7'], ['dina-saad', 'dina-saad-10']];

/* ---------- intro ---------- */
const intro = $('#intro');
let seen = false; try { seen = sessionStorage.getItem('roche-intro') === '1'; } catch (e) {}
function ready() { document.body.classList.remove('is-loading'); document.body.classList.add('is-ready'); }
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

/* ---------- hero slideshow ---------- */
const slidesEl = $('#slides'), bars = $('#bars');
slidesEl.innerHTML = SLIDES.map(([id, f], i) => { const d = dims(byId[id], f); return `<figure class="${i ? '' : 'on'}"><img ${i ? 'data-' : ''}src="${img(f)}" ${(i ? ss(f, d[1], HS).replace('srcset=', 'data-srcset=') : ss(f, d[1], HS))} alt="${esc(byId[id].name)}" width="${d[1]}" height="${d[2]}" ${i ? '' : 'fetchpriority="high"'}></figure>`; }).join('');
bars.innerHTML = SLIDES.map(([id], i) => `<button type="button" aria-label="Show ${esc(byId[id].name)}" class="${i ? '' : 'on'}"><i></i></button>`).join('');
let slide = 0, timer = null;
function loadSlide(k) { const im = slidesEl.children[k]?.firstElementChild; if (im && im.dataset.src) { im.srcset = im.dataset.srcset; im.src = im.dataset.src; delete im.dataset.src; } }
function showSlide(n) {
  const figs = slidesEl.children, bs = bars.children;
  slide = (n + SLIDES.length) % SLIDES.length;
  [slide, (slide + 1) % SLIDES.length].forEach(loadSlide);
  [...figs].forEach((f, i) => f.classList.toggle('on', i === slide));
  [...bs].forEach((b, i) => { b.classList.remove('on', 'done'); if (i < slide) b.classList.add('done'); });
  void bs[slide].offsetWidth; bs[slide].classList.add('on');
  const p = byId[SLIDES[slide][0]];
  $('#slideName').textContent = p.name; $('#slideLoc').textContent = p.loc;
  $('#slideCap').dataset.open = p.id;
  clearTimeout(timer); if (!reduce) timer = setTimeout(() => showSlide(slide + 1), 6500);
}
bars.addEventListener('click', e => { const b = e.target.closest('button'); if (b) showSlide([...bars.children].indexOf(b)); });
$('#slideCap').addEventListener('click', e => { e.preventDefault(); openProject($('#slideCap').dataset.open); });
showSlide(0);
document.addEventListener('visibilitychange', () => { if (document.hidden) clearTimeout(timer); else showSlide(slide); });

/* ---------- featured spreads ---------- */
function spreads0() { return document.getElementById('featured'); }
const track = $('#track');
track.insertAdjacentHTML('beforeend', FEAT.map(f => {
  const p = byId[f.id], m = dims(p, f.main);
  return `<article class="spread"><div class="sp">
    <button type="button" class="sp__main" data-open="${p.id}" aria-label="Open ${esc(p.name)}"><img loading="lazy" src="${img(f.main)}" ${ss(f.main, m[1], '(max-width:900px) 100vw, 62vw')} alt="" width="${m[1]}" height="${m[2]}">
      <span class="sp__block"><b>${esc(p.name.replace(/ (Villa|Jewellery)$/, ''))}</b><span>${esc(typeLine(p))}</span></span></button>
    <div class="sp__side">
      ${f.side.map(s => { const d = dims(p, s); return `<figure><img loading="lazy" src="${img(s)}" ${ss(s, d[1], '(max-width:900px) 50vw, 26vw')} alt="${esc(p.name)} detail" width="${d[1]}" height="${d[2]}"></figure>`; }).join('')}
      <div class="sp__meta"><p>${esc(p.scope.join(' · '))}</p><button type="button" class="link-arrow" data-open="${p.id}">View <i>→</i></button></div>
    </div></div></article>`;
}).join('') + `<div class="spread spread--end"><h2 class="display">And <span class="outline">${P.length - FEAT.length} more</span> projects.</h2><a class="link-arrow" href="#projects">See all projects <i>→</i></a></div>`);
new IntersectionObserver((es, ob) => { if (es.some(e => e.isIntersecting)) { track.querySelectorAll('img[loading="lazy"]').forEach(i => i.loading = 'eager'); ob.disconnect(); } }, { rootMargin: '200% 0px' }).observe(spreads0());
track.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) openProject(b.dataset.open); });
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
$('#panels').addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) openProject(b.dataset.open); });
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
const sectors = ['All', ...new Set(P.map(p => p.sector))];
let fSec = 'All', list = P;
try { const s = localStorage.getItem('roche-sector'); if (sectors.includes(s)) fSec = s; } catch (e) {}
function renderIndex() {
  $('#tabs').innerHTML = sectors.map(s => `<button type="button" data-s="${esc(s)}" aria-pressed="${s === fSec}">${s === 'All' ? 'All' : esc(s)}<sup>${s === 'All' ? P.length : P.filter(p => p.sector === s).length}</sup></button>`).join('');
  list = P.filter(p => fSec === 'All' || p.sector === fSec);
  $('#rows').innerHTML = list.map(p => `<li><button type="button" class="row" data-open="${p.id}" data-img="${esc(p.imgs[0][0])}">
    <span class="row__name">${esc(p.name)}</span><span class="row__c row__c--sec">${esc(p.sector)}</span><span class="row__c">${esc(p.loc || 'Egypt')}</span>
    <span class="row__s ${p.status === 'In progress' ? 'wip' : ''}">${p.status === 'In progress' ? 'On site now' : 'Completed'}</span><span class="row__a" aria-hidden="true">→</span></button></li>`).join('');
}
$('#tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; fSec = b.dataset.s; try { localStorage.setItem('roche-sector', fSec); } catch (_) {} renderIndex(); });
$('#rows').addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) openProject(b.dataset.open, list); });
renderIndex();
const peek = $('#peek'), peekImg = $('#peekImg');
if (fine) {
  let mx = 0, my = 0, x = 0, y = 0, raf = 0;
  const loop = () => { x += (mx - x) * .18; y += (my - y) * .18; peek.style.left = x + 'px'; peek.style.top = y + 'px'; raf = Math.abs(mx - x) + Math.abs(my - y) > .5 ? requestAnimationFrame(loop) : 0; };
  $('#rows').addEventListener('pointermove', e => { mx = e.clientX + 170; my = e.clientY; if (!raf) raf = requestAnimationFrame(loop); const r = e.target.closest('.row'); if (r) { const src = img(r.dataset.img, true); if (!peekImg.src.endsWith(src)) peekImg.src = src; peek.classList.add('on'); } });
  $('#rows').addEventListener('pointerleave', () => peek.classList.remove('on'));
}

/* ---------- project page ---------- */
const pp = $('#pp'), grid = $('#ppGrid'), lb = $('#lb');
let cur = 0, src = P, lastFocus = null, lbi = 0;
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
function openProject(id, from) {
  src = from && from.some(p => p.id === id) ? from : P;
  cur = src.findIndex(p => p.id === id); if (cur < 0) return;
  const p = src[cur], cover = p.imgs[0], nxt = src[(cur + 1) % src.length];
  $('#ppName').textContent = p.name;
  $('#ppType').textContent = typeLine(p);
  const ci = $('#ppCover'); ci.srcset = `${img(cover[0], true)} ${Math.min(900, cover[1])}w, ${img(cover[0])} ${cover[1]}w`; ci.sizes = '100vw'; ci.src = img(cover[0]); ci.alt = p.name; ci.width = cover[1]; ci.height = cover[2];
  $('#ppLoc').textContent = p.loc || 'Egypt';
  $('#ppScope').textContent = p.scope.length ? p.scope.join(', ') + '.' : 'Scope to be confirmed.';
  $('#ppFacts').innerHTML = [['Sector', p.sector], ['Status', p.status === 'In progress' ? 'On site now' : 'Completed'], p.dev ? [p.dev.startsWith('Developer') ? 'Developer' : 'Community', p.dev.replace(/^Developer: | community$/g, '')] : null].filter(Boolean).map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('');
  $('#ppNote').textContent = p.status === 'In progress' ? 'Work in progress. Images show the approved design we are building.' : '';
  $('#ppCount').textContent = `${cur + 1} / ${src.length}`;
  const rest = p.imgs.slice(1);
  grid.innerHTML = layout(rest).map((o, k) => `<button type="button" style="--s:${o.s};--ar:${o.ar}" data-k="${k + 1}" aria-label="Enlarge photo ${k + 2}"><img loading="lazy" src="${img(o.m[0])}" ${ss(o.m[0], o.m[1], `(max-width:900px) 100vw, ${Math.round(o.s / 12 * 100)}vw`)} alt="${esc(p.name)}, photo ${k + 2}" width="${o.m[1]}" height="${o.m[2]}"></button>`).join('');
  $('#ppNextImg').src = img(nxt.imgs[0][0], true); $('#ppNextName').textContent = nxt.name;
  if (!pp.open) { lastFocus = document.activeElement; pp.showModal(); document.body.classList.add('is-locked'); }
  pp.scrollTop = 0; lb.hidden = true;
  history.replaceState(null, '', '#p-' + p.id);
}
const step = d => openProject(src[(cur + d + src.length) % src.length].id, src);
$('#ppPrev').onclick = () => step(-1); $('#ppNext').onclick = () => step(1); $('#ppNextBig').onclick = () => step(1);
$('#ppClose').onclick = () => pp.close();
pp.addEventListener('close', () => { document.body.classList.remove('is-locked'); history.replaceState(null, '', location.pathname + location.search); lastFocus?.focus?.(); });
pp.addEventListener('cancel', e => { if (!lb.hidden) { e.preventDefault(); lb.hidden = true; } });
function showLb(k) { const p = src[cur]; lbi = (k + p.imgs.length) % p.imgs.length; const m = p.imgs[lbi]; $('#lbImg').src = img(m[0]); $('#lbImg').alt = `${p.name}, photo ${lbi + 1}`; $('#lbCount').textContent = `${lbi + 1} / ${p.imgs.length}`; lb.hidden = false; $('#lbClose').focus(); }
grid.addEventListener('click', e => { const b = e.target.closest('button'); if (b) showLb(+b.dataset.k); });
$('#ppCover').addEventListener('click', () => showLb(0));
$('#lbClose').onclick = () => lb.hidden = true; $('#lbPrev').onclick = () => showLb(lbi - 1); $('#lbNext').onclick = () => showLb(lbi + 1);
lb.addEventListener('click', e => { if (e.target === lb) lb.hidden = true; });
pp.addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'ArrowRight') showLb(lbi + 1); if (e.key === 'ArrowLeft') showLb(lbi - 1); });
function route() { const h = location.hash.slice(1); if (h.startsWith('p-') && byId[h.slice(2)]) openProject(h.slice(2)); }
addEventListener('hashchange', route); route();

/* ---------- form ---------- */
const form = $('#form'), note = $('#formNote');
form.addEventListener('submit', e => {
  e.preventDefault(); let ok = true;
  ['name', 'phone'].forEach(n => { const el = form.elements[n], bad = !el.value.trim(); el.setAttribute('aria-invalid', bad); if (bad) ok = false; });
  const em = form.elements.email, badEm = !!em.value && !/^\S+@\S+\.\S+$/.test(em.value); em.setAttribute('aria-invalid', badEm); if (badEm) ok = false;
  if (!ok) { note.textContent = 'Please add your name and phone number so we can reach you.'; form.querySelector('[aria-invalid="true"]').focus(); return; }
  note.textContent = 'Thank you. This preview is not yet connected to the Roche inbox, so nothing was sent. Enquiries go live at launch.';
});
}
