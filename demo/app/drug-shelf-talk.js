// What's said in the drugstore's aisles and at its register.
import { GOODS, LISTS } from './drug-goods.js';
import { LEVELS, say, ask, good, okay, oops, about, at } from './outing-talk.js';
// Asking where something is. The clerk names the aisle, and sometimes what to look for.
const CALL = { NEW: ['すみません。これは どこですか。', 'Excuse me. Where is this?'], N5: ['すみません。これは どこに ありますか。', 'Excuse me. Where can I find this?'], N4: ['すみません、これを 探[さが]して いるんですが。', 'Excuse me, I\'m looking for this.'], N3: ['すみません、これが 見[み]つからないんですが、置[お]いて ありますか。', 'Excuse me, I can\'t find this. Do you have it?'], N2: ['お忙[いそが]しい ところ すみません。これ、どの 辺[へん]に ありますか。', 'Sorry to bother you when you\'re busy. Whereabouts is this?'], N1: ['恐[おそ]れ入[い]ります、こちらの 商品[しょうひん]は どちらに ございますか。', 'Excuse me, could you tell me where you keep this item?'] };
export const askStaff = (lv, x, a) => [ask('店員[てんいん]さんに メモを 見[み]せます。', 'You show the clerk your list.', good(...CALL[lv], '指[ゆび]で さして 「これ」と 言[い]えば、名前[なまえ]が 分[わ]からなくても 大丈夫[だいじょうぶ]です。', 'Point and say これ, and you don\'t even need the name.'), oops('おい、これ！', 'Hey, this!', 'とても 失礼[しつれい]に 聞[き]こえます。「すみません」で 始[はじ]めましょう。', 'That sounds very rude. Start with すみません.')),
    say('店員', `${a.n}番[ばん]の 棚[たな]です。「${GOODS[x.id].ja}」と 書[か]いて あります。`, `It's in aisle ${a.n}. The package says "${GOODS[x.id].en}".`)];

// At the register. Points, a bag, and tax-free for people visiting.
const PADS = ['padday', 'padnight', 'padlight'];
export const atTill = level => { const lv = LEVELS.indexOf(level), pads = LISTS[level].some(x => PADS.includes(x.id)); return [at('till', { npc: 'otter', coat: '#3A8F62' }),
    say('店員', lv < 2 ? 'ポイントカードは ありますか。' : 'ポイントカードは お持[も]ちですか。', 'Do you have a points card?'),
    ask('この 店[みせ]は 初[はじ]めてです。', 'It\'s your first time in this shop.', good('ないです。', 'No, I don\'t.', '短[みじか]くて 自然[しぜん]です。', 'Short and natural.'), okay('大丈夫[だいじょうぶ]です。', 'I\'m fine, thanks.', 'よく 使[つか]います。「いりません」と いう 意味[いみ]で 伝[つた]わります。', 'People say this a lot. Here it means "no, thank you".'), oops('ポイントカードを ください。', 'A points card, please.', '今[いま]は 作[つく]りません。新[あたら]しい カードを 頼[たの]む 言[い]い方[かた]です。', 'That asks for a new card, and you don\'t want one today.')),
    say('店員', lv < 3 ? '袋[ふくろ]は いりますか。一枚[いちまい] 五円[ごえん]です。' : 'レジ袋[ぶくろ]は ご利用[りよう]ですか。一枚[いちまい] 五円[ごえん]です。', 'Would you like a bag? They\'re 5 yen each.'),
    ask('大[おお]きい かばんを 持[も]って 来[き]ました。', 'You\'ve brought a big bag of your own.', good('袋[ふくろ]は いりません。', 'No bag, thank you.', '「大丈夫[だいじょうぶ]です」でも 通[つう]じます。', '大丈夫です works here too.'), okay('持[も]って います。', 'I have one.', 'これでも 伝[つた]わります。', 'They\'ll understand you.'), oops('はい、お願[ねが]いします。', 'Yes, please.', '袋[ふくろ]を もらって、五円[ごえん] 払[はら]う ことに なります。今日[きょう]は 自分[じぶん]の かばんが あります。', 'That gets you a bag for 5 yen, and you have your own today.')),
    ...(!pads ? [] : [about('生理[せいり] 用品[ようひん]は、中[なか]の 見[み]えない 袋[ふくろ]に 入[い]れて くれる 店[みせ]も あります。いらない 時[とき]は、「そのままで いいです」と 言[い]えば 大丈夫[だいじょうぶ]です。', 'Some shops put period products in a bag you can\'t see through. If you don\'t want one, say そのままでいいです, "as it is is fine".')]),
    ...(lv >= 3 ? [say('ミケ', '外国[がいこく]から 来[き]た 人[ひと]は、免税[めんぜい]で 買[か]える ことが あります。「免税[めんぜい]は できますか」と 聞[き]いて、パスポートを 見[み]せます。', 'Visitors from abroad can sometimes shop tax-free. Ask 免税はできますか and show your passport.'), about('決[き]まりは 変[か]わる ことが あります。', 'How it works now:', 'tax')] : [])]; };
