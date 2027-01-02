// "How are you, really?": the lessons' front page, the calm page of people to talk to, and a gentle heads-up before the heavier stories.
// Language only. Nothing here asks about, scores or saves how the learner is. Only "finished" is saved, as for any other lesson.
import { h, fill, go, S, $app, sheet, jp } from './core.js';
import { plain } from './text.js';
import { mike } from './mascot.js';
import { table, finish, picker, ruleCard, text, str, onlyJa } from './outing.js';
import { HEART } from './heart-list.js';
import { view } from './heart-art.js';
import { PEOPLE } from './heart-talk.js';
import { HEART_RULES, CARE, KEPT, NATIVE } from './heart-rules.js';
import { TALES } from './heart-tales.js';
import { tell } from './outing-talk.js';
import { TALK_LINES, TALK_ON } from './talk-lines.js';
import { HEADS } from './heart-heads.js';

const SAY = {
  title: ['心[こころ]の 話[はなし]', 'How are you, really?'], lead: ['だれでも 、 つらい 日[ひ]が あります 。 それを 話[はな]す 言葉[ことば]を 、 一緒[いっしょ]に 練習[れんしゅう]しましょう 。', 'Everybody has hard days. Here are the words for talking about them, and for listening.'],
  talk: ['話[はな]したい 時[とき]は', 'If you need to talk'], talkLead: ['困[こま]って いる こと 、 つらい ことを 、 聞[き]いて くれる 人[ひと]が います 。 小[ちい]さい ことでも 大丈夫[だいじょうぶ]です 。', 'These people are there to listen, in Japan and elsewhere. It doesn\'t have to be an emergency, and you don\'t have to know what to say.'],
  now: ['命[いのち]が 危[あぶ]ない 時[とき]は 、 すぐに 電話[でんわ]して ください 。 日本[にほん]では 、 救急車[きゅうきゅうしゃ]は 119 、 警察[けいさつ]は 110です 。', 'If somebody\'s life is in danger right now, call for help first. In Japan, that\'s 119 for an ambulance and 110 for the police.'],
  friend: ['友[とも]だちや 家族[かぞく] 、 先生[せんせい]に 話[はな]しても いいです 。', 'A friend, a relative, a teacher or a doctor can be a good first person, too.'],
  japan: ['日本[にほん]で', 'In Japan'], languages: ['英語[えいご]と ほかの 言葉[ことば]', 'In English and other languages'], young: ['子供[こども]と 若[わか]い 人[ひと]', 'Children and teenagers'], work: ['働[はたら]く 人[ひと]', 'About work'], world: ['日本[にほん]の 外[そと]で', 'Outside Japan'],
  who: ['だれが', 'For'], cost: ['お金[かね]', 'Cost'], hours: ['時間[じかん]', 'Hours'], lang: ['言葉[ことば]', 'Language'], more: ['ほかに', 'Also'], jst: ['日本[にほん]の 相談先[そうだんさき]の 時間[じかん]は 、 日本[にほん]時間[じかん]です 。', 'Hours for services in Japan are in Japan time.'],
  site: ['公式[こうしき]サイト', 'Official site'], chat: ['チャット', 'Chat'], read: ['確認[かくにん]した 日[ひ]', 'Checked'], change: ['時間[じかん]は 変[か]わる ことが あります 。 新[あたら]しい 時間[じかん]は 、 公式[こうしき]サイトで 見[み]られます 。', 'Hours can change. Each official site has the latest.'],
  offline: ['この ページは 、 インターネットが なくても 読[よ]めます 。 サイトと チャットには 、 インターネットが 必要[ひつよう]です 。', 'This page works without a connection. The sites and chats need one.'],
  start: ['始[はじ]める', 'Start'], skip: ['今日[きょう]は やめる', 'Skip it'], skipNote: ['やめても 、 何[なに]も 減[へ]りません 。 記録[きろく]も 残[のこ]りません 。', 'Skipping costs nothing and isn\'t recorded.'], rules: ['本当[ほんとう]の ことと 出典[しゅってん]', 'The facts, and where they come from'], quests: ['サイドクエスト', 'Side quests'], back: ['心[こころ]の 話[はなし]', 'How are you, really?'],
  stories: ['漫画[まんが]と アニメ', 'Manga and anime'], done: ['終[お]わりました', 'Finished'], other: ['英語[えいご]でも 読[よ]む', 'Show in English'], close: ['閉[と]じる', 'Close'], open: ['アプリを 開[ひら]く', 'Open Kakueki'], heads: ['読[よ]む 前[まえ]に', 'Before you start'],
};
const T = (k, ja = onlyJa()) => text(Array.isArray(k) ? k : SAY[k], ja), s = (k, ja = onlyJa()) => str(Array.isArray(k) ? k : SAY[k], ja);

// ---------- If you need to talk ----------
const dial = n => 'tel:' + n.replace(/[^\d+]/g, '');
function card(x, ja) {
  const row = (k, v) => v && h('div.htrow', h('dt', T(k, ja)), h('dd', text(v, ja)));
  return h('li.htline', h('h3', ja ? jp(x.name) : x.en, !ja && !/^[\w\s-]+$/.test(x.name) && h('small', jp(x.name))), x.place && h('p.htplace', text(x.place, ja)),
    h('div.htgo', x.tel && h('a.btn.main', { href: dial(x.tel), 'aria-label': `${ja ? plain(x.name) : x.en}, ${x.tel}` }, h('span', { 'aria-hidden': 'true' }, '☎ '), h('b', x.tel)), x.chat && h('a.btn', { href: x.chat, target: '_blank', rel: 'noopener noreferrer' }, T('chat', ja)), x.link && h('a.btn.main', { href: x.link, target: '_blank', rel: 'noopener noreferrer' }, x.link.replace(/^https:\/\/|\/$/g, ''))),
    h('dl', row('who', x.who), row('hours', x.hours), row('cost', x.cost), row('lang', x.lang), row('more', x.more)),
    h('p.otsrc', h('a', { href: x.url, target: '_blank', rel: 'noopener noreferrer' }, T('site', ja)), h('span', ` · ${s('read', ja)} ${x.on}`)));
}
// An empty data-lock keeps parental controls away from everything in it: a chat or a helpline's own page never waits for a PIN.
// The list itself. In Japanese only, one press shows it in English: nobody should have to study to find help.
function talkBody() {
  const box = h('div.httalk', { 'data-lock': '' }); let ja = onlyJa();
  const draw = () => fill(box, h('p.htnow', T('now', ja)), h('p', T('talkLead', ja)), h('p', T('friend', ja)), onlyJa() && h('button.btn.wide', { type: 'button', lang: ja ? 'en' : 'ja', onclick: () => { ja = !ja; draw(); box.querySelector('button').focus(); } }, ja ? 'Show in English' : '日本語で 見る'),
    ['japan', 'languages', 'young', 'work', 'world'].map(k => h('section', h('h2', T(k, ja)), h('ul.htlines', TALK_LINES[k].map(x => card(x, ja))))), h('p.muted', T('jst', ja)), h('p.muted', T('change', ja)), h('p.muted', T('offline', ja)));
  draw(); return box;
}
export const talkPage = page => fill(page, h('a.backlink', { href: '#/heart' }, T('back')), h('h1', T('talk')), talkBody());
// The same page with nothing else around it, for somebody who isn't signed in, or whose account can't be reached.
export const talkAlone = () => { fill($app(), h('main.page', { tabindex: -1 }, h('a.backlink', { href: '/' }, T('open')), h('h1', T('talk')), talkBody())); document.title = s('talk') + ' · Kakueki'; };
// The same list over whatever is open, so nobody loses their place.
export const talkSheet = () => { sheet(s('talk'), h('h2', T('talk')), talkBody()); const b = document.querySelector('#sheet-root .sheet-in')?.lastChild; if (b) fill(b, T('close')); document.querySelector('#sheet-root dialog')?.classList.add('htsheet'); };
export const talkBtn = (cls = '.quiet') => h('button.btn.httalkbtn' + cls, { type: 'button', onclick: talkSheet }, T('talk'));

// ---------- The lessons ----------
const KIT = { view, people: PEOPLE, rules: HEART_RULES, back: SAY.back, tools: () => talkBtn(), play: playHeart, after: ja => h('div', h('p.muted', text([CARE.ja, CARE.en], ja)), talkBtn('.wide')) };
const choices = (onStart, onSkip) => h('div.hteven', h('button.btn', { type: 'button', onclick: onStart }, T('start')), h('button.btn', { type: 'button', onclick: onSkip }, T('skip')));
const COVER = { 'h-feel': ['home', { cups: 1 }], 'h-notok': ['home', { time: 'rain', who: ['shiba'], cups: 1 }], 'h-listen': ['bench', { cups: 1 }], 'h-words': ['cafe'], 'h-tell': ['office', { meet: 1 }], 'h-visit': ['desk'], 'h-form': ['form'] };
export async function playHeart(id) {
  const q0 = HEART.find(x => x.id === id); if (!q0) return void go('#/heart'); const q = { ...q0, kit: KIT };
  const k = table(q); k.scene(...COVER[id]); const leave = () => { k.g.quit(); go('#/heart'); };
  k.show(k.head('wave', h('h1.qtitle', k.J(q.title, false)), h('p', k.t([q.about.ja, q.about.en]))), h('p.htheads', text(HEADS[id].note, k.ja)), picker(() => { k.g.quit(); playHeart(id); }));
  await k.live(await new Promise(ok => fill(k.g.foot, choices(ok, leave), h('p.muted.htskip', T('skipNote')))));
  k.g.quit(); const k2 = table(q); finish(k2, q, await k2.live(await tell(k2, TALES[id][k2.lv])));
}
export function heartPage(page) {
  const draw = at => {
    const ja = onlyJa(), box = picker(draw), pic = h('div.otcover', { 'aria-hidden': 'true' }), face = mike('wave', 64); pic.innerHTML = view('bench', { cups: 1 }); if (ja) face.setAttribute('aria-hidden', 'true');
    fill(page, h('a.backlink', { href: '#/library/quests' }, T('quests')), h('h1', T('title')), pic, h('p', T('lead')), h('a.htopen', { href: '#/heart/talk' }, face, h('span', h('strong', T('talk')), h('small', text(['電話[でんわ]と チャット 。 インターネットが なくても 見[み]られます 。', 'Phone lines and chats, kept on this device'], ja)))), h('p.otcare', text([CARE.ja, CARE.en], ja)), box,
      h('div.tiles.ottiles', HEART.map(q => h('a.tile.scene-tile', { href: q.page }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, q.icon), h('span', h('strong', jp(q.title)), !ja && h('span', q.en), S.data.scenes?.[q.id] && h('small', T('done')))))),
      h('h2', T('stories')), h('div.tiles.ottiles', Object.entries(HEADS).filter(([id]) => /^(m-h|a-heart)-/.test(id)).map(([, x]) => h('a.tile.scene-tile', { href: x.to }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, x.to.includes('anime') ? '映' : '漫'), h('span', h('strong', jp(x.title)), !ja && h('span', x.en), h('small', x.level))))),
      h('h2', T('rules')), Object.keys(HEART_RULES).map(id => ruleCard(id, ja, HEART_RULES)), h('p.muted', text([KEPT.ja, KEPT.en], ja)), h('p.muted', text([NATIVE.ja, NATIVE.en], ja)));
    if (at >= 0) box.querySelectorAll('button')[at]?.focus();
  }; draw();
}

// ---------- A heads-up before a manga or an anime ----------
// Two buttons of the same size and color. Skipping goes back to the shelf, and nothing is noted down.
export function withHeads(id, shelf, open) {
  const x = HEADS[id]; if (!x) return open(id); const here = location.hash;
  const start = () => { open(id); const put = () => { const head = document.querySelector('.phead'); if (location.hash !== here) return true; if (!head) return false; if (!head.querySelector('.httalkbtn')) head.append(talkBtn()); return true; }; if (!put()) { const o = new MutationObserver(() => put() && o.disconnect()); o.observe($app(), { childList: true, subtree: true }); } };
  fill($app(), h('main.page.htbefore', { tabindex: -1 }, mike('wave', 96), h('p.kicker', T('heads')), h('h1', jp(x.title)), !onlyJa() && h('p.lead', x.en), h('p', text(x.note, onlyJa())), h('p.muted', text([CARE.ja, CARE.en], onlyJa())), choices(start, () => go(shelf)), h('p.muted', T('skipNote')), talkBtn('.wide'))); scrollTo(0, 0); document.querySelector('.htbefore').focus({ preventScroll: true });
}
