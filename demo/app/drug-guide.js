// The guide to everyday troubles on a trip, and the practice that goes with it. Nothing you open or type is kept.
import { h, fill, jp, sayBtn } from './core.js';
import { plain } from './text.js';
import { TROUBLES, GUIDE_NOTE, GUIDE_SOURCES, GUIDE_HELP, GUIDE_ON, GUIDE_URGENT, GUIDE_FIRST, GUIDE_SHORT } from './drug-guide-data.js';
import { RULES } from './outing-rules.js';
import { QUESTS } from './quests.js';
import { looks } from './drug-looks.js';
export const GUIDE_TITLE = ['旅行中[りょこうちゅう]に 困[こま]ったら', 'Common troubles on a trip: what to look for'];
let opened = false; // until the app is closed or loaded again. Nothing is saved.
const raw = p => p.join(' ').replace(/[\s[\]]/g, '').toLowerCase();
export function guidePage(page, o) {
  const { ja, t, s, back, picker } = o, rule = id => h('p', t([RULES[id].ja, RULES[id].en]), h('br'), h('a', { href: RULES[id].src[1], target: '_blank', rel: 'noopener noreferrer', lang: 'ja' }, RULES[id].src[0]), ' ', h('span.otsrc', `${s('source')} ${RULES[id].on}`));
  const points = x => [h('h2', t(x.title)), h('ul', x.list.map(r => h('li', t(r))))];
  // The emergency pages keep the numbers in one place, once they're in the app.
  const urgent = h('section.ogurgent', points(GUIDE_URGENT), h('p.otsrc', h('a', { href: GUIDE_URGENT.url, target: '_blank', rel: 'noopener noreferrer', lang: 'ja' }, GUIDE_URGENT.src), ' ', h('span', `${s('source')} ${GUIDE_ON}`)), rule('call7119'), QUESTS.some(q => q.id === 'v-emergency') && h('a.btn.wide', { href: '#/abroad/emergency' }, t(['緊急[きんきゅう]の 時[とき]の ページ', 'Emergency numbers and what to say'])));
  const top = [h('a.backlink', { href: '#/drugstore' }, t(back)), h('h1.ogtop', { tabindex: -1 }, t(GUIDE_TITLE)), h('p.otcare', { role: 'note' }, h('strong', t(['大切[たいせつ] ： ', 'Important: '])), t(opened ? GUIDE_SHORT : [GUIDE_NOTE.ja, GUIDE_NOTE.en]))];
  if (!opened) return void fill(page, top, urgent, picker, h('button.btn.main.wide', { type: 'button', 'data-open': '', onclick: () => { opened = true; guidePage(page, o); page.querySelector('h1').focus(); scrollTo(0, 0); } }, t(['分[わ]かりました 。 ガイドを 見[み]る', 'I understand. Open the guide'])));
  const both = (x, tag = 'span') => [h('b', jp(x[0])), !ja && h(tag, x[1])];
  const list = (title, rows) => rows.length > 0 && [h('h3', t(title)), h('ul', rows.map(r => h('li', both(r))))];
  const cards = TROUBLES.map(x => ({ x, find: [x.title, x.say, ...x.signs, ...x.names].map(a => plain(a[0]).replace(/\s/g, '').toLowerCase() + ' ' + raw(a)).join(' '), el: h('details.ogtrouble', { id: 'g-' + x.id }, h('summary', h('span', h('strong', jp(x.title[0])), !ja && h('small', x.title[1]))), h('div.ogin',
    h('h3', t(['こう 言[い]います', 'What to say'])), h('div.ogsay', h('div', h('span', jp(x.say[0])), !ja && h('small', h('br'), x.say[1])), sayBtn(plain(x.say[0]), s('play'))),
    list(['箱[はこ]や 棚[たな]の 言葉[ことば]', 'Words on signs and boxes'], x.signs), list(['成分[せいぶん]の 名前[なまえ]', 'Generic (ingredient) names you may see'], x.names),
    h('h3', t(['買[か]う 前[まえ]に', 'Before you buy'])), x.care.map(c => h('p', t(c))), h('div.ogdoc', h('p', h('strong', t(['店[みせ]では なく 、 医者[いしゃ]へ', 'When it\'s not a job for the shop'])), h('br'), t(x.doctor))), h('p.muted', t(GUIDE_SHORT)),
    h('p.otsrc', x.src.map(k => h('a', { href: GUIDE_SOURCES[k][1], target: '_blank', rel: 'noopener noreferrer', lang: 'ja' }, GUIDE_SOURCES[k][0])).flatMap((a, i) => (i ? [h('br'), a] : [a])), ' ', h('span', `${s('source')} ${GUIDE_ON}`)))) }));
  const none = h('p.muted', { role: 'status' }), box = h('input', { type: 'search', id: 'ogq', autocomplete: 'off', oninput: () => { const q = box.value.trim().toLowerCase().replace(/\s/g, ''); let n = 0; for (const c of cards) { const on = !q || c.find.replace(/\s/g, '').includes(q); c.el.hidden = !on; n += on; } fill(none, n ? '' : t(['見[み]つかりません 。 薬剤師[やくざいし]に 聞[き]いて みましょう 。', 'Nothing found. Try asking the pharmacist.'])); } });
  fill(page, top, urgent, h('section.ogfirst', points(GUIDE_FIRST), QUESTS.some(q => q.id === 'f-say') && h('a.btn.wide', { href: '#/food/card' }, t(['食[た]べ物[もの]の アレルギーを 見[み]せる カード', 'A card that shows your food allergies'])), h('p.otsrc', h('a', { href: GUIDE_SOURCES.text[1], target: '_blank', rel: 'noopener noreferrer', lang: 'ja' }, GUIDE_SOURCES.text[0]), ' ', h('span', `${s('source')} ${GUIDE_ON}`))),
    picker, h('a.btn.wide', { href: '#/drugstore/look' }, t(['練習[れんしゅう]する', 'Practice these words'])), h('div.ogfind', h('label', { for: 'ogq' }, t(['探[さが]す', 'Search, in English or Japanese'])), box), none, cards.map(c => c.el),
    h('h2', t(['日本[にほん]に 薬[くすり]を 持[も]って 来[く]る 前[まえ]に', 'Before you bring medicine to Japan'])), rule('border'),
    h('h2', t(['助[たす]けて くれる 所[ところ]', 'Who can help'])), GUIDE_HELP.map(x => h('p', t([x[0], x[1]]), h('br'), h('a', { href: x[3], target: '_blank', rel: 'noopener noreferrer' }, h('span', { lang: 'ja' }, x[2])))));
}

export async function lookGame(k) {
  k.scene('aisles'); await k.tellAbout([GUIDE_NOTE.ja, GUIDE_NOTE.en], 'conductor');
  for (const q of looks(k.lv, k.ja)) await k.ask(q.prompt, q.opts, q.name && h('p.sentence.songgap', k.J(q.name[0], false)));
  return k.slips ? 'pointed' : 'ready';
}
