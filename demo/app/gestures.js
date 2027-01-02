// Symbols and gestures: what ○, × and △ mean in Japan, what people's hands are saying, and games to practice both.
// Everything the app says is a pair, { en, ja }, so it can all be in Japanese at every level. Nothing is timed, and nothing here ever asks for the camera.
import { h, fill, S, setting, jp, speak, sheet, sayBtn, shuffle, unsaved, dayId, silent, send } from './core.js';
import { arena } from './games.js';
import { plain, parseTokens } from './text.js';
import { mike } from './mascot.js';
import { ROLE } from './cast.js';
import { sfx } from './sound.js';
import { canTalk, sayThis } from './speak.js';
import { stampPic } from './scenes.js';
import { howEarned } from './stamps.js';
import { wordHelp } from './quest-words.js';
import { gestureHelp } from './gestures-words.js';
import { handMove, tell, toneFor, secondTone } from './hands.js';
import { mark, care, mapMark, thing, person, bow, nod } from './gestures-art.js';
import { FACTS, GROUPS, SIGNING, LOOKS, MARK_WORDS, THING_WORDS, CARE_WORDS, MAP_WORDS } from './gestures-facts.js';
import { SIGN_LESSONS } from './gestures-signs.js';
import { HAND_LESSONS } from './gestures-hands.js';
import { OK, FORMS, PEOPLE, rightFor, spoken } from './gestures-ok.js';
import { TELL, COUNT, ANSWER, fingers } from './gestures-talk.js';
import { GESTURES, LEVELS } from './gestures-list.js';

const NAMES = { NEW: ['はじめて', 'New to Japanese'], N5: ['N5', 'Beginner'], N4: ['N4', 'Upper beginner'], N3: ['N3', 'Intermediate'], N2: ['N2', 'Upper intermediate'], N1: ['N1', 'Advanced'] };
const keep = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
// The same choice as in the other activities, so it's only made once.
const onlyJa = () => keep('kk-only-ja') === '1';
const level = () => { const k = keep('kk-gestures-level'), mine = setting('level'); return LEVELS.includes(k) ? k : mine === 'N5' && S.cards.size < 30 ? 'NEW' : LEVELS.includes(mine) ? mine : 'N5'; };
export const easyAt = lv => ['NEW', 'N5', 'N4'].includes(lv);
const yes = lv => (lv === 'NEW' ? 'yesEasy' : 'yes');

// What the app itself says.
export const SAY = {
  start: ['Start', '始[はじ]める'], next: ['Next', '次[つぎ]へ'], near: ['Not quite. Try again.', 'もう 一度[いちど] 、 考[かんが]えて みましょう 。'], yes: ['That\'s right.', '正解[せいかい] です 。'], yesEasy: ['That\'s right.', 'はい 、 そう です 。'], tried: ['tried', '選[えら]びました'],
  source: ['Source', '出典[しゅってん]'], again: ['Go again', 'もう 一度[いちど]'], home: ['Back to Symbols and gestures', '記号[きごう]と 身[み]ぶりの ページへ'], earned: ['New stamp!', '新[あたら]しい スタンプ ！'], had: ['You have this stamp already', 'この スタンプは もう 持[も]って います'],
  guide: ['Every symbol and gesture, and where it comes from', '記号[きごう]と 身[み]ぶりの 一覧[いちらん]と 出典[しゅってん]'], check: ['Check', '確[たし]かめる'], say: ['Say it', '言[い]って みましょう'], lessons: ['Lessons', 'レッスン'], games: ['Games', 'ゲーム'],
  // OK or not?
  isok: ['Is it OK?', '大丈夫[だいじょうぶ]ですか 。'], fine: ['OK', '大丈夫[だいじょうぶ]'], not: ['Not OK', 'だめ'], some: ['It depends', '場合[ばあい]による'],
  // What are they telling you?
  match: ['Do the words and the gesture go together?', '言葉[ことば]と 身[み]ぶりは 合[あ]って いますか 。'], same: ['They go together', '合[あ]って いる'], clash: ['They don\'t match', '合[あ]って いない'], mean: ['So what do they really mean?', 'では 、 本当[ほんとう]は 何[なに]を 伝[つた]えて いますか 。'],
  // Count with me
  fold: ['Fold the next finger', '次[つぎ]の 指[ゆび]を 曲[ま]げる'], open: ['Open the next finger', '次[つぎ]の 指[ゆび]を 開[ひら]く'], along: ['Hold up your own hand and count aloud. Your camera isn\'t used.', '自分[じぶん]の 手[て]も 出[だ]して 、 声[こえ]に 出[だ]して 数[かぞ]えましょう 。 カメラは 使[つか]いません 。'], many: ['How many is this?', 'いくつ ですか 。'], stroke: ['Add a stroke', '線[せん]を 一本[いっぽん] 書[か]く'],
  reply: ['Which gesture will you use?', 'どの 身[み]ぶりで 答[こた]えますか 。'], answers: ['Your answers', '答[こた]え'], fill: ['Fill in the form for them. Press a box to change its mark.', '代[か]わりに 書[か]いて ください 。 四角[しかく]を 押[お]すと 、 しるしが 変[か]わります 。'], blank: ['empty', '空欄[くうらん]'],
};

// One screen with a picture above, or beside, the words. Gives the steps of a lesson or game their tools.
function table(title, home = '#/gestures') {
  const ja = onlyJa(), lv = level(), g = arena(ja ? plain(title.ja) : title.en, home); let en = easyAt(lv);
  const pic = h('div.gspic'), panel = h('div.panel.talkbox.gssay'), root = h('div.scene.gs', pic, panel); fill(g.stage, root); g.stage.classList.add('sceneplay');
  const tap = info => sheet(info.word, h('div.big', { lang: 'ja' }, info.word, info.kana !== info.word && h('span.reading', info.kana)), !ja && h('p.cue', info.en), sayBtn(info.word, ja ? '聞く' : 'Play audio'));
  const J = (src, o = {}) => jp(src, { tap: o.tap === false ? undefined : tap, more: k => { const e = gestureHelp(k) || wordHelp(k.surface); return e && { word: k.surface, kana: k.kana, en: e }; } });
  const t = (x, o) => (typeof x === 'string' ? t({ en: SAY[x][0], ja: SAY[x][1] }, { tap: false }) : ja ? J(x.ja, o) : x.en), say = x => (typeof x === 'string' ? (ja ? plain(SAY[x][1]) : SAY[x][0]) : ja ? plain(x.ja) : x.en);
  // English is a help you can switch off, and it isn't there at all in Japanese only.
  const enBtn = h('button.btn.quiet', { 'aria-pressed': String(en), onclick: () => { en = !en; enBtn.setAttribute('aria-pressed', String(en)); root.querySelectorAll('.tr').forEach(x => (x.hidden = !en)); } }, 'English'), score = g.stage.parentNode.querySelector('.score'); score.replaceWith(h('div.row.tools', !ja && enBtn));
  const live = v => (g.live ? v : new Promise(() => {})), tr = text => !ja && h('p.tr', { hidden: !en }, text);
  // A situation is in Japanese from N4 up, with the English under it, and in English before that.
  const story = x => (ja || ['NEW', 'N5'].includes(lv) ? h('p', t(x)) : h('div.gsstory', h('p.sentence', J(x.ja)), tr(x.en)));
  const line = (who, [text, english]) => h('div.gsline', h('div', who && h('p.who', ja ? J(who.ja, { tap: false }) : who.en), h('p.sentence', J(text))), sayBtn(plain(text), ja ? '聞く' : 'Play audio', () => ({ role: who && ROLE[plain(who.ja)] })), tr(english));
  const aloud = (who, [text]) => speak(plain(text), { role: who && ROLE[plain(who.ja)] });
  const head = (mood, ...kids) => h('div.gshead', h('div.gsmike', mike(mood, 64)), h('div.gsbub', kids));
  const show = (...kids) => { fill(panel, ...kids); panel.scrollTop = 0; const f = panel.querySelector('h1,h2'); if (f) { f.tabIndex = -1; f.focus({ preventScroll: true }); } if (root.getBoundingClientRect().top < 0) g.stage.scrollTop = 0; };
  const next = (k = 'next') => new Promise(ok => { const b = h('button.btn.main.wide', { onclick: () => ok() }, t(k)); g.foot.className = 'foot'; fill(g.foot, b); }).then(live);
  const look = x => fill(pic, picture(x, { ja, t, say, J }));
  // Choices. A wrong one is explained and stays there, marked as tried, and the others are still open. Gives back whether the first try was right.
  const ask = (q, options, { mood = 'think', before = [], order = true, three = false } = {}) => new Promise(done => {
    const list = order ? shuffle(options) : options, off = new Set(); let missed = 0;
    const draw = note => { show(head(note ? 'think' : mood, h('h2', t(q)), note), ...before, h('div.opts.gsopts' + (list[0].pic ? '.pics' : three ? '.three' : ''), list.map(o => h('button.opt' + (off.has(o) ? '.gstried' : ''), { type: 'button', disabled: off.has(o), onclick: () => { if (o.ok) { sfx(soundOf(o.pic)); return done({ first: !missed, o }); } missed++; off.add(o); sfx('nearly'); draw(h('div.nearnote', { role: 'status' }, h('p', h('strong', t('near'))), h('p', t(o.note)))); } }, o.pic && picture(o.pic, { ja, t, say, J, still: true }), h('span', o.say ? [J(o.say[0], { tap: false }), !ja && h('span.tr', { hidden: !en }, o.say[1])] : t(o.t, { tap: false })), off.has(o) && h('small', t('tried')))))); fill(g.foot); g.foot.className = 'foot'; };
    draw();
  }).then(live);
  // Say a line aloud, if there's a microphone and the person wants to. Skipping is always fine.
  const voice = async (src, english) => { if (!canTalk()) return; await new Promise(ok => { const stage = h('main.stage'), l = { text: plain(src), src, kana: parseTokens(src).filter(k => !k.punct).map(k => k.kana).join(''), en: ja ? '' : english }, eye = ja && japanese(stage, g.foot); const end = () => { eye && eye.disconnect(); ok(); }; fill(panel, stage); stage.className = 'gsvoice'; const stop = sayThis(l, { stage, foot: g.foot, alive: () => g.live, next: end, rest: end }); g.off(() => stop?.()); }); await live(); };
  return { g, ja, lv, pic, panel, J, t, say, tr, story, line, aloud, head, show, next, look, ask, voice, live, get en() { return en; } };
}
// The speaking screen belongs to lessons and is in English. In Japanese only, its words are swapped as they appear.
const SPOKEN = { 'Say this': '言ってみましょう', 'Tap the button and say it aloud. It stops when you do.': 'ボタンを押して、声に出してください。話し終わると止まります。', 'Say it': '話す', Listen: '聞く', Slowly: 'ゆっくり', 'Hear yourself': '自分の声を聞く', 'I can\'t talk now': '今は話せません', Skip: 'とばす', 'Try again': 'もう一度', Continue: '次へ', Listening: '聞いています', Done: '終わり', Again: 'もう一度', 'Go ahead, I\'m listening.': 'どうぞ。聞いています。', 'Getting the microphone ready…': 'マイクを準備しています…', 'Comparing…': '比べています…', 'I couldn\'t hear you': '聞こえませんでした', ' Nearly there': '', ' That was clear': '', 'Every sound came through.': 'はっきり聞こえました。' };
function japanese(...boxes) {
  const swap = () => { for (const b of boxes) { const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT); for (let n; (n = w.nextNode());) { const s = n.data; if (!/[a-z]{2}/i.test(s)) continue; const to = SPOKEN[s] ?? 'もう一度、聞いてまねしてみましょう。'; if (n.parentNode) { n.data = to; n.parentNode.lang = 'ja'; } } b.querySelectorAll('[aria-label]').forEach(x => { if (/[a-z]{2}/i.test(x.getAttribute('aria-label'))) x.setAttribute('aria-label', '聞いています。押すと止まります。'); }); } };
  const o = new MutationObserver(swap); boxes.forEach(b => o.observe(b, { childList: true, subtree: true, characterData: true })); swap(); return o;
}

// ---- Pictures. Every one has its description in words. ----
const art = (code, words, cls = '') => { const d = h('div.gsart' + cls, { 'aria-hidden': 'true' }); d.innerHTML = code; return [d, words && h('p.vh', words)]; }; // only ever our own drawings
// Sounds come from the library everyone shares (sound.js). A gesture that makes a sound of its own has that one, and the rest have the ordinary chime. They're never the only sign of anything.
const SOUNDS = { peace: 'camera-shutter', pray: 'char-happy', bow: 'char-nod', quiet: 'char-nod' }, soundOf = p => SOUNDS[p?.person ? p.person[1] : p?.hand?.split(' ')[0]] || (p?.nod || p?.bow ? 'char-nod' : 'right');
const DRAW = { mark: k => mark(k), care, map: mapMark, thing, person: k => person(...k), bow: (d, o) => bow(d, { kind: o.kind }), nod: k => nod(k === true ? 'shiba' : k) }, WORDS = { mark: MARK_WORDS, care: CARE_WORDS, map: MAP_WORDS, thing: THING_WORDS };
export const wordsFor = (kind, v) => (WORDS[kind] ? WORDS[kind][v] : LOOKS[kind === 'person' ? v[1] : kind === 'bow' ? 'bow' + v : 'nod']);
const TONES = new WeakMap(), tones = o => { if (!TONES.has(o)) { const tone = o.tone ?? toneFor(); TONES.set(o, { tone, tone2: secondTone(o.hand, tone) }); } return TONES.get(o); };
// A table with several cells needs the whole width. Two of anything smaller sit side by side.
const wide = o => o.board && !(o.board.rows.length === 1 && o.board.rows[0].length === 1);
function picture(x, { ja, t, say, J, still }) {
  // Hands side by side belong to one person, unless each has been given a tone of its own.
  const list = Array.isArray(x) ? x : [x], first = list.find(o => o.hand && o.tone === undefined); for (const o of list) if (first && o.hand && o.tone === undefined && o !== first && !TONES.has(o)) { const { tone } = tones(first); TONES.set(o, { tone, tone2: secondTone(o.hand, tone) }); }
  const pair = s => ({ en: s.en, ja: s.ja });
  return h('div.gspics', { class: 'gspics n' + list.length + (list.some(wide) ? ' hasboard' : list.length === 2 ? ' pair' : '') }, list.map(o => {
    if (o.board) return board(o.board, { ja, t, say, J });
    if (o.hand) return still ? art(handStill(o), ja ? J(tell(o.hand, true), { tap: false }) : tell(o.hand), '.gshand') : h('div.gshand', handMove(o.hand, { ja, ...tones(o), words: s => (ja && /[ぁ-ん]/.test(s) ? jp(s) : s) }));
    const [kind, v] = Object.entries(o).find(([k]) => DRAW[k]), w = wordsFor(kind, v); return h('div.gsfig', { class: 'gsfig gs-' + kind }, art(DRAW[kind](v, o), t(pair(w), { tap: false })));
  }));
}
const handStill = o => { const f = handMove(o.hand, tones(o)), b = f.querySelector('.handframe') || f.querySelector('.handbig'); return b.innerHTML; };
// A notice, a timetable or a calendar: a real table, so it can be read cell by cell.
function board(b, { t, say, J }) {
  const cell = x => (x?.m ? [Object.assign(h('span.gsmk', { 'aria-hidden': 'true' }), { innerHTML: mark(x.m) }), h('span.vh', say(MARK_WORDS[x.m])), x.n && h('small', J(x.n, { tap: false }))] : x ? J(x, { tap: false }) : '');
  return h('div.gsboard', h('table', b.cap && h('caption', J(b.cap, { tap: false })), b.head && h('thead', h('tr', b.head.map(x => h('th', { scope: 'col' }, cell(x))))), h('tbody', b.rows.map(r => h('tr', r.map((x, i) => (i ? h('td', cell(x)) : h('th', { scope: 'row' }, cell(x)))))))), b.note && h('p.gsnote', key(b.note, x => J(x, { tap: false }))));
}
// The key under a table or a form, one mark to a line or as many as fit, never run together.
const key = (src, J) => src.split(/\u3000+|\s+(?=※)/).map(x => { const m = x.match(/^([◎○△×※－]|満\[まん\]) (.+)$/); return h('span.gskey', m ? [h('b', J(m[1])), J(m[2])] : J(x)); });
function source(f, ja) { return h('p.gssrc', h('a', { href: f.src[1], target: '_blank', rel: 'noopener noreferrer' }, h('span', { lang: 'ja' }, f.src[0])), ' ', h('span.gson', ja ? h('span', { lang: 'ja' }, `確認 ${f.on}`) : `Checked ${f.on}`)); }

// ---- Lessons: look at one thing, then use it. ----
const LESSONS = { signs: SIGN_LESSONS, hands: HAND_LESSONS }, lesson = kind => async k => {
  const { lv, ja, t, J, show, head, next, look, ask, line, voice } = k, list = LESSONS[kind][lv]; let right = 0;
  for (const c of list) {
    const f = FACTS[c.fact]; look(c.pic || spoken(f.pic, c.who)); show(head('happy', h('h2', t(f.title, { tap: false }))), ja ? h('p', J(easyAt(lv) ? f.ja : f.full || f.ja)) : h('p', f.en), c.line && line(c.who, c.line), source(f, ja)); if (c.line) k.aloud(c.who, c.line); await next();
    if (c.at) look(c.at); const a = await ask(c.q, c.options); if (a.first) right++;
    show(head('cheer', h('h2', t(yes(lv))), h('p', { role: 'status' }, t(c.why)))); await next();
  }
  if (kind === 'hands') { show(head('wave', h('h2', t(SIGNING.title)), h('p', t(SIGNING)))); fill(k.pic, picture({ hand: 'spread front' }, k)); await next(); const say = list.find(c => c.aloud); if (say) { look(say.pic || spoken(FACTS[say.fact].pic, say.who)); await voice(...say.line); } }
  return { end: lv, right, of: list.length };
};

// ---- OK or not? ----
async function playOk(k) {
  const { lv, t, show, head, next, look, ask, line, story, aloud } = k, list = shuffle(OK.filter(x => x.level === lv)); let right = 0;
  const three = list.some(x => x.answer === 'some');
  for (const x of list) {
    look(x.pic); if (x.line) aloud(x.who, x.line);
    const a = await ask(x.q || { en: SAY.isok[0], ja: SAY.isok[1] }, ['fine', 'not', ...(three ? ['some'] : [])].map(o => ({ t: { en: SAY[o][0], ja: SAY[o][1] }, ok: rightFor(x).includes(o), note: x.why[o] })), { order: false, three: true, before: [story(x.scene), x.line && line(x.who, x.line)].filter(Boolean) });
    if (a.first) right++; show(head('cheer', h('h2', t(yes(lv))), h('p', { role: 'status' }, t(x.why[x.answer]))), x.line && line(x.who, x.line)); await next();
  }
  return { end: lv, right, of: list.length };
}

// ---- What are they telling you? ----
async function playTell(k) {
  const { lv, t, show, head, next, look, ask, line, story, aloud } = k, list = shuffle(TELL.filter(x => x.level === lv)); let right = 0;
  for (const x of list) {
    look(x.pic); const said = () => [story(x.scene), line(x.who, x.line)]; aloud(x.who, x.line);
    const a = await ask({ en: SAY.match[0], ja: SAY.match[1] }, [['same', true], ['clash', false]].map(([o, v]) => ({ t: { en: SAY[o][0], ja: SAY[o][1] }, ok: v === x.match, note: x.hint })), { order: false, before: said() });
    let first = a.first; { const b = await ask({ en: SAY.mean[0], ja: SAY.mean[1] }, x.mean, { before: [line(x.who, x.line)] }); first = first && b.first; }
    if (first) right++; show(head('proud', h('h2', t(yes(lv))), h('p', { role: 'status' }, t(x.why))), line(x.who, x.line)); await next();
  }
  return { end: lv, right, of: list.length };
}

// ---- Count with me ----
async function playCount(k) {
  const { lv, ja, t, J, g, show, head, next, look, ask, aloud, story, voice, live } = k, c = COUNT[lv]; let right = 0;
  show(head('wave', h('h2', t(c.title)), h('p', t(c.about))), !c.tally && h('p.gssoft', t('along'))); if (c.tally) fill(k.pic, tally(0, k)); else look({ hand: fingers(0), tone: 2 }); await next('start');
  await new Promise(done => { let n = 0; const top = c.words.length;
    const step = () => { const w = n && c.words[n - 1]; if (c.tally) fill(k.pic, tally(n, k)); else look({ hand: fingers(n), tone: 2 }); show(head(n === top ? 'cheer' : 'happy', h('h2', n ? [J(w[0]), !ja && h('span.tr', { hidden: !k.en }, w[1])] : t(c.title)), n ? h('p.gsbig', { 'aria-hidden': 'true' }, String(c.numbers ? c.numbers[n - 1] : n)) : h('p', t(c.tally ? c.about : 'along')))); if (n) aloud(null, w);
      fill(g.foot, h('button.btn.main.wide', { onclick: () => { if (n === top) return done(); n++; sfx('tap'); step(); } }, t(n === top ? 'next' : c.tally ? 'stroke' : n >= 5 ? 'open' : 'fold'))); g.foot.querySelector('button').focus({ preventScroll: true }); }; step(); });
  await live();
  for (const x of shuffle(c.ask)) {
    if (x.tally !== undefined) fill(k.pic, tally(x.tally, k)); else look(x.pic); if (x.line && !x.quiet) aloud(x.who, x.line);
    const a = await ask(x.q || { en: SAY.many[0], ja: SAY.many[1] }, x.options, { before: [x.scene && story(x.scene), x.line && k.line(x.who, x.line)].filter(Boolean) }); if (a.first) right++;
    show(head('cheer', h('h2', t(yes(lv))), h('p', { role: 'status' }, t(x.why)))); if (a.o.say) aloud(null, a.o.say); await next();
  }
  await voice(...c.aloud); return { end: lv, right, of: c.ask.length };
}
// Tally marks: one stroke of 正 for each, five to a character.
const ROD = ['M18 20H82', 'M50 20V84', 'M50 50H78', 'M26 46V84', 'M12 84H88'];
function tally(n, { t, J, ja }) {
  const d = h('div.gstally', { 'aria-hidden': 'true' }); d.innerHTML = Array.from({ length: Math.max(1, Math.ceil(n / 5)) }, (_, i) => `<svg viewBox="0 0 100 100">${ROD.map((r, j) => `<path d="${r}" fill="none" stroke="currentColor" stroke-width="${i * 5 + j < n ? 8 : 2}" ${i * 5 + j < n ? '' : 'opacity=".25" stroke-dasharray="4 5"'} stroke-linecap="round"/>`).join('')}</svg>`).join('');
  return h('div.gspics.n1', d, h('p.vh', ja ? J(`「正[せい]」の 字[じ]で 、 ${n}本[ほん]の 線[せん]が 書[か]いて あります 。`, { tap: false }) : `Tally marks: ${n} ${n === 1 ? 'stroke' : 'strokes'} of the character 正.`));
}

// ---- Answer without words ----
async function playAnswer(k) {
  const { lv, t, show, head, next, look, ask, line, story, aloud, voice } = k, list = shuffle(ANSWER.filter(x => x.level === lv)); let right = 0;
  for (const [i, x] of list.entries()) {
    look(x.pic); if (x.line) aloud(x.who, x.line);
    const a = await ask({ en: SAY.reply[0], ja: SAY.reply[1] }, x.options, { before: [story(x.scene), x.line && line(x.who, x.line)].filter(Boolean) }); if (a.first) right++;
    look(a.o.pic); show(head('cheer', h('h2', t(yes(lv))), h('p', { role: 'status' }, t(x.why))), line(null, x.say)); aloud(null, x.say); await next(); if (i === list.length - 1) await voice(...x.say);
  }
  return { end: lv, right, of: list.length };
}

// ---- Circle or cross? Filling in a form for someone ----
async function playForm(k) {
  const { lv, ja, t, say, J, g, show, head, next, line, live, aloud } = k, f = FORMS[lv], who = PEOPLE[f.who]; let right = 0;
  fill(k.pic, h('div.gspics.n1', h('div.gsfig.gs-person', art(person(who.kind, f.pose || 'rest'), [t(who.look, { tap: false }), ' ', f.pose && t(LOOKS[f.pose], { tap: false })]))));
  show(head('happy', h('h2', t(f.title)), h('p', t(f.scene))), ...f.lines.map(l => line(who, l))); aloud(who, f.lines[0]); await next();
  const put = f.rows.map(() => 0), fixed = new Set(), sheetEl = h('div.gsform'), marks = f.marks;
  const word = m => (m ? say(MARK_WORDS[m]) : say('blank'));
  const draw = at => {
    fill(sheetEl, h('h3', J(f.head, { tap: false })), h('p.gsrule', key(f.rule, J)), !ja && h('p.tr', { hidden: !k.en }, f.ruleEn), h('ul', f.rows.map((r, i) => { const m = marks[put[i]]; return h('li', { class: fixed.has(i) ? 'fixed' : null }, h('span', J(r.ja, { tap: false }), !ja && h('span.tr', { hidden: !k.en }, r.en)), h('button.gsbox', { type: 'button', 'aria-label': `${ja ? plain(r.ja) : r.en}: ${word(m)}`, onclick: () => { put[i] = (put[i] + 1) % marks.length; fixed.delete(i); sfx('tap'); draw(i); } }, m && Object.assign(h('span.gsmk', { 'aria-hidden': 'true' }), { innerHTML: mark(m) }))); })));
    if (at >= 0) sheetEl.querySelectorAll('.gsbox')[at]?.focus({ preventScroll: true });
  };
  draw(); fill(k.pic, sheetEl);
  await new Promise(done => { let tries = 0; const main = note => { show(head(note ? 'think' : 'happy', h('h2', t('fill')), note), ...f.lines.map(l => line(who, l)));
    fill(g.foot, h('button.btn.main.wide', { onclick: () => { const wrong = f.rows.map((r, i) => (marks[put[i]] === r.mark ? -1 : i)).filter(i => i >= 0); if (!wrong.length) { sfx('right'); return done(); } if (!tries) right = f.rows.length - wrong.length; tries++; f.rows.forEach((r, i) => wrong.includes(i) || fixed.add(i)); sfx('nearly'); draw();
      main(h('div.nearnote', { role: 'status' }, h('p', h('strong', t('near'))), wrong.slice(0, 2).map(i => h('p', h('b', J(f.rows[i].ja, { tap: false })), ' ', t(f.rows[i].why))))); } }, t('check'))); if (!note && !tries) right = f.rows.length; }; main(); });
  await live(); sheetEl.querySelectorAll('button').forEach(b => (b.disabled = true)); show(head('cheer', h('h2', t(yes(lv))), h('p', { role: 'status' }, t(f.why))), line(who, f.thanks)); aloud(who, f.thanks); await next();
  return { end: lv, right, of: f.rows.length };
}

const PLAY = { 'g-signs': lesson('signs'), 'g-hands': lesson('hands'), 'g-ok': playOk, 'g-tell': playTell, 'g-count': playCount, 'g-answer': playAnswer, 'g-form': playForm };

async function finish(k, q, r) {
  const { g, ja, t } = k, end = q.endings[r.end], first = !S.data.scenes?.[q.id]?.[r.end]; g.quit(); sfx('finished');
  S.data.scenes = { ...S.data.scenes, [q.id]: { ...S.data.scenes?.[q.id], [r.end]: (S.data.scenes?.[q.id]?.[r.end] || 0) + 1 } };
  try { const a = await send('scenes', { id: q.id, ending: r.end, day: dayId() }); S.data.scenes = a.scenes; S.data.wallet = a.wallet; } catch (e) { unsaved(e); }
  const count = { en: `You got ${r.right} of ${r.of} on the first try.`, ja: `${r.of}問[もん]の うち 、 ${r.right}問[もん] 、 一度[いちど]で わかりました 。` };
  fill(document.getElementById('app'), h('main.page.finish.ending.gsend', { tabindex: -1 }, h('div.stamped', mike(end[2], 130), h('div.slam', { 'data-stamp-shown': `s:${q.id}:${r.end}` }, stampPic(q.id, r.end))), h('p.kicker', t(first ? 'earned' : 'had')), h('h1', { lang: 'ja' }, jp(end[0])), !ja && h('p.lead', end[1]), !ja && h('p', h('strong', 'How you earned it: '), howEarned(q.id, r.end) + '.'), h('p', t(count)),
    h('div.stack', h('button.btn.main.wide', { onclick: () => playGestures(q.id) }, t('again')), h('a.btn.wide', { href: '#/gestures/guide' }, t('guide')), h('a.btn.wide', { href: '#/gestures' }, t('home')))));
  scrollTo(0, 0); document.querySelector('.gsend').focus({ preventScroll: true });
}

export async function playGestures(id) {
  const q = GESTURES.find(x => x.id === id); if (!q) return void (location.hash = '#/gestures');
  const k = table({ en: q.en, ja: q.title }), { t, show, next, head, look, J } = k; look(q.cover);
  sfx('char-hello'); show(head('wave', h('h1.qtitle', J(q.title, { tap: false })), h('p', t(q.about))), silent() && h('p.gssoft', t({ en: 'The sound is off, so nothing will be read aloud.', ja: '音[おと]は 出[で]ない 設定[せってい]に なって います 。' })), picker()); await next('start');
  // The level or language may have been changed on the first page, so it starts with its tools made afresh.
  k.g.quit(); const k2 = table({ en: q.en, ja: q.title }); finish(k2, q, await k2.live(await PLAY[id](k2)));
}

// Level and language, on the front page and before each lesson or game.
function picker(redraw) {
  const box = h('div.gspick'), draw = () => { const lv = level(), ja = onlyJa();
    fill(box, h('div.gslvls', { role: 'group', 'aria-label': ja ? 'レベル' : 'Level' }, LEVELS.map(x => h('button.btn', { type: 'button', 'aria-pressed': String(x === lv), onclick: () => { keep('kk-gestures-level', x); again(); } }, h('b', { lang: 'ja' }, NAMES[x][0]), !ja && h('small', NAMES[x][1])))),
      h('button.gsonly', { type: 'button', role: 'switch', 'aria-checked': String(ja), onclick: () => { keep('kk-only-ja', ja ? '0' : '1'); again(); } }, h('i', { 'aria-hidden': 'true' }), h('span', h('b', { lang: 'ja' }, jp('日本語[にほんご]だけ')), !ja && h('small', 'Japanese only')))); };
  const again = () => { const at = [...box.querySelectorAll('button')].indexOf(document.activeElement); if (redraw) return redraw(at); draw(); box.querySelectorAll('button')[at]?.focus(); }; draw(); return box;
}

// The front page, and the guide to everything with its sources.
export function gesturesPage(page, tab) {
  const draw = focus => {
    const ja = onlyJa(), lv = level(), J = s => jp(s), t = x => (typeof x === 'string' ? t({ en: SAY[x][0], ja: SAY[x][1] }) : ja ? J(x.ja) : x.en), say = x => (typeof x === 'string' ? SAY[x][ja ? 1 : 0] : ja ? plain(x.ja) : x.en), box = picker(draw);
    if (tab === 'guide') { fill(page, h('a.backlink', { href: '#/gestures' }, t('home')), h('h1', t('guide')), box, h('aside.gsdeaf', h('h2', t(SIGNING.title)), h('p', t(SIGNING)), source(SIGNING, ja)),
      Object.entries(GROUPS).map(([id, v]) => h('section.gsgroup', h('h2', t(v)), h('div.gscards', Object.values(FACTS).filter(f => f.group === id).map(f => h('article.gscard', picture(f.pic, { ja, t, say, J, still: !f.moves }), h('h3', t(f.title)), !ja && h('p.gsja', { lang: 'ja' }, J(f.title.ja)), h('p', ja ? J(easyAt(lv) ? f.ja : f.full || f.ja) : f.en), source(f, ja))))))); }
    else { const tile = q => h('a.tile.scene-tile', { href: q.page }, h('span.roundel', { 'aria-hidden': 'true', lang: 'ja' }, q.icon), h('span', h('strong', { lang: 'ja' }, jp(q.title)), !ja && h('span', q.en), h('small', ja ? J(q.about.ja) : q.about.en)));
      fill(page, h('a.backlink', { href: '#/library/quests' }, t({ en: 'Side quests', ja: '寄[よ]り道[みち]' })), h('div.phero', h('div', h('h1', t({ en: 'Symbols and gestures', ja: '記号[きごう]と 身[み]ぶり' })), h('p', t({ en: 'A circle means yes, and a check mark might not. Learn what the marks and hands around you are saying.', ja: 'まると ばつ 、 手[て]の 動[うご]き 。 町[まち]の しるしと 身[み]ぶりの 意味[いみ]が わかります 。' }))), mike('wave', 96)), box,
        h('h2', t('lessons')), h('div.tiles.gstiles', GESTURES.filter(q => q.lesson).map(tile)), h('h2', t('games')), h('div.tiles.gstiles', GESTURES.filter(q => !q.lesson).map(tile)), h('p', h('a.btn.wide', { href: '#/gestures/guide' }, t('guide')))); }
    if (focus >= 0) box.querySelectorAll('button')[focus]?.focus();
  }; draw();
}
