// Question screens never scroll as a whole. They tighten up to suit the screen, and if the words still don't fit, only the long part scrolls, in a box that shows there's more. Manga is the one thing that scrolls freely.
import { h } from './core.js';
const LEVELS = 4, LEAST = 84, LONG = '.passage,.q>.sentence,.script[open],.stem,.talkbox,.example,.examples,.detail,.words,.note,.react,.lostgrid,.q>div:not([class]),.opts,:root:not([data-glist=on]) .jboard:not(.still)';
// The hint is in Japanese when everything else is.
const ja = () => { try { return localStorage.getItem('kk-only-ja') === '1'; } catch { return false; } };
const over = s => s.scrollHeight - s.clientHeight;
const cue = el => { const m = el.querySelector(':scope>.more'); if (m) m.hidden = el.scrollHeight - el.clientHeight - el.scrollTop < 12; };
function scroller(el) {
  if (!el.classList.contains('scroller')) {
    el.classList.add('scroller'); el.tabIndex = 0; if (!el.matches('main,details')) { el.setAttribute('role', 'region'); el.setAttribute('aria-label', ja() ? 'スクロールして読む' : 'Scroll to read more'); }
    el.addEventListener('scroll', () => cue(el), { passive: true });
  }
  // The region takes focus and the arrow keys, so the hint itself is only for the eyes and for a tap.
  const more = el.querySelector(':scope>.more') || h('div.more', { 'aria-hidden': 'true' }, h('span', { onclick: () => el.scrollBy({ top: el.clientHeight * .75, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }) }, ja() ? 'もっと ↓' : 'More ↓'));
  if (el.lastElementChild !== more) el.append(more); cue(el);
}
function plain(el) { el.classList.remove('scroller'); if (!el.className) el.removeAttribute('class'); el.style.maxHeight = ''; el.removeAttribute('tabindex'); if (!el.matches('main,details')) { el.removeAttribute('role'); el.removeAttribute('aria-label'); } el.querySelector(':scope>.more')?.remove(); }
const shown = new WeakMap(); let busy = false;
export function fit(stage, fresh = false) {
  if (stage.matches('.tale')) { const log = stage.querySelector('.story'); if (log) scroller(log); return; }
  const now = stage.querySelector('.q,.teach') || stage.querySelector('.scene>.talkbox')?.firstElementChild || stage.firstElementChild; // each step of a side quest starts afresh, so one long step doesn't leave the picture small
  fresh ||= shown.get(stage) !== now; if (!now) return;
  if (!fresh && over(stage) <= 1 && !stage.classList.contains('scroller')) { stage.querySelectorAll('.scroller').forEach(scroller); return; }
  // Within one question it only ever gets tighter, so answers don't jump about when the reply appears.
  shown.set(stage, now); let level = fresh ? 0 : +stage.dataset.fit || 0; const was = new Map([...stage.querySelectorAll('.scroller')].map(x => [x, x.scrollTop])), top = stage.scrollTop;
  was.forEach((_, x) => plain(x)); if (stage.classList.contains('scroller')) { plain(stage); stage.tabIndex = -1; }
  for (;; level++) { stage.dataset.fit = level; if (over(stage) <= 1 || level === LEVELS) break; }
  // With the vending machine under the words, only the page scrolls: a box inside it would hide part of the question.
  const vm = stage.querySelector('.scene.vm'), whole = vm && (vm.querySelector('.vmticket') || getComputedStyle(vm).gridTemplateColumns.split(' ').length < 2);
  if (over(stage) > 1 && !whole) for (const el of [...stage.querySelectorAll(LONG)].filter(x => x.offsetHeight > LEAST && !x.closest('.flow') && !x.parentElement.closest('.scroller')).sort((a, b) => a.matches('.opts') - b.matches('.opts') || b.offsetHeight - a.offsetHeight)) {
    if (el.closest('.scroller') || el.querySelector('.scroller')) continue;
    el.style.maxHeight = Math.max(LEAST, Math.floor(el.offsetHeight - over(stage))) + 'px'; scroller(el); el.scrollTop = was.get(el) || 0; cue(el); if (over(stage) <= 1) break;
  }
  // A long explanation under the answers can give way too.
  const say = stage.parentNode.querySelector('.foot .verdict'); if (say && over(stage) > 1 && say.offsetHeight > LEAST) { say.style.maxHeight = Math.max(LEAST, say.offsetHeight - over(stage)) + 'px'; scroller(say); }
  if (over(stage) > 1) { scroller(stage); stage.scrollTop = fresh ? 0 : top; cue(stage); }
}
const run = (stage, fresh) => { if (busy || !stage?.isConnected) return; busy = true; try { fit(stage, fresh); } finally { busy = false; watch.takeRecords(); } };
const sizes = new ResizeObserver(es => new Set(es.map(e => e.target.closest('.stage'))).forEach(s => run(s))), seen = new WeakSet();
const watch = new MutationObserver(() => { const s = document.querySelector('.player>.stage'); if (!s) return; for (const x of [s, s.firstElementChild]) if (x && !seen.has(x)) { seen.add(x); sizes.observe(x); } run(s); });
watch.observe(document.body, { childList: true, subtree: true });
addEventListener('resize', () => run(document.querySelector('.player>.stage'), true)); document.addEventListener('toggle', e => run(e.target.closest?.('.stage'), true), true); document.fonts?.ready.then(() => run(document.querySelector('.player>.stage'), true));
