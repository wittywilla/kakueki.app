// A level for the daily places. Every activity can be played at every level, from someone's first week to N1: the level decides how much help there is, and which question comes last.
// NEW: two answers to choose from, English all the time. N5 and N4: three answers, in English too. N3: no English until you've answered. N2: the questions are in Japanese. N1: no readings above the kanji either, until you've answered.
export const LEVELS = ['NEW', 'N5', 'N4', 'N3', 'N2', 'N1'];
export const NAMES = { NEW: ['はじめて', 'New to Japanese'], N5: ['N5', 'First steps'], N4: ['N4', 'Everyday basics'], N3: ['N3', 'Everyday life'], N2: ['N2', 'Most situations'], N1: ['N1', 'Nearly everything'] };
export const helpOf = l => { const i = LEVELS.indexOf(l); return { few: i === 0, english: i === 0, quiet: i >= 3, prompts: i >= 4, bare: i === 5 }; };
// The last question: level | sentence | answer / other / other | English | why
const ASK = {
  'd-konbini': `
NEW|コンビニ で 水[みず] を ＿＿ 。|買[か]います=買う / 読[よ]みます=読む / 寝[ね]ます=寝る|I buy water at the konbini.|買います is "buy". You'll hear it and say it every day.
NEW|袋[ふくろ] ＿＿ 、 お願[ねが]いします 。|を / は / へ|A bag, please.|〜をお願いします after a thing asks for it. It works nearly everywhere.
N5|お箸[はし] は ＿＿ か 。|要[い]ります=要る / 要[い]りました=要る / 要[い]りません でした=要る|Do you need chopsticks?|要ります is "need". The clerk asks about now, so not the past.
N5|おにぎり を ＿＿ ください 。|二[ふた]つ / 二人[ふたり] / 二日[ふつか]|Two rice balls, please.|二つ counts things, 二人 people and 二日 days.
N4|この お弁当[べんとう] 、 温[あたた]めて=温める ＿＿ か 。|もらえます=もらう / もらいましょう=もらう / もらいました=もらう|Could you heat up this lunch for me?|〜てもらえますか asks someone to do something for you.
N4|ここ で 荷物[にもつ] を ＿＿ できます か 。|送[おく]る こと が / 送[おく]る もの が / 送[おく]る の に|Can I send a parcel here?|〜ことができる is "be able to".
N3|レシート を 捨[す]てて=捨てる ＿＿ 、 返品[へんぴん] できません でした=できる 。|しまった=しまう ので / しまう のに / おいた=おく ので|I'd thrown the receipt away, so I couldn't return it.|〜てしまった says you wish it hadn't happened.
N3|この クーポン は 本日[ほんじつ] ＿＿ 使[つか]えます=使える 。|に 限[かぎ]り=限る / に とって / に ついて|This coupon is valid today only.|に限り is "only for". You'll see it on posters.
N2|お支払[しはら]い は 現金[げんきん] ＿＿ とさせて いただきます 。|のみ / ほど / こそ|We can only accept cash.|のみ is the formal だけ.
N2|商品[しょうひん] の 入荷[にゅうか] が 遅[おく]れて=遅れる ＿＿ 、 ご迷惑[めいわく] を おかけします 。|おり=おる / いた=いる のに / おいて=おく|Deliveries are running late, and we apologize for the trouble.|ており is the formal way to join ています to the next part.
N1|防犯[ぼうはん] の ＿＿ 、 深夜[しんや] は レジ を 一台[いちだい] に させて いただいて おります 。|観点[かんてん] から / 始末[しまつ] で / あまり|For security reasons, we keep only one register open late at night.|〜の観点から gives the point of view behind a decision. Notices love it.
N1|本券[ほんけん] は 、 理由[りゆう] の ＿＿ 、 再発行[さいはっこう] いたしません 。|いかん を 問[と]わず=問う / いかん に よって=よる は / 有無[うむ] に して|This ticket won't be reissued, whatever the reason.|いかんを問わず is "no matter what". Found in small print.`,
  'd-konbini-shift': `
NEW|いらっしゃい ＿＿ 。|ませ / です / か|Welcome!|You say it to everyone who walks in. They don't have to answer.
NEW|五百円[ごひゃくえん] ＿＿ 。|です / ます / ました|That's 500 yen.|です goes after a noun, and prices are nouns.
N5|少々[しょうしょう] お待[ま]ち ＿＿ 。|ください / あります / でした|One moment, please.|少々お待ちください is what staff say instead of ちょっと待って.
N5|袋[ふくろ] は ご利用[りよう] ＿＿ か 。|です / います / した|Would you like a bag?|ご利用ですか is a politer "do you use it".
N4|千円[せんえん] ＿＿ お預[あず]かりします=お預かりする 。|を / へ / で は なく|I'll take your thousand yen.|預かる is to look after something, such as your money until the change comes.
N4|お箸[はし] を お付[つ]け ＿＿ か 。|します=する / ください / られます=られる|Shall I add chopsticks?|お〜します is humble: it's about what you do for the customer.
N3|申[もう]し訳[わけ] ございません 、 ただ今[いま] 切[き]らして ＿＿ 。|おります=おる / あります=ある / まいります=まいる|I'm very sorry, we're out of it at the moment.|切らしております is the shop's way of saying 売り切れです.
N3|新人[しんじん] な ので 、 何[なに] か あれば=ある 教[おし]えて=教える ＿＿ 助[たす]かります=助かる 。|いただける=いただける と / いただく のに / くれ=くれる ながら|I'm new, so I'd be grateful if you could tell me if anything comes up.|〜ていただけると助かります is a soft way to ask at work.
N2|賞味期限[しょうみきげん] の 近[ちか]い 物[もの] ＿＿ 手前[てまえ] に 並[なら]べて=並べる ください 。|から / まで に / さえ も|Put the ones with the closest dates at the front.|Starting from: 近い物から is "the closest first".
N2|お客様[きゃくさま] から ご指摘[してき] を 受[う]けた=受ける ＿＿ 、 すぐ に 店長[てんちょう] に 報告[ほうこく] する こと 。|場合[ばあい] は / くせ に / つもり で|If a customer points something out, report it to the manager at once.|〜すること at the end makes it a rule.
N1|廃棄[はいき] を 減[へ]らす ＿＿ 、 発注[はっちゅう] 数[すう] を 見直[みなお]しました=見直す 。|べく / まじき / なり|We reviewed our order quantities in order to cut waste.|べく is a formal ために.
N1|私[わたし] の 確認[かくにん] 不足[ぶそく] で 、 弁解[べんかい] の ＿＿ も ございません 。|余地[よち] / 始末[しまつ] / 至[いた]り|I didn't check properly, and I have no excuse.|余地もない is "no room for". A very serious apology.`,
  'd-supa': `
NEW|牛乳[ぎゅうにゅう] は ＿＿ です か 。|どこ / だれ / いつ|Where is the milk?|どこ is "where". Point and say it, and you'll find anything.
NEW|これ は ＿＿ です か 。|いくら / いつ / だれ|How much is this?|いくら asks for a price.
N5|卵[たまご] は 牛乳[ぎゅうにゅう] の ＿＿ に あります 。|隣[となり] / 昨日[きのう] / 三[みっ]つ|The eggs are next to the milk.|隣 is "next to".
N5|この りんご は あの りんご ＿＿ 安[やす]い です 。|より / まで / から|This apple is cheaper than that one.|より is "than".
N4|夕方[ゆうがた] に なる ＿＿ 、 お弁当[べんとう] が 安[やす]く=安い なります=なる 。|と / のに / まま|When evening comes, the lunches get cheaper.|と is for what always happens.
N4|試食[ししょく] して ＿＿ 、 とても おいしかった=おいしい です 。|みたら=みる / みる なら / みて=みる も|I tried a sample, and it was delicious.|〜たら tells what you found when you did it.
N3|安[やす]い ＿＿ 、 買[か]いすぎて=買いすぎる しまいました=しまう 。|からといって / おかげ で も / くせ に して も|Just because it was cheap, I ended up buying too much.|からといって warns that a reason isn't good enough.
N3|冷蔵庫[れいぞうこ] に ある もの ＿＿ 、 晩[ばん]ご飯[はん] が 作[つく]れました=作れる 。|だけ で / しか で / ばかり に|I could make dinner with just what was in the fridge.|だけで is "with only". しか needs a negative.
N2|数量[すうりょう] に 限[かぎ]り が ございます ので 、 売[う]り切[き]れ の ＿＿ は ご容赦[ようしゃ] ください 。|際[さい] / 度[たび] / 末[すえ]|Quantities are limited. We ask for your understanding if they sell out.|際 is a formal とき.
N2|産地[さんち] に ＿＿ 、 味[あじ] も 値段[ねだん] も 違[ちが]います=違う 。|よって / 対[たい]して / 先立[さきだ]って|The taste and the price differ depending on where it's from.|によって is "depending on".
N1|天候[てんこう] 不順[ふじゅん] の あおり を ＿＿ 、 葉物[はもの] が 高騰[こうとう] して います 。|受[う]けて=受ける / 伸[の]ばして=伸ばす / 抜[ぬ]いて=抜く|Hit by the unsettled weather, leafy vegetables have shot up in price.|あおりを受ける is to suffer from something that happened elsewhere.
N1|消費者[しょうひしゃ] の 節約[せつやく] 志向[しこう] も ＿＿ 、 自社[じしゃ] ブランド の 売[う]れ行[ゆ]き が 好調[こうちょう] だ 。|相[あい]まって=相まる / 先駆[さきが]けて=先駆ける / 禁[きん]じ得[え]ず=禁じる|Together with shoppers' wish to save, store brands are selling well.|〜も相まって is "combined with".`,
  'd-supa-shift': `
NEW|ありがとう ＿＿ 。|ございました / あります / おはよう|Thank you very much.|Staff say it in the past when you leave, because the visit is over.
NEW|こちら ＿＿ 。|です / ます / を|It's this way.|こちら is a polite "here" or "this way".
N5|小麦粉[こむぎこ] は 三番[さんばん] の 棚[たな] に ＿＿ 。|あります=ある / います=いる / します=する|The flour is on shelf three.|あります is for things and います for people and animals.
N5|申[もう]し訳[わけ] ありません 。 今日[きょう] は もう ＿＿ 。|ありません=ある / います=いる / 休[やす]みません=休む|I'm very sorry. There's none left today.|もう with a negative is "no more".
N4|割引[わりびき] は 何時[なんじ] から か 、 ＿＿ いません 。|決[き]まって=決まる / 決[き]めた=決める / 決[き]まる|It isn't decided what time the discounts start.|〜ていません is "not yet".
N4|お客様[きゃくさま] 、 何[なに] か ＿＿ か 。|お探[さが]し です / 探[さが]しました=探す / 探[さが]しません=探す|Are you looking for something?|お探しですか is polite about what the customer is doing.
N3|床[ゆか] が 濡[ぬ]れて=濡れる います ので 、 お足元[あしもと] に ＿＿ ください 。|ご注意[ちゅうい] / お注意[ちゅうい] / ご安心[あんしん]|The floor is wet, so please watch your step.|注意 takes ご. お足元に is kinder than 足に.
N3|レジ の 値段[ねだん] が 間違[まちが]って=間違う ＿＿ ので 、 差額[さがく] を お返[かえ]しします=お返しする 。|おりました=おる / おきました=おく / みました=みる|The price at the register was wrong, so we'll refund the difference.|〜ておりました is the humble ていました.
N2|ただ今[いま] ＿＿ 、 三十分間[さんじゅっぷんかん] の タイムセール を 行[おこな]います=行う 。|より / ほど / すら|Starting now, we're holding a thirty-minute sale.|より is the announcer's から.
N2|お一人様[ひとりさま] 二点[にてん] ＿＿ と させて いただきます 。|限[かぎ]り / 次第[しだい] / ぎみ|Limited to two per person.|二点限り is how signs and speakers say "only two".
N1|ご来店[らいてん] の お客様[きゃくさま] に 、 迷子[まいご] の お知[し]らせ を ＿＿ 。|申[もう]し上[あ]げます=申し上げる / おっしゃいます=おっしゃる / 承[うけたまわ]ります=承る|Attention, shoppers: we have a lost child.|申し上げる is the humble "say". おっしゃる would raise yourself up.
N1|一部[いちぶ] 商品[しょうひん] の 価格[かかく] 表示[ひょうじ] に 誤[あやま]り が ＿＿ 、 深[ふか]く お詫[わ]び 申[もう]し上[あ]げます=申し上げる 。|ございました こと を / ございました もの が / ございました ところ で|We sincerely apologize that some of our price signs were wrong.|〜ことをお詫び申し上げます is the fixed form for a public apology.`,
  'd-laundry': `
NEW|服[ふく] を ＿＿ 。|洗[あら]います=洗う / 食[た]べます=食べる / 飲[の]みます=飲む|I wash my clothes.|洗います is "wash". It's for clothes, dishes and hands.
NEW|百円[ひゃくえん] を ＿＿ 。|入[い]れます=入れる / 見[み]ます=見る / 行[い]きます=行く|I put in 100 yen.|入れます is "put in".
N5|あと 十分[じゅっぷん] で ＿＿ 。|終[お]わります=終わる / 終[お]わりました=終わる / 終[お]わって=終わる います|It'll be finished in ten minutes.|あと十分で looks ahead, so not the past.
N5|この 機械[きかい] は ＿＿ です か 。|いくら / だれ / いつ|How much is this machine?|いくら asks for the price.
N4|シャツ が まだ ＿＿ いません 。|乾[かわ]いて=乾く / 乾[かわ]かして=乾かす / 乾[かわ]く|The shirt isn't dry yet.|乾く happens by itself. 乾かす is what you do to it.
N4|使[つか]い 方[かた] が 分[わ]からない=分かる ＿＿ 、 教[おし]えて=教える ください 。|ので / のに / まで|I don't know how to use it, so please show me.|ので is a soft "because".
N3|高温[こうおん] で 乾[かわ]かした=乾かす ＿＿ 、 セーター が 縮[ちぢ]んで=縮む しまった=しまう 。|せい で / おかげ で / ため に は|Because I dried it on high, my sweater shrank.|せいで blames. おかげで thanks.
N3|終[お]わったら=終わる 、 すぐ に 取[と]り出[だ]す ＿＿ して ください 。|ように / ために / そうに|Please make sure to take it out as soon as it's finished.|〜ようにする is making a habit or an effort.
N2|終了[しゅうりょう] 後[ご] 、 放置[ほうち] された=する 洗濯物[せんたくもの] は 、 取[と]り出[だ]す ＿＿ が ございます 。|場合[ばあい] / 都合[つごう] / 具合[ぐあい]|Washing left after the cycle may be taken out.|〜場合がある is a formal "may".
N2|洗濯槽[せんたくそう] に 何[なに] も 残[のこ]って=残る いない か 、 ご確認[かくにん] の ＿＿ 、 ご利用[りよう] ください 。|上[うえ] / 下[もと] / 際[きわ]|Please check that nothing is left in the drum before you use it.|〜の上 is "after doing". Common in instructions.
N1|当店[とうてん] は 、 衣類[いるい] の 損傷[そんしょう] に ついて 、 一切[いっさい] の 責任[せきにん] を ＿＿ 。|負[お]いかねます=負いかねる / 負[お]いかねません=負いかねる / 負[お]う に 足[た]ります=足りる|We can't accept any responsibility for damage to clothing.|〜かねます is a polite "can't". 〜かねません means "might well", so the ending matters.
N1|乾燥機[かんそうき] に 防水[ぼうすい] 素材[そざい] を 入[い]れる など 、 ＿＿ の 外[ほか] だ 。|もって / もとい / さて|Putting waterproof fabric in a dryer is out of the question.|もってのほか is "out of the question". It really can be dangerous.`,
  'd-ramen': `
NEW|ラーメン を ＿＿ 。|食[た]べます=食べる / 着[き]ます=着る / 聞[き]きます=聞く|I eat ramen.|食べます is "eat". Slurping is fine.
NEW|私[わたし]たち は ＿＿ です 。|二人[ふたり] / 二[ふた]つ / 二月[にがつ]|There are two of us.|二人 is two people. They'll ask at the door.
N5|これ 、 とても ＿＿ です ね 。|おいしい / おいしく=おいしい / おいしかった=おいしい だ|This is really good.|い-adjectives go straight before です.
N5|水[みず] は あそこ ＿＿ あります 。|に / を / で|The water is over there.|に marks where something is. で is where something happens.
N4|麺[めん] は 硬[かた]め ＿＿ お願[ねが]いします 。|で / が / も|Firm noodles, please.|で tells how you'd like it.
N4|並[なら]んで=並ぶ から 、 一時間[いちじかん] ＿＿ 待[ま]ちました=待つ 。|も / しか / だけ しか|I waited a whole hour after getting in line.|も after an amount says it was a lot.
N3|替[か]え玉[だま] を 頼[たの]む ＿＿ 、 スープ を 残[のこ]して=残す おいた=おく ほう が いい 。|なら / と / まで に|If you're going to order more noodles, it's best to keep some soup.|なら gives advice on a plan.
N3|ここ の 味噌[みそ] ラーメン は 、 一度[いちど] 食[た]べたら=食べる ＿＿ 。|忘[わす]れられない=忘れる / 忘[わす]れさせない=忘れる / 忘[わす]れて=忘れる いない|Once you've had the miso ramen here, you can't forget it.|忘れられない is "can't forget".
N2|お連[つ]れ様[さま] が 全員[ぜんいん] ＿＿ から の ご案内[あんない] と なります 。|そろって=そろう / そろい=そろう つつ / そろう べき|We'll seat you once your whole group is here.|〜てから is "only after".
N2|スープ が なくなり ＿＿ 、 営業[えいぎょう] を 終了[しゅうりょう] いたします 。|次第[しだい] / がち / かけ|We close as soon as the soup runs out.|〜次第 is "as soon as", on signs and at work.
N1|二時間[にじかん] 待[ま]ち も ＿＿ 、 客[きゃく] が 列[れつ] を なして いる 。|いとわず=いとう / 余儀[よぎ]なく=余儀ない / 構[かま]え ず|Not minding a two-hour wait, customers form a line.|〜をいとわず is "without minding the trouble".
N1|素朴[そぼく] ＿＿ 、 奥深[おくぶか]い 味[あじ] だ 。|ながら も / べからず / ごとき|Simple, and yet deep in flavor.|ながらも joins two things you wouldn't expect together.`,
  'd-bakery': `
NEW|パン を ＿＿ ください 。|一[ひと]つ / 一人[ひとり] / 一月[いちがつ]|One bread roll, please.|一つ counts one thing.
NEW|これ は ＿＿ です か 。|何[なん] / いつ / だれ|What's this?|何 is "what". Good to know in front of thirty kinds of bread.
N5|カレーパン は ＿＿ です 。|熱[あつ]い / 若[わか]い / 遠[とお]い|The curry bread is hot.|熱い is hot to touch.
N5|トレー と トング を ＿＿ 。|使[つか]います=使う / 飲[の]みます=飲む / 着[き]ます=着る|You use a tray and tongs.|使います is "use".
N4|パン が ＿＿ ばかり です 。|焼[や]けた=焼ける / 焼[や]ける / 焼[や]けて=焼ける|The bread has only just come out of the oven.|〜たばかり is "only just".
N4|ろうそく を 五本[ごほん] ＿＿ もらえます=もらう か 。|付[つ]けて=付ける / 付[つ]いて=付く / 付[つ]く|Could you put in five candles?|付ける is what someone does. 付く happens.
N3|外[そと] は カリカリ ＿＿ 、 中[なか] は ふわふわ です 。|して=する いて=いる / しか なくて=ない / すぎて=すぎる も|It's crunchy outside and fluffy inside.|カリカリ and ふわふわ are sounds for textures. They take している.
N3|焼[や]き上[あ]がる 時間[じかん] に ＿＿ 、 店[みせ] に 行[い]きました=行く 。|合[あ]わせて=合わせる / 比[くら]べて=比べる / 反[はん]して=反する|I went to the store in time for when it came out of the oven.|に合わせて is "timed to".
N2|こちら は 本日中[ほんじつちゅう] に お召[め]し上[あ]がり ＿＿ 。|ください / いただきます=いただく / します=する|Please eat this by the end of today.|お召し上がりください raises the customer. いただく is for yourself.
N2|素材[そざい] に こだわった=こだわる ＿＿ 、 香[かお]り が 違[ちが]う 。|だけ あって / ばかり か / くせ に|As you'd expect from such carefully chosen ingredients, the smell is something else.|だけあって praises: it lives up to it.
N1|噛[か]めば=噛む 噛[か]む ＿＿ 、 小麦[こむぎ] の 甘[あま]み が 広[ひろ]がる 。|ほど に / まじく / なり に|The more you chew, the more the sweetness of the wheat comes out.|〜ば〜ほど with に is a literary touch.
N1|祖父[そふ] の 代[だい] から の 製法[せいほう] を 、 ＿＿ 守[まも]り続[つづ]けて=守り続ける いる 。|頑[かたく]な に / おろそか に / ぞんざい に|They hold firmly to the method from their grandfather's day.|頑なに is stubbornly, and here it's praise.`,
  'd-salon': `
NEW|髪[かみ] を ＿＿ 。|切[き]ります=切る / 書[か]きます=書く / 飲[の]みます=飲む|I get my hair cut.|切ります is "cut".
NEW|短[みじか]く ＿＿ ください 。|して=する / 見[み]て=見る / 来[き]て=来る|Make it short, please.|〜くしてください after an adjective asks for a change.
N5|前髪[まえがみ] は 少[すこ]し ＿＿ です 。|長[なが]い / 長[なが]く=長い / 長[なが]さ|The bangs are a little long.|長い goes before です. 長く goes before a verb.
N5|土曜日[どようび] の 三時[さんじ] ＿＿ 予約[よやく] しました 。|に / で / へ|I booked for three on Saturday.|に marks a clock time.
N4|この 写真[しゃしん] ＿＿ して ください 。|みたいに / みたいな / みたいだ|Please make it like this photo.|みたいに goes before a verb.
N4|もう 少[すこ]し ＿＿ も いい です か 。|短[みじか]く=短い して / 短[みじか]い して / 短[みじか]さ して|May I make it a little shorter?|い becomes く before する.
N3|かゆい ところ が ＿＿ 、 おっしゃって=おっしゃる ください 。|ございましたら=ございます / ございます のに / ございません ほど|If you itch anywhere, please tell me.|ございましたら is a polite あったら.
N3|思[おも]った=思う ＿＿ 仕上[しあ]がり に なりました=なる 。|とおり の / とおり に / ため の|It turned out just as I'd hoped.|とおりの goes before a noun.
N2|髪質[かみしつ] に ＿＿ 、 時間[じかん] が かかる こと が あります 。|よって は / とって は / つれて は|Depending on your hair, it can take a while.|によっては picks out some cases.
N2|湿気[しっけ] が 多[おお]い と 、 どうしても ＿＿ です 。|広[ひろ]がり がち / 広[ひろ]がる っこない / 広[ひろ]がり 得[え]ない|When it's humid, it always tends to puff up.|〜がち is a tendency you don't love.
N1|伸[の]びる に ＿＿ 、 印象[いんしょう] も 変[か]わって=変わる いく 。|つれ=つれる / もまして / かたく ない|As it grows, the impression changes too.|につれ links two changes. In writing the て drops.
N1|美容師[びようし] の 腕[うで] も ＿＿ こと ながら 、 聞[き]き上手[じょうず] な の が 人気[にんき] の 理由[りゆう] だ 。|さる / ある / いざ|The stylist's skill is one thing, but they're popular for being such a good listener.|〜もさることながら is "not only, but even more".`,
  'd-library': `
NEW|本[ほん] を ＿＿ 。|読[よ]みます=読む / 飲[の]みます=飲む / 切[き]ります=切る|I read a book.|読みます is "read".
NEW|＿＿ に して ください 。|静[しず]か / 元気[げんき] / 有名[ゆうめい]|Please be quiet.|静か is "quiet". You'll see it on the wall.
N5|本[ほん] を 三冊[さんさつ] ＿＿ 。|借[か]ります=借りる / 着[き]ます=着る / 降[お]ります=降りる|I borrow three books.|借ります is "borrow". 冊 counts books.
N5|月曜日[げつようび] は ＿＿ です 。|休[やす]み / 休[やす]む / 休[やす]んで=休む|It's closed on Mondays.|休み is the noun, so it can go before です.
N4|二週間[にしゅうかん] ＿＿ 返[かえ]して=返す ください 。|以内[いない] に / の 間[あいだ] も / ずつ で|Please return it within two weeks.|以内に is "within".
N4|この 本[ほん] は もう ほか の 人[ひと] に ＿＿ 。|借[か]りられて=借りる います / 借[か]りさせます=借りる / 借[か]りましょう=借りる|Someone else has already borrowed this book.|借りられている is passive: it has been borrowed.
N3|読[よ]み ＿＿ の 本[ほん] に 、 しおり を はさみました=はさむ 。|かけ / きり / すぎ|I put a bookmark in the book I was halfway through.|〜かけ is started and not finished.
N3|予約[よやく] した 本[ほん] が 届[とど]き ＿＿ 、 ご連絡[れんらく] します 。|次第[しだい] / ながら / たて|We'll contact you as soon as the book you reserved arrives.|〜次第 is "as soon as".
N2|館内[かんない] で の 通話[つうわ] は ご ＿＿ ください 。|遠慮[えんりょ] / 参加[さんか] / 利用[りよう]|Please don't make calls inside the library.|ご遠慮ください is a soft "please don't".
N2|延滞[えんたい] が ある ＿＿ 、 新[あたら]しい 本[ほん] は 借[か]りられません=借りる 。|限[かぎ]り / おかげ で / わり に|As long as you have overdue books, you can't borrow new ones.|〜限り is "for as long as".
N1|貴重[きちょう] な 資料[しりょう] に ＿＿ 、 閲覧[えつらん] は 事前[じぜん] 申請[しんせい] に 限[かぎ]る 。|つき / おき / して は|As these are rare materials, they may be viewed only by prior request.|につき on a notice gives the reason.
N1|時[とき] を 忘[わす]れて=忘れる 、 閉館[へいかん] まで 読[よ]み ＿＿ 。|ふけった=ふける / あぐねた=あぐねる / そびれた=そびれる|I lost track of time and read until closing.|読みふける is to be lost in reading. 〜そびれる is to miss your chance.`,
  'd-matsuri': `
NEW|お祭[まつ]り に ＿＿ 。|行[い]きます=行く / 食[た]べます=食べる / 読[よ]みます=読む|I go to the festival.|行きます is "go".
NEW|花火[はなび] が ＿＿ です 。|きれい / 安[やす]く=安い / 元気[げんき]|The fireworks are beautiful.|きれい is "beautiful", and "clean" too.
N5|かき氷[ごおり] は ＿＿ が いい です か 。|何味[なにあじ] / 何冊[なんさつ] / 何匹[なんびき]|What flavor of shaved ice would you like?|味 is "taste" or "flavor".
N5|一緒[いっしょ] に ＿＿ か 。|踊[おど]りません=踊る / 踊[おど]りました=踊る / 踊[おど]って=踊る|Won't you dance with us?|〜ませんか is an invitation.
N4|人[ひと] が 多[おお]くて=多い 、 なかなか 前[まえ] に ＿＿ 。|進[すす]めません=進める / 進[すす]みましょう=進む / 進[すす]んで=進む います|There are so many people that we can hardly move forward.|なかなか with a negative is "not easily".
N4|浴衣[ゆかた] を ＿＿ まま 、 電車[でんしゃ] に 乗[の]りました=乗る 。|着[き]た=着る / 着[き]る / 着[き]て=着る|I got on the train still wearing my yukata.|〜たまま is "still in that state".
N3|花火[はなび] が 上[あ]がる ＿＿ 、 みんな が 声[こえ] を 上[あ]げた=上げる 。|たびに / わりに / くせに|Every time a firework went up, everyone cheered.|〜たびに is "every time".
N3|雨[あめ] が 降[ふ]っても=降る 、 お祭[まつ]り は ＿＿ そう です 。|行[おこな]われる=行う / 行[おこな]わせる=行う / 行[おこな]い=行う|I hear the festival will be held even if it rains.|行われる is how events are "held".
N2|荒天[こうてん] の ＿＿ は 、 翌日[よくじつ] に 順延[じゅんえん] いたします 。|場合[ばあい] / 反面[はんめん] / 一方[いっぽう]|In bad weather, it'll be moved to the next day.|順延 is moving an event back a day at a time.
N2|足元[あしもと] が 大変[たいへん] 混雑[こんざつ] して います 。 立[た]ち止[ど]まらず に お ＿＿ ください 。|進[すす]み / 止[と]まり / 残[のこ]り|It's very crowded. Please keep moving and don't stop.|お進みください is what the police car says over its speaker.
N1|老[お]い も 若[わか]き も 、 太鼓[たいこ] の 音[おと] に 心[こころ] を ＿＿ 。|躍[おど]らせて=躍らせる いた / 鬼[おに] に して いた / 砕[くだ]いて=砕く いた|Young and old alike were thrilled by the sound of the drums.|心を躍らせる is hearts dancing. 心を鬼にする is being strict.
N1|担[にな]い手[て] 不足[ぶそく] から 、 祭[まつ]り は 存続[そんぞく] の 危機[きき] に ＿＿ いる 。|瀕[ひん]して=瀕する / 際立[きわだ]って=際立つ / 恵[めぐ]まれて=恵まれる|With too few people to carry it on, the festival is in danger of ending.|危機に瀕する is to be on the brink.`,
  'd-gomi': `
NEW|ごみ を ＿＿ 。|出[だ]します=出す / 飲[の]みます=飲む / 買[か]います=買う|I put the trash out.|出します is "put out". ごみを出す is the whole phrase.
NEW|今日[きょう] は 何[なん] ＿＿ です か 。|曜日[ようび] / 人[にん] / 円[えん]|What day of the week is it today?|曜日 is the day of the week. Trash depends on it.
N5|燃[も]える ごみ は 月曜日[げつようび] ＿＿ 木曜日[もくようび] です 。|と / を / へ|Burnable trash is Monday and Thursday.|と joins two things.
N5|朝[あさ] 八時[はちじ] ＿＿ 出[だ]して=出す ください 。|まで に / ずつ / より|Please put it out by eight in the morning.|までに is "by". まで alone would be "until".
N4|袋[ふくろ] に 名前[なまえ] を ＿＿ いけません 。|書[か]かなければ=書く / 書[か]いたら=書く / 書[か]いて=書く も|You have to write your name on the bag.|〜なければいけません is "must".
N4|ラベル を ＿＿ 、 中[なか] を 洗[あら]います=洗う 。|はがして=はがす から / はがす から / はがした=はがす まま|After peeling off the label, you rinse the inside.|〜てから puts things in order.
N3|分[わ]け方[かた] は 、 町[まち] に ＿＿ 違[ちが]います=違う 。|よって=よる / とって / 対[たい]して=対する|How you sort it depends on the town.|によって is "depending on".
N3|前[まえ] の 晩[ばん] に 出[だ]す と 、 カラス に ＿＿ しまいます=しまう 。|荒[あ]らされて=荒らす / 荒[あ]らして=荒らす / 荒[あ]れさせて=荒れる|If you put it out the night before, the crows tear it open.|荒らされる is passive: it's done to your bag.
N2|収集日[しゅうしゅうび] 以外[いがい] の ごみ 出[だ]し は 、 固[かた]く お ＿＿ します 。|断[ことわ]り / 勧[すす]め / 誘[さそ]い|Putting trash out on other days is strictly forbidden.|固くお断りします is the firmest polite "no" on a sign.
N2|分別[ぶんべつ] が 不十分[ふじゅうぶん] な もの は 、 収集[しゅうしゅう] いたし ＿＿ 。|かねます=かねる / かねません=かねる / がち です|We can't collect items that haven't been sorted properly.|〜かねます is "can't", politely. 〜かねません is "might".
N1|不法[ふほう] 投棄[とうき] は 、 法律[ほうりつ] に より 罰[ばっ]せられる=罰する こと ＿＿ 。|がある / はない / にない|Illegal dumping may be punished by law.|〜ことがある here is "may", and it's meant.
N1|一人[ひとり] 一人[ひとり] の 心[こころ]がけ ＿＿ して 、 ごみ の 減量[げんりょう] は 実現[じつげん] しない 。|なく / なき / ない|Without everyone doing their part, less trash will never happen.|〜なくして…ない is "without X, no Y".`,
};
export const QUESTIONS = Object.fromEntries(Object.entries(ASK).map(([id, text]) => { const by = Object.fromEntries(LEVELS.map(l => [l, []])); for (const l of text.trim().split('\n')) { const [lv, x, o, en, why] = l.split('|'), all = o.split(' / '); by[lv].push({ x, o: all, en, why }); } return [id, by]; }));
// The last question of a visit. Nothing depends on it: the stamp is already earned.
export async function lastQuestion(s, id) {
  const list = QUESTIONS[id]?.[s.level || 'N5']; if (!list?.length) return;
  const q = s.vary(`last-${id}-${s.level || 'N5'}`, list); await s.blank(['NEW', 'N5', 'N4'].includes(s.level || 'N5') ? `One more, at your level: ${q.en}` : 'One more, at your level.', q.x, q.o, q.o[0], `${q.en}|${q.why}`);
}
