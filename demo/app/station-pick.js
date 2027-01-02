// Which exchange somebody at My Station starts with. Nothing here touches the screen.
import { partOf } from './station-life.js';

const EASIER = { N1: ['N2', 'N3'], N2: ['N3', 'N4'], N3: ['N4'], N4: ['N5'], N5: ['NEW'] };
const inDates = (range, key) => { const [a, b = a] = range.split('..'), d = key.slice(5); return a <= b ? d >= a && d <= b : d >= a || d <= b; };
// Does this exchange fit who it is, what they're doing and when? now: { do, m, season, key, came }
export function fits(t, id, level, now, m) {
  const w = t.when || {}, met = m.met[id]?.n || 0; if (t.who !== id || !t.levels.includes(level)) return false;
  if (!!t.first !== !met || (t.again && met < 2) || (t.came && !now.came)) return false;
  return (!w.do || w.do.includes(now.do)) && (!w.time || w.time.includes(partOf(now.m))) && (!w.season || w.season.includes(now.season)) && (!w.date || inDates(w.date, now.key)) && (!w.knows || m.knows.includes(w.knows));
}
// Something new before something old, and something about right now before something general. Then whatever was longest ago.
export function choose(all, id, level, now, m, chance = Math.random) {
  let list = all.filter(t => fits(t, id, level, now, m));
  if (list.length && list.every(t => m.seen[t.id])) for (const l of EASIER[level] || []) { const more = all.filter(t => !m.seen[t.id] && fits(t, id, l, now, m)); if (more.length) { list = more; break; } } // heard it all: something a little easier, before the same again
  if (!list.length) list = all.filter(t => t.who === id && t.levels.includes(level) && !t.when && !t.came && !t.again && !t.first);
  const score = t => { const w = t.when || {}, seen = m.seen[t.id]; return (seen ? -1000 + Math.min(900, (now.at - seen) / 36e5) : 0) + (t.came ? 5 : 0) + (w.date ? 6 : 0) + (w.knows ? 4 : 0) + (w.do ? 3 : 0) + (w.time ? 1.5 : 0) + (w.season ? 1.5 : 0) + chance() * 4; };
  return list.map(t => [t, score(t)]).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
}
export const linesOf = t => t.steps.flatMap(s => (s.pick ? s.pick.flatMap(o => [o, ...(o.reply || [])]) : [s]));
