// Course updates and the refresher that finds your stop.
import { here } from './where.js';
import { h, fill, go, S, $app, api, loadAll, card, record, setting, saveSettings, toast, LINES, pick, shuffle, hush, now, speedBtn, silent, speak, speaker, face } from './core.js';
import { M, startLesson } from './learn.js';
import { stopsOf, begin, answer, nextToAsk, verdict, settled, likely, assumed, kindOf } from './placement.js';
import { fair, wrongFor } from './same.js';
import { hasKanji } from './text.js';
import { arrivalScene } from './diorama.js';
import { mike } from './mascot.js';
const info = () => S.content.course, mine = () => setting('course') || 1;
const added = () => Object.values(info().since).filter(v => v > mine() && v <= info().version).length;
const news = () => info().versions.filter(v => v.version > mine());
// One quiet card on the map. It never blocks a lesson, and "stay" is always an answer.
export function courseNotice() {
  if (info().version <= mine() || (setting('courseAsked') || 0) >= info().version) return null;
  const v = news(), big = v.some(x => x.big), box = h('section.panel.update', h('h2', h('span', { lang: 'ja' }, 'ダイヤ改正'), ' ' + v.at(-1).name), h('p', v.at(-1).note), h('p.muted', `The course has changed, but you won't lose any progress. Carry on as you were, or take a short quiz to see where you fit in now.`),
    h('div.stack', h('a.btn.wide' + (big ? '.main' : ''), { href: '#/placement' }, 'Take the quiz'), h('button.btn.wide' + (big ? '' : '.main'), { onclick: async () => { await saveSettings({ courseAsked: info().version }); box.remove(); toast('No problem, carry on as you were. Look for "new" on the map if you want to see what\'s been added.'); } }, 'Carry on as I was')));
  return box;
}
export function courseSettings() {
  const v = info().versions.at(-1), behind = info().version > mine();
  return h('div.panel.form', h('h2', 'My course'), h('p', `${v.name}, version ${v.version}.`), behind && h('p.muted', `You started on version ${mine()}, so anything added since then is marked "new" on the map.`), S.data.courseError && h('p.err', { role: 'status' }, 'There\'s a mistake in the latest course edit, so you\'re still seeing the version before it. ' + S.data.courseError),
    h('a.btn', { href: '#/placement' }, 'Find my stop'), h('small', 'Take a short quiz, or choose a level yourself. You\'ll see the result before anything changes.'));
}
// ---- finding a stop ----
// What someone can say they've finished, and the stop that comes after it.
const LEVELS = [['', 'Not sure'], ['F', 'A few kana'], ['H', 'Hiragana'], ['K', 'All the kana'], ['N5', 'N5'], ['N4', 'N4'], ['N3', 'N3'], ['N2', 'N2 or above']], NEXT = { K: 'N5', N5: 'N4', N4: 'N3', N3: 'N2', N2: 'N1' };
// A course without the next level, like the demo's, starts at its last stop.
const after = (stops, id) => id === 'H' ? stops.findIndex(s => s.name.startsWith('Katakana')) : NEXT[id] ? (i => i < 0 ? stops.length - 1 : i)(stops.findIndex(s => s.line === NEXT[id])) : 0, called = id => id === 'H' ? 'hiragana' : id === 'K' ? 'all the kana' : id;
// Answers are kept on this device until the result is used, so a reload or a lost connection doesn't throw them away.
const KEPT = () => 'kk-place-' + (S.user?.name || '').toLowerCase(), HOURS = 3600000;
const kept = () => { try { const k = JSON.parse(localStorage.getItem(KEPT())); if (k?.asked?.length && Date.now() - k.ts < 48 * HOURS && k.asked.every(a => S.items.has(a.id))) return k; } catch {} return null; };
const keep = k => { try { k ? localStorage.setItem(KEPT(), JSON.stringify({ ...k, ts: Date.now() })) : localStorage.removeItem(KEPT()); } catch {} };
const many = (n, one = 'word or character', more = 'words and characters') => `${n.toLocaleString()} ${n === 1 ? one : more}`;
// Words show their reading, because this asks about the word and the kanji have questions of their own.
function ask(item, ear) {
  if (item.kind === 'grammar') return M.cloze(item);
  const kana = item.kind === 'kana', word = item.kind === 'vocab', label = i => kana ? i.romaji : i.en, options = shuffle([item, ...wrongFor(item, S.content)]).map(i => ({ node: label(i), ok: i === item }));
  return { title: ear ? 'What did you hear?' : kana ? 'How does this sound?' : word ? 'What does this mean?' : 'What does this kanji mean?', grid: kana, options,
    prompt: () => ear ? h('button.listen', { type: 'button', 'aria-label': 'Play again', onclick: () => speak(item.word) }, speaker()) : h('div.big', { lang: 'ja' }, face(item), word && hasKanji(item.word) && h('span.reading', item.kana)) };
}
export function placement() {
  const stops = stopsOf(S.content), where = new Map(stops.flatMap((s, i) => s.items.map(id => [id, i]))), studied = [...S.cards.values()].some(c => c.skill === 'recognise' && !assumed(c)), fresh = !S.cards.size;
  let run = { level: '', asked: [] }, m, live = true, deaf = false, shownAt = 0;
  const fairId = id => fair(S.items.get(id)), model = () => { m = begin(stops, id => card(id), now(), run.level === 'F' ? 5 : run.level ? after(stops, run.level) : null); for (const a of run.asked) answer(m, where.get(a.id), a.id, a.result, a.ear); };
  const quit = () => { live = false; hush(); document.body.classList.remove('playing'); removeEventListener('hashchange', quit); removeEventListener('keydown', key); }; setTimeout(() => live && addEventListener('hashchange', quit));
  const stage = h('main.stage', { tabindex: -1 }), foot = h('footer.foot'), bar = h('i'), score = h('strong.score', { 'aria-hidden': 'true' }), leave = () => { quit(); go('#/'); }, speed = speedBtn(); speed.hidden = true;
  const key = e => { if (e.isComposing || document.querySelector('dialog[open]')) return; if (e.key === 'Escape') return leave(); const n = +e.key; if (n && document.body.classList.contains('playing')) stage.querySelectorAll('.opts .opt')[n - 1]?.click(); }; addEventListener('keydown', key);
  const player = h('div.player.placing', h('header.phead', h('button.x', { type: 'button', 'aria-label': 'Leave the quiz', onclick: leave }, '×'), h('span.bar', { 'aria-hidden': 'true' }, bar), score, speed), stage, foot);
  const screen = (...kids) => { if (!player.isConnected) fill($app(), player); document.body.classList.add('playing'); hush(); fill(stage, ...kids); stage.querySelector('h1').focus({ preventScroll: true }); };
  const title = (...t) => h('h1', { tabindex: -1 }, ...t);
  function intro() {
    const was = kept(), skip = h('button.btn.quiet.wide', { type: 'button', onclick: () => byHand() }), name = () => { const at = after(stops, run.level), s = stops[at]; skip.textContent = at ? `Skip the quiz and start at ${s.line === 'KANA' ? 'katakana' : s.line}` : 'Skip the quiz and start at the beginning'; skip.hidden = !run.level && !fresh; };
    const opts = LEVELS.map(([id, t]) => h('button.opt', { type: 'button', 'aria-pressed': String(id === run.level), onclick: () => { run.level = id; opts.forEach((b, i) => b.setAttribute('aria-pressed', String(LEVELS[i][0] === id))); name(); } }, h('span', t))); bar.style.width = '0'; score.textContent = ''; speed.hidden = true; name();
    if (was) { screen(h('div.q.place', mike('happy', 120), title('Pick up where you left off?'), h('p', `You've answered ${was.asked.length} so far.`))); fill(foot, h('div.stack', h('button.btn.main.wide', { type: 'button', onclick: () => { run = { level: was.level, asked: was.asked }; model(); next(); } }, 'Carry on'), h('button.btn.wide', { type: 'button', onclick: () => { keep(null); intro(); } }, 'Start again'))); return; }
    screen(h('div.q.place', mike('conductor', 112), title('How far along are you?'), h('p', { id: 'lv' }, studied ? 'We\'ll go by what you\'ve studied here. If you\'ve learned more elsewhere, pick how far you got.' : 'Pick the last one you finished. A rough guess is fine.'), h('div.opts.levels', { role: 'group', 'aria-labelledby': 'lv' }, opts), h('p.muted', 'The quiz is usually 10 to 25 questions. If you don\'t know one, just say so.')));
    fill(foot, h('div.stack', h('button.btn.main.wide', { type: 'button', onclick: () => { run.asked = []; model(); next(); } }, 'Start the quiz'), skip));
  }
  // again is a question to show once more, after going back to it.
  function next(again) {
    if (!live) return; const q0 = again || (settled(m) ? null : nextToAsk(m, fairId)); if (!q0) return end();
    const item = again ? S.items.get(again.id) : pick(stops[q0.stop].items.map(id => S.items.get(id)).filter(i => kindOf(i.id) === q0.kind && !m.used.has(i.id) && fair(i))), stop = where.get(item.id), n = run.asked.length, canHear = !deaf && !silent() && item.kind === 'vocab';
    draw(item, stop, n, canHear && (again ? again.ear : n % 4 === 2));
  }
  function draw(item, stop, n, ear) {
    const q = ask(item, ear); let done = false; here({ item: item.id, step: m.asked.length + 1, open: true });
  speed.hidden = !ear; shownAt = Date.now(); bar.style.width = Math.min(96, n / 22 * 100) + '%'; score.textContent = n + 1;
    const say = r => { if (done || Date.now() - shownAt < 250) return; done = true; run.asked.push({ id: item.id, result: r, ear: !!ear }); answer(m, stop, item.id, r, ear); keep(run); next(); }; // a quick second tap isn't an answer to the next one
    const written = () => { if (done || !live) return; deaf = true; draw(item, stop, n, false); };
    screen(h('div.q', h('h1.qtitle', { tabindex: -1 }, h('span.vh', `Question ${n + 1}. `), q.title), q.prompt(), ear && h('button.btn.quiet.cant', { type: 'button', onclick: written }, 'I can\'t listen right now'), h('div.opts' + (q.grid ? '.grid' : ''), q.options.map((o, i) => h('button.opt', { type: 'button', onclick: () => say(o.ok ? 'right' : 'wrong') }, h('span.key', { 'aria-hidden': 'true' }, i + 1), h('span', o.node))))));
    fill(foot, h('div.row', h('button.btn.quiet', { type: 'button', onclick: () => { if (done) return; done = true; const last = run.asked.pop(); if (!last) return intro(); keep(run.asked.length ? run : null); model(); next(last); } }, 'Back'), h('button.btn.wide', { type: 'button', onclick: () => say('unsure') }, 'I don\'t know')));
    if (ear) { const button = stage.querySelector('.listen'); speak(item.word).then(ok => { if (!ok && button.isConnected) written(); }); } // a line that won't play gives way to the written question
  }
  const byHand = () => { const at = after(stops, run.level); result({ at, mark: at => stops.slice(0, at).flatMap(s => s.items), why: () => NEXT[run.level] || run.level === 'H' ? `You've finished ${called(run.level)}, so this comes next.` : 'The very beginning, with the first five hiragana.' }); };
  function end() {
    const v = verdict(m), of = k => m.asked.filter(a => (a.ear ? 'ear' : kindOf(a.id)) === k), tally = [['kana', 'Kana'], ['vocab', 'Words'], ['ear', 'Listening'], ['kanji', 'Kanji'], ['grammar', 'Grammar']].map(([k, t]) => [t, of(k).filter(a => a.result === 'right').length, of(k).length]).filter(x => x[2]), last = stops.length - 1;
    const why = at => at !== v.at ? (at < v.at ? 'A little earlier than your answers suggest, so it should feel comfortable.' : 'Further on than your answers suggest. You can always come back.') : at === 0 ? 'The very beginning, with the first five hiragana.' : at >= last ? 'You know nearly everything in the course, so this is the last stop.' : v.sure < .6 ? 'Your answers were a bit mixed, so this is our best guess.' : at < m.kana ? 'You know the kana before this stop, and this is where you weren\'t so sure.' : at === m.kana ? 'You know your kana, so it\'s time for your first words.' : 'You know most of what comes before this stop, and less of what comes after.';
    result({ at: v.at, why, tally, mark: at => likely(m, at), missed: m.asked.filter(a => a.result !== 'right').map(a => S.items.get(a.id)) });
  }
  function result({ at: first, why, mark, tally, missed = [] }) {
    hush(); document.body.classList.remove('playing'); let at = first, busy = false; const page = h('main.page.finish.placed', { tabindex: -1 }), head = title(), lead = h('p.lead'), because = h('p'), then = h('p.muted'), err = h('p.err', { role: 'alert' }), scene = h('div'), said = h('p.vh', { role: 'status' });
    const list = h('select', { id: 'where', 'aria-label': 'Start at', onchange: () => show(+list.value, true) }, ['KANA', 'N5', 'N4', 'N3', 'N2', 'N1'].map(l => h('optgroup', { label: LINES[l].name }, stops.map((s, i) => s.line === l && h('option', { value: i }, s.name))))), step = d => () => show(Math.max(0, Math.min(stops.length - 1, at + d * (stops[at].line === 'KANA' ? 1 : 3))), true), less = h('button.btn', { type: 'button', onclick: step(-1) }, 'Earlier'), more = h('button.btn', { type: 'button', onclick: step(1) }, 'Later');
    // What changes if they start here. Only answers can take away something that was counted as known without ever being asked.
    const plan = () => { const known = new Set(mark(at)), before = new Set(stops.slice(0, at).flatMap(s => s.items)); return { known: [...known].filter(id => !card(id)).reverse(), drop: [...S.cards.values()].filter(c => c.skill === 'recognise' && assumed(c) && where.has(c.item) && !known.has(c.item)).map(c => c.item), open: [...before].filter(id => !known.has(id) && (!card(id) || assumed(card(id)))).length }; };
    function show(i, moved) {
      at = i; const s = stops[at], on = stops.filter(x => x.line === s.line), p = plan(); if (scene.dataset.line !== s.line) { scene.dataset.line = s.line; fill(scene, arrivalScene(s.line, mike('proud', 104))); } head.textContent = `Start at “${s.name}”`; lead.textContent = `${LINES[s.line].name}, stop ${on.indexOf(s) + 1} of ${on.length}`; because.textContent = why(at); list.value = at; less.disabled = at === 0; more.disabled = at === stops.length - 1;
      then.textContent = [p.known.length && `We'll count ${many(p.known.length)} before this as known, and check them a few at a time in your reviews.`, p.open && `${p.open === 1 ? 'One' : p.open.toLocaleString()} you might not know yet ${p.open === 1 ? 'stays' : 'stay'} open on the map.`, !fresh && 'You\'ll keep everything you\'ve learned.'].filter(Boolean).join(' '); then.hidden = !then.textContent; if (moved) said.textContent = `${head.textContent}. ${lead.textContent}.`;
    }
    const use = lesson => async e => {
      if (busy) return; busy = true; err.textContent = ''; const b = e.currentTarget, t = b.textContent, s = stops[at], p = plan(); b.textContent = 'Just a moment…';
      try {
        for (let i = 0; i < p.known.length || (!i && p.drop.length); i += 4000) await api('known', { items: p.known.slice(i, i + 4000), from: i, of: p.known.length, drop: i ? [] : p.drop });
        await api('settings', { course: info().version, courseAsked: info().version, line: s.line, start: s.items[0], ...(s.line !== 'KANA' && { level: s.line }) });
        keep(null); await record(run.asked.filter(a => { const c = card(a.id); return c && !p.drop.includes(a.id) && (a.result !== 'right' || c.due <= now()); }).map(a => ({ item: a.id, skill: 'recognise', rating: a.result === 'right' ? 3 : 1, source: 'placement' })));
        await loadAll(); dispatchEvent(new Event('kk-line')); quit(); if (!lesson) return go('#/'); history.replaceState(null, '', '#/'); startLesson(s.id);
      } catch (x) { err.textContent = 'That didn\'t save. ' + x.message; b.textContent = t; busy = false; }
    };
    fill(page, scene, h('p.arrive', { lang: 'ja' }, 'ここから！'), head, lead, because, then,
      tally?.length > 0 && h('ul.tally', { 'aria-label': 'How you did' }, tally.map(([t, r, n]) => h('li', h('strong', t), h('span', `${r} of ${n}`)))),
      h('section.panel.elsewhere', h('h2', 'Want to start somewhere else?'), h('div.row', less, list, more)), said,
      missed.length > 0 && h('details.panel.missed', h('summary', `See the ${missed.length === 1 ? 'one' : missed.length} you didn't get`), h('ul.words', missed.map(i => h('li', h('span', { lang: 'ja' }, face(i), i.kind === 'vocab' && hasKanji(i.word) ? `（${i.kana}）` : i.kind === 'kanji' ? `（${i.kun[0] || i.on[0]}）` : ''), h('span.muted', i.en || i.romaji))))),
      h('p.muted', 'You can do this again any time from Settings.'),
      h('div.stack', err, h('button.btn.main.wide', { 'data-lock': 'level', type: 'button', onclick: use(true) }, 'Start here'), h('div.row', h('button.btn', { type: 'button', onclick: use(false) }, 'See the map'), h('button.btn.quiet', { type: 'button', onclick: fresh ? () => { keep(null); run.asked = []; intro(); } : async () => { keep(null); quit(); await saveSettings({ courseAsked: info().version }); go('#/'); } }, fresh ? 'Go back' : 'Change nothing'))));
    show(first); fill($app(), page); scrollTo(0, 0); head.focus({ preventScroll: true });
  }
  intro();
}
