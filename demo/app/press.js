// When an answer from the server says a stamp was earned, it's pressed onto a slip of paper at the edge of the screen. It never stops what you're doing, and waits until a lesson or a game is over.
import { h, fill, S, jp } from './core.js';
import { sfx } from './sound.js';
import { find, have, print, special } from './my-stamps.js';
import { jaName, onlyJa, P, W } from './notebook-words.js';
import { seriesOf } from './my-stamps.js';
const waiting = []; let slip = null, timer = 0;
const busy = () => document.body.classList.contains('playing') || document.querySelector('dialog[open], [data-pending]') || document.hidden;
addEventListener('kk-stamps', e => {
  if (!S.data || !S.content) return; for (const r of e.detail) { (S.data.stamps ??= {})[r.id] ??= r.ts; if (r.stamp) { const l = S.data.ownStamps?.list; if (l && !l.some(s => s.id === r.id)) l.push(r.stamp); } waiting.push(r.id); } next();
});
// A few scraps of coloured paper, for the rarest ones. They fall once, and not at all with reduced motion.
export const confetti = (n = 26) => h('span.confetti', { 'aria-hidden': 'true' }, Array.from({ length: n }, (_, i) => h('i', { style: `--x:${(i * 61) % 100}%;--d:${(i * 37) % 90 / 100}s;--r:${(i * 83) % 360}deg;--s:${(i * 29) % 60 - 30}px;--h:${(i * 47) % 360}` })));
const NEWS = s => { const x = seriesOf(s); return x ? (x.whole ? 'wholeseries' : 'wholeseason') : 'newstamp'; };
const names = s => [s.ja && h('strong', { lang: 'ja' }, jaName(s)), !onlyJa() && h(s.ja ? 'p' : 'strong', s.en)];
// A place for an episode's stamp on the screen after it. saved(fresh) is called with what the server said, and failed(kept) when it couldn't be asked.
export function stampSpot(id) {
  const s = find(id); if (!s) return { el: null, saved() {}, failed() {} };
  const had = !!have(id), pad = h('span.spotpad', { 'aria-hidden': 'true' }, print(s, { got: had })), text = h('div', { role: 'status' }, had ? [h('p.kicker', W('hadstamp')), names(s)] : h('p', W('pressing'))), el = h('section.stampspot', { 'data-stamp-shown': id, 'data-pending': '', 'aria-label': P('book') }, h('div.spotrow', pad, text));
  return { el,
    saved(fresh = []) {
      delete el.dataset.pending;       const ids = new Set(fresh.map(r => r.id)), rare = fresh.map(r => find(r.id)).filter(x => x && seriesOf(x)).sort((a, b) => seriesOf(a).whole - seriesOf(b).whole);
      for (let i = waiting.length; i--;) if (waiting[i] === id || rare.some(r => r.id === waiting[i])) waiting.splice(i, 1);
      if (ids.has(id) || !had) { if (!have(id)) return fill(text, h('p', W('trouble'))); fill(pad, h('span.slam', print(s))); fill(text, h('p.kicker', W('newstamp')), names(s)); if (!rare.length) sfx('stamp-thud'); }
      if (rare.length) { sfx('stamp-gold'); for (const r of rare) el.append(h('div.spotrare' + (seriesOf(r).whole ? '.whole' : ''), { 'data-stamp-shown': r.id }, seriesOf(r).whole && confetti(), h('span.slam', print(r, { big: true })), h('div', { role: 'status' }, h('p.kicker', W(NEWS(r))), names(r)))); }
    },
    failed(kept) { delete el.dataset.pending; if (!had) fill(text, h('p', W(kept ? 'later' : 'trouble'))); },
  };
}
function next() {
  clearTimeout(timer); if (slip || !waiting.length) return; if (busy()) { timer = setTimeout(next, 700); return; }
  // The end of a side quest already shows its own stamp landing.
  const ids = waiting.splice(0), on = new Set([...document.querySelectorAll('[data-stamp-shown]')].map(x => x.dataset.stampShown)), fresh = ids.filter(id => !on.has(id)).map(find).filter(Boolean); if (!fresh.length) return;
  if (fresh.length > 3) return show(h('div.slipbody', h('span.slipfan', fresh.slice(-3).map(s => print(s))), h('div', h('p.kicker', W('book')), onlyJa() ? h('strong', jp(`スタンプ が ${fresh.length} 個[こ] あります ！`)) : [h('strong', `${fresh.length} stamps are waiting for you`), h('p', 'You’ve earned them all already.')])), '#/stamps/front', W('open'), fresh.some(special));
  const s = fresh.shift(); waiting.unshift(...fresh.map(x => x.id)); show(h('div.slipbody', seriesOf(s)?.whole && confetti(18), h('span.slam', print(s)), h('div', h('p.kicker', onlyJa() || seriesOf(s) ? W(NEWS(s)) : special(s) ? `New stamp in ${special(s).toLowerCase()}!` : 'New stamp!'), names(s))), '#/stamps/see/' + encodeURIComponent(s.id), onlyJa() ? W('open') : 'See it in your book', !!special(s), !!seriesOf(s));
}
function show(body, href, label, shiny, rare) {
  const close = () => { clearTimeout(end); slip?.remove(); slip = null; timer = setTimeout(next, 350); }; let end = 0; const wait = () => { clearTimeout(end); end = setTimeout(close, 9000); };
  slip = h('aside.slip' + (shiny ? '.shiny' : '') + (rare ? '.rare' : ''), { lang: onlyJa() ? 'ja' : null, 'aria-label': P('newstamp'), onpointerenter: () => clearTimeout(end), onpointerleave: wait, onfocusin: () => clearTimeout(end), onfocusout: wait, onkeydown: e => e.key === 'Escape' && close() }, h('div', { role: 'status' }), h('a.btn', { href, onclick: close }, label), h('button.slipx', { type: 'button', 'aria-label': P('shut'), onclick: close }, '×'));
  document.body.append(slip); requestAnimationFrame(() => slip?.firstChild.append(body)); // into a region that's already there, so screen readers say it
  sfx(shiny ? 'stamp-gold' : 'stamp-thud'); wait();
}
document.addEventListener('visibilitychange', next);
