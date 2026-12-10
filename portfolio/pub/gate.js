(() => {
const $ = s => document.querySelector(s);
const gate = $('#gate'), dotsEl = $('#dots'), dots = [...dotsEl.children], msg = $('#gateMsg'), live = $('#gateLive');
const pad = $('#pad'), enterBtn = $('#enterBtn'), film = $('#film');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = matchMedia('(max-width: 900px)').matches;
const FILM = small ? 'film/film-720.mp4' : 'film/film.mp4';

/* personal greeting: ?for=Name */
const who = (new URLSearchParams(location.search).get('for') || '').replace(/[^\p{L}\p{N} .'&-]/gu, '').trim().slice(0, 40);
if (who) { const f = $('#gateFor'); f.textContent = `Prepared for ${who}`; f.hidden = false; }
window.ROCHE_FOR = who;

let code = '', busy = false, unlocked = false;
const paint = () => dots.forEach((d, i) => d.classList.toggle('on', i < code.length));
const buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };

/* start the film inside the tap itself, so the browser lets it play with sound */
function primeFilm() {
  if (!film.src) film.src = FILM;
  film.muted = false; film.volume = 1;
  const p = film.play();
  if (p && p.catch) p.catch(() => { film.muted = true; film.play().catch(() => {}); });
}
function stopFilm() { try { film.pause(); film.currentTime = 0; } catch (e) {} }

function loadDeck() {
  return new Promise((res, rej) => {
    if (window.ROCHE_DECK) return res();
    const s = document.createElement('script'); s.src = 'deck.js?v=4'; s.onload = () => res(); s.onerror = rej; document.head.appendChild(s);
  });
}

async function open() {
  unlocked = true; busy = true;
  dotsEl.classList.add('ok'); msg.textContent = 'Welcome'; live.textContent = 'Unlocked'; buzz(18);
  try { await loadDeck(); } catch (e) { msg.textContent = 'Connection problem. Please try again.'; busy = false; unlocked = false; return; }
  window.ROCHE_DECK.build({ film });
  document.body.classList.remove('is-locked');
  if (reduce) { gate.remove(); window.ROCHE_DECK.start(); return; }
  gate.classList.add('is-opening');
  setTimeout(() => gate.classList.add('is-open'), 650);
  setTimeout(() => window.ROCHE_DECK.start(), 900);
  setTimeout(() => gate.remove(), 2500);
}

async function submit() {
  busy = true; primeFilm();
  let ok = false;
  try {
    const r = await fetch('api/unlock', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ pin: code }), credentials: 'same-origin' });
    ok = r.ok;
  } catch (e) { msg.textContent = 'No connection. Please try again.'; }
  if (ok) return open();
  stopFilm(); buzz([30, 40, 30]);
  dotsEl.classList.add('bad'); msg.textContent = 'That code did not match'; live.textContent = 'Wrong code, try again';
  setTimeout(() => { dotsEl.classList.remove('bad'); code = ''; paint(); busy = false; }, 650);
}

pad.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || busy) return;
  const k = b.dataset.k;
  if (k === 'del') code = code.slice(0, -1);
  else if (code.length < 4) code += k;
  paint(); buzz(6);
  if (code.length === 4) submit();
});
addEventListener('keydown', e => {
  if (unlocked || busy || pad.hidden) return;
  if (/^\d$/.test(e.key) && code.length < 4) { code += e.key; paint(); if (code.length === 4) submit(); }
  else if (e.key === 'Backspace') { code = code.slice(0, -1); paint(); }
});

/* returning visitor: already unlocked on this phone */
fetch('deck.js?v=4', { method: 'HEAD', credentials: 'same-origin', cache: 'no-store' }).then(r => {
  if (!r.ok || unlocked) return;
  pad.hidden = true; dotsEl.hidden = true; msg.textContent = who ? `Welcome back, ${who}` : 'Welcome back'; enterBtn.hidden = false;
}).catch(() => {});
enterBtn.addEventListener('click', () => { if (busy) return; primeFilm(); open(); });
})();
