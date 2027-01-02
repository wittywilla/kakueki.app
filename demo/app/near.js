// Is an answer close enough to deserve another go? Used by lessons, reviews and games.
import { normKana } from './kana.js';
// How many single changes separate two texts. Two neighbours swapped count as one.
export function edits(a, b) {
  a = [...a]; b = [...b]; const d = a.map((_, i) => [i + 1]); d.unshift([...Array(b.length + 1).keys()]);
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) { d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1])); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1); }
  return d[a.length][b.length];
}
// One slip in a word, two in a long sentence. Very short words need to be right, because one kana makes a different word.
export const closeTo = (typed, answers, latin) => answers.some(x => { const t = latin ? typed.trim().toLowerCase() : normKana(typed), w = latin ? String(x) : normKana(x), n = [...w].length, off = edits(t, w); return off > 0 && off <= (n < 3 ? 0 : n < 12 ? 1 : 2); });
// Words in order apart from two of them.
export const closeOrder = (want, got) => want.length > 2 && want.length === got.length && want.filter((w, i) => w !== got[i]).length === 2;
// What went wrong in a typed word, in one sentence. Gives nothing if the two have little in common.
const PLAIN = s => s.normalize('NFD').replace(/[\u3099\u309A]/g, ''), BIG = s => s.replace(/[っゃゅょぁぃぅぇぉ]/g, c => String.fromCharCode(c.charCodeAt(0) + 1));
export function slip(typed, want) {
  const t = normKana(typed), w = normKana(want); if (!t || t === w || !/^[ぁ-ゖー]+$/.test(w)) return null;
  if (BIG(t) === BIG(w)) { const at = [...w].findIndex((c, i) => c !== t[i]), c = w[at]; return /[っゃゅょぁぃぅぇぉ]/.test(c) ? `The ${c} is a small one: ${w}.` : `The ${c} is full size: ${w}.`; }
  if (PLAIN(t) === PLAIN(w)) { const at = [...w].findIndex((c, i) => c !== t[i]); return `It's ${w[at]}, not ${t[at]}. Those little marks change the sound.`; }
  const a = [...t], b = [...w], at = b.findIndex((c, i) => c !== a[i]);
  if (b.length === a.length + 1 && at >= 0 && a.slice(at).join('') === b.slice(at + 1).join('')) { const c = b[at]; return c === 'っ' ? `There's a small っ before ${b[at + 1]}: ${w}.` : c === 'ん' ? `There's an ん in it: ${w}.` : at > 0 && /[うおいえあー]/.test(c) ? `The sound is long, so it needs ${c}: ${w}.` : `${c} is missing: ${w}.`; }
  const over = a.findIndex((c, i) => c !== b[i]); if (a.length === b.length + 1 && over >= 0 && a.slice(over + 1).join('') === b.slice(over).join('')) return `There's one kana too many. Take out ${a[over]}: ${w}.`;
  if (a.length === b.length && b.filter((c, i) => c !== a[i]).length === 1) return at === b.length - 1 && b.length > 2 ? `Only the ending is off. It ends in ${b[at]}, not ${a[at]}.` : `It's ${b[at]} where you typed ${a[at]}: ${w}.`;
  return null;
}
// Two meanings that share a word, such as "one" and "one (thing)", can't both be offered: nobody could tell which is right.
const heard = new WeakMap(), senses = i => heard.get(i) || heard.set(i, String(i.en || '').toLowerCase().replace(/\([^)]*\)/g, '').split(/[;,]/).map(x => x.replace(/^\s*(to|a|an|the)\s+/, '').trim()).filter(Boolean)).get(i);
export const clash = (a, b) => { const s = senses(a); return senses(b).some(x => s.includes(x)); };
// Japanese lets phrases move around as long as each particle stays with its word and the predicate comes last.
const HOLD = new Set(['は', 'が', 'を', 'に', 'で', 'へ', 'も', 'から', 'まで']);
export function sameSentence(target, given) {
  if (target.join('') === given.join('')) return 'exact';
  if (target.length !== given.length || target.some(t => ['と', 'や', 'より', 'の', 'ない', 'なら', 'のに', 'ので'].includes(t))) return false;
  const chunks = []; let cur = [];
  for (const t of target) { cur.push(t); if (HOLD.has(t)) { chunks.push(cur.join('\u0001')); cur = []; } }
  const end = cur.join('\u0001'), g = given.join('\u0001'); if (!end || !g.endsWith(end)) return false;
  const rest = g.slice(0, -end.length).split('\u0001').filter(Boolean), out = []; cur = [];
  for (const t of rest) { cur.push(t); if (HOLD.has(t)) { out.push(cur.join('\u0001')); cur = []; } }
  return !cur.length && [...out].sort().join('|') === [...chunks].sort().join('|') ? 'moved' : false;
}
