// The conductor's announcements: a jingle and the name of the next stop, and now and then a line made of words you know.
import { h, S, jp, speak, muted, sayBtn, known, card, pick } from './core.js';
import { sfx, effectsOn } from './sound.js';
import { LINES_ON_BOARD, nextStopText } from './announce.js';
import { plain } from './text.js';
let sign = null, timer = 0;
// Called as the train leaves for the next stop. Written out too, so nothing is missed with the sound off.
export function nextStop(st) {
  sign?.remove(); clearTimeout(timer); const text = nextStopText(st.jp); sign = h('div.calling', { role: 'status' }, h('span', { lang: 'ja' }, text), h('small', `Next stop: ${st.name}`)); document.body.append(sign); const me = sign;
  sfx('jingle'); if (!muted()) setTimeout(() => me.isConnected && speak(text), effectsOn() ? 2300 : 200); timer = setTimeout(() => { me.remove(); }, 7500);
  setTimeout(() => addEventListener('hashchange', () => { me.remove(); }, { once: true }), 600); // moving on again puts the sign away
}
// One line for the end of a lesson, using only words this person has met.
export function onBoard() {
  const met = w => { const i = S.byWord.get(w); return i && (card(i.id) || known(i.id)); }, [src, en] = pick(LINES_ON_BOARD.filter(l => l[2].every(met)));
  return h('div.onboard', h('p', jp(src), h('small', en)), sayBtn(plain(src), 'Play the announcement'));
}
