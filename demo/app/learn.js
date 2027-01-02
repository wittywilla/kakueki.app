// Builds questions for any item and runs lessons, reviews and tests with one player.
import { here } from './where.js';
import { tripFor } from './stops.js';
import { h, add, fill, go, S, $app, shuffle, pick, card, known, record, dueCards, silent, speak, hush, sayBtn, speaker, jp, wordFace, inPhrases, setting, now, say, face, LINES, speedBtn } from './core.js';
import { doors } from './train.js';
import { psaBreak } from './psa.js';
import { rideBar, arrivalScene, friendAt, friendArt } from './diorama.js';
import { cue } from './sound.js';
import { closeTo, closeOrder, clash, sameSentence } from './near.js';
import { nextStop as callStop, onBoard } from './board.js';
import { normKana, toKana, toRomaji, toHira } from './kana.js';
import { mike } from './mascot.js';
import { everyone } from './react.js';
import { parseTokens, plain, hasKanji } from './text.js';
import { sameText } from './ime.js';
import { attach } from './keyboard.js';
import { sayable, sayThis } from './speak.js';
import { gapThen, lit, sentencesFor, unknown, met, isMate, setMates } from './sentences.js';
import { explain, pickForm, alike } from './drills.js';
import { plan, ready, shown, answered as noteAnswer, canNow } from './lesson.js';
import { teachPlace } from './geo-ask.js';

const pool = (item, f) => S.content.items.filter(i => i.kind === item.kind && i.id !== item.id && f(i));
export { clash, sameSentence };
function distract(item, label, n = 3, ok = () => true) {
  const base = i => label(i) && label(i) !== label(item) && ok(i) && (i.kind === 'kana' || !clash(i, item));
  // Kana choices come from the same row or from kana already studied, so nobody is asked about signs they have never met.
  const kana = item.kind === 'kana', same = i => !kana || i.char.length === item.char.length;
  const near = pool(item, i => i.level === item.level && i.pos === item.pos && i.script === item.script && same(i) && (!kana || i.row === item.row || card(i.id)) && base(i));
  // Something already met is a fairer choice than three strangers: the answer can't be picked just because it's the only one that looks familiar.
  const seenBefore = i => isMate(i.id) || met(i.id), mates = item.kind === 'kana' ? [] : pool(item, i => seenBefore(i) && base(i) && i.script === item.script), close = mates.filter(i => i.pos === item.pos && (isMate(i.id) || i.level === item.level));
  const mid0 = kana ? pool(item, i => i.script === item.script && met(i.id) && base(i)) : [], mid = pool(item, i => i.level === item.level && i.script === item.script && same(i) && base(i)), far = pool(item, i => i.script === item.script && base(i));
  const out = [], seen = new Set([label(item)]);
  for (const g of [kana ? shuffle(mid0).filter(i => alike(item.char).includes(i.char)).slice(0, 2) : [], shuffle(close).sort((a, b) => isMate(b.id) - isMate(a.id)).slice(0, 2), near, mid, mates, far]) for (const i of shuffle(g)) { if (out.length >= n) return out; if (!seen.has(label(i))) { seen.add(label(i)); out.push(i); } }
  return out;
}
export const choices = (item, label, node = label, ok) => shuffle([item, ...distract(item, label, 3, ok)]).map(i => ({ node: node(i), ok: i.id === item.id, item: i }));
const big = (text, small) => h('div.big', { lang: 'ja' }, text, small && h('span.reading', small));
const listen = text => ({ prompt: () => h('button.listen', { type: 'button', 'aria-label': 'Play again', onclick: () => speak(text) }, speaker()), auto: text });
const kanjiReadings = k => [...k.on, ...k.kun].map(toHira);
export const kanjiWords = k => S.content.items.filter(i => i.kind === 'vocab' && i.word.includes(k.char));

// Visiting and living phrases come with another way to say them, not a textbook form.
const other = i => ['VI', 'LV'].includes(i.level);
// A text as it is written, and as it sounds.
const spelt = src => { const s = src.replace(/[{}]/g, ''); return [plain(s), parseTokens(s).map(t => t.segs.map(x => x.r ?? x.t).join('')).join('')]; };

export const M = {
  meaning: i => ({ title: 'What does this mean?', prompt: () => big(i.phrase ? inPhrases(i.phrase) : face(i)), options: choices(i, x => x.en), answer: i.en, after: say(i) }),
  hear: i => ({ title: 'What did you hear?', ...listen(i.word || i.phrase), options: choices(i, x => x.en, x => x.en, x => x.kana !== i.kana), answer: i.en, reveal: true }),
  read: i => ({ title: 'Type the reading', prompt: () => big(i.word), accept: [i.kana], ime: true, kanaOnly: true, answer: i.kana, after: i.word, hint: i.en }),
  choose: i => ({ title: 'Choose the Japanese', prompt: () => h('div.cue', i.en), options: choices(i, x => x.en, x => h('span', wordFace(x)), x => x.kana !== i.kana), answer: i.word || i.phrase, after: say(i) }),
  write: i => ({ title: 'Type it in Japanese', prompt: () => h('div.cue', i.en), accept: S.content.items.filter(x => x.kind === i.kind && x.en === i.en).flatMap(x => [x.word || x.phrase, x.kana]), ime: true, answer: (i.word || i.phrase) + (hasKanji(i.word || i.phrase) ? `（${i.kana}）` : ''), after: say(i) }),
  // Two gentler ways to type a word: copy it, then finish it from its first kana.
  copy: i => ({ title: 'Type what you see', prompt: () => h('div', big(i.word || i.phrase, hasKanji(i.word || i.phrase) && i.kana), h('p.cue', i.en)), accept: [i.word || i.phrase, i.kana], ime: true, answer: i.kana, after: say(i) }),
  finishIt: i => ({ title: 'Finish typing this word', prompt: () => h('div', h('div.cue', i.en), h('div.big.start', { lang: 'ja', 'aria-label': `Starts with ${i.kana[0]}, ${i.kana.length} kana` }, i.kana[0] + '○'.repeat(i.kana.length - 1))), accept: [i.word || i.phrase, i.kana], ime: true, hint: 'Type the whole word, including the part you can see.', answer: (i.word || i.phrase) + (hasKanji(i.word || i.phrase) ? `（${i.kana}）` : ''), after: say(i) }),
  kanaWrite: i => ({ title: `Type "${i.romaji}" in ${i.script}`, prompt: () => h('div.cue', i.romaji), accept: S.content.items.filter(x => x.kind === 'kana' && x.script === i.script && x.romaji === i.romaji).map(x => x.char), ime: true, answer: i.char, after: i.char }),
  native: i => ({ title: other(i) ? 'Which one says the same thing?' : 'How would someone in Tokyo say it?', prompt: () => h('div', h('div.cue', { lang: 'ja' }, inPhrases(i.plain)), h('p.muted', i.en)), options: choices(i, x => x.phrase, x => h('span', wordFace(x)), x => x.phrase !== i.plain), answer: i.phrase, after: i.phrase, extra: i.note }),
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
    return { title: 'Fill in the gap', prompt: () => h('div', h('p.sentence', jp(a), gapThen(b)), h('p.muted', e.en)), options: shuffle([{ t: ans, ok: true }, ...e.wrong.map(t => ({ t }))]).map(o => ({ node: jp(o.t), ok: o.ok, t: o.t })), brief: plain(ans), answer: plain(e.jp), after: plain(e.jp), extra: i.en };
  },
  // Typed grammar. Kanji and kana both count. `help` lists the pieces to choose from.
  typeGap: (i, { help } = {}) => {
    const e = pick(i.examples), ans = /\{([^}]+)\}/.exec(e.jp)[1], [a, b] = e.jp.split(/\{[^}]+\}/);
    return { title: 'Type the missing part', prompt: () => h('div', h('p.sentence', jp(a), gapThen(b)), h('p.muted', e.en), help && h('p.wordlist', 'One of these: ', h('span', { lang: 'ja' }, shuffle([ans, ...e.wrong]).map(plain).join('、')))), check: t => sameText(ans, t) || sameText(e.jp, t), near: spelt(ans), ime: true, brief: plain(ans), hint: `Use the pattern that means "${i.en}"`, answer: plain(ans), after: plain(e.jp), extra: plain(e.jp) };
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
// Each question knows its own kind, so a lesson can keep the kinds apart.
for (const [k, f] of Object.entries(M)) M[k] = (...a) => ({ kind: k, ...f(...a) });
export function buildQ(text, en, extra) {
  const comma = /、/.test(text), toks = parseTokens(text).filter(t => !t.punct), src = text.trim().split(/\s+/).filter(t => !parseTokens(t)[0].punct);
  return { title: 'Put the words in order', prompt: () => h('div.cue', en), tiles: src.map((s, i) => ({ s, t: toks[i]?.surface ?? plain(s) })), check: g => { const r = sameSentence(toks.map(t => t.surface), g); return comma && r === 'moved' ? false : r; }, nearly: g => closeOrder(toks.map(t => t.surface), g), answer: plain(text), after: plain(text), extra };
}
// Typing turns up at every level, because it's a good way to remember. It starts with copying short words, and there's more of it, with less help, from level to level.
export const RAMP = { N5: { share: .35, step: 0 }, N4: { share: .45, step: 1 }, N3: { share: .6, step: 2 }, N2: { share: .75, step: 3 }, N1: { share: .85, step: 4 } };
const rampOf = i => RAMP[i.level] || (i.kind === 'kana' ? RAMP.N5 : RAMP.N4);
// How much help a typed word comes with: copy it, finish it, or write it from nothing.
export function typedKind(i, s = 0) { const { step } = rampOf(i), n = s > 4 || step >= 3 ? 2 : step >= 1 || s > 1 ? 1 : 0; return n === 2 ? 'write' : n === 1 && i.kana.length > 1 ? 'finishIt' : 'copy'; }
export const typedWord = (i, s) => M[typedKind(i, s)](i);
// One question about an item, outside a lesson.
export const question = (item, skill = 'recognise', { type } = {}) => pickForm(item, skill === 'produce' ? 'recall' : 'check', {}, type);

// ---- teaching cards ----
export function teach(item) {
  if (item.kind === 'place') return teachPlace(item);
  const c = h('div.teach');
  if (item.kind === 'vocab' || item.kind === 'phrase') {
    add(c, h('p.kicker', item.kind === 'phrase' ? item.register : card(item.id) ? 'Word' : 'New word'), h('div.big' + (face(item).length > 7 ? '.long' : ''), wordFace(item)), h('p.cue', item.en), sayBtn(say(item)));
    if (item.kind === 'phrase') add(c, h('p.plainform', other(item) ? 'In other words: ' : 'Textbook: ', h('span', { lang: 'ja' }, inPhrases(item.plain))), h('p.note', item.note));
    else { const own = item.examples?.length, ex = own ? sentencesFor(item).slice(0, 2) : sentencesFor(item).filter(e => unknown(e.jp) < 3).slice(0, 1); add(c, ex.map(e => h('div.example', h('p', lit(e.jp)), h('p.muted', e.en), sayBtn(plain(e.jp), 'Play the example')))); if (item.note) add(c, h('p.note', item.note)); }
  } else if (item.kind === 'kana') {
    const other = S.items.get('c:' + String.fromCharCode(...[...item.char].map(x => x.charCodeAt(0) + (item.script === 'hiragana' ? 96 : -96))));
    add(c, h('p.kicker', item.script), h('div.big.glyph', { lang: 'ja' }, item.char), h('p.cue', item.romaji), sayBtn(item.char), other && h('p.muted', `${item.script === 'hiragana' ? 'Katakana' : 'Hiragana'} for the same sound: `, h('span', { lang: 'ja' }, other.char)));
  } else if (item.kind === 'kanji') {
    add(c, h('p.kicker', `${card(item.id) ? 'Kanji' : 'New kanji'} · ${item.strokes} ${item.strokes === 1 ? 'stroke' : 'strokes'}`), h('div.big.glyph', { lang: 'ja' }, item.char), h('p.cue', item.en),
      h('dl.readings', item.kun.length ? [h('dt', 'Usually on its own (kun)'), h('dd', { lang: 'ja' }, item.kun.join('、'))] : [], item.on.length ? [h('dt', 'Usually in compounds (on)'), h('dd', { lang: 'ja' }, item.on.join('、'))] : []),
      h('ul.words', kanjiWords(item).slice(0, 3).map(w => h('li', h('span', wordFace(w)), h('span.muted', w.en)))));
  } else {
    add(c, h('p.kicker', 'Grammar'), h('div.big.long', { lang: 'ja' }, item.title), h('p.cue', item.en), h('p.note', item.body),
      item.examples.map(e => h('div.example', h('p', jp(e.jp.replace(/[{}]/g, ''))), h('p.muted', e.en), sayBtn(plain(e.jp), 'Play the example'))));
  }
  return c;
}
// ---- player ----
// steps: {goal}, {teach: item}, {speak}, question objects, or { item, make } for a question decided when its turn comes. onDone receives [{item, skill, misses}].
// ctx is what the run remembers: recent kinds of exercise, what went wrong, and which sentences have been used.
const kept = text => (typeof text === 'string' ? text.split(/(（[ぁ-ゖァ-ヶー]+）)/).map((t, n) => (n % 2 ? h('span.nobr', t) : t)) : text); // a reading in brackets stays on one line
const mix = text => String(text).split(/([ぁ-ゖァ-ヶー一-龠々（）、。！？「」]+)/).map((t, n) => (n % 2 ? h('span', { lang: 'ja' }, kept(t)) : t));
export function play({ title, steps, back = '#/', immediate = false, source = 'lesson', onDone, retry = true, rate = true, line = LINES[setting('line')] ? setting('line') : 'N5', words: w = en => en, ctx = { recent: [], miss: new Map(), right: new Map(), used: new Map() } }) {
  document.body.classList.add('playing'); document.body.classList.toggle('testing', source === 'test'); hush(); // nobody moves during a test
  const total = steps.length, queue = [...steps], results = new Map(); let done = 0, asked = Math.random() * 5 | 0, finished = false, pending = null, later = 0, talking = null, row = 0, wait = 0, halfway = false;
  const ride = (source === 'lesson' || source === 'review') && total > 3, voice = fn => { const ms = wait; wait = 0; if (ms) later = setTimeout(fn, ms); else fn(); }; // words wait for a sound to finish
  const passing = h('p.passing', { role: 'status' }), band = rideBar(total, line, ride && total > 7), bar = add(band.el, passing);
  const stage = h('main.stage', { tabindex: -1 }), foot = h('footer.foot');
  const leave = () => { cleanup(); go(back); };
  // A lesson closed early keeps the answers given so far. Reviews save each answer as it is given.
  const save = () => !immediate && rate ? record([...results.values()].map(r => ({ item: r.item.id, skill: r.skill, rating: r.easy ? 4 : r.misses || r.almost ? 2 : 3, source }))) : null;
  const cleanup = () => { clearTimeout(later); talking?.(); talking = null; if (!finished) { pending?.(); save(); } finished = true; hush(); document.body.classList.remove('playing', 'testing'); removeEventListener('keydown', keys); removeEventListener('hashchange', cleanup); };
  let onKey = null; const keys = e => { if (e.isComposing || document.querySelector('dialog[open]')) return; if (e.key === 'Escape') return leave(); onKey?.(e); };
  addEventListener('keydown', keys); setTimeout(() => !finished && addEventListener('hashchange', cleanup));
  fill($app(), h('div.player', h('header.phead', h('button.x', { 'aria-label': 'Leave ' + title, onclick: leave }, '×'), bar, !silent() && speedBtn()), stage, foot)); if (ride) wait = cue('depart');
  const setBar = () => band.set(done);
  const log = (q, ok, almost) => { if (!q.item) return; const k = q.item.id + q.skill, r = results.get(k) || { item: q.item, skill: q.skill, misses: 0, right: 0 }; ok ? r.right++ : r.misses++; if (almost) r.almost = true; results.set(k, r); };
  const cta = (label, fn, cls = '') => h('button.btn.main' + cls, { onclick: fn }, label);
  const enter = fn => { onKey = e => { if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') { e.preventDefault(); fn(); } }; };

  here(null); here({ title, level: source === 'game' ? undefined : line });
  // For reports: which item this is, and how far along. The answers are only added once the right one has been shown.
  const spot = (item, more) => here({ title, item: item && [item.id, face(item)].filter(Boolean).join(' '), step: done + 1, given: undefined, want: undefined, ...more }), chosen = x => (typeof x === 'string' ? x : typeof x?.node === 'string' ? x.node : x?.node?.textContent) || undefined;
  function next() {
    if (finished) return; clearTimeout(later); setBar(); hush(); onKey = null;
    if (!queue.length) { foot.querySelectorAll('button').forEach(b => (b.disabled = true)); return end(); } // the last screen stays as it is while the answers are saved
    foot.className = 'foot'; stage.scrollTop = 0; onKey = null;
    const step = queue.shift(); if (!step) return end();
    const s = ready(step, ctx, queue[0]); if (!s) { done++; return next(); } shown(ctx, s);
    // Half the way there is a stop the train passes: a dot that lights up, a few words, and a sound.
    if (ride && total > 7 && !halfway && !s.speak && done >= total / 2) { halfway = true; bar.classList.add('passed'); fill(passing, w('Halfway there', '半分[はんぶん] まで 来[き]ました 。')); setTimeout(() => (passing.textContent = ''), 2200); wait = cue('pass'); }
    if (s.goal || s.speak) wait = 0;
    if (s.goal) { const on = () => { done++; next(); }; fill(stage, h('div.teach', s.goal)); fill(foot, cta(w('Let\'s go', '出発[しゅっぱつ]'), on, '.wide')); enter(on); stage.focus({ preventScroll: true }); return; }
    if (s.teach) {
      spot(s.teach, { type: 'new word', open: false });
      const skip = card(s.teach.id) ? null : h('button.btn.quiet', { onclick: () => { for (let i = queue.length - 1; i >= 0; i--) if ((queue[i].item || queue[i].teach)?.id === s.teach.id) { queue.splice(i, 1); done++; } results.set(s.teach.id + 'known', { item: s.teach, skill: 'recognise', misses: 0, right: 1, easy: true }); done++; next(); } }, w('I know this', '知[し]って います'));
      const on = () => { done++; next(); };
      fill(stage, h('h1.vh', card(s.teach.id) ? w('Look at this again', 'もう 一度[いちど] 見[み]ましょう') : w('Something new', '新[あたら]しい 場所[ばしょ]')), teach(s.teach)); fill(foot, h('div.row', skip, cta(w('Continue', '次[つぎ]へ'), on))); enter(on); if (say(s.teach)) voice(() => speak(say(s.teach))); stage.focus({ preventScroll: true }); return;
    }
    if (s.speak) { talking = sayThis(s.speak, { stage, foot, alive: () => !finished && talking, next: () => { talking = null; done++; next(); }, rest: () => { talking = null; done++; for (let i = queue.length - 1; i >= 0; i--) if (queue[i].speak) { queue.splice(i, 1); done++; } next(); } }); return; }
    ask(s);
  }
  function ask(q) {
    spot(q.item, { type: q.look || q.kind || (q.options ? 'choose' : q.accept ? 'type' : ''), open: true });
    let answered = false, almost = false; const missed = new Set(), tip = given => { const en = `${explain(q, given)[0].trim()} Try again.`.trim(); return q.whyJa ? w(mix(en), `${q.whyJa(given)[0]} もう 一度[いちど] 、 どうぞ 。`) : en; };
    // Another go for a near miss, or for something still new. Never in a test, and never when two choices would leave only the answer.
    const learning = source === 'lesson' || source === 'game' || (q.item && (card(q.item.id, q.skill)?.s || 0) < 5), again = close => !almost && source !== 'test' && (close || learning);
    const nudge = (close, tip) => {
      almost = true; pending = null; hush(); cue('near'); foot.className = 'foot near'; foot.querySelectorAll('.nearly').forEach(e => e.remove());
      foot.prepend(h('div.peek.nearly', mike('think', 64)), h('div.verdict.nearly', { role: 'status' }, h('i.lamp', { 'aria-hidden': 'true' }), h('strong', h('span', { lang: 'ja' }, close ? 'おしい！' : 'もう一度！'), w(' Not quite right', '')), h('p', typeof tip === 'string' ? mix((close ? 'So close! ' : '') + tip) : tip))); everyone([foot, stage], 'almost');
    };
    const finish = (ok, { note, given, override } = {}) => {
      if (answered) return; answered = true; here({ open: false, given: chosen(given), want: chosen(q.options?.find(o => o.ok)) || chosen(q.answer) }); onKey = null; clearTimeout(later); hush(); const first = !q.again; row = ok ? row + !almost : 0;
      // Three right in a row starts a little build-up. It's said in words as well, and nothing is made of it ending.
      const shine = ok && !almost && (row > 2 && row < 6 || row % 5 === 0) && row, sound = !ok ? 'miss' : almost ? 'saved' : shine ? 'run' + Math.min(3, row - 2) : 'good';
      const settle = rating => { if (immediate && q.item && first) record([{ item: q.item.id, skill: q.skill, rating, source }]); };
      pending = () => { if (q.pairs) for (const p of q.pairs) if (p.item) log(p, true, missed.has(p)); if (first) { log(q, !!ok, almost); settle(ok ? almost ? 2 : 3 : 1); } }; // answered, but Continue not pressed yet
      const good = (rating) => { pending = null; if (q.pairs) for (const p of q.pairs) { const slipped = missed.has(p); if (p.item) { log(p, true, slipped); noteAnswer(ctx, p.item, !slipped); } } noteAnswer(ctx, q.item, !almost); if (first) { log(q, true, almost); settle(almost ? 2 : rating); } done++; next(); };
      const bad = () => {
        pending = null; noteAnswer(ctx, q.item, false); if (first) { log(q, false); settle(1); }
        // It comes back a little later as a different, gentler exercise. An exercise about the whole lesson comes back once. After that it's left for the reviews, so nobody gets stuck.
        const tries = (q.tries || 0) + 1, fresh = q.item && !q.fixed && S.items.has(q.item.id), another = retry && (fresh ? tries < 3 : tries < 2 && queue.length > 1);
        if (another) queue.splice(Math.min(queue.length, 3), 0, fresh ? { item: q.item, make: c => ({ ...pickForm(q.item, q.skill === 'produce' ? 'recall' : 'check', c), again: true, tries }) } : { ...q, again: true, tries }); else done++; next();
      };
      const main = cta(w('Continue', '次[つぎ]へ'), () => (ok ? good(3) : bad()), ok ? '.ok' : '.no');
      const why = ok ? '' : explain(q, given).filter(Boolean).join(' ').trim(); foot.className = 'foot ' + (ok ? 'ok' : 'no');
      fill(foot, h('div.peek', mike(!ok ? pick(['happy', 'oops']) : shine ? 'excited' : almost ? 'proud' : pick(['happy', 'cheer', 'sing']), 64)), h('div.verdict', { role: 'status' }, h('i.lamp', { 'aria-hidden': 'true' }), h('strong', ok ? [note || h('span', { lang: 'ja' }, almost ? 'できた！' : pick(['正解！', 'いいね！', 'その通り！'])), almost ? [' ', h('span.nobr', w('You got there', ''))] : shine ? [' ', h('span.nobr', w(`${shine} in a row`, `${shine} 問[もん] 続[つづ]けて 正解[せいかい]`))] : ''] : [h('span', { lang: 'ja' }, 'ドンマイ！'), w(' Not this time', '')]), (!ok || q.reveal || ok === 'moved') && h('p', !ok && w('Answer: ', '正解[せいかい]： '), h('span', { lang: 'ja' }, w(kept(q.brief || q.answer), q.answerJa))), q.reveal && h('p.muted', { lang: 'ja' }, q.item.word || q.item.phrase), why ? h('p.why', w(mix(why), q.whyJa?.(given).filter(Boolean).join(' '))) : q.extra && h('p.muted', w(q.extra, q.extraJa))),
        h('div.row', immediate && ok && first && !almost && q.item && [h('button.btn.quiet', { onclick: () => good(2) }, 'Hard'), h('button.btn.quiet', { onclick: () => good(4) }, 'Easy')], !ok && override && h('button.btn.quiet', { onclick: () => good(3) }, 'I was right'), main));
      everyone([foot, stage, band.el], ok ? 'right' : 'wrong');
      const ms = cue(sound); if (q.after && !q.silent) later = setTimeout(() => speak(q.after), ms); main.focus({ preventScroll: true });
      requestAnimationFrame(() => (stage.querySelector('.opt.no') || stage.querySelector('.opt.ok'))?.scrollIntoView({ block: 'nearest' }));
    };
    const body = h('div.q' + (q.look ? '.' + q.look : ''), h('h1.qtitle', h('span.asker', friendArt(friendAt(asked++), 56)), h('span', q.title)), q.prompt?.()); // a different passenger asks each time, and Mike answers
    if (q.options) {
      const bs = q.options.map((o, i) => h('button.opt', { type: 'button', onclick: () => {
        if (answered || bs[i].disabled) return;
        if (!o.ok && bs.length > 2 && again(false)) { bs[i].disabled = true; bs[i].classList.add('near'); bs[i].append(h('span.mark', { 'aria-hidden': 'true' }, '△')); nudge(false, tip(o)); const on = bs.find(b => !b.disabled); on.focus({ preventScroll: true }); requestAnimationFrame(() => bs.at(-1).scrollIntoView({ block: 'nearest' })); return; }
        bs.forEach((b, j) => { b.disabled = true; if (q.options[j].ok) { b.classList.add('ok'); b.append(h('span.mark', { 'aria-hidden': 'true' }, '✓')); } }); if (!o.ok) { bs[i].classList.add('no'); bs[i].append(h('span.mark', { 'aria-hidden': 'true' }, '✗')); } if (o.note) q.extra = o.note; finish(!!o.ok, { given: o }); } }, h('span.key', { 'aria-hidden': 'true' }, i + 1), h('span', o.node)));
      add(body, q.lay ? q.lay(bs) : h('div.opts' + (q.grid ? '.grid' : '') + (q.chips ? '.chips2' : ''), bs)); fill(foot, );
      onKey = e => { const n = +e.key; if (n >= 1 && n <= bs.length) bs[n - 1].click(); };
    } else if (q.accept || q.ime) {
      const input = h('input.type', { type: 'text', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', lang: q.ime ? 'ja' : 'en', 'aria-label': q.title, placeholder: q.ime ? 'Type romaji or kana' : 'romaji' });
      let composing = false; input.addEventListener('compositionstart', () => (composing = true)); input.addEventListener('compositionend', () => (composing = false));
      if (q.ime) input.addEventListener('input', () => { if (composing) return; const v = toKana(input.value, false); if (v !== input.value) input.value = v; });
      const kb = q.ime && attach(input, { kanaOnly: q.kanaOnly, submit: () => submit() });
      const submit = () => { if (composing || answered) return; kb && kb.finish(); const raw = input.value.trim(); if (!raw) { input.focus(); return; } const ok = q.check ? q.check(raw) : q.accept.some(a => q.ime ? raw === a || normKana(raw) === normKana(a) : raw.toLowerCase() === a), close = !ok && closeTo(raw, q.near || q.accept || [], !q.ime);
        if (!ok && again(close)) { input.classList.add('near'); nudge(close, close ? 'Check it once more.' : tip(raw)); input.focus(); return; }
        input.disabled = true; input.classList.remove('near'); input.classList.add(ok ? 'ok' : 'no'); finish(ok, { override: true, given: raw }); };
      add(body, input, kb && kb.bar, q.hint && h('p.muted', q.hint), kb && h('div.kbpick', kb.picker)); fill(foot, h('div.row', h('button.btn.quiet', { onclick: () => { input.disabled = true; finish(false); } }, "Don't know"), cta('Check', submit)), kb && kb.panel);
      input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); e.stopPropagation(); submit(); } });
      setTimeout(() => input.focus(), 30);
    } else if (q.tiles) {
      const line = h('div.train', { 'aria-label': 'Your sentence', lang: 'ja' }), yard = h('div.yard', { lang: 'ja' });
      for (const t of shuffle(q.tiles)) { const b = h('button.car', { type: 'button', onclick: () => { if (answered) return; const on = b.parentNode === yard; (on ? line : yard).append(b); cue(on ? 'place' : 'pick'); } }, jp(t.s)); b.t = t.t; add(yard, b); }
      const check = () => { if (q.spare ? line.children.length < q.spare : yard.children.length) { line.classList.remove('shake'); void line.offsetWidth; line.classList.add('shake'); return; } const got = [...line.children].map(b => b.t), r = q.check(got), close = !r && !!q.nearly?.(got); if (!r && again(close)) { line.classList.add('near'); return nudge(close, close ? q.spare ? 'One kana is off.' : 'Two words are in each other\'s place.' : tip(got)); } line.classList.remove('near'); finish(r, { note: r === 'moved' ? 'Also correct. The usual order:' : null, given: got }); };
      add(body, h('div.rail', line), yard); fill(foot, h('div.row', cta('Check', check))); enter(check);
    }
    else if (q.pairs) {
      // Tap one on each side. Pairs that belong together lock in place.
      let held = null, left = q.pairs.length; const press = (b, on) => b && b.setAttribute('aria-pressed', String(on)), make = (p, side) => { const b = h('button.opt', { type: 'button', 'aria-pressed': 'false', onclick: () => tap(b) }, h('span', p[side]())); b.p = p; b.side = side; return b; };
      const as = q.pairs.map(p => make(p, 'a')), bs = shuffle(q.pairs).map(p => make(p, 'b'));
      const tap = b => {
        if (answered || b.disabled) return; if (!held || held.side === b.side) { press(held, false); if (held === b) { held = null; return; } held = b; press(b, true); cue('pick'); if (b.side === 'a' && b.p.item) speak(say(b.p.item)); return; }
        const [x, y] = b.side === 'a' ? [b, held] : [held, b]; press(held, false); held = null;
        if (x.p !== y.p && x.textContent !== y.textContent) { missed.add(x.p); nudge(false, x.p.why(y.p)); return; }
        for (const z of [x, y]) { z.disabled = true; z.classList.add('ok'); z.append(h('span.mark', { 'aria-hidden': 'true' }, '✓')); } left--; if (foot.classList.contains('near')) { foot.className = 'foot'; fill(foot); }
        if (left) { hush(); cue('pair'); as.find(z => !z.disabled).focus({ preventScroll: true }); } else finish(true);
      };
      add(body, h('div.pairs' + (q.talk ? '.talkpairs' : ''), as.flatMap((a, n) => [a, bs[n]]))); fill(foot);
    }
    fill(stage, body); if (q.play || q.auto) voice(() => { q.play?.(); if (q.auto) speak(q.auto); }); wait = 0; if (!q.accept && !q.ime) stage.focus({ preventScroll: true });
  }
  async function end() {
    const list = [...results.values()], saved = save(); finished = true; cleanup(); await saved;
    onDone(list);
  }
  next();
}

export function summary({ title, jpTitle, line, list, more = [], back = '#/', mood, talk = false, sound, words: w = en => en, view = LINES[setting('line')] ? setting('line') : 'N5' }) {
  const missed = list.filter(r => r.misses), right = list.filter(r => !r.misses && !r.almost).length, scheduled = missed.some(r => S.items.has(r.item.id)); // made-up game sentences are not in the review schedule
  fill($app(), h('main.page.finish', arrivalScene(view, mike(mood || (missed.length > list.length / 2 ? 'happy' : list.length && right === list.length ? 'love' : 'cheer'), 104)), h('p.arrive', { lang: 'ja' }, jpTitle || '到着'), h('h1', { tabindex: -1 }, title), h('p.lead', !list.length ? '' : right * 2 >= list.length ? w(`You got ${right} of ${list.length} right on the first try`, `${list.length} 問[もん] の うち 、 ${right} 問[もん] 、 一回[いっかい] で できました 。`) : w(`${list.length} practiced.` + (scheduled && missed.length ? ` You'll see ${missed.length} of them again soon.` : ''), `${list.length} 問[もん] 、 練習[れんしゅう]しました 。`)), talk && onBoard(),
    missed.length ? h('section.panel', h('h2', scheduled ? w('Coming back soon', 'また あとで 出[で]ます') : w('Worth another look', 'もう 一度[いちど] 見[み]ましょう')), h('ul.words', missed.map(r => h('li', h('span', { lang: 'ja' }, face(r.item)), h('span.muted', w(r.item.en || r.item.romaji, '')))))) : null,
    psaBreak('station', 'train'), h('div.stack', more, h('a.btn.wide', { href: back }, w('Back', '戻[もど]る'))))); scrollTo(0, 0); if (sound) { cue(sound); $app().querySelector('h1').focus({ preventScroll: true }); }
}
const nextLessons = st => st.lessons.map((ids, i) => ({ ids, i, left: ids.filter(id => !card(id)).length }));
// Things added after the version you are on don't reopen a finished stop. They wait there, marked as new.
const arrived = id => !card(id) && (S.content.course.since[id] || 1) > (setting('course') || 1);
export function stationState(st) { const due = st.items.filter(id => !arrived(id)), n = due.filter(id => card(id)).length, done = due.length > 0 && n === due.length; return { n, total: done ? due.length : st.items.length, done, fresh: st.items.length - due.length, all: due.length === 0 }; }
export function nextStop(line) {
  const sts = S.content.stations.filter(s => s.line === line), at = sts.findLastIndex(s => s.items.some(id => card(id))), from = sts.findIndex(s => s.items.includes(setting('start')));
  // Someone who was placed further along carries on from there. Anything left open before it can wait.
  return sts.slice(Math.max(0, from)).find(s => !stationState(s).done && !stationState(s).all) || sts.find((s, i) => { const x = stationState(s); return !x.done && !(x.all && i < at); }) || sts.find(s => stationState(s).all); // a brand-new stop behind you can wait
}

// limit keeps a short lesson to its first few new things. next is a button for whatever comes after, used by Today.
export function startLesson(stationId, index, { limit, next } = {}) {
  const st = S.content.stations.find(s => s.id === stationId), info = nextLessons(st), l = info[index ?? Math.max(0, info.findIndex(x => x.left))];
  let items = l.ids.map(id => S.items.get(id)); if (l.left && l.left < items.length) items = items.filter(i => !card(i.id)); if (limit) items = items.slice(0, limit);
  const { steps, ctx, line } = plan(items);
  doors(() => play({ title: st.name, steps, ctx, line: st.line, back: '#/station/' + st.id, source: 'lesson', onDone: list => {
    const left = nextLessons(st).some(x => x.left), on = nextStop(st.line), trip = tripFor(st.id, st);
    const more = next || (left ? h('button.btn.main.wide', { onclick: () => startLesson(st.id) }, 'Next lesson') : on ? h('a.btn.main.wide', { href: '#/station/' + on.id, onclick: () => callStop(on) }, h('span', 'Next stop: ', h('span', { lang: 'ja' }, on.jp))) : null);
    summary({ title: left ? 'Lesson complete' : `You've finished ${st.name}`, jpTitle: left ? 'つぎは' : '到着', mood: left ? null : 'proud', sound: left ? 'arrived' : 'terminus', list: list.filter(r => r.skill === 'recognise'), more: [canNow(line), more, trip && !next && h('a.btn.wide.trip', { href: trip.href }, h('small', 'Try it out'), trip.about)], back: next ? '#/' : '#/station/' + st.id, talk: true, view: st.line });
  } }));
}
// What to ask about a card that's due. Firm grammar and kanji get the harder exercises.
const reviewStep = c => { const item = S.items.get(c.item), stage = c.skill === 'produce' || (item.kind !== 'vocab' && item.kind !== 'phrase' && c.s >= 4) ? 'recall' : 'check'; return { item, make: ctx => pickForm(item, stage, ctx) }; };
export const practise = (cards, opts) => { setMates([]); play({ steps: [...cards.map(reviewStep), ...(cards.length >= 6 ? sayable(cards.map(c => S.items.get(c.item)), 1) : [])], ...opts }); };
export function startReview(limit = 25, { next } = {}) {
  const due = dueCards(); if (!due.length) return void (go('#/'));
  // Keep the two sides of one word apart, so the first doesn't give away the second.
  const batch = shuffle(due.slice(0, limit)).sort((a, b) => (a.skill === 'produce') - (b.skill === 'produce'));
  practise(batch, { title: 'Reviews', immediate: true, source: 'review', onDone: list => {
    const left = dueCards().filter(c => c.rating > 1).length;
    summary({ title: 'Reviews done', jpTitle: 'お疲れ様', sound: 'arrived', list, more: [next || (left ? h('button.btn.main.wide', { onclick: () => startReview() }, `Keep going (${left} left)`) : null)] });
  } });
}
