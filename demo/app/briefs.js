// News in brief: a stop's own words in a few short items. Read or listen, then put the words back.
import { here } from './where.js';
import { h, fill, go, S, card, record, shuffle, speak, hush, silent, sayBtn, now } from './core.js';
import { arena } from './games.js';
import { parseTokens, plain } from './text.js';
import { mike } from './mascot.js';
import { sfx } from './sound.js';
import { spoken, heard, finished, choose, verdict, theEnd, shelves, modeFor, roleOf, J } from './talks.js';
const READER = 'アオイ', all = () => spoken().briefs || [], ja = s => h('span', { lang: 'ja' }, s);
export const briefFor = stop => all().find(b => b.stop === `${stop.line}/${stop.name}`);
const stopOf = b => S.content.stations.find(s => `${s.line}/${s.name}` === b.stop);
// One gap for each item. Words due for review come first, then ones you've started, then new ones, and it's a different mix each time.
export function briefGaps(b, words, { rank = () => 0, mix = shuffle } = {}) {
  const by = new Map(words.map(w => [w.word, w])), used = new Set(), out = [];
  b.lines.forEach((l, i) => {
    const list = l.jp.split(/\s+/), here = list.map((s, k) => { const [t] = parseTokens(s), v = t && !t.punct && (by.get(t.surface) || by.get(t.lemma)); return v && { i, k, v, t }; }).filter(Boolean), x = mix(here).sort((p, q) => used.has(p.v.id) - used.has(q.v.id) || rank(q.v) - rank(p.v))[0]; if (!x) return;
    const inside = new Set(here.map(y => y.v.id)), kind = v => (/^v/.test(v.pos || '') && v.pos !== 'vs' ? 'v' : /^adj-i/.test(v.pos || '') ? 'a' : 'n'), pool = mix(words.filter(w => !inside.has(w.id) && w.en !== x.v.en)).sort((p, q) => (kind(q) === kind(x.v)) - (kind(p) === kind(x.v)));
    if (pool.length < 2) return; used.add(x.v.id); out.push({ ...x, before: list.slice(0, x.k).join(' '), after: list.slice(x.k + 1).join(' '), wrong: pool.slice(0, 3) });
  }); return out;
}
const face = v => (v.kana && v.kana !== v.word ? h('ruby', v.word, h('rt', v.kana)) : v.word);
export function playBrief(id) {
  const b = all().find(x => x.id === id), stop = b && stopOf(b); if (!stop) return void go('#/library/news');
  const g = arena('News in brief', '#/station/' + stop.id); here({ title: 'News in brief, ' + stop.name, level: b.level }); g.score(b.level); const words = stop.items.map(i => S.items.get(i)).filter(i => i?.kind === 'vocab');
  const list = briefGaps(b, words, { rank: v => { const c = card(v.id); return !c ? 0 : c.due <= now() || c.rating === 1 ? 2 : 1; } }); let right = 0;
  function read() {
    const mode = modeFor(b), log = h('article.story.paper.brief'), rows = []; let run = 0, on = false;
    const stopIt = () => { run++; on = false; hush(); play.textContent = 'Read it to me'; }, play = h('button.btn', { onclick: async () => { if (on) return stopIt(); on = true; play.textContent = 'Stop'; const me = ++run; for (const r of rows) { r.el.scrollIntoView({ block: 'nearest' }); const ok = await speak(plain(r.l.jp), { role: roleOf(READER), el: r.el, mode }); if (me !== run || !g.live) return; if (!ok) break; await new Promise(d => g.after(d, 400)); if (me !== run) return; } stopIt(); } }, 'Read it to me');
    const en = h('button.btn', { 'aria-pressed': 'false', onclick: () => en.setAttribute('aria-pressed', String(log.classList.toggle('en'))) }, 'English');
    fill(log, h('header.nhead', h('p.nmast', h('b', { lang: 'ja' }, '駅前新聞'), h('span', `${b.level} · ${b.en}`)), h('h1', J('短信[たんしん]')), h('p.nsub', 'News in brief')), h('ul.nbriefs', b.lines.map(l => { const el = h('p.sentence', J(l.jp)); rows.push({ l, el }); return h('li', h('div', el, h('p.tr', l.en)), sayBtn(plain(l.jp), 'Hear this item', () => ({ el, mode, role: roleOf(READER) }))); })), h('p.nsmall', 'Everything in this paper is made up, so you can practise on it.'));
    g.stage.className = 'stage tale'; g.foot.className = 'foot'; g.keys = null; fill(g.stage, log); fill(g.foot, h('div.row.lrowbtns', !silent() && play, en), h('button.btn.main.wide', { onclick: () => { stopIt(); g.stage.className = 'stage'; next(0); } }, 'Put the words back')); g.stage.scrollTop = log.scrollTop = 0; g.foot.querySelector('.main').focus({ preventScroll: true });
  }
  function next(n) {
    const x = list[n]; if (!x) return end(); const l = b.lines[x.i];
    const body = h('div.q.bgap', h('h1.qtitle', `Which word was it? ${n + 1} of ${list.length}`), h('p.sentence.ngap', J(x.before), h('span.hole', { role: 'img', 'aria-label': 'gap' }), J(x.after)), h('p.cue', l.en));
    choose(g, body, [{ v: x.v, ok: true }, ...x.wrong.map(v => ({ v }))], { miss: 'That one doesn\'t fit here.', draw: o => h('span', { lang: 'ja' }, face(o.v)), right: one => {
      if (one) right++; if (card(x.v.id)) record([{ item: x.v.id, skill: 'recognise', rating: one ? 3 : 1, source: 'story' }]); if (!silent()) speak(plain(l.jp), { role: roleOf(READER) });
      body.classList.add('answered'); fill(body.querySelector('.ngap'), J(l.jp)); verdict(g, 'ok', one ? ja('ばっちり！') : 'That\'s it', [ja(x.v.word), `: ${x.v.en}`], [h('button.btn.main', { onclick: () => { hush(); next(n + 1); } }, 'Continue')]);
    } }); g.stage.querySelector('.opt')?.focus({ preventScroll: true });
  }
  async function end() {
    await finished(id); if (!g.live) return; hush(); sfx('win'); const same = all().filter(x => x.level === b.level), after = same.slice(same.indexOf(b) + 1).find(x => !heard(x.id)) || same.find(x => !heard(x.id));
    theEnd(g, b, { pic: mike(right === list.length ? 'love' : 'cheer', 140), title: 'All caught up!', lead: `${right} of ${list.length} right first time. Come back another day and you'll be asked for different words.`, links: [h('a.btn.main.wide', { href: '#/station/' + stop.id }, `Back to ${stop.name}`), h('button.btn.wide', { onclick: () => playBrief(id) }, 'Again, with other words'), after && h('a.btn.wide', { href: '#/brief/' + after.id }, `Next: ${after.en}`)] });
  }
  read();
}
export const briefShelves = () => shelves(all(), b => h('a.tile.talktile.ntile', { href: '#/brief/' + b.id }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, heard(b.id) ? '✓' : '短'), h('span', h('strong', b.en), h('small', [`${b.lines.length} short items`, heard(b.id) > 0 && 'Read'].filter(Boolean).join(' · ')))), 'read');
