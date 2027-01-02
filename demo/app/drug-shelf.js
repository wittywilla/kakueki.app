// Find it on the shelf: read the list, pick the aisle from the signs, then the right packet. You can always ask, and asking is never a mistake.
import { h, jp } from './core.js';
import { plain } from './text.js';
import { thing } from './outing-art.js';
import { AISLES, GOODS, LISTS, aisleOf } from './drug-goods.js';
import { tell } from './outing-talk.js';
import { askStaff, atTill } from './drug-shelf-talk.js';

export async function shelfGame(k) {
  const { t, s, J, tr, ja } = k, list = LISTS[k.lv], got = new Set(); let asked = 0; const pic = id => { const el = h('span.otthing', { 'aria-hidden': 'true' }); el.innerHTML = thing(GOODS[id].pic); return el; };
  k.scene('aisles'); k.ambience('supa');
  await k.tellAbout(['買[か]い物[もの]の メモです 。 棚[たな]の 上[うえ]の 看板[かんばん]を 見[み]て 、 探[さが]しましょう 。', 'Here\'s the shopping list. Use the signs over the aisles to find everything.'], 'wave');
  k.scenePlay(true);
  const memo = (now, one) => h('div.otmemo', h('strong', t(['メモ', 'List'])), h('ol', list.filter(x => !one || x === now).map(x => h('li', { class: got.has(x.id) ? 'got' : x === now ? 'now' : '', 'aria-current': x === now ? 'step' : undefined }, h('i', { 'aria-hidden': 'true' }, got.has(x.id) ? '✓' : ''), h('div', J(x.ja), got.has(x.id) && h('span.sr', s(['買[か]いました', 'Found'])), tr(x.en, 'small'))))));
  for (const x of list) {
    const right = aisleOf(x.id);
    for (let here = null; !got.has(x.id);) {
      let won; const act = new Promise(ok => (won = ok)), staff = h('button.btn', { type: 'button', onclick: () => won(['ask']) }, t(['店員[てんいん]さんに 聞[き]く', 'Ask the staff']));
      if (!here) {
        k.scene('aisles'); k.show(h('div.otleft', k.head('think', h('h2', t(['どの 棚[たな]へ 行[い]きますか 。', 'Which aisle will you try?']))), memo(x)), h('div.otside', h('div.otaisles', Object.values(AISLES).map(a => h('button.otsign', { type: 'button', 'data-aisle': a.id, onclick: () => won(['go', a]) }, h('b', { lang: 'ja' }, a.n), h('span', J(a.ja, false), tr(a.en, 'small'))))), staff));
      } else {
        k.scene('aisles', { at: here.id }); k.show(h('div.otleft', k.head('think', h('h2', J(here.ja, false)), tr(here.en)), memo(x, true)), h('div.otside', h('div.otgoods', here.goods.map(id => h('button.otgood', { type: 'button', 'data-good': id, onclick: e => won(['take', id, e.currentTarget]) }, pic(id), h('span', h('strong', J(GOODS[id].name, false)), GOODS[id].kind && h('span.otkind', J(GOODS[id].kind, false)), tr(GOODS[id].en, 'small')), h('b.otprice', jp(`${GOODS[id].yen} 円[えん]`)), here.id === 'medicine' && h('b.otmade', t(['架空[かくう]の 薬[くすり]', 'Made up']))))), h('div.otrow2', h('button.btn', { type: 'button', onclick: () => won(['back']) }, t(['ほかの 棚[たな]へ', 'Another aisle'])), staff)));
      }
      if (x.slip) { k.tell(k.note(x.slip)); x.slip = null; }
      const [what, v] = await k.live(await act);
      if (what === 'back') here = null;
      else if (what === 'go') { here = v; k.sfx('tap'); if (v !== right) { k.slip(); x.slip = [`ここに メモの 物[もの]は なさそうです 。 看板[かんばん]を もう 一度[いちど] 見[み]て みましょう 。`, 'It doesn\'t look like it\'s here. Take another look at the signs.']; } }
      else if (what === 'ask') { asked++; await tell(k, askStaff(k.lv, x, right)); here = right; }
      else if (v === x.id) { got.add(x.id); k.sfx('place'); await k.tellAbout([`「 ${GOODS[v].ja} 」 、 かごに 入[い]れました 。`, `${GOODS[v].en}: in the basket.`], 'happy'); }
      else { k.slip(); k.sfx('near'); x.slip = [`それは 「 ${GOODS[v].ja} 」です 。 棚[たな]に 戻[もど]して 、 メモと 比[くら]べましょう 。`, `That one is "${GOODS[v].en}". Put it back and compare it with the list.`]; }
    }
  }
  k.scenePlay(false); await tell(k, atTill(k.lv)); await k.pay(list.reduce((n, x) => n + GOODS[x.id].yen, 0)); return asked ? 'helped' : 'found';
}
