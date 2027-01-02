// Express challenges: an optional race through a lesson that's already finished, or a whole line. The rules are in express-rules.js, and docs/EXPRESS.md explains them in words.
import { h, add, fill, go, S, $app, api, card, record, now, speak, silent, hush, speaker, jp, wordFace, face, setting, saveSettings, toast, dayId, uid, LINES, shuffle } from './core.js';
import { TIERS, TYPED, PACES, LINE_NEEDS, LINE_TIMES, RUN_POINTS, RUNS_A_DAY, poolOf, draw, settle, decide, isRight, accepts, limitOf, parOf, skillOf, askOf } from './express-rules.js';
import { makeClock } from './clock.js';
import { gapThen } from './sentences.js';
import { buildQ } from './learn.js';
import { closeTo, closeOrder } from './near.js';
import { toKana } from './kana.js';
import { attach } from './keyboard.js';
import { hasKanji } from './text.js';
import { mike } from './mascot.js';
import { rideBar, arrivalScene } from './diorama.js';
import { doors, train } from './train.js';
import { cue, sfx } from './sound.js';
import { stampArt, howEarned } from './stamps.js';

const opt = (k, d) => S.settings[k] ?? d, still = () => matchMedia('(prefers-reduced-motion: reduce)').matches, touch = () => matchMedia('(pointer: coarse)').matches;
const SHORT = ['Rapid', 'Express', 'Limited', 'Bullet'], LOOK = { rapid: '#B8540F', express: '#A3271F', limited: '#7A4FB0', bullet: '#0A5FA0' };
const ja = (t, r) => h('ruby', { lang: 'ja' }, t, h('rt', r)), name = t => `the ${TIERS[t].name}`, secs = ms => (Math.abs(ms) / 1000).toFixed(1), plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
export const clockText = (ms, fine) => { const s = Math.max(0, fine ? Math.round(ms / 100) / 10 : Math.ceil(ms / 1000)); return `${s / 60 | 0}:${(fine ? (s % 60).toFixed(1) : String(s % 60)).padStart(fine ? 4 : 2, '0')}`; };
const spoken = ms => { const s = Math.round(ms / 1000), m = s / 60 | 0; return [m && plural(m, 'minute'), (s % 60 || !m) && plural(s % 60, 'second')].filter(Boolean).join(' '); };
const isMet = id => !!card(id), isNew = id => (S.content.course?.since?.[id] || 1) > (setting('course') || 1), poolFor = scope => poolOf(scope, S.content, isMet, isNew);
const many = () => !S.user.inside && !S.user.desktop, bestOf = scope => S.data.express?.[scope], lineOf = scope => (scope.startsWith('line:') ? scope.slice(5) : S.content.stations.find(s => s.id === scope.slice(0, scope.lastIndexOf('/')))?.line);
const titleOf = scope => { if (scope.startsWith('line:')) return LINES[scope.slice(5)].name; const at = scope.lastIndexOf('/'), st = S.content.stations.find(s => s.id === scope.slice(0, at)); return st.lessons.length > 1 ? `${st.name}, lesson ${+scope.slice(at + 1) + 1}` : st.name; };
const hashOf = scope => '#/express/' + scope.replace(':', '/'), homeOf = scope => (scope.startsWith('line:') ? '#/' : '#/station/' + scope.slice(0, scope.lastIndexOf('/')));
const medal = (t, cls = '') => h('span.xmedal' + cls, { style: `--tier:${LOOK[TIERS[t].id]}`, lang: 'ja', 'aria-hidden': 'true' }, TIERS[t].jp[0]);

// ---- kept on this device: finishes still to be sent, and the best run for each lesson, for racing without a connection ----
const keep = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k + (S.user?.name || '').toLowerCase())) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k + (S.user?.name || '').toLowerCase(), JSON.stringify(v)); } catch {} } }, QUEUE = 'kk-express-', GHOST = 'kk-ghosts-';
const take = r => { S.data.wallet = r.wallet; S.data.scenes = r.scenes; S.data.express = r.express; }, drop = id => keep.set(QUEUE, keep.get(QUEUE, []).filter(x => x.id !== id));
let sending = null;
export function flushExpress() {
  return sending ??= (async () => { await null; const got = new Map(); try { for (const b of keep.get(QUEUE, [])) { try { const r = await api('express/finish', b); take(r); got.set(b.id, r); drop(b.id); } catch (e) { if (!(e.status >= 400 && e.status < 500) || e.status === 401 || e.status === 423) break; drop(b.id); toast(e.message); } } } finally { sending = null; } return got; })();
}
addEventListener('online', () => S.user && flushExpress());

// ---- the ways in ----
export const expressOn = () => opt('express', true) !== false;
const entry = (scope, label) => { const b = bestOf(scope), t = b?.tier ?? -1; return h('a.btn.xentry', { href: hashOf(scope), 'aria-label': `Express: ${label}. ${t >= 0 ? `Your best is ${name(t)}` : b?.runs ? 'Raced before' : 'Not raced yet'}` }, t >= 0 ? medal(t) : h('span.xmedal.none', { 'aria-hidden': 'true' }), h('span', label, h('small', t >= 0 ? TIERS[t].name : b?.runs ? 'Raced' : 'Not raced yet'))); };
export function stationRaces(st) {
  if (!expressOn()) return null; const list = st.lessons.map((_, n) => n).filter(n => poolFor(`${st.id}/${n}`)); if (!list.length) return null;
  return h('section.xways', h('h2', 'Express'), h('p.muted', 'Race through a lesson you\'ve finished. It\'s only for fun, and there\'s never a clock in normal lessons.'), h('div.xentries', list.map(n => entry(`${st.id}/${n}`, st.lessons.length > 1 ? `Lesson ${n + 1}` : 'This lesson'))));
}
export const lineRace = line => (expressOn() && poolFor('line:' + line) ? h('div.xline', entry('line:' + line, `Race the ${LINES[line].name}`)) : null);
export function expressSettings() {
  const tog = (k, d, label, help, on = v => v) => h('label.switch', h('input', { type: 'checkbox', checked: opt(k, d), onchange: e => saveSettings({ [k]: on(e.target.checked) }) }), h('span', h('strong', label), h('small', help)));
  return h('div.panel.form', h('h2', 'Express'), tog('express', true, 'Show Express challenges', 'Timed races through lessons you\'ve finished. Nothing else depends on them.'), tog('expressClock', true, 'Show the clock', 'With this off, you race without seeing the time.'), timePick('Time allowed'), many() && tog('expressBoard', false, 'Join the leaderboard', 'Others on this server who\'ve joined can see your name and your best times, and nothing else. Turn it off and you\'re gone from it straight away.'));
}
function timePick(label, then = () => {}) {
  const row = h('div', PACES.map(p => h('button', { type: 'button', 'aria-pressed': String(opt('expressPace', 1) === p), onclick: e => { row.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); saveSettings({ expressPace: p }); then(); } }, p === 1 ? 'Normal' : `${p}×`)));
  return h('fieldset.seg', h('legend', label), row, h('small', 'More time, and exactly the same rewards.'));
}

// ---- before a race ----
const input = () => (touch() ? 'touch' : 'keys'), asking = scope => askOf({ scope, input: input(), pace: opt('expressPace', 1), hear: !silent(), typing: setting('typing') !== 'never' });
const drawn = scope => ({ questions: draw({ ...asking(scope), pool: poolFor(scope), items: S.items, content: S.content, met: isMet }), input: input(), pace: asking(scope).pace });
export function expressPage(page, a, b) {
  const scope = a === 'line' ? 'line:' + b : `${a}/${b}`, pool = poolFor(scope), line = lineOf(scope); if (!line) return void (location.hash = '#/'); page.dataset.line = line; page.classList.add('xpage');
  if (!pool) return void add(page, h('a.backlink', { href: homeOf(scope) }, 'Back'), h('h1', 'Express'), h('div.nothing', mike('think', 120), h('p', a === 'line' ? `Finish ${plural(LINE_NEEDS, 'lesson')} on this line first. Then you can race them all together.` : 'Finish this lesson once first. Then you can race it as often as you like.')));
  flushExpress().then(r => r.size && page.isConnected && show());
  const mine = bestOf(scope); let aim = Math.min(3, (mine?.tier ?? -1) + 1); const guess = drawn(scope), par = guess.questions.reduce((n, q) => n + parOf(q, S.items, guess.input), 0), worth = TIERS.map(t => t.points * (a === 'line' ? LINE_TIMES : 1));
  const rows = h('div.xtiers', { role: 'radiogroup', 'aria-label': 'Aim for' }), head = h('div.xbest');
  const show = () => {
    const best = bestOf(scope), pace = opt('expressPace', 1); fill(head, best?.final ? [h('span', 'Your best'), h('strong', clockText(best.final, true)), best.tier >= 0 && h('span', TIERS[best.tier].name)] : h('span', plural(guess.questions.length, 'question'), ', a new mix every time'));
    fill(rows, TIERS.map((t, i) => h('button.xtier', { type: 'button', role: 'radio', 'aria-checked': String(i === aim), tabindex: i === aim ? 0 : -1, style: `--tier:${LOOK[t.id]}`, onclick: () => { aim = i; show(); rows.children[i].focus({ preventScroll: true }); }, onkeydown: e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); rows.children[(i + d + 4) % 4].click(); } } },
      h('span.xname', ja(t.jp, t.kana), h('b', t.name)), h('span.xneed', h('strong', clockText(limitOf(i, par, pace))), h('small', t.right === 100 ? 'all right' : `${t.right}% right`)), h('span.xgot', (best?.tier ?? -1) >= i ? [h('span', { 'aria-hidden': 'true' }, '✓'), h('span.vh', 'Done')] : `+${worth[i]}`, (best?.tier ?? -1) < i && h('small', 'points')))));
  };
  show(); const clock = h('label.switch', h('input', { type: 'checkbox', checked: opt('expressClock', true), onchange: e => saveSettings({ expressClock: e.target.checked }) }), h('span', h('strong', 'Show the clock'), h('small', 'You can also tap the clock during a race to hide it.')));
  const board = h('section.xboard'); if (many()) drawBoard(board, scope);
  add(page, h('a.backlink', { href: homeOf(scope) }, 'Back'), h('header.xhead', h('div', h('p.kicker', 'Express'), h('h1', titleOf(scope)), head), mike('excited', 84)), rows, h('div.stack', h('button.btn.main.wide', { onclick: () => begin(scope, { aim }) }, 'Start the race'), h('button.btn.quiet.wide', { onclick: () => begin(scope, { calm: true }) }, 'Do it without the clock')),
    h('details.xmore', h('summary', 'How it works'), h('ul', h('li', 'Right answers in a row win you time. A miss costs you some, so knowing beats guessing.'), h('li', 'Every mix is a little different, so the exact times change slightly from race to race.'), h('li', 'The clock waits while a recording plays, while you read a correction, and whenever you pause.'), h('li', `Each train pays its points once. Your first ${RUNS_A_DAY} races of the day also earn ${RUN_POINTS} points each.`), h('li', 'Anything you miss comes back in your reviews. Being quick never makes a word count as better known.'))),
    h('section.panel.form', timePick('Time allowed', show), clock), board);
}
async function drawBoard(box, scope) {
  const joined = opt('expressBoard', false); if (!joined) return void fill(box, h('h2', 'Leaderboard'), h('p.muted', 'See how you compare with others on this server who\'ve joined. They\'ll see your name and best time, and nothing else. You can leave at any time.'), h('button.btn', { onclick: async () => { await saveSettings({ expressBoard: true }); drawBoard(box, scope); } }, 'Join the leaderboard'));
  let r; try { r = await api('express/board?scope=' + encodeURIComponent(scope)); } catch { return void fill(box, h('h2', 'Leaderboard'), h('p.muted', 'The leaderboard needs a connection.')); }
  fill(box, h('h2', 'Leaderboard'), r.rows.length ? h('ol.xrows', r.rows.map(x => h('li' + (x.you ? '.you' : ''), { value: x.place }, h('span', x.place), h('b', x.name, x.you && h('small', ' you')), h('span', clockText(x.time, true))))) : h('p.muted', 'No times yet. Yours could be the first.'), h('p.muted.xsmall', 'Mixes differ a little, so times here are evened out. Races with long pauses aren\'t listed.'), h('button.btn.quiet', { onclick: async () => { await saveSettings({ expressBoard: false }); drawBoard(box, scope); } }, 'Leave the leaderboard'));
}

// ---- a race ----
async function begin(scope, { aim = 0, calm = false } = {}) {
  let run; const old = keep.get(GHOST, {})[scope];
  try { run = await api('express/start', asking(scope)); } catch (e) { if (e.status) return toast(e.message); run = { id: uid().replace(/[^\w-]/g, ''), scope, ...drawn(scope), ghost: old || null }; }
  if (!run.ghost && old && bestOf(scope)?.even) run.ghost = old; await doors(() => race(run, { aim, calm })); // the doors close on the old page and open on the race
}
const LINES_ON = { meaning: 'What does this mean?', hear: 'What did you hear?', choose: 'Choose the Japanese', read: 'Type the reading', write: 'Type it in Japanese', sound: 'How does this sound?', type: 'Type the sound in romaji', kmean: 'What does this kanji mean?', kpick: 'Choose the kanji', gap: 'Fill in the gap', order: 'Put the words in order' };
const big = t => h('div.big' + ([...t].length > 7 ? '.long' : [...t].length > 4 ? '.mid' : ''), { lang: 'ja', style: `--n:${[...t].length}` }, t), gapSrc = e => /\{([^}]+)\}/.exec(e.jp)[1];
function view(q) {
  const i = S.items.get(q.i), e = i.examples?.[q.e], kb = x => h('span.jp.kbig', { lang: 'ja' }, x.char), label = { meaning: x => x.en, hear: x => x.en, choose: x => h('span', wordFace(x)), sound: x => x.romaji, sign: kb, kmean: x => x.en, kpick: kb }[q.f], v = { title: q.f === 'sign' ? `Which one is "${i.romaji}"?` : LINES_ON[q.f], item: i, grid: ['sound', 'sign', 'kpick'].includes(q.f) };
  if (q.f === 'gap') { const [a, b] = e.jp.split(/\{[^}]+\}/), src = [gapSrc(e), ...e.wrong]; return { ...v, prompt: h('div', h('p.sentence', jp(a), gapThen(b)), h('p.muted', e.en)), options: q.o.map(o => ({ id: o, node: jp(src.find(s => plainOf(s) === o)) })), full: e.jp.replace(/[{}]/g, ''), en: e.en }; }
  if (q.f === 'order') { const x = buildQ(e.jp.replace(/[{}]/g, ''), e.en); let t = shuffle(x.tiles); if (t.every((y, n) => y === x.tiles[n])) t = [...t.slice(1), t[0]]; return { ...v, prompt: h('div.cue', e.en), tiles: t, want: x.tiles.map(y => y.t), full: e.jp.replace(/[{}]/g, ''), en: e.en }; }
  if (q.o) v.options = q.o.map(o => ({ id: o, node: label(S.items.get(o)) })); else v.accept = accepts(q, i, S.items);
  v.prompt = q.f === 'hear' ? null : ['choose', 'write', 'kpick'].includes(q.f) ? h('div.cue', i.en) : q.f === 'sign' ? h('div.cue', i.romaji) : big(i.word || i.phrase || i.char); return v;
}
const plainOf = s => buildQ(s, '').answer;
// The right answer, with its reading and meaning.
const answerOf = q => { const i = S.items.get(q.i), v = ['gap', 'order'].includes(q.f) && view(q); return v ? h('span.xans', jp(v.full), h('small', v.en)) : i.kind === 'kana' ? h('span.xans', h('b', { lang: 'ja' }, i.char), h('small', i.romaji)) : i.kind === 'kanji' ? h('span.xans', h('b', i.char && ja(i.char, i.kun[0] || i.on[0])), h('small', i.en)) : h('span.xans', hasKanji(i.word || i.phrase) ? ja(i.word || i.phrase, i.kana) : h('b', { lang: 'ja' }, face(i)), h('small', i.en)); };
// The same with its reading on top, except for what was typed, which is shown as it was typed.
const chosen = (q, g) => { const s = givenOf(q, g), i = q.o && q.f !== 'gap' && S.items.get(g), k = i && (i.kana || i.kun?.[0] || i.on?.[0]); return !/[ぁ-ヿ一-龠]/.test(s) ? h('span', s) : k && hasKanji(s) ? ja(s, k) : TYPED.includes(q.f) ? h('span', { lang: 'ja' }, s) : jp(s); };
const givenOf = (q, g) => (g === null || g === undefined ? null : Array.isArray(g) ? g.join('') : q.o && q.f !== 'gap' ? (i => (['choose', 'sign', 'kpick'].includes(q.f) ? i.word || i.phrase || i.char : i.en || i.romaji))(S.items.get(g)) : g);

export function race(run, { aim = 0, calm = false }) {
  document.body.classList.add('playing'); hush(); const { scope, questions, pace } = run, n = questions.length, line = lineOf(scope), par = questions.reduce((s, q) => s + parOf(q, S.items, run.input), 0), ghost = !calm && run.ghost?.splits?.length ? run.ghost.splits.map(x => x * par / run.ghost.par) : null;
  const answers = [], noted = new Map(); let at = -1, open = false, slip = false, from = 0, timed = !calm, goal = timed ? aim : -1, row = 0, misses = 0, finished = false, later = 0, plays = 0, covered = null, onKey = null, lead = null, show = opt('expressClock', true);
  const band = rideBar(n, line, false), told = h('p.vh', { role: 'status' }), note = h('p.xnote', { 'aria-hidden': 'true' }), ghostCar = ghost && !still() && h('span.band-train.xghost', { 'aria-hidden': 'true' }); if (ghostCar) { ghostCar.innerHTML = train(0, 1); band.el.append(ghostCar); } // only ever our own drawing
  const time = h('b'), what = h('small'), clockBtn = h('button.xclock', { type: 'button', onclick: () => { show = !show; paint(); } }, time, what), stage = h('main.stage', { tabindex: -1 }), foot = h('footer.foot'), cover = h('div.xcover', { hidden: true });
  const say = t => { told.textContent = ''; setTimeout(() => (told.textContent = t), 30); }, flash = t => { note.textContent = t; clearTimeout(flash.t); flash.t = setTimeout(() => (note.textContent = lead || ''), 1800); };
  const clock = makeClock({ every: 200, onTick: () => { paint(); if (ghostCar) ghostCar.style.setProperty('--p', ghostAt(clock.used())); }, onEnd: () => passed(), marks: [30000, 10000], say: (_, left) => show && say(`${Math.round(left / 1000)} seconds left for ${name(goal)}`) });
  const ghostAt = ms => { let k = ghost.findIndex(s => s > ms); if (k < 0) return 1; const a = k ? ghost[k - 1] : 0; return (k + (ms - a) / Math.max(1, ghost[k] - a)) / ghost.length; }, ghostTime = k => { const x = k / n * ghost.length, i = Math.floor(x), a = i ? ghost[i - 1] : 0; return a + (x - i) * ((ghost[i] ?? a) - a); };
  function paint() {
    if (!timed) { clockBtn.hidden = true; return; } const t = !show ? '··' : clockText(goal < 0 ? clock.used() : clock.left()); if (time.textContent !== t) time.textContent = t; const w = goal < 0 ? 'so far' : SHORT[goal]; if (what.textContent !== w) what.textContent = w;
    clockBtn.style.setProperty('--tier', goal < 0 ? 'var(--rim)' : LOOK[TIERS[goal].id]); clockBtn.setAttribute('aria-label', show ? `${goal < 0 ? spoken(clock.used()) + ' so far' : `${spoken(clock.left())} left for ${name(goal)}`}. Hide the clock` : 'Show the clock');
  }
  const possible = t => (n - misses) * 100 >= n * TIERS[t].right, lower = why => {
    const was = goal; while (goal >= 0 && (!possible(goal) || limitOf(goal, par, pace) <= clock.used())) goal--; if (goal === was) return; clock.setLimit(goal < 0 ? null : limitOf(goal, par, pace)); paint();
    if (goal >= 0) { flash(`Next up: ${TIERS[goal].name}`); say(`Now aiming for ${name(goal)}`); if (why) cue('xswitch'); } else if (why) offer();
  };
  // A limit has gone by. The next train along is already on its way, and nobody has to hurry after the last one.
  const passed = () => { if (!finished && goal >= 0) lower(true); };
  const offer = () => sheetOver('xgone', h('h2', { tabindex: -1 }, 'No hurry from here'), h('p', 'The last timed train has gone, and the rest of the questions are still yours. Would you like to finish without the clock?'), [['Finish without the clock', () => { untime(); }, true], ['Keep the clock on', () => {}]], 'happy');
  const untime = () => { timed = false; clock.hold('off'); ghostCar?.remove(); lead = null; note.textContent = ''; paint(); };
  const pause = (title = 'Paused') => sheetOver('hidden', h('h2', { tabindex: -1 }, title), h('p', timed ? 'The clock has stopped. Take as long as you like.' : 'Take as long as you like.'), [['Carry on', () => {}, true], timed && ['Finish without the clock', untime], ['Leave', () => leave()]], 'sleepy');
  // The questions are out of sight while the clock is stopped.
  function sheetOver(why, title, text, buttons, mood) {
    if (covered || finished) return; clock.hold(why); hush(); const back = document.activeElement, key = onKey; onKey = null; covered = () => { covered = null; cover.hidden = true; fill(cover); stage.style.visibility = foot.style.visibility = ''; onKey = key; clock.release(why); (back?.isConnected && back !== document.body ? back : stage).focus({ preventScroll: true }); };
    stage.style.visibility = foot.style.visibility = 'hidden'; fill(cover, h('div.xcard', { role: 'dialog', 'aria-label': title.textContent }, mike(mood, 96), title, text, h('div.stack', buttons.filter(Boolean).map(([t, f, main]) => h('button.btn.wide' + (main ? '.main' : '.quiet'), { onclick: () => { covered?.(); f(); } }, t))))); cover.hidden = false; cover.querySelector('.btn').focus({ preventScroll: true });
  }
  const away = () => document.hidden && at >= 0 && pause('Your train waited for you'), keys = e => { if (e.isComposing) return; if (e.key === 'Escape') { e.preventDefault(); return covered ? covered() : pause(); } if (!e.repeat) onKey?.(e); };
  const cleanup = () => { finished = true; clearTimeout(later); clearTimeout(flash.t); clock.stop(); hush(); document.body.classList.remove('playing'); removeEventListener('keydown', keys); removeEventListener('hashchange', cleanup); document.removeEventListener('visibilitychange', away); }, leave = () => { cleanup(); go(hashOf(scope)); };
  addEventListener('keydown', keys); document.addEventListener('visibilitychange', away); setTimeout(() => !finished && addEventListener('hashchange', cleanup));
  band.el.append(note); fill($app(), h('div.player.xrace' + (calm ? '.calm' : ''), h('header.phead', h('button.x', { 'aria-label': 'Pause or leave', onclick: () => pause() }, '×'), band.el, clockBtn), stage, foot, cover, told)); if (timed) clock.setLimit(limitOf(goal, par, pace)); paint();
  // What a race tells the review schedule. A miss always counts. A right answer only counts for a word that was due, and never as more than "good", however quick it was.
  const tell = (q, ok, slipped) => { const k = skillOf(q, S.items.get(q.i)), c = card(q.i, k), id = q.i + k; if (noted.get(id) === 'miss' || (ok && noted.has(id))) return; if (ok ? c && c.due <= now() : !(c && c.rating === 1 && c.due > now())) record([{ item: q.i, skill: k, rating: !ok ? 1 : slipped ? 2 : 3, source: 'express' }]); noted.set(id, ok ? 'right' : 'miss'); };

  function next() {
    if (finished) return; at++; band.set(at); hush(); onKey = null; foot.className = 'foot'; fill(foot); stage.scrollTop = 0; if (at === n) return end(); const q = questions[at], v = view(q), i = v.item; open = true; slip = false; plays = 0; clock.hold('page');
    const body = h('div.q', h('h1.qtitle', h('span.vh', `Question ${at + 1} of ${n}. `), h('span', v.title)), v.prompt), done = g => { if (open) answer(q, v, g, body); };
    const play = async () => { const mine = ++plays; if (mine <= 2) clock.hold('audio' + mine); const ok = await speak(i.word || i.phrase); clock.release('audio' + mine); if (!finished && at < n && questions[at] === q && mine === plays && !ok && !covered && open) body.querySelector('.listen')?.replaceWith(big(i.kana)); }; // if it can't be played, it's written out instead
    if (q.f === 'hear') body.append(h('button.listen', { type: 'button', 'aria-label': 'Play again', onclick: play }, speaker()));
    if (v.options) {
      const bs = v.options.map((o, k) => h('button.opt', { type: 'button', onclick: () => { if (!open) return; const ok = isRight(q, o.id, S.items); bs.forEach((b, j) => { b.disabled = true; if (isRight(q, v.options[j].id, S.items)) { b.classList.add('ok'); b.append(h('span.mark', { 'aria-hidden': 'true' }, '✓')); } }); if (!ok) { bs[k].classList.add('no'); bs[k].append(h('span.mark', { 'aria-hidden': 'true' }, '✗')); } done(o.id); } }, h('span.key', { 'aria-hidden': 'true' }, k + 1), h('span', o.node)));
      body.append(h('div.opts' + (v.grid ? '.grid' : ''), bs)); onKey = e => bs[+e.key - 1]?.click();
    } else if (v.accept) {
      const ime = q.f !== 'type', box = h('input.type', { type: 'text', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', lang: ime ? 'ja' : 'en', 'aria-label': v.title, placeholder: ime ? 'Type romaji or kana' : 'romaji' }); let composing = false; box.addEventListener('compositionstart', () => (composing = true)); box.addEventListener('compositionend', () => (composing = false));
      if (ime) box.addEventListener('input', () => { if (composing) return; const t = toKana(box.value, false); if (t !== box.value) box.value = t; });
      const kb = ime && attach(box, { kanaOnly: q.f === 'read', submit: () => submit() }), submit = () => { if (composing || !open) return; if (kb) kb.finish(); const raw = box.value.trim(); if (!raw) return box.focus(); const ok = isRight(q, raw, S.items); if (!ok && !slip && closeTo(raw, v.accept, !ime)) { box.classList.add('near'); nudge('Check it once more.'); return box.focus(); } box.disabled = true; box.classList.remove('near'); box.classList.add(ok ? 'ok' : 'no'); done(raw); };
      box.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); e.stopPropagation(); if (!e.repeat) submit(); } }); add(body, box, kb && kb.bar); fill(foot, h('div.row', h('button.btn.quiet', { onclick: () => { box.disabled = true; done(null); } }, 'Don\'t know'), h('button.btn.main', { onclick: submit }, 'Check')), kb && kb.panel); setTimeout(() => !covered && box.focus(), 30);
    } else {
      const mine = h('div.train', { 'aria-label': 'Your sentence', lang: 'ja' }), yard = h('div.yard', { lang: 'ja' }), move = b => { if (!open) return; const on = b.parentNode === yard; (on ? mine : yard).append(b); cue(on ? 'place' : 'pick'); }, cars = v.tiles.map((t, k) => { const b = h('button.car', { type: 'button', onclick: () => move(b) }, h('span.key', { 'aria-hidden': 'true' }, k + 1), jp(t.s)); b.t = t.t; return b; }); add(yard, cars);
      const check = () => { if (!open) return; if (yard.children.length) { mine.classList.remove('shake'); void mine.offsetWidth; mine.classList.add('shake'); return; } const got = [...mine.children].map(b => b.t); if (!isRight(q, got, S.items) && !slip && closeOrder(v.want, got)) { mine.classList.add('near'); return nudge('Two words are in each other\'s place.'); } mine.classList.remove('near'); cars.forEach(c => (c.disabled = true)); done(got); };
      add(body, h('div.rail', mine), yard); fill(foot, h('div.row', h('button.btn.main', { onclick: check }, 'Check'))); onKey = e => { const b = cars[+e.key - 1]; if (b) move(b); else if (e.key === 'Backspace' && mine.lastElementChild) { e.preventDefault(); move(mine.lastElementChild); } else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') { e.preventDefault(); check(); } };
    }
    fill(stage, body); if (!v.accept) stage.focus({ preventScroll: true }); from = clock.used(); if (q.f === 'hear') play(); setTimeout(() => clock.release('page'), 60); // the clock waits until the question is on show
  }
  // Nearly right: one more go, and the clock keeps running.
  function nudge(text) { slip = true; cue('near'); foot.classList.add('near'); foot.querySelector('.verdict')?.remove(); foot.prepend(h('div.verdict', { role: 'status' }, h('i.lamp', { 'aria-hidden': 'true' }), h('strong', h('span', { lang: 'ja' }, 'おしい！'), ' Nearly'), h('p', text))); }
  function answer(q, v, g, body) {
    open = false; onKey = null; hush(); for (let k = 1; k <= plays; k++) clock.release('audio' + k); const ms = Math.round(clock.used() - from); clock.hold('between'); answers.push({ g: g ?? null, ms, ...(slip && { slip: true }) }); const sum = settle(questions.slice(0, at + 1), answers, S.items, run.input), me = sum.each[at], ok = me.ok; row = ok && !me.slip ? row + 1 : 0; if (!ok) misses++; tell(q, ok, me.slip);
    if (timed) { clock.set(clock.used() + me.plus - me.less); if (ghost) { const d = ghostTime(at + 1) - sum.final, was = lead; lead = Math.abs(d) < 50 ? 'Level' : `${secs(d)} s ${d > 0 ? 'ahead' : 'behind'}`; if (was && /behind/.test(was) && d > 50) sfx('xpass'); } }
    band.set(at + 1); if (goal >= 0 && !possible(goal)) lower(false); paint();
    if (ok) { const shine = row > 2; cue(me.slip ? 'saved' : shine ? 'run' + Math.min(3, row - 2) : 'good'); foot.classList.remove('near'); foot.querySelector('.verdict')?.remove(); flash(timed && me.less ? `${row} in a row, −${secs(me.less)} s` : shine ? `${row} in a row` : lead || 'Right'); say('Right'); later = setTimeout(go2, 480); return; }
    cue('miss'); flash(lead || ''); foot.className = 'foot no'; const on = h('button.btn.main.no', { onclick: () => go2() }, 'Continue');
    fill(foot, h('div.peek', mike('happy', 64)), h('div.verdict', { role: 'status' }, h('i.lamp', { 'aria-hidden': 'true' }), h('strong', h('span', { lang: 'ja' }, 'ドンマイ！'), timed && h('span.xcost', ` +${secs(me.plus)} s`)), h('p', answerOf(q))), h('div.row', on)); on.focus({ preventScroll: true });
    requestAnimationFrame(() => (stage.querySelector('.opt.no') || stage.querySelector('.opt.ok'))?.scrollIntoView({ block: 'nearest' }));
  }
  // If a pause was opened between two questions, the next one waits for it to close.
  function go2() { if (finished) return; if (covered) { later = setTimeout(go2, 200); return; } next(); clock.release('between'); }
  async function end() {
    clock.stop(); const body = { id: run.id, answers, clock: timed ? 'on' : 'off', day: dayId(), run: { scope, questions, input: run.input, pace } }, prev = bestOf(scope), guess = decide({ ...run, started: null }, body, prev ? { ...prev, board: null, par: 1, splits: [] } : null, S.items, now());
    keep.set(QUEUE, [...keep.get(QUEUE, []), body]); fill(stage, h('p.boot', { role: 'status' }, 'Adding up your time…')); const got = (await flushExpress()).get(run.id) || (keep.get(QUEUE, []).some(x => x.id === run.id) ? (await flushExpress()).get(run.id) : null); if (finished) return; cleanup();
    const r = got || { ...guess.result, points: null, stamps: [] }; if (!got) S.data.express = { ...S.data.express, [scope]: { tier: guess.keep.tier, final: guess.keep.final, even: guess.keep.even, runs: guess.keep.runs } };
    if (r.timed && (r.first || r.beat)) keep.set(GHOST, { ...keep.get(GHOST, {}), [scope]: { final: r.final, even: r.even, par: r.par, splits: r.splits } }); results(run, answers, r, { ghost, saved: !keep.get(QUEUE, []).some(x => x.id === run.id), prev, calm });
  }
  // Three, two, one. It's said as well as shown, and the clock starts with the first question.
  let count = 3; const ready = () => { if (finished) return; if (covered) { later = setTimeout(ready, 200); return; } if (!count) { cue('xgo'); clock.start(); return next(); } fill(stage, h('div.xready', h('p', calm ? 'Without the clock' : ['Aim for ', h('b', TIERS[goal].name), h('small', `${clockText(limitOf(goal, par, pace))} for ${n} questions`)]), h('div', { role: count === 3 ? 'status' : null, 'aria-label': count === 3 ? 'Starting in three seconds' : null }, count))); cue('xtick'); count--; later = setTimeout(ready, 700); };
  if (calm) { clock.hold('off'); clock.start(); next(); } else ready();
}

// ---- after a race ----
const NAMES = { rapid: ['かいそく', 'Rapid'], express: ['きゅうこう', 'Express'], limited: ['とっきゅう', 'Limited Express'], bullet: ['しんかんせん', 'Bullet Train'], clean: ['ノーミス', 'Not one miss'], ghost: ['じこベスト', 'Personal best'], line: ['ぜんせん', 'The whole line'], calm: ['マイペース', 'At my own pace'] };
const pic = (k, got = true) => { const e = h('div.print' + (got ? '' : '.none')); e.innerHTML = stampArt('express', k, got); return e; }; // only ever our own drawings
export const expressStamps = () => { const got = S.data.scenes?.express || {}, all = Object.keys(NAMES); return !expressOn() && !Object.keys(got).length ? null : h('section.stampset', h('h2', 'Express ', h('small', `${all.filter(k => got[k]).length} of ${all.length}`)), h('ul.stamps', all.map(k => h('li', h('div.stamp' + (got[k] ? '.got' : ''), pic(k, !!got[k]), got[k] ? [h('b', { lang: 'ja' }, NAMES[k][0]), h('span', NAMES[k][1]), h('small', howEarned('express', k))] : h('span', 'Not found yet')))))); };
export const expressTotals = () => (expressOn() || S.data.scenes?.express ? [Object.keys(S.data.scenes?.express || {}).length, Object.keys(NAMES).length] : [0, 0]);

function results(run, answers, r, { ghost, saved, prev, calm }) {
  const { questions, scope, pace } = run, n = r.n, s = settle(questions, answers, S.items, run.input), t = r.tier, up = t + 1, title = !r.timed ? 'You made it to the end' : t >= 0 ? `You caught ${name(t)}!` : r.beat ? 'Your best time yet' : 'You made it to the end', tierUp = t > (prev?.tier ?? -1);
  // What would bring the next train into reach: time, or answers.
  const gap = up < 4 && r.timed ? { ms: r.final - limitOf(up, r.par, pace), more: Math.ceil(n * TIERS[up].right / 100) - r.right } : null, hint = gap && (gap.more > 0 ? `${gap.more === 1 ? 'One more right answer' : `${gap.more} more right answers`}${gap.ms > 0 ? ` and ${secs(gap.ms)} s` : ''} would catch ${name(up)}.` : gap.ms > 0 ? `${secs(gap.ms)} s faster would catch ${name(up)}.` : null);
  const missed = questions.map((q, k) => ({ q, g: answers[k]?.g, k })).filter(x => !s.each[x.k].ok), costly = s.each.map((e, k) => ({ ...e, k, all: e.ms + e.plus - e.less })).sort((a, b) => b.all - b.par - (a.all - a.par)).filter(x => x.ok && x.all > x.par * .6).slice(0, 3), most = Math.max(...s.each.map(e => e.ms + e.plus));
  const marks = [1, 2, 3, 4].map(f => Math.round(n * f / 4)).filter((x, k, all) => all.indexOf(x) === k), ghostTo = k => { const x = k / n * ghost.length, i = Math.floor(x), a = i ? ghost[i - 1] : 0; return a + (x - i) * ((ghost[i] ?? a) - a); }, gone = k => (k ? s.splits[k - 1] : 0);
  const short = q => { const i = S.items.get(q.i); return ['gap', 'order'].includes(q.f) ? h('span', i.title ? h('span', { lang: 'ja' }, i.title) : '', h('small', i.en)) : answerOf(q); }, board = h('section.xboard'), row = (a, b, c) => h('div', h('dt', a), h('dd', b, c && [' ', h('small', c)]));
  fill($app(), h('main.page.finish.xfinish', { 'data-line': lineOf(scope) }, h('div.xarrive', arrivalScene(lineOf(scope), mike(t >= 2 ? 'love' : t >= 0 || r.beat ? 'proud' : 'cheer', 104)), t >= 0 && h('div.xplate', { style: `--tier:${LOOK[TIERS[t].id]}` }, ja(TIERS[t].jp, TIERS[t].kana))), h('p.arrive', { lang: 'ja' }, t >= 0 ? ja('到着', 'とうちゃく') : ja('お疲れ様', 'おつかれさま')), h('h1', { tabindex: -1 }, title),
    r.timed && h('p.xtime', h('strong', { 'aria-label': spoken(r.final) }, clockText(r.final, true)), r.beat && h('span.xtag', 'Personal best'), r.first && h('span.xtag', 'First time set')), h('p.lead', `${r.right} of ${n} right`, r.longest > 2 && `, ${r.longest} in a row`, '.'), hint && h('p.xhint', hint),
    (r.stamps.length > 0 || r.points > 0) && h('div.xwon', r.stamps.length > 0 && h('ul', { 'aria-label': 'New stamps' }, r.stamps.map(k => h('li', h('div.slam', pic(k)), h('span', NAMES[k][1])))), r.points > 0 && h('p', h('b', `+${r.points}`), ' points on your card')), !saved && h('p.note', 'You\'re offline, so this run is waiting on your device. Any points and stamps arrive when you\'re back.'),
    h('div.stack', h('button.btn.main.wide', { onclick: () => begin(scope, { aim: Math.min(3, Math.max(t, prev?.tier ?? -1) + 1), calm }) }, calm ? 'Go again' : 'Race again'), h('a.btn.wide', { href: homeOf(scope) }, scope.startsWith('line:') ? 'Back to the map' : 'Back to the stop')),
    missed.length > 0 && h('section.panel', h('h2', 'Worth another look'), h('p.muted', 'These are in your reviews now.'), h('ul.xmissed', missed.map(({ q, g }) => h('li', answerOf(q), givenOf(q, g) ? h('small', TYPED.includes(q.f) ? 'You typed ' : 'You chose ', chosen(q, g)) : h('small', 'You skipped this one'))))),
    r.timed && h('section.panel', h('h2', 'Your time'), h('dl.xsum', row('On the clock', clockText(s.used, true)), s.added > 0 && row('Misses', `+${secs(s.added)} s`), s.bonus > 0 && row('Answers in a row', `−${secs(s.bonus)} s`), row('Total', clockText(s.final, true))),
      h('h3', 'Question by question'), h('ol.xbars', { role: 'img', 'aria-label': `${n} questions. ${costly.length ? `The slowest was number ${costly[0].k + 1}.` : ''}` }, s.each.map(e => h('li' + (e.ok ? e.slip ? '.slip' : '' : '.miss'), h('i', { style: `height:${Math.max(3, e.plus / most * 100).toFixed(1)}%`, hidden: !e.plus }), h('b', { style: `height:${Math.max(4, e.ms / most * 100).toFixed(1)}%` })))), h('p.xkey', h('span', h('i.a'), 'Your answer'), s.slips > 0 && h('span', h('i.b'), 'Second go'), s.right < n && h('span', h('i.c'), 'Added for a miss')),
      h('h3', ghost ? 'Against your best' : 'Your splits'), h('dl.xsum', marks.map(k => { const d = ghost ? ghostTo(k) - gone(k) : 0; return row(k === n ? 'Finish' : `After ${k}`, clockText(gone(k), true), ghost && (Math.abs(d) < 50 ? 'level' : `${secs(d)} s ${d > 0 ? 'ahead' : 'behind'}`)); })),
      costly.length > 0 && [h('h3', 'What took longest'), h('ul.xmissed', costly.map(x => h('li', short(questions[x.k]), h('small', `${secs(x.ms)} s${x.plus ? `, +${secs(x.plus)} s` : ''}`))))]), many() && r.timed && board));
  scrollTo(0, 0); cue(t >= 0 && (tierUp || r.beat) ? 'x' + TIERS[t].id : 'arrived'); $app().querySelector('h1').focus({ preventScroll: true }); if (many() && r.timed) drawBoard(board, scope);
}
