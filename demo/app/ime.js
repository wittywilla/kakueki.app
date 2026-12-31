// The thinking behind the built-in keyboard: small kana, voicing marks and kana-to-kanji. No page code, so it can be tested alone.
import { toKata, toHira } from './kana.js';
import { hasKanji, parseTokens } from './text.js';
const RINGS = ['かが', 'きぎ', 'くぐ', 'けげ', 'こご', 'さざ', 'しじ', 'すず', 'せぜ', 'そぞ', 'ただ', 'ちぢ', 'つっづ', 'てで', 'とど', 'はばぱ', 'ひびぴ', 'ふぶぷ', 'へべぺ', 'ほぼぽ', 'あぁ', 'いぃ', 'うぅゔ', 'えぇ', 'おぉ', 'やゃ', 'ゆゅ', 'よょ', 'わゎ'];
const NEXT = {}; for (const r of RINGS) [...r].forEach((c, i) => (NEXT[c] = r[(i + 1) % r.length]));
// The ゛゜小 key: は → ば → ぱ → は, つ → っ → づ → つ.
export const cycle = c => { const h = toHira(c), n = NEXT[h]; return !n ? c : h === c ? n : toKata(n); };
// [middle, left, up, right, down], as on a Japanese phone.
export const FLICK = [['あ', 'い', 'う', 'え', 'お'], ['か', 'き', 'く', 'け', 'こ'], ['さ', 'し', 'す', 'せ', 'そ'], ['た', 'ち', 'つ', 'て', 'と'], ['な', 'に', 'ぬ', 'ね', 'の'], ['は', 'ひ', 'ふ', 'へ', 'ほ'], ['ま', 'み', 'む', 'め', 'も'], ['や', '「', 'ゆ', '」', 'よ'], ['ら', 'り', 'る', 'れ', 'ろ'], ['わ', 'を', 'ん', 'ー', '〜'], ['、', '。', '？', '！', '…']];
export const flickDir = (dx, dy, min = 18) => (Math.hypot(dx, dy) < min ? 0 : Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 3) : dy < 0 ? 2 : 4);
const ROW = { う: 'わいうえおっ', く: 'かきくけこいっ', ぐ: 'がぎぐげごい', す: 'さしすせそ', つ: 'たちつてとっ', ぬ: 'なにぬねのん', ぶ: 'ばびぶべぼん', む: 'まみむめもん', る: 'らりるれろっまたてなよ', い: 'くかけさそ' };
export function dictionary(items) {
  const words = new Map(), stems = new Map(), put = (m, k, t, last) => { if (!k || k === t) return; const a = m.get(k) || []; if (!a.some(x => x.t === t)) a.push({ t, last }); m.set(k, a); };
  for (const i of items) if (i.kind === 'vocab' && hasKanji(i.word)) {
    const k = toHira(i.kana), end = k.at(-1); put(words, k, i.word);
    if (ROW[end] && i.word.at(-1) === end && hasKanji(i.word.slice(0, -1))) put(stems, k.slice(0, -1), i.word.slice(0, -1), end);
  }
  for (const i of items) if (i.kind === 'kanji') for (const r of [...i.kun, ...i.on]) put(words, toHira(r), i.char);
  return { words, stems };
}
// What the kana so far could be written as. It converts only what has been typed and never finishes a word, so it can't give an answer away.
export function candidates(kana, dict, max = 12) {
  const s = toHira(kana), out = []; if (!/^[ぁ-ゖー]+$/.test(s)) return out; const add = (t, n) => { if (!out.some(o => o.t === t && o.n === n)) out.push({ t, n }); };
  for (let n = s.length; n > 0; n--) {
    for (const w of dict.words.get(s.slice(0, n)) || []) if (n > 1 || s.length === 1 || /[はがをにでとも]/.test(s[1])) add(w.t, n);
    if (n < s.length) for (const w of dict.stems.get(s.slice(0, n)) || []) if (ROW[w.last].includes(s[n])) add(w.t, n);
  }
  return [...out.slice(0, max - 1), { t: toKata(s), n: s.length }];
}
// Does the typed text say the same thing, whether each word is in kanji or kana?
const tidy = s => toHira(String(s).trim()).replace(/[\s。、！？!?.,・「」…～~〜]/g, '');
export function sameText(source, typed) {
  const want = parseTokens(source.replace(/[{}]/g, '')).filter(t => !t.punct).flatMap(t => t.segs.map(s => [tidy(s.t), tidy(s.r ?? s.t)])); let at = new Set([0]); const got = tidy(typed);
  for (const opts of want) { const next = new Set(); for (const p of at) for (const o of opts) if (got.startsWith(o, p)) next.add(p + o.length); at = next; }
  return got.length > 0 && at.has(got.length);
}
