// What someone sees when an episode ends: one main button for what comes next, two smaller ones, and then everything else, each saying what it does.
import { h, fill, go, record, jp } from './core.js';
import { B, pairOf } from './anime-words.js';
import { mark, episodesOf } from './watched.js';
import { seriesOf, seriesAfter, nextOf, follow, anyOrder } from './anime-shelf.js';
import { playLink, startSoon } from './anime-library.js';
const WAIT = 15, auto = on => { try { if (on === undefined) return localStorage.getItem('kk-anime-auto') === '1'; on ? localStorage.setItem('kk-anime-auto', '1') : localStorage.removeItem('kk-anime-auto'); } catch { return false; } };
// What follows it, as { a, why }. Once a whole story has been watched, it's simply the next number.
export const nextAfter = a => { const f = follow(a), x = !f && !anyOrder(a.series) && episodesOf(a.series).find(x => x.n > a.n); return f || (x ? { a: x, why: 'nextep' } : null); };
// a: the episode. good: which ending it was. note: what the ending teaches. lead: the line above it. seenOther: whether they've had the other ending too. fresh: words that aren't in their reviews yet.
// stamp: the place where this episode's stamp lands. replay(): back to the question that decides the ending. again(): from the beginning. answers(): a list of [question, answer, why], made only when it's opened.
export function endScreen({ a, stamp, good, ending, lead, note, seenOther, fresh, replay, again, answers }) {
  const found = nextAfter(a), next = found?.a || null, any = anyOrder(a.series), series = !next && seriesAfter(seriesOf(a.series)), then = next || (series ? nextOf(series).a : null), home = '#/library/anime/' + a.series;
  const main = then ? playLink('a.btn.main.awgo2', then, {}, h('b', B(found?.why || 'nextseries')), h('span.awto', h('span.tv-en', !next ? then.show : any ? then.en : `${then.n}. ${then.en}`), h('span.tv-ja', !next ? jp(then.showJa) : any ? jp(then.title) : [...B('ep', then.n)[1].childNodes]))) : null;
  const watch = h('button.btn', { type: 'button', onclick: again }, B('again')), back = h('a.btn' + (main ? '' : '.main'), { href: home }, B('toseries'));
  const act = (k, text, f, attrs = {}) => h('li', h(attrs.href ? 'a.btn' : 'button.btn', { ...(attrs.href ? {} : { type: 'button' }), ...attrs, onclick: f }, B(k, attrs.n)), h('p', B(text))), status = h('p.vh', { role: 'status' });
  const swap = (e, ...x) => { const li = e.currentTarget.closest('li'); fill(li, h('p.awdone2', { tabindex: -1 }, ...x)); li.firstChild.focus({ preventScroll: true }); };
  const unmark = act('unmark', 'unmark2', e => { const undo = mark([a.id], false); const li = e.currentTarget.closest('li'), b = h('button.btn', { type: 'button', onclick: () => { undo(); li.replaceWith(unmark); unmark.querySelector('button').focus({ preventScroll: true }); } }, B('undo')); const box = h('li', h('p.awdone2', { role: 'status' }, B('unmarked', 1)), b); li.replaceWith(box); b.focus({ preventScroll: true }); });
  const list = h('div.awanswers', { hidden: true }), ansB = act('answers', 'answers2', e => { const b = e.currentTarget, on = list.hidden; if (on && !list.firstChild) fill(list, h('ol', answers().map(([q, x, why]) => h('li', h('div.awq', q), h('div.awa', x), why && h('p', why))))); list.hidden = !on; b.setAttribute('aria-expanded', String(on)); }, { 'aria-expanded': 'false' }); ansB.append(list);
  // Off unless it's been turned on. It counts down where it can be seen, stops at any press or key, and waits while the page is hidden.
  const count = h('div.awcount'), tick = h('p', { 'aria-hidden': 'true' }); let timer = null, left = WAIT; const stop = () => { clearInterval(timer); timer = null; count.remove(); removeEventListener('keydown', stop); removeEventListener('pointerdown', stop); removeEventListener('hashchange', stop); };
  if (next && auto()) {
    fill(count, tick, h('button.btn', { type: 'button', onclick: stop }, B('stop'))); fill(tick, B('soonplay', left)); setTimeout(() => timer && fill(status, B('autostart')), 400);
    timer = setInterval(() => { if (!count.isConnected && left < WAIT) return stop(); if (document.hidden || document.querySelector('#sheet-root dialog')) return; if (--left <= 0) { stop(); startSoon(next.id); return go('#/anime/' + next.id); } fill(tick, B('soonplay', left)); }, 1000); setTimeout(() => { if (timer) for (const t of ['keydown', 'pointerdown', 'hashchange']) addEventListener(t, stop); });
  }
  return h('div.tvask.awend', h('h3', { tabindex: -1 }, any ? B('finishedone', a.en, a.title) : B('finished', a.n)), stamp, !next && h('p', B(any ? 'allseen' : 'latest')), h('div.awmain', main, count, h('div.awpair', main ? [watch, back] : [back, watch])),
    h('div.awnote', h('p', h('strong', ending)), h('p', lead, ' ', note)),
    h('h4', B('other')), h('ul.awmore',
      replay && act(seenOther ? 'both' : good ? 'seeoops' : 'seegood', seenOther ? 'both2' : good ? 'seeoops2' : 'seegood2', replay), ansB, act('stamp', 'stamp2', null, { href: '#/library/stamps' }),
      fresh.length > 0 && act('add', 'add2', e => { record(fresh.map(v => ({ item: v.id, skill: 'recognise', rating: 1, source: 'story' }))); swap(e, B('added', fresh.length)); }, { n: fresh.length }), unmark,
      h('li.awauto', h('label.switch', h('input', { type: 'checkbox', checked: auto(), onchange: e => auto(e.target.checked) }), h('span', h('strong', B('auto')), h('small', B('auto2')))))), status);
}
