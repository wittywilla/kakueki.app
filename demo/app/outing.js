// The karaoke place and the drugstore: their pages, and the tools every game there is told with.
// Everything the app says is a pair, [Japanese, English], so it can all be in Japanese at every level. Nothing is timed, and a slip is explained and put right.
import { h, fill, S, setting, jp, speak, sheet, sayBtn, shuffle, unsaved, dayId, send } from './core.js';
import { arena } from './games.js';
import { plain } from './text.js';
import { mike } from './mascot.js';
import { ROLE } from './cast.js';
import { sfx, ambience, play } from './sound.js';
import { stampPic } from './scenes.js';
import { howEarned } from './stamps.js';
import { wordHelp } from './quest-words.js';
import { view } from './outing-art.js';
import { OUTINGS, placeOf } from './outing-list.js';
import { RULES, KARAOKE_RULES, DRUG_RULES, CARE, NATIVE } from './outing-rules.js';
import { PEOPLE, LEVELS } from './outing-talk.js';
import { pay } from './outing-pay.js';
import { GAMES } from './outing-games.js';
import { guidePage, GUIDE_TITLE } from './drug-guide.js';
import { GUIDE_NOTE } from './drug-guide-data.js';

const NAMES = { NEW: ['はじめて', 'New to Japanese'], N5: ['N5', 'Beginner'], N4: ['N4', 'Upper beginner'], N3: ['N3', 'Intermediate'], N2: ['N2', 'Upper intermediate'], N1: ['N1', 'Advanced'] };
const keep = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
// The same two choices as in the other activities with levels, so they're only made once.
export const onlyJa = () => keep('kk-only-ja') === '1';
export const level = () => { const k = keep('kk-ride-level'), mine = setting('level'); return LEVELS.includes(k) ? k : mine === 'N5' && S.cards.size < 30 ? 'NEW' : LEVELS.includes(mine) ? mine : 'N5'; };

// What the app itself says.
const SAY = {
  start: ['始[はじ]める', 'Start'], next: ['次[つぎ]へ', 'Next'], go: ['続[つづ]ける', 'Continue'], again: ['もう 一度[いちど]', 'Play again'], done: ['できました', 'Done'],
  near: ['おしい ！', 'Not quite.'], good: ['ばっちり ！', 'Exactly!'], fine: ['それでも いい です 。', 'That works.'], more: ['もう 一度[いちど] 、 考[かんが]えて みましょう 。', 'Give it another try.'],
  what: ['何[なん]と 言[い]いますか 。', 'What will you say?'], play: ['聞[き]く', 'Play audio'], earned: ['新[あたら]しい スタンプ ！', 'New stamp!'], had: ['この スタンプは もう あります 。', 'You have this stamp already'],
  how: ['もらった 理由[りゆう]', 'How you earned it'], source: ['確認[かくにん]した 日[ひ]', 'Checked'], only: ['日本語[にほんご]だけ', 'Japanese only'], level: ['レベル', 'Level'], rules: ['ルールと 出典[しゅってん]', 'The rules, and where they come from'], quests: ['サイドクエスト', 'Side quests'],
  karaoke: ['カラオケ', 'The karaoke place'], drugstore: ['ドラッグストアと 薬局[やっきょく]', 'The drugstore and pharmacy'], stamps: ['スタンプ', 'stamps'], talk: ['声[こえ]に 出[だ]して 、 一緒[いっしょ]に 言[い]って みましょう 。', 'Say the lines aloud as you go. Nobody is listening.'],
};
const ABOUT = {
  karaoke: ['受付[うけつけ]から お会計[かいけい]まで 。 歌[うた]わなくても 楽[たの]しめます 。', 'From the front desk to splitting the bill. You can enjoy all of it without singing a note.'],
  drugstore: ['買[か]い物[もの]から 処方[しょほう]せんまで 。 困[こま]った 時[とき]の 言葉[ことば]を 練習[れんしゅう]します 。', 'From toothpaste to prescriptions, and the words you want when you don\'t feel well.'],
};

const words = src => jp(src);
export const text = (x, ja, o) => { const p = Array.isArray(x) ? x : SAY[x]; return ja ? jp(p[0], o) : p[1]; };
export const str = (x, ja) => { const p = Array.isArray(x) ? x : SAY[x]; return ja ? plain(p[0]) : p[1]; };

// The phone on the wall of a karaoke room: two short electronic rings.
const roomPhone = (c, out) => { for (const at of [0, .55]) for (let i = 0; i < 8; i++) { const t = c.currentTime + at + i * .045, o = c.createOscillator(), g = c.createGain(); o.frequency.value = i % 2 ? 1180 : 960; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.07, t + .008); g.gain.linearRampToValueAtTime(.0001, t + .043); o.connect(g).connect(out); o.start(t); o.stop(t + .05); } };

// One screen: a picture above, or beside, the words. Other activities can borrow it: q.kit brings their own pictures, people, rules and labels.
export function table(q) {
  const kit = q.kit || {}, people = kit.people || PEOPLE, picture = kit.view || view, ja = onlyJa(), lv = level(), g = arena(ja ? plain(q.title) : q.en, '#/' + q.place); let en = lv === 'NEW', slips = 0;
  const pic = h('div.otpic', { 'aria-hidden': 'true' }), panel = h('div.panel.talkbox.otsay'); fill(g.stage, h('div.scene.ot', { 'data-place': q.place, 'data-ja': ja }, pic, panel)); g.stage.classList.add('sceneplay'); if (ja) g.stage.parentNode.querySelector('.x').setAttribute('aria-label', '閉じる'); g.off(() => ambience(null));
  const word = info => sheet(info.word, h('div.big', { lang: 'ja' }, info.word, info.kana !== info.word && h('span.reading', info.kana)), !ja && h('p.cue', info.en), sayBtn(info.word));
  // In kana, あと is "ten minutes left" here. The course only knows 後, "after".
  const J = (src, tap = true) => jp(src, tap ? { tap: (info, k) => word(k.surface === 'あと' ? { ...info, en: wordHelp('あと') } : info), more: k => { const e = wordHelp(k.surface); return e && { word: k.surface, kana: k.kana, en: e }; } } : {});
  const t = (x, o) => text(x, ja, o), s = x => str(x, ja);
  const enBtn = h('button.btn.quiet', { 'aria-pressed': String(en), onclick: () => { en = !en; enBtn.setAttribute('aria-pressed', String(en)); g.stage.querySelectorAll('.tr').forEach(x => (x.hidden = !en)); } }, 'English');
  g.stage.parentNode.querySelector('.score').replaceWith(h('div.row.tools', kit.tools?.(ja), !ja && enBtn));
  const live = v => (g.live ? v : new Promise(() => {})); // leaving simply stops the story here
  const tr = (e, tag = 'p') => !ja && h(tag + '.tr', { hidden: !en }, e);
  const voice = (who, src) => speak(plain(src), { role: who && ROLE[who], el: panel.querySelector('.sentence') });
  const next = (k = 'next') => new Promise(ok => { const b = h('button.btn.main.wide', { onclick: () => ok() }, t(k)); fill(g.foot, b); b.focus({ preventScroll: true }); }).then(live);
  const head = (mood, ...kids) => h('div.othead', h('div.otmike', { 'aria-hidden': 'true' }, mike(mood, 60)), h('div.otbub', kids));
  const show = (...kids) => { fill(panel, ...kids); panel.scrollTop = 0; fill(g.foot); const f = panel.querySelector('h1,h2'); if (f) { f.tabIndex = -1; f.focus({ preventScroll: true }); } };
  const line = (who, src, e) => h('div.otline', h('div', who && h('p.who', ja ? h('span', { lang: 'ja' }, who) : [h('span', { lang: 'ja' }, who), ' ', h('small', people[who])]), h('p.sentence', J(src))), sayBtn(plain(src), s('play'), () => ({ role: who && ROLE[who] })), tr(e));
  const note = (x, kind = 'near') => h('p.otnote', { role: 'status', class: 'otnote ' + kind }, h('strong', t(kind)), ' ', x && t(x));
  const tell = el => { panel.querySelector('.otnote')?.remove(); panel.append(el); el.scrollIntoView({ block: 'nearest' }); };
  const k = {
    g, q, ja, lv, pic, panel, J, t, s, tr, line, head, show, next, live, note, tell, voice, sfx, ambience, get en() { return en; }, pay: yen => pay(k, yen), ring: () => play(roomPhone),
    slip: () => { slips++; }, get slips() { return slips; },
    scene(name, o) { pic.innerHTML = picture(name, o); pic.hidden = false; }, // only ever our own drawings
    scenePlay(on) { g.stage.querySelector('.ot').classList.toggle('busy', on); }, // more room for the hands-on part on small screens
    async say(who, src, e) { show(line(who, src, e)); voice(who, src); await next(); },
    async tellAbout(x, mood = 'happy', rule) { show(head(mood, h('h2', t(x))), rule && ruleCard(rule, ja, kit.rules)); await next(); },
    // Things to say. A slip is crossed out and explained, and then you choose again. Gives back the one you went with.
    async ask(prompt, opts, ...above) {
      const list = shuffle(opts), off = new Set(); let won; const got = new Promise(ok => (won = ok));
      const bs = list.map(o => h('button.opt', { type: 'button', onclick: e => { const b = e.currentTarget; if (o.tone === 'oops') { off.add(o); slips++; b.disabled = true; b.classList.add('near'); b.append(h('span.mark', { 'aria-hidden': 'true' }, '△')); sfx('near'); return tell(note(o.note)); } bs.forEach(x => (x.disabled = true)); b.classList.add('ok'); b.append(h('span.mark', { 'aria-hidden': 'true' }, '✓')); won(o); } }, h('span', J(o.ja, false), !ja && o.en && h('span.tr', { hidden: !en }, o.en))));
      show(head('think', h('h2', t(prompt))), above, h('div.opts', bs)); const o = await live(await got);
      sfx('good'); voice(null, o.ja); panel.querySelectorAll('.opt .tr').forEach(x => (x.hidden = false)); tell(note(o.note, o.tone === 'okay' ? 'fine' : 'good')); await next('go');
      if (o.reply) await k.say(...o.reply); return o;
    },
    // Find a line on something printed. Every line can be picked.
    async read({ prompt, kind = 'notice', title, rows, answer, good, wrong, stamp }) {
      let won; const got = new Promise(ok => (won = ok)); const bs = rows.map((r, i) => h('button.otrow', { type: 'button', onclick: e => { const b = e.currentTarget; if (i !== answer) { slips++; b.disabled = true; b.classList.add('near'); b.append(h('span.mark', { 'aria-hidden': 'true' }, '△')); sfx('near'); return tell(note(wrong || 'more')); } bs.forEach(x => (x.disabled = true)); b.classList.add('ok'); b.append(h('span.mark', { 'aria-hidden': 'true' }, '✓')); won(); } }, h('span', J(r[0], false)), tr(r[1], 'small')));
      show(head('think', h('h2', t(prompt))), h('div.otpaper', { class: 'otpaper ' + kind }, stamp && h('b.otmade', t(['架空[かくう]の 薬[くすり]', 'Made up'])), h('div.ottitle', h('strong', J(title[0], false)), tr(title[1], 'small')), bs));
      await live(await got); sfx('good'); panel.querySelectorAll('.otpaper .tr').forEach(x => (x.hidden = false)); tell(note(good, 'good')); await next('go');
    },
    // A number to work out, with plausible others.
    async number({ prompt, answer, others, unit = ['円[えん]', ' yen'], good }) {
      await k.ask(prompt, [answer, ...others].map(n => ({ ja: `${n.toLocaleString('en')}${unit[0]}`, en: n.toLocaleString('en') + unit[1], tone: n === answer ? 'good' : 'oops', note: n === answer ? good : ['もう 一度[いちど] 、 計算[けいさん]して みましょう 。', 'Work it out once more.'] })));
    },
  };
  return k;
}

export function ruleCard(id, ja, rules = RULES) {
  const x = rules[id]; return h('aside.otrule', h('p', ja ? words(x.ja) : x.en), h('p.otsrc', h('a', { href: x.src[1], target: '_blank', rel: 'noopener noreferrer' }, h('span', { lang: 'ja' }, x.src[0])), ' ', h('span', str('source', ja) + ' ' + x.on)));
}

export async function finish(k, q, end) {
  const { ja, t } = k, [jt, en, mood, story] = q.endings[end], was = S.data.scenes?.[q.id]?.[end] || 0; k.g.quit(); sfx('win');
  S.data.scenes = { ...S.data.scenes, [q.id]: { ...S.data.scenes?.[q.id], [end]: was + 1 } };
  try { const a = await send('scenes', { id: q.id, ending: end, day: dayId() }); S.data.scenes = a.scenes; S.data.wallet = a.wallet; } catch (e) { unsaved(e); }
  const again = h('button.btn.main.wide', { onclick: () => (q.kit?.play || playOuting)(q.id) }, t('again'));
  fill(document.getElementById('app'), h('main.page.finish.ending.otend', { tabindex: -1 }, h('div.stamped', quiet(ja, mike(mood, 130)), h('div.slam', { 'data-stamp-shown': `s:${q.id}:${end}` }, stampPic(q.id, end))), h('p.kicker', t(was ? 'had' : 'earned')), h('h1', words(jt)), !ja && [h('p.lead', en), h('p', h('strong', t('how') + ': '), howEarned(q.id, end) + '.'), h('p', story)],
    q.kit ? q.kit.after?.(ja) : q.place === 'drugstore' && h('p.muted', t(care(q))), h('div.stack', again, h('a.btn.wide', { href: '#/' + q.place }, t(q.kit?.back || q.place)))));
  scrollTo(0, 0); document.querySelector('.otend').focus({ preventScroll: true });
}

// Mike has an English name for screen readers, so he's left out of pages that are all in Japanese.
const quiet = (ja, el) => { if (ja) el.setAttribute('aria-hidden', 'true'); return el; };
export async function playOuting(id) {
  const q = OUTINGS.find(x => x.id === id); if (!q) return void (location.hash = '#/library/quests');
  const k = table(q), { t, head, show, next, J } = k; k.scene(...q.id in COVER ? COVER[q.id] : ['lobby']);
  show(head('wave', h('h1.qtitle', J(q.title, false)), h('p', t([q.about.ja, q.about.en]))), picker(), h('p.muted', t(q.place === 'drugstore' ? care(q) : 'talk'))); await next('start');
  k.g.quit(); const k2 = table(q); finish(k2, q, await k2.live(await GAMES[id](k2))); // afresh, because the level or the language may just have changed
}
const COVER = { 'k-desk': ['lobby'], 'k-remote': ['room', { who: ['shiba', 'rabbit'] }], 'k-turn': ['room', { who: ['shiba', 'rabbit', 'frog'], mic: 0 }], 'k-ten': ['room', { who: ['shiba', 'rabbit'], phone: true }], 'k-sing': ['room', { who: ['frog'], mic: 0 }], 'y-which': ['street'], 'y-shelf': ['aisles'], 'y-label': ['aisles'], 'y-look': ['aisles'], 'y-ask': ['till'], 'y-slip': ['pharmacy'] };

// Level and language, on the front page and before each game.
export function picker(redraw) {
  const box = h('div.otpick'), draw = () => { const lv = level(), ja = onlyJa();
    fill(box, h('div.otlvls', { role: 'group', 'aria-label': str('level', ja) }, LEVELS.map(x => h('button.btn', { type: 'button', 'aria-pressed': String(x === lv), onclick: () => { keep('kk-ride-level', x); again(); } }, h('b', { lang: 'ja' }, NAMES[x][0]), !ja && h('small', NAMES[x][1])))),
      h('button.otonly', { type: 'button', role: 'switch', 'aria-checked': String(ja), onclick: () => { keep('kk-only-ja', ja ? '0' : '1'); again(); } }, h('i', { 'aria-hidden': 'true' }), h('span', h('b', words(SAY.only[0])), !ja && h('small', SAY.only[1])))); };
  const again = () => { const at = [...box.querySelectorAll('button')].indexOf(document.activeElement); if (redraw) return redraw(at); draw(); box.querySelectorAll('button')[at]?.focus(); }; draw(); return box;
}

// The practice for the guide names real ingredients, so it carries the guide's own notice.
const care = q => (q.id === 'y-look' ? [GUIDE_NOTE.ja, GUIDE_NOTE.en] : [CARE.ja, CARE.en]);
export function outingPage(page, place, part) {
  const draw = at => {
    const ja = onlyJa(), t = x => text(x, ja), box = picker(draw); if (part === 'guide' && place === 'drugstore') { box.querySelector('.otlvls').remove(); guidePage(page, { ja, t, s: x => str(x, ja), back: 'drugstore', picker: box }); if (at >= 0) box.querySelectorAll('button')[at]?.focus(); return; } const pic = h('div.otcover', { 'aria-hidden': 'true' }); pic.innerHTML = view(place === 'karaoke' ? 'lobby' : 'street');
    fill(page, h('a.backlink', { href: '#/library/quests' }, t('quests')), h('h1', t(place)), pic, h('p', t(ABOUT[place])), place === 'drugstore' && h('p.otcare', t([CARE.ja, CARE.en])), box,
      place === 'drugstore' && h('div.tiles', h('a.tile.scene-tile', { href: '#/drugstore/guide' }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, '旅'), h('span', h('strong', t(GUIDE_TITLE)), h('small', t(['頭痛[ずつう] 、 かぜ 、 水虫[みずむし] 、 生理[せいり] 用品[ようひん]など', 'Headaches, flu, athlete\'s foot, period products and more. Not medical advice']))))),
      h('div.tiles.ottiles', placeOf(place).map(q => { const n = Object.keys(S.data.scenes?.[q.id] || {}).length, all = Object.keys(q.endings).length; return h('a.tile.scene-tile', { href: q.page }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, q.icon), h('span', h('strong', words(q.title)), !ja && h('span', q.en), h('small', ja ? h('span', { lang: 'ja' }, `${plain(SAY.stamps[0])} ${n}/${all}`) : `${n} of ${all} ${SAY.stamps[1]}`))); })),
      h('h2', t('rules')), (place === 'karaoke' ? KARAOKE_RULES : DRUG_RULES).map(id => ruleCard(id, ja)), h('p.muted', t([NATIVE.ja, NATIVE.en])));
    if (at >= 0) box.querySelectorAll('button')[at]?.focus();
  }; draw();
}
