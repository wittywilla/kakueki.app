// The phrase lessons: four lines for your own needs, four for asking about someone else's, and four you may hear back, at each level.
// say: [Japanese, English]. use: when you'd say it, or what they mean by it. tip: what to watch for. Nobody here ever promises that a food is safe.
const S = (say, en, useEn, useJa, tip, who) => ({ say: [say, en], use: { en: useEn, ja: useJa }, ...(tip && { tip: { en: tip[0], ja: tip[1] } }), ...(who && { who }) });
const DINER = ['diner', { who: [{ kind: 'tanuki', on: 'apron bandana:#C4402F' }], dishes: ['udon', 'rice', 'miso'] }, { en: 'The owner of a small diner, behind the counter.', ja: '小[ちい]さい 食堂[しょくどう] の 人[ひと] が 、 カウンター の 向[む]こう に います 。' }];
const HOME = ['home', { who: [{ kind: 'snow' }, { kind: 'redpanda' }], dishes: ['tea', 'fruit', 'tea'] }, { en: 'Two friends at your table, with tea and fruit.', ja: '友[とも]だち が 二人[ふたり] 、 家[いえ] に 来[き]て=来る います 。' }];
const PUB = ['izakaya', { who: [{ kind: 'grey', on: 'apron' }], dishes: ['edamame', 'yakitori', 'tofu'] }, { en: 'Someone working at a pub, with small dishes on the counter.', ja: '居酒屋[いざかや] の 店員[てんいん] が います 。' }];
const WORK = ['office', { who: [{ kind: 'sand', on: 'glasses' }, { kind: 'grey', on: 'tie' }, { kind: 'rabbit', on: 'scarf:#3E7F8C' }] }, { en: 'Three coworkers at a table.', ja: '同僚[どうりょう] が 三人[さんにん] います 。' }];
const view = (a, b, c) => ({ mine: a, theirs: b, back: c });
export const LESSONS = {
  NEW: { view: view(DINER, HOME, DINER),
    mine: [
      S('卵[たまご] の アレルギー が あります=ある 。', 'I\'m allergic to eggs.', 'Eggs make you ill', '卵[たまご] を 食[た]べる と 、 病気[びょうき] に なる とき', ['Change the first word for anything else: 牛乳 is milk, 小麦 is wheat, えび is shrimp or prawns.', '最初[さいしょ] の 言葉[ことば] を 変[か]えて=変える 使[つか]えます=使う 。 牛乳[ぎゅうにゅう] 、 小麦[こむぎ] 、 えび 。']),
      S('肉[にく] は 食[た]べません=食べる 。', 'I don\'t eat meat.', 'You don\'t eat meat, for any reason', '肉[にく] を 食[た]べない=食べる とき', ['You don\'t have to say why.', '理由[りゆう] は 言[い]わなくても=言う いい です 。']),
      S('豚肉[ぶたにく] は 入[はい]って います か 。', 'Is there pork in it?', 'You want to know if a dish has pork in it', '豚肉[ぶたにく] が ある か 知[し]りたい=知る とき'), S('これ は 何[なん] です か 。', 'What\'s this?', 'You don\'t know what something is', '何[なに]か 分[わ]からない=分かる とき'),
    ],
    theirs: [
      S('食[た]べられない=食べる もの は あります=ある か 。', 'Is there anything you can\'t eat?', 'You\'re choosing food for someone', 'だれか と 食[た]べる 前[まえ]に', ['This is the most useful question on this page. It covers allergies, faith, health and everything else, and doesn\'t ask why.', 'いちばん 役[やく] に 立[た]つ 質問[しつもん] です 。 理由[りゆう] は 聞[き]きません=聞く 。']),
      S('お酒[さけ] は 飲[の]みます=飲む か 。', 'Do you drink alcohol?', 'You\'re about to order drinks', '飲[の]み物[もの] を 頼[たの]む 前[まえ]に'), S('これ は 食[た]べられます=食べる か 。', 'Can you eat this?', 'You\'re offering one dish', '料理[りょうり] を すすめる とき'), S('わかりました=分かる 。 ありがとう 。', 'Got it. Thank you.', 'They\'ve told you what they can\'t eat', '食[た]べられない=食べる ものを 聞[き]いた=聞く あとで', ['That\'s all you need to say. No questions, no jokes.', 'これ だけで いい です 。']),
    ],
    back: [
      S('はい 、 入[はい]って います 。', 'Yes, it\'s in there.', 'It has that in it', 'それ が 入[はい]って いる', null, '店員'), S('いいえ 、 入[はい]って いません 。', 'No, it isn\'t in there.', 'It isn\'t one of the ingredients', '材料[ざいりょう] では ない', ['This is about the recipe. For an allergy, ask about the pan and the oil as well.', '材料[ざいりょう] の 話[はなし] です 。 アレルギー なら 、 道具[どうぐ] や 油[あぶら] も 聞[き]きましょう=聞く 。'], '店員'),
      S('すみません 、 ありません=ある 。', 'Sorry, we don\'t have any.', 'They have nothing like that', 'その 料理[りょうり] は ない', null, '店員'), S('ちょっと 待[ま]って=待つ ください=下さる 。', 'One moment, please.', 'They want you to wait', '待[ま]って=待つ ほしい', null, '店員'),
    ] },
  N5: { view: view(DINER, HOME, PUB),
    mine: [
      S('えび と かに は 食[た]べられません=食べる 。', 'I can\'t eat shrimp or crab.', 'Shrimp and crab are out', 'えび と かに が だめ な とき', ['食べられません=食べる is "can\'t". 食べません=食べる is "don\'t". Both are fine, but "can\'t" sounds more serious.', '「 食[た]べられません=食べる 」 の ほう が 、 強[つよ]く=強い 聞[き]こえます=聞こえる 。']),
      S('肉[にく] と 魚[さかな] は 食[た]べません=食べる 。', 'I don\'t eat meat or fish.', 'You\'re vegetarian or vegan', 'ベジタリアン や ヴィーガン の 人[ひと] が 使[つか]う', ['Clearer than ベジタリアン alone. Some people take that word to mean "no meat, but fish is fine".', '「 ベジタリアン 」 だけ より 、 よく 伝[つた]わります=伝わる 。']),
      S('この カード を 見[み]て ください=下さる 。', 'Please look at this card.', 'You have your needs in writing', '紙[かみ] に 書[か]いて ある とき'), S('お酒[さけ] は 入[はい]って います か 。', 'Is there any alcohol in it?', 'You\'re asking about alcohol in a dish', '料理[りょうり] に お酒[さけ] が ある か 知[し]りたい=知る とき', ['Cooking sake and mirin are in many sauces.', '料理酒[りょうりしゅ] や みりん も お酒[さけ] です 。']),
    ],
    theirs: [
      S('何[なに]か 食[た]べられない=食べる もの は あります=ある か 。', 'Is there anything you can\'t eat?', 'You\'re planning a meal and want to ask openly', '食事[しょくじ] を 決[き]める 前[まえ]に', ['Ask everyone the same question, whoever they are. You can\'t tell by looking.', 'みんな に 同[おな]じよう に 聞[き]きましょう=聞く 。 見[み]た=見る だけ では 分[わ]かりません=分かる 。']),
      S('どんな もの が いい です か 。', 'What kind of thing would you like?', 'You\'d like to know what they enjoy', '好[す]き な ものを 聞[き]く とき', ['After what they can\'t have, ask what they like.', '食[た]べられない=食べる ものの 次[つぎ] に 、 好[す]き な もの も 聞[き]きましょう=聞く 。']),
      S('この 店[みせ] は どう です か 。', 'How about this restaurant?', 'You\'re suggesting a place', '店[みせ] を 決[き]める とき', ['Send the menu with it, so they can check.', 'メニュー も いっしょに 送[おく]りましょう=送る 。']), S('一緒[いっしょ] に 見[み]ましょう=見る 。', 'Let\'s look at it together.', 'You\'re both checking a menu or a label', 'メニュー や ラベル を 見[み]る とき'),
    ],
    back: [
      S('少[すこ]し 入[はい]って います 。', 'There\'s a little in it.', 'It does have some in it', 'それ が 入[はい]って いる', ['"A little" still means yes.', '「 少[すこ]し 」 でも 、 入[はい]って います 。'], '店員'), S('すみません 、 わかりません=分かる 。', 'Sorry, I don\'t know.', 'They can\'t tell you', '答[こた]えられない=答える', ['An honest answer, and a useful one. Ask who would know, or choose something else.', '正直[しょうじき] な 答[こた]え です 。 ほか の 人[ひと] に 聞[き]く か 、 別[べつ] の もの に しましょう 。'], '店員'),
      S('キッチン に 聞[き]きます=聞く 。', 'I\'ll ask the kitchen.', 'They\'re going to check with the cook', '料理[りょうり] する 人[ひと] に 聞[き]いて くれる', null, '店員'), S('卵[たまご] は 使[つか]って=使う いません 。', 'We don\'t use egg.', 'Egg isn\'t in the recipe', 'レシピ に 卵[たまご] は ない', ['It says nothing yet about shared pans.', '道具[どうぐ] の こと は 、 まだ 分[わ]かりません=分かる 。'], '店員'),
    ] },
  N4: { view: view(DINER, HOME, PUB),
    mine: [
      S('アレルギー な ので 、 少[すこ]し でも だめ です 。', 'It\'s an allergy, so even a little is no good.', 'They\'ve offered you "just a little"', '「 少[すこ]し なら 」 と 言[い]われた=言う とき', ['なので gives the reason. It\'s firm, and still polite.', '「 なので 」 で 理由[りゆう] を 言[い]います=言う 。']),
      S('だし は 何[なに] から 取[と]って=取る います か 。', 'What\'s the stock made from?', 'A dish looks vegetarian, but has a broth', '野菜[やさい] の 料理[りょうり] に スープ が ある とき', ['The usual answer is かつお (bonito), 煮干し (dried sardines), 昆布 (kelp), or a mix.', 'かつお 、 煮干[にぼ]し 、 昆布[こんぶ] が 多[おお]い です 。']),
      S('宗教[しゅうきょう] の 理由[りゆう] で 、 豚肉[ぶたにく] は 食[た]べません=食べる 。', 'I don\'t eat pork, for religious reasons.', 'You want to say it\'s about your faith', '宗教[しゅうきょう] の こと だと 伝[つた]えたい=伝える とき', ['Giving the reason is up to you.', '理由[りゆう] を 言[い]う か どう か は 、 自由[じゆう] です 。']),
      S('お酒[さけ] を 使[つか]わないで=使う 作[つく]れます=作る か 。', 'Could you make it without alcohol?', 'You\'d like a dish cooked differently', '作[つく]り方[かた] を 変[か]えて=変える ほしい とき'),
    ],
    theirs: [
      S('食[た]べられない=食べる もの が あったら=ある 、 先[さき] に 教[おし]えて=教える ください=下さる 。', 'If there\'s anything you can\'t eat, please tell me beforehand.', 'You\'re inviting people in writing', 'みんな に メッセージ を 送[おく]る とき'), S('みりん も 使[つか]わない=使う ほう が いい です か 。', 'Should I leave out mirin too?', 'You\'re checking how far to go', 'どこ まで 気[き] を つける か 聞[き]く とき', ['A good question, because people draw the line in different places.', '人[ひと] によって 違[ちが]う ので 、 いい 質問[しつもん] です 。']),
      S('材料[ざいりょう] を 全部[ぜんぶ] 書[か]きました=書く 。 見[み]て もらえます=もらう か 。', 'I\'ve written down all the ingredients. Could you take a look?', 'You cooked, and want them to check', '料理[りょうり] を 作[つく]った=作る あとで', ['They know their needs better than you do. Let them decide.', '決[き]める のは 、 食[た]べる 人[ひと] です 。']), S('無理[むり] に 食[た]べなくて=食べる も いい です よ 。', 'You don\'t have to eat it.', 'Someone is hesitating', '相手[あいて] が 困[こま]って=困る いる とき'),
    ],
    back: [
      S('ちょっと 難[むずか]しい です 。', 'That\'s a bit difficult.', 'No, they can\'t do it', 'できない', ['It sounds like "maybe". It means no.', '「 できません=できる 」 と いう 意味[いみ] です 。'], '店員'), S('たぶん 大丈夫[だいじょうぶ] だ と 思[おも]います=思う 。', 'I think it\'s probably all right.', 'They aren\'t sure', 'はっきり 分[わ]からない=分かる', ['たぶん means nobody has checked. Ask them to.', '「 たぶん 」 は 、 確[たし]かめて=確かめる いない と いう こと です 。'], '店員'),
      S('卵[たまご] を のせない=のせる こと は できます=できる 。', 'We can leave the egg off.', 'They can take out what\'s on top', '上[うえ] の 卵[たまご] だけ なくせる=なくす', ['There may be egg in the noodles or the sauce as well. Ask.', 'めん や ソース に も 卵[たまご] が ある かもしれません 。'], '店員'), S('確認[かくにん] して=する きます=来る 。', 'I\'ll go and check.', 'They\'re going to find out', '調[しら]べ=調べる に 行[い]く', null, '店員'),
    ] },
  N3: { view: view(PUB, WORK, DINER),
    mine: [
      S('好[す]き嫌[きら]い で は なくて=ない 、 アレルギー な ん です 。', 'It isn\'t that I\'m picky. It\'s an allergy.', 'They think you just don\'t like it', '苦手[にがて] な だけ だと 思[おも]われた=思う とき'), S('そば と 同[おな]じ お湯[ゆ] で ゆでて=ゆでる います か 。', 'Do you boil it in the same water as the soba?', 'The noodles are fine, but the pot may not be', 'めん は いい けれど 、 なべ が 心配[しんぱい] な とき', ['If you have a soba allergy, specialists advise not eating where soba is served at all.', 'そばアレルギー の 人[ひと] は 、 そば を 出[だ]す 店[みせ] を 避[さ]ける ように 勧[すす]められて=勧める います 。']),
      S('念[ねん]のため 、 もう 一度[いちど] 確[たし]かめて=確かめる もらえません=もらう か 。', 'Just to be sure, could you check once more?', 'The answer was vague', '返事[へんじ] が はっきり しない=する とき', ['念のため makes it about being careful, not about doubting them.', '「 念[ねん]のため 」 と 言[い]う と 、 相手[あいて] を 疑[うたが]って=疑う いる ように 聞[き]こえません=聞こえる 。']),
      S('食[た]べられる=食べる 料理[りょうり] が なければ=ない 、 はっきり 言[い]って=言う ください=下さる 。', 'If there\'s nothing I can eat, please just say so.', 'You want an honest no', '正直[しょうじき] に 答[こた]えて=答える ほしい とき', ['It lets the staff off the hook, so you get a real answer.', '店[みせ] の 人[ひと] も 、 本当[ほんとう] の こと を 言[い]いやすく=言う なります=なる 。']),
    ],
    theirs: [
      S('皆[みな]さん に 聞[き]いて いる ん です が 、 食[た]べられない=食べる もの は あります=ある か 。', 'I\'m asking everybody: is there anything you can\'t eat?', 'You don\'t want to single anyone out', '一人[ひとり] だけ 目立[めだ]たせたく=目立つ ない とき'), S('どこ まで 気[き] を つければ=付ける いい か 、 教[おし]えて=教える ください=下さる 。', 'Please tell me how careful I need to be.', 'You need the details', '詳[くわ]しく=詳しい 知[し]りたい=知る とき', ['Ask about shared pans, sauces and stock, and then do what they say.', '道具[どうぐ] や ソース 、 だし の こと も 聞[き]きましょう=聞く 。']),
      S('袋[ふくろ] と ラベル を 取[と]って=取る あります=ある 。 見[み]ます=見る か 。', 'I\'ve kept the packets and labels. Would you like to see them?', 'You\'ve cooked with packaged food', '買[か]った=買う 材料[ざいりょう] を 使[つか]った=使う とき'), S('ごめんなさい 、 ソース に 牛乳[ぎゅうにゅう] が 入[はい]って いました=いる 。', 'I\'m sorry, there was milk in the sauce.', 'You\'ve noticed a mistake of your own', '自分[じぶん] の 間違[まちが]い に 気[き]づいた=気づく とき', ['Say it at once, before anyone eats. It\'s never too awkward to say.', '気[き]づいたら=気づく 、 すぐ に 言[い]いましょう=言う 。']),
    ],
    back: [
      S('ソース に は 入[はい]って いない はず です 。', 'It shouldn\'t be in the sauce.', 'They expect not, but haven\'t checked', 'そう 思[おも]う が 、 確[たし]かめて=確かめる いない', ['はず is what someone expects, not what they know.', '「 はず 」 は 、 予想[よそう] です 。'], '店員'), S('同[おな]じ 油[あぶら] で 揚[あ]げて=揚げる いる ので 、 お勧[すす]め できません=できる 。', 'It\'s fried in the same oil, so I can\'t recommend it.', 'The oil is shared, so it isn\'t for you', '油[あぶら] が 同[おな]じ な ので 、 やめた=やむ ほう が いい', ['This is good service. Thank them.', 'とても 親切[しんせつ] な 答[こた]え です 。'], '店員'),
      S('うち=うつ で は 対応[たいおう] して=する いない ん です 。', 'It isn\'t something we can cater for.', 'This place can\'t do it', 'この 店[みせ] では できない=できる', null, '店員'), S('メーカー に 聞[き]かない=聞く と 分[わ]かりません=分かる 。', 'We\'d have to ask the manufacturer.', 'It\'s ready-made, and they don\'t know what\'s in it', '店[みせ] で 作[つく]って=作る いない ので 、 分[わ]からない=分かる', null, '店員'),
    ] },
  N2: { view: view(DINER, WORK, PUB),
    mine: [
      S('小麦[こむぎ] だけ で なく 、 大麦[おおむぎ] や ライ麦[むぎ] も 食[た]べられません=食べる 。', 'It isn\'t only wheat. I can\'t eat barley or rye either.', '"No wheat" isn\'t enough for you', '「 小麦[こむぎ]なし 」 だけ では 足[た]りない=足りる とき', ['グルテン alone may not be understood, so name the grains.', '「 グルテン 」 だけ では 伝[つた]わらない=伝わる こと が あります 。']),
      S('微量[びりょう] で も 症状[しょうじょう] が 出[で]る ので 、 調理器具[ちょうりきぐ] を 分[わ]けて=分ける いただけます=いただく か 。', 'Even traces cause symptoms, so could you use separate utensils?', 'Shared equipment matters to you', '道具[どうぐ] が 同[おな]じ だと 困[こま]る とき'), S('ハラール の 認証[にんしょう] は 、 どちら の 団体[だんたい] の もの です か 。', 'Which organization is the halal certification from?', 'There\'s a mark, and you want to know whose it is', 'マーク を 出[だ]した=出す ところを 知[し]りたい=知る とき', ['Japan has many certifiers, and no single national one.', '日本[にほん] には 、 認証[にんしょう]団体[だんたい] が いくつ も あります 。']),
      S('難[むずか]しい よう でしたら=だ 、 遠慮[えんりょ] なく おっしゃって=おっしゃる ください=下さる 。', 'If it\'s difficult, please don\'t hesitate to say so.', 'You\'re giving them an easy way to say no', '断[ことわ]りやすく=断る したい=したう とき'),
    ],
    theirs: [
      S('アレルギー や 宗教上[しゅうきょうじょう] の 理由[りゆう] など で 、 召[め]し上[あ]がれない=召し上がる もの が ございましたら=ござる 、 お知[し]らせ ください=下さる 。', 'If there\'s anything you can\'t eat, because of allergies, faith or other reasons, please let us know.', 'You\'re writing a formal invitation', '正式[せいしき] な 案内[あんない] を 書[か]く とき'), S('理由[りゆう] は 書[か]いて いただかなくて=いただく も 結構[けっこう] です 。', 'There\'s no need to write the reason.', 'You\'re asking on a form, and want to respect privacy', '個人[こじん] の 事情[じじょう] を 聞[き]きたく=聞く ない とき'),
      S('別[べつ] の お料理[りょうり] も ご用意[ようい] できます=できる が 、 いかが なさいます=なさる か 。', 'We can also prepare a different dish. What would you prefer?', 'You\'re offering a choice, not deciding for them', '相手[あいて] に 選[えら]んで もらう とき'), S('お答[こた]え に なりにくい=なる こと でしたら=だ 、 後[あと] で こっそり 教[おし]えて=教える ください=下さる 。', 'If it\'s hard to say here, please tell me quietly later.', 'Other people are listening', 'ほか の 人[ひと] が 聞[き]いて いる とき'),
    ],
    back: [
      S('完全[かんぜん] に 取[と]り除[のぞ]く こと は お約束[やくそく] できません=できる 。', 'We can\'t promise to remove it completely.', 'There may be traces', '少[すこ]し 残[のこ]る かもしれない', ['A careful kitchen says this. It\'s information, not rudeness.', '慎重[しんちょう] な 店[みせ] ほど 、 こう 言[い]います=言う 。'], '店長'), S('すべて 同[おな]じ 厨房[ちゅうぼう] で 調理[ちょうり] して=する おります=おる 。', 'Everything is prepared in the same kitchen.', 'They can\'t rule out contact with other food', 'ほか の 食材[しょくざい] と 触[ふ]れる 可能性[かのうせい] が ある', null, '店長'),
      S('前日[ぜんじつ] まで に ご連絡[れんらく] いただければ=いただく 、 ご用意[ようい] できます=できる 。', 'If you contact us by the day before, we can prepare something.', 'Not today, but yes with notice', '今日[きょう] は 無理[むり] だ が 、 予約[よやく] すれば=する できる', null, '店長'), S('仕入[しい]れ に よって 、 原材料[げんざいりょう] が 変[か]わる こと が ございます=ござる 。', 'The ingredients can change depending on what we buy in.', 'Last time\'s answer may be out of date', '前[まえ] と 同[おな]じ とは 限[かぎ]らない=限る', ['This is why you ask every time, even at a favorite place.', 'だから 、 毎回[まいかい] 聞[き]きます=聞く 。'], '店長'),
    ] },
  N1: { view: view(DINER, ['hall', { who: [{ kind: 'sand', on: 'glasses' }, { kind: 'shiba', on: 'kippah:#28405E' }, { kind: 'bear' }] }, { en: 'Guests at a formal dinner.', ja: '改[あらた]まった=改まる 食事会[しょくじかい] の 客[きゃく] が 三人[さんにん] います 。' }], DINER),
    mine: [
      S('誤[あやま]って=誤る 口[くち] に した 場合[ばあい] 、 命[いのち] に 関[かか]わる おそれ が あります=ある 。', 'If I eat it by mistake, it could be life-threatening.', 'They need to know how serious it is', '深刻[しんこく]さ を 正確[せいかく] に 伝[つた]えたい=伝える とき'), S('仕込[しこ]み の 段階[だんかい] で 混入[こんにゅう] する 可能性[かのうせい] は あります=ある か 。', 'Could it get in while the food is being prepped?', 'You\'re asking about before the cooking starts', '調理[ちょうり] の 前[まえ] の 作業[さぎょう] に ついて=つく 聞[き]く とき', ['仕込み is everything done ahead: stock, marinades, doughs.', 'だし や 下味[したあじ] は 、 仕込[しこ]み の 段階[だんかい] で 入[はい]ります 。']),
      S('無理[むり] を 申[もう]し上[あ]げる つもり は ございません=ござる ので 、 率直[そっちょく] に お聞[き]かせ ください=下さる 。', 'I don\'t mean to ask the impossible, so please be frank with me.', 'You want honesty more than politeness', '率直[そっちょく] な 返答[へんとう] が ほしい とき'), S('戒律[かいりつ] に 沿[そ]った=沿う 食事[しょくじ] を 持[も]ち込[こ]ませて=持ち込む いただく こと は 可能[かのう] でしょう=だ か 。', 'Would it be possible to bring a meal that follows my religious law?', 'The restaurant can\'t cook for you, but you\'d like to join in', '料理[りょうり] は 頼[たの]めない=頼む が 、 同席[どうせき] したい=する とき'),
    ],
    theirs: [
      S('守[まも]り方[かた] は 人[ひと] それぞれ だ と 存[ぞん]じます=存じる ので 、 具体的[ぐたいてき] に お聞[き]かせ いただけます=いただく か 。', 'I know everyone observes this differently, so could you tell me specifically?', 'You know the name of a practice, but not this person\'s', '言葉[ことば] は 知[し]って=知る いて=いる も 、 その 人[ひと] の 場合[ばあい] を 知[し]らない=知る とき', ['Never decide for someone what their faith asks of them.', 'その 人[ひと] の 信仰[しんこう] を 、 こちら で 判断[はんだん] しません=する 。']),
      S('こちら の 判断[はんだん] だけ で お出[だ] し する こと は いたしません=致す 。', 'We won\'t serve anything on our own judgment alone.', 'You\'re promising to check first', '必[かなら]ず 確認[かくにん] する と 約束[やくそく] する とき'), S('差[さ]し支[つか]え の ない 範囲[はんい] で 、 お知[し]らせ いただければ=いただく 幸[さいわ]い です 。', 'We\'d be grateful for whatever you\'re comfortable telling us.', 'You\'re asking about something private', '立[た]ち入[い]った=立ち入る こと を 尋[たず]ねる とき'),
      S('こちら の 不手際[ふてぎわ] です 。 すぐ に 作[つく]り直[なお]します=作り直す 。', 'That was our mistake. We\'ll make it again right away.', 'The wrong dish has reached the table', '間違[まちが]った=間違う 料理[りょうり] を 出[だ]して しまった=しまる とき', ['Make it fresh. Picking the ingredient out isn\'t enough.', '取[と]り除[のぞ]く の では なく 、 最初[さいしょ] から 作[つく]ります=作る 。']),
    ],
    back: [
      S('細心[さいしん] の 注意[ちゅうい] を 払[はら]って=払う おります=おる が 、 混入[こんにゅう] の 可能性[かのうせい] は 否定[ひてい] できません=できる 。', 'We take every care, but we can\'t rule out traces.', 'Careful, but with no guarantee', '注意[ちゅうい] は して=する いる が 、 保証[ほしょう] は できない=できる', null, '店長'), S('当店[とうてん] で は お受[う]け いたしかねます=致しかねる 。', 'I\'m afraid we\'re unable to take this on.', 'A very polite no', '丁寧[ていねい] に 断[ことわ]って=断る いる', ['〜かねます means "can\'t", however soft it sounds.', '「 〜かねます 」 は 「 できません=できる 」 です 。'], '店長'),
      S('自信[じしん] を 持[も]って お出[だ] し できる=できる の は 、 この 二品[ふたしな] に 限[かぎ]られます=限る 。', 'These two dishes are the only ones we can serve with confidence.', 'Two dishes, and nothing else on the menu', 'ほか の 料理[りょうり] は 勧[すす]められない=勧める', null, '店長'), S('製造元[せいぞうもと] に 確認[かくにん] の うえ 、 折[お]り返[かえ]し ご連絡[れんらく] いたします=致す 。', 'We\'ll check with the manufacturer and get back to you.', 'No answer yet. They\'ll call you', 'まだ 分[わ]からない=分かる ので 、 後[あと]で 連絡[れんらく] する', null, '店長'),
    ] },
};
