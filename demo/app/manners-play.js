// How each kind of manners game is played: a question with a picture, a photo to get ready for posting, and a conversation.
// Everything here is given its tools (k) by table() in manners.js.
import { h, jp, speak, shuffle } from './core.js';
import { plain } from './text.js';
import { ROLE } from './cast.js';
import { sfx } from './sound.js';
import { QUOTED, RUN } from './manners-en.js';
import { place } from './manners-art.js';
export const withReadings = s => (RUN.test(s) ? s.split(RUN).filter(Boolean).map(x => (RUN.test(x) ? h('span.mnq', { lang: 'ja' }, QUOTED[x] ? jp(QUOTED[x]) : x) : x)) : s);
const E = withReadings;
const P = (en, ja) => ({ en, ja });
const W = {
  sign: P('The sign', '看板[かんばん]'), pick: P('What will you do?', 'どう します か 。'), say: P('What will you say?', '何[なん] と 言[い]います か 。'), all: P('Choose each part of the photo and decide what it needs.', '写真[しゃしん] の 中[なか] の もの を 一[ひと]つ ずつ 選[えら]んで 、 決[き]めて ください 。'),
  leave: P('Leave it', 'このまま'), hide: P('Cover it', '隠[かく]す'), ask: P('Ask', '聞[き]く'), need: P('What does this need?', 'これ は どう します か 。'), back: P('Back to the photo', '写真[しゃしん] に 戻[もど]る'),
  ready: P('You\'ve looked at everything. Will you post it?', '全部[ぜんぶ] 見[み]ました=見る 。 ネット に 出[だ]します=出す か 。'), post: P('Post it', 'ネット に 出[だ]す'), keep: P('Keep it to myself', '自分[じぶん] だけ で 見[み]る'),
  kept: P('That\'s always a good answer. Nobody has to post anything.', 'それ も いい 答[こた]え です 。 出[だ]さなくて も いい です 。'), stop: P('Read the notice once more. It doesn\'t depend on covering faces.', '掲示[けいじ] を もう 一度[いちど] 読[よ]んで ください 。 顔[かお] を 隠[かく]して も 、 答[こた]え は 変[か]わりません=変わる 。'),
  done: P('done', 'できました'), covered: P('covered', '隠[かく]しました'), stays: P('stays as it is', 'このまま'), mine: P('Your photo', 'あなた の 写真[しゃしん]'), you: P('You', 'あなた'),
};
// Every answer as a button. One that isn't right says why, and the rest are still there to try. Gives back whether the first try was right.
function choose(k, { opts, top, heading, easy }) {
  const { ja, J, t, two, head, show, fill, g } = k, order = shuffle(opts), off = new Set(); let missed = 0;
  return new Promise(ok => {
    const draw = last => {
      show(head(last ? 'think' : 'happy', h('h2', two(heading)), last && h('div.nearnote', { role: 'status' }, h('p', h('strong', t('near'))), h('p', two(last.note)))), top && top(!last), h('div.opts', order.map(o => h('button.opt' + (off.has(o) ? '.near' : ''), { type: 'button', disabled: off.has(o), onclick: () => { if (o.ok) { sfx('good'); return ok({ o, missed }); } missed++; off.add(o); sfx('tap'); draw(o); } }, h('span', J(o.t[0], { tap: false }), !ja && h('span.tr', { hidden: !k.en }, E(o.t[1])), off.has(o) && h('small.mark', t('not')))))));
      fill(g.foot);
    }; draw();
  }).then(k.live);
}
const scene = (k, x, hide) => k.fill(k.pic, h('p.vh', k.t(x.alt, { tap: false })), h('div.mnview', k.draw(place(x.pic[0], hide ? { ...x.pic[1], hide } : x.pic[1]))));
const board = (k, sign, open) => h('div.mnboard', { role: 'group', 'aria-label': k.ja ? plain(W.sign.ja) : W.sign.en }, k.line(null, open ? sign : [sign[0], ''], {}));

// ---- Questions: signs, and everyday manners ----
export const playQuiz = (list, { puzzle } = {}) => async k => {
  const mine = shuffle(list.filter(x => x.level === k.lv)); let right = 0;
  for (const x of mine) {
    // In "Read the sign" the picture can't give the words away to a screen reader in English, so it only says what kind of picture is on it.
    scene(k, { ...x, alt: x.alt || P(`A sign on a wall. ${ICONS(x.pic[1].icon).en}`, `壁[かべ] に 看板[かんばん] が あります 。 ${ICONS(x.pic[1].icon).ja}`) });
    const noise = !x.hear && (x.pic[1].food === 'noodles' && !x.pic[1].extra ? 'slurp' : { bath: 'bath-bucket', genkan: 'door-slide', table: 'dishes' }[x.pic[0]]); if (noise) sfx(noise);
    const top = first => { if (first && x.hear) speak(plain(x.hear[1][0]), { role: ROLE[plain(x.hear[0].ja)] }); return [x.sign && board(k, x.sign, !puzzle), x.hear && k.line(x.hear[0], x.hear[1])]; };
    const { o, missed } = await choose(k, { opts: x.opts, top, heading: x.q || x.goal }); if (!missed) right++;
    k.show(k.head('proud', h('h2', k.t('yes')), h('p', { role: 'status' }, k.two(x.why))), h('div.mnpicked', h('p.sentence', k.J(o.t[0])), k.tr(o.t[1])), x.sign && puzzle && board(k, x.sign, true), k.rule(x.rule)); await k.next();
  }
  return { end: k.lv, right, of: mine.length };
};
const ICON = { camera: P('a camera', 'カメラ'), 'no-camera': P('a camera with a red bar through it', '赤[あか]い 線[せん] が ある カメラ'), 'no-flash': P('a lightning bolt with a red bar through it', '赤[あか]い 線[せん] が ある 光[ひかり]'), 'no-video': P('a video camera with a red bar through it', '赤[あか]い 線[せん] が ある ビデオカメラ'), 'no-enter': P('a person walking, with a red bar through them', '赤[あか]い 線[せん] が ある 、 歩[ある]く 人[ひと]'), 'no-stick': P('a phone on a stick with a red bar through it', '赤[あか]い 線[せん] が ある 、 棒[ぼう] と スマホ'), 'no-tripod': P('a tripod with a red bar through it', '赤[あか]い 線[せん] が ある 三脚[さんきゃく]'), 'no-post': P('a phone with a red bar through it', '赤[あか]い 線[せん] が ある スマホ') };
const ICONS = s => { const a = (s || '').split('+').filter(Boolean).map(i => ICON[i]); return a.length ? P(`On it: ${a.map(x => x.en).join(', and ')}.`, `絵[え] は 、 ${a.map(x => x.ja).join(' と 、 ')} です 。`) : P('It has words and no picture.', '絵[え] は ありません 。'); };

// ---- Before you post ----
export const playPost = list => async k => {
  const { ja, t, two, line, head, show, next, draw, live, fill, g, pic } = k, x = list.find(y => y.level === k.lv), state = new Map(), off = new Map(x.items.map(i => [i, new Set()])); let pins = [];
  const art = h('div'), hidden = () => [...state].filter(([, v]) => v === 'covered').flatMap(([i]) => [i.box, ...(i.more || [])]);
  const paint = () => fill(art, draw(place(x.pic[0], { ...x.pic[1], hide: hidden() })));
  const name = i => t(i.name, { tap: false }), label = i => (ja ? plain(i.name.ja) : i.name.en) + (state.has(i) ? (ja ? '、' : ', ') + (ja ? plain(W[state.get(i)].ja) : W[state.get(i)].en) : '');
  let settle; const over = new Promise(ok => (settle = ok));
  pins = x.items.map((i, n) => h('button.mnpin', { type: 'button', style: `left:${i.at[0] / 4.8}%;top:${i.at[1] / 3}%`, onclick: () => one(i) }, h('span', { 'aria-hidden': 'true' }, n + 1)));
  const mark = () => pins.forEach((b, n) => { const i = x.items[n]; b.setAttribute('aria-label', label(i)); b.classList.toggle('seen', state.has(i)); b.disabled = state.size === x.items.length; });
  fill(pic, h('p.vh', t(x.alt, { tap: false })), h('div.mnview', art, pins)); paint();
  function main() {
    mark(); if (state.size === x.items.length) return settle();
    show(head('happy', h('h2', two(x.goal)), h('p.muted', t(W.all))), x.sign && board(k, x.sign, true), h('div.mnitems', x.items.map((i, n) => h('button.btn', { type: 'button', disabled: state.has(i), 'aria-label': label(i), onclick: () => one(i) }, h('i', { 'aria-hidden': 'true' }, state.has(i) ? '✓' : n + 1), h('span', name(i), state.has(i) && h('small', t(W[state.get(i)], { tap: false }))))))); fill(g.foot);
  }
  function one(i) {
    if (state.has(i)) return; sfx('tap'); const no = off.get(i);
    const draw1 = note => { show(head(note ? 'think' : 'happy', h('h2', name(i)), note ? h('div.nearnote', { role: 'status' }, h('p', h('strong', t('near'))), h('p', two(i.no[note]))) : h('p', t(W.need)), h('button.btn.quiet', { type: 'button', onclick: main }, t(W.back)))); fill(g.foot, h('div.mnacts', { role: 'group', 'aria-label': ja ? plain(W.need.ja) : W.need.en }, ['leave', 'hide', 'ask'].map(a => h('button.btn', { type: 'button', 'data-act': a, disabled: no.has(a), onclick: () => { if (a !== i.do) { no.add(a); sfx('tap'); return draw1(a); } right(i); } }, t(W[a], { tap: false }), no.has(a) && h('small.mark', t('not')))))); }; draw1();
  }
  async function right(i) {
    const cover = i.do === 'hide' || (i.do === 'ask' && !i.yes); state.set(i, cover ? 'covered' : 'stays'); mark(); pins.forEach(b => (b.disabled = true)); sfx('good'); paint();
    if (i.do === 'ask') speak(plain(i.say[0]));
    show(head(i.do === 'ask' && !i.yes ? 'proud' : 'happy', h('h2', name(i)), i.do !== 'ask' && h('p', { role: 'status' }, two(i.why))), i.do === 'ask' && [line(W.you, i.say), line(i.reply[0], i.reply[1]), h('p.mnwhy', { role: 'status' }, two(i.why))]); await next(); main();
  }
  main(); await over; await live();
  const posted = await new Promise(ok => { const ask = note => { show(head(note ? 'think' : 'happy', h('h2', t(W.ready)), note && h('p.nearnote', { role: 'status' }, two(W.stop))), x.sign && board(k, x.sign, true)); fill(g.foot, h('div.mnacts.two', ['post', 'keep'].map(a => h('button.btn', { type: 'button', 'data-act': a, disabled: note && a === 'post', onclick: () => { if (a === 'post' && !x.post) { sfx('tap'); tries++; return ask(true); } ok(a === 'post'); } }, t(W[a], { tap: false }))))); }; let tries = 0; ask(); });
  await live(); sfx('good'); fill(pic, h('p.vh', t(x.alt, { tap: false })), h('figure.mnphoto.wide', draw(place(x.pic[0], { ...x.pic[1], hide: hidden() })), h('figcaption', t(W.mine, { tap: false }))));
  show(head('cheer', h('h2', t('yes')), h('p', { role: 'status' }, two(posted || !x.post ? x.end : W.kept))), k.rule(x.rule)); await next();
  return { end: k.lv, right: x.items.filter(i => !off.get(i).size).length, of: x.items.length };
};

// ---- Ask politely ----
export const playTalk = list => async k => {
  const { t, two, line, head, show, next } = k, x = list.find(y => y.level === k.lv); let right = 0; scene(k, x);
  for (const [n, u] of x.turns.entries()) {
    const now = u.now || null, top = first => { if (first && now) speak(plain(now[1][0]), { role: ROLE[plain(now[0].ja)] }); return [n === 0 && h('p.mnwhy', two(x.goal)), u.does && h('p.mnwhy', two(u.does)), now && line(now[0], now[1])]; };
    const { o, missed } = await choose(k, { opts: u.options.map(o => ({ ...o, t: o.say })), top, heading: W.say }); if (!missed) right++;
    speak(plain(u.back[1][0]), { role: ROLE[plain(u.back[0].ja)] }); const last = n === x.turns.length - 1;
    show(head(last ? 'cheer' : 'happy', h('h2', t('yes'))), line(W.you, o.say), line(u.back[0], u.back[1]), last && h('p.mnwhy', two(x.end)), last && k.rule(x.rule)); await next();
  }
  return { end: k.lv, right, of: x.turns.length };
};
