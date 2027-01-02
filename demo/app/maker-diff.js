// Lesson lines in plain words, and what changed between two versions of them.
import { TYPES } from './maker-check.js';

// A line of a lesson file, as people would say it: no brackets, marks or ids. A word's type gets its name from the form, after the meaning.
const SORT = t => { const x = TYPES.find(x => x[0] === t); return x && x[1] + (/^v[15]$/.test(t) ? ` (${x[2]})` : ''); };
export const tidy = s => { const w = /^([^|]+\|[^|]*)\|([^|]+)\|([^|]+)$/.exec(s.trim()), sort = w && SORT(w[2]); if (sort) s = `${w[1]}|${w[3]}`; const said = s.replace(/\[[^\]]*\]|[{}]|=\S*/g, '').replace(/^[@#>*?:+~&%!=-]+\s*/, '').split('|').map(x => x.trim().replace(/([^\x21-\x7e]) +(?=[^\x21-\x7e])/g, '$1')).filter(x => x && !/^((n5|n4|n3|n2|n1|own|w|r|b)-.*|n|v1|v5|vs|vk|adj-i|adj-na|adv|exp|pn|num|ctr|conj)$/.test(x)).join(' · '); return sort ? `${said} · ${sort}` : said; };
// Two versions of some lines, with what differs marked in each: [[old line, in pieces], ...] and the same for the new.
const bits = s => s.match(/[\p{Script=Latin}\p{N}'’]+|\s+|[^]/gu) || [];
// The same pieces, with a word's type kept whole.
const cut = s => { const t = TYPES.map(x => SORT(x[0])).find(t => s.endsWith(' · ' + t)); return t ? [...bits(s.slice(0, -t.length)), t] : bits(s); };
export function versions(a, b) {
  a = a.filter(l => l.trim()); b = b.filter(l => l.trim()); const A = a.map(() => null), B = b.map(() => null), whole = (l, c) => [[c, tidy(l) || l]];
  a.forEach((l, i) => { const j = b.findIndex((x, j) => x === l && !B[j]); if (j >= 0) A[i] = B[j] = whole(l, ''); });
  const near = (x, y) => { const p = bits(tidy(x)).filter(t => /[\p{L}\p{N}]/u.test(t)), q = new Set(bits(tidy(y))); return p.filter(t => q.has(t)).length / Math.max(p.length, 1); };
  a.forEach((l, i) => { if (A[i]) return; const [j, n] = b.reduce((m, x, j) => { const n = B[j] ? 0 : near(l, x); return n > m[1] ? [j, n] : m; }, [-1, .3]); if (n > .3) [A[i], B[j]] = apart(l, b[j]); else A[i] = whole(l, 'gone'); });
  b.forEach((l, j) => { B[j] ||= whole(l, 'new'); }); return [A, B];
}
// One line against another. When only a reading or a mark changed, those are shown too, or both would look the same.
function apart(l, m) {
  let x = tidy(l), y = tidy(m); if (x === y) { const r = s => tidy(s.replace(/\[([^\]]*)\]/g, '($1)')); x = r(l); y = r(m); } if (x === y) { x = l.trim(); y = m.trim(); }
  const p = cut(x), q = cut(y), out = [[], []], put = (k, c, t) => { const o = out[k], z = o[o.length - 1]; if (z && z[0] === c) z[1] += t; else o.push([c, t]); }; if (p.length * q.length > 4e5) return [[['gone', x]], [['new', y]]];
  const T = Array.from({ length: p.length + 1 }, () => new Uint16Array(q.length + 1)); for (let i = p.length; i--;) for (let j = q.length; j--;) T[i][j] = p[i] === q[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
  for (let i = 0, j = 0; i < p.length || j < q.length;) if (i < p.length && j < q.length && p[i] === q[j]) { put(0, '', p[i++]); put(1, '', q[j++]); } else if (j >= q.length || i < p.length && T[i + 1][j] >= T[i][j + 1]) put(0, 'gone', p[i++]); else put(1, 'new', q[j++]);
  return out.map(o => o.reduce((r, [c, t], i) => { if (!c && !t.trim() && o[i - 1]?.[0] && o[i + 1]) c = o[i - 1][0]; const z = r[r.length - 1]; if (z && z[0] === c) z[1] += t; else r.push([c, t]); return r; }, []).flatMap(([c, t]) => { const end = c ? /\s*$/.exec(t)[0] : ''; return end && end !== t ? [[c, t.slice(0, -end.length)], ['', end]] : [[c, t]]; }));
}
