// Japanese only, and Japanese questions. Every quest with levels uses this, whether its Japanese sits beside the English, { en, ja }, or in a list of its own.
// The choice is kept on this device, and other activities use the same one. Facts about safety and rules stay in the learner's own language whatever they choose.
import { h, jp } from './core.js';
import { sp } from './abroad-kit.js';
import { plain } from './text.js';
import UI from './abroad-ja-ui.js';
const KEY = 'kk-only-ja';
export const onlyJa = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } };
export const setOnly = on => { try { localStorage.setItem(KEY, on ? '1' : '0'); } catch {} };
// Lines are written as "English|Japanese".
export const readTable = text => text.trim().split('\n').filter(Boolean).map(l => { const i = l.indexOf('|'); return [l.slice(0, i), sp(l.slice(i + 1))]; });
// The quest player's own words are always here. The lines for visiting and living in Japan are only fetched when they're needed.
export const PARTS = ['ui', 'help', 'visit', 'life', 'settle', 'trip'], table = new Map(readTable(UI)); let all = false;
export async function loadJa() { if (!all) { for (const m of await Promise.all(PARTS.slice(1).map(p => import(`./abroad-ja-${p}.js`)))) for (const [en, ja] of readTable(m.default)) table.set(en, ja); all = true; } return table; }
// What something says in Japanese, if it's been written, and what it says in English. Anything else, such as a drawing, is given back as it is.
export const japanese = x => (typeof x === 'string' ? table.get(x) : x?.ja), english = x => x?.en ?? x;
export const plainJa = (on, x) => { const ja = on && japanese(x); return ja ? plain(ja) : english(x); };
// A short label: the Japanese with its readings, or the English when Japanese only is off.
export const inJa = on => x => { const ja = on && japanese(x); return ja ? jp(ja) : english(x); };
// Everything a quest says for itself. now() gives { ja: Japanese only, hard: N3 and up, en: the English button is on }, and J draws Japanese with words to tap.
export function wording(now, J) {
  const T = x => inJa(now().ja)(x); // labels and buttons
  const read = x => { const ja = now().ja && japanese(x); return ja ? J(ja) : english(x); }; // explanations
  const both = (x, draw, keep) => { const { ja, hard, en } = now(), line = !ja && hard && japanese(x); return line && [h('span', draw(line)), h(keep ? 'small.tr.keep.help' : 'small.tr', { hidden: !en }, english(x))]; };
  const ask = x => both(x, J) || read(x); // questions: in Japanese from N3 up, and the English button helps
  const answer = x => both(x, t => jp(t), true) || T(x); // answers: the same, and the English always shows once you've chosen
  return { T, read, ask, answer };
}
export const onlySwitch = (on, flip) => h('button.onlyja', { type: 'button', role: 'switch', 'aria-checked': String(on), onclick: flip }, h('i', { 'aria-hidden': 'true' }), h('span', h('b', { lang: 'ja' }, '日本語だけ'), h('small', 'Japanese only')));
// Which topics are ready: a topic is only offered in Japanese when every line of it is.
export const READY = ['v-emergency', 'v-disaster', 'v-understand', 'v-hotel', 'v-food', 'v-shopping', 'v-clinic', 'v-work', 'v-contract', 'v-atwork', 'v-rights', 'v-fairness', 'v-lgbtq', 'v-talk', 'v-school', 'v-babies', 'v-licence', 'v-pets', 'v-leaving', 'v-home', 'v-cityhall', 'v-bank', 'v-phone', 'v-movein', 'v-neighbours', 'v-status', 'v-mynumber', 'v-insurance', 'v-tax', 'v-seals', 'v-arrival', 'v-inn', 'v-money', 'v-online', 'v-luggage', 'v-lost', 'v-sights', 'v-manners', 'v-weather', 'v-access', 'v-kids'];
