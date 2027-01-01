// Builds questions for any item and runs lessons, reviews and tests with one player.
import { tripFor } from './stops.js';
import { h, add, fill, go, S, $app, shuffle, pick, card, known, record, dueCards, silent, speak, hush, sayBtn, speaker, jp, wordFace, setting, now, say, face, LINES } from './core.js';
import { arrival, doors } from './train.js';
import { sfx, effectsOn } from './sound.js';
import { closeTo, closeOrder } from './near.js';
import { nextStop as callStop, onBoard } from './board.js';
import { normKana, toKana, toRomaji, toHira } from './kana.js';
import { mike } from './mascot.js';
import { parseTokens, plain, hasKanji } from './text.js';
import { sameText } from './ime.js';
import { attach } from './keyboard.js';
import { sayable, sayThis } from './speak.js';

const pool = (item, f) => S.content.items.filter(i => i.kind === item.kind && i.id !== item.id && f(i));
function distract(item, label, n = 3, ok = () => true) {
  const base = i => label(i) && label(i) !== label(item) && ok(i);
  // Kana choices come from the same row or from kana already studied, so nobody is asked about signs they have never met.
  const kana = item.kind === 'kana', same = i => !kana || i.char.length === item.char.length;
  const near = pool(item, i => i.level === item.level && i.pos === item.pos && i.script === item.script && same(i) && (!kana || i.row === item.row || card(i.id)) && base(i));
  const mid = pool(item, i => i.level === item.level && i.script === item.script && same(i) && base(i)), far = pool(item, i => i.script === item.script && base(i));
  const out = [], seen = new Set([label(item)]);
  for (const g of [near, mid, far]) for (const i of shuffle(g)) { if (out.length >= n) return out; if (!seen.has(label(i))) { seen.add(label(i)); out.push(i); } }
  return out;
}
const choices = (item, label, node = label, ok) => shuffle([item, ...distract(item, label, 3, ok)]).map(i => ({ node: node(i), ok: i.id === item.id, item: i }));
const big = (text, small) => h('div.big', { lang: 'ja' }, text, small && h('span.reading', small));
const listen = text => ({ prompt: () => h('button.listen', { type: 'button', 'aria-label': 'Play again', onclick: () => speak(text) }, speaker()), auto: text });
const kanjiReadings = k => [...k.on, ...k.kun].map(toHira);
export const kanjiWords = k => S.content.items.filter(i => i.kind === 'vocab' && i.word.includes(k.char));

// A text as it is written, and as it sounds.
const spelt = src => { const s = src.replace(/[{}]/g, ''); return [plain(s), parseTokens(s).map(t => t.segs.map(x => x.r ?? x.t).join('')).join('')]; };

export const M = {
  meaning: i => ({ title: 'What does this mean?', prompt: () => big(face(i)), options: choices(i, x => x.en), answer: i.en, after: say(i) }),
  hear: i => ({ title: 'What did you hear?', ...listen(i.word || i.phrase), options: choices(i, x => x.en, x => x.en, x => x.kana !== i.kana), answer: i.en, reveal: true }),
  read: i => ({ title: 'Type the reading', prompt: () => big(i.word), accept: [i.kana], ime: true, kanaOnly: true, answer: i.kana, after: i.word, hint: i.en }),
  choose: i => ({ title: 'Choose the Japanese', prompt: () => h('div.cue', i.en), options: choices(i, x => x.en, x => h('span', wordFace(x)), x => x.kana !== i.kana), answer: i.word || i.phrase, after: say(i) }),
  write: i => ({ title: 'Type it in Japanese', prompt: () => h('div.cue', i.en), accept: S.content.items.filter(x => x.kind === i.kind && x.en === i.en).flatMap(x => [x.word || x.phrase, x.kana]), ime: true, answer: (i.word || i.phrase) + (hasKanji(i.word || i.phrase) ? `（${i.kana}）` : ''), after: say(i) }),
  // Two gentler ways to type a word: copy it, then finish it from its first kana.
  copy: i => ({ title: 'Type what you see', prompt: () => h('div', big(i.word || i.phrase, hasKanji(i.word || i.phrase) && i.kana), h('p.cue', i.en)), accept: [i.word || i.phrase, i.kana], ime: true, answer: i.kana, after: say(i) }),
  finishIt: i => ({ title: 'Finish typing this word', prompt: () => h('div', h('div.cue', i.en), h('div.big.start', { lang: 'ja', 'aria-label': `Starts with ${i.kana[0]}, ${i.kana.length} kana` }, i.kana[0] + '○'.repeat(i.kana.length - 1))), accept: [i.word || i.phrase, i.kana], ime: true, hint: 'Type the whole word, including the part you can see.', answer: (i.word || i.phrase) + (hasKanji(i.word || i.phrase) ? `（${i.kana}）` : ''), after: say(i) }),
  kanaWrite: i => ({ title: `Type "${i.romaji}" in ${i.script}`, prompt: () => h('div.cue', i.romaji), accept: S.content.items.filter(x => x.kind === 'kana' && x.script === i.script && x.romaji === i.romaji).map(x => x.char), ime: true, answer: i.char, after: i.char }),
  native: i => ({ title: 'How would someone in Tokyo say it?', prompt: () => h('div', h('div.cue', { lang: 'ja' }, i.plain), h('p.muted', i.en)), options: choices(i, x => x.phrase, x => h('span', wordFace(x)), x => x.phrase !== i.plain), answer: i.phrase, after: i.phrase, extra: i.note }),
  kanaType: i => ({ title: 'Type the sound in romaji', prompt: () => big(i.char), accept: [i.romaji, ...({ ji: ['zi', 'di'], zu: ['du'], wo: ['o'], shi: ['si'], chi: ['ti'], tsu: ['tu'], fu: ['hu'], n: ['nn'] }[i.romaji] || [])], answer: i.romaji, after: i.char }),
  kanaPick: i => ({ title: `Which one is "${i.romaji}"?`, prompt: () => h('div.cue', i.romaji), options: choices(i, x => x.romaji, x => h('span.jp.kbig', { lang: 'ja' }, x.char)), grid: true, answer: i.char, after: i.char }),
  kanaRead: i => ({ title: 'How does this sound?', prompt: () => big(i.char), options: choices(i, x => x.romaji), grid: true, answer: i.romaji, after: i.char }),
  // The reading aid never appears where it would give the answer away, or on hard questions.
  kanjiMeaning: (i, { hard, kana = setting('kanjiKana') } = {}) => ({ title: 'What does this kanji mean?', prompt: () => big(i.char, kana && !hard && !((card(i.id)?.s || 0) >= 21) ? [i.kun[0], i.on[0]].filter(Boolean).join(' · ') : null), options: choices(i, x => x.en), answer: i.en }),
  kanjiRead: i => { const r = i.kun[0] || i.on[0], mine = kanjiReadings(i); return { title: 'How do you read this kanji?', prompt: () => big(i.char), options: choices(i, x => x.id === i.id ? r : (i.kun[0] ? x.kun[0] : x.on[0]), x => h('span', { lang: 'ja' }, x.id === i.id ? r : (i.kun[0] ? x.kun[0] : x.on[0])), x => !mine.includes(toHira((i.kun[0] ? x.kun[0] : x.on[0]) || ''))), grid: true, answer: [...i.kun, ...i.on].join('、'), after: r, extra: i.en }; },
  kanjiPick: i => ({ title: 'Choose the kanji', prompt: () => h('div.cue', i.en), options: choices(i, x => x.en, x => h('span.jp.kbig', { lang: 'ja' }, x.char)), grid: true, answer: i.char }),
  kanjiWord: i => { const w = pick(kanjiWords(i).filter(x => x.level <= 'N9')); return w ? { ...M.read(w), hint: null, extra: `${w.en}. ${i.char}: ${i.en}` } : M.kanjiRead(i); },
  cloze: i => {
    const e = pick(i.examples), ans = /\{([^}]+)\}/.exec(e.jp)[1], [a, b] = e.jp.split(/\{[^}]+\}/);
    return { title: 'Fill in the gap', prompt: () => h('div', h('p.sentence', jp(a), h('span.gap', ' '), jp(b)), h('p.muted', e.en)), options: shuffle([{ t: ans, ok: true }, ...e.wrong.map(t => ({ t }))]).map(o => ({ node: jp(o.t), ok: o.ok })), answer: plain(e.jp), after: plain(e.jp), extra: i.en };
  },
  // Typed grammar. Kanji and kana both count. `help` lists the pieces to choose from.
  typeGap: (i, { help } = {}) => {
    const e = pick(i.examples), ans = /\{([^}]+)\}/.exec(e.jp)[1], [a, b] = e.jp.split(/\{[^}]+\}/);
    return { title: 'Type the missing part', prompt: () => h('div', h('p.sentence', jp(a), h('span.gap', ' '), jp(b)), h('p.muted', e.en), help && h('p.wordlist', 'One of these: ', h('span', { lang: 'ja' }, shuffle([ans, ...e.wrong]).map(plain).join('、')))), check: t => sameText(ans, t) || sameText(e.jp, t), near: spelt(ans), ime: true, hint: `Use the pattern that means "${i.en}"`, answer: plain(ans), after: plain(e.jp), extra: plain(e.jp) };
  },
  typeSentence: i => {
    const e = pick(i.examples), full = e.jp.replace(/[{}]/g, ''), words = [...new Set(parseTokens(full).filter(t => hasKanji(t.surface)).map(t => t.lemma))];
    return { title: 'Type the whole sentence', prompt: () => h('div', h('div.cue', e.en), words.length > 0 && h('p.wordlist', 'Words to use: ', h('span', { lang: 'ja' }, words.join('、')))), check: t => sameText(full, t), near: spelt(full), ime: true, hint: `Use the pattern that means "${i.en}"`, answer: plain(full), after: plain(full), extra: 'If yours says the same thing another way, tap "I was right".' };
  },
  dictation: i => {
    const e = pick(i.examples), full = e.jp.replace(/[{}]/g, ''), text = plain(full);
    return { title: 'Type what you hear', ...listen(text), check: t => sameText(full, t), near: spelt(full), ime: true, answer: text, after: text, extra: e.en };
  },
  build: i => { const e = pick(i.examples); return buildQ(e.jp.replace(/[{}]/g, ''), e.en, i.en); },
};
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
export function buildQ(text, en, extra) {
  const comma = /、/.test(text), toks = parseTokens(text).filter(t => !t.punct), src = text.trim().split(/\s+/).filter(t => !parseTokens(t)[0].punct);
  return { title: 'Put the words in order', prompt: () => h('div.cue', en), tiles: src.map((s, i) => ({ s, t: toks[i]?.surface ?? plain(s) })), check: g => { const r = sameSentence(toks.map(t => t.surface), g); return comma && r === 'moved' ? false : r; }, nearly: g => closeOrder(toks.map(t => t.surface), g), answer: plain(text), after: plain(text), extra };
}
// Typing turns up at every level, because it's a good way to remember. It starts with copying short words, and there's more of it, with less help, from level to level.
export const RAMP = { N5: { share: .35, step: 0 }, N4: { share: .45, step: 1 }, N3: { share: .6, step: 2 }, N2: { share: .75, step: 3 }, N1: { share: .85, step: 4 } };
const rampOf = i => RAMP[i.level] || (i.kind === 'kana' ? RAMP.N5 : RAMP.N4);
const typing = i => { const t = setting('typing'); return t === 'always' || (t !== 'never' && Math.random() < rampOf(i).share); };
// How much help a typed word comes with: copy it, finish it, or write it from nothing.
export function typedWord(i, s = 0) { const { step } = rampOf(i), n = s > 4 || step >= 3 ? 2 : step >= 1 || s > 1 ? 1 : 0; return (n === 2 ? M.write : n === 1 && i.kana.length > 1 ? M.finishIt : M.copy)(i); }
const typedGrammar = (i, firm) => { const { step } = rampOf(i); return !firm || step < 1 ? M.typeGap(i, { help: step < 2 && !firm }) : pick([M.typeGap, M.typeSentence, ...(silent() || step < 2 ? [] : [M.dictation])])(i); };
export function question(item, skill = 'recognise', opt = {}) {
  const c = card(item.id, skill), off = setting('typing') === 'never', typed = !off && !opt.easy && (opt.type || typing(item)), short = item.kana?.length <= 8, firm = (c?.s || 0) > 4 && !opt.easy;
  let q;
  if (item.kind === 'vocab') q = skill === 'produce' ? ((firm || typed) && !off ? typedWord(item, c?.s) : M.choose(item)) : pick(firm && !off && hasKanji(item.word) ? (silent() ? [M.meaning, M.read] : [M.meaning, M.hear, M.read]) : silent() ? [M.meaning] : [M.meaning, M.hear])(item);
  else if (item.kind === 'phrase') q = skill === 'produce' ? (firm && Math.random() < .6 ? M.native(item) : typed && short ? typedWord(item, c?.s) : (firm ? M.native : M.choose)(item)) : pick(silent() ? [M.meaning] : [M.meaning, M.hear])(item);
  else if (item.kind === 'kana') q = (typed ? pick(c && item.script === 'hiragana' ? [M.kanaType, M.kanaWrite] : [M.kanaType]) : firm ? M.kanaType : pick([M.kanaRead, M.kanaPick]))(item);
  else if (item.kind === 'kanji') q = typed && c ? M.kanjiWord(item) : opt.type && kanjiWords(item).length ? { ...M.copy(kanjiWords(item)[0]), extra: `${item.char}: ${item.en}` } : pick(firm ? off ? [M.kanjiMeaning, M.kanjiRead] : [M.kanjiMeaning, M.kanjiRead, M.kanjiWord] : [M.kanjiMeaning, M.kanjiRead, M.kanjiPick])(item, opt);
  else if (typed && c && (firm || Math.random() < .5)) q = typedGrammar(item, firm);
  else q = pick(item.examples.some(e => parseTokens(e.jp.replace(/[{}]/g, '')).length > 3) ? [M.cloze, M.build] : [M.cloze])(item);
  return { ...q, item, skill };
}

// ---- teaching cards ----
export function teach(item) {
  const c = h('div.teach');
  if (item.kind === 'vocab' || item.kind === 'phrase') {
    add(c, h('p.kicker', item.kind === 'phrase' ? item.register : card(item.id) ? 'Word' : 'New word'), h('div.big' + (face(item).length > 7 ? '.long' : ''), wordFace(item)), h('p.cue', item.en), sayBtn(say(item)));
    if (item.kind === 'phrase') add(c, h('p.plainform', 'Textbook: ', h('span', { lang: 'ja' }, item.plain)), h('p.note', item.note));
    else { const ex = example(item); if (ex) add(c, h('div.example', h('p', jp(ex.jp)), h('p.muted', ex.en), sayBtn(plain(ex.jp), 'Play the example'))); }
  } else if (item.kind === 'kana') {
    const other = S.items.get('c:' + String.fromCharCode(...[...item.char].map(x => x.charCodeAt(0) + (item.script === 'hiragana' ? 96 : -96))));
    add(c, h('p.kicker', item.script), h('div.big.glyph', { lang: 'ja' }, item.char), h('p.cue', item.romaji), sayBtn(item.char), other && h('p.muted', `${item.script === 'hiragana' ? 'Katakana' : 'Hiragana'} for the same sound: `, h('span', { lang: 'ja' }, other.char)));
  } else if (item.kind === 'kanji') {
    add(c, h('p.kicker', `${card(item.id) ? 'Kanji' : 'New kanji'} · ${item.strokes} strokes`), h('div.big.glyph', { lang: 'ja' }, item.char), h('p.cue', item.en),
      h('dl.readings', item.kun.length ? [h('dt', 'On its own'), h('dd', { lang: 'ja' }, item.kun.join('、'))] : [], [h('dt', 'In compounds'), h('dd', { lang: 'ja' }, item.on.join('、'))]),
      h('ul.words', kanjiWords(item).slice(0, 3).map(w => h('li', h('span', wordFace(w)), h('span.muted', w.en)))));
  } else {
    add(c, h('p.kicker', 'Grammar'), h('div.big.long', { lang: 'ja' }, item.title), h('p.cue', item.en), h('p.note', item.body),
      item.examples.map(e => h('div.example', h('p', jp(e.jp.replace(/[{}]/g, ''))), h('p.muted', e.en), sayBtn(plain(e.jp), 'Play the example'))));
  }
  return c;
}
let exIndex;
function example(item) {
  if (!exIndex) { exIndex = new Map(); const put = (jpText, en) => { for (const t of parseTokens(jpText)) if (!t.gloss && !exIndex.has(t.lemma)) exIndex.set(t.lemma, { jp: jpText, en }); };
    for (const g of S.content.items) if (g.kind === 'grammar') g.examples.forEach(e => put(e.jp.replace(/[{}]/g, ''), e.en));
    for (const j of S.content.journeys) for (const s of Object.values(j.scenes)) for (const l of s.steps) if (l.who !== undefined && l.en && l.jp.length < 90) put(l.jp, l.en); }
  return exIndex.get(item.word);
}

// ---- player ----
// steps: {teach:item} or question objects. onDone receives [{item, skill, misses}].
export function play({ title, steps, back = '#/', immediate = false, source = 'lesson', onDone, retry = true, rate = true }) {
  document.body.classList.add('playing'); hush();
  const total = steps.length, queue = [...steps], results = new Map(); let done = 0, finished = false, pending = null, later = 0, talking = null;
  const bar = h('div.track', { role: 'progressbar', 'aria-label': 'Progress', 'aria-valuemin': 0, 'aria-valuemax': total }, h('div.track-fill'), h('div.track-train'));
  const stage = h('main.stage', { tabindex: -1 }), foot = h('footer.foot');
  const leave = () => { cleanup(); go(back); };
  // A lesson closed early keeps the answers given so far. Reviews save each answer as it is given.
  const save = () => !immediate && rate ? record([...results.values()].map(r => ({ item: r.item.id, skill: r.skill, rating: r.easy ? 4 : r.misses || r.almost ? 2 : 3, source }))) : null;
  const cleanup = () => { clearTimeout(later); talking?.(); talking = null; if (!finished) { pending?.(); save(); } finished = true; hush(); document.body.classList.remove('playing'); removeEventListener('keydown', keys); removeEventListener('hashchange', cleanup); };
  let onKey = null; const keys = e => { if (e.isComposing || document.querySelector('dialog[open]')) return; if (e.key === 'Escape') return leave(); onKey?.(e); };
  addEventListener('keydown', keys); setTimeout(() => !finished && addEventListener('hashchange', cleanup));
  fill($app(), h('div.player', h('header.phead', h('button.x', { 'aria-label': 'Leave ' + title, onclick: leave }, '×'), bar), stage, foot));
  const setBar = () => { const p = Math.min(1, done / total); bar.style.setProperty('--p', p); bar.setAttribute('aria-valuenow', done); };
  const log = (q, ok, almost) => { if (!q.item) return; const k = q.item.id + q.skill, r = results.get(k) || { item: q.item, skill: q.skill, misses: 0, right: 0 }; ok ? r.right++ : r.misses++; if (almost) r.almost = true; results.set(k, r); };
  const cta = (label, fn, cls = '') => h('button.btn.main' + cls, { onclick: fn }, label);
  const enter = fn => { onKey = e => { if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') { e.preventDefault(); fn(); } }; };

  function next() {
    if (finished) return; clearTimeout(later); setBar(); hush(); foot.className = 'foot'; stage.scrollTop = 0; onKey = null;
    const s = queue.shift(); if (!s) return end();
    if (s.teach) {
      const skip = card(s.teach.id) ? null : h('button.btn.quiet', { onclick: () => { for (let i = queue.length - 1; i >= 0; i--) if ((queue[i].item || queue[i].teach)?.id === s.teach.id) { queue.splice(i, 1); done++; } results.set(s.teach.id + 'known', { item: s.teach, skill: 'recognise', misses: 0, right: 1, easy: true }); done++; next(); } }, 'I know this');
      const on = () => { done++; next(); };
      fill(stage, h('h1.vh', card(s.teach.id) ? 'Look at this again' : 'Something new'), source === 'lesson' && !done && h('div.depart', mike('conductor', 76), h('p', h('span', { lang: 'ja' }, '出発進行！'), h('small', 'And we\'re off!'))), teach(s.teach)); fill(foot, h('div.row', skip, cta('Continue', on))); enter(on); if (say(s.teach)) speak(say(s.teach)); stage.focus({ preventScroll: true }); return;
    }
    if (s.speak) { talking = sayThis(s.speak, { stage, foot, alive: () => !finished && talking, next: () => { talking = null; done++; next(); }, rest: () => { talking = null; done++; for (let i = queue.length - 1; i >= 0; i--) if (queue[i].speak) { queue.splice(i, 1); done++; } next(); } }); return; }
    ask(s);
  }
  function ask(q) {
    let answered = false, almost = false;
    // Another go for a near miss, or for something still new. Never in a test, and never when two choices would leave only the answer.
    const learning = source === 'lesson' || source === 'game' || (q.item && (card(q.item.id, q.skill)?.s || 0) < 5), again = close => !almost && source !== 'test' && (close || learning);
    const nudge = (close, tip) => {
      almost = true; pending = null; foot.className = 'foot near'; foot.querySelectorAll('.nearly').forEach(e => e.remove());
      foot.prepend(h('div.peek.nearly', mike('think', 64)), h('div.verdict.nearly', { role: 'status' }, h('i.lamp', { 'aria-hidden': 'true' }), h('strong', h('span', { lang: 'ja' }, 'おしい！'), ' Not quite right'), h('p', (close ? 'So close! ' : '') + tip)));
    };
    const finish = (ok, { note, given, override } = {}) => {
      if (answered) return; answered = true; onKey = null; const first = !q.again;
      const settle = rating => { if (immediate && q.item && first) record([{ item: q.item.id, skill: q.skill, rating, source }]); };
      pending = () => { if (first) { log(q, !!ok, almost); settle(ok ? almost ? 2 : 3 : 1); } }; // answered, but Continue not pressed yet
      const good = (rating) => { pending = null; if (first) { log(q, true, almost); settle(almost ? 2 : rating); } done++; next(); };
      const bad = () => { pending = null; if (first) { log(q, false); settle(1); } if (retry) queue.splice(Math.min(queue.length, 3), 0, { ...(q.item && !q.fixed ? question(q.item, q.skill, { easy: true }) : q), again: true }); else done++; next(); };
      const main = cta('Continue', () => (ok ? good(3) : bad()), ok ? '.ok' : '.no');
      foot.className = 'foot ' + (ok ? 'ok' : 'no');
      fill(foot, h('div.peek', mike(ok ? pick(['happy', 'cheer']) : 'happy', 64)), h('div.verdict', { role: 'status' }, h('i.lamp', { 'aria-hidden': 'true' }), h('strong', ok ? (note || h('span', { lang: 'ja' }, almost ? 'できた！' : pick(['正解！', 'いいね！', 'その通り！']))) : [h('span', { lang: 'ja' }, 'ドンマイ！'), ' Not this time']), (!ok || q.reveal || ok === 'moved') && h('p', !ok && 'Answer: ', h('span', { lang: 'ja' }, q.answer)), q.reveal && h('p.muted', { lang: 'ja' }, q.item.word || q.item.phrase), q.extra && h('p.muted', q.extra)),
        h('div.row', immediate && ok && first && !almost && q.item && [h('button.btn.quiet', { onclick: () => good(2) }, 'Hard'), h('button.btn.quiet', { onclick: () => good(4) }, 'Easy')], !ok && override && h('button.btn.quiet', { onclick: () => good(3) }, 'I was right'), main));
      if (ok) sfx('good'); if (q.after && !q.silent) later = setTimeout(() => speak(q.after), ok && effectsOn() ? 520 : 0); main.focus({ preventScroll: true });
      requestAnimationFrame(() => (stage.querySelector('.opt.no') || stage.querySelector('.opt.ok'))?.scrollIntoView({ block: 'nearest' }));
    };
    const body = h('div.q' + (q.look ? '.' + q.look : ''), h('h1.qtitle', q.title), q.prompt());
    if (q.options) {
      const bs = q.options.map((o, i) => h('button.opt', { type: 'button', onclick: () => {
        if (answered || bs[i].disabled) return;
        if (!o.ok && bs.length > 2 && again(false)) { bs[i].disabled = true; bs[i].classList.add('near'); bs[i].append(h('span.mark', { 'aria-hidden': 'true' }, '△')); nudge(false, 'Have another go.'); const on = bs.find(b => !b.disabled); on.focus({ preventScroll: true }); requestAnimationFrame(() => bs.at(-1).scrollIntoView({ block: 'nearest' })); return; }
        bs.forEach((b, j) => { b.disabled = true; if (q.options[j].ok) { b.classList.add('ok'); b.append(h('span.mark', { 'aria-hidden': 'true' }, '✓')); } }); if (!o.ok) { bs[i].classList.add('no'); bs[i].append(h('span.mark', { 'aria-hidden': 'true' }, '✗')); } if (o.note) q.extra = o.note; finish(!!o.ok); } }, h('span.key', { 'aria-hidden': 'true' }, i + 1), h('span', o.node)));
      add(body, h('div.opts' + (q.grid ? '.grid' : ''), bs)); fill(foot, );
      onKey = e => { const n = +e.key; if (n >= 1 && n <= bs.length) bs[n - 1].click(); };
    } else if (q.accept || q.ime) {
      const input = h('input.type', { type: 'text', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', lang: q.ime ? 'ja' : 'en', 'aria-label': q.title, placeholder: q.ime ? 'Type romaji or kana' : 'romaji' });
      let composing = false; input.addEventListener('compositionstart', () => (composing = true)); input.addEventListener('compositionend', () => (composing = false));
      if (q.ime) input.addEventListener('input', () => { if (composing) return; const v = toKana(input.value, false); if (v !== input.value) input.value = v; });
      const kb = q.ime && attach(input, { kanaOnly: q.kanaOnly, submit: () => submit() });
      const submit = () => { if (composing || answered) return; kb && kb.finish(); const raw = input.value.trim(); if (!raw) { input.focus(); return; } const ok = q.check ? q.check(raw) : q.accept.some(a => q.ime ? raw === a || normKana(raw) === normKana(a) : raw.toLowerCase() === a), close = !ok && closeTo(raw, q.near || q.accept || [], !q.ime);
        if (!ok && again(close)) { input.classList.add('near'); nudge(close, close ? 'Check it once more.' : 'Have another go.'); input.focus(); return; }
        input.disabled = true; input.classList.remove('near'); input.classList.add(ok ? 'ok' : 'no'); finish(ok, { override: true }); };
      add(body, input, kb && kb.bar, q.hint && h('p.muted', q.hint), kb && kb.picker); fill(foot, h('div.row', h('button.btn.quiet', { onclick: () => { input.disabled = true; finish(false); } }, "Don't know"), cta('Check', submit)), kb && kb.panel);
      input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); e.stopPropagation(); submit(); } });
      setTimeout(() => input.focus(), 30);
    } else if (q.tiles) {
      const line = h('div.train', { 'aria-label': 'Your sentence', lang: 'ja' }), yard = h('div.yard', { lang: 'ja' });
      for (const t of shuffle(q.tiles)) { const b = h('button.car', { type: 'button', onclick: () => { if (answered) return; (b.parentNode === yard ? line : yard).append(b); } }, jp(t.s)); b.t = t.t; add(yard, b); }
      const check = () => { if (yard.children.length) { line.classList.remove('shake'); void line.offsetWidth; line.classList.add('shake'); return; } const got = [...line.children].map(b => b.t), r = q.check(got), close = !r && !!q.nearly?.(got); if (!r && again(close)) { line.classList.add('near'); return nudge(close, close ? 'Two words are in each other\'s place.' : 'Try a different order.'); } line.classList.remove('near'); finish(r, { note: r === 'moved' ? 'Also correct. The usual order:' : null }); };
      add(body, h('div.rail', line), yard); fill(foot, h('div.row', cta('Check', check))); enter(check);
    }
    fill(stage, body); if (q.auto) speak(q.auto); if (!q.accept && !q.ime) stage.focus({ preventScroll: true });
  }
  async function end() {
    const list = [...results.values()], saved = save(); finished = true; cleanup(); await saved;
    onDone(list);
  }
  next();
}

export function summary({ title, jpTitle, line, list, more = [], back = '#/', mood, talk = false }) {
  const missed = list.filter(r => r.misses), right = list.filter(r => !r.misses && !r.almost).length, scheduled = missed.some(r => S.items.has(r.item.id)); // made-up game sentences are not in the review schedule
  fill($app(), h('main.page.finish', mike(mood || (missed.length > list.length / 2 ? 'happy' : list.length && right === list.length ? 'love' : 'cheer'), 150), h('p.arrive', { lang: 'ja' }, jpTitle || '到着'), h('h1', title), h('p.lead', !list.length ? '' : right * 2 >= list.length ? `You got ${right} of ${list.length} right first time` : `${list.length} practised.` + (scheduled && missed.length ? ` You'll see ${missed.length} of them again soon.` : '')), arrival(), talk && onBoard(),
    missed.length ? h('section.panel', h('h2', scheduled ? 'Coming back soon' : 'Worth another look'), h('ul.words', missed.map(r => h('li', h('span', { lang: 'ja' }, face(r.item)), h('span.muted', r.item.en || r.item.romaji))))) : null,
    h('div.stack', more, h('a.btn.wide', { href: back }, 'Back')))); scrollTo(0, 0);
}
const nextLessons = st => st.lessons.map((ids, i) => ({ ids, i, left: ids.filter(id => !card(id)).length }));
// Things added after the version you are on don't reopen a finished stop. They wait there, marked as new.
const arrived = id => !card(id) && (S.content.course.since[id] || 1) > (setting('course') || 1);
export function stationState(st) { const due = st.items.filter(id => !arrived(id)), n = due.filter(id => card(id)).length, done = due.length > 0 && n === due.length; return { n, total: done ? due.length : st.items.length, done, fresh: st.items.length - due.length, all: due.length === 0 }; }
export function nextStop(line) {
  const sts = S.content.stations.filter(s => s.line === line), at = sts.findLastIndex(s => s.items.some(id => card(id)));
  return sts.find((s, i) => { const x = stationState(s); return !x.done && !(x.all && i < at); }) || sts.find(s => stationState(s).all); // a brand-new stop behind you can wait
}

export function startLesson(stationId, index) {
  const st = S.content.stations.find(s => s.id === stationId), info = nextLessons(st), l = info[index ?? Math.max(0, info.findIndex(x => x.left))];
  let items = l.ids.map(id => S.items.get(id)); if (l.left && l.left < items.length) items = items.filter(i => !card(i.id));
  const steps = [], groups = []; for (let i = 0; i < items.length; i += 3) groups.push(items.slice(i, i + 3));
  for (const g of groups) { steps.push(...g.map(i => ({ teach: i }))); steps.push(...shuffle(g).map(i => i.kind === 'grammar' ? { ...M.cloze(i), item: i, skill: 'recognise' } : question(i, 'recognise', { easy: true }))); }
  const first = setting('typing') === 'never' ? null : pick(items); // every lesson has something to type
  steps.push(...shuffle(items).map(i => i.kind === 'vocab' || i.kind === 'phrase' ? question(i, 'produce', { type: i === first }) : i.kind === 'grammar' ? { ...(i === first || typing(i) ? typedGrammar(i) : M.build(i)), item: i, skill: 'recognise' } : question(i, 'recognise', i === first ? { type: true } : { easy: true })));
  // Something to say aloud in every lesson: once near the middle, and again at the end of a longer one.
  const talk = sayable(items, items.length > 5 ? 2 : 1); if (talk[0]) steps.splice(steps.length - Math.ceil(items.length / 2), 0, talk[0]); if (talk[1]) steps.push(talk[1]);
  doors(() => play({ title: st.name, steps, back: '#/station/' + st.id, source: 'lesson', onDone: list => {
    const left = nextLessons(st).some(x => x.left), on = nextStop(st.line), trip = tripFor(st.id);
    const more = left ? h('button.btn.main.wide', { onclick: () => startLesson(st.id) }, 'Next lesson') : on ? h('a.btn.main.wide', { href: '#/station/' + on.id, onclick: () => callStop(on) }, h('span', 'Next stop: ', h('span', { lang: 'ja' }, on.jp))) : null;
    summary({ title: left ? 'Lesson complete' : `You've finished ${st.name}`, jpTitle: left ? 'つぎは' : '到着', mood: left ? null : 'proud', list: list.filter(r => r.skill === 'recognise'), more: [more, trip && h('a.btn.wide.trip', { href: trip.href }, h('small', 'Try it out'), trip.about)], back: '#/station/' + st.id, talk: true });
  } }));
}
export function startReview(limit = 25) {
  const due = dueCards(); if (!due.length) return void (go('#/'));
  // Keep the two sides of one word apart, so the first doesn't give away the second.
  const batch = shuffle(due.slice(0, limit)).sort((a, b) => (a.skill === 'produce') - (b.skill === 'produce'));
  play({ title: 'Reviews', immediate: true, source: 'review', steps: [...batch.map(c => question(S.items.get(c.item), c.skill)), ...(batch.length >= 6 ? sayable(batch.map(c => S.items.get(c.item)), 1) : [])], onDone: list => {
    const left = dueCards().filter(c => c.rating > 1).length;
    summary({ title: 'Reviews done', jpTitle: 'お疲れ様', list, more: [left ? h('button.btn.main.wide', { onclick: () => startReview() }, `Keep going (${left} left)`) : null] });
  } });
}
