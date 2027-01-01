// 駅前新聞, Ekimae Shimbun: read an article, answer questions on it, put its words back, then say what you think.
import { h, add, fill, go, S, card, record, shuffle, speak, hush, silent, sayBtn, sheet, PARTICLES } from './core.js';
import { arena } from './games.js';
import { parseTokens, plain } from './text.js';
import { mike } from './mascot.js';
import { frame } from './art.js';
import { sfx } from './sound.js';
import { briefShelves } from './briefs.js';
import { canTalk, sayThis } from './speak.js';
import { LEVELS, spoken, heard, finished, quiz, choose, verdict, theEnd, shelves, modeFor, roleOf, J } from './talks.js';
const SIGN = { Food: '食', Trains: '車', Seasons: '季', Animals: '動', Work: '働', Technology: '機', 'Our town': '町', Language: '語' };
const news = () => spoken().news || [], calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches, ja = s => h('span', { lang: 'ja' }, s), easy = t => t.level > 'N3';
// Sentences in the paragraphs they were written in.
const paras = t => t.lines.reduce((a, l, i) => { if (l.p || !a.length) a.push([]); a.at(-1).push({ l, i }); return a; }, []);

function chart(c) {
  const top = Math.max(...c.rows.map(r => r.n));
  return h('figure.nchart', h('figcaption', J(c.jp), h('span.tr', c.en)), h('ul', c.rows.map(r => h('li', h('span.nlabel', J(r.jp), h('span.tr', r.en)), h('span.nbar', { 'aria-hidden': 'true' }, h('i', { style: `width:${Math.max(2, r.n / top * 100)}%` })), h('b', r.n + c.unit)))));
}
function picture(t) { const el = h('div.set.npic', { 'aria-hidden': 'true' }), art = h('div.art'), face = spoken().people[t.by]?.face; art.innerHTML = frame(t.scene, { weather: 'sun', place: {}, npc: ['mike', 'speaker'].includes(face) ? undefined : face }); add(el, art); return el; } // Only ever our own drawings.

// The page itself. It scrolls, and says how far down you are.
function page(g, t, { button, done }) {
  const mode = modeFor(t), log = h('article.story.paper'), marks = []; let run = 0, playing = false, slow = false;
  const stop = () => { run++; playing = false; all.textContent = 'Read it to me'; };
  async function play(from) {
    hush(); const me = ++run; playing = true; all.textContent = 'Stop';
    for (const m of marks.slice(from)) { m.el.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); const ok = await speak(plain(m.l.jp), { role: roleOf(t.by), el: m.el, mode, rate: slow ? .75 : 1 }); if (me !== run || !g.live) return; if (!ok) break; await new Promise(r => g.after(r, 250)); if (me !== run) return; }
    stop();
  }
  const all = h('button.btn', { onclick: () => { if (playing) { stop(); hush(); } else play(0); } }, 'Read it to me'), slower = h('button.btn', { 'aria-pressed': 'false', onclick: () => { slow = !slow; slower.setAttribute('aria-pressed', String(slow)); } }, 'Slower'), en = h('button.btn', { 'aria-pressed': 'false', onclick: () => en.setAttribute('aria-pressed', String(log.classList.toggle('en'))) }, 'English');
  const extras = at => [t.chart?.at === at && chart(t.chart), t.heads.filter(x => x.at === at).map(x => h('h2', J(x.jp), h('span.tr', x.en)))];
  add(log, h('header.nhead', h('p.nmast', h('b', { lang: 'ja' }, '駅前新聞'), h('span', `Ekimae Shimbun · ${t.level} · ${t.section}`)), h('h1', J(t.title)), h('p.nsub' + (easy(t) ? '' : '.tr'), t.en), h('p.muted', 'By ', ja(t.by), ` (${spoken().people[t.by].en.split(',')[0]})`)), picture(t),
    paras(t).map(p => [extras(p[0].i), h('div.npara', h('p.sentence', p.map(({ l, i }) => { const el = h('span.nline', J(l.jp)); marks[i] = { l, el }; return el; })), !silent() && h('button.say', { 'aria-label': 'Hear this paragraph on', onclick: () => play(p[0].i) }, '▶'), h('p.tr', p.map(x => x.l.en).join(' ')))]), extras(t.lines.length), h('p.nsmall', 'Everything in this paper is made up, so you can practise on it.'));
  g.stage.className = 'stage tale'; g.foot.className = 'foot'; g.keys = null;
  fill(g.stage, log); fill(g.foot, h('div.row.lrowbtns', !silent() && all, !silent() && slower, en), h('button.btn.main.wide', { onclick: () => { stop(); hush(); g.stage.className = 'stage'; done(); } }, button)); g.stage.scrollTop = log.scrollTop = 0; g.foot.querySelector('.main').focus({ preventScroll: true });
}
// Words from the article with a gap where they stood. Ones already in your reviews come first, and count as a review.
export function gaps(t, { byWord, has = () => false, most = 4 }) {
  const all = []; t.lines.forEach((l, i) => l.jp.split(/\s+/).forEach((s, k, list) => { const [w] = parseTokens(s); if (!w || w.punct || w.gloss || PARTICLES.has(w.surface) || w.lemma !== w.surface || (w.surface.length < 2 && !/\p{Script=Han}/u.test(w.surface))) return; const v = byWord.get(w.surface); if (v && v.kind === 'vocab' && v.word === w.surface && !/^[ぁ-ん]{1,2}$/.test(w.surface) && /^(n|adj-na)/.test(v.pos || '') && !/^\d|^[一二三四五六七八九十百千]/.test(w.surface)) all.push({ i, v, s, before: list.slice(0, k).join(' '), after: list.slice(k + 1).join(' '), long: plain(l.jp).length }); }));
  const once = [...new Map(all.sort((a, b) => b.long - a.long).map(x => [x.v.id, x])).values()].sort((a, b) => (b.v.level === t.level) - (a.v.level === t.level) || a.long - b.long), used = new Set(), out = [];
  for (const x of [...once.filter(x => has(x.v.id)), ...once.filter(x => !has(x.v.id))]) {
    if (out.length >= most || used.has(x.i) || x.long > 60) continue; const here = t.lines[x.i].jp, others = once.filter(y => y.v.id !== x.v.id && !here.includes(y.s) && y.v.en !== x.v.en); if (others.length < 2) continue;
    used.add(x.i); out.push({ ...x, wrong: shuffle(others).slice(0, 3) });
  }
  return out;
}
export function playNews(id) {
  const t = news().find(x => x.id === id); if (!t) return void go('#/library/news');
  const g = arena('Ekimae Shimbun', '#/library/news'); g.score(t.level); let right = 0;
  const where = a => h('button.btn', { onclick: () => { const l = t.lines[a.at]; sheet('Here\'s where it says so', h('p.sentence', J(l.jp)), h('p.muted', l.en)); } }, 'Show me where');
  const read = (button, done) => page(g, t, { button, done }), first = () => read('I\'m ready for the questions', ask);
  const ask = () => quiz(g, t, { one: 'What did it say?', again: back => read('Back to the question', back), look: 'Look at the article', miss: 'That\'s not what the article says.', good: 'You read that closely.', more: where, done: n => { right = n; words(); } });
  function words() {
    const list = gaps(t, { byWord: S.byWord, has: i => !!card(i), most: t.level === 'N5' ? 3 : 4 }); let n = 0;
    const next = () => {
      const x = list[n++]; if (!x) return talk(); const l = t.lines[x.i];
      const body = h('div.q', h('h1.qtitle', `Which word was it? ${n} of ${list.length}`), h('p.sentence.ngap', J(x.before), h('span.hole', { role: 'img', 'aria-label': 'gap' }), J(x.after)), h('p.cue', l.en));
      choose(g, body, [{ ...x, ok: true }, ...x.wrong], { miss: 'That word is from another part of the article.', draw: o => J(o.s, false), right: one => { if (card(x.v.id)) record([{ item: x.v.id, skill: 'recognise', rating: one ? 3 : 1, source: 'story' }]); if (!silent()) speak(plain(l.jp), { role: roleOf(t.by) }); verdict(g, 'ok', one ? ja('ばっちり！') : 'That\'s it', [ja(x.v.word), `: ${x.v.en}`], [h('button.btn.main', { onclick: next }, 'Continue')]); } });
      g.stage.querySelector('.opt')?.focus({ preventScroll: true });
    }; next();
  }
  // There's no wrong answer here, and you can always move on.
  function talk() {
    const q = h('p.sentence', J(t.talk.jp)), bs = t.talk.say.map((a, i) => h('button.opt', { onclick: () => pick(a, i) }, h('span.key', { 'aria-hidden': 'true' }, i + 1), h('span', J(a.jp, false), h('span.ntr', a.en))));
    const pick = (a, i) => { g.stage.querySelector('.ntalk').classList.add('answered'); bs.forEach((b, k) => { b.classList.toggle('ok', k === i); b.setAttribute('aria-pressed', String(k === i)); }); hush(); if (!silent()) speak(plain(a.jp)); sfx('tap'); verdict(g, 'ok', ja('なるほど！'), 'Change a word or two to make it yours.', [canTalk() && h('button.btn', { onclick: () => { hush(); g.foot.className = 'foot'; sayThis({ text: plain(a.jp), src: a.jp, kana: parseTokens(a.jp).map(k => k.kana).join(''), en: a.en }, { stage: g.stage, foot: g.foot, alive: () => g.live, next: end, rest: end }); } }, 'Say it aloud'), h('button.btn.main', { onclick: end }, 'Finish')]); };
    g.foot.className = 'foot'; g.keys = n => bs[n - 1]?.click();
    fill(g.stage, h('div.q.ntalk', h('h1.qtitle', 'What do you think?'), h('div.said', h('div.lrow', q, sayBtn(plain(t.talk.jp), 'Play audio', () => ({ el: q, mode: modeFor(t) }))), h('p.muted', t.talk.en)), h('p.cue', 'Say your own answer first, aloud or in your head. Then pick the one closest to it.'), h('div.opts', bs))); fill(g.foot, h('button.btn.wide', { onclick: end }, 'Skip this')); bs[0].focus({ preventScroll: true });
  }
  async function end() {
    await finished(id); if (!g.live) return; hush(); sfx('win'); const list = news(), up = list.find(x => x.topic === t.topic && x.level === LEVELS[LEVELS.indexOf(t.level) + 1]), next = list.slice(list.indexOf(t) + 1).find(x => !heard(x.id)) || list.find(x => !heard(x.id));
    theEnd(g, t, { pic: mike(right === t.ask.length ? 'love' : 'cheer', 140), title: 'You read the news!', lead: `${right} of ${t.ask.length} right first time. You've read ${list.filter(x => heard(x.id)).length} of ${list.length} articles.`, links: [next && h('a.btn.main.wide', { href: '#/news/' + next.id }, `Next: ${next.en}`), up && up !== next && h('a.btn.wide', { href: '#/news/' + up.id }, `${t.topic}, one level up`), h('button.btn.wide', { onclick: () => playNews(id) }, 'Read it again'), h('a.btn.wide', { href: '#/library/news' }, 'All articles')] });
  }
  first();
}
const tile = t => h('a.tile.talktile.ntile', { href: '#/news/' + t.id }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, heard(t.id) ? '✓' : SIGN[t.topic]), h('span', h('strong', { lang: 'ja' }, plain(t.title)), h('span', t.en), h('small', [t.topic, heard(t.id) > 0 && 'Read'].filter(Boolean).join(' · '))));
// By level, or one topic all the way from N5 to N1.
export function newsShelves() {
  const box = h('div'), topics = Object.keys(SIGN), show = topic => { bs.forEach(b => b.setAttribute('aria-pressed', String(b.topic === topic))); fill(box, topic === 'In brief' ? [h('p.muted', 'A few short items for each stop from N3 up, using that stop\'s own words.'), briefShelves()] : topic ? h('div.tiles', news().filter(t => t.topic === topic).map(t => { const el = tile(t); el.querySelector('small').prepend(t.level + ' · '); return el; })) : shelves(news(), tile, 'read')); };
  const bs = ['', 'In brief', ...topics].map(x => { const b = h('button.btn.quiet', { onclick: () => show(x) }, x || 'By level'); b.topic = x; return b; }); show(''); return [h('div.row.ntopics', { role: 'group', 'aria-label': 'Topics' }, bs), box];
}
