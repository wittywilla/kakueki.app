// Turns plain Japanese into words with readings, using only what the course already knows. Everything here is a suggestion for a person to check.
import { parseTokens, segments, hasKanji } from './text.js';
import { conjugate } from './conj.js';
import { toHira, toKana, toRomaji } from './kana.js';
import { words, join, look, inGap } from './maker-doc.js';

const KANJI = '\u3400-\u9FFF々〆ヶ', RUN = new RegExp(`[${KANJI}]+`, 'g'), PUNCT = /[、。！？!?「」『』（）()・…，．,.:：;；“”"〜～―—-]/, KIND = c => (/[\u3041-\u309f]/.test(c) ? 'h' : /[\u30a1-\u30ffー]/.test(c) ? 'k' : new RegExp(`[${KANJI}]`).test(c) ? 'j' : PUNCT.test(c) ? 'p' : 'x');
// 食べる and たべる together are 食[た]べる. Null when the kana can't be shared out.
export function align(word, kana) {
  if (!hasKanji(word) && !/[々〆ヶ]/.test(word)) return toHira(word) === toHira(kana) ? word : null; const h = toHira(kana), parts = word.split(new RegExp(`([${KANJI}]+)`)).filter(Boolean);
  const m = new RegExp('^' + parts.map(p => (KIND(p[0]) === 'j' ? '(.+?)' : toHira(p).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))).join('') + '$').exec(h); if (!m) return null; let i = 0, at = 0;
  return parts.map(p => { if (KIND(p[0]) !== 'j') { at += p.length; return p; } const r = m[++i]; const from = at; at += r.length; return `${p}[${kana.slice(from, from + r.length)}]`; }).join('');
}
const stem = (kana, pos) => (pos === 'adj-i' ? 1 : pos[0] === 'v' ? (kana.endsWith('する') && pos === 'vs' ? 2 : 1) : 0);

export function lexicon(content) {
  const all = new Map(), pairs = new Map(), lines = new Set(); let total = 0;
  const note = (surface, raw, lemma, n, pos, vocab) => { let e = all.get(surface); if (!e) all.set(surface, e = { n: 0, raws: new Map() }); e.n += n; total += n; const key = raw.replace(/=.*$/, ''), r = e.raws.get(key) || { n: 0, lemma: '', pos: '' }; r.n += n; if (lemma && lemma !== surface) r.lemma = lemma; if (pos) r.pos = pos; if (vocab) { r.vocab = true; e.vocab = true; } e.raws.set(key, r); };
  const hear = src => { if (!src || lines.has(src)) return; lines.add(src); let last = '^'; for (const t of parseTokens(src.replace(/[{}]/g, ''))) { if (!t.punct) note(t.surface, t.segs.map(s => (s.r ? `${s.t}[${s.r}]` : s.t)).join(''), t.lemma, 1); const k = last + ' ' + t.surface; pairs.set(k, (pairs.get(k) || 0) + 1); last = t.surface; } };
  const sp = content.spoken || {}; for (const i of content.items) for (const e of i.examples || []) hear(e.jp);
  for (const t of [...(sp.talks || []), ...(sp.radio || []), ...(sp.news || []), ...(sp.briefs || [])]) { for (const l of t.lines) { hear(l.jp); for (const w of l.wrong || []) hear(w.jp); } hear(t.title); for (const x of t.talk?.say || []) hear(x.jp); }
  for (const j of content.journeys || []) for (const s of Object.values(j.scenes)) for (const x of s.steps) { hear(x.jp); for (const c of x.choices || []) hear(c.jp); }
  const marks = new Map(); for (const i of content.items) {
    if (i.kind === 'kanji') { marks.set(i.char, i); continue; } if (i.kind !== 'vocab') continue; const raw = align(i.word, i.kana); if (!raw) continue; note(i.word, raw, '', .4, i.pos, true); if (i.word !== i.kana) note(i.kana, i.kana, '', .05, i.pos);
    // Every shape of a verb or describing word: the kanji stay, the kana ending changes.
    const cut = stem(i.kana, i.pos || ''); if (cut && i.word.slice(-cut) === i.kana.slice(-cut)) { const k0 = i.kana.slice(0, -cut), w0 = i.word.slice(0, -cut); for (const f of forms(i.kana, i.pos)) if (f.startsWith(k0)) { const w = w0 + f.slice(k0.length), r = align(w, f); if (r) { note(w, r, i.word, .15, i.pos); if (w !== f) note(f, f, i.word, .01, i.pos); } } }
  }
  let longest = Math.min(16, Math.max(...[...all.keys()].map(k => k.length))), uni = s => (all.get(s)?.n || 0) / total;
  // A word never starts with one of these: they belong to the letter before.
  const SMALL = /[ぁぃぅぇぉゃゅょゎァィゥェォャュョヮー]/;
  // The cheapest way to cut a run of letters into words. Long words and words seen together before win.
  function cut(text) {
    const s = text.replace(/\s+/g, ''), best = [new Map([['^', { c: 0 }]])]; if (!s) return [];
    for (let i = 0; i < s.length; i++) { const from = best[i]; if (!from) continue;
      let one = i + 1; while (one < s.length && SMALL.test(s[one])) one++;
      const reach = [], kind = KIND(s[i]); let run = i + 1; while (run < s.length && KIND(s[run]) === kind && kind !== 'p') run++;
      for (let j = i + 1; j <= Math.min(s.length, i + longest); j++) if (!SMALL.test(s[j] || '') && all.has(s.slice(i, j))) reach.push([j, 0]); if (kind === 'p') reach.push([i + 1, 0]); else { if (kind === 'h') reach.push([one, 12]); else if (!reach.some(r => r[0] === run)) reach.push([run, kind === 'j' ? 13 + (run - i) * 1.5 : 9]); if (kind === 'j' && run > i + 1) reach.push([i + 1, 16]); }
      for (const [j, odd] of reach) { const w = s.slice(i, j), u = uni(w), to = best[j] ||= new Map(); for (const [p, v] of from) { const pn = p === '^' ? lines.size : all.get(p)?.n || 0, both = pairs.get(p + ' ' + w) || 0, c = v.c + (odd || (kind === 'p' ? 2 : -Math.log(.55 * both / (pn + 1) + .45 * u + 1e-9))); const had = to.get(w); if (!had || c < had.c) to.set(w, { c, p, i }); } }
    }
    const out = []; let j = s.length, w = [...best[j]].sort((a, b) => a[1].c - b[1].c)[0][0]; while (j > 0) { const v = best[j].get(w); out.unshift(w); j = v.i; w = v.p; } return out;
  }
  // Ways to read one word, best first. "sure" means the course only ever reads it one way. Otherwise a person has to say.
  function readings(w) {
    const e = all.get(w), had = e ? [...e.raws].sort((a, b) => b[1].n - a[1].n).map(([raw, r]) => ({ raw, lemma: r.lemma, pos: r.pos, kana: segments(raw).map(s => s.r ?? s.t).join(''), n: r.n, vocab: !!r.vocab })) : []; if (had.length || !hasKanji(w)) return { list: had.length ? had : [{ raw: w, kana: w }], sure: had.length < 2 || !hasKanji(w) || (had[0].n >= 8 && had[0].n > .96 * had.reduce((a, x) => a + x.n, 0)) };
    // Never seen whole: each run of kanji on its own, then kanji by kanji. Only ever a guess.
    const opts = [...w.matchAll(RUN)].map(m => { const r = all.get(m[0]); if (r) return [...r.raws.keys()].map(k => segments(k).map(s => s.r ?? s.t).join('')); const after = w[m.index + m[0].length], k1 = marks.get(m[0]); if (m[0].length === 1) return k1 ? [...(after && KIND(after) === 'h' ? k1.kun : k1.on), ...k1.kun, ...k1.on].map(x => toHira(x)) : []; let a = ['']; for (const c of m[0]) { const k = marks.get(c), rs = k ? [...k.on, ...k.kun].map(x => toHira(x)).slice(0, 2) : []; if (!rs.length) return []; a = a.flatMap(x => rs.map(r => x + r)).slice(0, 6); } return a; }).map(o => [...new Set(o)].slice(0, 5));
    if (opts.some(o => !o.length)) return { list: [], sure: false }; const list = []; for (let n = 0; n < Math.max(...opts.map(o => o.length)); n++) { let i = 0; const raw = w.replace(RUN, m => { const o = opts[i++]; return `${m}[${o[Math.min(n, o.length - 1)]}]`; }); list.push({ raw, kana: segments(raw).map(s => s.r ?? s.t).join('') }); } return { list, sure: false };
  }
  // Plain text to words. state: 'ok' needs no look (kana, marks), 'hint' is how the course reads it, 'ask' could be wrong.
  const fit = (w, dict) => { const r = readings(w), b = r.list[0]; if (!b) return { raw: w, state: 'none' }; const raw = b.raw + (dict && b.lemma && all.has(b.lemma) ? '=' + b.lemma : ''); return { raw, state: !hasKanji(w) && !/[々〆ヶ]/.test(w) ? 'ok' : r.sure ? 'hint' : 'ask' }; };
  // The words of the lesson being written count too, as soon as they have a reading.
  const own = new Set(), learn = list => { for (const { word, kana, pos } of list) { const k = word + '|' + kana, raw = word && kana && !own.has(k) && align(word, kana); if (!raw) continue; own.add(k); const had = all.get(word); note(word, raw, '', had ? .1 : 3, pos, true); longest = Math.max(longest, Math.min(16, word.length)); for (const f of forms(kana, pos || '')) { const c = stem(kana, pos), w = word.slice(0, -c || undefined) + f.slice(kana.length - c), x = align(w, f); if (c && x && !all.has(w)) note(w, x, word, .5, pos); } } };
  return { all, cut, readings, fit, learn, size: lines.size };
}
function forms(kana, pos) { const f = conjugate(kana, pos); if (!f) return []; const out = Object.values(f); if (f.polite) { const m = f.polite.slice(0, -2); out.push(m + 'ました', m + 'ませんでした', m + 'ましょう', m + 'たく', f.te.slice(0, -1) + (f.te.endsWith('で') ? 'でる' : 'てる')); if (pos !== 'vs') out.push(m); } return out; }

// What someone typed, laid over what was there. Words they didn't touch keep their readings, their { } and even their spacing.
export function retype(src, text, lex, { dict = false } = {}) {
  const old = words(src), olds = old.map(w => look(w.raw).surface), s = text.replace(/\s+/g, ''); let a = 0, at = 0, b = 0, end = s.length; while (a < old.length && s.startsWith(olds[a], at)) at += olds[a++].length;
  while (b < old.length - a && end - olds[old.length - 1 - b].length >= at && s.slice(at, end).endsWith(olds[old.length - 1 - b])) end -= olds[old.length - 1 - b++].length;
  if (a === old.length && at === s.length) return { src, guess: [] }; // nothing new
  // A word right beside the change may be part of it: adding ました after 食べ makes a new word.
  if (a && at < s.length && KIND(s[at]) !== 'p' && KIND(s[at - 1]) !== 'p') at -= olds[--a].length; if (b && end > at && KIND(s[end - 1]) !== 'p' && KIND(s[end]) !== 'p') end += olds[old.length - b--].length;
  const mid = lex.cut(s.slice(at, end)).map(w => ({ w, ...lex.fit(w, dict) })), held = old.slice(a, old.length - b), keep = new Map(held.map(w => [look(w.raw).surface, w.raw])), fresh = mid.map(m => ({ gap: ' ', raw: keep.get(m.w) || m.raw, open: -1, shut: -1, state: keep.has(m.w) ? 'ok' : m.state }));
  const out = [...old.slice(0, a).map(w => ({ ...w })), ...fresh, ...old.slice(old.length - b).map(w => ({ ...w, gap: w.gap || ' ' }))]; if (!out.length) return { src: '', guess: [] }; out[0].gap = old[0]?.gap || ''; out.tail = old.tail || '';
  // The { } stays when both its ends do. If the words inside it changed, it goes round the new ones.
  const was = inGap(old), from = was.indexOf(true), to = was.lastIndexOf(true); if (from >= 0) { const n = out.length - old.length, f = Math.min(from, out.length - 1), t = Math.max(f, Math.min(to >= old.length - b || from >= old.length - b ? to + n : to >= a ? to + n : to, out.length - 1)), g = from >= old.length - b ? from + n : f, whole = from < a || from >= old.length - b, close = to < a || to >= old.length - b; if (!whole || !close) { for (const w of out) w.open = w.shut = -1; if (mid.length) { out[g].open = 0; out[Math.max(g, t)].shut = out[Math.max(g, t)].raw.length; } } }
  return { src: join(out), guess: out.map((w, i) => [i, w.state]).filter(x => x[1] && x[1] !== 'ok') };
}
// Changes to one word of a sentence, kept together with its { }.
const edit = (src, fn) => { const ws = words(src), tail = ws.tail, out = fn(ws); out.tail = tail; return join(out); };
export const reread = (src, i, raw) => edit(src, ws => { const w = ws[i], old = w.raw; w.raw = raw; if (w.shut >= 0) w.shut = w.shut >= old.length ? raw.length : Math.min(w.shut, raw.length); if (w.open > 0) { w.open = 0; } return ws; });
export const splitWord = (src, i, n, lex) => edit(src, ws => { const w = ws[i], t = look(w.raw), a = t.surface.slice(0, n), b = t.surface.slice(n), part = (s, f) => cutRaw(t.segs, s, f) || lex.fit(s).raw; ws.splice(i, 1, { ...w, raw: part(a, 0), open: w.open >= 0 ? 0 : -1, shut: -1 }, { gap: ' ', raw: part(b, n), open: -1, shut: -1 }); if (w.shut >= 0) ws[i + 1].shut = ws[i + 1].raw.length; return ws; });
function cutRaw(segs, s, from) { let at = 0, out = ''; for (const g of segs) { const a = Math.max(from, at), b = Math.min(from + s.length, at + g.t.length); if (a < b) { if (g.r && (a > at || b < at + g.t.length)) return null; out += g.r ? `${g.t}[${g.r}]` : g.t.slice(a - at, b - at); } at += g.t.length; } return out; }
export const joinWord = (src, i) => edit(src, ws => { const a = ws[i], b = ws[i + 1]; if (!b) return ws; const x = a.raw.replace(/=.*$/, ''), y = b.raw.replace(/=.*$/, ''); ws.splice(i, 2, { gap: a.gap, raw: x + y, open: a.open >= 0 ? a.open : b.open >= 0 ? 0 : -1, shut: b.shut >= 0 || a.shut >= 0 ? (x + y).length : -1 }); return ws; });
// The kana someone typed for a word, put over its kanji.
export const withKana = (surface, kana) => align(surface, kana) || null;
// Where a word, or any shape of it, turns up in a sentence: [first, last] or null. 勉強 します counts as 勉強する.
export function findWord(src, word, kana, pos, lex) {
  const ws = words(src), t = ws.map(w => look(w.raw)), stemOf = pos && (pos[0] === 'v' || pos === 'adj-i') ? word.slice(0, -stem(word, pos) || undefined) : word, shapes = new Set([word, kana, ...forms(kana, pos || '').flatMap(f => { const c = stem(kana, pos || ''); return [f, word.slice(0, -c || undefined) + f.slice(kana.length - c)]; })]);
  let i = t.findIndex(x => x.lemma === word || shapes.has(x.surface) || lex?.all.get(x.surface) && [...lex.all.get(x.surface).raws.values()].some(r => r.lemma === word)); if (i >= 0) return [i, i];
  for (let a = 0; a < t.length; a++) { let s = ''; for (let b = a; b < Math.min(t.length, a + 6); b++) { s += t[b].surface; if (s === word || shapes.has(s)) return [a, b]; } }
  i = stemOf.length > 1 || hasKanji(stemOf) ? t.findIndex(x => x.surface.startsWith(stemOf)) : -1; return i >= 0 ? [i, i] : null;
}
// Looks for a word by its Japanese, its sound or its meaning.
export function search(items, q, n = 8) {
  const s = q.trim().toLowerCase(), k = toHira(toKana(s)), jp = /[\u3040-\u9fff]/.test(s), out = []; if (!s) return out;
  for (const i of items) { if (i.kind !== 'vocab') continue; let r = 0; if (i.word === s || toHira(i.kana) === toHira(s)) r = 9; else if (jp) r = i.word.startsWith(s) || i.kana.startsWith(s) ? 5 : i.word.includes(s) ? 2 : 0; else { const en = i.en.toLowerCase(), parts = en.split(/[;,]/).map(x => x.replace(/\([^)]*\)/g, '').trim().replace(/^(to|a|an|the) /, '')), want = s.replace(/^(to|a|an|the) /, ''); r = parts[0] === want ? 8 : parts.includes(want) ? 7 : toHira(i.kana) === k ? 6 : en.split(/[^a-z']+/).includes(want) ? 4 : want.length > 2 && en.split(/[^a-z']+/).some(x => x.startsWith(want)) ? 2 : want.length > 2 && toHira(i.kana).startsWith(k) && !/[a-z]/.test(k) ? 1 : 0; } if (r) out.push([r - i.word.length / 50, i]); }
  return out.sort((a, b) => b[0] - a[0]).slice(0, n).map(x => x[1]);
}
// What sort of word it might be, from how it ends and how it's described in English.
export function guessPos(word, kana, en = '') {
  const e = en.toLowerCase().trim(); if (/する$/.test(word)) return 'vs'; if (/^to /.test(e) && /[うくぐすつぬぶむる]$/.test(kana)) return !kana.endsWith('る') ? 'v5' : /[いきしちにひみりぎじびぴえけせてねへめれげぜでべぺ]る$/.test(kana) ? 'v1' : 'v5';
  if (/い$/.test(word) && hasKanji(word) && !hasKanji(word.at(-1)) && !/^(a|an|the) /.test(e)) return 'adj-i'; if (/[!?！？。]/.test(word + e)) return 'exp'; return 'n';
}
const ODD = { ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo', てぃ: 'ti', でぃ: 'di', しぇ: 'she', じぇ: 'je', ちぇ: 'che', うぃ: 'wi', うぇ: 'we', うぉ: 'wo', ゔぁ: 'va', ゔぃ: 'vi', ゔぇ: 've', ゔぉ: 'vo', ゔ: 'vu' }, spell = k => toRomaji(k.replace(/[ふてでしじちうゔ][ぁぃぇぉ]|ゔ/g, m => ODD[m] || m));
export const romajiOf = src => parseTokens(src.replace(/[{}]/g, '')).filter(t => !t.punct).map(t => (({ は: 'wa', へ: 'e', を: 'o' })[t.surface] || spell(toHira(t.kana)))).join(' ').replace(/ー/g, '');
export const kanaOf = src => parseTokens(src.replace(/[{}]/g, '')).map(t => t.kana).join('');
