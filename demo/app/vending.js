// Vending machines: the front page, the facts with their sources, and the start and finish of each game.
// Everything is optional. Money here is pretend, nobody's points are ever used, and nothing is taken away.
import { h, fill, S, jp, unsaved, dayId, send } from './core.js';
import { mike } from './mascot.js';
import { sfx } from './sound.js';
import { stampPic } from './scenes.js';
import { howEarned } from './stamps.js';
import { P, SAY, LEVELS, NAMES, keep, onlyJa, level, easyAt, table, factCard } from './vending-kit.js';
import { GAMES } from './vending-games.js';
import { VENDING } from './vending-list.js';
import { FACTS } from './vending-facts.js';
import { scenePic, kindPic, KIND_IDS } from './vending-pics.js';
import { KINDS } from './vending-quiz.js';

const NOTE = P('The drinks, shops and prices are made up. No native Japanese speaker has checked the Japanese yet.', '飲[の]み物[もの] 、 店[みせ] 、 値段[ねだん] は 、 本当[ほんとう] の もの で は ありません 。 日本語[にほんご] は 、 まだ 日本人[にほんじん] の 確認[かくにん] を 受[う]けて いません 。');
const GROUPS = [[P('At the machine', '自動販売機[じどうはんばいき] の 前[まえ] で'), ['buy', 'pay', 'read', 'exact', 'order']], [P('Puzzles', 'パズル'), ['stock', 'can', 'which']], [P('Talking and stories', '会話[かいわ] と 話[はなし]'), ['help', 'ticket', 'lucky']]];
const SECTIONS = [[P('Paying', '払[はら]い方[かた]'), 'ways card coins coin500 prices coinsonly newnotes oldmoney cashless qrscan qrshow abroad lever nochange'], [P('Reading the machine', '機械[きかい] の 言葉[ことば]'), 'soldout soon colors temps sugar zero barley decaf'], [P('When something goes wrong', '困[こま]った=困る 時[とき]'), 'contact operator address why disaster key'], [P('Your drink', '飲[の]み物[もの]'), 'season season25 shake fizzy microwave hotinside lucky box boxmix'], [P('Other machines', 'ほか の 機械[きかい]'), 'count ticket udon frozen ice juice umbrella capsule capsulebox locker passport']];

const cat = (mood, size, ja) => { const el = mike(mood, size); if (ja) el.setAttribute('aria-label', 'ミケ'); return el; };
async function finish(k, q, r) {
  const { g, ja, t } = k, end = q.endings[r.end], first = !S.data.scenes?.[q.id]?.[r.end]; g.quit(); sfx('finished');
  S.data.scenes = { ...S.data.scenes, [q.id]: { ...S.data.scenes?.[q.id], [r.end]: (S.data.scenes?.[q.id]?.[r.end] || 0) + 1 } };
  try { const a = await send('scenes', { id: q.id, ending: r.end, day: dayId() }); S.data.scenes = a.scenes; S.data.wallet = a.wallet; } catch (e) { unsaved(e); }
  const count = P(`You got ${r.right} of ${r.of} on the first try.`, `${r.of}回[かい] の うち 、 ${r.right}回[かい] 、 一度[いちど] で できました 。`);
  fill(document.getElementById('app'), h('main.page.finish.ending.vmend', { tabindex: -1 }, h('div.stamped', cat(end[2], 130, ja), h('div.slam', { 'data-stamp-shown': `s:${q.id}:${r.end}` }, stampPic(q.id, r.end))), h('p.kicker', t(first ? 'earned' : 'had')), h('h1', { lang: 'ja' }, end[0]), !ja && h('p.lead', end[1]), !ja && h('p', end[3]), !ja && h('p', h('strong', 'How you earned it: '), howEarned(q.id, r.end) + '.'), h('p', t(count)),
    h('div.stack', h('button.btn.main.wide', { onclick: () => playVending(q.id) }, t('again')), h('a.btn.wide', { href: '#/vending/facts' }, t('facts')), h('a.btn.wide', { href: '#/vending' }, t('home')))));
  scrollTo(0, 0); document.querySelector('.vmend').focus({ preventScroll: true });
}

export async function playVending(id) {
  const q = VENDING.find(x => x.id === id); if (!q) return void (location.hash = '#/vending');
  const title = { en: q.en, ja: q.title }, k = table(title), { t, J } = k;
  fill(k.pic, h('div.vmview.wide', k.draw(scenePic({ lucky: id === 'v-lucky', night: id === 'v-help' }))));
  k.show(k.head('wave', h('h1.qtitle', J(q.title, { tap: false })), h('p', t(q.about))), picker()); await k.next('start');
  // The level or language may have been changed just now, so the game starts with its tools made afresh.
  k.g.quit(); const k2 = table(title); finish(k2, q, await k2.live(await GAMES[id](k2)));
}

// Level and language, on the front page and before each game.
function picker(redraw) {
  const box = h('div.vmpick'), draw = () => { const lv = level(), ja = onlyJa();
    fill(box, h('div.vmlvls', { role: 'group', 'aria-label': ja ? 'レベル' : 'Level' }, LEVELS.map(x => h('button.btn', { type: 'button', 'aria-pressed': String(x === lv), onclick: () => { keep('kk-vending-level', x); again(); } }, h('b', { lang: 'ja' }, NAMES[x][0]), !ja && h('small', NAMES[x][1])))),
      h('button.vmonly', { type: 'button', role: 'switch', 'aria-checked': String(ja), onclick: () => { keep('kk-only-ja', ja ? '0' : '1'); again(); } }, h('i', { 'aria-hidden': 'true' }), h('span', h('b', { lang: 'ja' }, jp('日本語[にほんご] だけ')), !ja && h('small', 'Japanese only')))); };
  const again = () => { const at = [...box.querySelectorAll('button')].indexOf(document.activeElement); if (redraw) return redraw(at); draw(); box.querySelectorAll('button')[at]?.focus(); }; draw(); return box;
}

export function vendingPage(page, tab) {
  const draw = focus => {
    const ja = onlyJa(), lv = level(), t = x => { const p = typeof x === 'string' ? SAY[x] : x; return ja ? jp(p.ja) : p.en; }, pic = (cls, code) => { const d = h(cls); d.innerHTML = code; return d; };
    if (tab === 'facts') return void fill(page, h('a.backlink', { href: '#/vending' }, t('home')), h('h1', t('facts')), h('p', t(P('Each one says where it comes from, and when we read it. Machines differ, so go by what\'s written on the one in front of you.', '出典[しゅってん] と 、 確認[かくにん] した=する 日[ひ] も 書[か]いて あります 。 機械[きかい] に よって 違[ちが]う ので 、 目[め] の 前[まえ] の 機械[きかい] の 表示[ひょうじ] を 読[よ]みましょう=読む 。'))),
      SECTIONS.map(([name, ids]) => h('section.vmfacts', h('h2', t(name)), name.en === 'Other machines' && h('div.vmkinds', KIND_IDS.map(id => h('figure', pic('div.vmart', kindPic(id)), h('figcaption', t(KINDS[id]))))), ids.split(' ').map(id => factCard(id, { ja, J: s => jp(s), easy: easyAt(lv), page: true })))), h('p.muted', t(NOTE)));
    const box = picker(draw), tile = q => { const got = S.data?.scenes?.[q.id] || {}, n = LEVELS.filter(l => got[l]).length; return h('a.tile.scene-tile', { href: q.page }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, q.icon), h('span', h('strong', { lang: 'ja' }, jp(q.title)), !ja && h('span', q.en), h('small', ja ? jp(q.about.ja) : q.about.en), n > 0 && h('small', ja ? `スタンプ ${n} / 6` : `${n} of 6 stamps`))); };
    fill(page, h('a.backlink', { href: '#/library/quests' }, t(P('Side quests', '寄[よ]り道[みち]'))), h('div.phero', h('div', h('h1', t(P('Vending machines', '自動販売機[じどうはんばいき]'))), h('p', t(P('Put in a coin, press a button, and hear it fall. Eleven games about Japan\'s most patient shopkeepers.', 'お金[かね] を 入[い]れて 、 ボタン を 押[お]して 、 ガタン 。 十一[じゅういち] の ゲーム が あります 。')))), cat('wave', 96, ja)), pic('div.vmart.vmhero', scenePic({})), box,
      GROUPS.map(([name, ids]) => [h('h2', t(name)), h('div.tiles.vmtiles', ids.map(id => tile(VENDING.find(q => q.id === 'v-' + id))))]), h('p', h('a.btn.wide', { href: '#/vending/facts' }, t('facts'))), h('p.muted', t(NOTE)));
    if (focus >= 0) box.querySelectorAll('button')[focus]?.focus({ preventScroll: true });
  }; draw();
}
export const factIds = SECTIONS.flatMap(s => s[1].split(' ')), unusedFacts = () => Object.keys(FACTS).filter(id => !factIds.includes(id));
