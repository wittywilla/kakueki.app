// Everything on the page that moves or answers back. The words are all in the HTML, so it reads without this file.
import { leave, openDoors } from './doors.js';
import { stroll, sitDown } from './stroll.js';
import { play, ride, call, setSound, soundOn, bell, sayName, hushName } from './sound.js';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement, wait = ms => new Promise(r => setTimeout(r, ms));
const reduce = matchMedia('(prefers-reduced-motion: reduce)'), still = () => reduce.matches || root.classList.contains('still');
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; }, jp = t => { const s = el('span', {}, t); s.lang = 'ja'; return s; };
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const mood = (into, id) => into.replaceChildren($('#' + id).content.cloneNode(true));

// Motion and sound switches
const motion = $('#motion'), sound = $('#sound');
const showMotion = () => { const s = still(); motion.setAttribute('aria-pressed', s); motion.hidden = reduce.matches; };
motion.onclick = () => { root.classList.toggle('still'); store.set('kakueki-still', root.classList.contains('still') ? '1' : ''); showMotion(); fit(); pull(); move(); still() ? sitDown(train) : train.classList.contains('open') && stroll(train, still); };
reduce.addEventListener('change', showMotion); showMotion();
sound.onclick = async () => { const on = !soundOn(); await setSound(on); sound.setAttribute('aria-pressed', on); if (on) play('stop'); }; // a real train pulling in

// Scrolling drives the trains
const rides = $$('[data-ride]'), stops = $$('[data-stop]'), links = $$('.stops a, .line a').map(a => [a, a.hash.slice(1)]), consist = $('.consist'); let queued = false, last = scrollY, lastAt = performance.now();
function move() {
  queued = false; const vh = innerHeight, y = scrollY, t = performance.now(), mid = y + Math.min(y, vh * .4);
  const tops = stops.map(s => s.offsetTop), end = root.scrollHeight - vh; let i = tops.findLastIndex(v => v <= mid); if (i < 0) i = 0; if (y >= end - 2) i = stops.length - 1;
  // The little train reaches a stop just as that part of the page arrives under the bar.
  const bar = $('.top').offsetHeight + 8, at = tops.map((v, k) => k ? Math.min(v - bar, end) : 0); let k = at.findLastIndex(v => v <= y + 1); if (k < 0) k = 0;
  const part = k < at.length - 1 ? Math.min(1, Math.max(0, (y - at[k]) / Math.max(1, at[k + 1] - at[k]))) : 0; root.style.setProperty('--trip', ((k + part) / (stops.length - 1)).toFixed(4));
  links.forEach(([a, id]) => { const on = id === stops[i].id; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
  for (const r of rides) { const b = r.getBoundingClientRect(), p = r.id ? Math.min(1, Math.max(0, (vh - b.top) / (vh * 1.1))) : Math.min(1, Math.max(0, (vh * .92 - b.top) / (vh * .82 + b.height * .6))); if (b.bottom > -200 && b.top < vh + 200) r.style.setProperty('--p', still() ? .5 : p.toFixed(4)); if (r.classList.contains('crossing')) { const down = p > .06 && p < .94 && b.bottom > 0 && b.top < vh; r.classList.toggle('down', down); bell(down && !still()); } }
  ride(Math.min(1, Math.abs(y - last) / Math.max(16, t - lastAt) / 2.2)); last = y; lastAt = t;
}
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(move); } };

// The scenic route: the page holds still until every car has gone by. Without motion, or when the cars don't fit the screen, they scroll sideways by hand instead.
const scenic = $('.scenic'), inner = $('.scenic-in'), HOLD = 60, PACE = 1.5, cars = $$('.coach'), ruler = el('i', { className: 'ruler', ariaHidden: 'true' }); document.body.append(ruler); let far = 0, hold = 0, ours = 0;
function fit() {
  const was = far && far / PACE + HOLD * 2, tall = ruler.offsetHeight || innerHeight, from = scenic.offsetTop - hold, y = scrollY; scenic.classList.add('pinned');
  const bar = $('.top').offsetHeight, room = tall - bar, size = inner.offsetHeight, cut = inner.offsetHeight - consist.offsetTop; far = still() || cut > room ? 0 : Math.max(0, consist.scrollWidth - consist.clientWidth); hold = size > room ? tall - size : bar;
  scenic.classList.toggle('pinned', far > 0); scenic.style.setProperty('--hold', hold + 'px'); scenic.style.height = far ? inner.offsetHeight + far / PACE + HOLD * 2 + 'px' : '';
  const now = far && far / PACE + HOLD * 2; if (now !== was && y > from + was && was) scrollTo({ top: y + now - was, behavior: 'instant' }); else if (!now && was && y > from) scrollTo({ top: from, behavior: 'instant' });
}
// The cars go by a little faster than the page would, so a long train doesn't take long to see. The ruler is as tall as the screen with the browser's bars showing, so those bars sliding away never makes the page jump.
const into = () => (hold - scenic.getBoundingClientRect().top - HOLD) * PACE;
function pull() {
  if (!far) return; const x = Math.min(far, Math.max(0, into())); if (Math.abs(consist.scrollLeft - x) > .5) consist.scrollLeft = x; ours = consist.scrollLeft;
  const eye = x + consist.clientWidth * (.3 + .6 * x / far), n = Math.max(1, cars.filter(e => e.offsetLeft - consist.offsetLeft < eye).length), b = $('.carcount b'); if (b.textContent !== String(n)) b.textContent = n; scenic.style.setProperty('--seen', (x / far).toFixed(3));
}
// Swiping or using the arrow keys on the cars moves the page along with them.
consist.addEventListener('scroll', () => { if (far && Math.abs(consist.scrollLeft - ours) > 1) { ours = consist.scrollLeft; scrollTo({ top: scrollY + (consist.scrollLeft - into()) / PACE, behavior: 'instant' }); } }, { passive: true });
addEventListener('scroll', pull, { passive: true }); for (const e of ['resize', 'load']) addEventListener(e, () => { fit(); pull(); }); reduce.addEventListener('change', fit); document.fonts?.ready.then(fit); fit(); pull();
addEventListener('scroll', queue, { passive: true }); addEventListener('resize', queue); addEventListener('load', queue); move();
consist.addEventListener('scroll', () => consist.style.setProperty('--roll', still() ? '0deg' : consist.scrollLeft * 1.5 + 'deg'), { passive: true });
$$('.stops a, .line a[data-say]').forEach(a => a.addEventListener('click', () => call(a.dataset.say)));
const watch = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('off', !e.isIntersecting)), { rootMargin: '120px' }); [...stops, ...rides].forEach(x => watch.observe(x));

// Doors close on the way to the demo. A new tab or a modified click is left alone.
$$('[data-doors]').forEach(a => a.addEventListener('click', async e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button || still()) return; e.preventDefault();
  if ('gate' in a.dataset) { $('#gate').classList.add('go'); play('tap'); await wait(700); }
  play('doors'); await leave(a.href);
}));
wait(120).then(openDoors); // a moment to see them closed
addEventListener('pageshow', e => { if (e.persisted) { $('#gate').classList.remove('go'); } });

// The platform
const train = $('#hero-train .train'), toot = $('#toot'), ended = () => Promise.race([Promise.allSettled(train.getAnimations().map(a => a.finished)), wait(3600)]); let busy = false;
const arrive = async () => { train.classList.remove('leaving'); train.classList.add('arrive'); await ended(); train.classList.add('open'); stroll(train, still); };
const busyIs = b => { busy = b; toot.setAttribute('aria-disabled', b); }; busyIs(true); arrive().then(() => busyIs(false));
toot.onclick = async () => {
  if (busy) return; busyIs(true); talk(['出発進行！', 'All clear, off we go!', 'conductor']);
  if (still()) { play('depart'); train.classList.toggle('open'); return busyIs(false); }
  play('doors'); train.classList.remove('open'); await Promise.all([sitDown(train), wait(800)]); // everyone's back in their seat before it moves
  play('depart'); train.classList.remove('arrive'); train.classList.add('leaving'); await ended(); await wait(500); play('stop'); await arrive(); play('doors'); busyIs(false);
};
const LINES = [['にゃあ！', 'Meow!', 'love'], ['日本語、楽しいよ。', 'Japanese is fun, you know.', 'happy'], ['電車が 大好き！', 'I love trains!', 'cheer'], ['おなかが すいたにゃ…', 'I’m hungry…', 'think'], ['いっしょに 行こう！', 'Let’s go together!', 'wave']]; let line = -1;
function talk([a, b, m]) { $('#mike-says').replaceChildren(jp(a), el('small', {}, b)); mood($('#mike-mood'), 'm-' + m); }

// Mike, and the friends at the crossing. Each one opens a short bio, and closing it goes back to whoever was picked.
const bio = $('#bio'), friends = $$('[data-bio]'); let met = 0, opener = 0;
const meet = i => { hushName(); met = i; mood($('#bio-body'), 'bio-' + friends[i].dataset.bio); bio.scrollTop = 0; $('#bio-next').textContent = friends[(i + 1) % friends.length].getAttribute('aria-label'); play('good'); if (!bio.open) bio.showModal(); $('#bio-name').focus({ preventScroll: true }); };
friends.forEach((b, i) => { b.onclick = () => { opener = i; meet(i); }; });
$('#bio-next').onclick = () => meet((met + 1) % friends.length); $('.bio-x').onclick = () => bio.close();
bio.addEventListener('click', e => { if (e.target !== bio) return; const b = bio.getBoundingClientRect(); if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) bio.close(); });
$('#bio-body').addEventListener('click', e => { const b = e.target.closest('.hear'); if (!b) return; sayName(b.dataset.hear, () => b.classList.remove('on')); b.classList.add('on'); });
bio.addEventListener('close', () => { hushName(); friends[opener].focus({ preventScroll: true }); if (friends[opener].id === 'mike') talk(LINES[line = (line + 1) % LINES.length]); });

// Three questions
const QS = [
  { say: 'What does this mean?', word: 'ねこ', read: 'neko', opts: ['Fish', 'Cat', 'Rain'], right: 1, note: 'ねこ is “cat”. Mike is one, so that’s a useful word to have.' },
  { say: 'And this one?', word: 'でんしゃ', read: 'densha', opts: ['Train', 'Station', 'Ticket'], right: 0, note: 'でんしゃ is “train”. In kanji, it’s 電車.' },
  { say: 'Couple the cars: “I go by train.”', tiles: [['行きます', 'go'], ['で', 'by'], ['電車', 'train']], order: ['電車', 'で', '行きます'], note: '電車で行きます (densha de ikimasu). The verb rides at the end, like the last car.' },
]; let at = 0, score = 0;
const body = $('#q-body'), status = t => { $('#q-status').textContent = t; }, text = s => s.split(/([ぁ-んァ-ヶ一-龠]+)/).map((x, i) => (i % 2 ? jp(x) : x));
const mike = m => { const s = el('span', { className: 'q-mike' }); s.setAttribute('aria-hidden', 'true'); mood(s, 'm-' + m); return s; };
function ask(focus) {
  $('#quiz').style.setProperty('--q', at / QS.length); if (at >= QS.length) return done(); const q = QS[at], cat = mike('think'), h = el('h3', { tabIndex: -1 }, q.say); let tries = 0;
  const finish = () => { mood(cat, 'm-cheer'); play('good'); if (!tries) score++; $('#quiz').style.setProperty('--q', (at + 1) / QS.length); const next = el('button', { className: 'btn', type: 'button', onclick: () => { at++; ask(true); } }, at < QS.length - 1 ? 'Next' : 'Finish'); body.append(el('p', { className: 'q-note' }, ...text(q.note)), next); status('Correct. ' + q.note); next.focus({ preventScroll: true }); };
  const oops = () => { tries++; mood(cat, 'm-oops'); play('oops'); status('Not that one. Have another go.'); };
  const opts = el('div', { className: 'q-opts' });
  if (q.word) { const w = jp(q.word); w.className = 'q-word'; w.append(el('small', { lang: 'en' }, q.read)); h.append(w); q.opts.forEach((o, i) => opts.append(el('button', { className: 'opt', type: 'button', onclick: e => { const b = e.currentTarget; if (opts.dataset.done || b.classList.contains('no')) return; if (i === q.right) { opts.dataset.done = 1; b.classList.add('ok'); b.append(' ✓'); finish(); } else { b.classList.add('no'); b.append(' (not this one)'); oops(); } } }, o))); }
  else { const line = el('div', { className: 'slotline' }); let n = 0; opts.classList.add('tiles'); q.tiles.forEach(([t, en]) => opts.append(el('button', { className: 'opt', type: 'button', onclick: e => { const b = e.currentTarget; if (t !== q.order[n]) return oops(); n++; const s = jp(t); s.className = 'opt couple-in'; line.append(s); b.classList.add('used'); b.disabled = true; play('couple'); if (n === q.order.length) return finish(); status(t + ' is in place.'); opts.querySelector('button:not(:disabled)').focus({ preventScroll: true }); } }, jp(t), el('small', { style: 'display:block;font-size:.95rem' }, en)))); opts.prepend(line); line.style.width = '100%'; }
  body.replaceChildren(el('div', { className: 'q-ask' }, h, cat), opts); if (focus) h.focus({ preventScroll: true });
}
function done() {
  const h = el('h3', { tabIndex: -1 }, score === QS.length ? 'Three out of three!' : 'You made it to the next stop!'); play('chime');
  body.replaceChildren(el('div', { className: 'q-ask' }, h, mike('love')), el('p', { className: 'q-note' }, 'You just read real Japanese: “cat”, “train”, and a whole sentence.'), el('button', { className: 'btn pale', type: 'button', onclick: () => { at = score = 0; ask(true); } }, 'Ride again')); h.focus({ preventScroll: true });
}
ask();

// Departure board
const clock = $('#clock'), tick = () => (clock.textContent = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })); tick(); setInterval(tick, 5000);
const board = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; board.disconnect(); if (still()) return; $$('.flip').forEach((f, r) => { const t = f.textContent, show = el('span', { ariaHidden: 'true' }, ...[...t].map((ch, i) => { const c = el('i', {}, ch); c.style.setProperty('--i', i + r * 1.6); return c; })); f.replaceChildren(el('span', { className: 'vh' }, t), show); }); play('flap'); }, { threshold: .2 }); board.observe($('.board'));
const STEPS = ['New: readings and English shown', 'Getting there: English hidden', 'Almost: only a harder reading shown', 'Known: no help shown'];
$('#fade').oninput = e => { const v = e.target.value; $('#sample').dataset.step = v; $('#sample-en').classList.toggle('off', v > 0); e.target.setAttribute('aria-valuetext', STEPS[v]); };

// The card
const ic = $('#ic'); let points = 120, hat = 0; const HATS = [['bow', 'a red ribbon'], ['sakura', 'a cherry blossom'], ['onigiri', 'a rice ball'], ['phones', 'headphones'], ['crown', 'a golden crown'], ['kabuto', 'a samurai helmet'], ['scarf', 'a conductor’s scarf'], ['cap', 'the stationmaster’s cap']];
$('.pass').addEventListener('pointermove', e => { if (still() || e.pointerType === 'touch') return; const b = ic.getBoundingClientRect(); ic.style.setProperty('--ry', ((e.clientX - b.left) / b.width - .5) * 22 + 'deg'); ic.style.setProperty('--rx', (.5 - (e.clientY - b.top) / b.height) * 16 + 'deg'); });
$('.pass').addEventListener('pointerleave', () => { ic.style.removeProperty('--rx'); ic.style.removeProperty('--ry'); });
// Drag the card to the reader, or click it, or press Enter on it. It scans the moment it touches, and only counts once, like the real app.
const scan = $('#scan'), says = $('#scan-says'); let scanned = false, sayAgain = 0;
function beep() {
  clearTimeout(sayAgain); scan.classList.remove('good', 'again'); ic.classList.remove('beep'); void ic.offsetWidth;
  if (scanned) { scan.classList.add('again'); says.textContent = 'Already scanned today'; $('#ic-status').textContent = ''; requestAnimationFrame(() => { $('#ic-status').textContent = 'Already scanned today.'; }); play('already'); sayAgain = setTimeout(() => { scan.classList.remove('again'); scan.classList.add('good'); says.textContent = 'You’ve tapped in today'; }, 2600); return; }
  scanned = true; points += 10; $('#points').textContent = points + ' pt'; scan.classList.add('good'); says.textContent = 'Beep! Have a good trip.'; $('#ic-status').textContent = `Tapped in. You have ${points} points.`; play('tap'); ic.setAttribute('aria-label', 'Your NyaPass card. Scan it again');
}
let from = null, moved = false, touching = false, scanning = false;
ic.tabIndex = 0; ic.setAttribute('role', 'button'); ic.setAttribute('aria-label', 'Your NyaPass card. Scan it for 10 points'); ic.classList.add('drag');
const scanNow = async () => { if (scanning) return; if (still()) return beep(); scanning = true; const a = ic.getBoundingClientRect(), b = scan.getBoundingClientRect(); ic.style.translate = `0 ${b.bottom - a.top - 60}px`; await wait(330); beep(); await wait(420); ic.style.translate = ''; await wait(300); scanning = false; };
ic.addEventListener('pointerdown', e => { if (e.button || scanning) return; from = [e.clientX, e.clientY]; moved = false; ic.setPointerCapture(e.pointerId); });
ic.addEventListener('pointermove', e => {
  if (!from) return; const x = e.clientX - from[0], y = e.clientY - from[1]; if (!moved && Math.hypot(x, y) < 6) return;
  moved = true; ic.classList.add('held'); ic.style.translate = `${x}px ${y}px`; const a = ic.getBoundingClientRect(), b = scan.getBoundingClientRect(), on = a.top < b.bottom - 26 && a.bottom > b.top + 26 && a.left < b.right - 40 && a.right > b.left + 40;
  if (on && !touching) beep(); touching = on;
});
for (const t of ['pointerup', 'pointercancel']) ic.addEventListener(t, () => { from = null; touching = false; ic.classList.remove('held'); if (!scanning) ic.style.translate = ''; });
ic.addEventListener('dragstart', e => e.preventDefault());
ic.addEventListener('click', () => { if (moved) moved = false; else scanNow(); });
ic.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!e.repeat) scanNow(); } });
$('#hats').onclick = () => { const [id, name] = HATS[hat++ % HATS.length]; mood($('#hat'), 'h-' + id); $('#ic-status').textContent = `Mike is wearing ${name}.`; play('good'); };
