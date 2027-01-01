// Conversations at stops: listen first, then read along, then take your part, then hear how it changes with other people. The radio uses the same listening, question and script screens.
import { h, add, fill, go, S, $app, api, card, known, record, shuffle, jp, speak, hush, silent, toast, dayId, sayBtn, helpAt, setting, engine, PARTICLES } from './core.js';
import { arena } from './games.js';
import { parseTokens, plain, hasJapanese } from './text.js';
import { mike } from './mascot.js';
import { frame } from './art.js';
import { sfx } from './sound.js';
import { attach } from './keyboard.js';
import { sameText } from './ime.js';
import { closeTo } from './near.js';
import { toKana, toHira } from './kana.js';
import { canTalk, sayThis } from './speak.js';
import { tapWord } from './read.js';
export const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];
export const spoken = () => S.content.spoken || { talks: [], radio: [], people: {}, words: {} }; // a course kept from an older version has none
export const canDo = (t, lead = 'You can') => `${lead} ${t.goal}.`;
export const heard = id => S.data.scenes?.[id]?.done || 0;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const html = (cls, code) => { const el = h('div.' + cls); el.innerHTML = code; return el; }; // Only ever given our own drawings.
export const roleOf = who => { const v = spoken().people[who]?.voice; return v === 'n' ? undefined : v; };
const nameOf = (t, who) => t.roles?.[who] || spoken().people[who]?.en || '';
export const modeFor = t => helpAt(LEVELS.indexOf(t.level), LEVELS.length);
const more = t => { const en = spoken().words[t.surface]; return en && { word: t.surface, kana: t.kana, en }; };
export const J = (src, tap = true) => jp(src, { tap: tap ? tapWord : undefined, more });
const either = (s, tap) => (hasJapanese(s) && !/[a-z]{2}/i.test(s) ? J(s, tap) : s);
const label = (t, who) => h('p.who', h('span', { lang: 'ja' }, who === 'ミケ' && t.goal ? 'あなた' : who), ' ', h('small', who === 'ミケ' && t.goal ? 'You' : nameOf(t, who)));
export const wordsOf = t => { const m = new Map(); for (const l of t.lines) for (const k of parseTokens(l.jp)) { const v = !k.punct && !PARTICLES.has(k.surface) && S.byWord.get(k.lemma); if (v) m.set(v.id, v); } return [...m.values()]; };
export async function finished(id) { try { const r = await api('scenes', { id, ending: 'done', day: dayId() }); S.data.scenes = r.scenes; S.data.wallet = r.wallet; } catch { toast('You finished, but we couldn\'t reach the server to save it.'); } }

// ---- shared screens ----
// The picture on top. It shows whoever is speaking.
export function room(t) {
  const art = html('art', ''), cat = h('div.cat', mike('happy', 84)), el = h('div.set.talkset', { 'aria-hidden': 'true' }, art, cat), first = t.lines.find(l => l.who !== 'ミケ')?.who; let shown;
  const show = who => { const face = spoken().people[who]?.face, npc = face === 'speaker' || face === 'mike' ? null : face; if (shown === who) return; shown = who; art.innerHTML = frame(t.scene, { weather: 'sun', place: {}, npc: npc || undefined }); el.classList.toggle('alone', !npc); };
  show(first); return { el, who: who => { if (who !== 'ミケ') show(who); el.dataset.talk = who === 'ミケ' ? 'mike' : who ? 'npc' : ''; } };
}
// Plays every line in turn. Words stay hidden until they're asked for, or until a line turns out to have no recording.
export function listen(g, t, { scene, title, cue, done, button, auto = true }) {
  let at = 0, run = 0, playing = false, slow = false, words = false, over = false; const mode = modeFor(t);
  const track = h('div.ldots', { 'aria-hidden': 'true' }, t.lines.map(() => h('i'))), who = h('div.lwho'), text = h('div.lwords'), tell = h('p.vh', { role: 'status' });
  const play = h('button.btn.main.lplay', { onclick: () => (playing ? pause() : start()) }), back = h('button.btn', { 'aria-label': 'Back one line', onclick: () => { at = Math.max(0, at - 1); start(); } }, '↺ Back'), slower = h('button.btn', { 'aria-pressed': 'false', onclick: () => { slow = !slow; slower.setAttribute('aria-pressed', String(slow)); if (playing) start(); } }, 'Slower'), see = h('button.btn', { 'aria-pressed': 'false', onclick: () => { words = !words; draw(); } }, 'Words');
  const draw = () => { const l = t.lines[Math.min(at, t.lines.length - 1)]; [...track.children].forEach((d, i) => (d.className = i < at || over ? 'past' : i === at ? 'now' : '')); fill(who, label(t, l.who)); scene.who(playing ? l.who : ''); scene.el.classList.toggle('playing', playing); play.textContent = playing ? 'Pause' : over ? 'Play again' : at ? 'Carry on' : 'Play'; see.setAttribute('aria-pressed', String(words)); back.disabled = !at; text.hidden = !words; if (words) fill(text, h('p.sentence', J(l.jp))); };
  const wait = ms => new Promise(r => g.after(r, ms)), pause = () => { run++; playing = false; hush(); draw(); };
  async function start() {
    const me = ++run; hush(); playing = true; if (over) { over = false; at = 0; }
    while (at < t.lines.length) {
      draw(); const l = t.lines[at], ok = await speak(plain(l.jp), { role: roleOf(l.who), el: text.querySelector('.sentence'), mode, rate: slow ? .75 : 1 }); if (me !== run || !g.live) return;
      if (!ok) { words = true; draw(); await wait(1200 + plain(l.jp).length * 150); if (me !== run) return; } at++; await wait(slow ? 650 : 350); if (me !== run) return;
    }
    playing = false; over = true; at = 0; draw(); tell.textContent = 'That\'s the end.'; next.classList.add('main');
  }
  const next = h('button.btn.wide', { onclick: () => { run++; hush(); done(); } }, button); g.foot.className = 'foot'; g.keys = null;
  fill(g.stage, h('div.q.listenq', h('h1.qtitle', title), scene.el, track, who, text, cue && h('p.cue.lcue', cue), h('div.row.lrowbtns', play, back, slower, see), tell)); fill(g.foot, next); draw(); play.focus({ preventScroll: true }); if (auto) start();
}
// A foot with a verdict in it, like the lessons have.
export function verdict(g, cls, title, text, buttons) { g.foot.className = 'foot ' + cls; fill(g.foot, h('div.peek', mike(cls === 'ok' ? 'cheer' : 'think', 64)), h('div.verdict' + (cls === 'near' ? '.nearly' : ''), { role: 'status' }, h('i.lamp', { 'aria-hidden': 'true' }), h('strong', title), h('p', text)), h('div.row', buttons)); g.foot.querySelector('.btn.main')?.focus({ preventScroll: true }); }
const ja = s => h('span', { lang: 'ja' }, s);
// Choices with one right answer. A first miss is only crossed out, so there's always a second go.
export function choose(g, body, options, { draw, right, again, miss = 'That\'s not what was said.' }) {
  let first = true; const list = shuffle(options), bs = list.map((o, i) => h('button.opt', { onclick: () => pick(o, i) }, h('span.key', { 'aria-hidden': 'true' }, i + 1), h('span', draw(o))));
  const mark = (b, s) => b.append(h('span.mark', { 'aria-hidden': 'true' }, s));
  const pick = (o, i) => {
    hush(); if (o.ok) { bs.forEach(b => (b.disabled = true)); bs[i].classList.add('ok'); mark(bs[i], '✓'); g.keys = null; sfx(first ? 'good' : 'tap'); return right(first); }
    first = false; bs[i].disabled = true; bs[i].classList.add('near'); mark(bs[i], '△'); sfx('tap'); verdict(g, 'near', [ja('おしい！'), ' Have another go'], o.why || miss, again ? [again()] : []); bs.find(b => !b.disabled)?.focus({ preventScroll: true });
  };
  add(body, h('div.opts', bs)); g.keys = n => bs[n - 1]?.click(); g.foot.className = 'foot'; fill(g.foot, again && again()); fill(g.stage, body);
}
// The newspaper passes its own wording, and a button that shows where the answer was.
export function quiz(g, t, { again, done, one = 'What did you hear?', look = 'Listen again', miss, good = 'You caught that one first time.', more: extra }) {
  let n = 0, right = 0;
  const ask = () => {
    const a = t.ask[n]; if (!a) return done(right);
    const body = h('div.q.askq', h('h1.qtitle', t.ask.length > 1 ? `Question ${n + 1} of ${t.ask.length}` : one), h('p.cue', either(a.q)));
    choose(g, body, [{ s: a.right, ok: true }, ...a.wrong.map(s => ({ s }))], { draw: o => either(o.s, false), again: again && (() => h('button.btn.wide', { onclick: () => again(ask) }, look)), miss, right: first => { if (first) right++; verdict(g, 'ok', first ? ja('ばっちり！') : 'That\'s it', first ? good : 'You got there.', [extra?.(a), h('button.btn.main', { onclick: () => { n++; ask(); } }, 'Continue')]); } });
    g.stage.querySelector('.opt')?.focus({ preventScroll: true });
  }; ask();
}
// The whole script, to read at your own pace.
export function script(g, t, { title, sub, button, done, extra, lines = t.lines }) {
  const mode = modeFor(t), log = h('div.story.talkstory'); let run = 0, slow = false, playing = false;
  const rows = lines.map(l => { const s = h('p.sentence', J(l.jp)), role = roleOf(l.who), o = () => ({ role, el: s, mode, rate: slow ? .75 : 1 }); return { l, o, el: h('div.line.talk' + (l.who === 'ミケ' && t.goal ? '.me' : ''), l.to ? h('p.who.to', l.to) : label(t, l.who), h('div.lrow', s, sayBtn(plain(l.jp), 'Play audio', () => { stop(); return o(); })), h('p.tr', l.en)) }; });
  const stop = () => { run++; playing = false; all.textContent = 'Play all'; }, all = h('button.btn', { onclick: async () => {
    if (playing) { stop(); return hush(); } const me = ++run; playing = true; all.textContent = 'Stop';
    for (const r of rows) { r.el.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); const ok = await speak(plain(r.l.jp), r.o()); if (me !== run || !g.live) return; if (!ok) break; await new Promise(x => g.after(x, 300)); if (me !== run) return; } stop();
  } }, 'Play all');
  const slower = h('button.btn', { 'aria-pressed': 'false', onclick: () => { slow = !slow; slower.setAttribute('aria-pressed', String(slow)); } }, 'Slower'), en = h('button.btn', { 'aria-pressed': 'false', onclick: () => { const on = log.classList.toggle('en'); en.setAttribute('aria-pressed', String(on)); } }, 'English');
  add(log, h('header.title', h('h1', { lang: hasJapanese(title) ? 'ja' : null }, either(title, false)), h('p.muted', sub)), rows.map(r => r.el), extra); g.stage.className = 'stage tale'; g.foot.className = 'foot'; g.keys = null;
  fill(g.stage, log); fill(g.foot, h('div.row.lrowbtns', !silent() && all, !silent() && slower, en), h('button.btn.main.wide', { onclick: () => { stop(); hush(); g.stage.className = 'stage'; done(); } }, button)); log.scrollTop = 0; g.foot.querySelector('.main').focus({ preventScroll: true });
}
// The last page, with any new words.
export function theEnd(g, t, { pic, title, lead, links }) {
  g.quit(); const fresh = wordsOf(t).filter(v => !card(v.id)).slice(0, 10);
  fill($app(), h('main.page.finish', { tabindex: -1 }, pic, h('h1', title), h('p.lead', lead), t.note && h('p.note.culture', t.note), h('div.stack', links[0], fresh.length > 0 && h('button.btn.wide', { onclick: e => { record(fresh.map(v => ({ item: v.id, skill: 'recognise', rating: 1, source: 'story' }))); e.currentTarget.replaceWith(h('p.muted', { role: 'status' }, `${fresh.length} ${fresh.length === 1 ? 'word' : 'words'} added to your reviews.`)); } }, `Add ${fresh.length} new ${fresh.length === 1 ? 'word' : 'words'} to my reviews`), links.slice(1)))); scrollTo(0, 0); document.querySelector('.finish').focus({ preventScroll: true });
}

// ---- your part ----
const MOVES = new Set('が を に で へ から まで は も'.split(' '));
// A line cut into carriages: a word with its particles, six at most.
export function tiles(src) {
  const out = []; for (const s of src.trim().split(/\s+(?![\x21-\x7e]+(?:\s|$))/)) { const [t] = parseTokens(s), last = out.at(-1); if (last && !/[。！？]$/.test(last.t) && (t.punct || PARTICLES.has(t.surface) || /^(ください|か|ん|の|って|けど|ね|よ|でしょう|ました|ません|ます|いる|います|いました|ある|あります|みる|みます|おく|おいて)$/.test(t.surface))) { last.s += ' ' + s; last.t += t.surface; if (!t.punct) last.end = t.surface; } else if (last && t.punct) { last.s += ' ' + s; last.t += t.surface; } else out.push({ s, t: t.surface, end: t.surface }); }
  while (out.length > 6) { let i = 0; for (let k = 1; k < out.length - 1; k++) if (out[k].t.length + out[k + 1].t.length < out[i].t.length + out[i + 1].t.length) i = k; const [a, b] = out.splice(i, 2); out.splice(i, 0, { s: a.s + ' ' + b.s, t: a.t + b.t, end: b.end }); }
  return out;
}
// Japanese lets phrases that end in a particle trade places, as long as the verb stays last and nothing leaves the word it describes.
export function fine(want, got) {
  if (want.length !== got.length) return false; if (want.every((w, i) => w.t === got[i].t)) return 'same'; if (want.at(-1).t !== got.at(-1).t) return false;
  const stops = l => l.map((w, i) => (/[。！？]$/.test(w.t) ? i : -1)).filter(i => i >= 0).join(), part = l => { let n = 0; return l.map(w => { const k = n; if (/[。！？]$/.test(w.t)) n++; return k + w.t; }).sort().join('|'); };
  if (stops(want) !== stops(got) || part(want) !== part(got)) return false;
  return want.every((w, i) => i === want.length - 1 || (MOVES.has(w.end) && !/[、。！？]$/.test(w.t)) || (() => { const k = got.findIndex(x => x.t === w.t); return got[k + 1]?.t === want[i + 1].t; })()) && 'moved';
}
const bareText = s => toHira(s).replace(/[\s。、！？!?.,・「」…～~〜ー]/g, '');
// Which of the key expressions are in a free answer, in kanji or kana.
export const keysIn = (l, typed) => (l.key || []).filter(k => { const t = bareText(typed), toks = parseTokens(k.jp).filter(x => !x.punct); return [toks.map(x => x.surface).join(''), toks.map(x => x.kana).join('')].some(x => t.includes(bareText(x))); });
// 0 choose, 1 build, 2 type, 3 say it your own way. Each time round is one step harder.
export const taskFor = (t, l, times, typing) => { let m = Math.min(3, [0, 1, 2, 3, 3][LEVELS.indexOf(t.level)] + times); if (m === 3 && !l.key) m = 2; if (m === 0 && !l.wrong) m = 1; if (m === 2 && typing === 'never') m = 1; if (m === 1 && tiles(l.jp).length < 3) m = l.wrong ? 0 : typing === 'never' ? 3 : 2; return m; };

export function playTalk(id) {
  const t = spoken().talks.find(x => x.id === id); if (!t) return void go('#/library/talks');
  const g = arena(t.en, '#/library/talks'), scene = room(t), times = heard(id); g.score(t.level); let asked = 0, smooth = 0;
  const cast = [...new Set(t.lines.map(l => l.who))].filter(w => w !== 'ミケ');
  const intro = () => { fill(g.stage, h('div.q.talkintro', scene.el, h('h1', either(t.title, false)), h('p.cue', canDo(t, 'By the end, you can')), h('p.muted', 'With ', cast.map((w, i) => [i > 0 && ', ', ja(w), ` (${nameOf(t, w)})`])))); fill(g.foot, silent() ? [h('p.muted', 'There\'s no sound right now, so you\'ll read this one.'), h('button.btn.main.wide', { onclick: read }, 'Start')] : h('div.stack', h('button.btn.main.wide', { onclick: hear }, 'Listen first'), h('button.btn.quiet.wide', { onclick: read }, 'I\'d rather read'))); g.foot.querySelector('.main').focus({ preventScroll: true }); };
  const hear = () => listen(g, t, { scene, title: 'Just listen', cue: either(t.ask[0].q), button: 'I can answer that', done: () => quiz(g, t, { again: back => listen(g, t, { scene, title: 'Listen again', cue: either(t.ask[0].q), button: 'Back to the question', done: back }), done: read }) });
  const read = () => script(g, t, { title: t.title, sub: t.en, button: 'Take your part', done: part });
  // Your part: the others say their lines, and yours is up to you.
  function part() {
    let i = 0; const told = new Set();
    const say = l => speak(plain(l.jp), { role: roleOf(l.who), el: g.stage.querySelector('.said .sentence'), mode: modeFor(t) }), bubble = l => h('div.said', label(t, l.who), h('div.lrow', h('p.sentence', J(l.jp)), sayBtn(plain(l.jp), 'Play audio', () => ({ role: roleOf(l.who), el: g.stage.querySelector('.said .sentence'), mode: modeFor(t) }))));
    const step = () => {
      const l = t.lines[i]; if (!l) return others(); g.foot.className = 'foot'; g.keys = null;
      if (l.who === 'ミケ') return turn(l, i && !told.has(i - 1) ? null : t.lines[i - 1]);
      if (t.lines[i + 1]?.who === 'ミケ') { told.add(i); i++; return turn(t.lines[i], l); }
      scene.who(l.who); fill(g.stage, h('div.q.turnq', h('h1.qtitle', 'Your turn is coming'), scene.el, bubble(l), h('p.muted', l.en))); fill(g.foot, h('button.btn.main.wide', { onclick: () => { i++; step(); } }, 'Next')); g.foot.firstChild.focus({ preventScroll: true }); say(l);
    };
    const on = () => { i++; step(); };
    const aloud = l => canTalk() && h('button.btn', { onclick: () => { hush(); g.foot.className = 'foot'; sayThis({ text: plain(l.jp), src: l.jp, kana: parseTokens(l.jp).map(k => k.kana).join(''), en: l.en }, { stage: g.stage, foot: g.foot, alive: () => g.live, next: on, rest: on }); } }, 'Say it aloud');
    // After an answer, the usual way to say it goes up where there's room for a whole sentence.
    const good = (l, title, text, cls = 'ok', model = false) => {
      const body = g.stage.querySelector('.turnq'), line = model && h('p.sentence', J(l.jp)); body.classList.add('answered'); if (model) { body.classList.add('compared'); add(body, h('div.said.mine', line)); }
      if (cls === 'ok') sfx('good'); speak(plain(l.jp), line ? { el: line, mode: modeFor(t) } : undefined); verdict(g, cls, title, text, [aloud(l), h('button.btn.main', { onclick: on }, 'Continue')]);
    };
    function turn(l, before) {
      const kind = taskFor(t, l, times, setting('typing')); asked++; scene.who(before ? before.who : 'ミケ');
      const body = h('div.q.turnq', h('h1.qtitle', ['Your turn. What do you say?', 'Your turn. Put it together.', 'Your turn. Type it.', 'Your turn. Say it your own way.'][kind]), scene.el, before && bubble(before), h('p.cue', l.en)); if (before) g.after(() => say(before), 60);
      const first = title => { smooth++; return title; };
      if (kind === 0) { choose(g, body, [{ ...l, ok: true }, ...l.wrong], { draw: o => J(o.jp, false), right: one => good(l, one ? first(ja('ばっちり！')) : 'That\'s it', one ? 'Just what someone would say.' : 'That one fits.') }); g.stage.querySelector('.opt')?.focus({ preventScroll: true }); return; }
      if (kind === 1) {
        const want = tiles(l.jp), last = want.at(-1); last.s = last.s.replace(/\s*[。！？]$/, ''); last.t = last.t.replace(/[。！？]$/, ''); let miss = 0;
        const line = h('div.train', { 'aria-label': 'Your sentence', lang: 'ja', role: 'group' }), yard = h('div.yard', { lang: 'ja', role: 'group', 'aria-label': 'Words to use' }); let over = false;
        for (const w of shuffle(want)) { const b = h('button.car', { type: 'button', onclick: () => { if (over) return; line.classList.remove('near'); (b.parentNode === yard ? line : yard).append(b); b.focus({ preventScroll: true }); } }, J(w.s, false)); b.w = w; yard.append(b); }
        const check = () => {
          if (yard.children.length) { toast('Use every carriage first.'); return; } const r = fine(want, [...line.children].map(b => b.w));
          if (r) { over = true; return good(l, miss ? 'That\'s it' : first(ja('ばっちり！')), r === 'moved' ? 'That order works too. This is the usual one.' : 'All coupled up.', 'ok', r === 'moved'); }
          if (!miss++) { line.classList.add('near'); sfx('tap'); return verdict(g, 'near', [ja('おしい！'), ' Try another order'], 'The main verb usually comes at the end.', [h('button.btn.main', { onclick: check }, 'Check')]); }
          over = true; good(l, 'Here\'s the order', 'The main verb usually comes at the end.', 'near', true);
        };
        add(body, h('div.rail', line), yard); fill(g.stage, body); fill(g.foot, h('button.btn.main.wide', { onclick: check }, 'Check')); yard.firstChild.focus({ preventScroll: true }); return;
      }
      const noType = kind === 3 && setting('typing') === 'never', show = () => good(l, 'One way to say it', 'Read it aloud once if you can.', 'near', true);
      if (noType) { add(body, l.key && h('p.muted', 'Try to use ', l.key.map((k, n) => [n > 0 && ' or ', J(k.jp)]), '.'), h('p.muted', 'Say it out loud or in your head, then compare.')); fill(g.stage, body); fill(g.foot, h('button.btn.main.wide', { onclick: show }, 'Show me one way')); return; }
      const input = h('input.type', { type: 'text', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', lang: 'ja', 'aria-label': 'Your line in Japanese', placeholder: 'Type romaji or kana' }); let composing = false, miss = 0, over = false;
      input.addEventListener('compositionstart', () => (composing = true)); input.addEventListener('compositionend', () => (composing = false)); input.addEventListener('input', () => { if (composing) return; const v = toKana(input.value, false); if (v !== input.value) input.value = v; });
      const kb = attach(input, { submit: () => check() }), all = [l.jp, ...(l.or || [])];
      const check = () => {
        if (composing || over) return; kb.finish(); const raw = input.value.trim(); if (!raw) return input.focus(); const exact = all.some(s => sameText(s, raw)), keys = kind === 3 ? keysIn(l, raw) : [];
        const end = cls => { over = input.disabled = true; input.classList.remove('near'); input.classList.add(cls); };
        if (exact) { end('ok'); return good(l, miss ? 'That\'s it' : first(ja('ばっちり！')), sameText(l.jp, raw) ? 'Word for word.' : 'That works. This is another way.', 'ok', !sameText(l.jp, raw)); }
        if (keys.length) { end('ok'); return good(l, first(ja('いいね！')), either(keys[0].tip), 'ok', true); }
        const kana = s => parseTokens(s).filter(k => !k.punct).map(k => k.kana).join(''), near = kind === 2 && closeTo(raw, all.flatMap(s => [plain(s), kana(s)]));
        if (!miss++) { input.classList.add('near'); verdict(g, 'near', near ? [ja('おしい！'), ' Nearly'] : 'Not quite what I was after', near ? 'Check it once more.' : l.key ? ['Try to use ', J(l.key[0].jp), '.'] : 'Have another go, or see one way to say it.', [h('button.btn.quiet', { onclick: () => { end('near'); show(); } }, 'Show me'), h('button.btn.main', { onclick: check }, 'Check')]); return input.focus(); }
        end('near'); good(l, 'Compare yours', 'There\'s more than one way to say this. Here\'s one.', 'near', true);
      };
      input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); e.stopPropagation(); check(); } });
      add(body, input, kb.bar, kind === 3 && l.key && h('p.muted.hint', 'Try to use ', l.key.map((k, n) => [n > 0 && ' or ', J(k.jp)]), '.'), h('div.kbpick', kb.picker)); fill(g.stage, body); fill(g.foot, h('div.row', h('button.btn.quiet', { onclick: () => { over = input.disabled = true; show(); } }, 'Show me'), h('button.btn.main', { onclick: check }, 'Check')), kb.panel); g.after(() => input.focus({ preventScroll: true }), 30);
    }
    step();
  }
  const others = () => (t.also?.length ? script(g, t, { title: 'Same thing, different people', sub: 'How you\'d put it to someone else.', lines: t.also.map(a => ({ ...a, who: 'ミケ' })), button: 'Finish', done: end, extra: t.note && h('p.note.culture', t.note) }) : end());
  async function end() {
    const first = !heard(id); await finished(id); if (!g.live) return; const list = spoken().talks, next = list.slice(list.indexOf(t) + 1).find(x => !heard(x.id)) || list.find(x => !heard(x.id));
    const st = S.content.stations.find(s => `${s.line}/${s.name}` === t.stop); sfx('win');
    theEnd(g, t.also?.length ? { ...t, note: null } : t, { pic: mike(smooth === asked ? 'love' : 'cheer', 140), title: first ? 'You can do this now' : 'Even smoother this time', lead: `${canDo(t)} ${smooth} of your ${asked} ${asked === 1 ? 'line' : 'lines'} came out right first time.`, links: [next && h('a.btn.main.wide', { href: '#/talk/' + next.id }, `Next: ${next.en}`), h('button.btn.wide', { onclick: () => playTalk(id) }, 'Go again, one step harder'), st && h('a.btn.wide', { href: '#/station/' + st.id }, 'To this stop'), h('a.btn.wide', { href: '#/library/talks' }, 'All conversations')] });
  }
  intro();
}

// ---- lists ----
// Everything you can do so far, level by level. The level you're on is open.
export function shelves(list, tile, what) {
  const by = LEVELS.map(l => [l, list.filter(t => t.level === l)]).filter(([, a]) => a.length), now = by.find(([, a]) => a.some(t => !heard(t.id)))?.[0];
  return by.map(([l, a]) => h('details.shelfbox', { open: l === now, 'data-line': l }, h('summary', h('h2', l), h('span', `${a.filter(t => heard(t.id)).length} of ${a.length} ${what}`)), h('div.tiles', a.map(tile))));
}
export const talkShelves = () => shelves(spoken().talks, t => h('a.tile.talktile', { href: '#/talk/' + t.id }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, heard(t.id) ? '✓' : '話'), h('span', h('strong', t.en), h('span', canDo(t)), heard(t.id) > 0 && h('small', 'You can do this'))), 'done');
export const talkTotal = () => [spoken().talks.filter(t => heard(t.id)).length, spoken().talks.length];
