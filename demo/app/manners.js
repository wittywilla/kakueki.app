// Manners: photo games and everyday etiquette. The camera is pretend. Nothing here ever asks for the device's camera or photos.
// Everything the app says is a pair, { en, ja }, so it can all be in Japanese at every level. Nothing is timed.
import { h, fill, S, setting, jp, speak, sheet, sayBtn, shuffle, unsaved, dayId, send } from './core.js';
import { arena } from './games.js';
import { plain } from './text.js';
import { mike } from './mascot.js';
import { ROLE } from './cast.js';
import { sfx } from './sound.js';
import { stampPic } from './scenes.js';
import { howEarned } from './stamps.js';
import { wordHelp } from './quest-words.js';
import { place, snap, signPic } from './manners-art.js';
import { RULES, KINDS, LAWYER } from './manners-rules.js';
import { MANNERS } from './manners-list.js';
import { QUESTS } from './quests.js';
import { TAKE } from './manners-take.js';
import { SIGNS } from './manners-sign.js';
import { POSTS } from './manners-post.js';
import { TALKS } from './manners-talk.js';
import { DAILY } from './manners-daily.js';
import { HELP, telLink } from './manners-help.js';
import { withReadings as E, playQuiz, playPost, playTalk } from './manners-play.js';

export const LEVELS = ['NEW', 'N5', 'N4', 'N3', 'N2', 'N1'];
const NAMES = { NEW: ['はじめて', 'New to Japanese'], N5: ['N5', 'Beginner'], N4: ['N4', 'Upper beginner'], N3: ['N3', 'Intermediate'], N2: ['N2', 'Upper intermediate'], N1: ['N1', 'Advanced'] };
const keep = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
// The same choice as in the other activities, so it's only made once.
const onlyJa = () => keep('kk-only-ja') === '1';
const level = () => { const k = keep('kk-manners-level'), mine = setting('level'); return LEVELS.includes(k) ? k : mine === 'N5' && S.cards.size < 30 ? 'NEW' : LEVELS.includes(mine) ? mine : 'N5'; };

// What the app itself says.
const SAY = {
  start: ['Start', '始[はじ]める'], next: ['Next', '次[つぎ]へ'], back: ['Back to the picture', '絵[え]に 戻[もど]る'], look: ['Look around', '周[まわ]りを 見[み]る'],
  take: ['Take it', '撮[と]る'], ask: ['Ask first', '先[さき]に 聞[き]く'], away: ['Put the camera away', 'カメラを しまう'],
  what: ['What will you do?', 'どう しますか 。'], tap: ['Tap a circle to look closer. You can decide whenever you like.', '丸[まる]を 押[お]すと 、 近[ちか]くで 見[み]られます=見る 。 いつでも 決[き]めて いいです 。'],
  near: ['Not quite. Try again.', 'もう 一度[いちど] 、 考[かんが]えて みましょう 。'], why: ['Why?', 'どうして ？'], yes: ['That\'s right.', 'そのとおりです 。'], how: ['How will you ask?', '何[なん]と 言[い]いますか 。'],
  photo: ['Your photo', '撮[と]った 写真[しゃしん]'], kept: ['Camera away', 'カメラは しまいました'], source: ['Source', '出典[しゅってん]'], checked: ['Checked on', '確認[かくにん]した 日[ひ]'],
  english: ['English', '英語[えいご]'], again: ['Play again', 'もう 一度[いちど]'], not: ['Not this one', 'これでは ありません'], home: ['Back to Manners', 'マナーの ページへ'], earned: ['New stamp!', '新[あたら]しい スタンプ ！'], had: ['You have this stamp already', 'この スタンプは もう あります'],
  level: ['Level', 'レベル'], only: ['Japanese only', '日本語[にほんご]だけ'], help: ['If someone filmed you secretly, or you saw it happen', '盗撮[とうさつ]=:secret filming に あった=あう 時[とき] 、 見[み]た=見る 時[とき]'], more: ['Everyday manners', '毎日[まいにち]の マナー'], photos: ['Photo games', '写真[しゃしん]の ゲーム'],
  rules: ['Every rule, and where it comes from', 'ルールと 出典[しゅってん]'], spot: ['first try', '一回[いっかい]で できました'],
};

// One screen with a picture above, or beside, the words. Gives the steps of a game their tools.
function table(title, home = '#/manners') {
  const ja = onlyJa(), lv = level(), g = arena(ja ? plain(title.ja) : title.en, home); let en = lv === 'NEW';
  const pic = h('div.mnpic'), panel = h('div.panel.talkbox.mnsay'), root = h('div.scene.mn', pic, panel); fill(g.stage, root); g.stage.classList.add('sceneplay');
  const tap = info => sheet(info.word, h('div.big', { lang: 'ja' }, info.word, info.kana !== info.word && h('span.reading', info.kana)), !ja && h('p.cue', info.en), sayBtn(info.word));
  const J = (src, o = {}) => jp(src, { tap: o.tap === false ? undefined : tap, more: k => { const e = wordHelp(k.surface); return e && { word: k.surface, kana: k.kana, en: e }; } });
  const t = (x, o) => (typeof x === 'string' ? t({ en: SAY[x][0], ja: SAY[x][1] }, { tap: false }) : ja ? J(x.ja, o) : E(x.en)), say = k => (ja ? plain(SAY[k][1]) : SAY[k][0]);
  const score = g.stage.parentNode.querySelector('.score');
  // English is a help you can switch off, and it isn't there at all in Japanese only.
  const enBtn = h('button.btn.quiet', { 'aria-pressed': String(en), onclick: () => { en = !en; enBtn.setAttribute('aria-pressed', String(en)); panel.querySelectorAll('.tr').forEach(x => (x.hidden = !en)); } }, 'English'); score.replaceWith(h('div.row.tools', !ja && enBtn));
  const live = v => (g.live ? v : new Promise(() => {}));
  const tr = text => !ja && h('p.tr', { hidden: !en }, E(text));
  const line = (who, [text, english], o = {}) => h('div.mnline', h('div', who && h('p.who', ja ? J(who.ja, { tap: false }) : who.en), h('p.sentence', J(text))), o.silent ? null : sayBtn(plain(text), ja ? '聞く' : 'Play audio', () => ({ role: who && ROLE[plain(who.ja)] })), tr(english));
  // Mike is always there, beside what's being said.
  const head = (mood, ...kids) => h('div.mnhead', h('div.mnmike', mike(mood, 64)), h('div.mnbub', kids));
  const show = (...kids) => { fill(panel, ...kids); panel.scrollTop = 0; const f = panel.querySelector('h1,h2'); if (f) { f.tabIndex = -1; f.focus({ preventScroll: true }); } };
  const next = (k = 'next') => new Promise(ok => { const b = h('button.btn.main.wide', { onclick: () => ok() }, t(k)); fill(g.foot, b); }).then(live);
  // The Japanese line with its English under it, as the answers have it. Only the Japanese when that's what you've chosen.
  const two = (x, o) => (ja ? J(x.ja, o) : [h('span.mnja', { lang: 'ja' }, J(x.ja, o)), h('span.mnen', E(x.en))]);
  const draw = code => { const d = h('div.mnart'); d.innerHTML = code; return d; }; // only ever our own drawings
  return { g, ja, lv, pic, panel, J, t, two, say, tr, line, head, show, next, draw, live, fill, rule: id => ruleCard(id, { ja, J, easy: easyAt(lv) }), get en() { return en; } };
}

// A rule, with what kind of rule it is, where it comes from and when that was checked.
function ruleCard(id, { ja, J, easy }) {
  const x = RULES[id], k = KINDS[x.kind];
  return h('aside.mnrule', { 'data-kind': x.kind, 'aria-label': ja ? plain(k.ja) : k.en }, h('p.mnkind', h('i', { 'aria-hidden': 'true' }, k.mark), h('b', ja ? J(k.ja, { tap: false }) : k.en), h('span', ja ? J(k.aboutJa, { tap: false }) : k.about)), h('p', ja ? J(easy ? x.ja : x.full || x.ja) : E(x.en)),
    h('p.mnsrc', h('a', { href: x.src[1], target: '_blank', rel: 'noopener noreferrer' }, h('span', { lang: 'ja' }, x.src[0])), ' ', h('span', ja ? h('span', { lang: 'ja' }, jp('確認[かくにん]'), ` ${x.on}`) : `Checked ${x.on}`)));
}
const easyAt = lv => ['NEW', 'N5', 'N4'].includes(lv);

// ---- May I take this? ----
async function playTake(k) {
  const { g, ja, lv, pic, J, t, two, say, tr, line, head, show, next, draw, live } = k, list = shuffle(TAKE.filter(x => x.level === lv)); let clean = 0;
  for (const [n, x] of list.entries()) {
    const art = draw(place(x.place, x.art)), pins = x.look.map((o, i) => h('button.mnpin', { type: 'button', style: `left:${o.at[0] / 4.8}%;top:${o.at[1] / 3}%`, 'aria-label': `${ja ? plain(o.name.ja) : o.name.en}`, onclick: () => close(o, i) }, h('span', { 'aria-hidden': 'true' }, i + 1)));
    const frameBox = h('i.mnframe', { 'aria-hidden': 'true', style: `left:${x.shot[0] / 4.8}%;top:${x.shot[1] / 3}%;width:${x.shot[2] / 4.8}%;height:${x.shot[3] / 3}%` });
    fill(pic, h('p.vh', t(x.alt, { tap: false })), h('div.mnview', art, frameBox, pins));
    const gone = new Set(); let missed = 0, settle; const done = new Promise(ok => (settle = ok));
    const buttons = () => h('div.mnacts', { role: 'group', 'aria-label': say('what') }, ['take', 'ask', 'away'].map(a => h('button.btn', { type: 'button', 'data-act': a, disabled: gone.has(a), onclick: () => decide(a) }, t(a), gone.has(a) && h('small.mark', t('not')))));
    const main = note => { show(head(note ? 'think' : 'happy', note, h('h2', two(x.goal)), !note && h('p.muted', t('tap'))), x.hear && line(x.hear[0], x.hear[1])); fill(g.foot, buttons()); if (x.hear && !note) speak(plain(x.hear[1][0]), { role: ROLE[plain(x.hear[0].ja)] }); };
    function close(o, i) {
      pins[i].classList.add('seen'); sfx('tap');
      show(head('happy', h('h2', t(o.name, { tap: false })), o.note && h('p', two(o.note))), o.icon && h('div.mnsign', draw(signPic(o.icon))), o.text && h('div.mnboard', line(null, o.text)), h('button.btn.quiet', { onclick: () => { main(missed ? h('p.nearnote', t('near')) : null); } }, t('back')));
    }
    function decide(a) {
      pins.forEach(b => b.classList.remove('seen'));
      if (a === x.answer) { sfx('good'); return settle(); }
      missed++; gone.add(a); sfx('tap'); const who = x.kind;
      main(h('div.nearnote', { role: 'status' }, h('p', h('strong', t('near'))), h('p', who && h('b', ja ? [J(who.ja, { tap: false }), '：'] : who.en + ': '), two(x.why[a]))));
    }
    main(); await done; await live(); pins.forEach(b => (b.disabled = true)); if (!missed) clean++;
    if (x.answer === 'away') frameBox.remove();
    if (x.answer === 'ask') await asking(x); if (x.answer === 'ask' && !x.ask.yes) frameBox.remove();
    const got = x.answer === 'take' || (x.answer === 'ask' && x.ask.yes);
    if (got) { fill(pic, h('figure.mnphoto', draw(snap(x.place, x.art, x.shot)), h('figcaption', t('photo')))); sfx('good'); }
    show(head(got ? 'cheer' : 'proud', h('h2', t('yes')), h('p', { role: 'status' }, two(x.why[x.answer]))), ruleCard(x.rule, { ja, J, easy: easyAt(lv) })); await next();
  }
  return { end: lv, right: clean, of: list.length };

  async function asking(x) {
    const a = x.ask, off = new Set(); let pickOne; const ok = new Promise(done => (pickOne = done));
    const draw1 = note => { show(head('think', h('h2', t('how')), note), h('div.opts', order.map(o => h('button.opt' + (off.has(o) ? '.near' : ''), { disabled: off.has(o), onclick: () => { if (o.ok) return pickOne(o); off.add(o); sfx('tap'); draw1(h('p.nearnote', { role: 'status' }, two(o.note))); } }, h('span', J(o.say[0], { tap: false }), !ja && h('span.tr', { hidden: !k.en }, E(o.say[1]))))))); fill(g.foot); }, order = shuffle(a.options);
    draw1(); const o = await ok; await live(); speak(plain(o.say[0])); show(head('happy', h('h2', J(o.say[0]))), tr(o.say[1]), line(a.reply[0], a.reply[1]), a.after && h('p', two(a.after))); await next();
  }
}

const GAMES = { 'm-take': playTake, 'm-post': playPost(POSTS), 'm-sign': playQuiz(SIGNS, { puzzle: true }), 'm-ask': playTalk(TALKS), ...Object.fromEntries(Object.entries(DAILY).map(([id, list]) => [id, playQuiz(list)])) };

async function finish(k, q, r) {
  const { g, ja, t, J, head } = k, end = q.endings[r.end], first = !S.data.scenes?.[q.id]?.[r.end]; g.quit(); sfx('win');
  S.data.scenes = { ...S.data.scenes, [q.id]: { ...S.data.scenes?.[q.id], [r.end]: (S.data.scenes?.[q.id]?.[r.end] || 0) + 1 } };
  try { const a = await send('scenes', { id: q.id, ending: r.end, day: dayId() }); S.data.scenes = a.scenes; S.data.wallet = a.wallet; } catch (e) { unsaved(e); }
  const count = { en: `You got ${r.right} of ${r.of} on the first try.`, ja: `${r.of}問[もん]の うち 、 ${r.right}問[もん]は 一回[いっかい]で 正解[せいかい]でした 。` };
  fill(document.getElementById('app'), h('main.page.finish.ending.mnend', { tabindex: -1 }, h('div.stamped', mike(end[2], 130), h('div.slam', { 'data-stamp-shown': `s:${q.id}:${r.end}` }, stampPic(q.id, r.end))), h('p.kicker', t(first ? 'earned' : 'had')), h('h1', { lang: 'ja' }, jp(end[0])), !ja && h('p.lead', end[1]), !ja && h('p', h('strong', 'How you earned it: '), howEarned(q.id, r.end) + '.'), r.right ? h('p', t(count)) : null,
    h('p.muted', t(LAWYER)), h('div.stack', h('button.btn.main.wide', { onclick: () => playManners(q.id) }, t('again')), h('a.btn.wide', { href: '#/manners/rules' }, t('rules')), h('a.btn.wide', { href: '#/manners' }, t('home')))));
  scrollTo(0, 0); document.querySelector('.mnend').focus({ preventScroll: true });
}

export async function playManners(id) {
  const q = MANNERS.find(x => x.id === id); if (!q) return void (location.hash = '#/manners');
  const k = table({ en: q.en, ja: q.title }), { t, show, next, head, pic, draw, J, ja } = k;
  fill(pic, h('div.mnview', draw(place(q.cover[0], q.cover[1]))));
  show(head('wave', h('h1.qtitle', J(q.title, { tap: false })), h('p', t(q.about))), h('p.muted', t(LAWYER)), picker()); await next('start');
  // The level or language may have been changed on the first page, so the game starts with its tools made afresh.
  const k2 = (k.g.quit(), table({ en: q.en, ja: q.title })); finish(k2, q, await k2.live(await GAMES[id](k2)));
}

// Level and language, on the front page and before each game.
function picker(redraw) {
  const box = h('div.mnpick'), draw = () => { const lv = level(), ja = onlyJa();
    fill(box, h('div.mnlvls', { role: 'group', 'aria-label': ja ? 'レベル' : 'Level' }, LEVELS.map(x => h('button.btn', { type: 'button', 'aria-pressed': String(x === lv), onclick: () => { keep('kk-manners-level', x); again(); } }, h('b', { lang: 'ja' }, NAMES[x][0]), !ja && h('small', NAMES[x][1])))),
      h('button.mnonly', { type: 'button', role: 'switch', 'aria-checked': String(ja), onclick: () => { keep('kk-only-ja', ja ? '0' : '1'); again(); } }, h('i', { 'aria-hidden': 'true' }), h('span', h('b', { lang: 'ja' }, jp('日本語[にほんご]だけ')), !ja && h('small', 'Japanese only')))); };
  const again = () => { const at = [...box.querySelectorAll('button')].indexOf(document.activeElement); if (redraw) return redraw(at); draw(); box.querySelectorAll('button')[at]?.focus(); }; draw(); return box;
}

// The front page, and the list of rules with their sources.
export function mannersPage(page, tab) {
  const draw = focus => {
    const ja = onlyJa(), lv = level(), J = s => jp(s), t = x => (typeof x === 'string' ? t({ en: SAY[x][0], ja: SAY[x][1] }) : ja ? J(x.ja) : E(x.en));
    if (tab === 'rules') return void fill(page, h('a.backlink', { href: '#/manners' }, t('home')), h('h1', t('rules')), h('p', t(LAWYER)), Object.entries(KINDS).map(([kind, v]) => h('section', h('h2', ja ? J(v.ja) : v.en), h('p.muted', ja ? J(v.aboutJa) : v.about), Object.keys(RULES).filter(id => RULES[id].kind === kind).map(id => ruleCard(id, { ja, J, easy: easyAt(lv) })))));
    // Plain and serious: no Mike, no game, no stamp.
    if (tab === 'help') return void fill(page, h('a.backlink', { href: '#/manners' }, t('home')), h('h1', t('help')), h('p', t(HELP.first)), HELP.parts.map(p => h('section.mnhelp', h('h2', t(p.title)), p.list && h('ul', p.list.map(x => h('li', t(x)))), p.calls && h('ul.mncalls', p.calls.map(c => h('li', h('a.btn', { href: telLink(c.no) }, c.no), h('div', h('strong', t(c.name)), h('p', t(c.about)))))))), ['secret', 'shareprivate', 'childimage'].map(id => ruleCard(id, { ja, J, easy: easyAt(lv) })), h('p.muted', t(HELP.note)), h('p.mnsrc', HELP.src.map(([n, u]) => h('a', { href: u, target: '_blank', rel: 'noopener noreferrer', lang: 'ja' }, n))));
    const tiles = list => h('div.tiles.mntiles', list.map(q => h('a.tile.scene-tile', { href: q.page }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, q.icon), h('span', h('strong', { lang: 'ja' }, jp(q.title)), !ja && h('span', q.en), h('small', ja ? J(q.about.ja) : q.about.en)))));
    const life = QUESTS.filter(q => ['l-gift', 'l-rite'].includes(q.id)); // gifts, weddings and funerals
    const box = picker(draw);
    fill(page, h('a.backlink', { href: '#/library/quests' }, t({ en: 'Side quests', ja: '寄[よ]り道[みち]' })), h('div.phero', h('div', h('h1', t({ en: 'Manners', ja: 'マナー' })), h('p', t({ en: 'Photos, videos and getting along. What\'s the law, what\'s a house rule, and what\'s just kind.', ja: '写真[しゃしん]と 、 人[ひと]との つきあい 。 法律[ほうりつ]と 、 場所[ばしょ]の ルールと 、 マナーの 違[ちが]いが わかります=わかる 。' }))), mike('wave', 96)), box,
      h('h2', t('photos')), tiles(MANNERS.slice(0, 4)), h('h2', t('more')), tiles(MANNERS.slice(4)), h('p', h('a.btn.wide', { href: '#/manners/help' }, t('help'))), h('p', h('a.btn.wide', { href: '#/play/a-manners' }, t({ en: 'Another side quest: Is this how you do it?', ja: 'ほかの 寄[よ]り道[みち] ： マナー 、 これで いい ？' }))), life.map(q => h('p', h('a.btn.wide', { href: '#/play/' + q.id }, ja ? J(q.title) : ['Another side quest: ', q.en]))), h('p', h('a.btn.wide', { href: '#/manners/rules' }, t('rules'))), h('p.muted', t(LAWYER)));
    if (focus >= 0) box.querySelectorAll('button')[focus]?.focus();
  }; draw();
}
