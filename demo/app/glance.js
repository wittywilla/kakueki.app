// The top of the progress page: what you know, where you are and what to do next, without any jargon. The full numbers are underneath.
import { h, add, S, now, pct, dueCards } from './core.js';
import { mike } from './mascot.js';
import { startReview } from './learn.js';
import { progressPage } from './progress.js';
const DAY = 86400000, key = t => new Date(t).toDateString(), many = (n, one, more = one + 's') => `${n.toLocaleString()} ${n === 1 ? one : more}`;
const PAW = '<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="26" rx="10" ry="8.500"/><circle cx="8" cy="18" r="4"/><circle cx="15" cy="10" r="4.500"/><circle cx="25" cy="10" r="4.500"/><circle cx="32" cy="18" r="4"/></svg>';
export function glance(page) {
  const P = S.data.progress, T = now(), n = { kana: 0, vocab: 0, kanji: 0, grammar: 0 }; for (const c of S.cards.values()) { const k = c.skill === 'recognise' && S.items.get(c.item)?.kind; if (k) n[k === 'phrase' ? 'vocab' : k]++; }
  const all = n.kana + n.vocab + n.kanji + n.grammar, due = dueCards().length, rec = S.data.recall, sticks = rec.n ? rec.ok / rec.n : 0;
  const kana = (P.other.hiragana.learned + P.other.katakana.learned) / (P.other.hiragana.total + P.other.katakana.total), line = [['Kana', kana, 'KANA'], ...['N5', 'N4', 'N3', 'N2', 'N1'].map(l => [l, P.levels[l].learned, l])], at = Math.max(0, line.findLastIndex(x => x[1] > 0));
  const week = Array.from({ length: 7 }, (_, i) => { const d = T - (6 - i) * DAY, k = key(d); return [new Date(d).toLocaleDateString('en', { weekday: 'short' }), S.data.reviews.filter(r => key(r[0]) === k).length, i === 6]; }), days = week.filter(w => w[1]).length;
  const tile = (cls, jp, v, label) => h('li', { class: cls }, h('span', { lang: 'ja', 'aria-hidden': 'true' }, jp), h('strong', v.toLocaleString()), h('small', label));
  const paw = on => { const s = h('span', { class: 'paw' + (on ? ' on' : '') }); s.innerHTML = PAW; return s; }; // fixed markup only
  add(page, h('section.know-all', mike(!all ? 'wave' : sticks > .85 ? 'excited' : 'happy', 128), h('div', h('h1', all ? `You've learned ${many(all, 'thing')}!` : 'Your journey starts here'), h('p', all ? days > 1 ? `You studied on ${days} of the last 7 days.` : 'Every one of them counts.' : 'Finish your first lesson and it\'ll show up here.')),
      due ? h('button.btn.main', { onclick: () => startReview() }, `Review ${many(due, 'card')}`) : h('a.btn.main', { href: '#/' }, all ? 'Learn something new' : 'Start learning')),
    h('ul.knowtiles', tile('mint', 'あ', n.kana, 'kana'), tile('pink', '言', n.vocab, n.vocab === 1 ? 'word' : 'words'), tile('lemon', '字', n.kanji, 'kanji'), tile('lav', '文', n.grammar, n.grammar === 1 ? 'grammar point' : 'grammar points')),
    h('section.panel.levels', h('h2', 'Where you are'), h('ol', line.map(([name, v, id], i) => h('li', { 'data-line': id, class: i === at ? 'here' : v > 0 ? 'on' : '', 'aria-current': i === at ? 'step' : null }, h('span.lring', { style: `--g:${v}` }, i === at ? h('img', { src: '/favicon.svg', width: 34, height: 34, alt: '' }) : h('b', { 'aria-hidden': 'true' }, v >= .995 ? '✓' : '')), h('strong', name), h('small', v > 0 ? pct(v) : i === at ? 'Start' : 'Ahead'))))),
    h('div.cols', h('section.panel.week', h('h2', 'Your week'), h('ol', week.map(([d, c, t]) => h('li', { class: t ? 'today' : '' }, paw(c > 0), h('strong', c || '–', h('span.vh', c === 1 ? ' answer' : ' answers')), h('small', t ? 'Today' : d))))),
      h('section.panel.sticks', h('h2', 'How well it sticks'), rec.n >= 10 ? [h('p.stat', pct(sticks)), h('p', sticks >= .9 ? 'Nearly everything stays in your head.' : sticks >= .75 ? 'Most of it stays in your head.' : 'Some of it is slippery, and that\'s normal. Reviews will help.')] : h('p', `Mike can tell you after 10 reviews. You've done ${rec.n} so far.`))));
  const more = h('div'); progressPage(more); more.querySelector('.phero')?.remove();
  add(page, h('details.allnums', h('summary', 'All the numbers'), h('p.muted', '"Learned" is what you\'ve studied. "Retained" is how much of it you\'d probably still remember right now.'), more));
}
