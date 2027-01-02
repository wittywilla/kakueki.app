// Paying at the end of an outing, with the story card from story-card.js. Pretend yen only, and the learner's own points are never touched.
import { h } from './core.js';
import { storyCard, storyReader } from './story-card.js';
export async function pay(k, yen) {
  const o = await k.ask(['お支払[しはら]いは どう しますか 。', 'How will you pay?'], [
    { tone: 'good', ja: '現金[げんきん]で お願[ねが]いします 。', en: 'Cash, please.', note: ['お金[かね]は トレイに 置[お]きます 。 手渡[てわた]しでなくて いいです 。', 'Put the money on the little tray. You don\'t hand it over.'], way: 'cash' },
    { tone: 'good', ja: 'ICカードで お願[ねが]いします 。', en: 'With my IC card, please.', note: ['店員[てんいん]さんが 準備[じゅんび]したら 、 カードを かざします 。', 'Hold up your card once the clerk has it ready.'], way: 'card' }]);
  if (o.way !== 'card') return k.say('店員', 'ちょうど お預[あず]かりします 。 ありがとう ございました 。', 'That\'s exactly right. Thank you very much.');
  const card = storyCard({ yen: yen + 620 }), r = storyReader({ card, fare: yen, onBeep: () => k.sfx('beep'), idle: [k.J(`${yen}円[えん]です 。 カードを かざして ください 。`), k.tr(`That's ${yen.toLocaleString('en')} yen. Hold up your card.`, 'span')], after: () => [k.J('ありがとう ございました 。'), k.tr('Thank you very much.', 'span')] });
  k.show(k.head('happy', h('h2', k.t(['カードを かざしましょう 。', 'Hold your card to the reader.']))), r.el, h('div.row.center', h('button.btn.quiet', { type: 'button', onclick: e => { e.currentTarget.disabled = true; r.press(); } }, k.t(['ここを 押[お]しても いいです', 'Tap without dragging']))));
  if (k.ja) r.el.querySelector('.story-card').setAttribute('aria-label', 'ものがたりカード');
  await k.live(await r.done); if (k.ja) r.el.querySelector('.story-card').setAttribute('aria-label', 'ものがたりカード'); await k.next();
}
