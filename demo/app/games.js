import { heldFor } from './hold.js';
import { here } from './where.js';
import { h, add, fill, go, S, $app, shuffle, pick, card, known, speak, hush, noteGame, sayBtn, jp, toast, face, setting, silent, engine, speedBtn } from './core.js';
import { lineFor, sayThis, beatsOf } from './speak.js';
import { alike, readable, unmarked } from './drills.js';
import { play, summary, M, buildQ } from './learn.js';
import { FORMS, formsFor, formNote, alsoRight } from './conj.js';
import { plain } from './text.js';
import { KANA, toHira, toKata, normKana } from './kana.js';
import { mike } from './mascot.js';
import { sfx } from './sound.js';
import { colourTrains } from './colour-game.js';
import { RIDE_GAMES } from './ride-games.js';
import { CALLS, MINUTES } from './announce.js';

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// "Take your time" turns every clock off. It is remembered on this device.
const easy = () => { try { return localStorage.getItem('kk-untimed') === '1'; } catch { return false; } };
const token = (n, en, word) => ({ id: 'x:' + n, kind: 'game', en, word });
const learnedVocab = () => S.content.items.filter(i => i.kind === 'vocab' && known(i.id));
const vocabPool = min => { const l = learnedVocab(); return l.length >= min ? l : [...l, ...S.content.items.filter(i => i.kind === 'vocab' && i.level === 'N5' && !known(i.id)).slice(0, min - l.length + 10)]; };
const again = (fn, label = 'Play again') => h('button.btn.main.wide', { onclick: fn }, label);
const rounds = (title, jpTitle, steps, fn, real) => play({ title, steps, back: '#/games', rate: false, retry: false, source: 'game', onDone: list => { if (real) for (const r of list) if (!r.almost) noteGame(r.item.id, r.skill, !r.misses, 'game'); summary({ title, jpTitle, list, more: [again(fn)], back: '#/games' }); } });

// A frame for the arcade games: header, score, clean-up when leaving.
export function arena(title, back = '#/games') {
  document.body.classList.add('playing'); hush(); const timers = new Set(), offs = []; let live = true;
  const score = h('span.score', { 'aria-live': 'off' }, '0'), stage = h('main.stage'), foot = h('footer.foot');
  const quit = () => { if (!live) return; live = false; timers.forEach(clearTimeout); offs.forEach(f => f()); hush(); document.body.classList.remove('playing'); removeEventListener('hashchange', quit); };
  setTimeout(() => live && addEventListener('hashchange', quit));
  here(null); here({ title });
  fill($app(), h('div.player', h('header.phead', h('button.x', { 'aria-label': 'Leave ' + title, onclick: () => { quit(); go(back); } }, '×'), h('strong.gname', title), score, !silent() && speedBtn()), stage, foot));
  const api = { stage, foot, quit, get live() { return live; }, score: n => (score.textContent = n), after: (f, ms) => { const t = setTimeout(() => { timers.delete(t); live && f(); }, ms); timers.add(t); return t; }, stop: t => { clearTimeout(t); timers.delete(t); }, off: f => offs.push(f) };
  // A game may set api.keys to use the number keys. Escape always leaves.
  const key = e => { if (document.querySelector('dialog[open]') || e.metaKey || e.ctrlKey || e.altKey) return; if (e.key === 'Escape') { quit(); return go(back); } const n = +e.key; if (n) api.keys?.(n); };
  addEventListener('keydown', key); offs.push(() => removeEventListener('keydown', key)); return api;
}
// Each sentence, its English, the particles offered beside the right one, and what the word before the gap is. は and が can often both be right, so they're never offered together, and neither is anything else that would also be natural Japanese.
const P = [['わたし {は} がくせいです。', 'I am a student.', 'をにで', 'わたし is who the sentence is about.'], ['これ {は} ほんです。', 'This is a book.', 'をにで', 'これ is what the sentence is about.'], ['みず {を} のみます。', 'I drink water.', 'がにで', 'みず is what gets drunk.'], ['ほん {を} よみます。', 'I read a book.', 'がにで', 'ほん is what gets read.'], ['ねこ {が} すきです。', 'I like cats.', 'をにで', 'With すき, the thing you like is the subject.'], ['あめ {が} ふっています。', 'It is raining.', 'をにで', 'あめ is what\'s falling.'], ['だれ {が} きましたか。', 'Who came?', 'をにで', 'だれ is the one who came.'], ['しちじ {に} おきます。', 'I get up at seven.', 'をがで', 'しちじ is a time.'], ['がっこう {に} いきます。', 'I go to school.', 'をがで', 'がっこう is where you\'re going.'], ['でんしゃ {に} のります。', 'I get on the train.', 'をがで', 'でんしゃ is what you get onto.'], ['ともだち {に} あいます。', 'I meet a friend.', 'をでへ', 'ともだち is the person you meet.'], ['バス {で} いきます。', 'I go by bus.', 'をにと', 'バス is how you get there.'], ['としょかん {で} べんきょうします。', 'I study at the library.', 'をにが', 'としょかん is where the studying happens.'], ['はし {で} たべます。', 'I eat with chopsticks.', 'をにが', 'はし is what you eat with.'], ['うち {に} いぬがいます。', 'There is a dog at home.', 'をでと', 'うち is where the dog is.'], ['えき {で} ともだちをまちます。', 'I wait for a friend at the station.', 'をにが', 'えき is where the waiting happens.'], ['でんしゃ {を} おります。', 'I get off the train.', 'でがへ', 'でんしゃ is what you leave.'], ['みぎ {に} まがります。', 'I turn right.', 'をがで', 'みぎ is the way you turn.'], ['にほんご {が} わかります。', 'I understand Japanese.', 'をにへ', 'With わかります, the thing you understand is the subject.'], ['コーヒー {を} ください。', 'Coffee, please.', 'がにで', 'コーヒー is what you\'re asking for.'], ['おんがく {を} ききます。', 'I listen to music.', 'がにで', 'おんがく is what you listen to.'], ['とうきょう {に} すんでいます。', 'I live in Tokyo.', 'をがで', 'とうきょう is where your home is. すむ takes に.'], ['なに {を} たべますか。', 'What will you eat?', 'にはへ', 'なに is what gets eaten.'], ['くじ {に} はじまります。', 'It starts at nine.', 'をでへ', 'くじ is a time.']];
const WHY = { は: 'は sets the topic: "as for…".', を: 'を marks what the action is done to, or a place you leave or pass through.', が: 'が points out who or what, and goes with 好き, 分かる and question words.', に: 'に pins down a time, a destination, where something is, or the person or thing an action is aimed at, as with 会う, 乗る and 聞く.', で: 'で marks where an action happens, or what it\'s done with.', へ: 'へ points the way you\'re heading.', と: 'と means "with" or "and".' };
const particles = () => rounds('Switch the track', 'ポイント', shuffle(P).slice(0, 12).map(([s, en, wrong, is], n) => {
  const ans = /\{(.)\}/.exec(s)[1], [a, b] = s.split(/ ?\{.\} ?/), opts = shuffle([ans, ...wrong]);
  return { fixed: true, look: 'switch', skill: 'x', item: token(n, en, a + ans + b), title: 'Set the switch to the right particle', prompt: () => h('div', h('p.sentence', { lang: 'ja' }, a, h('span.gap', ' '), b), h('p.muted', en)), options: opts.map(o => ({ node: h('span.jp.kbig', { lang: 'ja' }, o), ok: o === ans, t: o })), grid: true, answer: a + ans + b, after: a + ans + b, extra: WHY[ans], why: g => [g?.t ? `${WHY[g.t]} ${is}` : '', WHY[ans]] };
}), particles);
function couple() {
  const gs = S.content.items.filter(i => i.kind === 'grammar'), mine = gs.filter(g => known(g.id)), src = mine.length >= 6 ? mine : gs.filter(g => g.level === 'N5').slice(0, 14);
  const all = src.flatMap(g => g.examples.map(e => ({ g, e }))).filter(({ e }) => { const n = e.jp.split(' ').length; return n >= 4 && n <= 11; });
  rounds('Couple the cars', '連結', shuffle(all).slice(0, 8).map(({ g, e }) => ({ ...buildQ(e.jp.replace(/[{}]/g, ''), e.en, g.en), fixed: true, item: g, skill: 'recognise' })), couple, true);
}
// The same announcements written out in kana, for playing with the sound off: the numbers are spelled the way they are said.
const D = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'], HOURS = { 4: 'よ', 7: 'しち', 9: 'く' };
const numKana = n => { const d = k => Math.floor(n / k) % 10, m = d(10000), t = d(1000), c = d(100), x = d(10), u = d(1);
  return (m ? D[m] + 'まん' : '') + (t ? ({ 1: 'せん', 3: 'さんぜん', 8: 'はっせん' }[t] || D[t] + 'せん') : '') + (c ? ({ 1: 'ひゃく', 3: 'さんびゃく', 6: 'ろっぴゃく', 8: 'はっぴゃく' }[c] || D[c] + 'ひゃく') : '') + (x ? (x > 1 ? D[x] : '') + 'じゅう' : '') + D[u]; };
const FUN = { 1: 'いっぷん', 3: 'さんぷん', 4: 'よんぷん', 6: 'ろっぷん', 8: 'はっぷん' }, minKana = m => (m % 10 ? (m > 10 ? numKana(m - m % 10) : '') + (FUN[m % 10] || D[m % 10] + 'ふん') : (m > 10 ? D[m / 10] : '') + 'じゅっぷん');
const timeKana = (hh, m, half) => (HOURS[hh] || numKana(hh)) + 'じ' + (m === 30 && half ? 'はん' : m ? ' ' + minKana(m) : '');
// Wrong answers that sound like the right one: 4時 and 7時, 13分 and 30分, 1番線 and 7番線, 300円 and 800円.
const LIKE_H = { 4: [7, 9], 5: [9, 4], 6: [8, 5], 7: [4, 8], 8: [7, 6], 9: [5, 6], 10: [12, 11], 11: [10, 12], 12: [10, 11] }, LIKE_M = { 0: [10, 30], 1: [8, 6], 3: [13, 4], 4: [3, 8], 5: [15, 50], 6: [8, 1], 8: [1, 6], 10: [1, 40], 13: [30, 3], 15: [50, 5], 20: [10, 0], 30: [13, 3], 40: [4, 45], 45: [40, 15], 50: [15, 5] };
const LIKE_P = { 1: [7, 11, 8], 2: [12, 3, 1], 3: [13, 4, 2], 4: [7, 14, 3], 5: [6, 9, 4], 6: [8, 5, 9], 7: [1, 4, 8], 8: [6, 1, 7], 9: [5, 6, 10], 10: [11, 12, 1], 11: [1, 10, 12], 12: [2, 11, 10], 13: [3, 14, 10], 14: [4, 13, 11] }, LIKE_D = { 1: 7, 2: 3, 3: 8, 4: 7, 5: 9, 6: 8, 7: 1, 8: 3, 9: 5 };
const nearPrice = v => { const k = v >= 1200 ? 100 : 10, n = v / k, t = n / 10 | 0, u = n % 10; return [...new Set([(LIKE_D[t] || t) * 10 + u, u * 10 + t, t * 10 + (LIKE_D[u] ?? 5), t * 10 + (u + 1) % 10, (t % 9 + 1) * 10 + u, t * 10 + (u + 5) % 10, t * 10 + (u + 9) % 10])].filter(x => x >= 12 && x <= 98 && x !== n).map(x => x * k); };
// Kana in phrases, so that a line never breaks in the middle of one and です。 stays together.
const phrased = (s, parts = s.split(' ')) => h('span.jp', { lang: 'ja', style: `font-size:min(1em,calc((100vw - 112px)/${Math.max(...parts.map(p => p.length))}))` }, parts.map(p => [h('wbr'), h('span.phrase', p)]));
const departures = () => rounds('Departures', '発車案内', Array.from({ length: 10 }, (_, n) => {
  const kind = n % 3, real = ['N4', 'N3', 'N2', 'N1'].includes(setting('level')), R = (a, b) => a + (Math.random() * (b - a + 1) | 0); let text, label, goal, near, kana;
  if (kind === 0) { const a = R(4, 12), b = pick(MINUTES), say = CALLS.time[+real]; goal = [a, b]; near = [[a, LIKE_M[b][0]], [LIKE_H[a][0], b], [a, LIKE_M[b][1]]]; label = ([a, b]) => `${a}:${String(b).padStart(2, '0')}`; text = v => say(...v); kana = v => `つぎの でんしゃは、 ${timeKana(...v, !real)}${real ? ' はつです。' : 'です。'}`; }
  else if (kind === 1) { const k = real ? 1 + n % 2 : 0; goal = R(1, 14); near = LIKE_P[goal]; label = String; text = CALLS.platform[k]; kana = v => [`でんしゃは ${numKana(v)}ばんせんから でます。`, `まもなく、 ${numKana(v)}ばんせんに でんしゃが まいります。`, `${numKana(v)}ばんせんから はっしゃします。`][k]; }
  else { goal = R(12, 98) * 10 * pick([1, 1, 10]); near = nearPrice(goal); label = v => '¥' + v.toLocaleString('en'); text = CALLS.price[0]; kana = v => `${numKana(v)}えんに なります。`; }
  const seen = new Map([[label(goal), true]]); for (const v of near) if (seen.size < 4 && !seen.has(label(v))) seen.set(label(v), false);
  return { fixed: true, look: 'board', skill: 'x', item: token(n, kind === 1 ? `Platform ${goal}` : label(goal), text(goal)), title: ['What time is the train?', 'Which platform?', 'How much is it?'][kind], prompt: () => { const words = h('p.sentence.said', { lang: 'ja' }, phrased(kana(goal))); if (silent()) return h('div', h('p.muted', 'There\'s no sound, so here is the announcement in writing.'), words); words.hidden = true; return h('div', h('div.row', h('button.btn', { onclick: () => speak(text(goal)) }, 'Play again'), h('button.btn.quiet', { 'aria-expanded': 'false', onclick: e => { words.hidden = !words.hidden; e.currentTarget.setAttribute('aria-expanded', String(!words.hidden)); } }, 'Read it instead')), words); }, auto: text(goal), options: shuffle([...seen]).map(([l, ok]) => ({ node: h('span.nobr', l), ok })), grid: true, answer: text(goal), extra: kind ? null : ok_reading(...goal) };
}), departures);
const ok_reading = (hh, m) => [HOURS[hh] && `${hh}時 is ${HOURS[hh]}じ.`, FUN[m % 10] && `${m}分 is ${minKana(m)}.`].filter(Boolean).join(' ') || null;
const WORKABLE = i => ['v1', 'v5', 'vk', 'adj-i', 'adj-na'].includes(i.pos) || (i.pos === 'vs' && i.kana.endsWith('する'));
function workshop() {
  const mine = vocabPool(400).filter(WORKABLE);
  rounds('Verb workshop', '工場', Array.from({ length: 10 }, (_, n) => {
    const v = pick(mine), f = formsFor(v), basic = learnedVocab().length < 150, keys = Object.keys(f).filter(k => !basic || ['polite', 'politeNeg', 'te', 'past', 'neg', 'want', 'adjNeg', 'adjPast', 'adjTe', 'adjAdv'].includes(k)), k = pick(keys), ans = f[k];
    return { fixed: true, skill: 'x', item: token(n, `${v.word}, ${FORMS[k]}`, ans), title: `Make the ${FORMS[k]}`, prompt: () => h('div', h('div.big', { lang: 'ja' }, v.word, v.word !== v.kana && h('span.reading', v.kana)), h('p.muted', v.en)), accept: [ans, ...alsoRight(v, k)], ime: true, answer: ans, after: ans, extra: formNote(v, k) };
  }), workshop);
}
// Tokyo accent: the first beat is low unless the drop comes right after it; the pitch falls after beat n and stays low into the particle.
function contour(kana, accent) {
  const beats = [...beatsOf(kana), 'が'], high = i => (accent === 1 ? i === 0 : i > 0 && (accent === 0 || i < accent)), W = 46, y = i => (high(i) ? 14 : 44);
  const el = h('span.contour'); el.setAttribute('role', 'img'); el.setAttribute('aria-label', beats.map((b, i) => `${b} ${high(i) ? 'high' : 'low'}`).join(', '));
  el.innerHTML = `<svg viewBox="0 0 ${beats.length * W} 86" width="${beats.length * W}" aria-hidden="true"><polyline points="${beats.map((_, i) => `${i * W + 23},${y(i)}`).join(' ')}"/>${beats.map((b, i) => `<circle cx="${i * W + 23}" cy="${y(i)}" r="6" class="${i === beats.length - 1 ? 'open' : ''}"/><text x="${i * W + 23}" y="78">${b}</text>`).join('')}</svg>`; return el;
}
// The accent counts beats, and きゃ is one beat.
const accentKana = p => { const b = [...beatsOf(toKata(p.kana)), 'ガ']; b.splice(p.accent || b.length, 0, "'"); return b.join(''); };
// With the sound off there's nothing to hear, so it's asked from memory. The word that's spelled the same but sung differently is only drawn once an answer is in: before that, it would give the answer away.
const pitch = () => rounds('Pitch check', '高低', shuffle(S.content.pitch.filter(p => S.content.pitch.some(x => x.kana === p.kana && x.accent !== p.accent))).slice(0, 10).map((p, n) => {
  const max = beatsOf(p.kana).length, opts = Array.from({ length: max + 1 }, (_, a) => a), twins = S.content.pitch.filter(x => x.kana === p.kana), compare = 'Compare: ' + twins.map(x => `${x.word} ${x.en}`).join(', ') + '. The open dot is the particle が.';
  return { fixed: true, skill: 'x', silent: true, item: token(n, p.en, `${p.word}（${p.kana}）`), title: 'Which melody does Tokyo use?', prompt: () => h('div', h('div.big', { lang: 'ja' }, p.word, h('span.reading', p.kana)), h('p.muted', p.en), silent() ? h('p.muted', 'There\'s no sound, so this one is from memory.') : h('button.btn', { onclick: () => speak(p.word + 'が', { kana: accentKana(p) }) }, 'Listen')), options: opts.map(a => ({ node: contour(p.kana, a), ok: a === p.accent })), grid: true, answer: `${p.word} (${p.en})`, extra: silent() ? h('span', compare, twins.filter(x => x.accent !== p.accent).slice(0, 1).map(x => h('span.twin', { style: 'display:block' }, h('span', { lang: 'ja' }, x.word), ` (${x.en}): `, contour(x.kana, x.accent)))) : compare };
}), pitch);
const situations = () => rounds('Tokyo situations', '東京', shuffle(S.content.situations).slice(0, 6).map((s, n) => {
  const right = unmarked(s.options.find(o => o[1])[0]);
  return { fixed: true, look: 'scene', skill: 'x', silent: true, item: token(n, s.place, right), title: s.place, prompt: () => h('div', h('p.scene-text', readable(s.scene)), h('p.cue', s.ask)), options: shuffle(s.options).map(([t, ok, note]) => ({ node: readable(t), ok, note })), answer: right, after: null, why: g => [g?.ok ? '' : g?.note || '', ''] };
}), situations);
function kanaRush() {
  const seen = KANA.filter(k => card(k.id)), base = seen.length >= 8 ? seen : KANA.filter(k => k.script === 'hiragana').slice(0, 15), g = arena('Kana rush'), list = new Map(), slow = easy(), GOAL = 30; let pts = 0, combo = 0, before = heldFor(), end = Date.now() + 60000, last, count = 0;
  const clock = slow ? h('p.muted.left', { role: 'status' }) : h('div.fuse', { role: 'img', 'aria-label': 'One minute on the clock' }, h('i')), stage = h('div.q'); fill(g.stage, h('h1.vh', 'Kana rush'), clock, stage); if (!slow && !calm()) clock.firstChild.style.animation = 'fuse 60s linear forwards';
  const round = () => {
    if (slow ? count >= GOAL : Date.now() - heldFor() + before > end) return finish(); if (slow) clock.textContent = `${GOAL - count} to go. No clock, take your time.`; let k; do k = pick(base); while (k === last); last = k; here({ item: `${k.id} ${k.char}`, step: count + 1, open: true });
    const look = alike(k.char), rank = x => (look.includes(x.char) ? 0 : x.script === k.script && x.row === k.row ? 1 : x.romaji.slice(-1) === k.romaji.slice(-1) ? 2 : 3); // the ones that look like it come first, then its own row
    const opts = shuffle([k, ...shuffle([...new Set([...base, ...KANA.filter(x => look.includes(x.char))])].filter(x => x.romaji !== k.romaji)).sort((a, b) => rank(a) - rank(b)).filter((x, i, a) => a.findIndex(y => y.romaji === x.romaji) === i).slice(0, 3)]); let miss = false;
    const bs = opts.map((o, i) => h('button.opt', { onclick: () => { if (o === k) { if (!miss) { combo++; pts += 1 + (combo / 5 | 0); } g.score(pts); const r = list.get(k.id) || { item: k, misses: 0 }; if (miss) r.misses++; list.set(k.id, r); count++; round(); } else { if (!miss) noteGame(k.id, 'recognise', false, 'game'); miss = true; combo = 0; bs[i].classList.add('no'); bs[i].disabled = true; bs[i].append(h('span.mark', '✗')); bs[i].setAttribute('aria-label', o.romaji + ', not this one'); } } }, h('span.key', { 'aria-hidden': 'true' }, i + 1), h('span', o.romaji)));
    fill(stage, h('div.big.glyph', { lang: 'ja' }, k.char), h('div.opts.grid', bs), h('p.muted', combo >= 5 ? `${combo} in a row` : ' '));
  };
  const key = e => { const n = +e.key; if (n >= 1 && n <= 4) stage.querySelectorAll('.opt')[n - 1]?.click(); }; addEventListener('keydown', key); g.off(() => removeEventListener('keydown', key));
  const finish = () => { if (!g.live) return; g.quit(); summary({ title: `Kana rush: ${pts} points`, jpTitle: '終点', list: [...list.values()], more: [again(kanaRush)], back: '#/games' }); };
  if (!slow) g.after(finish, 60100); round();
}
function transfer() {
  const g = arena('Transfer'), start = Date.now() - heldFor(), all = shuffle(vocabPool(20)).filter((v, i, a) => a.findIndex(x => x.en === v.en || x.kana === v.kana) === i).slice(0, 15), missed = new Set(); let r = 0;
  const round = () => {
    here({ step: r + 1, of: Math.ceil(all.length / 5) }); const set = all.slice(r * 5, r * 5 + 5); if (!set.length) { g.quit(); return summary({ title: `All matched in ${Math.round((Date.now() - heldFor() - start) / 1000)} seconds`, jpTitle: '乗り換え', list: all.map(i => ({ item: i, misses: missed.has(i) ? 1 : 0 })), more: [again(transfer)], back: '#/games' }); }
    let sel = null, left = set.length; const make = (i, side) => { const b = h('button.opt', { 'aria-pressed': 'false', onclick: () => tap(b) }, side ? i.en : h('span', { lang: 'ja' }, face(i), i.word !== i.kana && h('span.reading', i.kana))); b.i = i; b.side = side; return b; };
    const tap = b => { if (!b.side) speak(b.i.word); if (!sel || sel.side === b.side) { sel?.setAttribute('aria-pressed', 'false'); sel = sel === b ? null : b; sel?.setAttribute('aria-pressed', 'true'); return; }
      const a = sel; sel = null; a.setAttribute('aria-pressed', 'false');
      if (a.i === b.i) { for (const x of [a, b]) { x.disabled = true; x.classList.add('ok'); } noteGame(b.i.id, 'recognise', !missed.has(b.i), 'game'); sfx('good'); if (!--left) { r++; g.score(r * 5); g.after(round, 500); } }
      else { for (const x of [a, b]) { x.classList.add('no'); g.after(() => x.classList.remove('no'), 500); } for (const x of [a.i, b.i]) if (!missed.has(x)) { missed.add(x); noteGame(x.id, 'recognise', false, 'game'); } } };
    fill(g.stage, h('div.q', h('h1.qtitle', 'Match each word to its meaning'), h('div.pairs', h('div.opts', shuffle(set).map(i => make(i, 0))), h('div.opts', shuffle(set).map(i => make(i, 1))))));
  }; round();
}
function trace() {
  const g = arena('Kanji brush'), ks = S.content.items.filter(i => i.kind === 'kanji'), mine = ks.filter(k => card(k.id)), set = shuffle(mine.length >= 6 ? mine : ks.slice(0, 20)).slice(0, 6), list = []; let n = 0;
  const round = () => {
    const k = set[n]; if (!k) { g.quit(); return summary({ title: 'Brush put away', jpTitle: '習字', list, more: [again(trace)], back: '#/games' }); }
    const Z = 300, ink = h('canvas.paper', { width: Z * 2, height: Z * 2, 'aria-label': `Drawing area for ${k.char}` }), c = ink.getContext('2d'), ghost = document.createElement('canvas'); ghost.width = ghost.height = Z * 2;
    const gc = ghost.getContext('2d', { willReadFrequently: true }); gc.font = `${Z * 1.6}px "YuKyokasho","Klee","Klee One","Hiragino Sans","Noto Sans JP",sans-serif`; gc.textAlign = 'center'; gc.textBaseline = 'middle'; gc.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim(); gc.fillText(k.char, Z, Z * 1.04);
    let strokes = [], show = true, cur; const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
    const draw = () => { c.clearRect(0, 0, Z * 2, Z * 2); c.setLineDash([12, 12]); c.lineWidth = 2; c.strokeStyle = css('--edge'); c.beginPath(); c.moveTo(Z, 0); c.lineTo(Z, Z * 2); c.moveTo(0, Z); c.lineTo(Z * 2, Z); c.stroke(); c.setLineDash([]); if (show) { c.globalAlpha = .22; c.drawImage(ghost, 0, 0); c.globalAlpha = 1; } path(c, strokes, 30, css('--ink')); count.textContent = `${strokes.length} of ${k.strokes} strokes`; };
    const path = (x, list, w, col) => { x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.strokeStyle = col; for (const s of list) { x.beginPath(); s.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); if (s.length === 1) x.lineTo(s[0][0] + .1, s[0][1]); x.stroke(); } };
    const at = e => { const r = ink.getBoundingClientRect(); return [(e.clientX - r.left) * Z * 2 / r.width, (e.clientY - r.top) * Z * 2 / r.height]; };
    ink.onpointerdown = e => { ink.setPointerCapture(e.pointerId); cur = [at(e)]; strokes.push(cur); draw(); }; ink.onpointermove = e => { if (cur) { cur.push(at(e)); draw(); } }; ink.onpointerup = ink.onpointercancel = () => (cur = null);
    const count = h('span.muted'), msg = h('div.verdict', { role: 'status' });
    const check = () => {
      if (!strokes.length) { msg.textContent = 'Draw the kanji first.'; return; }
      const t = document.createElement('canvas'); t.width = t.height = Z * 2; const x = t.getContext('2d', { willReadFrequently: true }); path(x, strokes, 56, '#000');
      const a = gc.getImageData(0, 0, Z * 2, Z * 2).data, b = x.getImageData(0, 0, Z * 2, Z * 2).data; let ga = 0, hit = 0, ib = 0; for (let i = 3; i < a.length; i += 16) { const p = a[i] > 90, q = b[i] > 90; if (p) { ga++; if (q) hit++; } if (q && !p) ib++; }
      const cover = hit / ga, stray = ib / (ga * 2.2), shape = cover > .8 && stray < 1.05, right = strokes.length === k.strokes; list.push({ item: k, misses: shape && right ? 0 : 1 }); show = true; draw();
      fill(msg, h('strong', shape && right ? 'きれい！' : shape ? 'Good shape' : 'Keep practicing'), h('p', shape && right ? 'Shape and stroke count both match.' : !shape ? 'Try to follow the faint guide more closely.' : `You used ${strokes.length} strokes. This one takes ${k.strokes}.`)); g.score(++n); fill(buttons, h('button.btn.main', { onclick: round }, 'Next'));
    };
    const buttons = h('div.row', h('button.btn.quiet', { onclick: () => { strokes.pop(); draw(); } }, 'Undo'), h('button.btn.quiet', { 'aria-pressed': 'false', onclick: e => { show = !show; e.target.setAttribute('aria-pressed', String(!show)); draw(); } }, 'From memory'), h('button.btn.main', { onclick: check }, 'Check'));
    fill(g.stage, h('div.q', h('h1.qtitle', `Write "${k.en}"`), h('p.muted', { lang: 'ja' }, [...k.kun, ...k.on].map(toHira).join('、')), ink, count)); fill(g.foot, msg, buttons); draw();
  }; round();
}
// Say this: pick a level, then say six things aloud.
function talkGame(level) {
  const g = arena('Say this'), at = typeof level === 'string' ? level : setting('level'), names = [['KANA', 'Kana'], ['N5', 'N5'], ['N4', 'N4'], ['N3', 'N3'], ['N2', 'N2'], ['N1', 'N1'], ['TK', 'Tokyo speech']], of = l => S.content.items.filter(i => l === 'KANA' ? i.kind === 'vocab' && i.level === 'N5' && i.kana.length < 6 : l === 'TK' ? i.kind === 'phrase' : ['vocab', 'grammar'].includes(i.kind) && i.level === l);
  const begin = l => { const seen = new Set(), all = shuffle(of(l)).sort((a, b) => !!card(b.id) - !!card(a.id)), some = k => shuffle(all.filter(i => i.kind === k).slice(0, 40)), mix = l === 'KANA' || l === 'TK' ? shuffle(all.slice(0, 60)) : [...some('vocab').slice(0, 12), ...some('grammar').slice(0, 12)], words = { N5: 4, N4: 3, N3: 2 }[l] ?? 1, set = [];
    for (const want of l === 'KANA' || l === 'TK' ? [null] : ['vocab', 'grammar']) for (const i of mix) { const max = want === 'vocab' ? words : 6; if (set.length >= max) break; if (want && i.kind !== want) continue; const x = lineFor(i); if (x && !seen.has(x.text)) { seen.add(x.text); set.push(x); } }
    let n = 0, clear = 0, cur = null; const over = () => { g.quit(); summary({ title: clear ? `${clear} of ${set.length} loud and clear` : 'Nice speaking', jpTitle: '山びこ', list: [], more: [again(() => talkGame(l)), h('button.btn.wide', { onclick: () => talkGame(null) }, 'Choose another level')], back: '#/games' }); };
    const round = () => { if (!set[n]) return over(); cur = sayThis(set[n], { stage: g.stage, foot: g.foot, alive: () => g.live, next: r => { if (r === 'clear') g.score(++clear); n++; round(); }, rest: over }); }; g.off(() => cur?.()); round(); };
  if (typeof level === 'string') return begin(level);
  fill(g.stage, h('div.q', h('h1.qtitle', 'Say this'), h('p.muted', navigator.mediaDevices ? 'Say each one aloud, and Kakueki tells you how clear it was. Choose a level.' : S.user.inside ? 'This needs a microphone, and this device isn\'t letting Kakueki use one.' : 'This needs a microphone and a secure address (https or localhost).'), !engine().voices.length && h('p.muted', S.user.inside ? 'This needs Kakueki\'s voice, and this copy doesn\'t have it.' : 'This needs Kakueki\'s voice, and it isn\'t on this server yet. Its owner can add it in Settings.'), h('div.opts.grid', names.filter(([id]) => of(id).some(i => lineFor(i))).map(([id, t]) => h('button.opt', { disabled: !engine().voices.length || !navigator.mediaDevices, 'aria-current': id === at ? 'true' : null, onclick: () => begin(id) }, h('span', t))))));
}
export const GAMES = [
  ['places', 'Around Japan', '国', 'Ride from Hokkaido to Okinawa and learn the map', () => go('#/places'), 'Start here'],
  ['colours', 'Color trains', '色', 'Catch the train in the color you hear, from red to madder', colourTrains, 'Start here'], ['particles', 'Switch the track', 'は', 'Set the switch to the right particle', particles, 'Start here'], ['couple', 'Couple the cars', '連', 'Link words into a sentence', couple, 'Start here'],
  ['rush', 'Kana rush', 'あ', 'As many kana as you can', kanaRush, 'Start here'], ['transfer', 'Transfer', '換', 'Match words to meanings', transfer, 'Words'], ['workshop', 'Verb workshop', '工', 'Build verb and adjective forms', workshop, 'Words'], ['brush', 'Writing practice', '筆', 'Kana and kanji, stroke by stroke', () => go('#/write'), 'Start here'],
  ['departures', 'Departures', '発', 'Catch times, platforms and prices', departures, 'Sound natural'], ['pitch', 'Pitch check', '高', 'Pick out the melody of Tokyo speech', pitch, 'Sound natural'], ['echo', 'Say this', '声', 'Speak, and hear how clear you were', () => talkGame(), 'Sound natural'], ['situations', 'Tokyo situations', '街', 'Pick what a local would say. Best from N4 up', situations, 'Sound natural'],
  ...RIDE_GAMES,
];
export function gamesPage(page) {
  const groups = [...new Set(GAMES.map(g => g[5]))];
  const slow = h('input', { type: 'checkbox', checked: easy(), onchange: e => { try { localStorage.setItem('kk-untimed', e.target.checked ? '1' : '0'); } catch {} } });
  fill(page, h('header.phero', h('div', h('h1', 'Games'), h('p.muted', 'Short rounds. If you slip on a word you know, it comes back for review.')), mike('cheer', 104)), h('label.switch.panel', slow, h('span', h('strong', 'Take your time'), h('small', 'Turns the clocks off in Color trains, Kana rush and the Getting around games.'))), silent() && h('p.muted', 'There\'s no sound. Every game still works: the listening ones show their words instead.'), groups.map(t => h('section', h('h2', t), h('div.tiles', GAMES.filter(g => g[5] === t).map(g => h('button.tile', { onclick: () => g[4]() }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, g[2]), h('span', h('strong', g[1]), h('small', g[3]))))))));
}
export { P, LIKE_H, LIKE_M, LIKE_P, nearPrice }; // for test/arcade.test.js
