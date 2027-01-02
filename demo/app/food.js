// Food and who can eat it: the front page, the guide, and the players for every activity.
// Everything the app says is a pair, { en, ja }, so it can all be in Japanese at every level. Nothing is timed, and nothing is ever taken away.
import { h, fill, go, S, setting, jp, speak, silent, sheet, sayBtn, shuffle, unsaved, dayId, send } from './core.js';
import { arena } from './games.js';
import { plain } from './text.js';
import { mike } from './mascot.js';
import { ROLE } from './cast.js';
import { sfx } from './sound.js';
import { react, everyone } from './react.js';
import { stampPic } from './scenes.js';
import { howEarned } from './stamps.js';
import { wordHelp } from './quest-words.js';
import { dish, scene } from './food-art.js';
import { QUESTS } from './quests.js';
import { FOOD, READ } from './food-list.js';
import { FACTS, SOURCES, TOPICS, NOTICE } from './food-facts.js';
import { LESSONS } from './food-phrases.js';
import { LABELS } from './food-labels.js';
import { DINNERS, tableCheck } from './food-dinners.js';
import { CHECKS } from './food-checks.js';
import { STORIES, VOICE } from './food-stories.js';
import { cardPage } from './food-card.js';

// The call itself is a quest of its own, which a copy of Kakueki may not have.
const callLink = t => QUESTS.some(q => q.id === 'v-emergency') && h('a.btn.wide', { href: '#/play/v-emergency/ambulance' }, t({ en: 'Practice the 119 call', ja: '119番[ばん]に かける 練習[れんしゅう]' }));

export const LEVELS = ['NEW', 'N5', 'N4', 'N3', 'N2', 'N1'];
const NAMES = { NEW: ['はじめて', 'New to Japanese'], N5: ['N5', 'Beginner'], N4: ['N4', 'Upper beginner'], N3: ['N3', 'Intermediate'], N2: ['N2', 'Upper intermediate'], N1: ['N1', 'Advanced'] };
const keep = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
const onlyJa = () => keep('kk-only-ja') === '1'; // the same switch as in the other activities
const level = () => { const k = keep('kk-food-level'), mine = setting('level'); return LEVELS.includes(k) ? k : mine === 'N5' && S.cards.size < 30 ? 'NEW' : LEVELS.includes(mine) ? mine : 'N5'; };
const quiet = el => { el.setAttribute('aria-hidden', 'true'); return el; }; // a picture beside words that already say it
const roleOf = name => ({ role: Object.hasOwn(VOICE, name) ? VOICE[name] : ROLE[name] });

const SAY = {
  start: ['Start', '始[はじ]める'], next: ['Next', '次[つぎ]へ'], again: ['Go again', 'もう 一度[いちど]'], home: ['Back to Food for everyone', '「みんなの 食事[しょくじ]」に 戻[もど]る'], guide: ['The guide, with sources', 'ガイドと 出典[しゅってん]'], earned: ['New stamp!', '新[あたら]しい スタンプ ！'], had: ['You have this stamp already', 'この スタンプは もう あります'],
  near: ['Not quite. Try again.', 'もう 一度[いちど] 、 考[かんが]えて みましょう 。'], yes: ['That works.', 'いいですね 。'], listen: ['Listen first. You can see the words whenever you like.', 'まず 聞[き]いて ください 。 文字[もじ]は いつでも 見[み]られます 。'], words: ['Show the words', '文字[もじ]を 見[み]る'], what: ['What will you say?', '何[なん]と 言[い]いますか 。'], source: ['Source', '出典[しゅってん]'],
  find: ['Tap every word that makes you stop.', '気[き]に なる 言葉[ことば]を 、 全部[ぜんぶ] 押[お]して ください 。'], check: ['Check', '確[たし]かめる'], missed: ['Worth a second look', 'もう 一度[いちど] 見[み]たい 言葉[ことば]'], found: ['You found', '見[み]つけた 言葉[ことば]'], fine: ['Not the problem this time', '今回[こんかい]は 問題[もんだい]では ない 言葉[ことば]'], allfound: ['You found everything.', '全部[ぜんぶ] 見[み]つけました 。'], some: ['There\'s more to find. Here\'s the whole picture.', 'まだ ありました 。 まとめて 見[み]て みましょう 。'],
  pick: ['Choose the dishes', '料理[りょうり]を 選[えら]んで ください'], serve: ['Go through it together', 'みんなで 確[たし]かめる'], ask: ['Ask about it', '聞[き]いて みる'], add: ['Put it on the table', '食卓[しょくたく]に 出[だ]す'], take: ['Take it off', 'やめる'], change: ['Change the menu', '料理[りょうり]を 変[か]える'], guests: ['Who\'s coming', '来[く]る 人[ひと]'], inside: ['What\'s in it', '入[はい]って いる もの'], close: ['Close', '閉[と]じる'], share: ['Something everyone can share', 'みんなで 食[た]べられる もの'], caught: ['Nobody has eaten yet, so it\'s easy to put right.', 'まだ だれも 食[た]べて いないので 、 変[か]えられます 。'], lovely: ['This table works for everybody.', 'みんなが 食[た]べられる 食卓[しょくたく]です 。'],
  no: ['It doesn\'t fit', '合[あ]わない'], more: ['Ask more', 'もっと 聞[き]く'], fits: ['It fits what they told you', '聞[き]いた 話[はなし]に 合[あ]う'], decide: ['What do you think?', 'どう 思[おも]いますか 。'],
  mine: ['When it\'s your need', '自分[じぶん]の ことを 伝[つた]える'], theirs: ['When it\'s someone else\'s', '相手[あいて]に 聞[き]く'], back: ['What you may hear', '聞[き]く かもしれない 返事[へんじ]'], test: ['Now the other way round: what do they mean?', '今度[こんど]は 聞[き]き取[と]りです 。 どんな 意味[いみ]ですか 。'], when: ['When would you say this?', 'どんな ときに 言[い]いますか 。'],
  real: ['If this is happening right now, don\'t use the app. Call 119.', '今[いま] 本当[ほんとう]に 起[お]きて いるなら 、 アプリを 閉[と]じて 、 119番[ばん]に 電話[でんわ]して ください 。'],
};

// The frame round every activity is shared and in English, so Japanese only gives its few words in Japanese here.
function frameJa(g) {
  const player = g.stage.closest('.player'), put = (el, k, v) => el.getAttribute(k) !== v && el.setAttribute(k, v);
  const go_ = () => { player.querySelectorAll('.x').forEach(x => put(x, 'aria-label', 'やめる')); player.querySelectorAll('.scroller[aria-label]').forEach(x => put(x, 'aria-label', 'つづきを読む')); };
  player.classList.add('fdja'); // "More" is changed in food.css: new words in there would make fit.js measure the screen again, and again
  new MutationObserver(go_).observe(player, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-label'] }); go_();
}

// One screen with a picture above, or beside, the words. Gives each activity its tools.
function table(title) {
  const ja = onlyJa(), lv = level(), g = arena(ja ? plain(title.ja) : title.en, '#/food'); let en = lv === 'NEW' || lv === 'N5';
  const pic = h('div.fdpic'), panel = h('div.panel.talkbox.fdsay'); fill(g.stage, h('div.scene.fd', pic, panel)); g.stage.classList.add('sceneplay', 'fdstage'); g.foot.classList.add('fdfoot'); if (ja) frameJa(g);
  const tap = info => sheet(info.word, h('div.big', { lang: 'ja' }, info.word, info.kana !== info.word && h('span.reading', info.kana)), !ja && h('p.cue', info.en), sayBtn(info.word));
  const J = (src, o = {}) => jp(src, { tap: o.tap === false ? undefined : tap, more: k => { const e = wordHelp(k.surface) || wordHelp(k.lemma); return e && { word: k.surface, kana: k.kana, en: e }; } });
  const t = (x, o) => (typeof x === 'string' ? t({ en: SAY[x][0], ja: SAY[x][1] }, { tap: false }) : ja ? J(x.ja, o) : x.en), say = k => (ja ? plain(SAY[k][1]) : SAY[k][0]);
  const enBtn = h('button.btn.quiet', { 'aria-pressed': String(en), onclick: () => { en = !en; enBtn.setAttribute('aria-pressed', String(en)); panel.querySelectorAll('.tr').forEach(x => (x.hidden = !en)); } }, 'English'); g.stage.parentNode.querySelector('.score').replaceWith(h('div.row.tools', !ja && enBtn));
  const live = v => (g.live ? v : new Promise(() => {})), tr = text => !ja && h('p.tr', { hidden: !en }, text);
  const line = (who, [text, english], o = {}) => h('div.fdline', h('div', who && h('p.who', { lang: 'ja' }, who), h('p.sentence', J(text))), !o.silent && sayBtn(plain(text), ja ? '聞く' : 'Play audio', () => roleOf(who)), tr(english));
  const head = (mood, ...kids) => h('div.fdhead', h('div.fdmike', { 'aria-hidden': 'true' }, mike(mood, 64)), h('div.fdbub', kids));
  const show = (...kids) => { fill(panel, ...kids); panel.scrollTop = 0; const f = panel.querySelector('h1,h2'); if (f) { f.tabIndex = -1; f.focus({ preventScroll: true }); } };
  const next = (k = 'next') => new Promise(ok => fill(g.foot, h('button.btn.main.wide', { onclick: () => ok() }, t(k)))).then(live);
  const draw = code => { const d = h('div.fdart'); d.innerHTML = code; return d; }; // only ever our own drawings
  const view = (place, o, alt) => fill(pic, h('div.fdview', draw(scene(place, o))), alt && h('p.vh', t(alt, { tap: false })));
  // One question with answers to choose from. Answers that don't work say why, and can lead to a short scene of their own. Gives back how many were tried first.
  async function choose({ q, hear, opts, mood = 'think' }) {
    const off = new Set(), list = shuffle(opts); let misses = 0, note = null, seen = !hear?.blind || silent();
    if (hear) speak(plain(hear.say[0]), roleOf(hear.who));
    for (;;) {
      const o = await new Promise(done => {
        const draw1 = () => { show(head(note ? 'oops' : mood, h('h2', t(q)), note && h('p.nearnote', { role: 'status' }, h('strong', t('near')), ' ', t(note))), hear && (seen ? line(hear.who, hear.say) : h('div.fdhear', h('p', t('listen')), h('div.row', h('button.btn.main', { type: 'button', onclick: () => speak(plain(hear.say[0]), { ...roleOf(hear.who), asked: true }) }, ja ? '聞く' : 'Play it again'), h('button.btn', { type: 'button', onclick: () => { seen = true; draw1(); } }, t('words'))))),
          h('div.opts', list.map(o => h('button.opt' + (off.has(o) ? '.near' : ''), { type: 'button', disabled: off.has(o), onclick: () => done(o) }, h('span', o.say ? [J(o.say[0], { tap: false }), !ja && h('span.tr', { hidden: !en }, o.say[1])] : t(o.is, { tap: false })))))); fill(g.foot); }; draw1();
      }); await live();
      if (o.ok) { sfx('good'); return { o, misses }; }
      off.add(o); misses++; sfx('tap'); note = o.why; if (o.then) { await run(o.then); note = o.why; }
    }
  }
  // Steps of a story: { tell }, { who, say }, { q, opts }. A step can also change the picture.
  async function run(steps, home) {
    let misses = 0, asked = 0;
    for (const s of steps) {
      if (s.view) view(s.view[0], s.view[1], s.view[2]); if (s.react) everyone(pic, s.react);
      if (s.tell) { show(head(s.mood || 'happy', h('h2', t(s.title || home || { en: '', ja: '' })), h('p', t(s.tell))), s.fact && fact(s.fact, k)); await next(); }
      else if (s.say) { speak(plain(s.say[0]), roleOf(s.who)); show(line(s.who, s.say), s.note && h('p.fdnoteline', t(s.note))); if (s.feel) react(pic.querySelector('.fdart'), s.feel); await next(); }
      else if (s.q) { asked++; const { o, misses: n } = await choose(s); if (!n) misses++; if (o.say) speak(plain(o.say[0]), roleOf('ミケ')); show(head('proud', h('h2', o.say ? J(o.say[0]) : t(o.is)), o.say && tr(o.say[1]), o.why && h('p', { role: 'status' }, t(o.why))), s.fact && fact(s.fact, k)); await next(); }
    } return { right: misses, of: asked };
  }
  const k = { g, ja, lv, pic, panel, J, t, say, tr, line, head, show, next, draw, view, live, choose, run, get en() { return en; } }; return k;
}

// One fact, with where it comes from and when that was read.
function fact(id, { ja, J = jp }) {
  const x = FACTS[id]; return h('aside.fdfact', { 'aria-label': ja ? '知っておきたいこと' : 'Good to know' }, h('p', ja ? J(x.ja) : x.en), h('p.fdsrc', x.src.map(s => { const [name, url, on] = SOURCES[s]; return h('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, h('span', { lang: /[ぁ-ん一-龠]/.test(name) ? 'ja' : 'en' }, name), h('small', ja ? ` 確認 ${on}` : ` checked ${on}`)); })));
}

// ---- The players. Each gives back { right, of }. ----
async function playSay(k) {
  const { lv, t, line, show, head, next, choose, view, live } = k, L = LESSONS[lv]; let right = 0, of = 0;
  for (const part of ['mine', 'theirs', 'back']) {
    const list = L[part]; view(...L.view[part]);
    for (const x of list) { await live(); speak(plain(x.say[0]), roleOf(x.who)); show(head(part === 'back' ? 'surprised' : 'happy', h('h2', t(part))), line(x.who || null, x.say), x.tip && h('p.fdnoteline', t(x.tip))); await next(); }
    for (const x of shuffle(list).slice(0, 3)) { // what it means, or when it's used, from the others in this part
      const other = shuffle(list.filter(y => y !== x)).slice(0, 2), { misses } = await choose({ q: { en: SAY[part === 'back' ? 'test' : 'when'][0], ja: SAY[part === 'back' ? 'test' : 'when'][1] }, hear: { who: x.who, say: [x.say[0], ''], blind: part === 'back' }, opts: [{ is: x.use, ok: true }, ...other.map(y => ({ is: y.use, why: { en: `For that, you'd hear or say "${plain(y.say[0])}"`, ja: `それは 「 ${y.say[0]} 」 です 。` } }))] });
      of++; if (!misses) right++;
    }
  } return { right, of };
}

async function playLabel(k) {
  const { g, ja, lv, t, J, tr, show, head, next, choose, pic, draw, live } = k; let right = 0, of = 0;
  for (const x of LABELS.filter(l => l.level === lv)) {
    const picked = new Set(), btn = x.words.map((w, i) => h('button.fdword', { type: 'button', 'aria-pressed': 'false', 'aria-label': `${plain(w.w[0])}${ja ? '' : k.en || lv === 'NEW' ? ', ' + w.w[1] : ''}`, onclick: () => { picked.has(i) ? picked.delete(i) : picked.add(i); btn[i].setAttribute('aria-pressed', String(picked.has(i))); sfx('tap'); } }, J(w.w[0], { tap: false }), !ja && lv === 'NEW' && h('small', w.w[1])));
    const row = (a, ...b) => h('tr', h('th', { scope: 'row', lang: 'ja' }, J(a, { tap: false })), h('td', { lang: 'ja' }, b));
    const label = h('table.fdlabel', h('caption.vh', ja ? '食品表示' : 'Food label'), h('tbody', row('名称[めいしょう]', J(x.kind, { tap: false })), row('原材料名[げんざいりょうめい]', h('div.fdwords', x.words.map((w, i) => (w.out ? null : btn[i])))), row('内容量[ないようりょう]', /[一-龠]/.test(x.size) ? J(x.size, { tap: false }) : x.size), row('賞味期限[しょうみきげん]', J('枠外下部[わくがいかぶ]に 記載[きさい]', { tap: false })), row('製造者[せいぞうしゃ]', J('各駅食品[かくえきしょくひん] 株式会社[かぶしきがいしゃ]', { tap: false }))));
    pic.parentNode.classList.add('fdlab'); fill(pic, h('div.fdpack', h('div.fdfront', draw(dish(x.art)), h('b', { lang: 'ja' }, J(x.name[0], { tap: false })), !ja && h('small', x.name[1])), label, h('div.fdoutside', x.words.map((w, i) => (w.out ? btn[i] : null)))));
    show(head('think', h('h2', t('find')), h('p', t(x.goal)))); await new Promise(ok => fill(g.foot, h('button.btn.main.wide', { type: 'button', onclick: ok }, t('check')))); await live();
    const stop = x.words.map((w, i) => (w.stop ? i : -1)).filter(i => i >= 0), missed = stop.filter(i => !picked.has(i)), extra = [...picked].filter(i => !x.words[i].stop), all = !missed.length; of++; if (all && !extra.length) right++;
    pic.firstElementChild.classList.add('done'); // on a phone the packet makes room for what you found
    btn.forEach((b, i) => { b.disabled = true; b.classList.add(x.words[i].stop ? 'found' : 'pass'); if (x.words[i].stop && !picked.has(i)) b.classList.add('missed'); }); sfx(all ? 'good' : 'near');
    const list = (title, ids) => ids.length > 0 && h('section', h('h3', t(title)), h('ul.fdwhy', ids.map(i => h('li', h('b', J(x.words[i].w[0])), !ja && h('small', ` ${x.words[i].w[1]}`), x.words[i].why && h('span', t(x.words[i].why))))));
    show(head(all ? 'proud' : 'happy', h('h2', { role: 'status' }, t(all ? 'allfound' : 'some'))), list('missed', missed), list('found', stop.filter(i => picked.has(i))), list('fine', extra)); await next();
    const r = await choose({ q: x.then.q, opts: x.then.opts }); of++; if (!r.misses) right++; show(head('happy', h('h2', r.o.say ? J(r.o.say[0]) : t(r.o.is)), r.o.say && tr(r.o.say[1]), h('p', t(r.o.why))), fact(x.fact, k)); await next();
  } return { right, of };
}

async function playDinner(k) {
  const { g, ja, lv, t, J, tr, line, show, head, pic, draw, view, live } = k, x = DINNERS.find(d => d.level === lv), on = new Set(), asked = new Set(); let tries = 0;
  const name = gst => h('b', { lang: 'ja' }, gst.name), dishOf = id => x.dishes.find(d => d.id === id);
  const table_ = () => view(x.place, { who: x.guests.map(q => q.look), dishes: [...on].map(id => dishOf(id).art) }, x.alt);
  view(x.place, { who: x.guests.map(q => q.look) }, x.alt); show(head('wave', h('h2', t(x.title)), h('p', t(x.goal)))); await k.next();
  for (const q of x.guests) { speak(plain(q.says[0]), roleOf(q.name)); show(head('happy', h('h2', t('guests'))), line(q.name, q.says)); await k.next(); }
  const info = (d, done) => { const on_ = on.has(d.id), full = on.size >= x.size && !on_; show(h('div.fddish', draw(dish(d.art)), h('div', h('h2', J(d.name[0])), tr(d.name[1]))), h('h3', t('inside')), h('p', t(d.has)), d.ask && (asked.has(d.id) ? line(x.cook, d.ask.say) : h('button.btn', { type: 'button', onclick: () => { asked.add(d.id); speak(plain(d.ask.say[0]), roleOf(x.cook)); info(d, done); } }, t('ask')))); fill(g.foot, h('div.fdtwo', h('button.btn', { type: 'button', onclick: () => done() }, t('close')), h('button.btn.main', { type: 'button', disabled: full, onclick: () => { on_ ? on.delete(d.id) : on.add(d.id); sfx(on_ ? 'lift' : 'place'); table_(); done(); } }, t(on_ ? 'take' : 'add')))); };
  const plan = () => new Promise(ok => {
    const main = () => { show(h('h2', t('pick'), ` ${on.size}/${x.size}`), h('ul.fdneeds', x.guests.map(q => h('li', name(q), ' ', t(q.needs, { tap: false })))), h('div.fdmenu', x.dishes.map(d => h('button.fdplate', { type: 'button', 'data-dish': d.id, 'aria-label': `${plain(d.name[0])}${ja ? '' : ', ' + d.name[1]}${on.has(d.id) ? (ja ? '、出す' : ', on the table') : ''}`, class: 'fdplate' + (on.has(d.id) ? ' on' : ''), onclick: () => info(d, main) }, draw(dish(d.art)), h('span', J(d.name[0], { tap: false })), on.has(d.id) && h('i', { 'aria-hidden': 'true' }, '✓'))))); fill(g.foot, h('button.btn.main.wide', { type: 'button', disabled: on.size !== x.size, onclick: ok }, t('serve'))); }; main();
  });
  for (;;) {
    await plan(); await live(); tries++; const r = tableCheck(x, [...on]), bad = r.guests.some(q => q.clash.length || q.can < x.each) || !r.shared;
    sfx(bad ? 'near' : 'win'); if (!bad) everyone(pic, 'right');
    show(head(bad ? 'think' : 'love', h('h2', { role: 'status' }, t(bad ? 'caught' : 'lovely'))), h('ul.fdwhy', r.guests.map((q, i) => h('li', h('b', { lang: 'ja' }, x.guests[i].name), q.clash.map(({ dish: id, why }) => h('span', J(dishOf(id).name[0], { tap: false }), ': ', t(why))), Object.entries(x.guests[i].fits || {}).filter(([id]) => on.has(id)).map(([id, why]) => h('span', '○ ', J(dishOf(id).name[0], { tap: false }), ': ', t(why))), h('span', t({ en: `Can have ${q.can} of ${x.size} dishes.`, ja: `${x.size}品[しな]の うち 、 ${q.can}品[しな] 食[た]べられます 。` }, { tap: false })))), h('li', h('b', t('share')), h('span', r.shared ? J(dishOf(r.shared).name[0], { tap: false }) : t({ en: 'Nothing yet. Look for one dish that suits everybody.', ja: 'まだ ありません 。 みんなに 合[あ]う 料理[りょうり]を 探[さが]して みましょう 。' }, { tap: false })))), !bad && h('p', t(x.end)), !bad && fact(x.fact, k));
    if (!bad) { await k.next(); return { right: tries === 1 ? 1 : 0, of: 1 }; } await k.next('change');
  }
}

async function playOk(k) {
  const { lv, t, line, show, head, choose, view, next } = k, list = CHECKS.filter(c => c.level === lv); let right = 0;
  for (const x of shuffle(list)) {
    view(x.place, x.look, x.alt); show(head('think', h('h2', t(x.who))), h('p', t(x.what)), x.hear && line(x.hear.who, x.hear.say)); if (x.hear) speak(plain(x.hear.say[0]), roleOf(x.hear.who)); await next('decide');
    const { misses } = await choose({ q: x.what, hear: x.hear, opts: ['no', 'more', 'fits'].map(a => ({ is: { en: SAY[a][0], ja: SAY[a][1] }, ok: a === x.answer, why: x.why[a] })) }); if (!misses) right++;
    show(head('proud', h('h2', t(x.answer)), h('p', { role: 'status' }, t(x.why[x.answer]))), x.fact && fact(x.fact, k)); await next();
  } return { right, of: list.length };
}
const playStory = id => async k => { const x = STORIES.find(s => s.game === id && s.level === k.lv); k.view(x.place, x.look, x.alt); k.show(k.head('wave', h('h2', k.t(x.title)), h('p', k.t(x.goal)))); await k.next(); return k.run(x.steps, x.title); };
const GAMES = { 'f-say': playSay, 'f-label': playLabel, 'f-kitchen': playStory('f-kitchen'), 'f-dinner': playDinner, 'f-ok': playOk, 'f-host': playStory('f-host'), 'f-help': playStory('f-help') };
const COVER = { 'f-say': ['diner', { who: [{ kind: 'snow' }, { kind: 'tanuki', on: 'apron bandana:#C4402F' }], dishes: ['rice', 'miso'] }], 'f-label': ['shop', { who: [{ kind: 'redpanda' }], dishes: ['bread', 'jelly', 'cake'] }], 'f-kitchen': ['diner', { who: [{ kind: 'tanuki', on: 'apron bandana:#C4402F' }], dishes: ['soba', 'tempura', 'udon'] }], 'f-dinner': ['home', { who: [{ kind: 'rabbit', on: 'scarf:#3E7F8C' }, { kind: 'penguin' }, { kind: 'redpanda' }, { kind: 'shiba' }], dishes: ['nabe', 'salad', 'fruit'] }], 'f-ok': ['shop', { who: [{ kind: 'dark' }, { kind: 'grey', on: 'glasses' }], dishes: ['udon', 'pudding', 'onigiri'] }], 'f-host': ['home', { who: [{ kind: 'sand' }, { kind: 'bear' }, { kind: 'shiba', on: 'kippah:#28405E' }], dishes: ['tea', 'fruit', 'tea'] }], 'f-help': ['hall', { who: [{ kind: 'grey', on: 'glasses' }, { kind: 'snow' }] }] };

async function finish(k, q, r) {
  const { g, ja, lv, t } = k, end = q.endings[lv], first = !S.data.scenes?.[q.id]?.[lv]; g.quit(); sfx('win');
  S.data.scenes = { ...S.data.scenes, [q.id]: { ...S.data.scenes?.[q.id], [lv]: (S.data.scenes?.[q.id]?.[lv] || 0) + 1 } };
  try { const a = await send('scenes', { id: q.id, ending: lv, day: dayId() }); S.data.scenes = a.scenes; S.data.wallet = a.wallet; } catch (e) { unsaved(e); }
  fill(document.getElementById('app'), h('main.page.finish.ending.fdend', { tabindex: -1 }, h('div.stamped', quiet(mike(end[2], 130)), h('div.slam', { 'data-stamp-shown': `s:${q.id}:${lv}` }, stampPic(q.id, lv))), h('p.kicker', t(first ? 'earned' : 'had')), h('h1', { lang: 'ja' }, jp(READ[end[0]] || end[0])), !ja && h('p.lead', end[1]), !ja && h('p', end[3]), !ja && h('p', h('strong', 'How you earned it: '), howEarned(q.id, lv) + '.'), h('p', t({ en: `You got ${r.right} of ${r.of} first time.`, ja: `${r.of}回[かい]の うち 、 ${r.right}回[かい] 、 一度[いちど]で できました 。` })),
    h('p.muted', t(NOTICE)), h('div.stack', h('button.btn.main.wide', { onclick: () => playFood(q.id) }, t('again')), q.id === 'f-help' && h('a.btn.wide', { href: '#/food/guide/help' }, t({ en: 'Calling 119, step by step', ja: '119番[ばん]の かけ方[かた]' })), q.id === 'f-help' && callLink(t), h('a.btn.wide', { href: '#/food/guide' }, t('guide')), h('a.btn.wide', { href: '#/food' }, t('home')))));
  scrollTo(0, 0); document.querySelector('.fdend').focus({ preventScroll: true });
}
async function playFood(id) {
  const q = FOOD.find(x => x.id === id), k = table({ en: q.en, ja: q.title }); k.view(...COVER[id]);
  k.show(k.head('wave', h('h1.qtitle', k.J(q.title, { tap: false })), h('p', k.t(q.about))), id === 'f-help' && h('p.fdreal', k.t('real')), picker(), h('p.muted', k.t(NOTICE))); await k.next('start');
  // The level or language may have been changed on the first page, so the activity starts with its tools made afresh.
  k.g.quit(); const k2 = table({ en: q.en, ja: q.title }); finish(k2, q, await k2.live(await GAMES[id](k2)));
}

function picker(redraw) {
  const box = h('div.fdpick'), draw = () => { const lv = level(), ja = onlyJa();
    fill(box, h('div.fdlvls', { role: 'group', 'aria-label': ja ? 'レベル' : 'Level' }, LEVELS.map(x => h('button.btn', { type: 'button', 'data-level': x, 'aria-pressed': String(x === lv), onclick: () => { keep('kk-food-level', x); again(); } }, h('b', { lang: 'ja' }, NAMES[x][0]), !ja && h('small', NAMES[x][1])))),
      h('button.fdonly', { type: 'button', role: 'switch', 'aria-checked': String(ja), onclick: () => { keep('kk-only-ja', ja ? '0' : '1'); again(); } }, h('i', { 'aria-hidden': 'true' }), h('span', h('b', { lang: 'ja' }, jp('日本語[にほんご]だけ')), !ja && h('small', 'Japanese only')))); };
  const again = () => { const at = [...box.querySelectorAll('button')].indexOf(document.activeElement); if (redraw) return redraw(at); draw(); box.querySelectorAll('button')[at]?.focus(); }; draw(); return box;
}

// ---- Pages ----
function frontPage(page, back, ja, t, redraw, focus) {
  const box = picker(redraw), card = h('a.tile.fdbigtile', { href: '#/food/card' }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, '証'), h('span', h('strong', t({ en: 'My food card', ja: '食事[しょくじ]カード' })), h('small', t({ en: 'What you can\'t or don\'t eat, in clear Japanese, to show in a restaurant. It stays on this device.', ja: '食[た]べられない ものを 日本語[にほんご]で 見[み]せる カードです 。 この 端末[たんまつ]の 中[なか]だけに あります 。' }))));
  fill(page, back, h('div.phero', h('div', h('h1', t({ en: 'Food for everyone', ja: 'みんなの 食事[しょくじ]' })), h('p', t({ en: 'Allergies, faith, health or choice: how to say what you need in Japanese, and how to look after other people.', ja: 'アレルギー 、 宗教[しゅうきょう] 、 体[からだ]の こと 、 自分[じぶん]の 考[かんが]え 。 伝[つた]え方[かた]と 、 聞[き]き方[かた]を 学[まな]びましょう 。' }))), quiet(mike('wave', 96))), card, box,
    h('div.tiles.fdtiles', FOOD.map(q => h('a.tile.scene-tile', { href: q.page }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, q.icon), h('span', h('strong', { lang: 'ja' }, jp(q.title)), !ja && h('span', q.en), h('small', ja ? jp(q.about.ja) : q.about.en))))), h('p', h('a.btn.wide', { href: '#/food/guide' }, t('guide'))), h('p.muted', t(NOTICE)));
  if (focus >= 0) box.querySelectorAll('button')[focus]?.focus();
}
function guidePage(page, back, ja, t, topic) {
  const nav = h('nav.fdtopics', { 'aria-label': ja ? 'テーマ' : 'Topics' }, TOPICS.map(x => h('a.btn', { href: '#/food/guide/' + x.id, 'aria-current': x.id === topic?.id ? 'page' : null }, t(x.name))));
  if (!topic) return void fill(page, back, h('h1', t('guide')), h('p', t(NOTICE)), nav);
  fill(page, h('a.backlink', { href: '#/food/guide' }, t('guide')), h('h1', t(topic.name)), h('p', t(topic.about)), topic.id === 'help' && h('p.fdreal', t('real')), topic.facts.map(([title, ids]) => h('section', h('h2', t(title)), ids.map(id => fact(id, { ja })))), (topic.links || []).map(([href, name]) => h('p', h('a.btn.wide', { href }, t(name)))), topic.id === 'help' && callLink(t), h('p.muted', t(NOTICE)), nav);
}
/** Everything at #/food. `shell(tab)` gives a page with the app's own frame round it. */
export function foodPage(shell, a, b) {
  const q = FOOD.find(x => x.page === '#/food/' + a); if (q) return void playFood(q.id);
  const page = shell('library', 'fdpage' + (a === 'card' ? ' fdwide' : ''));
  const draw = focus => {
    const ja = onlyJa(), t = x => (typeof x === 'string' ? t({ en: SAY[x][0], ja: SAY[x][1] }) : ja ? jp(x.ja) : x.en), back = h('a.backlink', { href: a ? '#/food' : '#/library/quests' }, a ? t('home') : t({ en: 'Side quests', ja: '寄[よ]り道[みち]' }));
    if (a === 'card') cardPage(page, { ja, back }); else if (a === 'guide') guidePage(page, back, ja, t, TOPICS.find(x => x.id === b)); else if (a) return void go('#/food'); else frontPage(page, back, ja, t, draw, focus);
  }; draw();
}
