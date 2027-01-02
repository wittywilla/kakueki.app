// The IC card that people in stories use. It holds pretend yen and lives only as long as one story.
// It never reads or changes the learner's points, and it isn't one of the designs in shop.js, so nobody can own it.
//
//   const card = storyCard({ yen: 1480 });
//   card.balance   card.spend(190) -> true, or false when there isn't enough   card.topUp(1000)   card.set(80)
//   card.draw()    a picture that always shows the current balance. Ask for a new one each time you need it.
//   storyReader({ card, idle, after, fare, ok, onBeep })   a reader with the card beside it. See below.
//
// In a side quest, scenes.js already has one: s.balance(80), s.charge(), s.tapCard({ prompt, fare: 190 }), s.pay(680), s.out(190).
import { h } from './core.js';
import { draggable } from './card.js';
export const STORY_CARD = { id: 'story', name: 'Kotokoto', ja: 'コトコト' };
export const money = n => '¥' + n.toLocaleString('en');
// A storybook whose pages run off as railway track. Fixed markup only.
const BOOK = '<svg viewBox="0 0 96 56"><path d="M48 12C38 4 20 3 6 7v38c14-4 32-3 42 5 10-8 28-9 42-5V7C76 3 58 4 48 12z" fill="#FFFDF5" stroke="#2B1B2E" stroke-width="3" stroke-linejoin="round"/><path d="M48 12v38" stroke="#2B1B2E" stroke-width="3"/><path d="M14 16c9-2 18-1 26 3M14 25c9-2 18-1 26 3M14 34c9-2 18-1 26 3" fill="none" stroke="#9C7F8A" stroke-width="2.5" stroke-linecap="round"/><path d="M60 43L68 15M84 40L76 14" stroke="#2B1B2E" stroke-width="2.5" stroke-linecap="round"/><path d="M58 38l28-2M61 30l22-2M64 22l16-1" stroke="#2B1B2E" stroke-width="3" stroke-linecap="round"/></svg>';
export function storyCard({ yen = 1480 } = {}) {
  let balance = yen; const shown = new Set();
  const label = () => `Story card with ${balance.toLocaleString('en')} pretend yen on it`;
  const sync = () => { for (const r of shown) { const el = r.deref(); if (!el) { shown.delete(r); continue; } el.querySelector('.sc-yen').textContent = money(balance); el.setAttribute('aria-label', label()); } };
  return {
    get balance() { return balance; },
    set(n) { balance = Math.max(0, n); sync(); },
    topUp(n) { balance += n; sync(); return balance; },
    spend(n) { if (n > balance) return false; balance -= n; sync(); return true; },
    draw() {
      const pic = h('span.sc-book', { 'aria-hidden': 'true' }); pic.innerHTML = BOOK;
      const el = h('div.story-card', { role: 'img', 'aria-label': label() }, h('b.sc-name', h('span', { lang: 'ja' }, STORY_CARD.ja), h('small', STORY_CARD.name)), pic,
        h('span.sc-plate', h('small', { lang: 'ja' }, h('ruby', '残高', h('rt', 'ざんだか'))), h('strong.sc-yen', money(balance))), h('span.sc-mark', h('span', { lang: 'ja' }, 'ものがたりカード'), h('small', 'Story card')));
      shown.add(new WeakRef(el)); return el;
    },
  };
}
// A reader and the card. Drag the card across, press it, press Enter or Space on it, or call press() from a button of your own.
// idle and after are what the reader's screen says, as nodes or functions that make them. after is given true when the tap went through. fare comes off the card as it beeps.
// ok: false is a tap that doesn't go through. A fare the card can't cover doesn't either, so always offer a top-up after it.
// onBeep(ok) runs at the beep. done gives the same answer.
export function storyReader({ card, idle, after, fare = 0, ok = true, onBeep }) {
  const el = card.draw(), made = (x, v) => (typeof x === 'function' ? x(v) : x), line = h('span', { role: 'status' }, made(idle)), reader = h('div.reader', h('div.rd-screen', line), h('div.rd-pad', { 'aria-hidden': 'true' }, h('b', 'IC'))), box = h('div.storygate', el, reader);
  let busy = false, end; const done = new Promise(r => (end = r));
  const hit = held => {
    if (busy) return; busy = true; if (!held) box.classList.add('go');
    setTimeout(() => { const passed = ok && card.spend(fare); box.classList.add(passed ? 'passed' : 'refused'); line.replaceChildren(...[made(after, passed)].flat()); el.removeAttribute('tabindex'); onBeep?.(passed); end(passed); setTimeout(() => box.classList.remove('go'), 500); }, held ? 0 : 200);
  };
  draggable(el, reader, hit); el.classList.add('ready'); el.tabIndex = 0; el.setAttribute('role', 'button');
  el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hit(false); } });
  return { el: box, press: () => hit(false), done };
}
