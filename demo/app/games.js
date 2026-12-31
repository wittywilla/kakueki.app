import { h, add, fill, go, S, $app, shuffle, pick, card, known, speak, hush, noteGame, sayBtn, jp, toast, face, setting, engine, recognise, silent } from './core.js';
import { play, summary, M, buildQ } from './learn.js';
import { conjugate, FORMS } from './conj.js';
import { plain } from './text.js';
import { KANA, toKata, normKana } from './kana.js';
import { mike } from './mascot.js';
import { sfx } from './sound.js';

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
  fill($app(), h('div.player', h('header.phead', h('button.x', { 'aria-label': 'Leave ' + title, onclick: () => { quit(); go(back); } }, '×'), h('strong.gname', title), score), stage, foot));
  const api = { stage, foot, quit, get live() { return live; }, score: n => (score.textContent = n), after: (f, ms) => { const t = setTimeout(() => { timers.delete(t); live && f(); }, ms); timers.add(t); return t; }, stop: t => { clearTimeout(t); timers.delete(t); }, off: f => offs.push(f) };
  // A game may set api.keys to use the number keys. Escape always leaves.
  const key = e => { if (document.querySelector('dialog[open]') || e.metaKey || e.ctrlKey || e.altKey) return; if (e.key === 'Escape') { quit(); return go(back); } const n = +e.key; if (n) api.keys?.(n); };
  addEventListener('keydown', key); offs.push(() => removeEventListener('keydown', key)); return api;
}
const COLOURS = [['赤い', 'あかい', '#C93A32', 'red'], ['青い', 'あおい', '#1E6FC4', 'blue'], ['緑の', 'みどりの', '#23894F', 'green'], ['黄色い', 'きいろい', '#F0BE2C', 'yellow'], ['白い', 'しろい', '#FFFFFF', 'white'], ['黒い', 'くろい', '#23272B', 'black'], ['茶色の', 'ちゃいろの', '#80512F', 'brown']];
const colourItem = c => S.content.items.find(i => i.kind === 'vocab' && (i.kana === c[1] || i.kana + 'の' === c[1]) && i.en.includes(c[3]));
function colourTrains() {
  const g = arena('Colour trains'), N = 15, list = []; let n = 0, pts = 0;
  const round = () => {
    if (n === N) { g.quit(); return summary({ title: `Colour trains: ${pts} points`, jpTitle: 'いろいろ', list, more: [again(colourTrains)], back: '#/games' }); }
    n++; const phase = n <= 5 || (silent() && n <= 10) ? 1 : n <= 10 ? 2 : 3, set = shuffle(COLOURS).slice(0, 3), goal = pick(set), time = 7500 - n * 230, still = easy() || calm(); let done = false;
    const text = `${goal[0]}電車に乗ってください。`, msg = h('p.gmsg', { role: 'status' });
    const lanes = set.map((c, i) => { const label = phase === 3 ? pick(COLOURS.filter(x => x !== c)) : null;
      return h('button.lane', { 'aria-label': `Platform ${i + 1}, ${c[3]} train`, onclick: () => choose(c) }, h('span.pf', i + 1), h('span.gtrain', { style: `--c:${c[2]};--t:${time}ms;--tk:${['yellow', 'white'].includes(c[3]) ? '#14212B' : '#fff'}` }, h('i'), h('i'), h('b', { lang: 'ja' }, label ? label[1] : ''), h('i'))); });
    const choose = c => { if (done) return; done = true; g.stop(t); const ok = c === goal; list.push({ item: { ...(colourItem(goal) || {}), word: goal[1], en: goal[3] }, misses: ok ? 0 : 1 }); const it = colourItem(goal); if (it) noteGame(it.id, 'recognise', ok, 'game');
      lanes.forEach((l, i) => l.classList.add(set[i] === goal ? 'ok' : 'dim')); if (ok) { pts += 10 * phase; sfx('good'); } g.score(pts); msg.textContent = ok ? '✓ 出発進行！' : `✗ ${goal[1]} is ${goal[3]}.`; if (easy()) { const b = h('button.btn.main.wide', { onclick: round }, n === N ? 'See how you did' : 'Next train'); fill(g.foot, b); b.focus({ preventScroll: true }); } else g.after(round, ok ? 900 : 1900); };
    fill(g.stage, h('div.q', h('h1.qtitle', phase === 1 ? 'Catch the right train' : phase === 2 ? 'Now by ear only' : "Don't trust the sign on the train"), phase === 1 || silent() ? h('p.cue', { lang: 'ja' }, goal[1] + 'でんしゃ') : h('button.btn', { onclick: () => speak(text) }, 'Play again'), h('div.lanes' + (still ? '.calm' : ''), lanes), msg)); fill(g.foot);
    g.keys = n => lanes[n - 1]?.click(); speak(text); const t = easy() ? 0 : g.after(() => choose(null), time + (phase > 1 ? 1200 : 0));
  };
  round();
}
const P = [['わたし {は} がくせいです。', 'I am a student.'], ['これ {は} ほんです。', 'This is a book.'], ['みず {を} のみます。', 'I drink water.'], ['ほん {を} よみます。', 'I read a book.'], ['ねこ {が} すきです。', 'I like cats.', ['は']], ['あめ {が} ふっています。', 'It is raining.', ['は']], ['だれ {が} きましたか。', 'Who came?'], ['しちじ {に} おきます。', 'I get up at seven.'], ['がっこう {に} いきます。', 'I go to school.', ['へ']], ['でんしゃ {に} のります。', 'I get on the train.'], ['ともだち {に} あいます。', 'I meet a friend.', ['と']], ['バス {で} いきます。', 'I go by bus.'], ['としょかん {で} べんきょうします。', 'I study at the library.'], ['はし {で} たべます。', 'I eat with chopsticks.'], ['うち {に} いぬがいます。', 'There is a dog at home.', ['は']], ['えき {で} ともだちをまちます。', 'I wait for a friend at the station.'], ['でんしゃ {を} おります。', 'I get off the train.'], ['みぎ {に} まがります。', 'I turn right.', ['へ']], ['にほんご {が} わかります。', 'I understand Japanese.', ['は', 'も']], ['コーヒー {を} ください。', 'Coffee, please.'], ['おんがく {を} ききます。', 'I listen to music.'], ['とうきょう {に} すんでいます。', 'I live in Tokyo.'], ['なに {を} たべますか。', 'What will you eat?'], ['くじ {に} はじまります。', 'It starts at nine.']];
const WHY = { は: 'は sets the topic: "as for…".', を: 'を marks what the action is done to, or a place you leave or pass through.', が: 'が points out who or what, and goes with 好き, 分かる and question words.', に: 'に pins down a time, a destination, or where something is.', で: 'で marks where an action happens, or the means.' };
const particles = () => rounds('Switch the track', 'ポイント', shuffle(P).slice(0, 12).map(([s, en, also = []], n) => {
  const ans = /\{(.)\}/.exec(s)[1], [a, b] = s.split(/ ?\{.\} ?/), opts = shuffle([ans, ...shuffle(['は', 'が', 'を', 'に', 'で'].filter(x => x !== ans && !also.includes(x))).slice(0, 3)]);
  return { fixed: true, look: 'switch', skill: 'x', item: token(n, en, a + ans + b), title: 'Set the points to the right particle', prompt: () => h('div', h('p.sentence', { lang: 'ja' }, a, h('span.gap', ' '), b), h('p.muted', en)), options: opts.map(o => ({ node: h('span.jp.kbig', { lang: 'ja' }, o), ok: o === ans })), grid: true, answer: a + ans + b, after: a + ans + b, extra: WHY[ans] };
}), particles);
function couple() {
  const gs = S.content.items.filter(i => i.kind === 'grammar'), mine = gs.filter(g => known(g.id)), src = mine.length >= 6 ? mine : gs.filter(g => g.level === 'N5').slice(0, 14);
  const all = src.flatMap(g => g.examples.map(e => ({ g, e }))).filter(({ e }) => { const n = e.jp.split(' ').length; return n >= 4 && n <= 11; });
  rounds('Couple the cars', '連結', shuffle(all).slice(0, 8).map(({ g, e }) => ({ ...buildQ(e.jp.replace(/[{}]/g, ''), e.en, g.en), fixed: true, item: g, skill: 'recognise' })), couple, true);
}
const jpTime = (hh, m) => `${hh}時${m === 30 ? '半' : m ? m + '分' : ''}`;
// The same announcements written out in kana, for playing with the sound off: the numbers are spelled the way they are said.
const D = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'], HOURS = { 4: 'よ', 7: 'しち', 9: 'く' };
const numKana = n => { const d = k => Math.floor(n / k) % 10, m = d(10000), t = d(1000), c = d(100), x = d(10), u = d(1);
  return (m ? D[m] + 'まん' : '') + (t ? ({ 1: 'せん', 3: 'さんぜん', 8: 'はっせん' }[t] || D[t] + 'せん') : '') + (c ? ({ 1: 'ひゃく', 3: 'さんびゃく', 6: 'ろっぴゃく', 8: 'はっぴゃく' }[c] || D[c] + 'ひゃく') : '') + (x ? (x > 1 ? D[x] : '') + 'じゅう' : '') + D[u]; };
const timeKana = (hh, m) => (HOURS[hh] || numKana(hh)) + 'じ' + (m === 30 ? 'はん' : !m ? '' : m % 10 ? numKana(m) + 'ふん' : (m > 10 ? D[m / 10] : '') + 'じゅっぷん');
const departures = () => rounds('Departures', '発車案内', Array.from({ length: 10 }, (_, n) => {
  const kind = n % 3, R = (a, b) => a + (Math.random() * (b - a + 1) | 0); let text, label, make;
  let kana; if (kind === 0) { make = () => [R(5, 12), pick([0, 5, 10, 15, 20, 30, 40, 45, 50])]; label = ([a, b]) => `${a}:${String(b).padStart(2, '0')}`; text = v => `次の電車は、${jpTime(...v)}です。`; kana = v => `つぎの でんしゃは、${timeKana(...v)}です。`; }
  else if (kind === 1) { make = () => R(1, 14); label = v => `Platform ${v}`; text = v => `電車は${v}番線から出ます。`; kana = v => `でんしゃは ${numKana(v)}ばんせんから でます。`; }
  else { make = () => R(12, 98) * 10 * pick([1, 1, 10]); label = v => '¥' + v.toLocaleString('en'); text = v => `${v}円になります。`; kana = v => `${numKana(v)}えんに なります。`; }
  const goal = make(), seen = new Map([[label(goal), true]]); while (seen.size < 4) { const v = make(); if (!seen.has(label(v))) seen.set(label(v), false); }
  return { fixed: true, look: 'board', skill: 'x', item: token(n, label(goal), text(goal)), title: ['What time is the train?', 'Which platform?', 'How much is it?'][kind], prompt: () => { const words = h('p.sentence.said', { lang: 'ja' }, kana(goal)); if (silent()) return h('div', h('p.muted', 'There\'s no sound, so here is the announcement in writing.'), words); words.hidden = true; return h('div', h('div.row', h('button.btn', { onclick: () => speak(text(goal)) }, 'Play again'), h('button.btn.quiet', { 'aria-expanded': 'false', onclick: e => { words.hidden = !words.hidden; e.currentTarget.setAttribute('aria-expanded', String(!words.hidden)); } }, 'Read it instead')), words); }, auto: text(goal), options: shuffle([...seen]).map(([l, ok]) => ({ node: l, ok })), grid: true, answer: text(goal), extra: ok_reading(text(goal)) };
}), departures);
const ok_reading = t => (/四時|4時/.test(t) ? '4時 is よじ.' : /7時/.test(t) ? '7時 is しちじ.' : /9時/.test(t) ? '9時 is くじ.' : null);
const WORKABLE = i => ['v1', 'v5', 'vk', 'adj-i', 'adj-na'].includes(i.pos) || (i.pos === 'vs' && i.kana.endsWith('する'));
function workshop() {
  const mine = vocabPool(400).filter(WORKABLE);
  rounds('Verb workshop', '工場', Array.from({ length: 10 }, (_, n) => {
    const v = pick(mine), f = conjugate(v.kana, v.pos), basic = learnedVocab().length < 150, keys = Object.keys(f).filter(k => !basic || ['polite', 'politeNeg', 'te', 'past', 'neg', 'want', 'adjNeg', 'adjPast', 'adjTe', 'adjAdv'].includes(k)), k = pick(keys), ans = f[k];
    const alt = k === 'can' && v.pos === 'v1' ? [v.kana.slice(0, -1) + 'れる'] : k === 'can' && v.pos === 'vk' ? ['これる'] : k.startsWith('adj') && v.pos === 'adj-na' && k.includes('Neg') ? [ans.replace('じゃ', 'では')] : [];
    return { fixed: true, skill: 'x', item: token(n, `${v.word}, ${FORMS[k]}`, ans), title: `Make the ${FORMS[k]}`, prompt: () => h('div', h('div.big', { lang: 'ja' }, v.word, v.word !== v.kana && h('span.reading', v.kana)), h('p.muted', v.en)), accept: [ans, ...alt], ime: true, answer: ans, after: ans, extra: { v5: 'う-verb: the last sound shifts.', v1: 'る-verb: drop る and add the ending.', vk: '来る is irregular.', vs: 'する is irregular.', 'adj-i': 'い-adjective: the final い changes.', 'adj-na': 'な-adjective: it behaves like a noun.' }[v.pos] };
  }), workshop);
}
// Tokyo accent: the first beat is low unless the drop comes right after it; the pitch falls after beat n and stays low into the particle.
function contour(kana, accent) {
  const beats = [...kana, 'が'], high = i => (accent === 1 ? i === 0 : i > 0 && (accent === 0 || i < accent)), W = 46, y = i => (high(i) ? 14 : 44);
  const el = h('span.contour'); el.setAttribute('role', 'img'); el.setAttribute('aria-label', beats.map((b, i) => `${b} ${high(i) ? 'high' : 'low'}`).join(', '));
  el.innerHTML = `<svg viewBox="0 0 ${beats.length * W} 86" width="${beats.length * W}" aria-hidden="true"><polyline points="${beats.map((_, i) => `${i * W + 23},${y(i)}`).join(' ')}"/>${beats.map((b, i) => `<circle cx="${i * W + 23}" cy="${y(i)}" r="6" class="${i === beats.length - 1 ? 'open' : ''}"/><text x="${i * W + 23}" y="78">${b}</text>`).join('')}</svg>`; return el;
}
// With the sound off there is nothing to hear, so the word that is spelled the same but sung differently is drawn for comparison.
const twin = p => { const x = S.content.pitch.find(y => y.kana === p.kana && y.accent !== p.accent); return h('div.twin', h('p.muted', 'There\'s no sound. For comparison, ', h('span', { lang: 'ja' }, x.word), ` (${x.en}) goes like this:`), contour(x.kana, x.accent)); };
const accentKana = p => { const b = [...toKata(p.kana + 'が')]; b.splice(p.accent || b.length, 0, "'"); return b.join(''); };
const pitch = () => rounds('Pitch check', '高低', shuffle(S.content.pitch.filter(p => S.content.pitch.some(x => x.kana === p.kana && x.accent !== p.accent))).slice(0, 10).map((p, n) => {
  const max = [...p.kana].length, opts = Array.from({ length: max + 1 }, (_, a) => a);
  return { fixed: true, skill: 'x', silent: true, item: token(n, p.en, `${p.word}（${p.kana}）`), title: 'Which melody does Tokyo use?', prompt: () => h('div', h('div.big', { lang: 'ja' }, p.word, h('span.reading', p.kana)), h('p.muted', p.en), silent() ? twin(p) : h('button.btn', { onclick: () => speak(p.word + 'が', { kana: accentKana(p) }) }, 'Listen')), options: opts.map(a => ({ node: contour(p.kana, a), ok: a === p.accent })), grid: true, answer: `${p.word} (${p.en})`, extra: 'Compare: ' + S.content.pitch.filter(x => x.kana === p.kana).map(x => `${x.word} ${x.en}`).join(', ') + '. The open dot is the particle が.' };
}), pitch);
const situations = () => rounds('Tokyo situations', '東京', shuffle(S.content.situations).slice(0, 6).map((s, n) => ({
  fixed: true, look: 'scene', skill: 'x', silent: true, item: token(n, s.place, s.options.find(o => o[1])[0]), title: s.place, prompt: () => h('div', h('p.scene-text', s.scene), h('p.cue', s.ask)), options: shuffle(s.options).map(([t, ok, note]) => ({ node: h('span', { lang: /[ぁ-ん]/.test(t) ? 'ja' : null }, t), ok, note })), answer: s.options.find(o => o[1])[0], after: null,
})), situations);
function kanaRush() {
  const seen = KANA.filter(k => card(k.id)), base = seen.length >= 8 ? seen : KANA.filter(k => k.script === 'hiragana').slice(0, 15), g = arena('Kana rush'), list = new Map(), slow = easy(), GOAL = 30; let pts = 0, combo = 0, end = Date.now() + 60000, last, count = 0;
  const clock = slow ? h('p.muted.left', { role: 'status' }) : h('div.fuse', { role: 'img', 'aria-label': 'One minute on the clock' }, h('i')), stage = h('div.q'); fill(g.stage, h('h1.vh', 'Kana rush'), clock, stage); if (!slow && !calm()) clock.firstChild.style.animation = 'fuse 60s linear forwards';
  const round = () => {
    if (slow ? count >= GOAL : Date.now() > end) return finish(); if (slow) clock.textContent = `${GOAL - count} to go. No clock, take your time.`; let k; do k = pick(base); while (k === last); last = k;
    const opts = shuffle([k, ...shuffle(base.filter(x => x.romaji !== k.romaji)).filter((x, i, a) => a.findIndex(y => y.romaji === x.romaji) === i).slice(0, 3)]); let miss = false;
    const bs = opts.map((o, i) => h('button.opt', { onclick: () => { if (o === k) { if (!miss) { combo++; pts += 1 + (combo / 5 | 0); } g.score(pts); const r = list.get(k.id) || { item: k, misses: 0 }; if (miss) r.misses++; list.set(k.id, r); count++; round(); } else { if (!miss) noteGame(k.id, 'recognise', false, 'game'); miss = true; combo = 0; bs[i].classList.add('no'); bs[i].disabled = true; bs[i].append(h('span.mark', '✗')); bs[i].setAttribute('aria-label', o.romaji + ', not this one'); } } }, h('span.key', { 'aria-hidden': 'true' }, i + 1), h('span', o.romaji)));
    fill(stage, h('div.big.glyph', { lang: 'ja' }, k.char), h('div.opts.grid', bs), h('p.muted', combo >= 5 ? `${combo} in a row` : ' '));
  };
  const key = e => { const n = +e.key; if (n >= 1 && n <= 4) stage.querySelectorAll('.opt')[n - 1]?.click(); }; addEventListener('keydown', key); g.off(() => removeEventListener('keydown', key));
  const finish = () => { if (!g.live) return; g.quit(); summary({ title: `Kana rush: ${pts} points`, jpTitle: '終点', list: [...list.values()], more: [again(kanaRush)], back: '#/games' }); };
  if (!slow) g.after(finish, 60100); round();
}
function transfer() {
  const g = arena('Transfer'), start = Date.now(), all = shuffle(vocabPool(20)).filter((v, i, a) => a.findIndex(x => x.en === v.en || x.kana === v.kana) === i).slice(0, 15), missed = new Set(); let r = 0;
  const round = () => {
    const set = all.slice(r * 5, r * 5 + 5); if (!set.length) { g.quit(); return summary({ title: `All matched in ${Math.round((Date.now() - start) / 1000)} seconds`, jpTitle: '乗り換え', list: all.map(i => ({ item: i, misses: missed.has(i) ? 1 : 0 })), more: [again(transfer)], back: '#/games' }); }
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
      fill(msg, h('strong', shape && right ? 'きれい！' : shape ? 'Good shape' : 'Keep practising'), h('p', shape && right ? 'Shape and stroke count both match.' : !shape ? 'Try to follow the faint guide more closely.' : `You used ${strokes.length} strokes. This one takes ${k.strokes}.`)); g.score(++n); fill(buttons, h('button.btn.main', { onclick: round }, 'Next'));
    };
    const buttons = h('div.row', h('button.btn.quiet', { onclick: () => { strokes.pop(); draw(); } }, 'Undo'), h('button.btn.quiet', { 'aria-pressed': 'false', onclick: e => { show = !show; e.target.setAttribute('aria-pressed', String(!show)); draw(); } }, 'From memory'), h('button.btn.main', { onclick: check }, 'Check'));
    fill(g.stage, h('div.q', h('h1.qtitle', `Write "${k.en}"`), h('p.muted', { lang: 'ja' }, [...k.kun, ...k.on].join('、')), ink, count)); fill(g.foot, msg, buttons); draw();
  }; round();
}
// Share of the phrase that was recognised, in order (longest common subsequence).
export function closeness(a, b) { a = [...normKana(a)]; b = [...normKana(b)]; if (!a.length || !b.length) return 0; let row = Array(b.length + 1).fill(0); for (const x of a) { let d = 0; for (let j = 1; j <= b.length; j++) { const t = row[j]; row[j] = x === b[j - 1] ? d + 1 : Math.max(row[j], row[j - 1]); d = t; } } return 2 * row[b.length] / (a.length + b.length); }
function shadow() {
  const g = arena('Echo'), ps = S.content.items.filter(i => i.kind === 'phrase'), set = shuffle(ps.filter(p => known(p.id)).length >= 6 ? ps.filter(p => known(p.id)) : ps).slice(0, 6); let n = 0, rec, url;
  g.off(() => { try { rec?.state === 'recording' && rec.stop(); } catch {} rec?.stream.getTracks().forEach(t => t.stop()); url && URL.revokeObjectURL(url); });
  const round = () => {
    const p = set[n]; if (!p) { g.quit(); return summary({ title: 'Nice speaking', jpTitle: '山びこ', list: [], more: [again(shadow)], back: '#/games' }); } url && URL.revokeObjectURL(url); url = null;
    const quiet = silent(), player = h('audio'), mine = h('button.btn', { onclick: () => url && player.play(), hidden: true }, 'Hear yourself'), msg = h('p.muted', { role: 'status' }, quiet ? 'There\'s no sound. Say one beat for each block, at your own pace.' : 'Listen, then say it with the same rhythm and melody.');
    const beats = [...p.kana].reduce((a, c) => { if (/[ゃゅょぁぃぅぇぉャュョァィゥェォ]/.test(c) && a.length) a[a.length - 1] += c; else a.push(c); return a; }, []), rhythm = h('p.beats', { lang: 'ja', role: 'img', 'aria-label': `${beats.length} beats: ${beats.join(' ')}` }, beats.map(b => h('span', b)));
    const heardBox = h('div', { 'aria-live': 'polite' }), judge = async blob => {
      fill(heardBox, h('p.muted', 'Listening back…'));
      try { const heard = await recognise(blob); if (!g.live || set[n] !== p) return; const s = Math.max(closeness(heard, p.phrase), closeness(heard, p.kana)); fill(heardBox, h('p.cue', { lang: 'ja' }, heard || '…'), h('p', !heard ? 'Nothing came through. Try again a little closer to the microphone.' : s > .85 ? 'ばっちり！ Every word was clear.' : s > .55 ? 'Close. Compare this with the phrase, then try once more.' : 'It heard something different. Listen slowly, then try again.')); }
      catch (e) { fill(heardBox, h('p.muted', e.message)); }
    };
    const b = h('button.recbtn', { onclick: async () => {
      if (rec?.state === 'recording') return rec.stop();
      try { const stream = await navigator.mediaDevices.getUserMedia({ audio: true }); if (!g.live) return stream.getTracks().forEach(t => t.stop()); const bits = []; hush(); rec = new MediaRecorder(stream); rec.ondataavailable = e => bits.push(e.data); rec.onstop = () => { stream.getTracks().forEach(t => t.stop()); b.textContent = 'Record again'; b.classList.remove('live'); if (!g.live) return; url = URL.createObjectURL(new Blob(bits, { type: rec.mimeType })); player.src = url; mine.hidden = silent(); msg.textContent = silent() ? (engine().listen ? 'Recorded. Kakueki will show what it heard. Your recording stays on your own devices.' : 'Recorded. Your recording stays on your own devices.') : 'Compare the two. Your recording stays on your own devices.'; if (!silent()) player.play(); if (engine().listen) judge(new Blob(bits, { type: rec.mimeType })); }; rec.start(); b.textContent = 'Stop'; b.classList.add('live'); }
      catch { msg.textContent = navigator.mediaDevices ? "Kakueki couldn't use the microphone. Allow it in your browser settings, then try again." : 'Recording only works on a secure address (https or localhost).'; }
    } }, 'Record');
    fill(g.stage, h('div.q', h('h1.qtitle', 'Say it like they do'), h('div.big.long', { lang: 'ja' }, p.phrase, p.phrase !== p.kana && h('span.reading', p.kana)), rhythm, h('p.cue', p.en), h('p.note', p.note), h('div.row', !quiet && h('button.btn', { onclick: () => speak(p.phrase) }, 'Listen'), !quiet && h('button.btn', { onclick: () => speak(p.phrase, { rate: .65 }) }, 'Slowly'), mine), b, msg, heardBox, player)); fill(g.foot, h('button.btn.main.wide', { onclick: () => { g.score(++n); round(); } }, 'Next phrase')); speak(p.phrase);
  }; round();
}
export const GAMES = [
  ['colours', 'Colour trains', '色', 'Catch the train in the colour you hear', colourTrains, 'Start here'], ['particles', 'Switch the track', 'は', 'Set the points to the right particle', particles, 'Start here'], ['couple', 'Couple the cars', '連', 'Link words into a sentence', couple, 'Start here'],
  ['rush', 'Kana rush', 'あ', 'As many kana as you can', kanaRush, 'Start here'], ['transfer', 'Transfer', '換', 'Match words to meanings', transfer, 'Words'], ['workshop', 'Verb workshop', '工', 'Build verb and adjective forms', workshop, 'Words'], ['brush', 'Writing practice', '筆', 'Kana and kanji, stroke by stroke', () => go('#/write'), 'Start here'],
  ['departures', 'Departures', '発', 'Catch times, platforms and prices', departures, 'Sound natural'], ['pitch', 'Pitch check', '高', 'Pick out the melody of Tokyo speech', pitch, 'Sound natural'], ['echo', 'Echo', '声', 'Record yourself and compare', shadow, 'Sound natural'], ['situations', 'Tokyo situations', '街', 'Pick what a local would say', situations, 'Sound natural'],
];
export function gamesPage(page) {
  const groups = [...new Set(GAMES.map(g => g[5]))];
  const slow = h('input', { type: 'checkbox', checked: easy(), onchange: e => { try { localStorage.setItem('kk-untimed', e.target.checked ? '1' : '0'); } catch {} } });
  fill(page, h('header.phero', h('div', h('h1', 'Games'), h('p.muted', 'Short rounds. If you slip on a word you know, it comes back for review.')), mike('cheer', 104)), h('label.switch.panel', slow, h('span', h('strong', 'Take your time'), h('small', 'Turns the clocks off in Colour trains and Kana rush.'))), silent() && h('p.muted', 'There\'s no sound. Every game still works: the listening ones show their words instead.'), groups.map(t => h('section', h('h2', t), h('div.tiles', GAMES.filter(g => g[5] === t).map(g => h('button.tile', { onclick: () => g[4]() }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, g[2]), h('span', h('strong', g[1]), h('small', g[3]))))))));
}
