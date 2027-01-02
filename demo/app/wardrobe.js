// Mike's wardrobe: try anything on, whether it's been bought or not, and wear what's yours. Whatever Mike wears here, Mike wears everywhere.
import { h, add, fill, S, sayBtn } from './core.js';
import { mike } from './mascot.js';
import { SHOP } from './shop.js';
import { buy, costLine, owns, ruby, mixed, said, J } from './collect.js';
import { goodPic } from './good-pic.js';
import { onlyJa } from './station-ja.js';
const TABS = [['hat', 'Hats'], ['outfit', 'Clothes'], ['glasses', 'Glasses'], ['neck', 'Around the neck'], ['bag', 'Bags']], POSES = ['happy', 'wave', 'conductor', 'cheer', 'yum', 'proud', 'think', 'love', 'sing', 'surprised', 'excited', 'sleepy'];
export function wardrobePage(page, part) {
  page.classList.add('wardrobe'); let open = matchMedia('(min-width:900px)').matches, tab = TABS.some(t => t[0] === part) ? part : 'hat', pose = 0, trying = null; const first = { hat: 'cap' }, on = t => S.settings[t] || first[t] || 'bare-' + t;
  const look = h('div.wr-mike'), info = h('div.wr-info', { role: 'status' }), about = h('div'), tabs = h('div.cl-tabs', { role: 'group', 'aria-label': 'Kinds of clothes' }), grid = h('div.cl-grid');
  add(page, h('a.backlink', { href: '#/room' }, J('back', 'My Room')), h('h1', J('wear', 'Mike\'s wardrobe')), h('div.wr', h('div.wr-stand', look, info, about), h('div', tabs, grid)));
  const show = () => fill(look, mike(POSES[pose], 220, { ...S.settings, ...(trying && { [trying.type]: trying.id }) }), h('button.btn.quiet', { type: 'button', onclick: () => { pose = (pose + 1) % POSES.length; show(); look.querySelector('button').focus({ preventScroll: true }); } }, J('pose', 'Another pose')));
  const tell = () => {
    const x = trying || SHOP.find(s => s.id === on(tab)), mine = owns(x.id), need = (x.price || 0) - S.data.wallet.points;
    fill(info, x.ja ? [h('h2.cl-name', ruby(x.ja), sayBtn(said(x.ja), `Hear ${x.name} in Japanese`)), !onlyJa() && h('p.cl-en', x.name)] : h('h2.cl-name', J('bare', x.name)),
      !mine && (x.price > 0 ? (need > 0 ? h('p.look', onlyJa() ? J('need', '', { n: need.toLocaleString('en') }) : `Trying it on. It's ${x.price.toLocaleString('en')} pt, and you need ${need.toLocaleString('en')} more.`) : h('button.btn.main.wide', { type: 'button', 'data-lock-hint': 'spend', onclick: async e => { e.currentTarget.disabled = true; await buy(x); if (owns(x.id)) trying = null; draw(x.id); } }, J('buy', `Get it for ${x.price.toLocaleString('en')} pt`, { n: x.price.toLocaleString('en') }))) : h('p.look', !onlyJa() && 'Trying it on. ', costLine(x), onlyJa() ? '。' : '.')));
    fill(about, x.ja && h('details.wr-about', { open, ontoggle: e => { open = e.currentTarget.open; } }, h('summary', J('about', 'About it')), !onlyJa() && h('p', mixed(x.note)), x.ex && h('div.example', h('p', ruby(x.ex[0])), !onlyJa() && h('p.muted', x.ex[1]), sayBtn(said(x.ex[0]), 'Play the sentence'))));
  };
  async function pick(x) { if (owns(x.id)) { trying = null; const was = S.settings; S.settings = { ...was, [x.type]: x.id }; draw(x.id); if (!await buy(x)) { S.settings = was; draw(x.id); } } else { trying = x; draw(x.id); } }
  function draw(focus) {
    fill(tabs, TABS.map(([k, t]) => h('button.chip', { type: 'button', 'data-tab': k, 'aria-pressed': String(k === tab), onclick: () => { tab = k; trying = null; draw(); tabs.querySelector(`[data-tab="${k}"]`).focus({ preventScroll: true }); } }, J(k, t))));
    fill(grid, SHOP.filter(x => x.type === tab).map(x => { const mine = owns(x.id), now = on(tab) === x.id; return h('button.cl-tile', { type: 'button', 'data-id': x.id, class: 'cl-tile' + (mine ? ' mine' : ''), 'aria-pressed': String(trying ? trying.id === x.id : now), onclick: () => pick(x) }, goodPic(x, 'cl-slot'), h('strong', x.ja ? ruby(x.ja) : J('bare', x.name)), x.ja && !onlyJa() && h('span', x.name), h('small', now ? J('wearing', 'Wearing it') : mine ? J('put', 'Wear it') : costLine(x))); }));
    show(); tell(); if (focus) grid.querySelector(`[data-id="${focus}"]`)?.focus({ preventScroll: true });
  }
  draw();
}
