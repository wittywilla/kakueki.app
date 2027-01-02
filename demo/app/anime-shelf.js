// Works out what's on the anime shelf: the series of each level from easiest to hardest, and what someone should watch next. It draws nothing.
import { ANIME } from './anime-list.js';
import { ORDER, WATCH } from './anime-order.js';
import { isWatched, placeIn, stateOf, lastTouched, nextIn } from './watched.js';
export const LEVELS = ['NEW', 'N5', 'N4', 'N3', 'N2', 'N1'];
const bare = t => t.toLowerCase().replace(/[^a-z0-9]/g, ''), step = new Map(Object.entries(ORDER).flatMap(([level, all]) => all.map((t, i) => [bare(t), { level, step: i + 1, of: all.length }])));
// Where a series stands: { level, step, of }, or null for one that isn't in the plan, which goes last. Found by its name, or by its id.
export const standing = ep => step.get(bare(ep.show)) || step.get(bare(ep.series)) || null;
// Four plain words for how hard it is among the series of its level.
export const hardness = at => (at ? ['easy', 'medium', 'tricky', 'hard'][Math.min(3, Math.floor((at.step - 1) / at.of * 4))] : null);
// { id, level, eps, at }. A series with an episode for another level, such as an introduction for newcomers, is listed there too, after the ones made for it.
let made = null; export function seriesIn(level, list = ANIME) {
  if (made?.list !== list) { const by = new Map(); for (const a of list) (by.get(a.series) || by.set(a.series, []).get(a.series)).push(a); made = { list, all: [...by].map(([id, eps]) => { const at = standing(eps[0]); eps.sort((a, b) => a.n - b.n); return { id, eps, at, level: at?.level || eps.at(-1).level }; }) }; }
  return made.all.filter(s => s.level === level || s.eps.some(a => a.level === level)).sort((a, b) => (a.level !== level) - (b.level !== level) || (a.at?.step ?? 99) - (b.at?.step ?? 99));
}
export const everySeries = list => LEVELS.flatMap(l => seriesIn(l, list).filter(s => s.level === l));
export const seriesOf = (id, list) => everySeries(list).find(s => s.id === id) || null;
// 'new', 'part' or 'watched', for a whole series.
export const seriesState = s => (s.eps.every(a => isWatched(a.id)) ? 'watched' : s.eps.some(a => stateOf(a.id) !== 'new') ? 'part' : 'new');

// ---------- The order to watch in ----------
// Most series tell one long story, so they're watched in order. In some, every episode stands alone (@ watch any order), and some come after another series (@ after).
export const anyOrder = id => !!WATCH[id]?.any;
export const seriesBefore = (s, list) => (WATCH[s.id]?.after && seriesOf(WATCH[s.id].after, list)) || null;
// The episodes of the story itself. One made for another level, such as an introduction for newcomers, isn't a step in it, so nobody is told they missed it.
export const storyOf = s => { const xs = s.eps.filter(a => a.level === s.level); return xs.length ? xs : s.eps; };
const firstNew = s => storyOf(s).find(a => !isWatched(a.id)) || null, latest = (x, y) => lastTouched(y.id) - lastTouched(x.id) || y.n - x.n;
export const finishedSeries = s => !firstNew(s);
// What follows an episode in its own series: the next one that hasn't been watched, or else one that was passed over. Gives { a, why }, or null when they've all been watched.
export function follow(a, list = ANIME) {
  const any = anyOrder(a.series), later = nextIn(a, list); if (later) return { a: later, why: any ? 'another' : 'nextep' };
  const missed = storyOf(seriesOf(a.series, list)).find(x => x.id !== a.id && !isWatched(x.id)); return missed ? { a: missed, why: any ? 'another' : 'missed' } : null;
}
// What to play in one series: the newest place someone stopped, then whatever follows the last one they watched. start: the level they're at, because newcomers begin with the introduction.
export function nextOf(s, start, list = ANIME) {
  const open = s.eps.filter(a => placeIn(a.id)).sort(latest)[0]; if (open) return { a: open, why: 'continue' };
  const last = s.eps.filter(a => isWatched(a.id)).sort(latest)[0], first = start !== s.level && s.eps.find(a => a.level === start) || storyOf(s)[0];
  return last ? follow(last, list) || { a: first, why: 'again' } : { a: first, why: 'starthere' };
}
// A series that comes after another one gives way to it until that one is finished.
const lead = (s, list) => { for (let i = 0; i < 9; i++) { const b = seriesBefore(s, list); if (!b || finishedSeries(b)) break; s = b; } return s; };
// When somebody opens an episode without the ones before it: { a, series } is what to watch first, and series is set when it's a whole other series. Otherwise null.
// Going on from an episode they've watched is their own choice, even if they skipped some before it, so it isn't said again.
export function tooSoon(a, list = ANIME) {
  if (isWatched(a.id) || placeIn(a.id)) return null; const s = seriesOf(a.series, list), xs = storyOf(s), i = xs.indexOf(a); if (i < 0) return null;
  const b = lead(s, list); if (b !== s && !s.eps.some(x => stateOf(x.id) !== 'new')) return { a: nextOf(b, null, list).a, series: b };
  return !anyOrder(s.id) && i > 0 && !isWatched(xs[i - 1].id) ? { a: xs.find(x => !isWatched(x.id)), series: null } : null;
}
// The series after this one, at the same level, that still has something to watch.
export function seriesAfter(s, list) { const all = seriesIn(s.level, list), i = all.findIndex(x => x.id === s.id), x = [...all.slice(i + 1), ...all.slice(0, i)].find(x => x.level === s.level && firstNew(x)); return x ? lead(x, list) : null; }
// The one big card at the top. start: the level to begin at when nothing has been watched. Gives { a, why }, or null when there's nothing left.
export function upNext(start, list = ANIME) {
  const touched = list.filter(a => lastTouched(a.id) || isWatched(a.id)).sort(latest);
  for (const a of touched) { if (placeIn(a.id)) return { a, why: 'continue' }; const n = follow(a, list); if (n) return n; }
  if (touched.length) { const s = seriesAfter(seriesOf(touched[0].series, list), list); if (s) return { a: nextOf(s, null, list).a, why: 'nextseries' }; }
  for (const l of [...LEVELS.slice(Math.max(0, LEVELS.indexOf(start))), ...LEVELS]) for (const s of seriesIn(l, list)) { const a = s.eps.find(a => a.level === l && !isWatched(a.id)); if (!a) continue; const b = s.level === l ? lead(s, list) : s; return { a: b === s ? a : nextOf(b, null, list).a, why: touched.length ? 'nextseries' : 'starthere' }; }
  return null;
}
