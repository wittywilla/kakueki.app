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
