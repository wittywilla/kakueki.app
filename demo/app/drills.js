// Exercise types for lessons and reviews, and a useful sentence for every wrong answer.
// Each maker returns a question for the player in learn.js, or null when it can't be made for that item.
import { placeForms } from './geo-ask.js';
import { S, h, add, shuffle, pick, card, known, silent, setting, speak, say, speaker, jp, wordFace, face, PARTICLES, engine, stampOf } from './core.js';
import { parseTokens, plain, hasKanji, hasJapanese } from './text.js';
import { toRomaji, toHira, toKata, normKana } from './kana.js';
import { M, choices, buildQ, typedWord, typedKind, kanjiWords, RAMP } from './learn.js';
import { gapThen, sentencesFor, split, lit, gapped, bare, itemOf, particleAt, unknown, met, rankOf } from './sentences.js';
import { TALKS, PLACES } from './exchanges.js';
import { slip, closeTo } from './near.js';
import { beatsOf } from './speak.js';

const q$ = t => `“${t}”`, said = t => q$(t) + (/[?!…]$/.test(t) ? '' : '.'), ja = t => h('span', { lang: 'ja' }, t), stepOf = i => (RAMP[i.level] || (i.kind === 'kana' ? RAMP.N5 : RAMP.N4)).step;
export const gloss = en => String(en).replace(/\s*\([^)]*\)/g, '').split(/[;]/)[0].trim() || en;
const kanaSide = i => i.kana || ''; const nameOf = i => (i.kana && hasKanji(face(i)) ? `${face(i)} (${i.kana})` : face(i));

// ---- why an answer is wrong ----
// The kanji in a word and what each one means: often the quickest way to remember it.
function parts(i) { const ks = [...(i.word || '')].filter(hasKanji).map(c => S.items.get('k:' + c)).filter(Boolean); return ks.length && ks.length <= 3 && [...(i.word || '')].length > 1 ? ks.map(k => `${k.char} is ${q$(k.en.split(/[,;]/)[0])}`).join(', ') + '.' : ''; }
const grams = new Map(); let gramSource;
function gramOf(piece) { if (gramSource !== S.content) { gramSource = S.content; grams.clear(); for (const g of S.content.items) if (g.kind === 'grammar') for (const t of g.title.split('・')) { const k = t.replace(/\s*\(.*\)|〜|…/g, '').trim(); if (k.length > 1 && !grams.has(k)) grams.set(k, g); } } return grams.get(piece); }
const firstWords = (text, max = 130) => { let out = ''; for (const s of String(text).replace(/([.!?])\s+(?=[A-Z“"ぁ-んァ-ヶ一-龠])/g, '$1\0').split('\0')) { if (out && (out + ' ' + s).length > max) break; out += (out ? ' ' : '') + s; } return out; };
export const low = t => (/^(I|X|A|B|N|Japan\w*)\b/.test(t) ? t : t[0].toLowerCase() + t.slice(1)); // a title, as it reads inside a sentence
const meansOf = i => i.kind === 'kana' ? `${i.char} is ${q$(i.romaji)}.` : i.kind === 'kanji' ? `${i.char} means ${said(i.en)}` : i.kind === 'grammar' ? `${i.title} means ${said(low(i.en))}` : `${i.kind === 'phrase' ? i.phrase : nameOf(i)} means ${said(gloss(i.en))}`;
const ALIKE = [['は', 'ほ', 'ほ has one more bar across the top.'], ['き', 'さ', 'き has two bars and さ has one.'], ['ち', 'さ', 'ち bulges to the right and さ to the left.'], ['ね', 'れ', 'ね ends in a loop and れ flicks outwards.'], ['ね', 'わ', 'ね ends in a loop and わ stays open.'], ['れ', 'わ', 'れ flicks outwards and わ curls in.'], ['る', 'ろ', 'る ends in a loop and ろ stays open.'], ['ぬ', 'め', 'ぬ has a loop at the end.'], ['い', 'り', 'い is wide and り is tall.'], ['あ', 'お', 'お has a dot on the right.'], ['シ', 'ツ', 'The short strokes of シ are stacked and those of ツ sit side by side.'], ['ソ', 'ン', 'ソ is drawn downwards and ン upwards.'], ['ク', 'ケ', 'The bar of ケ sticks out on the right.'], ['ク', 'タ', 'タ has an extra stroke inside.'], ['ウ', 'ワ', 'ウ has a little mark on top.'], ['コ', 'ユ', 'The bottom bar of ユ is longer.'], ['ヌ', 'ス', 'ヌ has a stroke crossing it.'], ['チ', 'テ', 'The top of チ slants and テ has two flat bars.'], ['マ', 'ム', 'マ points down and ム points up.']];
export const alike = c => ALIKE.filter(x => x[0] === c || x[1] === c).map(x => (x[0] === c ? x[1] : x[0]));
const look = (a, b) => ALIKE.find(x => x.includes(a) && x.includes(b))?.[2] || '';

// Gives [about what they chose, about the right answer]. The first part never gives the answer away, so it can be shown before a second go.
export function explain(q, given) {
  if (q.why) { const w = q.why(given); if (w) return Array.isArray(w) ? w : [w, '']; }
  const i = q.item; if (!i || i.kind === 'game') return ['', ''];
  if (given?.item && given.item !== i) { const c = given.item; return [meansOf(c), i.kind === 'phrase' ? '' : i.kind === 'kana' ? `${meansOf(i)} ${look(i.char, c.char)}`.trim() : /^(hear|meaning|kanjiMeaning|context)$/.test(q.kind) ? meansOf(i) + (parts(i) && i.kind === 'vocab' && !parts(i).includes(gloss(i.en)) ? ' ' + parts(i) : '') : meansOf(i)]; }
  if (i.kind === 'grammar') { const piece = typeof given === 'string' ? given : given?.t && plain(given.t), other = piece && gramOf(piece); return [other && other !== i ? `${piece} means ${said(low(other.en))}` : Array.isArray(given) ? orderWhy(q, given)[0] : '', `${meansOf(i)} ${firstWords(i.body, 90)}`]; }
  if (typeof given === 'string' && given) {
    const g = normKana(given), other = g && S.byWord.get(given) || S.content.items.find(x => x.kind === 'vocab' && x.kana === g && x.id !== i.id), want = (q.accept || []).filter(a => /^[ぁ-ゖァ-ヶー]+$/.test(a)), s = want.map(w => slip(given, w)).find(Boolean);
    if (i.kind === 'kana') return ['', meansOf(i)];
    return [other && other.id !== i.id && other.kana !== i.kana ? meansOf(other) : '', s || fallback(i)];
  }
  return ['', fallback(i)];
}
const fallback = i => i.kind === 'kana' ? meansOf(i) : i.note || (i.kind === 'vocab' && parts(i) ? `${meansOf(i)} ${parts(i)}` : meansOf(i));
// What's out of place in a built sentence. It names the problem, not the whole answer.
function orderWhy(q, g) {
  const t = q.want || []; if (!t.length) return ['', ''];
  if (g.at(-1) !== t.at(-1)) return [/^(か|ね|よ|な|の)$/.test(t.at(-1)) ? `${t.at(-1)} closes the sentence, so it goes at the very end.` : 'The verb, or です, comes at the end.', `It ends with ${t.at(-1)}.`];
  for (let n = 1; n < t.length; n++) if (PARTICLES.has(t[n]) && !g.some((x, k) => x === t[n] && g[k - 1] === t[n - 1])) return [`Each particle goes straight after its own word. Check ${t[n]}.`, `${t[n]} belongs with ${t[n - 1]}: ${t[n - 1]}${t[n]}.`];
  return ['The particles are fine. Check which words describe which: they go just before.', `It starts with ${t[0]}.`];
}
const tiled = q => { q.want = q.tiles.map(t => t.t); q.why = g => orderWhy(q, Array.isArray(g) ? g : []); return q; };

// ---- sentences ----
// Sentences rotate, so the same one doesn't come back while there's another.
export const choose = (item, ctx, ok = () => true) => { const all = sentencesFor(item).filter(s => split(s.jp) && ok(s)), used = s => ctx.used?.get(s.jp) || 0; if (!all.length) return null; const best = Math.min(...all.map(s => (s.hard > 3 ? 9 : 0) + used(s))), s = pick(all.filter(x => (x.hard > 3 ? 9 : 0) + used(x) === best)); ctx.used?.set(s.jp, used(s) + 1); return s; };
const easyEnough = (i, max = 2.5) => s => s.own || unknown(s.jp) <= max;
const tokensIn = src => parseTokens(src).filter(t => !t.punct);
const one = (i, e) => ({ ...i, examples: [{ jp: e.jp, en: e.en, wrong: e.wrong }] });
// "私 は" stays together as one piece, as it does when spoken.
function pieces(src) { const out = []; let open = false; for (const raw of src.trim().match(/(\S+?)=:([\x20-\x7E]*?)(?= [^\x20-\x7E]|$)|\S+/g) || []) { const t = parseTokens(raw)[0]; if (t.punct) { open = true; continue; } if (out.length && !open && PARTICLES.has(t.surface)) out[out.length - 1] += ' ' + raw; else out.push(raw); open = false; } return out; }

// What's missing from a whole typed sentence. Without an attempt, it's shown in the pieces it's made of.
export const typedWhy = src => g => { const t = tokensIn(src), n = normKana(String(g || '')), gone = g && t.find(x => !n.includes(normKana(x.kana)) && !String(g).includes(x.surface)); return ['', gone ? `Yours doesn't have ${gone.surface}${gone.surface !== gone.kana ? ` (${gone.kana})` : ''} in it.` : g ? 'The right words are there. Check the order, and that nothing extra got in.' : `In pieces: ${pieces(src).map(plain).join(' / ')}`]; };
export const D = {
  sentenceWhy: q => g => orderWhy(q, Array.isArray(g) ? g : []),
  // A word met inside a sentence.
  context: (i, ctx) => { const e = choose(i, ctx, easyEnough(i)); return e && { title: 'What does the marked word mean?', prompt: () => h('p.sentence', lit(e.jp)), options: choices(i, x => gloss(x.en)), answer: gloss(i.en), after: plain(e.jp), extra: e.en }; },
  findWord: (i, ctx) => {
    const e = choose(i, ctx, s => { const n = pieces(bare(s.jp)).length; return n >= 3 && n <= 6 && easyEnough(i)(s); }); if (!e) return null; const [a, b, c] = split(e.jp), mine = plain(b);
    const list = [...pieces(a).map(t => ({ t })), { t: b, ok: true }, ...pieces(c).map(t => ({ t }))].filter(o => o.ok || !PARTICLES.has(plain(o.t))); if (list.length < 3 || list.length > 6 || new Set(list.map(o => plain(o.t))).size < list.length) return null;
    return { title: `Which part means ${q$(gloss(i.en))}?`, prompt: () => h('div', h('p.sentence', jp(bare(e.jp))), h('p.cue.small', e.en)), options: list.map(o => ({ ...o, node: jp(o.t) })), chips: true, answer: mine, after: plain(e.jp), extra: null,
      why: g => { const x = g?.t && itemOf(tokensIn(g.t)[0] || {}); return [x ? meansOf(x) : g?.t ? `${plain(g.t)} is another part of the sentence.` : '', `${meansOf(i)}${mine !== face(i) ? ` Here it's ${mine}.` : ''}`]; } };
  },
  wordGap: (i, ctx) => { const e = choose(i, ctx, s => easyEnough(i)(s) && itemOf(tokensIn(split(s.jp)[1])[0])?.id === i.id && tokensIn(split(s.jp)[1]).length === 1 && plain(split(s.jp)[1]) === i.word); return e && { title: 'Which word is missing?', prompt: () => h('div', gapped(e.jp), h('p.cue.small', e.en)), options: choices(i, x => x.en, x => h('span', wordFace(x)), x => x.kana !== i.kana && x.pos === i.pos), answer: face(i), after: plain(e.jp) }; },
  gapType: (i, ctx) => { const e = choose(i, ctx, s => easyEnough(i, 4)(s)); if (!e) return null; const b = split(e.jp)[1], t = tokensIn(b), w = plain(b), k = t.map(x => x.kana).join(''); return { title: 'Type the missing word', prompt: () => h('div', gapped(e.jp), h('p.cue.small', e.en)), accept: [w, k], ime: true, hint: w === face(i) ? `It means ${q$(gloss(i.en))}.` : `Use ${face(i)}, in the form that fits.`, answer: w + (hasKanji(w) ? `（${k}）` : ''), after: plain(e.jp), why: g => [' ', slip(String(g || ''), k) || (w !== face(i) ? `${face(i)} changes to ${w} here.` : fallback(i))] }; },
  // Kana tiles, for spelling a word before typing it.
  spell: i => {
    const kana = i.kind === 'kana' ? null : i.kana; if (!kana || [...kana].length < 2 || beatsOf(kana).length > 7) return null; return spelling(kana, h('div.cue', i.en), `${nameOf(i)} means ${q$(gloss(i.en))}`, face(i), /^[ァ-ヶー]+$/.test(face(i)) ? [...'アイウカキコサシスタツテトナニノマミモラリル'] : null, /^[ァ-ヶー]+$/.test(face(i)) ? face(i) : kana);
  },
  // Reading traps: long or short, clear or voiced, small or full size.
  wordRead: (i, ctx) => {
    const w = i.kind === 'kanji' ? pick(kanjiWords(i).filter(x => rankOf(x.level) <= rankOf(i.level) || met(x.id))) : i; if (!w || !hasKanji(w.word)) return null; const tail = /[ぁ-ん]*$/.exec(w.word)[0].length, head = w.kana.slice(0, w.kana.length - tail), wrong = traps(head).map(x => x + w.kana.slice(head.length)).filter(x => !realToo(w.word, x)).slice(0, 3); if (wrong.length < 2) return null;
    return { title: 'How do you read this word?', prompt: () => h('div', h('div.big' + (w.word.length > 5 ? '.long' : ''), { lang: 'ja' }, w.word), h('p.cue.small', gloss(w.en))), options: shuffle([{ t: w.kana, ok: true }, ...wrong.map(t => ({ t }))]).map(o => ({ ...o, node: h('span.jp', { lang: 'ja' }, o.t) })), grid: [...w.kana].length < 5, answer: w.kana, after: w.word, extra: i.kind === 'kanji' ? `${i.char}: ${i.en}` : null, why: g => ['', g?.t ? slip(g.t, w.kana) || `${w.word} is read ${w.kana}.` : `${w.word} is read ${w.kana}.`] };
  },
  kanjiGap: i => {
    const w = pick(kanjiWords(i).filter(x => x.word.length > 1 && (rankOf(x.level) <= rankOf(i.level) || met(x.id)))); if (!w) return null; const holes = w.word.replaceAll(i.char, '□');
    const ops = choices(i, x => x.en, x => h('span.jp.kbig', { lang: 'ja' }, x.char), x => !S.byWord.has(w.word.replaceAll(i.char, x.char)) && !w.word.includes(x.char)); return { title: 'Which kanji completes the word?', prompt: () => h('div', h('div.big' + (w.word.length > 5 ? '.long' : ''), { lang: 'ja', 'aria-label': holes.replaceAll('□', ' blank ') }, holes, h('span.reading', w.kana)), h('p.cue', gloss(w.en))), options: ops, grid: true, answer: w.word, after: w.word, extra: `${i.char}: ${i.en}`, why: g => [g?.item ? meansOf(g.item) : '', `${w.word} uses ${i.char}, ${q$(i.en)}.`] };
  },
  // One part of the sentence says the wrong thing.
  fix: (i, ctx) => {
    if (i.kind !== 'grammar') return null; const e = choose(i, ctx, s => { const p = split(s.jp), n = pieces(p[0]).length + pieces(p[2]).length + 1; return s.wrong && n >= 3 && n <= 6; }); if (!e) return null; const [a, b, c] = split(e.jp), bad = pick(e.wrong), list = [...pieces(a).map(t => ({ t })), { t: bad, ok: true }, ...pieces(c).map(t => ({ t }))]; if (new Set(list.map(o => plain(o.t))).size < list.length) return null;
    return { title: 'One part is wrong. Tap it', prompt: () => h('div', h('p.sentence', jp(`${a} ${bad} ${c}`.trim())), h('p.cue.small', 'It should say: ', e.en)), options: list.map(o => ({ ...o, node: jp(o.t) })), chips: true, answer: plain(bad), after: plain(e.jp), extra: [`Put right: `, ja(plain(e.jp))], why: g => [g?.t && !g.ok ? `${plain(g.t)} is fine.` : '', `${plain(bad)} should be ${plain(b)}. ${firstWords(i.body, 80)}`] };
  },
  particle: (i, ctx, list = lessonLines([i])) => {
    for (const e of shuffle(list)) { const toks = parseTokens(bare(e.jp)); for (const n of shuffle([...toks.keys()])) { const r = particleAt(toks, n, e.en); if (!r || (ctx.used?.get('p' + e.jp) || 0) > 0) continue; const raw = bare(e.jp).trim().match(/(\S+?)=:([\x20-\x7E]*?)(?= [^\x20-\x7E]|$)|\S+/g), p = toks[n].surface; ctx.used?.set('p' + e.jp, 1);
      return { title: 'Choose the right particle', look: 'switch', prompt: () => h('div', h('p.sentence', jp(raw.slice(0, n).join(' ')), gapThen(raw.slice(n + 1).join(' '))), h('p.cue.small', e.en)), options: shuffle([{ t: p, ok: true }, ...r.wrong.map(t => ({ t }))]).map(o => ({ ...o, node: h('span.jp.kbig', { lang: 'ja' }, o.t) })), grid: true, brief: p, answer: plain(e.jp), after: plain(e.jp), extra: r.why, why: () => ['', r.why] }; } } return null;
  },
  sentence: (i, ctx) => { const e = choose(i, ctx, s => { if (ctx.goal === plain(s.jp)) return false; const n = tokensIn(bare(s.jp)).length; return n >= 3 && n <= 10 && easyEnough(i)(s); }); return e && tiled(buildQ(bare(e.jp), e.en, i.kind === 'grammar' ? i.en : null)); },
  // ---- kana ----
  kanaHear: i => silent() ? null : { title: 'Which one did you hear?', prompt: () => h('button.listen', { type: 'button', 'aria-label': 'Play again', onclick: () => speak(say(i)) }, speaker()), auto: say(i), options: choices(i, x => x.romaji, x => h('span.jp.kbig', { lang: 'ja' }, x.char)), grid: true, answer: i.char, after: i.char, extra: i.romaji },
  kanaWord: i => { const w = kanaWord(i); if (!w) return null; const right = toRomaji(w.shown), have = metKana(i.script).filter(x => x.char.length === 1).map(x => x.char), wrong = new Set(); for (let n = 0; n < 60 && wrong.size < 3; n++) { const cs = [...w.shown], at = Math.random() * cs.length | 0; if (!/[ぁ-んァ-ン]/.test(cs[at]) || /[ゃゅょっャュョッー]/.test(cs[at] + (cs[at + 1] || ''))) continue; cs[at] = pick(have); const r = toRomaji(cs.join('')); if (r !== right) wrong.add(r); } return wrong.size < 2 ? null : { title: 'Read this word', prompt: () => h('div.big', { lang: 'ja' }, w.shown), options: shuffle([{ t: right, ok: true }, ...[...wrong].map(t => ({ t }))]).map(o => ({ ...o, node: o.t })), grid: true, answer: right, after: w.item.word, extra: `It means ${q$(gloss(w.item.en))}.`, why: g => ['Look at each kana in turn.', `${beatsOf(w.shown).map(c => `${c} ${toRomaji(c)}`).join(', ')}. It means ${q$(gloss(w.item.en))}.`] }; },
  kanaSay: i => { const w = kanaWord(i); if (!w) return null; const r = toRomaji(w.shown); return { title: 'Type how this word sounds', prompt: () => h('div.big', { lang: 'ja' }, w.shown), check: t => t.toLowerCase().replace(/\s/g, '') === r || normKana(t) === normKana(w.shown), accept: [r], answer: r, after: w.item.word, extra: `It means ${said(gloss(w.item.en))}`, why: () => ['', `${beatsOf(w.shown).map(c => `${c} ${toRomaji(c)}`).join(', ')}. It means ${said(gloss(w.item.en))}`] }; },
  kanaSpell: i => { const w = kanaWord(i); return w && [...w.shown].length > 1 ? spelling(w.shown, h('div', h('div.cue', toRomaji(w.shown)), h('p.muted', gloss(w.item.en))), `${w.shown} (${toRomaji(w.shown)}) means ${q$(gloss(w.item.en))}`, w.item.word, metKana(i.script).map(x => x.char).filter(c => c.length === 1)) : null; },
  kanaOdd: (i, ctx) => { const mine = metKana(i.script).filter(x => x.char.length === 1 && x.romaji.length <= 3), end = x => x.romaji.at(-1), v = end(i), same = shuffle(mine.filter(x => end(x) === v && x.id !== i.id)).slice(0, 2), odd = pick(mine.filter(x => end(x) !== v && end(x) !== 'n')); return same.length < 2 || v === 'n' || !odd ? null : { title: 'Three share a sound. Which one doesn\'t?', prompt: () => h('p.muted', 'Look at the vowel each one ends in.'), options: shuffle([i, ...same, odd]).map(x => ({ node: h('span.jp.kbig', { lang: 'ja' }, x.char), ok: x === odd, kana: x })), grid: true, answer: odd.char, after: odd.char, item: null, extra: `${[i, ...same].map(x => x.romaji).join(', ')} all end in ${q$(v)}. ${odd.char} is ${q$(odd.romaji)}.`, why: g => [g?.kana ? `${g.kana.char} is ${q$(g.kana.romaji)}.` : '', `The others end in ${q$(v)}, and ${odd.char} is ${q$(odd.romaji)}.`] }; },
  // ---- phrases ----
  where: i => { const st = S.content.stations.filter(s => s.line === 'EK'), at = st.find(s => s.items.includes(i.id)); if (!at || i.level !== 'EK') return null; return { title: 'Where would you hear this?', prompt: () => h('div', h('div.big.long', { lang: 'ja' }, i.phrase, h('span.reading', i.kana))), auto: i.phrase, options: shuffle([at, ...shuffle(st.filter(s => s !== at && !(['Konbini', 'Supermarket'].includes(s.name) && ['Konbini', 'Supermarket'].includes(at.name)) && !(['Station', 'Bus'].includes(s.name) && ['Station', 'Bus'].includes(at.name)))).slice(0, 3)]).map(s => ({ node: s.name, ok: s === at })), answer: at.name, extra: `It means ${said(i.en)}`, why: () => ['', `It means ${said(i.en)} ${i.note}`] }; },
};
// Spelling with kana tiles. One or two don't belong.
function spelling(kana, cue, about, after, from, shown = kana) {
  const cs = [...shown], extra = shuffle((from || [...'あいうえおかきくけこさしすせそたちつてとなにのはひまみもやゆよらりるれん']).filter(c => !cs.includes(c))).slice(0, cs.length > 5 ? 1 : 2);
  return { title: 'Spell it', prompt: () => cue, tiles: [...cs, ...extra].map(c => ({ s: c, t: c })), spare: cs.length, check: g => g.join('') === shown && 'exact', nearly: g => closeTo(g.join(''), [shown]), answer: shown, after, extra: null, why: g => { const s = Array.isArray(g) ? slip(g.join(''), shown) : null; return [Array.isArray(g) && g.length < cs.length ? `It has ${cs.length} kana, and you've placed ${g.length}.` : Array.isArray(g) && g[0] !== cs[0] ? `It starts with ${cs[0]}.` : 'The start is right. Say it slowly and listen for each beat.', s || `${about}.`]; } };
}
// Believable misreadings of a word, each one change away.
export function traps(kana) {
  const V = { か: 'が', き: 'ぎ', く: 'ぐ', け: 'げ', こ: 'ご', さ: 'ざ', し: 'じ', す: 'ず', せ: 'ぜ', そ: 'ぞ', た: 'だ', て: 'で', と: 'ど', は: 'ば', ひ: 'び', ふ: 'ぶ', へ: 'べ', ほ: 'ぼ' }, R = Object.fromEntries(Object.entries(V).map(([a, b]) => [b, a])), LONG = { あ: 'あ', か: 'あ', さ: 'あ', う: 'う', く: 'う', す: 'う', つ: 'う', ゅ: 'う', ゆ: 'う', お: 'う', こ: 'う', そ: 'う', と: 'う', ょ: 'う', よ: 'う', ろ: 'う', の: 'う', も: 'う', ほ: 'う', ご: 'う', ど: 'う' }, out = new Set(), cs = [...kana];
  cs.forEach((c, i) => { const next = cs[i + 1], put = (...r) => out.add([...cs.slice(0, i), ...r].join('')); if (i && /[うー]/.test(c) && /[うくすつゅゆおこそとょよろのもほごぞどぼ]/.test(cs[i - 1])) out.add([...cs.slice(0, i), ...cs.slice(i + 1)].join('')); if (LONG[c] === 'う' && c !== 'う' && !/[うーいんっゃゅょ]/.test(next || '')) put(c, 'う', ...cs.slice(i + 1)); if ((V[c] || R[c]) && (i || V[c])) put(V[c] || R[c], ...cs.slice(i + 1)); if (c === 'っ') { put(...cs.slice(i + 1)); } else if (i && /[かきくけこさしすせそたちつてとぱぴぷぺぽ]/.test(c) && !/[っん]/.test(cs[i - 1])) put('っ', ...cs.slice(i)); });
  out.delete(kana); return shuffle([...out].filter(x => /^[ぁ-ゖァ-ヶー]+$/.test(x)));
}
// Readings that dictionaries give too, or that people really say, so they can't be marked wrong: 依存 is いぞん and いそん, 悪口 is わるぐち and わるくち.
const ALSO = '本当:ほんと 格好:かっこ 面倒:めんど 可哀想:かわいそ 弟:おとと 三つ:みつ 四つ:よつ 六つ:むつ 八つ:やつ 湿気:しけ 女王:じょうおう 女房:にょうぼ 蝶々:ちょうちょ 端:はじ 免れる:まぬかれる 免れる:まぬがれる 誰:たれ 三階:さんがい 三階:さんかい 三軒:さんげん 三軒:さんけん 何階:なんがい 何階:なんかい 何軒:なんげん 何軒:なんけん 事務所:じむじょ 停留所:ていりゅうしょ 停留所:ていりゅうじょ 洗面所:せんめんしょ 入口:いりくち 入り口:いりくち 出入り口:でいりくち 悪口:わるくち 悪口:わるぐち 改札口:かいさつくち 非常口:ひじょうくち 搭乗口:とうじょうくち 依存:いそん 依存:いぞん 共存:きょうそん 共存:きょうぞん 既存:きそん 既存:きぞん 残存:ざんそん 寄贈:きそう 寄贈:きぞう 一戸建て:いっこたて 窓側:まどかわ 通路側:つうろかわ 内側:うちかわ 外側:そとかわ 裏側:うらかわ 側:かわ 側:がわ 人数:にんず'.split(' ').map(x => x.split(':'));
export const realToo = (word, reading) => ALSO.some(([w, r]) => (word === w && reading === r) || (w.length > 1 && word.startsWith(w) && reading.startsWith(r))) || S.content.items.some(x => x.kind === 'vocab' && x.word === word && x.kana === reading);
const metKana = script => S.content.items.filter(x => x.kind === 'kana' && x.script === script && met(x.id));
// A real word made only of kana this person has met.
export function kanaWord(i) {
  const have = new Set(metKana(i.script).flatMap(x => [...x.char])), kata = i.script === 'katakana', all = S.content.items.filter(x => x.kind === 'vocab' && ['N5', 'N4'].includes(x.level) && (!kata || /^[ァ-ヶー]+$/.test(x.word)) && !/[〜～]/.test(x.word) && !/^counter/.test(x.en)).map(x => ({ item: x, shown: kata ? x.word : x.kana })).filter(x => (kata || /^[ぁ-ゖ]+$/.test(x.shown)) && [...x.shown].length > 1 && [...x.shown].length <= 6 && [...x.shown].every(c => have.has(c) || c === 'ー' || c === 'っ' && have.has('つ') || c === 'ッ' && have.has('ツ'))), mine = all.filter(x => x.shown.includes(i.char));
  return pick(mine.length ? mine : all) || null;
}

// ---- exercises about the whole lesson ----
export function lessonLines(items, max = 2.5) { const seen = new Set(); return items.flatMap(i => sentencesFor(i).filter(e => split(e.jp) && easyEnough(i, max)(e)).map(e => ({ ...e, item: i }))).filter(e => { const k = plain(e.jp); return !seen.has(k) && seen.add(k); }); }
const AREAS = { food: /^(Food|At the table|At the café|In the kitchen)/, home: /^(At home|House|Around the house)/, family: /^Family/, clothes: /^Clothes/, body: /^(Body and health|Health and the body|At the doctor)/, nature: /^(Weather|Out in nature|Plants|Earth|Light and weather)/, travel: /^(Getting around|On the move|City and transport|Traffic)/, school: /^(In class|School)/, law: /^(Police|Courts|Rules and rights)/, money: /^(Money|The economy)/, government: /^(Politics|Government|Between nations)/ };
const NAMES = { food: 'food and drink', home: 'the home', family: 'family', clothes: 'clothes and looks', body: 'the body and health', nature: 'nature and weather', travel: 'getting around', school: 'school', law: 'the law', money: 'money', government: 'politics and nations' }, areaOf = name => Object.keys(AREAS).find(k => AREAS[k].test(name));
export function odd(items) {
  if (items[0]?.kind === 'kana') { for (const i of shuffle(items)) { const q = D.kanaOdd(i); if (q) return { kind: 'odd', ...q }; } return null; }
  const st = S.content.stations.find(s => s.items.includes(items[0]?.id)), area = st && areaOf(st.name); if (!area) return null; const words = s => s.items.map(id => S.items.get(id)).filter(i => i.kind === 'vocab' && i.pos === 'n' && i.word.length < 7), own = new Set(items.map(i => i.id));
  const three = shuffle(words(st)).sort((a, b) => own.has(b.id) - own.has(a.id) || met(b.id) - met(a.id)).slice(0, 3), far = S.content.stations.filter(s => s.line === st.line && areaOf(s.name) && areaOf(s.name) !== area && ![['food', 'home'], ['food', 'nature'], ['home', 'family'], ['clothes', 'body'], ['law', 'government'], ['money', 'government'], ['nature', 'travel']].some(p => p.includes(area) && p.includes(areaOf(s.name)))).flatMap(words), x = pick(far.filter(i => met(i.id))) || pick(far); if (three.length < 3 || !three.some(i => own.has(i.id)) || !x) return null;
  return { kind: 'odd', title: `Three of these are about ${NAMES[area]}. Which one isn't?`, prompt: () => h('span'), options: shuffle([...three, x]).map(i => ({ node: h('span', wordFace(i)), ok: i === x, word: i })), grid: true, answer: face(x), after: x.word, extra: `${nameOf(x)} is ${q$(gloss(x.en))}.`, why: g => [g?.word ? meansOf(g.word) : '', `${nameOf(x)} is ${q$(gloss(x.en))}, so it's the odd one out.`] };
}
// Words and their meanings, side by side.
export const match = list => ({ kind: 'match', title: 'Match the pairs', pairs: list.map(i => ({ item: i, skill: 'recognise', a: () => h('span', wordFace(i)), b: () => gloss(i.en), why: o => `${nameOf(i)} isn't ${q$(gloss(o.item.en))}. Try another.` })) });
const ease = t => unknown(t.a) + unknown(t.b);
// Exchanges that suit this lesson: at its level or below, and made mostly of words this person has met.
export function talksFor(items) { const r = Math.max(...items.map(i => rankOf(i.level || 'N5'))), kana = items[0]?.kind === 'kana', words = new Set(items.map(i => i.id)), uses = t => parseTokens(t.a + ' ' + t.b).some(x => words.has(itemOf(x)?.id)); return kana ? [] : TALKS.filter(t => rankOf(t.level) <= r).map(t => ({ ...t, score: ease(t) - (uses(t) ? 3 : 0) - rankOf(t.level) * 2.5 })).filter(t => ease(t) <= 2.5).sort((a, b) => a.score - b.score); }
const from = (list, n) => pick(list.slice(0, n));
const fewest = (t, ctx, k) => !(ctx.used?.get(k + t.a)) && (ctx.used?.set(k + t.a, 1), true);
export function halves(items, ctx = {}) { const all = talksFor(items), t = from(all, 4); if (!t) return null; const set = TALKS.filter(x => x.set === t.set); if (set.some(x => ease(x) > 5)) return null; return { kind: 'halves', title: 'Who\'s answering whom?', talk: true, pairs: set.map(x => ({ a: () => jp(x.a), b: () => jp(x.b), why: o => `The first line ${/[?？]\s*$/.test(x.aEn) ? 'asks' : 'says'} ${q$(x.aEn)} and that answer says ${q$(o.en)}`, en: x.bEn })), extra: null }; }
const says = (src, en) => h('div.says', h('span.vh', 'They say: '), h('p', jp(src)), en && h('p.muted', en));
export function reply(items, ctx = {}) {
  const t = from(talksFor(items).filter(x => tokensIn(x.b).length >= 3 && (!tight() || plain(x.b).length <= 14 && plain(x.a).length <= 16) && fewest(x, ctx, 'seen')), 3); if (!t) return null; const q = tiled(buildQ(t.b, t.bEn)); return { ...q, kind: 'reply', title: 'Build your reply', prompt: () => h('div', says(t.a, t.aEn), h('p.cue.small', 'You: ', t.bEn)), auto: plain(t.a), extra: null };
}
export function scene(items, ctx = {}) {
  const t = from(talksFor(items).filter(x => PLACES.includes(x.where) && rankOf(x.level) >= Math.min(3, Math.max(...items.map(i => rankOf(i.level)))) - 1), 5); if (!t) return null; const quiet = silent(), line = h('div.talk2', says(t.a), says(t.b)); return { kind: 'scene', title: quiet ? 'Where are these people?' : 'Listen. Where are they?', prompt: () => quiet ? h('div', h('div.talk2', says(t.a), says(t.b))) : h('button.listen', { type: 'button', 'aria-label': 'Play again', onclick: () => both(t) }, speaker()), play: () => both(t), options: shuffle([t.where, ...shuffle(PLACES.filter(p => p !== t.where)).slice(0, 3)]).map(p => ({ node: p, ok: p === t.where })), answer: t.where, extra: [ja(plain(t.a)), ` ${t.aEn} `, ja(plain(t.b)), ` ${t.bEn}`], silent: true, why: () => ['', `One asks ${q$(t.aEn)} The other says ${q$(t.bEn)}`] };
}
const both = async t => { if (await speak(plain(t.a), { role: 'A' }) === true) speak(plain(t.b), { role: 'B' }); };
// English with Japanese in it: 「 予定[よてい] が ある 」. The Japanese parts get their readings, and break between phrases.
export const readable = text => h('span', String(text).split(/((?:[「『（] ?)*[ぁ-ヺー一-龠々](?:[ぁ-ヺー一-龠々、。！？…「」『』（）[\]]| (?=[ぁ-ヺー一-龠々、。！？…「」『』（）]))*)/).map((t, n) => (n % 2 ? jp(t) : t)));
// The same as plain text, for the answer line and the voice: no readings, and no spaces except in the English.
export const unmarked = text => String(text).replace(/\[[ぁ-ゖー]+\]/g, '').replace(/([^\x00-\x7F]) (?=[^\x00-\x7F])/g, '$1');
// Everyday situations in Tokyo, with a reason beside every choice. They're written in real Tokyo speech, so they start with N4.
export function situation(items) { const s = tight() || !items.some(i => /^N[1-4]$/.test(i.level)) ? null : pick(S.content.situations || []); if (!s) return null; const [say, , because] = s.options.find(o => o[1]), right = unmarked(say); return { kind: 'situation', look: 'scene', title: s.ask, prompt: () => h('div', h('p.scene-text', readable(s.scene))), options: shuffle(s.options).map(o => ({ node: readable(o[0]), ok: !!o[1], text: o[2] })), answer: right, after: hasJapanese(right.slice(0, 1)) ? right : null, extra: because, why: g => [g?.text && !g.ok ? g.text : '', because] }; }

// ---- which exercise suits this item now ----
// 0: brand new or just missed. 1: still settling. 2: firm. 3: strong.
export function strength(item, ctx = {}) { if (ctx.miss?.get(item.id)) return 0; const c = card(item.id); return !c ? (ctx.right?.get(item.id) ? 1 : 0) : c.rating === 1 ? 0 : c.s < 4 ? 1 : c.s < 21 ? 2 : 3; }
const FAMILY = { meaning: 'mean', kanjiMeaning: 'mean', choose: 'pick', kanjiPick: 'pick', kanaPick: 'pick', copy: 'type', finishIt: 'type', write: 'type', kanaType: 'type', kanaWrite: 'type', kanaSay: 'type', read: 'type', gapType: 'type', typeGap: 'type', typeSentence: 'type', dictation: 'type', cloze: 'gap', wordGap: 'gap', particle: 'gap', sentence: 'tiles', build: 'tiles', reply: 'tiles', spell: 'tiles', kanaSpell: 'tiles', findWord: 'chips', fix: 'chips', halves: 'match' };
export const family = k => FAMILY[k] || k;
// The smallest phones get the shorter exercises, so a question never needs scrolling.
export const tight = () => globalThis.innerHeight < 380 || (globalThis.innerHeight < 620 && globalThis.innerWidth < 500);
const allowed = () => setting('typing') !== 'never', rolls = i => { const t = setting('typing'); return t === 'always' || (t !== 'never' && Math.random() < (RAMP[i.level] || RAMP.N5).share); };
export function forms(item, stage, ctx = {}, type) {
  const s = strength(item, ctx), step = stepOf(item), long = tight() && (item.phrase || '').length > 6, out = [], f = (w, kind, fn) => w > 0 && out.push([w, kind, fn]), loud = !silent() && (!item.own || engine().voices.some(v => !v.recorded) || !!stampOf(item.word || item.title)), m = k => () => M[k](item), d = k => () => D[k](item, ctx), c = card(item.id, 'produce')?.s, kanji = hasKanji(item.word || ''), one1 = k => () => { const e = choose(item, ctx); return e && M[k](one(item, e)); };
  const rest = family(ctx.recent?.at(-1)) === 'type' && setting('typing') !== 'always', typed = allowed() && (type ?? (!rest && (rolls(item) || (stage === 'recall' && s >= 2)))); // never two typed answers in a row, unless someone asked for them
  if (item.kind === 'vocab') {
    if (stage === 'check') { f([3, 3, 1, .3][s], 'meaning', m('meaning')); f([4, 4, 3, 1][s], 'context', d('context')); f([3, 3, 1, .5][s], 'findWord', d('findWord')); f(loud ? 3 : 0, 'hear', m('hear')); f(kanji ? s + 1 : 0, 'wordRead', d('wordRead')); f([1, 1, 3, 4][s], 'choose', m('choose')); f([0, 0, 3, 5][s], 'wordGap', d('wordGap')); f(kanji && allowed() && s > 1 ? 3 : 0, 'read', m('read')); }
    else if (typed) { const help = ctx.miss?.get(item.id) ? 0 : c; f(3, typedKind(item, help), () => typedWord(item, help)); f(step > 0 || s > 1 ? 3 : 0, 'gapType', d('gapType')); if (step < 3 && s < 2) f(1, 'copy', m('copy')); if (step > 2) f(1, 'finishIt', item.kana.length > 1 ? m('finishIt') : () => null); }
    else { f(2, 'choose', m('choose')); f(5, 'wordGap', d('wordGap')); f(2, 'spell', d('spell')); f(allowed() ? .3 : 0, 'copy', m('copy')); f(kanji ? .3 : 0, 'wordRead', d('wordRead')); }
  } else if (item.kind === 'phrase') {
    if (stage === 'check') { f(3, 'meaning', m('meaning')); f(loud ? 3 : 0, 'hear', m('hear')); f(3, 'where', d('where')); f(2, 'native', item.plain !== item.phrase && !long ? m('native') : () => null); f(1, 'choose', m('choose')); }
    else if (typed && item.kana.length <= 8) { f(3, typedKind(item, c), () => typedWord(item, c)); f(1, 'copy', m('copy')); }
    else { f(2, 'choose', m('choose')); f(3, 'native', item.plain !== item.phrase && !long ? m('native') : () => null); f(2, 'spell', d('spell')); }
  } else if (item.kind === 'kanji') {
    const twin = S.byWord.has(item.char), again = twin && met(S.byWord.get(item.char).id); // a word that is just this kanji already asks for its meaning
    if (stage === 'recall' && typed && kanjiWords(item).length) f(4, 'read', m('kanjiWord')); f(3, 'kanjiGap', d('kanjiGap')); f(s > 0 || stage === 'recall' ? 3 : 1, 'wordRead', d('wordRead')); f(again ? .2 : 2, 'kanjiMeaning', m('kanjiMeaning')); f(again ? .2 : 2, 'kanjiPick', m('kanjiPick')); f(twin && stage === 'recall' ? 1 : 0, 'kanjiRead', m('kanjiRead'));
  } else if (item.kind === 'kana') {
    if (type && allowed()) { f(2, 'kanaType', m('kanaType')); f(stage === 'recall' ? 3 : 0, 'kanaSay', d('kanaSay')); }
    else if (stage === 'check') { f(2, 'kanaRead', m('kanaRead')); f(2, 'kanaPick', m('kanaPick')); f(loud ? 3 : 0, 'kanaHear', d('kanaHear')); }
    else { f(4, 'kanaWord', d('kanaWord')); f(4, 'kanaSpell', d('kanaSpell')); f(1, 'kanaPick', m('kanaPick')); f(1, 'kanaRead', m('kanaRead')); f(typed ? 2 : 0, 'kanaType', m('kanaType')); f(loud ? 2 : 0, 'kanaHear', d('kanaHear')); }
  } else if (item.kind === 'grammar') {
    if (stage === 'check') { f(4, 'cloze', one1('cloze')); f(s > 0 ? 3 : .5, 'fix', d('fix')); f(s > 1 && typed ? 2 : 0, 'typeGap', one1('typeGap')); }
    else { f(typed ? (type ? 9 : 3) : 0, 'typeGap', () => { const e = choose(item, ctx); return e && M.typeGap(one(item, e), { help: step < 2 && s < 2 }); }); f(typed && step > 1 && s > 1 ? 2 : 0, 'typeSentence', one1('typeSentence')); if (!type) { f(3, 'fix', d('fix')); f(3, 'sentence', d('sentence')); f(1, 'cloze', one1('cloze')); } }
  } else if (item.kind === 'place') for (const x of placeForms(item, s)) f(...x);
  return out;
}
// Picks an exercise, keeping away from the kinds that have just been used and the one already waiting next.
export function pickForm(item, stage, ctx = {}, type) {
  const list = forms(item, stage, ctx, type), last = ctx.recent?.at(-1), prev = ctx.recent?.at(-2), then = ctx.ahead, apart = k => family(k) !== family(last) && (!then || family(k) !== family(then)), fresh = k => !ctx.used?.has(`${item.id} ${k}`), tiers = [k => apart(k) && k !== prev && fresh(k), k => apart(k) && fresh(k), apart, k => k !== last && k !== then, k => k !== last, () => true], tried = new Set();
  for (const ok of tiers) { let rest = list.filter(x => ok(x[1]) && !tried.has(x)); while (rest.length) { let r = Math.random() * rest.reduce((a, x) => a + x[0], 0); const x = rest.find(x => (r -= x[0]) < 0) || rest.at(-1); tried.add(x); rest = rest.filter(y => y !== x); const q = x[2](); if (q) ctx.used?.set(`${item.id} ${x[1]}`, 1); if (q) return { ...q, kind: q.kind && !D[x[1]] ? q.kind : x[1], item, skill: stage !== 'check' && ['vocab', 'phrase'].includes(item.kind) ? 'produce' : 'recognise' }; } }
  return type ? pickForm(item, stage, ctx) : null;
}
