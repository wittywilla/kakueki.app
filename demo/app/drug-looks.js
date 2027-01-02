// Practice for the guide: which sign, which ingredient, and when to go to a doctor instead.
import { plain } from './text.js';
import { TROUBLES, LOOKS, FACE, NEAR, SHOP_ASKS } from './drug-guide-data.js';
import { good, oops } from './outing-talk.js';
const of = id => TROUBLES.find(x => x.id === id), some = (list, n) => [...list].map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]).slice(0, n);
// The questions for a level. The wrong signs are never words the right trouble uses too.
export function looks(lv, ja) {
  const L = LOOKS[lv], own = x => new Set([...x.signs, ...x.names].map(a => a[0])), off = (x, kind) => TROUBLES.filter(y => y !== x).flatMap(y => y[kind].slice(0, 1)).filter((a, i, l) => !own(x).has(a[0]) && l.findIndex(b => b[0] === a[0]) === i);
  // Two words that are easy to mix up with the right one: for a formal name, other formal names.
  const near = (x, n) => { const list = (n !== undefined && lv !== 'NEW' ? NEAR.formal.filter(k => k[0] !== x.id) : NEAR[x.id] || []).map(([id, i]) => of(id).signs[i]).filter(a => !own(x).has(a[0])); return list.length > 1 ? some(list, 2) : some(off(x, 'signs'), 2); };
  return [
    ...L.signs.map(of).map(x => { const n = FACE[lv][x.id], a = x.signs[n || 0]; return { prompt: [`「 ${x.say[0]} 」 どの 言葉[ことば]を 探[さが]しますか 。`, `"${x.say[1]}" Which words will you look for?`], opts: [good(a[0], a[1], 'この 言葉[ことば]を 探[さが]します。選[えら]ぶ 時[とき]は 薬剤師[やくざいし]に 聞[き]きます。', 'Look for this, then ask the pharmacist to help you choose.'), ...near(x, n).map(b => oops(b[0], b[1], `これは「${b[0]}」です。違[ちが]う 棚[たな]です。`, `That means "${b[1]}". It's a different shelf.`))] }; }),
    ...L.names.map(of).map(x => { const a = x.names[0]; if (ja) return inJa(x, a); return { prompt: [`箱[はこ]に 「 ${a[0]} 」と 書[か]いて あります 。 英語[えいご]の 名前[なまえ]は どれですか 。`, 'What is this ingredient called in English?'], name: a, opts: [{ tone: 'good', ja: EN(a), en: '', note: ['成分[せいぶん]の 名前[なまえ]が 分[わ]かると 、 アレルギーの ある 成分[せいぶん]も 見[み]つけられます 。', 'Knowing ingredient names helps you spot one you\'re allergic to. Which medicine suits you is still a question for the pharmacist.'] }, ...some([...x.names.slice(1), ...off(x, 'names')].filter((b, i, l) => EN(b) !== EN(a) && l.findIndex(c => EN(c) === EN(b)) === i), 2).map(b => ({ tone: 'oops', ja: EN(b), en: '', note: [`それは 「 ${b[0]} 」です 。`, `That one is ${plain(b[0])}.`] }))] }; }),
    ...L.doctor.map(of).map(x => ({ prompt: [`${x.title[0]} 。 店[みせ]の 薬[くすり]より 、 医者[いしゃ]や 119が 先[さき]なのは 、 どんな 時[とき]ですか 。`, `${x.title[1]}: when does a doctor or 119 come before the shop?`], opts: [{ tone: 'good', ja: x.doctor[0], en: x.doctor[1], note: ['迷[まよ]ったら 、 早[はや]めに 相談[そうだん]しましょう 。', 'If you\'re unsure, ask sooner rather than later.'] }, ...SHOP_ASKS[x.id].map(([a, why]) => ({ tone: 'oops', ja: a[0], en: a[1], note: why }))] })),
  ];
}
// The same question with no English in it: which trouble is this ingredient for?
const inJa = (x, a) => ({ prompt: [`箱[はこ]に 「 ${a[0]} 」と 書[か]いて あります 。 どの 困[こま]った ことの ページに ありましたか 。`, ''], name: a, opts: [good(x.title[0], x.title[1], '名前[なまえ]が 分[わ]かると、アレルギーの ある 成分[せいぶん]も 見[み]つけられます。', 'Knowing the name helps you spot one you\'re allergic to.'), ...some(TROUBLES.filter(y => y.names.length && !y.names.some(n => n[0] === a[0])), 2).map(y => oops(y.title[0], y.title[1], `その ページには、「${a[0]}」は ありません。`, 'It isn\'t on that page.'))] });
// The name in English, with its other name when it has one: travelers from Britain and Australia know acetaminophen only as paracetamol.
const EN = a => { const name = a[1].split(/[,.(]/)[0].trim(), other = /(?:also called |\()(\w+)/.exec(a[1])?.[1]; return other && a[1].startsWith('Acetaminophen') ? `${name} (${other})` : name; };
