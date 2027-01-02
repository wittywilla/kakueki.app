// One picture for anything in the collection, whatever kind of thing it is.
import { h, S } from './core.js';
import { mike } from './mascot.js';
import { icCard, mini } from './card.js';
import { gatePic, beepPic, charmPic } from './card-more.js';
import { stationArt } from './station-goods.js';
import { picture } from './room-scene.js';
export const WEAR = ['hat', 'outfit', 'glasses', 'neck', 'bag'];
const html = (cls, s) => { const el = h('span.' + cls, { 'aria-hidden': 'true' }); el.innerHTML = s; return el; }; // only ever our own drawings
export function goodPic(x, cls = 'rm-pic', big = false) {
  if (WEAR.includes(x.type)) return h('span.' + cls, { 'aria-hidden': 'true' }, mike(x.type === 'outfit' || x.type === 'bag' ? 'wave' : 'happy', big ? 170 : 96, { hat: 'bare-hat', [x.type]: x.id }));
  if (x.type === 'design') return h('span.' + cls + '.pic-card', { 'aria-hidden': 'true' }, big ? icCard(x.id) : mini(x.id));
  if (x.type === 'charm' && !big) return html(cls, charmPic(x.id));
  if (x.type === 'case' || x.type === 'charm') return h('span.' + cls + '.pic-card', { 'aria-hidden': 'true' }, big ? icCard(undefined, undefined, 'happy', { ...S.settings, [x.type]: x.id }) : mini(S.settings.design || 'sky', { [x.type]: x.id }));
  if (x.type === 'beep') return html(cls, beepPic); if (x.type === 'gate') return html(cls, gatePic(x.id)); if (x.type === 'station') return html(cls, stationArt(x.id)?.svg || ''); return picture(x.id, cls);
}
