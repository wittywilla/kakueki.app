// The shelves of a made-up drugstore, and shopping lists for each level. Everyday things, plus one range of pretend medicine for a droopy tail, which nobody can mistake for real advice.
import { j, loose } from './outing-talk.js';
const aisle = (id, n, ja, en, goods) => [id, { id, n, ja: j(ja), en, goods }];
export const AISLES = Object.fromEntries([
  aisle('mouth', 1, '歯[は]ブラシ・歯[は]みがき', 'Toothbrushes and toothpaste', ['brushsoft', 'brushhard', 'paste']), aisle('sun', 2, '日焼[ひや]け止[ど]め', 'Sunscreen', ['sun', 'sunkids', 'sunsport']),
  aisle('aid', 3, 'ばんそうこう・マスク', 'Bandages and masks', ['bandage', 'bandagewater', 'mask', 'masksmall']), aisle('eyes', 4, 'コンタクト 用品[ようひん]', 'Contact lens care', ['lenssoft', 'lenshard', 'lenscase']),
  aisle('period', 5, '生理[せいり] 用品[ようひん]', 'Period products', ['padday', 'padnight', 'padlight']), aisle('baby', 6, '赤[あか]ちゃん 用品[ようひん]', 'Baby things', ['tapem', 'pantsm', 'pantsl', 'wipes']),
  aisle('home', 7, '洗剤[せんざい]・紙[かみ] 製品[せいひん]', 'Detergent and paper goods', ['soap', 'refill', 'refillplain', 'tissue']), aisle('medicine', 8, '薬[くすり]', 'Medicine', ['tailtablet', 'tailpowder', 'tailpatch']),
]);
// A name, then | and the kind or size. The package shows them on two lines, and a sentence puts the kind in brackets.
const good = (id, pic, yen, ja, en) => { const [name, kind] = ja.split(' | '); return [id, { id, pic, yen, ja: j(kind ? `${name} （ ${kind} ）` : name), name: j(name), kind: kind && j(kind), en }]; };
export const GOODS = Object.fromEntries([
  good('brushsoft', 'toothbrush', 198, '歯[は]ブラシ | やわらかめ', 'Toothbrush, soft'), good('brushhard', 'toothbrush', 198, '歯[は]ブラシ | かため', 'Toothbrush, firm'), good('paste', 'paste', 248, '歯[は]みがき粉[こ]', 'Toothpaste'),
  good('sun', 'sun', 980, '日焼[ひや]け止[ど]め | 顔[かお]・からだ用[よう]', 'Sunscreen for face and body'), good('sunkids', 'sun', 780, '日焼[ひや]け止[ど]め | 子供[こども]も 使[つか]えます', 'Sunscreen children can use too'), good('sunsport', 'sun', 1180, '日焼[ひや]け止[ど]め | スポーツ用[よう]', 'Sunscreen for sports'),
  good('bandage', 'bandage', 228, 'ばんそうこう | 普通[ふつう]サイズ', 'Bandages, regular size'), good('bandagewater', 'bandage', 348, 'ばんそうこう | 防水[ぼうすい]タイプ', 'Bandages, waterproof'), good('mask', 'mask', 298, 'マスク | 普通[ふつう]サイズ', 'Masks, regular size'), good('masksmall', 'mask', 298, 'マスク | 小[ちい]さめサイズ', 'Masks, small size'),
  good('lenssoft', 'lens', 680, 'コンタクトの 洗浄液[せんじょうえき] | ソフト用[よう]', 'Lens solution for soft lenses'), good('lenshard', 'lens', 720, 'コンタクトの 洗浄液[せんじょうえき] | ハード用[よう]', 'Lens solution for hard lenses'), good('lenscase', 'case', 220, 'レンズケース', 'Lens case'),
  good('padday', 'pads', 298, '生理用[せいりよう] ナプキン | 昼用[ひるよう]', 'Pads, daytime'), good('padnight', 'padnight', 348, '生理用[せいりよう] ナプキン | 夜用[よるよう]', 'Pads, overnight'), good('padlight', 'padlight', 258, '生理用[せいりよう] ナプキン | 軽[かる]い 日用[ひよう]', 'Pads, light days'),
  good('tapem', 'diapers', 1480, 'おむつ | テープタイプ・Mサイズ', 'Diapers with tape, size M'), good('pantsm', 'diapers', 1480, 'おむつ | パンツタイプ・Mサイズ', 'Pull-up diapers, size M'), good('pantsl', 'diapersl', 1480, 'おむつ | パンツタイプ・Lサイズ', 'Pull-up diapers, size L'), good('wipes', 'wipes', 198, 'おしりふき', 'Baby wipes'),
  good('soap', 'soap', 398, '洗剤[せんざい] | 本体[ほんたい]・花[はな]の 香[かお]り', 'Detergent, full bottle, floral'), good('refill', 'refill', 278, '洗剤[せんざい] | 詰[つ]め替[か]え用[よう]・花[はな]の 香[かお]り', 'Detergent, refill, floral'), good('refillplain', 'refill', 288, '洗剤[せんざい] | 詰[つ]め替[か]え用[よう]・無香料[むこうりょう]', 'Detergent, refill, unscented'), good('tissue', 'tissue', 268, 'ティッシュ', 'Tissues'),
  good('tailtablet', 'tablet', 900, 'しっぽピン | 錠剤[じょうざい]', 'Tail-Perk, tablets'), good('tailpowder', 'powder', 900, 'しっぽピン | 粉薬[こなぐすり]', 'Tail-Perk, powder'), good('tailpatch', 'patch', 900, 'しっぽピン | 貼[は]り薬[ぐすり]', 'Tail-Perk, patches'),
]);
// What's written on the list. At higher levels it says what's needed rather than what's on the packet.
const w = (id, ja, en) => ({ id, ja: loose(ja), en });
export const LISTS = {
  NEW: [w('paste', '歯[は]みがき粉[こ]', 'Toothpaste'), w('tissue', 'ティッシュ', 'Tissues'), w('bandage', 'ばんそうこう（普通[ふつう]）', 'Bandages (regular)')],
  N5: [w('masksmall', '小[ちい]さい マスク', 'Small masks'), w('sunkids', '子供[こども]も 使[つか]える 日焼[ひや]け止[ど]め', 'Sunscreen children can use'), w('padday', '生理用[せいりよう] ナプキン、昼[ひる]の', 'Pads, the daytime ones')],
  N4: [w('brushsoft', '歯[は]ブラシ。かたく ない ほう', 'A toothbrush, not the firm kind'), w('pantsm', 'おむつの M。パンツの ほう', 'Diapers, size M, the pull-up kind'), w('lenssoft', 'ソフトレンズを 洗[あら]う 物[もの]', 'Something to clean soft lenses'), w('tailpowder', 'しっぽピン。粉[こな]の 薬[くすり]', 'Tail-Perk, the powder (made up)')],
  N3: [w('bandagewater', 'お風呂[ふろ]に 入[はい]っても はがれない ばんそうこう', 'Bandages that stay on in the bath'), w('padnight', '寝[ね]る 時[とき]に 使[つか]う ナプキン', 'Pads to use while sleeping'), w('refill', '洗剤[せんざい]。入[い]れ物[もの]は 家[いえ]に あるので、中身[なかみ]だけ。花[はな]の 香[かお]り', 'Detergent. We have the bottle, so just what goes in it. Floral'), w('tailpatch', 'しっぽピン。飲[の]まない タイプ', 'Tail-Perk, the kind you don\'t swallow (made up)')],
  N2: [w('refillplain', '洗剤[せんざい]の 中身[なかみ]だけ。匂[にお]いの ない もの', 'Detergent, contents only, with no smell'), w('wipes', 'おむつを 替[か]える ときに 使[つか]う、ぬれた シート', 'The wet sheets you use when changing a diaper'), w('lenshard', 'ハードレンズの 洗浄液[せんじょうえき]。ソフト用[よう]と 間違[まちが]えないこと', 'Solution for hard lenses. Don\'t mix it up with the soft one'), w('tailtablet', 'しっぽピン。粉[こな]は 苦手[にがて]なので、飲[の]み込[こ]む ほう', 'Tail-Perk. I can\'t stand powder, so the kind you swallow whole (made up)')],
  N1: [w('pantsl', 'おむつ。テープでは もう 追[お]いつかないほど 動[うご]き回[まわ]るので、はかせる タイプを。一[ひと]つ 上[うえ]の Lで', 'Diapers. This one won\'t stay still for tape anymore, so the pull-up kind, one size up at L'), w('sunsport', '日焼[ひや]け止[ど]め。炎天下[えんてんか]の 試合[しあい]に 備[そな]えて、汗[あせ]に 強[つよ]そうな もの', 'Sunscreen for a game in the blazing sun, so something that looks good against sweat'), w('padlight', 'ナプキン。終[お]わりかけの 日[ひ]の ための、薄手[うすで]の もの', 'Pads for the last days, thin ones'), w('refillplain', '洗剤[せんざい]の 補充[ほじゅう]。香[かお]りに 敏感[びんかん]な 家族[かぞく]が いるので、その 点[てん] 考慮[こうりょ]の こと', 'More detergent for the bottle. Someone at home is sensitive to scent, so keep that in mind')],
};
export const aisleOf = id => Object.values(AISLES).find(a => a.goods.includes(id));
