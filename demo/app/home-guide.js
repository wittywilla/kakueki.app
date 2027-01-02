// Two pages that go with the house: real panels to press, and three kinds of home to compare. Nothing here costs points, and nothing is counted or kept.
import { h, fill, add, sayBtn } from './core.js';
import { plain } from './text.js';
import { PANELS, panelOf } from './panels.js';
import { HOMES, homeOf, DECODE } from './homes.js';
import { ruby, mixed } from './collect.js';
import { W, options } from './house-guide.js';
import { onlyJa } from './station-ja.js';
import { sfx } from './sound.js';

const head = (page, title, lead, again) => add(page, h('div.rm-head', h('div', h('a.rm-up', { href: '#/room' }, W('title', 'My Room')), h('h1', title)), options(again)), lead);
// On a phone the tabs are one long row, so bring the chosen one into it.
const reveal = nav => { requestAnimationFrame(() => { const on = nav.querySelector('[aria-current=page]'); if (on) nav.scrollLeft = on.offsetLeft - nav.offsetLeft - 16; }); return nav; };
const tabs = (label, list, on, base) => reveal(h('nav.cl-tabs.hm-tabs', { 'aria-label': label }, list.map(x => h('a.chip', { href: base + x.id, 'aria-current': x.id === on ? 'page' : null }, onlyJa() ? ruby(x.ja) : x.tab || x.name))));

// ---- panels ----
export function panelsPage(page, id) {
  const p = panelOf(id) || PANELS[0], ja = onlyJa(), again = () => { page.replaceChildren(); panelsPage(page, id); }; let n = p.from, status = p.idle, task = -1, step = 0, last = null;
  const screen = h('div.pn-screen', { role: 'status' }), info = h('div.pn-info'), card = h('section.rm-card', { 'aria-label': ja ? 'やってみましょう' : 'Things to try', tabindex: -1 }), said = h('p.pn-said', { role: 'status' });
  const show = () => fill(screen, ruby(status), p.unit && h('b', ` ${n}${p.unit}`));
  const about = k => fill(info, h('h2.cl-name', ruby(k.ja), sayBtn(plain(k.ja).replace(/[▲▼]/g, '').replace(/／/g, '、'), ja ? '聞く' : `Hear ${k.en} in Japanese`)), !ja && h('p.cl-en', k.en), h('p', ja ? ruby(k.easy) : mixed(k.note)));
  function press(k) {
    sfx(k.by || k.main ? 'machine-button' : 'tap'); if (k.by) n = Math.min(p.high, Math.max(p.low, n + k.by)); else status = k.screen; last = k.id; show(); about(k); for (const b of keys.children) b.classList.toggle('on', b.dataset.k === last);
    if (task < 0 || step < 0) return; const t = p.tasks[task]; if (k.id !== t.keys[step]) return void fill(said, ja ? [ruby('それは'), ' 「', ruby(k.ja), '」 ', ruby('です 。 別[べつ]の ボタンを 探[さが]しましょう 。')] : `That one's "${k.en}". Have another look.`);
    step++; if (step < t.keys.length) return void fill(said, ja ? ruby('いいですね 。 もう 一[ひと]つ あります 。') : t.keys.length - step > 1 ? 'Good. Keep going.' : 'Good. One more.'); step = -1; sfx('ding'); fill(said, ja ? ruby('できました 。') : 'That\'s it.'); acts();
  }
  const keys = h('div.pn-keys', { role: 'group', 'aria-label': ja ? 'ボタン' : 'Buttons' }, p.keys.map(k => h('button.pn-key', { type: 'button', 'data-k': k.id, class: 'pn-key' + (k.main ? ' main' : '') + (k.stop ? ' quit' : ''), onclick: () => press(k) }, ruby(k.ja)))), bar = h('div.rm-bar');
  function acts(focus) {
    const end = task === p.tasks.length - 1; fill(bar, task < 0 ? h('button.btn.main', { type: 'button', onclick: () => go(0) }, W('task', 'Give me something to do')) : [step < 0 ? h('button.btn.main', { type: 'button', onclick: () => (end ? go(-1) : go(task + 1)) }, end ? W('finish', 'Finish') : W('next', 'Next')) : h('button.btn', { type: 'button', onclick: () => { const k = p.keys.find(k => k.id === p.tasks[task].keys[step]), b = keys.querySelector(`[data-k="${k.id}"]`); b.focus(); fill(said, ja ? [ruby('「'), ruby(k.ja), ruby('」を 押[お]します 。')] : ['Press ', ruby(k.ja), '.']); } }, W('show', 'Show me')), !(end && step < 0) && h('button.btn.quiet', { type: 'button', onclick: () => go(-1) }, W('stop', 'Stop'))]); if (focus) bar.firstChild.focus({ preventScroll: true });
  }
  function go(i) { task = i; step = 0; fill(said); n = p.from; status = i < 0 ? p.idle : i > 0 && p.id === 'washer' && p.tasks[i].keys[0] === 'start' ? p.keys.find(k => k.id === 'start').screen : p.idle; show(); for (const b of keys.children) b.classList.remove('on'); if (i < 0) fill(ask, ja ? ruby('ボタンを 押[お]して みましょう 。 何[なに]も こわれません 。') : 'Press anything you like. Nothing breaks.'); else fill(ask, h('span.rm-count', `${i + 1} / ${p.tasks.length} `), ja ? ruby(p.tasks[i].ja) : p.tasks[i].ask); acts(true); }
  const ask = h('p.pn-ask'); head(page, W('panels', 'Buttons and what they say'), h('p.cl-lead', ja ? ruby('会社[かいしゃ]に よって 、 ボタンの 場所[ばしょ]や 名前[なまえ]は 少[すこ]し 違[ちが]います 。') : 'Makers arrange them differently and change a word here and there, but these are the ones you\'ll meet again and again.'), again);
  fill(card, ask, said, bar); add(page, tabs(ja ? 'ボタン' : 'Panels', PANELS, p.id, '#/room/panels/'), h('p', ja ? ruby(p.easy) : p.about), h('div.pn', h('div.pn-box', screen, keys), h('div', card, info))); show(); task = -1; fill(ask, ja ? ruby('ボタンを 押[お]して みましょう 。 何[なに]も こわれません 。') : 'Press anything you like. Nothing breaks.'); acts();
  add(page, h('p', h('a', { href: '#/room/' + (p.room === 'tatami' ? '' : p.room) }, ja ? ruby('部屋[へや]で 見[み]る') : 'See where it is in the house')));
}

// ---- three homes ----
const NS = 'http://www.w3.org/2000/svg', s = (t, a, ...k) => { const el = document.createElementNS(NS, t); for (const [n, v] of Object.entries(a)) el.setAttribute(n, v); el.append(...k); return el; };
function plan(p, home) {
  return h('figure.hm-plan', s('svg', { viewBox: `0 0 ${p.w} ${p.h}`, class: 'rm-plan', role: 'img', 'aria-label': `${onlyJa() ? '間取り' : 'Floor plan'}: ${home.size}` }, ...p.rooms.flatMap(([t, k, x, y, w, d, kind]) => { const size = Math.min(14, (w - 6) / t.length), narrow = w < 50 && d > w, mid = x + w / 2, cy = y + d / 2; // a narrow room has its name written downwards
    return [s('rect', { x, y, width: w, height: d, class: 'hm-' + kind }), ...(narrow ? [...t].map((ch, i) => s('text', { x: mid, y: cy - t.length * 7 + 12 + i * 15, class: 'hm-t', style: 'font-size:13px' }, ch === 'ー' ? '｜' : ch)) : [s('text', { x: mid, y: cy + (k ? 9 : 5), class: 'hm-t', style: `font-size:${size}px` }, t), ...(k ? [s('text', { x: mid, y: cy - 7, class: 'kana' }, k)] : [])])]; })), p.name && h('figcaption', onlyJa() ? ruby(p.name) : [ruby(p.name), ` ${p.en}`]));
}
export async function homesPage(page, id) {
  const home = homeOf(id) || HOMES[0], ja = onlyJa(), again = () => { page.replaceChildren(); homesPage(page, id); };
  head(page, W('homes', 'Kinds of home'), h('p.cl-lead', ja ? ruby('家[いえ]は 一[ひと]つ 一[ひと]つ 違[ちが]います 。 三[みっ]つ 見[み]て みましょう 。') : 'No two homes are the same. Here are three you\'re likely to live in, stay in or visit.'), again);
  const items = h('div.hm-items'); add(page, tabs(ja ? '家' : 'Homes', HOMES, home.id, '#/room/homes/'),
    h('section.hm', h('h2', ja ? ruby(home.ja) : [home.name, ' ', h('span.muted', ruby(home.ja))], h('span.hm-size', home.size)), h('p', ja ? ruby(home.whereJa) : home.where), h('div.hm-plans', home.plans.map(p => plan(p, home))), h('p', ja ? ruby(home.easy) : mixed(home.about)), h('dl.hm-facts', home.facts.map(([t, tj, x, xj]) => h('div', h('dt', ja ? ruby(tj) : t), h('dd', ja ? ruby(xj) : x)))), items),
    h('details.rm-here', h('summary', ja ? ruby('部屋[へや]を 探[さが]す 時[とき]の 言葉[ことば]') : 'How homes are advertised'), h('dl.hm-facts', DECODE.map(([k, r, en]) => h('div', h('dt', ruby(k)), h('dd', ja ? (r ? ruby(r) : en.startsWith('Room') ? ruby('部屋[へや]の 大[おお]きさ') : ruby('駅[えき]から 歩[ある]いて 五分[ごふん]')) : [r && [ruby(r), '. '], en])))), h('p.muted', ja ? ruby('駅[えき]から 歩[ある]く 時間[じかん]は 、 一分[いっぷん] 八十[はちじゅう]メートルです 。') : 'Walking times count 80 meters as a minute, with no allowance for hills or red lights.')));
  let art = {}; try { art = (await import('./homes-art.js')).default; } catch {} if (!page.isConnected) return;
  fill(items, home.items.map(x => { const pic = h('span.hm-pic', { 'aria-hidden': 'true' }); if (art[x.id]) pic.innerHTML = `<svg viewBox="0 0 320 200" stroke-linecap="round">${art[x.id]}</svg>`; // only ever our own drawings
    return h('article.hm-item', pic, h('h3.cl-name', ruby(x.ja), sayBtn(plain(x.ja), ja ? '聞く' : `Hear ${x.name} in Japanese`)), !ja && h('p.cl-en', x.name), h('p', ja ? ruby(x.easy) : mixed(x.note)), h('div.example', h('p', ruby(x.ex[0])), !ja && h('p.muted', x.ex[1]), sayBtn(plain(x.ex[0]), ja ? '文を 聞く' : 'Play the sentence'))); }));
}
