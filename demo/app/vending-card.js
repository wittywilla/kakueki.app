// What people in the vending stories pay with. The transit card is the shared story card (client/story-card.js): pretend yen, never anybody's points, and it can't be unlocked or bought.
// The other cards and the phones are only drawn here. They have no balance to run out, and no real card or app looks like them.
import { h } from './core.js';
import { storyCard as kotokoto } from './story-card.js';
export const storyCard = (yen = 1000) => kotokoto({ yen });
// kind: one of ITEMS in vending-machine.js. A transit card is a story card of its own.
export const payItem = (kind, yen = 1000) => (kind === 'ic' ? Object.defineProperty(storyCard(yen), 'kind', { value: 'ic' }) : { kind, balance: Infinity });
const DARK = '#26343B', r = (x, y, w, hh, f, rx = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="${rx}" fill="${f}" ${more}/>`, line = (d, w = 2.5, s = DARK) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const waves = (x, y) => line([0, 5, 10].map(a => `M${x + a} ${y - 3 - a * .6}q${3 + a * .3} ${3 + a * .6} 0 ${6 + a * 1.2}`).join(''), 2.4), plastic = (f, band, more) => r(2, 8, 80, 50, f, 6, `stroke="${DARK}" stroke-width="2.4"`) + r(2, 46, 80, 7, band) + more;
const chip = r(12, 24, 15, 12, '#D8B34A', 2, `stroke="${DARK}" stroke-width="1.4"`) + line('M12 30h15M19.500 24v12', 1.2), phone = (f, more) => r(24, 2, 36, 62, f, 6, `stroke="${DARK}" stroke-width="2.4"`) + r(28, 9, 28, 46, '#FFFDF5', 2) + more;
const code = [[32, 14], [44, 14], [32, 26]].map(([x, y]) => r(x, y, 8, 8, DARK) + r(x + 2, y + 2, 4, 4, '#FFFDF5')).join('') + [[44, 26], [48, 30], [44, 32], [50, 25], [42, 23], [35, 37], [41, 36], [48, 37]].map(([x, y]) => r(x, y, 3, 3, DARK)).join('');
const ART = {
  emoney: () => plastic('#9CC4E4', '#1F5F9E', `<circle cx="28" cy="28" r="12" fill="#FFFDF5" stroke="${DARK}" stroke-width="2"/>` + line('M23 21l5 7l5-7M28 28v8M23.500 29.500h9', 2.2) + waves(50, 28)), credit: () => plastic('#F2D3A0', '#B9762A', chip + waves(54, 30)), plain: () => plastic('#D5DADC', '#6B7A80', chip),
  qr: () => phone('#8A5A10', code), app: () => phone('#8A3F78', r(36, 20, 12, 22, '#E0755A', 2, `stroke="${DARK}" stroke-width="1.8"`) + line('M36 27h12', 1.6)), abroad: () => phone('#5B6C74', `<circle cx="42" cy="31" r="10" fill="#9CC4E4" stroke="${DARK}" stroke-width="1.8"/>` + line('M32 31h20M42 21q-8 10 0 20M42 21q8 10 0 20', 1.5)),
};
// A small picture for a purse button, or for what you have. It's only for the eyes: the button or the list says what it is.
export function itemPic(x) { if (x.draw) { const el = x.draw(); if (localStorage.getItem('kk-only-ja') === '1') el.querySelectorAll('small:not([lang])').forEach(e => e.remove()); return h('div.vmitem.vmstory', { 'aria-hidden': 'true' }, el); } const d = h('div.vmitem', { 'aria-hidden': 'true' }); d.innerHTML = `<svg viewBox="0 0 84 66">${ART[x.kind]()}</svg>`; return d; }
