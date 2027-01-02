// The direct English of an anime line, where every spoken word has its own English to light up. It's what people see first.
// It lives in anime/direct/<series>.txt, apart from the episodes, and a line that isn't there keeps the English of its episode.
import { parseTokens } from './text.js';
import { paired } from './story-text.js';
export const DIRECT = new Set(['can-you-swim', 'hello-mike', 'my-first-local-train', 'the-little-zoo-next-door', 'wheres-my-right']);
export const keyOf = jp => parseTokens(jp).map(t => t.surface).join('');
export function parseDirect(src) {
  const all = new Map(); for (const line of src.split('\n')) { const l = line.trim(), i = l.indexOf('|'); if (!l || l.startsWith('//') || i < 1) continue; all.set(keyOf(l.slice(0, i).trim()), l.slice(i + 1).trim()); } return all;
}
// Gives each line of a story its direct English. Says how many got one. A line with a mistake in it keeps what it had.
export function addDirect(story, src) {
  const all = parseDirect(src); let n = 0; const walk = o => { if (Array.isArray(o)) return o.forEach(walk); if (!o || typeof o !== 'object') return; if ((o.t === 'say' || o.t === 'talk') && all.has(keyOf(o.jp))) try { o.direct = paired(all.get(keyOf(o.jp)), o.jp, 300); n++; } catch { /* the episode's own English stays */ } Object.values(o).forEach(walk); };
  walk(story); return n;
}
const KEY = 'kk-natural-english';
export const natural = () => { try { return localStorage.getItem(KEY) === 'on'; } catch { return false; } }, setNatural = on => { try { on ? localStorage.setItem(KEY, 'on') : localStorage.removeItem(KEY); } catch {} };
// The English to show for a line now: { en, at }.
export const englishOf = l => (l.direct && !natural() ? l.direct : l);
