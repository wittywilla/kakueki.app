// "Today": one button for a balanced session of about 5, 10 or 20 minutes, and practice for whatever keeps going wrong.
import { S, era, ours, h, fill, dueCards, now, dayId, shuffle, silent, setting, LINES, noteGame } from './core.js';
import { startLesson, startReview, practise, play, summary, nextStop, stationState } from './learn.js';
import { halves, reply, scene, pickForm } from './drills.js';
import { sayable, canTalk } from './speak.js';
import { choicesAt } from './stops.js';
import { MANGA } from './manga-data.js';
import { QUESTS } from './quests.js'; import { counted } from './psa-topics.js';
import { setMates } from './sentences.js';

const DAY = 86400000;
// Each size says how many reviews, how many new things, how many lines to hear or say, and what sort of treat.
export const SIZES = { 5: { reviews: 8, fresh: 4, lines: 2, fun: 'quick' }, 10: { reviews: 20, fresh: 0, lines: 2, fun: 'manga' }, 20: { reviews: 40, fresh: 0, lessons: 2, lines: 3, fun: 'quest' } };
// Kept on this device, and fresh each morning.
const key = () => 'kk-today-' + (S.user?.name || '').toLowerCase();
const load = () => { try { const t = JSON.parse(localStorage.getItem(key())); if (t?.day === dayId() && ours(t)) return t; if (t) return { day: dayId(), size: t.size, done: [] }; } catch {} return { day: dayId(), size: 10, done: [] }; };
const save = t => { try { localStorage.setItem(key(), JSON.stringify({ ...t, era: era() })); } catch {} };

// Missed last time, or forgotten again and again and still shaky. The worst come first.
export function trickyCards(at = now()) {
  const score = c => (c.rating === 1 ? 4 : c.rating === 2 && at - c.last < 7 * DAY ? 2 : 0) + (at - c.last < 21 * DAY && c.s < 10 ? Math.min(3, c.lapses || 0) : 0);
  return [...S.cards.values()].filter(c => S.items.has(c.item)).map(c => ({ c, n: score(c) })).filter(x => x.n >= 2).sort((a, b) => b.n - a.n || a.c.s - b.c.s).map(x => x.c);
}
export function startTricky(next) {
  const seen = new Set(), list = trickyCards().filter(c => !seen.has(c.item) && seen.add(c.item)).slice(0, 12); if (!list.length) return;
  // Extra practice only touches the review schedule when something is due, or when it's missed again.
  practise(shuffle(list), { title: 'Tricky ones', source: 'lesson', rate: false, onDone: done => { for (const r of done) if (!r.almost) noteGame(r.item.id, r.skill, !r.misses, 'tricky'); summary({ title: 'That\'s the tricky ones faced', jpTitle: 'よくがんばりました', sound: 'arrived', list: done, more: [next] }); } });
}

// A beginner stays on the Kana line until they know their hiragana, unless they've already started on their level.
export const lineNow = () => { const { other: { hiragana: h }, levels } = S.data.progress, level = setting('level'), l = setting('line') || (h.learned && (h.learned >= h.total || levels[level]?.learned) ? level : 'KANA'); return LINES[l] ? l : 'N5'; };
const recent = n => [...S.cards.values()].filter(c => c.skill === 'recognise' && S.items.has(c.item)).sort((a, b) => b.last - a.last).slice(0, n).map(c => S.items.get(c.item));
// The stops of today's trip, in order.
export function today(size) {
  const z = SIZES[size], due = dueCards().length, hard = trickyCards().length, stop = nextStop(lineNow()) || nextStop('N5'), out = [];
  if (due) out.push({ id: 'review', jp: '復習', name: 'Reviews', about: `${Math.min(due, z.reviews)} to refresh`, run: next => startReview(z.reviews, { next }) });
  else if (hard >= 3) out.push({ id: 'review', jp: '苦手', name: 'Tricky ones', about: `${Math.min(hard, 12)} to face again`, run: next => startTricky(next) });
  if (stop) for (let n = 0; n < (z.lessons || 1); n++) out.push({ id: 'lesson' + (n || ''), jp: '学習', name: stop.name, about: n ? 'One more lesson' : z.fresh ? 'A short lesson' : 'Your next lesson', run: next => startLesson((nextStop(stop.line) || stop).id, undefined, { limit: z.fresh, next }) });
  out.push({ id: 'talk', jp: canTalk() ? '話す' : silent() ? '会話' : '聞く', name: canTalk() ? 'Say it aloud' : silent() ? 'A conversation' : 'Listen', about: 'Lines from what you\'ve studied', run: next => startTalk(z.lines, next) });
  const level = { KANA: 'N5', EK: 'N4', TK: 'N3' }[lineNow()] || lineNow(), turn = [...dayId()].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7), fresh = (list, seen) => { const l = list.filter(x => !seen(x)), from = l.length ? l : list; return from[turn % from.length]; }, game = stop && fresh(choicesAt(S.content, stop).filter(c => c.type === 'Play'), () => false), manga = fresh(MANGA.filter(m => m.level === level && (!S.content.most || m.level >= S.content.most)).length ? MANGA.filter(m => m.level === level) : MANGA.filter(m => m.level === 'N5'), m => S.data.scenes?.[m.id]), rank = Math.min(3, 6 - +level[1]), quest = fresh(counted(QUESTS).filter(q => (q.level || 1) <= rank), q => S.data.scenes?.[q.id]);
  out.push(z.fun === 'quick' && game ? { id: 'fun', jp: '遊ぶ', name: game.name, about: 'A quick game', href: game.href } : z.fun !== 'quest' ? { id: 'fun', jp: '漫画', name: manga.en, about: 'A short manga', href: '#/manga/' + manga.id } : { id: 'fun', jp: '寄道', name: quest.en, about: 'A side quest', href: '#/play/' + quest.id });
  return out;
}
function startTalk(n, next) {
  const mine = recent(30), items = mine.length ? mine : S.items.size ? [...S.items.values()].filter(i => i.kind === 'vocab' && i.level === 'N5').slice(0, 8) : [], ctx = { recent: [], miss: new Map(), right: new Map(), used: new Map() }; setMates([]);
  const steps = canTalk() ? sayable(items, n) : []; for (const make of [scene, reply, halves]) if (steps.length < n || !canTalk()) { const q = make(items, ctx); if (q && steps.length < n + 1) steps.push(q); }
  for (const i of shuffle(items)) { if (steps.length >= n) break; steps.push({ item: i, make: c => pickForm(i, 'check', c) }); }
  play({ title: 'Today', steps, ctx, source: 'lesson', rate: false, onDone: list => summary({ title: 'Nicely done', jpTitle: 'いい感じ', sound: 'arrived', list, more: [next] }) });
}

// The card on the map.
export function todayCard() {
  let t = load(); const box = h('section.today', { 'aria-labelledby': 'today-h' });
  const finish = id => { t = load(); if (!t.done.includes(id)) { t.done.push(id); save(t); } };
  const run = (plan, n) => {
    const s = plan[n]; if (!s) return; if (s.href) { finish(s.id); location.hash = s.href; return; }
    // A part only counts once its last screen has been reached, which is when this button is shown.
    const after = plan.findIndex((x, i) => i > n && !t.done.includes(x.id)), next = h('button.btn.main.wide', { onclick: () => (after < 0 ? (location.hash = '#/') : run(plan, after)) }, after < 0 ? 'Back to the map' : h('span', 'Next: ', plan[after].name));
    new MutationObserver((_, o) => { if (next.isConnected) { finish(s.id); o.disconnect(); } else if (!document.querySelector('.player,.finish,.traindoors')) o.disconnect(); }).observe(document.body, { childList: true, subtree: true });
    s.run(next);
  };
  const draw = () => {
    const plan = today(t.size), at = plan.findIndex(s => !t.done.includes(s.id)), hard = trickyCards().length, begun = plan.some(s => t.done.includes(s.id));
    fill(box, h('header', h('h2', { id: 'today-h' }, 'Today'), h('div.mins', { role: 'group', 'aria-label': 'How long have you got?' }, Object.keys(SIZES).map(m => h('button', { type: 'button', 'aria-pressed': String(+m === t.size), 'aria-label': `About ${m} minutes`, onclick: () => { t.size = +m; save(t); draw(); box.querySelector('[aria-pressed=true]').focus(); } }, `${m} min`)))),
      h('ol', plan.map((s, n) => h('li', { class: t.done.includes(s.id) ? 'done' : n === at ? 'here' : null }, h('i.dot', { 'aria-hidden': 'true' }), h('span', h('b', s.name), h('small', t.done.includes(s.id) ? 'Done' : s.about))))),
      h('button.btn.main.wide', { onclick: () => { if (at < 0) { t.done = []; save(t); return draw(); } run(plan, at); } }, at < 0 ? 'All done. Go round again?' : begun ? `Carry on: ${plan[at].name}` : 'Start today\'s trip'),
      hard >= 3 && h('button.btn.wide.hard', { onclick: () => startTricky() }, `Practise ${Math.min(hard, 12)} tricky ones`));
  };
  draw(); return box;
}
