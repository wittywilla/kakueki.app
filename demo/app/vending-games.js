// The eleven vending machine games. Each gives back { end, right, of }: the level played, and how many went right first time.
// Nothing is timed, nothing needs dragging, and a wrong turn can always be put right.
import { h, shuffle, sayBtn } from './core.js';
import { plain } from './text.js';
import { sfx } from './sound.js';
import { ROLE } from './cast.js';
import { folk } from './daily-art.js';
import { P, SAY, choose, useMachine, signList, easyAt, NOW } from './vending-kit.js';
import { DRINKS, drinkSvg } from './vending-goods.js';
import { makeMachine, sum, slotSpot, W, H, coinPic, machineSvg, panelSvg, markSvg } from './vending-machine.js';
import { storyCard, payItem, itemPic } from './vending-card.js';
import { PAY, HAVE, TAG, mix, takesIt, whyNot, signLine } from './vending-pay.js';
import { signPic, kindPic, drinkPic, scenePic } from './vending-pics.js';
import { EXACT, ORDERS, STOCK, CANS, fits, holds } from './vending-rounds.js';
import { HELP, TICKETS, LUCKY, ticketsRight } from './vending-talks.js';
import { BUY, READ, WHICH, KINDS } from './vending-quiz.js';

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const coins = list => list.map(x => (Array.isArray(x) ? { n: x[1], fresh: x[0] === 'new' } : { n: x }));
const drinkName = id => P(DRINKS[id].name[1], DRINKS[id].name[0]);
const view = (k, code, cls = '') => h('div.vmview' + cls, k.draw(code));
const count = (k, n, of) => of > 1 && h('p.vmcount', `${n} / ${of}`);
// The last screen of a round: what was right, why, and something true about it.
const well = async (k, { title = 'yes', body, fact, label, mood = 'cheer', pic }) => { if (pic) k.fill(k.pic, pic); k.show(k.head(mood, h('h2', k.t(title)), body), fact && k.fact(fact)); await k.next(label); };
const ASK = {
  hint: P('Hint', 'ヒント'), restart: P('Start over', '最初[さいしょ] から やり直[なお]す'), goal: P('Your goal', 'する こと'), words: P('Show the words', '文[ぶん] を 見[み]る'), pay: P('Pay', '払[はら]う'), paid: P('On the tray', 'トレー の お金[かね]'), none: P('Nothing yet.', 'まだ 何[なに]も ありません 。'),
  clue: P('Another clue', '次[つぎ] の ヒント'), hand: P('Hand over your ticket', '食券[しょっけん] を 渡[わた]す'), cancel: P('Cancel and get your money back', '取[と]り消[け]し ・ 返却[へんきゃく]'), call: P('Call the number', '電話[でんわ] を かける'), sticker: P('Look at the sticker', 'シール を 見[み]る'), del: P('Delete', '消[け]す'), ok: P('That\'s the number', 'この 番号[ばんごう] で いい'),
};

// ---- Buy a drink ----
// What's left to do, worked out from how things stand, so a hint always fits. Also used by the tests.
export const wanting = (x, hands) => { const left = [...x.want], odd = []; for (const id of hands) { const s = x.slots.find(q => q.id === id), i = left.findIndex(w => fits(w, { ...s, state: '' }, DRINKS[id])); if (i < 0) odd.push(id); else left.splice(i, 1); } return { left, odd }; };
export const bought = (x, m, hands, spilled = 0) => { const { left, odd } = wanting(x, hands); return !left.length && !odd.length && !m.credit && !m.tray.length && !m.flap.length && !(x.exact && spilled); };
export function hintFor(x, m, hands, card, tried) {
  const { left } = wanting(x, hands); if (m.flap.length) return P('Your drink is waiting. Take it from the flap at the bottom left.', '左下[ひだりした] の 取[と]り出[だ]し口[ぐち] から 、 飲[の]み物[もの] を 取[と]って ください 。');
  if (m.tray.length) return P('There\'s money in the tray at the bottom right. Take it.', '右下[みぎした] の おつり口[ぐち] に 、 お金[かね] が あります 。 取[と]って ください 。');
  if (!left.length) return P('Turn the lever to get the rest of your money back.', 'レバー を 回[まわ]して 、 残[のこ]り の お金[かね] を 取[と]りましょう=取る 。');
  const i = m.slots.findIndex(s => fits(left[0], s, DRINKS[s.id])), s = m.slots[i], n = drinkName(s.id);
  if (card && !m.credit && (card.balance >= s.price || !tried) && x.path.some(p => p[0] === 'tap')) return m.picked === i ? P('Now touch your card to the reader.', 'カード を タッチ して ください 。') : P(`Press the button for the ${n.en.toLowerCase()}.`, `${n.ja} の ボタン を 押[お]して ください 。`);
  return m.credit >= s.price ? P(`Press the button for the ${n.en.toLowerCase()}.`, `${n.ja} の ボタン を 押[お]して ください 。`) : P(`The ${n.en.toLowerCase()} is ¥${s.price}. Put in ¥${s.price - m.credit} more.`, `${n.ja} は ${s.price}円[えん] です 。 あと ${s.price - m.credit}円[えん] 入[い]れて ください 。`);
}
export const startBuy = x => { const m = makeMachine({ slots: x.slots, pay: x.pay, ...(x.box && { box: x.box }) }); for (const n of x.left || []) m.insert(n); return { m, purse: coins(x.purse), card: x.card ? storyCard(x.card) : null }; };
async function playBuy(k) {
  const list = BUY[k.lv]; let right = 0;
  for (const [n, x] of list.entries()) {
    let clean = true, over = false;
    while (!over) over = await new Promise(ok => {
      const { m, purse, card } = startBuy(x); let spilled = 0, tried = false;
      const use = useMachine(k, m, { purse, card, box: true, on: e => {
        if (e.type === 'no' && e.why === 'low') tried = true; if (m.bought && m.tray.length) spilled = 1;
        if (e.type === 'took' && wanting(x, use.hands).odd.length) { clean = false; use.tell(P('That isn\'t the one. It happens! Start over and try again.', 'ほか の 飲[の]み物[もの] でした ね 。 最初[さいしょ] から やり直[なお]しましょう 。')); }
        else if (x.exact && spilled) { clean = false; use.tell(P('Some change came out. Start over, and try to make it come out even.', 'お釣[つ]り が 出[で]ました=出る 。 最初[さいしょ] から やり直[なお]しましょう 。')); }
        else if (bought(x, m, use.hands, spilled)) { use.stop(); k.g.after(() => ok(true), calm() ? 0 : 500); }
      } });
      k.show(k.head('happy', count(k, n + 1, list.length), h('h2', k.t(x.goal))), use.note, h('div.vmtools', use.lookBtn, h('button.btn.quiet', { type: 'button', 'data-do': 'hint', onclick: () => { clean = false; use.tell(hintFor(x, m, use.hands, card, tried)); } }, k.t(ASK.hint)), h('button.btn.quiet', { type: 'button', 'data-do': 'restart', onclick: () => { use.stop(); ok(false); } }, k.t(ASK.restart))));
      k.fill(k.pic, use.el); k.fill(k.g.foot, use.purseBox);
      if (x.left) use.tell(P(`¥${m.credit} in the machine.`, `今[いま] 、 ${m.credit}円[えん] 入[はい]って います 。`));
    }).then(k.live);
    if (clean) right++; sfx('right'); await well(k, { fact: x.fact, pic: x.want.length ? h('div.vmpeople', x.path.filter(a => a[0] === 'press').filter((a, i, all) => all.findIndex(b => b[1] === a[1]) === i).map(a => view(k, drinkPic(a[1]), '.can'))) : view(k, scenePic({}), '.wide') });
  }
  return { end: k.lv, right, of: list.length };
}

// ---- Read the machine ----
async function playRead(k) {
  const list = READ[k.lv]; let right = 0;
  for (const [n, q] of list.entries()) {
    k.fill(k.pic, h('div.vmsign', { role: 'img', 'aria-label': q.sign[1].join(' '), lang: 'ja' }, k.draw(signPic(q.sign))));
    const { o, missed } = await choose(k, { heading: q.ask, opts: q.opts, top: () => count(k, n + 1, list.length) }); if (!missed) right++;
    await well(k, { body: h('p', k.J(o.t[0]), !k.ja && h('span.tr', { hidden: !k.en }, ' ' + o.t[1])), fact: q.fact });
  }
  return { end: k.lv, right, of: list.length };
}

// ---- Will it take this? ----
// What's left to do, from how things stand, so a hint always fits.
export function payHint(x, m) {
  const i = m.slots.findIndex(s => s.id === x.want), n = drinkName(x.want), s = m.slots[i], way = x.path.find(p => p[0] === 'use' || p[0] === 'scan'); if (m.flap.length) return P('Your drink is waiting. Take it from the flap at the bottom left.', '左下[ひだりした] の 取[と]り出[だ]し口[ぐち] から 、 飲[の]み物[もの] を 取[と]って ください 。');
  if (way && !m.credit) { const tag = TAG[way[1]]; return way[0] === 'use' && m.picked !== i ? P(`Press the button for the ${n.en.toLowerCase()} first.`, `先[さき] に 、 ${n.ja} の ボタン を 押[お]して ください 。`) : P(`Use this one: ${tag.en.replace(/^(?!IC|E-)./, c => c.toLowerCase())}.`, `これ を 使[つか]って ください ： ${tag.ja} 。`); }
  return m.credit >= s.price ? P(`Press the button for the ${n.en.toLowerCase()}.`, `${n.ja} の ボタン を 押[お]して ください 。`) : P(`The ${n.en.toLowerCase()} is ¥${s.price}. Put in ¥${s.price - m.credit} more, in something the signs allow.`, `${n.ja} は ${s.price}円[えん] です 。 あと ${s.price - m.credit}円[えん] 、 使[つか]える お金[かね] で 入[い]れて ください 。`);
}
export const startPay = (x, item = payItem) => ({ m: makeMachine({ slots: x.slots, pay: mix(x.mix) }), purse: coins(x.purse), items: x.items.map(i => item(i)) });
const havePic = id => (TAG[id] ? itemPic(payItem(id, 1000)) : (() => { const d = h('div.vmitem', { 'aria-hidden': 'true' }); d.innerHTML = coinPic(id === 'coin' ? 500 : 1000, 54); return d; })());
async function playPay(k) {
  const list = PAY[k.lv]; let right = 0;
  for (const [n, x] of list.entries()) {
    const top = count(k, n + 1, list.length);
    if (x.type === 'pick') {
      // Each machine is shown by the part where you pay, and the button says what its signs say.
      const opts = [x.is, ...x.others].map(id => { const q = mix(id), m = makeMachine({ slots: [], pay: q }); return { t: signLine(q), art: panelSvg(m), panel: 1, ok: id === x.is, id, note: whyNot(q, x.have) }; });
      k.fill(k.pic); const { missed } = await choose(k, { heading: x.ask, opts, top: () => [top, h('ul.vmhave', x.have.map(id => h('li', havePic(id), h('span', k.t(HAVE[id])))))] }); if (!missed) right++;
      const m = makeMachine({ slots: [], pay: mix(x.is) }); await well(k, { body: signList(k, m), fact: { coins: 'coinsonly', cash: 'newnotes', ic: 'ways', scan: 'qrscan', touch: 'card', noBill: 'abroad', app: 'card', oldE: 'ways' }[x.is], pic: h('div.vmpanel.big', k.draw(panelSvg(m))) });
    } else if (x.type === 'what') {
      const sign = h('div.vmsign', k.draw(signPic(x.sign))); k.fill(k.pic, sign);
      const { missed } = await choose(k, { heading: x.ask, opts: x.opts, top: () => [top, x.text && h('p', k.t(x.text))] }); if (!missed) right++; await well(k, { fact: { NEW: 'coinsonly', N5: 'coins', N4: 'card', N3: 'abroad', N2: 'nochange', N1: 'abroad' }[k.lv] });
    } else {
      let clean = true, over = false;
      while (!over) over = await new Promise(ok => {
        const { m, purse, items } = startPay(x), done = () => use.hands.includes(x.want) && !m.credit && !m.tray.length && !m.flap.length;
        const use = useMachine(k, m, { purse, items, box: true, on: e => {
          if (e.type === 'refused' || (e.type === 'no' && !['short', 'choose', 'pick', 'cash', 'low'].includes(e.why))) clean = false;
          if (e.type === 'took' && e.id !== x.want) { clean = false; use.tell(P('That isn\'t the one. It happens! Start over and try again.', 'ほか の 飲[の]み物[もの] でした ね 。 最初[さいしょ] から やり直[なお]しましょう 。')); }
          else if (done()) { use.stop(); k.g.after(() => ok(true), calm() ? 0 : 500); } else if (e.type === 'took' && (m.credit || m.tray.length)) use.tell(P('Got it. Now get your change, too.', '取[と]りました=取る 。 お釣[つ]り も 取[と]って ください 。'));
        } });
        k.show(k.head('happy', top, h('h2', k.t(x.goal))), use.note, h('div.vmtools', use.lookBtn, h('button.btn.quiet', { type: 'button', 'data-do': 'hint', onclick: () => { clean = false; use.tell(use.hands.includes(x.want) ? P('Turn the lever if there\'s money left in the machine, and take your change from the tray.', 'レバー を 回[まわ]して 、 お釣[つ]り を 取[と]って ください 。') : payHint(x, m)); } }, k.t(ASK.hint)), h('button.btn.quiet', { type: 'button', 'data-do': 'restart', onclick: () => { use.stop(); ok(false); } }, k.t(ASK.restart))));
        k.fill(k.pic, use.el); k.fill(k.g.foot, use.purseBox); use.tell(P('Look at the signs before you pay. Trying the wrong thing costs nothing.', '払[はら]う 前[まえ] に 、 表示[ひょうじ] を 見[み]ましょう=見る 。 間違[まちが]えて も 大丈夫[だいじょうぶ] です 。'));
      }).then(k.live);
      if (clean) right++; sfx('right'); const m = makeMachine({ slots: [], pay: mix(x.mix) });
      await well(k, { body: signList(k, m), fact: { coins: 'coinsonly', cashless: 'cashless', noBill: 'coinsonly', scan: 'qrscan', old: 'newnotes', touch: 'card', down: 'card', ic: 'ways', full: 'qrshow', oldApp: 'newnotes', tapOnly: 'cashless', oldIc: 'ways' }[x.mix], pic: h('div.vmpeople', view(k, drinkPic(x.want), '.can')) });
    }
  }
  return { end: k.lv, right, of: list.length };
}

// ---- Exact change ----
async function playExact(k) {
  const list = EXACT[k.lv], shown = ['NEW', 'N5'].includes(k.lv) || k.silent(); let right = 0;
  for (const [n, x] of list.entries()) {
    let missed = false, words = shown; const purse = coins(x.purse).sort((a, b) => b.n - a.n), tray = [];
    await new Promise(ok => {
      const money = (from, to, label) => { const groups = new Map(); for (const c of from) groups.set(c.n, (groups.get(c.n) || 0) + 1); return h('div.vmpile', { role: 'group', 'aria-label': k.say(label) }, h('h3', k.t(label)), h('div.vmpurse', [...groups].map(([v, q]) => { const b = h('button.vmmoney', { type: 'button', 'data-id': label === 'purse' ? 'p' + v : 't' + v, 'aria-label': k.ja ? `${v}円、${q}枚` : `${v} yen, ${q}`, onclick: () => { from.splice(from.findIndex(c => c.n === v), 1); to.push({ n: v }); sfx('coin-drop'); draw(b.dataset.id); } }); b.innerHTML = coinPic(v, 40); b.append(h('span', h('b', `${v}円`), h('small', `×${q}`))); return b; }), !from.length && h('p.muted', k.t(label === 'purse' ? 'empty' : ASK.none)))); };
      const note = h('div', { role: 'status' });
      const draw = focus => {
        const paid = sum(tray.map(c => c.n)); k.fill(k.pic, h('div.vmpay', money(tray, purse, ASK.paid), h('p.vmtotal', { role: 'status' }, easyAt(k.lv) && k.lv !== 'N4' ? `${paid}円` : tray.length ? k.ja ? `${tray.length}枚` : `${tray.length} ${tray.length === 1 ? 'coin' : 'coins'}` : ''), money(purse, tray, 'purse')));
        k.fill(k.g.foot, h('button.btn.main.wide', { disabled: !tray.length, onclick: () => check(paid) }, k.t(ASK.pay))); if (focus) (k.pic.querySelector(`[data-id="${focus}"]`) || k.pic.querySelector('.vmmoney'))?.focus({ preventScroll: true });
      };
      const check = paid => {
        if (paid === x.n && !(x.not && tray.some(c => c.n === x.not))) { sfx('right'); return ok(); }
        missed = true; sfx('nearly'); k.fill(note, h('p.nearnote', k.t(paid === x.n ? P('The amount\'s right, but listen again: there\'s a coin you were asked not to use.', '金額[きんがく] は 合[あ]って います 。 でも 、 使[つか]わない=使う 硬貨[こうか] が あります 。') : paid < x.n ? P(`That's ¥${paid}. It isn't enough yet. Listen again.`, `${paid}円[えん] です 。 まだ 足[た]りません=足りる 。 もう 一度[いちど] 聞[き]いて ください 。`) : P(`That's ¥${paid}. It's too much, and the shop has no change. Listen again.`, `${paid}円[えん] です 。 多[おお]すぎます=多い 。 お釣[つ]り が ありません 。`))));
      };
      const top = () => { k.show(k.head('happy', count(k, n + 1, list.length), h('h2', k.t(P('Pay the exact amount.', 'ちょうど の お金[かね] を 出[だ]して ください 。')))), words ? k.line(null, x.say) : h('div.vmhear', h('button.btn', { type: 'button', onclick: () => k.hearIt(null, x.say[0]) }, k.t('hear')), h('button.btn.quiet', { type: 'button', onclick: () => { words = true; top(); } }, k.t(ASK.words))), note); };
      top(); draw(); k.hearIt(null, x.say[0]);
    }).then(k.live);
    if (!missed) right++; k.show(k.head('cheer', h('h2', k.t(P(`¥${x.n} exactly.`, `ちょうど ${x.n}円[えん] です 。`)))), k.line(null, x.say)); await k.next();
  }
  return { end: k.lv, right, of: list.length };
}

// ---- What does everyone want? ----
const LOOK = { ハル: 'shiba', メイ: 'rabbit', 佐藤: 'bear', 鈴木: 'penguin', 部長: 'tanuki', おばあさん: 'sheep', 子供: 'hedgehog', ケン: 'redpanda', 店員: 'bear', 電話: 'penguin', お客様: 'owl', 田中: 'fox', 山本: 'cat' };
// Two people in the same game never share a face. The elderly lady has glasses and a shawl, and the child is small.
const GLASSES = '<g fill="#FFFFFF22" stroke="#F2C14E" stroke-width="1.8"><circle cx="-10" cy="-5" r="7"/><circle cx="10" cy="-5" r="7"/><path d="M-3-5q3-2 6 0" fill="none"/></g>';
export const person = name => folk(LOOK[name] || 'bear', 0, name === '子供' ? 11 : 0, name === '子供' ? .8 : 1, { sit: true, ...(name === 'おばあさん' && { on: GLASSES, coat: '#9A78B5' }) });
const portrait = (k, who, size = '') => h('div.vmwho' + size, k.draw(`<svg viewBox="-36 -70 72 130" aria-hidden="true">${person(plain(who.ja))}</svg>`));
async function playOrder(k) {
  const x = ORDERS[k.lv], n = x.list.length, shown = ['NEW', 'N5'].includes(k.lv) || k.silent(); let right = 0;
  for (const [i, o] of x.list.entries()) {
    let words = shown; await new Promise(ok => { const draw = () => { k.fill(k.pic, h('div.vmpeople', portrait(k, o.who, '.big'))); k.show(k.head('happy', count(k, i + 1, n), h('h2', k.t(x.at)), h('p', k.t(P('Listen, and remember what they want.', 'よく 聞[き]いて 、 覚[おぼ]えて ください 。')))), words ? k.line(o.who, o.say) : h('div.vmhear', h('p.who', k.t(o.who)), h('button.btn', { type: 'button', onclick: () => k.hearIt(o.who, o.say[0]) }, k.t('hear')), h('button.btn.quiet', { type: 'button', onclick: () => { words = true; draw(); } }, k.t(ASK.words)))); k.next().then(ok); }; draw(); k.hearIt(o.who, o.say[0]); }).then(k.live);
  }
  for (const [i, o] of x.list.entries()) {
    // Somebody already put the money in, so this one is all about listening.
    const m = makeMachine({ slots: x.slots, many: true, pay: mix({ NEW: 'cash', N5: 'icE', N4: 'old', N3: 'touch', N2: 'full', N1: 'oldE' }[k.lv]) }); m.credit = 1000; let missed = false, peek = false;
    await new Promise(ok => {
      const again = h('div'), note = h('div', { role: 'status' });
      const use = useMachine(k, m, { on: e => {
        if (e.type !== 'took') return; const s = m.slots.find(q => q.id === e.id);
        if (fits(o.want, { ...s, state: '' }, DRINKS[e.id])) { use.stop(); return k.g.after(ok, calm() ? 0 : 400); }
        missed = true; m.credit = 1000; use.redraw(); sfx('nearly'); k.fill(note, h('p.nearnote', k.t(P('That\'s kind, but it isn\'t what they asked for. You can keep that one. Listen again.', 'ありがとう 。 でも 、 ちょっと 違[ちが]います=違う 。 もう 一度[いちど] 聞[き]いて ください 。'))));
      } });
      k.show(k.head('happy', count(k, i + 1, n), h('h2', k.t(P(`Buy a drink for ${o.who.en.replace(/^Your /, 'your ').replace(/^An? /, 'the ')}.`, `${o.who.ja}${['子供', '部長', 'おばあさん', 'お客様'].includes(plain(o.who.ja)) ? '' : ' さん'} の 飲[の]み物[もの] を 買[か]って ください 。`)))), use.note, note, again, h('div.vmtools', h('button.btn.quiet', { type: 'button', onclick: () => { k.hearIt(o.who, o.say[0]); if (peek || k.silent()) k.fill(again, k.line(o.who, o.say)); peek = true; } }, k.t('hear')), use.lookBtn));
      k.fill(k.pic, use.el); k.fill(k.g.foot); use.tell(P('The money\'s already in. Press a button, then take the drink.', 'お金[かね] は もう 入[はい]って います 。 ボタン を 押[お]して 、 飲[の]み物[もの] を 取[と]って ください 。'));
    }).then(k.live);
    if (!missed) right++; sfx('right'); k.fill(k.pic, h('div.vmpeople', portrait(k, o.who, '.big'), view(k, drinkPic(x.slots.find(s => fits(o.want, s, DRINKS[s.id])).id), '.can'))); k.hearIt(o.who, o.thanks[0]);
    k.show(k.head('cheer', h('h2', k.t('yes'))), k.line(o.who, o.thanks), k.line(o.who, o.say)); await k.next();
  }
  return { end: k.lv, right, of: n };
}

// ---- Stock the machine ----
async function playStock(k) {
  const x = STOCK[k.lv]; k.fill(k.pic, view(k, scenePic({ cold: k.lv === 'NEW' || k.lv === 'N5' }), '.wide'));
  const first = await choose(k, { heading: x.first.q, opts: x.first.opts }); let right = first.missed ? 0 : 1, missed = false;
  const where = { ...x.fixed }, size = x.items.length; let held = null;
  const at = i => Object.keys(where).find(d => where[d] === i), marks = new Map();
  await new Promise(ok => {
    const art = h('div.vmart'), wrap = h('div.vmmachine', { role: 'group', 'aria-label': k.ja ? '自動販売機の棚' : 'Shelves of the machine' }), rack = h('div.vmpurse.vmrack', { role: 'group', 'aria-label': k.ja ? '飲み物' : 'Drinks to put in' }), clues = h('ol.vmclues'), note = h('p.vmnow', { role: 'status' });
    const spots = Array.from({ length: size }, (_, i) => { const [a, b, w, hh] = slotSpot(i); return h('button.vmhit', { type: 'button', style: `left:${a / W * 100}%;top:${b / H * 100}%;width:${w / W * 100}%;height:${hh / H * 100}%`, onclick: () => put(i) }); });
    const check = h('button.btn.main', { type: 'button', onclick: () => { const bad = x.clues.filter(c => !holds(c.rule, where, x.hot)); marks.clear(); x.clues.forEach(c => marks.set(c, !bad.includes(c))); draw(); if (!bad.length) { sfx('right'); return ok(); } missed = true; sfx('nearly'); k.fill(note, k.t(P('Almost there. The notes marked △ don\'t fit yet.', 'もう 少[すこ]し です 。 △ の メモ を もう 一度[いちど] 読[よ]んで ください 。'))); } }, k.t('check'));
    function put(i) {
      const d = at(i); if (d && x.fixed?.[d] !== undefined) return k.fill(note, k.t(P('That one\'s already in the right place.', 'それ は もう 正[ただ]しい 場所[ばしょ] に あります 。')));
      if (!held && !d) return k.fill(note, k.t(P('Choose a drink first.', '先[さき] に 飲[の]み物[もの] を 選[えら]んで ください 。')));
      if (d) delete where[d]; if (held) { where[held] = i; sfx('place'); } marks.clear(); held = held ? null : d; k.fill(note, held ? k.t(P(`You picked up the ${drinkName(held).en.toLowerCase()}. Choose a place.`, `${drinkName(held).ja} を 取[と]りました=取る 。 場所[ばしょ] を 選[えら]んで ください 。`)) : ''); draw();
    }
    const draw = () => {
      const m = makeMachine({ slots: Array.from({ length: size }, (_, i) => ({ id: at(i), hot: x.hot.includes(i) })) }); art.innerHTML = machineSvg(m);
      spots.forEach((b, i) => { const d = at(i), r = (i >> 2) + 1, c = i % 4 + 1; b.classList.toggle('open', !!held && !d); b.setAttribute('aria-label', k.ja ? `上から${r}段目、左から${c}番目、${x.hot.includes(i) ? 'あったかい' : 'つめたい'}、${d ? plain(DRINKS[d].name[0]) : '空き'}` : `Row ${r}, place ${c}, ${x.hot.includes(i) ? 'hot' : 'cold'}, ${d ? DRINKS[d].name[1] : 'empty'}`); });
      const left = x.items.filter(d => where[d] === undefined), had = rack.contains(document.activeElement);
      k.fill(rack, left.map(d => h('button.vmmoney.vmdrink', { type: 'button', 'aria-pressed': String(held === d), onclick: () => { held = held === d ? null : d; sfx('pick'); k.fill(note, held ? k.t(P('Now choose a place in the machine.', '機械[きかい] の 中[なか] の 場所[ばしょ] を 選[えら]んで ください 。')) : ''); draw(); } }, k.draw(drinkPic(d)), h('span', k.J(DRINKS[d].name[0], { tap: false }), !k.ja && h('small.tr', { hidden: !k.en }, DRINKS[d].name[1])))), !left.length && check); if (had) (rack.querySelector('[aria-pressed=true]') || rack.querySelector('button'))?.focus({ preventScroll: true });
      k.fill(clues, x.clues.map(c => h('li', { 'data-ok': marks.has(c) ? (marks.get(c) ? '1' : '0') : null }, h('span', k.J(c.say.ja), !k.ja && h('span.tr', { hidden: !k.en }, c.say.en)), marks.has(c) && h('b', { 'aria-label': marks.get(c) ? (k.ja ? '正しい' : 'fits') : (k.ja ? 'まだ' : 'not yet') }, marks.get(c) ? '✓' : '△'))));
    };
    wrap.append(art, ...spots); k.fill(k.pic, h('div.vmstand', wrap)); k.fill(k.g.foot, rack); k.show(k.head('happy', h('h2', k.t(P('Put each drink in its place.', '飲[の]み物[もの] を 正[ただ]しい 場所[ばしょ] に 入[い]れて ください 。')))), clues, note); draw();
  }).then(k.live);
  if (!missed) right++; await well(k, { title: P('Everything\'s in its place.', '全部[ぜんぶ] 、 正[ただ]しい 場所[ばしょ] です 。'), fact: k.lv === 'N1' || k.lv === 'N4' ? 'season25' : 'season', pic: view(k, scenePic({ cold: k.lv === 'NEW' || k.lv === 'N5' }), '.wide') });
  return { end: k.lv, right, of: 2 };
}

// ---- Mystery can ----
async function playCan(k) {
  const list = CANS[k.lv]; let right = 0;
  for (const [n, x] of list.entries()) {
    let seen = 1; k.fill(k.pic, view(k, drinkSvg(x.id, { blank: true }), '.can'));
    const { missed } = await choose(k, { heading: P('What\'s inside?', '中[なか] は 何[なん] です か 。'), mood: 'think', opts: x.opts, top: fresh => {
      const box = h('div.vmlabel'), draw = () => k.fill(box, count(k, n + 1, list.length), x.clues.slice(0, seen).map(c => k.line(null, c)), seen < x.clues.length && h('button.btn.quiet', { type: 'button', onclick: () => { seen++; draw(); box.querySelectorAll('.vmline').item(seen - 1)?.querySelector('button')?.focus({ preventScroll: true }); } }, k.t(ASK.clue))); if (!fresh) seen = Math.min(seen + 1, x.clues.length); draw(); return box;
    } });
    if (!missed) right++; k.fill(k.pic, view(k, drinkSvg(x.id), '.can')); k.show(k.head('cheer', h('h2', k.t(drinkName(x.id)))), x.clues.map(c => k.line(null, c))); await k.next();
  }
  return { end: k.lv, right, of: list.length };
}

// Somebody says something, and you choose what to say back.
async function talk(k, turns, at) {
  let clean = 0; for (const u of turns) { at?.(u); k.hearIt(u.who, u.say[0]); if (u.enter) { if (!await u.enter(u)) clean++; continue; } const { o, missed } = await choose(k, { heading: 'what', opts: u.opts, top: () => k.line(u.who, u.say) }); if (!missed) clean++; k.hearIt(null, o.t[0]); } return clean;
}

// ---- Help! It ate my coin ----
async function playHelp(k) {
  const x = HELP[k.lv], m = makeMachine({ slots: 'mizu ocha orange cola black cocoa corn milktea'.split(' ').map((id, i) => ({ id, hot: i > 3 })), pay: mix({ NEW: 'coins', N5: 'icE', N4: 'cash', N3: 'oldE', N2: 'touch', N1: 'full' }[k.lv]) }), stickers = { number: x.number };
  const use = useMachine(k, m, { stickers, quiet: true }), sign = h('div.vmsign', k.draw(signPic(['contact', ['お問い合わせ', '機械番号 ' + x.number]])));
  k.fill(k.pic, use.el); k.show(k.head('gasp', h('h2', k.t(x.what)), h('p', k.t(x.call ? P('Look for the sticker with a phone number.', '電話[でんわ] 番号[ばんごう] の シール を 探[さが]して ください 。') : P('Tell them what happened.', '何[なに] が あった=ある か 、 話[はな]して ください 。'))))); await k.next(x.call ? ASK.call : 'next'); use.stop();
  const keypad = u => new Promise(ok => {
    let typed = '', missed = false; const out = h('output.vmtyped', { 'aria-live': 'polite' }, '____'), note = h('div', { role: 'status' }), draw = () => { out.textContent = typed.padEnd(4, '_'); send.disabled = typed.length !== 4; }, add = d => { if (typed.length < 4) { typed += d; sfx('beep'); draw(); } };
    const send = h('button.btn.main.wide', { disabled: true, onclick: () => { if (typed === x.number) { sfx('right'); off(); return ok(missed); } missed = true; sfx('nearly'); typed = ''; draw(); k.fill(note, h('p.nearnote', k.t(P('That\'s not the number on the sticker. Look for 機械番号.', 'シール の 番号[ばんごう] と 違[ちが]います=違う 。 「 機械[きかい] 番号[ばんごう] 」 を 見[み]て ください 。')))); } }, k.t(ASK.ok));
    const key = e => { if (/^\d$/.test(e.key)) add(e.key); else if (e.key === 'Backspace') { typed = typed.slice(0, -1); draw(); } }, off = () => removeEventListener('keydown', key); addEventListener('keydown', key); k.g.off(off);
    k.fill(k.pic, sign); k.show(k.head('happy', h('h2', k.t(P('Give them the machine\'s number.', '機械[きかい] の 番号[ばんごう] を 言[い]って ください 。')))), k.line(u.who, u.say), note, out, h('div.vmkeys', { role: 'group', 'aria-label': k.ja ? '数字' : 'Numbers' }, [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(d => h('button.btn', { type: 'button', onclick: () => add(d) }, d)), h('button.btn.quiet', { type: 'button', onclick: () => { typed = typed.slice(0, -1); draw(); } }, k.t(ASK.del)))); k.fill(k.g.foot, send);
  }).then(k.live);
  const turns = x.turns.map(u => (u.enter ? { ...u, enter: keypad } : u)), right = await talk(k, turns, u => !u.enter && k.fill(k.pic, h('div.vmpeople', portrait(k, u.who, '.big'))));
  k.fill(k.pic, view(k, scenePic({}), '.wide')); await well(k, { title: x.end, fact: 'contact' }); return { end: k.lv, right, of: turns.length };
}

// ---- Beef bowl ticket ----
// Whether the order can be paid for, and with what: used by the tests too.
export const ticketCash = x => x.money.filter(c => { const n = Array.isArray(c) ? c[1] : c; return n <= 1000 && takesIt(x.pay, n < 1000 ? 'coin' : Array.isArray(c) ? 'fresh' : 'bill'); }).map(c => (Array.isArray(c) ? c[1] : c));
async function playTicket(k) {
  const x = TICKETS[k.lv]; let clean = true, got = null;
  while (!got) got = await new Promise(ok => {
    const purse = coins(x.money).sort((a, b) => b.n - a.n), items = (x.items || []).map(([kind, yen]) => payItem(kind, yen)); let credit = 0, held = [], basket = [], tickets = [], where = null; const note = h('p.vmnow', { role: 'status' }), tell = p => k.fill(note, k.t(p)), total = () => sum(basket.map(b => b.price)), box = h('div.vmticket', { role: 'group', 'aria-label': k.ja ? '券売機' : 'Ticket machine' });
    const give = n => { let out = []; for (const v of [1000, 500, 100, 50, 10]) while (n >= v) { out.push({ n: v }); n -= v; } purse.push(...out); purse.sort((a, b) => b.n - a.n); };
    const done = back => { tickets = basket; basket = []; credit = 0; held = []; give(back); sfx('vending'); tell(back ? P(`Your ticket's out. Your change is ¥${back}.`, `食券[しょっけん] が 出[で]ました=出る 。 お釣[つ]り は ${back}円[えん] です 。`) : P('Your ticket\'s out.', '食券[しょっけん] が 出[で]ました=出る 。')); };
    const early = () => (x.to && !where ? P('First, press whether you\'re eating here or taking it out.', '先[さき] に 、 店内[てんない] か 持[も]ち帰[かえ]り か 、 選[えら]んで ください 。') : x.first === 'choose' && tickets.length ? P('You already have your tickets. Hand them over, or start over.', '食券[しょっけん] は もう あります 。 渡[わた]す か 、 最初[さいしょ] から やり直[なお]して ください 。') : null);
    const pay = c => {
      const why = c.n >= 1000 && !(x.pay.bills ?? 'both') ? (x.pay.coins === false ? 'nocash' : 'nobills') : x.pay.coins === false ? 'nocash' : c.n > 1000 ? 'big' : c.fresh && x.pay.bills === 'old' ? 'fresh' : ''; if (why) { sfx('nearly'); return tell(NOW[why]()); }
      if (x.first === 'choose' && (tickets.length || !basket.length)) return tell(early() || P('Choose what you\'d like first.', '先[さき] に 料理[りょうり] を 選[えら]んで ください 。'));
      purse.splice(purse.indexOf(c), 1); held.push(c); credit += c.n; sfx('coin-drop');
      if (x.first !== 'choose') tell(P(`¥${credit} in the machine. The buttons you can press are lit.`, `今[いま] 、 ${credit}円[えん] です 。 ランプ が ついた=つく ボタン を 押[お]して ください 。`)); else if (credit >= total()) done(credit - total()); else tell(P(`¥${total() - credit} more, please.`, `あと ${total() - credit}円[えん] です 。`)); draw();
    };
    const card = c => {
      if (!takesIt(x.pay, c.kind)) { sfx('nearly'); return tell(NOW[x.pay.ways.length ? 'kind' : 'nocard']()); } if (tickets.length || !basket.length) return tell(early() || P('Choose what you\'d like first.', '先[さき] に 料理[りょうり] を 選[えら]んで ください 。')); if (credit) return tell(NOW.cash());
      if (c.balance < total()) { sfx('nearly'); return tell(NOW.low(0, { need: total() - c.balance })); } if (c.spend) c.spend(total()); sfx('beep'); done(0); draw();
    };
    const press = b => {
      sfx('machine-button'); const wait = early(); if (wait) return tell(wait); if (b.state) return tell(P('That one\'s sold out.', 'それ は 売[う]り切[き]れ です 。'));
      if (x.first === 'choose') { const i = basket.indexOf(b); if (i >= 0) basket.splice(i, 1); else basket.push(b); tell(basket.length ? P(`That comes to ¥${total()}. Now pay.`, `${total()}円[えん] です 。 お金[かね] を 払[はら]って ください 。`) : P('Choose what you\'d like.', '料理[りょうり] を 選[えら]んで ください 。')); return draw(); }
      if (credit < b.price) return tell(credit ? P(`¥${b.price - credit} more for that one.`, `あと ${b.price - credit}円[えん] 必要[ひつよう] です 。`) : P('Put your money in first.', '先[さき] に お金[かね] を 入[い]れて ください 。')); credit -= b.price; held = []; tickets.push(b); sfx('vending'); tell(P(`A ticket slides out. ¥${credit} left in the machine.`, `食券[しょっけん] が 出[で]ました=出る 。 残[のこ]り は ${credit}円[えん] です 。`)); draw();
    };
    const back = () => { sfx('coin-drop'); const n = credit; if (held.length) { purse.push(...held); purse.sort((a, b) => b.n - a.n); } else give(credit); credit = 0; held = []; basket = []; tell(n ? P(`¥${n} came back.`, `${n}円[えん] 、 戻[もど]りました=戻る 。`) : P('There\'s nothing to give back.', '戻[もど]る お金[かね] は ありません 。')); draw(); };
    const hand = () => { if (credit) return tell(P('Don\'t forget your change. Press the cancel button first.', 'お釣[つ]り を 忘[わす]れないで=忘れる ください 。 先[さき] に 返却[へんきゃく] の ボタン を 押[お]しましょう=押す 。')); if ((!x.to || where === x.to) && ticketsRight(x.want, tickets.map(b => b.id), x.buttons)) { sfx('right'); return ok(tickets); } clean = false; sfx('nearly'); tell(P('Those aren\'t quite the right tickets. Read the order again, and start over.', '注文[ちゅうもん] と 違[ちが]います=違う 。 もう 一度[いちど] 読[よ]んで 、 最初[さいしょ] から やり直[なお]して ください 。')); };
    const side = (id, p) => h('button', { type: 'button', 'data-id': id, 'aria-pressed': String(where === id), class: where ? '' : 'lit', onclick: () => { if (tickets.length) return tell(early() || P('Your tickets are already out. Start over to change this.', '食券[しょっけん] は もう 出[で]ました=出る 。 変[か]える 時[とき] は 、 最初[さいしょ] から やり直[なお]して ください 。')); sfx('machine-button'); where = id; tell(x.first === 'choose' ? P('Now choose what you\'d like.', '次[つぎ] に 、 料理[りょうり] を 選[えら]んで ください 。') : P('Now put your money in.', '次[つぎ] に 、 お金[かね] を 入[い]れて ください 。')); draw(); } }, k.J(p.ja, { tap: false }), !k.ja && h('small.tr', { hidden: !k.en }, p.en));
    const draw = () => {
      const was = document.activeElement?.dataset?.id, [sign, en] = signLine(x.pay), marks = x.pay.ways;
      k.fill(box, h('p.vmshop', { lang: 'ja' }, x.sign), x.to && h('div.vmwhere', side('here', P('Eat here', '店内[てんない]')), side('out', P('Take out', 'お持[も]ち帰[かえ]り'))), h('div.vmmenu', x.buttons.map(b => h('button', { type: 'button', 'data-id': b.id, 'aria-pressed': x.first === 'choose' ? String(basket.includes(b)) : null, class: !b.state && (!x.to || where) && (x.first === 'choose' || credit >= b.price) ? 'lit' : '', onclick: () => press(b) }, k.J(b.name[0], { tap: false }), !k.ja && h('small.tr', { hidden: !k.en }, b.name[1]), h('b', b.state ? k.t('out') : `${b.price}円`)))),
        h('div.vmtakes', marks.map(w => k.draw(markSvg(w), '.vmmark')), h('p', k.J(sign), !k.ja && h('small.tr', { hidden: !k.en }, en))),
        h('div.vmpayrow', h('output', { 'aria-label': k.ja ? '金額' : 'Amount' }, `${x.first === 'choose' && !credit ? total() : credit}円`), h('button.btn.quiet', { type: 'button', 'data-id': 'back', onclick: back }, k.t(ASK.cancel))), h('div.vmslips', tickets.map(b => h('span.vmslip', { lang: 'ja' }, h('small', '食券'), k.J(b.name[0], { tap: false }), ` ${b.price}円`)), tickets.length > 0 && h('button.btn.main', { type: 'button', 'data-id': 'hand', onclick: hand }, k.t(ASK.hand))));
      const groups = new Map(); for (const c of purse) { const id = c.n + (c.fresh ? 'f' : ''); groups.set(id, [...(groups.get(id) || []), c]); }
      k.fill(k.g.foot, h('div.vmpurse', { role: 'group', 'aria-label': k.say('purse') }, [...groups].map(([id, cs]) => { const { n, fresh } = cs[0], b = h('button.vmmoney', { type: 'button', 'data-id': 'm' + id, 'aria-label': k.ja ? `${fresh ? '新しい' : ''}${n}円、${cs.length}枚` : `${fresh ? 'New ' : ''}${n} yen, ${cs.length} left`, onclick: () => pay(cs[0]) }); b.innerHTML = coinPic(n, 40); b.append(h('span', h('b', `${n}円`), h('small', `×${cs.length}`), fresh && h('small', k.ja ? '新しい' : 'new'))); return b; }),
        items.map(c => h('button.vmmoney', { type: 'button', 'data-id': c.kind, 'aria-label': k.say(TAG[c.kind]) + (c.balance < Infinity ? (k.ja ? `、${c.balance}円` : `, ${c.balance} yen on it`) : ''), onclick: () => card(c) }, itemPic(c), h('span', c.balance < Infinity && h('b', `${c.balance}円`), h('small', k.t(TAG[c.kind], { tap: false }))))), !purse.length && !items.length && h('p.muted', k.t('empty'))));
      if (was) document.querySelector(`.player [data-id="${was}"]`)?.focus({ preventScroll: true });
    };
    k.show(k.head('happy', h('p.vmcount', k.t(x.shop)), h('h2', k.t(x.goal))), note, h('div.vmtools', h('button.btn.quiet', { type: 'button', 'data-do': 'restart', onclick: () => ok(null) }, k.t(ASK.restart)))); k.fill(k.pic, box); draw();
    tell(x.to ? early() : x.first === 'choose' ? P('On this machine, you choose first and pay after.', 'この 機械[きかい] は 、 先[さき] に 選[えら]んで 、 後[あと] で 払[はら]います=払う 。') : P('On this machine, you pay first and then choose.', 'この 機械[きかい] は 、 先[さき] に お金[かね] を 入[い]れます=入れる 。'));
  }).then(k.live);
  const right = (clean ? 1 : 0) + await talk(k, x.ask, u => k.fill(k.pic, h('div.vmpeople', portrait(k, u.who, '.big'))));
  k.fill(k.pic, view(k, kindPic('ticket'), '.can')); await well(k, { title: P('Enjoy your meal!', 'いただきます ！'), fact: 'ticket' }); return { end: k.lv, right, of: x.ask.length + 1 };
}

// ---- Lucky machine ---- A story. The numbers are always the same ones, and nothing is bought with anyone's points.
async function playLucky(k) {
  const x = LUCKY[k.lv], m = makeMachine({ slots: x.slots, lucky: true, pay: mix({ NEW: 'coins', N5: 'cash', N4: 'icE', N3: 'noBill', N2: 'full', N1: 'coins' }[k.lv]) }), art = {}, s = m.slots.find(q => q.id === x.buy), purse = coins([100, 10, 10, 10, 10, 10].slice(0, 1 + (s.price - 100) / 10));
  const get = (want, line, setup) => new Promise(ok => {
    const note = h('div', { role: 'status' }), use = useMachine(k, m, { purse, art, on: e => {
      if (e.type === 'sold' && e.id !== want) { m.flap.pop(); m.credit = setup ? m.slots.find(q => q.id === want).price : s.price; if (setup) m.credit = 1000; use.redraw(); sfx('nearly'); return k.fill(note, h('p.nearnote', k.t(P('In this story, it\'s a different drink. Read it again.', 'この 話[はなし] で は 、 ほか の 飲[の]み物[もの] です 。 もう 一度[いちど] 読[よ]んで ください 。')))); }
      if (e.type === 'took' && e.id === want) { use.stop(); ok(use); }
    } });
    k.show(k.head('happy', h('h2', k.t(line))), use.note, note, h('div.vmtools', use.lookBtn)); k.fill(k.pic, use.el); k.fill(k.g.foot, purse.length ? use.purseBox : null); setup?.(use);
  }).then(k.live);
  const b = drinkName(x.buy); await get(x.buy, P(`Buy the ${b.en.toLowerCase()}. It's ¥${s.price}.`, `${b.ja} を 買[か]って ください 。 ${s.price}円[えん] です 。`));
  const show = d => { m.digits = d; k.fill(k.pic, h('div.vmstand', h('div.vmmachine', k.draw(machineSvg(m, art))))); }, win = new Set(x.digits).size === 1;
  show('----'); k.show(k.head('happy', h('h2', k.t(x.open)))); k.fill(k.g.foot);
  for (let i = 1; i <= 4; i++) { if (!calm()) await new Promise(ok => k.g.after(ok, 450)); show(x.digits.slice(0, i).padEnd(4, '-')); sfx('beep'); } await k.live();
  if (win) sfx('finished'); k.show(k.head(win ? 'cheer' : 'happy', h('h2', k.t(x.open)), h('p.vmdigits', { role: 'status' }, [...x.digits].join(' '))), k.line(P('The machine', '機械[きかい]'), x.lucky)); await k.next();
  const right = await talk(k, x.turns, u => k.fill(k.pic, h('div.vmpeople', portrait(k, u.who, '.big'))));
  if (x.pick) { m.many = true; m.credit = 1000; art.reading = '無料'; purse.length = 0; await get(x.pick.id, x.pick.q, use => use.tell(P('This one\'s free. Just press the button.', '今度[こんど] は 無料[むりょう] です 。 ボタン を 押[お]して ください 。'))); }
  k.fill(k.pic, view(k, scenePic({ lucky: true, night: k.lv === 'N1', cold: k.lv === 'N5' }), '.wide')); await well(k, { title: x.end, fact: 'lucky' }); return { end: k.lv, right, of: x.turns.length };
}

// ---- Which machine? ----
async function playWhich(k) {
  const list = WHICH[k.lv]; let right = 0;
  for (const [n, q] of list.entries()) {
    const words = { shown: true }; k.fill(k.pic); k.hearIt(null, q.say[0]);
    const opts = [q.is, ...q.others].map(id => ({ t: [KINDS[id].ja, KINDS[id].en], art: kindPic(id), ok: id === q.is, note: P(`That one sells something else: ${KINDS[id].en.toLowerCase()}.`, `それ は 「 ${KINDS[id].ja} 」 の 機械[きかい] です 。`) }));
    if (['locker', 'photo'].some(id => q.others.includes(id))) for (const o of opts) if (o.t[1] === KINDS.locker.en) o.note = P('That one\'s for leaving your bags.', 'それ は 、 荷物[にもつ] を 置[お]く 所[ところ] です 。'); else if (o.t[1] === KINDS.photo.en) o.note = P('That one takes your photo.', 'それ は 、 写真[しゃしん] を 撮[と]る 機械[きかい] です 。');
    const { missed } = await choose(k, { heading: P('Which machine do they need?', 'どの 機械[きかい] が いい です か 。'), opts, top: () => words.shown && [count(k, n + 1, list.length), k.line(null, q.say)] }); if (!missed) right++;
    k.fill(k.pic, view(k, kindPic(q.is), '.can')); await well(k, { body: h('p', k.t(q.why)), fact: q.fact });
  }
  return { end: k.lv, right, of: list.length };
}

export const GAMES = { 'v-buy': playBuy, 'v-pay': playPay, 'v-read': playRead, 'v-exact': playExact, 'v-order': playOrder, 'v-stock': playStock, 'v-can': playCan, 'v-help': playHelp, 'v-ticket': playTicket, 'v-lucky': playLucky, 'v-which': playWhich };
