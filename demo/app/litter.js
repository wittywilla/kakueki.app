// Plays the stories in psa-sets.js. You decide, something happens, and then it's explained. After that you can put it right, or go back and choose again.
// Endings are only ever added. Nothing here takes away points, streaks, stamps or progress, and nobody is told off.
import { h, fill, S, jp, speak, sayBtn, shuffle, unsaved, dayId, send } from './core.js';
import { arena } from './games.js';
import { plain } from './text.js';
import { mike } from './mascot.js';
import { sfx } from './sound.js';
import { stampPic } from './scenes.js';
import { howEarned } from './stamps.js';
import { STORIES, WHO } from './psa-sets.js';
import { scene } from './psa-pictures.js';
import { shown } from './psa-topics.js';
import { storyCard, storyReader, money } from './story-card.js';
import { onlyJa, tongue, mixed, picker, factCard, advice, art, easyAt, voiceOf } from './psa-kit.js';

const PAY = { card: ['This is a story card with pretend yen on it. Your points stay as they are.', 'お話[はなし]の カードです 。 本当[ほんとう]の お金[かね]や ポイントは 使[つか]いません 。'], touch: ['Touch here', 'ここに タッチ'], left: ['Balance', '残高[ざんだか]'] };
export function playStory(id) {
  const q = STORIES.find(x => x.id === id); if (!q || !shown(q)) return void (location.hash = '#/psa');
  let k = tongue(), g;
  const open = () => { g?.quit(); k = tongue(); g = arena(k.ja ? plain(q.title) : q.en, '#/psa'); g.stage.classList.add('sceneplay'); fill(g.stage, root); g.stage.parentNode.querySelector('.score').replaceWith(h('div.row.tools', k.flip(() => panel))); };
  const pic = h('div.ltpic'), panel = h('div.panel.talkbox.ltsay'), root = h('div.scene.lt', pic, panel);
  // Steps simply never finish once someone has left.
  const live = v => (g.live ? v : new Promise(() => {})), draw = key => { if (pic.dataset.at !== key) { pic.dataset.at = key; fill(pic, art('ltart', scene(q, key))); } };
  const show = (...kids) => { root.classList.remove('why'); fill(panel, ...kids); panel.scrollTop = 0; scrollTo(0, 0); panel.querySelector('h2')?.focus({ preventScroll: true }); };
  const press = (...list) => new Promise(ok => fill(g.foot, h('div.ltfoot', list.map(([v, key, main]) => h('button.btn.wide' + (main ? '.main' : ''), { onclick: () => ok(v) }, k.t(key)))))).then(live);
  const say = ([who, src, en]) => h('div.pnline', h('div', h('p.who', k.t(WHO[who], { tap: false })), h('p.sentence', k.J(src)), k.tr(en)), sayBtn(plain(src), k.ja ? '聞く' : 'Play audio', () => ({ role: voiceOf(who) })));
  async function talk(lines) { for (const [i, l] of lines.entries()) { show(h('h2.vh', { tabindex: -1 }, k.t(WHO[l[0]], { tap: false })), l[0] === 'ミケ' ? h('div.lthead', h('div.ltmike', mike(i ? 'think' : 'happy', 64)), say(l)) : say(l)); speak(plain(l[1]), { role: voiceOf(l[0]) }); await press([1, 'next', true]); } }
  const pickOf = o => (easyAt(k.lv) ? o.say : o.full || o.say);

  async function ask(n) {
    const o = await new Promise(ok => { show(h('div.lthead', h('div.ltmike', mike('think', 64)), h('div', h('h2', { tabindex: -1 }, k.t(n.ask)))), h('div.opts', shuffle(n.options).map(o => h('button.opt', { type: 'button', onclick: () => ok(o) }, h('span', k.J(pickOf(o)[0], { tap: false }), k.tr(pickOf(o)[1])))))); fill(g.foot); });
    sfx('tap'); return live(o.to);
  }
  // Paying for something with the story card: pretend yen, which start afresh each time and have nothing to do with points.
  async function pay({ yen, sound }) {
    const card = storyCard(), { card: what, touch, left } = PAY, line = (x, n = '') => h('span', k.ja ? k.J(x[1], { tap: false }) : mixed(x[0]), n), r = storyReader({ card, idle: () => line(touch), after: () => line(left, h('b', money(card.balance))), fare: yen, onBeep: () => { sfx('tap'); name(); } });
    const el = r.el.querySelector('.story-card'), name = () => k.ja && el.setAttribute('aria-label', `${plain(what[1])} ${money(card.balance)}`); name();
    show(h('h2', { tabindex: -1 }, k.t({ en: `Pay ${money(yen)}`, ja: `${money(yen)}を 払[はら]います` }, { tap: false })), h('div.ltpay' + (k.ja ? '.ja' : ''), r.el), h('p.pnsoft', k.t({ en: what[0], ja: what[1] }, { tap: false })));
    fill(g.foot, h('div.ltfoot', h('button.btn.wide.main', { type: 'button', onclick: e => { e.currentTarget.disabled = true; r.press(); } }, k.t({ en: 'Touch the card', ja: 'カードを タッチする' }, { tap: false })))); await r.done.then(live); await press([1, 'next', true]); if (sound) sfx(sound);
  }
  // What happened, why it matters, the rule with its source, and what to do next time.
  async function explain(n) {
    const part = (key, x) => x && h('section.ltwhy', h('h3', k.t(key)), h('p', k.t(x)));
    show(h('div.lthead', h('div.ltmike', mike(n.good ? 'cheer' : n.tone === 'serious' ? 'think' : 'happy', 64)), h('h2', { tabindex: -1 }, k.t('happened'))), h('p', k.t(n.happened)), part('why', n.why), h('section.ltwhy', h('h3', k.t('rule')), n.facts.map(f => factCard(f, k))), part('instead', n.instead), advice(k)); root.classList.add('why'); // the picture makes room for the words on a small screen
    return n.good ? (await press([1, 'next', true]), 'done') : press(['mend', 'mend', true], ['again', 'again']);
  }
  async function mend(m) {
    draw(m.art); const gone = new Set(), list = shuffle(m.options);
    const o = await new Promise(ok => { const turn = note => { show(h('div.lthead', h('div.ltmike', mike('think', 64)), h('div', h('h2', { tabindex: -1 }, k.t(m.prompt)))), note && h('p.nearnote', { role: 'status' }, k.t(note)), h('div.opts', list.map(o => h('button.opt' + (gone.has(o) ? '.near' : ''), { type: 'button', disabled: gone.has(o), onclick: () => { if (o.ok) return ok(o); gone.add(o); sfx('nearly'); turn(o.note); } }, h('span', k.J(pickOf(o)[0], { tap: false }), k.tr(pickOf(o)[1])))))); fill(g.foot); }; turn(); }); await live();
    sfx('good'); if (m.done) draw(m.done); const [src, en] = pickOf(o); speak(plain(src)); show(h('h2', { tabindex: -1 }, k.t('say')), h('div.pnline', h('p.sentence', k.J(src)), sayBtn(plain(src), k.ja ? '聞く' : 'Play audio')), !k.ja && h('p', en)); await press([1, 'next', true]); await talk(m.reply[k.lv]); if (m.then) { draw(m.then.art); await talk([m.then.line]); }
  }
  async function save(end) {
    const mine = S.data.scenes?.[q.id] || {}, first = !mine[end]; S.data.scenes = { ...S.data.scenes, [q.id]: { ...mine, [end]: (mine[end] || 0) + 1 } };
    try { const a = await send('scenes', { id: q.id, ending: end, day: dayId() }); S.data.scenes = a.scenes; S.data.wallet = a.wallet; } catch (e) { unsaved(e); } return first;
  }
  async function run(from) {
    const path = [], fresh = new Set(); let at = from, n;
    for (;;) {
      n = q.story.nodes[at]; draw(n.art); if (n.sound) sfx(n.sound); await talk(n.lines[k.lv]);
      if (n.pay) { await pay(n.pay); at = n.to; continue; }
      if (!n.end) { path.push(at); at = await ask(n); continue; }
      // It counts as found as soon as it has been seen, whatever is chosen afterwards.
      if (await save(n.end)) fresh.add(n.end); await live(); const next = await explain(n);
      if (next === 'again') { at = path.at(-1); path.pop(); continue; }
      if (next === 'mend') await mend(n.mend); return finish(n.end, fresh.has(n.end));
    }
  }
  function finish(end, first) {
    const [, en, face, text] = q.endings[end], got = S.data.scenes[q.id]; g.quit(); sfx('win');
    fill(document.getElementById('app'), h('main.page.finish.ending.ltend', h('div.stamped', mike(face, 130), h('div.slam', { 'data-stamp-shown': `s:${q.id}:${end}` }, stampPic(q.id, end))), h('p.kicker', k.t(first ? 'got' : 'had')), h('h1', { tabindex: -1 }, jp(q.names[end])), !k.ja && h('p.lead', en), !k.ja && h('p', text), h('div.stack', h('button.btn.main.wide', { onclick: () => playStory(id) }, k.t('once')), h('a.btn.wide', { href: '#/psa' }, k.t('back'))),
      h('section', h('h2', k.t('rest')), h('ul.endings', Object.entries(q.endings).map(([e, v]) => h('li', { class: got[e] ? 'got' : '' }, stampPic(q.id, e, !!got[e]), got[e] ? [h('strong', jp(q.names[e])), !k.ja && h('small', howEarned(q.id, e))] : [h('strong', '？？？'), h('small', k.t('unknown'))])))))); scrollTo(0, 0); document.querySelector('.ltend h1').focus({ preventScroll: true });
  }
  // The levels come before the small print, so the "More" button doesn't lie on them.
  const front = () => { open(); draw(q.cover); const box = picker(front); show(h('div.lthead', h('div.ltmike', mike('wave', 64)), h('div', h('h2.qtitle', { tabindex: -1 }, k.J(q.title, { tap: false })), !k.ja && h('p', q.en))), h('p', k.t(q.about)), box, h('p.pnsoft', k.t('storiesAbout'))); press([1, 'start', true]).then(() => run(q.story.start)); };
  front();
}
