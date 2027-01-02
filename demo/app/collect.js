// The collection: everything there is, what someone has, and what the rest costs or how it's earned. Also the card for one thing, with its word, its story and something to do with it.
import { h, add, fill, S, api, toast, sheet, speak, sayBtn } from './core.js';
import { segments, plain } from './text.js';
import { SHOP, EARN, WORN } from './shop.js';
import { thingOf, GROUPS, THEMES } from './things.js';
import { howEarned, reached, LOOKS } from './room-rules.js';
import { loadArt, seasonNow } from './room-scene.js';
import { goodPic, WEAR } from './good-pic.js';
import { beep } from './card-more.js';
import { FX, sfx } from './sound.js';
import { onlyJa } from './station-ja.js';
import { SHELF } from './house-ja.js';
import { syncPill } from './card.js';

export const owns = id => { const x = thingOf(id) || SHOP.find(s => s.id === id); return !!x && (x.price === 0 || S.data.wallet.owned.includes(id)); };
const FIRST = { hat: 'cap', design: 'sky', beep: 'beep-pi' };
let tally = null; export const fresh = new Set();
// Works out what's been earned. Offline it simply waits for the next time.
export async function gifts() { try { const r = await api('gifts', {}); S.data.wallet = r.wallet; tally = r.tally; r.fresh.forEach(id => fresh.add(id)); return r.fresh; } catch { return []; } }
// Names and sentences always show their readings here: they're what the page is for.
export const ruby = src => h('span', { lang: 'ja' }, src.replace(/ +(?=[。、！？」）])/g, '').split(' ').map(w => h('span.nb', segments(w).map(s => (s.r ? h('ruby', s.t, h('rt', s.r)) : s.t)))));
// English with Japanese in it: every kanji keeps its reading.
export const mixed = src => h('span', segments(src).map(s => (s.r ? h('ruby', { lang: 'ja' }, s.t, h('rt', s.r)) : s.t)));
const said = src => plain(src), goodOf = id => thingOf(id) || SHOP.find(s => s.id === id);
const short = n => n.toLocaleString('en');
// The page's own words: English, or Japanese with readings when that's all someone wants.
export const J = (key, en, o = {}) => (onlyJa() && SHELF[key] ? ruby(SHELF[key].replace(/\{(\w+)\}/g, (_, k) => o[k])) : en);

export function costLine(x) {
  if (owns(x.id)) return J('got', 'Yours'); if (onlyJa() && (x.days || x.earn)) return J('study'); if (x.days) return `A gift for ${x.days} days of study`; if (!x.earn) return `${short(x.price)} pt`;
  const n = x.earn.n || 1, at = tally ? reached(x.earn, tally) : 0; return h('span', howEarned(x.earn), n > 1 && tally && h('span.cl-bar', { role: 'img', 'aria-label': `${short(at)} of ${short(n)}` }, h('i', { style: `width:${100 * at / n}%` })));
}
let buying = false;
// One press buys once, however fast someone taps. The server makes sure of it too.
export async function buy(x) {
  if (buying) return false; buying = true; const had = owns(x.id);
  try { const r = await api('buy', { id: x.id }); S.data.wallet = r.wallet; S.settings = r.settings; syncPill(); if (!had) toast(`${x.name} is yours!`); return true; }
  catch (e) { toast(e.status ? e.message : had || x.price === 0 ? 'You need to be online to change that. Try again once you\'re connected.' : 'You need to be online to use the shop. Try again once you\'re connected.'); return false; } finally { buying = false; }
}
// Everything about one thing. acts: more buttons for where it was opened from, as functions that get close().
// Whether there's a real sound to hear: the thing makes one in real life, and this version has it.
const LOUD = ['furin', 'tetsubin', 'koto', 'shamisen', 'shakuhachi', 'geta', 'kurodenwa', 'hashiradokei', 'shishiodoshi', 'mushikago', 'taiko', 'kisha', 'fumikiri', 'ekitokei', 'hasshaberu', 'orugoru', 'charm-suzu'];
export const hears = x => !!x.sound && !!FX[x.sound] && (!thingOf(x.id) && !SHOP.some(s => s.id === x.id) || LOUD.includes(x.id));
export function thingSheet(x, { acts = [], after } = {}) {
  let close, en = !onlyJa(); const box = h('div.cl-one');
  const draw = () => {
    const mine = owns(x.id), need = (x.price || 0) - S.data.wallet.points, pic = goodPic(x, 'cl-big', true), wear = mine && WORN.includes(x.type), on = wear && (S.settings[x.type] || FIRST[x.type]) === x.id, use = LOOKS.includes(x.type) && mine;
    fill(box, pic, h('h2.cl-name', ruby(x.ja), sayBtn(said(x.ja), `Hear ${x.name} in Japanese`)), en && h('p.cl-en', x.name, x.rare && h('span.cl-rare', 'Rare')), en && h('p', mixed(x.note)), x.ex && h('div.example', h('p', ruby(x.ex[0])), en && h('p.muted', x.ex[1]), sayBtn(said(x.ex[0]), 'Play the sentence')),
      h('div.cl-acts', x.type === 'beep' && h('button.btn.wide', { type: 'button', onclick: () => beep(x.id) }, J('hear', 'Hear it')), wear && (on ? h('p.look', WEAR.includes(x.type) ? J('wearing', 'Mike\'s wearing it.') : J('using', 'In use.')) : h('button.btn.main.wide', { type: 'button', onclick: async e => { e.currentTarget.disabled = true; await buy(x); draw(); box.querySelector('.btn')?.focus(); after?.(x); } }, WEAR.includes(x.type) ? J('put', 'Put it on Mike') : J('use', 'Use this'))), use && h('a.btn.main.wide', { href: '#/room', onclick: () => close() }, J('choose', 'Choose it in My Room')), !en && h('button.btn.wide', { type: 'button', onclick: () => { en = true; draw(); box.querySelector('.btn')?.focus(); } }, ruby('英語[えいご]で 見[み]る')), hears(x) && x.type !== 'beep' && mine && h('button.btn.wide', { type: 'button', onclick: () => { sfx(x.sound); pic.classList.remove('ring'); void pic.offsetWidth; pic.classList.add('ring'); } }, onlyJa() ? ruby('音[おと]を 聞[き]く') : 'Hear what it sounds like'), acts.map(f => f(() => close(), mine)),
        mine ? null : x.price > 0 ? (need > 0 ? h('p.look', onlyJa() ? J('need', '', { n: short(need) }) : `${short(x.price)} pt. You need ${short(need)} more, which is about ${short(Math.ceil(need / EARN.answer))} answers. It'll always be here.`) : [h('p.look', J('have', `You have ${short(S.data.wallet.points)} points.`, { n: short(S.data.wallet.points) })), h('button.btn.main.wide', { type: 'button', 'data-lock-hint': 'spend', onclick: async e => { e.currentTarget.disabled = true; await buy(x); draw(); box.querySelector('.btn')?.focus(); after?.(x); } }, J('buy', `Get it for ${short(x.price)} pt`, { n: short(x.price) }))]) : h('p.look', costLine(x), onlyJa() ? '。' : '. There\'s no time limit.')));
  };
  loadArt(thingOf(x.id)?.w ? [x.id] : []).catch(() => {}).then(() => { draw(); close = sheet(x.name, box); fresh.delete(x.id); }); return box;
}

// ---- the page ----
const VIEWS = [['all', 'Everything'], ['reach', 'In reach'], ['mine', 'Yours']];
let show = 'all';
export async function collectPage(page, part) {
  page.classList.add('collect'); add(page, h('a.backlink', { href: '#/room' }, J('back', 'My Room')), h('h1', J('title', 'Collection'))); const lead = h('p.cl-lead'), tabs = h('div.cl-tabs', { role: 'group', 'aria-label': 'Show' }), jump = h('nav.cl-jump', { 'aria-label': 'Sections' }), out = h('div.cl-out'); add(page, lead, tabs, jump, out);
  const got = gifts(), all = SHOP.filter(x => x.ja), now = seasonNow(), sections = [{ id: 'season', name: { spring: 'Good for spring', summer: 'Good for summer', autumn: 'Good for autumn', winter: 'Good for winter' }[now], word: 'season-' + now, about: 'They suit the season outside, and you can get them all year.', has: x => x.season === now }, ...THEMES.map(t => ({ ...t, has: x => x.type === 'room' && x.theme === t.id })), ...GROUPS.map(g => ({ ...g, has: x => g.types.includes(x.type) }))];
  const wants = x => show === 'all' || (show === 'mine' ? owns(x.id) : !owns(x.id) && x.price > 0 && x.price <= S.data.wallet.points);
  const tile = x => { const mine = owns(x.id), slot = h('span.cl-slot'), b = h('button.cl-tile', { type: 'button', 'data-id': x.id, class: 'cl-tile' + (mine ? ' mine' : ''), onclick: () => thingSheet(x, { after: () => draw(x.id) }) }, slot, h('strong', ruby(x.ja)), !onlyJa() && h('span', x.name), h('small', costLine(x)), fresh.has(x.id) && h('span.cl-new', J('fresh', 'New')), x.rare && h('span.cl-rare', 'Rare')); b.pic = slot; return b; };
  // Pictures are fetched a section at a time, as each one comes near.
  const eye = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach(({ target: el }) => { eye.unobserve(el); const tiles = [...el.querySelectorAll('.cl-tile')]; loadArt(tiles.map(t => t.dataset.id).filter(id => thingOf(id)?.w)).then(() => tiles.forEach(t => fill(t.pic, goodPic(goodOf(t.dataset.id), 'cl-in')))).catch(() => {}); }), { rootMargin: '500px' });
  function draw(focus) {
    const n = all.filter(x => owns(x.id)).length; fill(lead, onlyJa() ? [J('count', '', { n, of: all.length }), ' ', h('a', { href: '#/room/wear' }, J('wear'))] : [`You have ${n} of ${all.length} things. They're all earned by studying, and nothing here ever runs out or goes away. `, h('a', { href: '#/room/wear' }, 'Mike\'s wardrobe'), ' is the place to try clothes on.']); fill(tabs, VIEWS.map(([k, t]) => h('button.chip', { type: 'button', 'aria-pressed': String(k === show), onclick: () => { show = k; draw(); } }, J(k, t))));
    const secs = sections.map(s => ({ ...s, list: all.filter(x => s.has(x) && wants(x)) })).filter(s => s.list.length); fill(jump, secs.map(s => h('a', { href: '#/room/things/' + s.id, onclick: e => { e.preventDefault(); const el = document.getElementById('cl-' + s.id); el.scrollIntoView({ block: 'start' }); el.querySelector('h2').focus({ preventScroll: true }); } }, J(s.word || s.id, s.name))));
    eye.disconnect(); fill(out, secs.length ? secs.map(s => { const have = all.filter(x => s.has(x)), el = h('section', { id: 'cl-' + s.id }, h('h2', { tabindex: -1 }, J(s.word || s.id, s.name), h('small', ` ${have.filter(x => owns(x.id)).length}${onlyJa() ? '／' : ' of '}${have.length}`)), s.about && !onlyJa() && h('p.muted', s.about), h('div.cl-grid', s.list.map(tile))); eye.observe(el); return el; }) : h('p.nothing', onlyJa() ? J('none') : show === 'mine' ? 'Nothing yet.' : 'Nothing in reach just now. A lesson or two will change that.'));
    if (focus) out.querySelector(`[data-id="${focus}"]`)?.focus({ preventScroll: true });
  }
  draw(); await got; if (!page.isConnected) return; draw(); if (part) document.getElementById('cl-' + part)?.scrollIntoView({ block: 'start' });
}
export { said };
