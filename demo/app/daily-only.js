// Japanese only: what the daily games say in Japanese when the learner has switched English off (`kk-only-ja`, the same switch as on other pages). English with no Japanese here is hidden, never shown.
// Each line is "English | Japanese". {} stands for anything, and {1}, {2}… puts that part back, in Japanese if it's in THINGS and only if it's a number otherwise.
const LINES = `
You're hungry, thirsty and standing in a konbini. What may you do before you pay? | お腹[なか]も空[す]いたし、喉[のど]も渇[かわ]きました。お金[かね]を払[はら]う前[まえ]にしてもいいことはどれですか。
Do it in the right order. | 正[ただ]しい順番[じゅんばん]でしましょう。
The clerk is being very nice about it. | 店員[てんいん]さんがやさしく教[おし]えてくれました。何[なん]と言[い]いますか。
And the same thing at the register, from the beginning. | レジで、最初[さいしょ]からやってみましょう。
You want to sit at the small table by the window. | 窓[まど]のそばの席[せき]で食[た]べたいです。
You're taking it to the park. | 公園[こうえん]に持[も]っていきます。
Which of these can you do right now, and which wait until you've paid? | 今[いま]してもいいことと、払[はら]った後[あと]ですることに分[わ]けましょう。
It's on a tiny toothpick. | 小[ちい]さいつまようじに刺[さ]さっています。
You liked it. Fill a box at the deli. | おいしかったです。パックに入[い]れて買[か]いましょう。
A little one you're looking after has already found the straw. | 一緒[いっしょ]にいる小[ちい]さい子[こ]が、もうストローを見[み]つけてしまいました。
At the register, ask for one small favor. | レジで一[ひと]つお願[ねが]いしましょう。
You put the bill on the counter. | カウンターに請求書[せいきゅうしょ]を出[だ]しました。
Oh. What now? | 困[こま]りました。どうしますか。
Which line has what you need now? | 今[いま]必要[ひつよう]なのはどの行[ぎょう]ですか。
You have enough cash. | 現金[げんきん]は足[た]ります。
The screen in front of you shows the same amount as your bill. | 画面[がめん]の金額[きんがく]は請求書[せいきゅうしょ]と同[おな]じです。
You get a small slip with a stamp on it. | はんこが押[お]してある小[ちい]さい紙[かみ]をもらいました。
When does it have to be paid by? | いつまでに払[はら]いますか。
How much do you have to pay? | いくら払[はら]いますか。
Pack the box first. | まず荷物[にもつ]を詰[つ]めましょう。
Put the box on the counter and say what you want. | 箱[はこ]をカウンターに置[お]いて、お願[ねが]いしましょう。
The three sides come to {} centimeters. Pull the tape that far. | 三辺[さんぺん]の合計[ごうけい]は{1}センチです。そこまで測[はか]りましょう。
It's a present for {}. | {1}プレゼントです。
Fill in the slip. | 伝票[でんぴょう]に書[か]きましょう。
There are plates inside. | 中[なか]はお皿[さら]です。
It's only sweets. | 中[なか]はお菓子[かし]だけです。
A message about your parcel. Which line do you show at the register? | 荷物[にもつ]のお知[し]らせです。レジで見[み]せるのはどの行[ぎょう]ですか。
Tell the clerk why you're here. | 何[なに]をしに来[き]たか言[い]いましょう。
Type in the number from your message. | お知[し]らせの番号[ばんごう]を入[い]れてください。
The clerk brings four boxes. Which one is for {}? | 箱[はこ]が四[よっ]つあります。お知[し]らせの名前[なまえ]と同[おな]じ箱[はこ]はどれですか。
Your name is on it. | 名前[なまえ]が書[か]いてあります。
Sign that you have it. | 受[う]け取[と]りのサインをしましょう。
The cash machine is at the back, next to the magazines. | ATMは奥[おく]の雑誌[ざっし]の隣[となり]にあります。
How much will it cost to take money out now? | 今[いま]お金[かね]を下[お]ろすと、手数料[てすうりょう]はいくらですか。
You want to take money out. | お金[かね]を下[お]ろしたいです。
Somebody is waiting right behind you. | すぐ後[うし]ろに人[ひと]が並[なら]んでいます。
Put {} yen in the machine. | 機械[きかい]に{1}円[えん]入[い]れてください。
Washing is 500 yen and drying is {}. Put in {} yen. | 洗濯[せんたく]は500円[えん]、乾燥[かんそう]は{1}円[えん]です。{2}円[えん]入[い]れてください。
Get the ticket | 食券[しょっけん]を買[か]う
Cake for four people: size {} | 四人分[よにんぶん]のケーキ、{1}号[ごう]
Cake for six people: size {} | 六人分[ろくにんぶん]のケーキ、{1}号[ごう]
Pick it up on the {} | 受[う]け取[と]りは{1}日[にち]
On the plate: Happy birthday | プレートの文字[もじ]：お誕生日[たんじょうび]おめでとう
On the plate: Congratulations on your wedding | プレートの文字[もじ]：結婚[けっこん]おめでとう
One guest is allergic to peanuts | 落花生[らっかせい]アレルギーの人[ひと]が一人[ひとり]います
{} at {} | {1}、{2}
A haircut | カット
A cut and color | カットとカラー
A wash and cut | シャンプーとカット
About five years old | 五歳[ごさい]くらい
About four years old | 四歳[よんさい]くらい
About six years old | 六歳[ろくさい]くらい
Wearing a pale blue yukata | 水色[みずいろ]の浴衣[ゆかた]を着[き]ています
Wearing a red jinbei | 赤[あか]い甚平[じんべい]を着[き]ています
Wearing a yellow T-shirt | 黄色[きいろ]いTシャツを着[き]ています
With two dads | お父[とう]さんが二人[ふたり]います
Waiting at the help tent | 本部[ほんぶ]テントで待[ま]っています
Booking number {} | 受付番号[うけつけばんごう]：{1}
Pickup on {} the {} | 収集日[しゅうしゅうび]：{2}日[にち]、{1}
Best time: 2 to 4 p.m. | 希望[きぼう]の時間[じかん]：14時[じ]から16時[じ]
Best time: 7 to 9 p.m. | 希望[きぼう]の時間[じかん]：19時[じ]から21時[じ]
Best time: in the morning | 希望[きぼう]の時間[じかん]：午前中[ごぜんちゅう]
Inside: plates | 中身[なかみ]：お皿[さら]
Inside: sweets | 中身[なかみ]：お菓子[かし]
Inside: books | 中身[なかみ]：本[ほん]
To Kobayashi in Hokkaido | 北海道[ほっかいどう]の小林[こばやし]さんへ
To Nakamura in Osaka | 大阪[おおさか]の中村[なかむら]さんへ
To Tanaka in Tokyo | 東京[とうきょう]の田中[たなか]さんへ
To Yamamoto in Kyoto | 京都[きょうと]の山本[やまもと]さんへ
ピッ！ Paid with your card. | ピッ！カードで払[はら]いました。
ピピッ！ You hold your card to the reader. | ピピッ！カードを機械[きかい]にかざしました。
ピロン！ The clerk scans the code on your phone. | ピロン！店員[てんいん]さんがスマホのコードを読[よ]み取[と]りました。
It's only pretend money, so your points are safe. | 練習用[れんしゅうよう]のお金[かね]なので、ポイントは減[へ]りません。
The exact amount! | ちょうどです！
Pay another way | ほかの方法[ほうほう]で払[はら]う
Top up here | ここでチャージする
You need {} yen. | {1}円[えん]必要[ひつよう]です。
You'd like a record of it. | 明細[めいさい]がほしいです。
The machine beeps and opens. Take what's yours, one of each. | ピーッ。自分[じぶん]のものを一[ひと]つずつ取[と]りましょう。
The front and the back should be on one sheet. | 表[おもて]と裏[うら]を一枚[いちまい]にコピーしたいです。
The machine waits for the card. | 機械[きかい]がカードを待[ま]っています。
You sent it ahead and got a number. | データは送[おく]ってあります。番号[ばんごう]ももらいました。
You want the usual small size, for an album. | アルバムに入[い]れる、普通[ふつう]の小[ちい]さいサイズがいいです。
It's a form with a red stamp on it, and the red should show. | 赤[あか]いはんこがある紙[かみ]です。赤[あか]く見[み]えるようにコピーしましょう。
You need {} of {}. | {1}枚[まい]必要[ひつよう]です。
The clerk is at the register. | 店員[てんいん]さんはレジにいます。
Tickets for {}. | {1}のチケットを買[か]いましょう。
You're going on Saturday. | 行[い]くのは土曜日[どようび]です。
How many of each? | それぞれ何枚[なんまい]ですか。
A long slip comes out. What has to happen next? | 長[なが]い紙[かみ]が出[で]てきました。次[つぎ]はどうしますか。
Give the slip to the clerk. | 紙[かみ]を店員[てんいん]さんに渡[わた]しましょう。
The hot case is next to the register. Order for both of you. | レジの横[よこ]に温[あたた]かい食[た]べ物[もの]があります。二人分[ふたりぶん]頼[たの]みましょう。
You want a coffee. | コーヒーが飲[の]みたいです。
The clerk gives you a cup full of ice. You make the coffee yourself. | 氷[こおり]の入[はい]ったカップをもらいました。コーヒーは自分[じぶん]でいれます。
The clerk gives you an empty cup. You make the coffee yourself. | 空[から]のカップをもらいました。コーヒーは自分[じぶん]でいれます。
You have a large cup for iced coffee. Press the right button. | カップはアイスのLです。正[ただ]しいボタンを押[お]しましょう。
You have a large cup for hot coffee. Press the right button. | カップはホットのLです。正[ただ]しいボタンを押[お]しましょう。
You have a medium cup for iced coffee. Press the right button. | カップはアイスのMです。正[ただ]しいボタンを押[お]しましょう。
You have a medium cup for hot coffee. Press the right button. | カップはホットのMです。正[ただ]しいボタンを押[お]しましょう。
Finish your cup. | 仕上[しあ]げをしましょう。
You're going to eat it at home tonight. | 今晩[こんばん]、家[いえ]で食[た]べます。
You're going to eat it in the park in five minutes. | 五分[ごふん]後[ご]に公園[こうえん]で食[た]べます。
Help the clerk get it ready for the microwave. | レンジに入[い]れる前[まえ]の準備[じゅんび]をしましょう。
Ask for one pair. | 一膳[いちぜん]頼[たの]みましょう。
Ask for two pairs. | 二膳[にぜん]頼[たの]みましょう。
You also bought ice cream. | アイスも買[か]いました。
Which line tells you what this really is? | これは本当[ほんとう]は何[なん]ですか。どの行[ぎょう]で分[わ]かりますか。
You wanted juice, and you're already at the register. | ジュースがほしかったのに、もうレジにいます。
Which of these is really juice? | 本当[ほんとう]にジュースなのはどれですか。
Put the juice on the counter. | ジュースをカウンターに置[お]きました。
You ate lunch at the small tables in the corner. Time to clear up. | 店[みせ]の中[なか]でお昼[ひる]を食[た]べました。片付[かたづ]けましょう。
Four bins stand in a row. What goes where? | ごみ箱[ばこ]が四[よっ]つ並[なら]んでいます。どれに入[い]れますか。
You need the restroom. What does the sign ask you to do first? | トイレに行[い]きたいです。まず何[なに]をしますか。張[は]り紙[がみ]を見[み]ましょう。
Ask the clerk. | 店員[てんいん]さんに聞[き]きましょう。
You're done, and passing the register on your way out. | 帰[かえ]りにレジの前[まえ]を通[とお]ります。
You were here an hour ago. Ask. | 一時間[いちじかん]前[まえ]にここに来[き]ました。聞[き]いてみましょう。
It's {}. | {1}です。
It's one o'clock now. | 今[いま]、一時[いちじ]です。
That would be kind. | 助[たす]かります。
The clerk opens the box of forgotten things. Which one is it? | 忘[わす]れ物[もの]の箱[はこ]です。どれですか。
You're going to {} on Saturday: one adult. Tickets from the konbini machine are cheaper, and there's no line. | 土曜日[どようび]に{1}に行[い]きます。大人[おとな]一人[ひとり]です。コンビニの機械[きかい]なら安[やす]くて、並[なら]ばなくてもいいです。
You're going to {} on Saturday: one adult and one child. Tickets from the konbini machine are cheaper, and there's no line. | 土曜日[どようび]に{1}に行[い]きます。大人[おとな]一人[ひとり]と子[こ]ども一人[ひとり]です。コンビニの機械[きかい]なら安[やす]くて、並[なら]ばなくてもいいです。
You're going to {} on Saturday: two adults. Tickets from the konbini machine are cheaper, and there's no line. | 土曜日[どようび]に{1}に行[い]きます。大人[おとな]二人[ふたり]です。コンビニの機械[きかい]なら安[やす]くて、並[なら]ばなくてもいいです。
You're going to {} on Saturday: two adults and one child. Tickets from the konbini machine are cheaper, and there's no line. | 土曜日[どようび]に{1}に行[い]きます。大人[おとな]二人[ふたり]と子[こ]ども一人[ひとり]です。コンビニの機械[きかい]なら安[やす]くて、並[なら]ばなくてもいいです。
You take a can with {} on it from the fridge. It looks like juice. Or is it? | 果物[くだもの]の絵[え]の缶[かん]を取[と]りました。ジュースのようですが、本当[ほんとう]でしょうか。
The box is lighter than you expected. | 思[おも]ったより軽[かる]い箱[はこ]です。
There it is. | ありました。
A customer comes in. | お客[きゃく]さんが来[き]ました。
Your first shift. The apron fits. The name tag says 研修中, "in training", which explains everything you're about to do. | 初[はじ]めてのアルバイトです。名札[なふだ]に「研修中[けんしゅうちゅう]」と書[か]いてあります。
How do you answer the manager? | 店長[てんちょう]に何[なん]と答[こた]えますか。
Today is the {}. Look at each date. | 今日[きょう]は{1}日[にち]です。日付[ひづけ]をよく見[み]ましょう。
They'd like the newer one. | 新[あたら]しいほうがいいそうです。
Listen, and put the order in the bag. | よく聞[き]いて、袋[ふくろ]に入[い]れましょう。
Tell them the total. | 合計[ごうけい]を言[い]いましょう。
They hand you {} yen. | {1}円[えん]受[う]け取[と]りました。
{} yen, and they gave you {}. How much do you give back? | {1}円[えん]です。{2}円[えん]受[う]け取[と]りました。お釣[つ]りはいくらですか。
Of course. | もちろんです。
Get it ready. | 準備[じゅんび]しましょう。
It's hot now. You hand it over. | 温[あたた]まりました。お客[きゃく]さんに渡[わた]します。
They don't want to buy anything. There's one at the next corner. | 買[か]い物[もの]ではないようです。次[つぎ]の角[かど]に一[ひと]つあります。
Ten at night. The evening shift is going home, and there's a notebook on the counter. | 夜[よる]の十時[じゅうじ]です。引[ひ]き継[つ]ぎのノートがあります。
The {} delivery is late. What do you have to do about it? | 配送[はいそう]が遅[おく]れています。何[なに]をしなければなりませんか。
Write the note for the shelf. | 棚[たな]に貼[は]る紙[かみ]を書[か]きましょう。
They look tired. | 疲[つか]れているようです。
They walked all the way back. | わざわざ戻[もど]ってきてくれました。
There is one in the drawer. You have to be careful here. | 引[ひ]き出[だ]しに一[ひと]つあります。でも、気[き]をつけなければなりません。
You're open all night. | この店[みせ]は二十四時間[にじゅうよじかん]営業[えいぎょう]です。
You're at the supa this evening, with a roll of stickers in your apron. People have started to drift closer. | 今晩[こんばん]はスーパーでアルバイトです。値引[ねび]きシールを持[も]っています。お客[きゃく]さんが少[すこ]しずつ近[ちか]づいてきました。
It's {} in the evening. Which sticker is it now? | 夜[よる]の{1}時[じ]です。どのシールを貼[は]りますか。
Set the label printer. This one was {} yen. | 値段[ねだん]を変[か]えましょう。元[もと]の値段[ねだん]は{1}円[えん]です。
Which ones get a sticker? | シールを貼[は]るのはどれですか。
You know the answer, and they know you know. | お客[きゃく]さんがじっと見[み]ています。
It's in the next aisle, by the flour. You have time to walk there. | 隣[となり]の通路[つうろ]の小麦粉[こむぎこ]のそばにあります。案内[あんない]する時間[じかん]もあります。
You look. The customer is right. | 調[しら]べると、お客[きゃく]さんの言[い]うとおりでした。
It said 98 yen, and they paid 120. How much do you give back? | 98円[えん]なのに、120円[えん]もらいました。いくら返[かえ]しますか。
The little one is about to cry. | 小[ちい]さい子[こ]が泣[な]きそうです。
Clean it up before someone slips. | 誰[だれ]かが滑[すべ]る前[まえ]に片付[かたづ]けましょう。
The manager hands you the microphone. The whole store can hear it, including the car park. | 店長[てんちょう]にマイクを渡[わた]されました。店[みせ]じゅうに聞[き]こえます。
How do you begin? | どう始[はじ]めますか。
Now the news. | 次[つぎ]にお知[し]らせです。
And there's a limit. | 数[かず]に限[かぎ]りがあります。
Your voice goes around the store. Forty carts change direction. | 声[こえ]が店[みせ]じゅうに響[ひび]きました。カートがいっせいに動[うご]き出[だ]します。
Say it over the speakers. | 放送[ほうそう]しましょう。
You can't find the {}. A clerk is filling a shelf. | {1}が見[み]つかりません。店員[てんいん]さんが近[ちか]くにいます。
Which sign do you walk to? | どの売[う]り場[ば]に行[い]きますか。
It's on the top shelf, far above Mike's hat. | 一番[いちばん]上[うえ]の棚[たな]にあって、手[て]が届[とど]きません。
Just one. | 一[ひと]つだけほしいです。
Three lunches. Which one has no {} in it? | お弁当[べんとう]が三[みっ]つあります。{1}原材料[げんざいりょう]に入[はい]っていないのはどれですか。
The fish has to be eaten safely. Until when? | この魚[さかな]はいつまでに食[た]べなければなりませんか。
The cookies taste best until when? | このクッキーはいつまでおいしく食[た]べられますか。
It isn't on the label. You show the lunch to a clerk as well. | ラベルには書[か]いてありません。店員[てんいん]さんにも聞[き]きましょう。
What do you do with that? | どうしますか。
It's half past seven in the evening. {} | 夜[よる]の七時半[しちじはん]です。店員[てんいん]さんがお弁当[べんとう]にシールを貼[は]り始[はじ]めました。
This lunch is {} yen. What does it cost with the sticker? | このお弁当[べんとう]は{1}円[えん]です。シールが付[つ]くと、いくらになりますか。
And which one is the best deal? | 一番[いちばん]得[とく]なのはどれですか。
There's one half-price lunch left. Your hand and another hand reach for it. | 半額[はんがく]のお弁当[べんとう]は最後[さいご]の一[ひと]つです。ほかの人[ひと]も手[て]を伸[の]ばしました。
The Sunday flyer is on the table. {} | 日曜日[にちようび]のチラシです。ミケはもうまぐろに丸[まる]をつけました。
You need {}. Which day do you go? | {1}を買[か]いたいです。何曜日[なんようび]に行[い]きますか。
A time sale! Take as many as you're allowed. | タイムセールです。買[か]える数[かず]だけ取[と]りましょう。
An old rabbit next to you asks what the announcement said. | 隣[となり]のおばあさんに、放送[ほうそう]のことを聞[き]かれました。
You do. | 持[も]っています。
You don't. | 持[も]っていません。
You're saving them for the winter prize. | 冬[ふゆ]の景品[けいひん]のために集[あつ]めています。
Maybe another day. | また今度[こんど]にします。
Ask for one. | 一枚[いちまい]頼[たの]みましょう。
Ask for two. | 二枚[にまい]頼[たの]みましょう。
You brought your own bag. | 袋[ふくろ]は持[も]ってきました。
Scan your milk. | 牛乳[ぎゅうにゅう]のバーコードを読[よ]み取[と]りましょう。
The {} have no barcode. | {1}にはバーコードがありません。
Find the {} ramen. | {1}ラーメンを選[えら]びましょう。
There are {} of them in your basket. | かごに{1}個[こ]入[はい]っています。
The light is red and the machine has stopped. | 赤[あか]いランプがついて、機械[きかい]が止[と]まりました。
You have a card. | カードを持[も]っています。
One bag, six things. Put them in so that nothing ends up flat. | 袋[ふくろ]は一[ひと]つ、物[もの]は六[むっ]つです。何[なに]もつぶれないように入[い]れましょう。
You bought something frozen. What does the sign say about the ice? | 冷凍食品[れいとうしょくひん]を買[か]いました。氷[こおり]について何[なん]と書[か]いてありますか。
You're done. What about the basket? | 終[お]わりました。かごはどうしますか。
Someone is waiting for your spot at the table. | 次[つぎ]の人[ひと]が台[だい]が空[あ]くのを待[ま]っています。
You saved up trays, cartons and bottles all week. The supa takes them back. | 一週間[いっしゅうかん]分[ぶん]のトレーとパックとボトルです。スーパーで回収[かいしゅう]しています。
What does the store ask you to do first? | 店[みせ]は、まず何[なに]をしてほしいと言[い]っていますか。
One carton isn't ready yet. | まだ準備[じゅんび]ができていないパックがあります。
Into the right box. | 正[ただ]しい箱[はこ]に入[い]れましょう。
You'd like it {}. | {1}してもらいたいです。
How many do you take home? | いくつ買[か]いますか。
Everything for {}, for two. | {1}の材料[ざいりょう]を二人分[ふたりぶん]そろえましょう。
There's no beef left. Chicken is on offer. | 牛肉[ぎゅうにく]は売[う]り切[き]れです。鶏肉[とりにく]は安[やす]いです。
There's no leek left, but green onions are on offer. | 長[なが]ねぎは売[う]り切[き]れです。青[あお]ねぎは安[やす]いです。
Home. The radio is on, and Mike is supervising. | 家[いえ]です。ラジオがついていて、ミケが見[み]ています。
Now cook the {}. | さあ、{1}を作[つく]りましょう。
Two packs of {}. Which costs less for what's in it? | {1}のパックが二[ふた]つあります。量[りょう]のわりに安[やす]いのはどちらですか。
It says 長崎県産. | 「長崎県産[ながさきけんさん]」と書[か]いてあります。
You spot it at once and wave to the clerk. | すぐに気[き]がついて、店員[てんいん]さんを呼[よ]びました。
It has rained for five days. The washing at home isn't getting any drier. | 五日間[いつかかん]雨[あめ]です。洗濯物[せんたくもの]が乾[かわ]きません。
Sort your bag first. New red things bleed. | まず洗濯物[せんたくもの]を分[わ]けましょう。新[あたら]しい赤[あか]い物[もの]は色[いろ]が落[お]ちます。
Everything should come out dry, and it has to take {} minutes of drying. | 乾燥[かんそう]も必要[ひつよう]です。乾燥[かんそう]は{1}分[ふん]です。
You have mostly {}. The sign says {} minutes. | 張[は]り紙[がみ]を見[み]ると、この洗濯物[せんたくもの]は{2}分[ふん]です。
The display says {}. | 表示[ひょうじ]は{1}です。
Three things in your bag have tiny labels with tiny pictures on them. | 小[ちい]さいマークが付[つ]いた服[ふく]が三[みっ]つあります。
And which words on the label say the same thing? | 同[おな]じ意味[いみ]の言葉[ことば]はどれですか。
So what goes in the machine, and what doesn't? | 洗濯機[せんたくき]に入[い]れる物[もの]と入[い]れない物[もの]に分[わ]けましょう。
Every machine is full. {} | 洗濯機[せんたくき]は全部[ぜんぶ]使[つか]われています。一台[いちだい]は二十分[にじゅっぷん]前[まえ]に終[お]わったのに、誰[だれ]も来[き]ません。
May you take somebody's washing out? What does the notice say? | 人[ひと]の洗濯物[せんたくもの]を出[だ]してもいいですか。張[は]り紙[がみ]を読[よ]みましょう。
Move it kindly. | 丁寧[ていねい]に移[うつ]しましょう。
They're out of breath and quite embarrassed. | 息[いき]を切[き]らして、恥[は]ずかしそうです。
It's a mandarin. | みかんです。
There's a ticket machine right by the door. You buy a ticket first and sit down after. | 入口[いりぐち]に券売機[けんばいき]があります。先[さき]に食券[しょっけん]を買[か]って、それから座[すわ]ります。
Mike wants an egg on it. | ミケは卵[たまご]も入[い]れたいそうです。
Nothing else, thanks. | ほかには何[なに]も要[い]りません。
You and Mike. | ミケと二人[ふたり]です。
You sit down at the counter with your tickets. | 食券[しょっけん]を持[も]ってカウンターに座[すわ]りました。
While you wait, get ready. | 待[ま]っている間[あいだ]に準備[じゅんび]しましょう。
The bowl is empty, and there's a line outside. | 食[た]べ終[お]わりました。外[そと]に人[ひと]が並[なら]んでいます。
You like your noodles {} and {}. This shop asks. | 麺[めん]は{1}、油[あぶら]は{2}が好[す]きです。この店[みせ]では好[この]みを聞[き]かれます。
You like them {}. | {1}が好[す]きです。
The usual strength, and {}. | 味[あじ]は普通[ふつう]で、油[あぶら]は{1}がいいです。
Your neighbor tells you about the spice. They say two is plenty the first time. | 隣[となり]の人[ひと]が、初[はじ]めてなら二[に]で十分[じゅうぶん]だと教[おし]えてくれました。
There's still soup in your bowl, and no noodles. | スープは残[のこ]っていますが、麺[めん]がありません。
Twenty people stand along the wall. {} | 二十人[にじゅうにん]並[なら]んでいます。入口[いりぐち]の紙[かみ]に並[なら]び方[かた]が書[か]いてあります。
You do have to step away: {} | 電話[でんわ]が鳴[な]って、少[すこ]し離[はな]れなければなりません。後[うし]ろの人[ひと]に話[はな]しましょう。
The last place goes to you. {} | 最後[さいご]の一杯[いっぱい]でした。場所[ばしょ]を取[と]っておいてくれた人[ひと]が後[うし]ろにいます。
The bell rings, and it smells like everything you like. | ドアのベルが鳴[な]って、いいにおいがします。
How does this work again? | この店[みせ]ではどうやって買[か]いますか。
What does Mike want? | ミケは何[なに]がほしいですか。
One bag for each kind would be nice. | 一[ひと]つずつ袋[ふくろ]に入[い]れてほしいです。
Ask about the {}. | {1}に何[なに]が入[はい]っているか聞[き]きましょう。
Ask for something else, then. | ほかの物[もの]を頼[たの]みましょう。
You want the loaf for yourself, and something in a sealed packet for your friend. | 食[しょく]パンは自分[じぶん]用[よう]です。友達[ともだち]には袋[ふくろ]に入[はい]った別[べつ]の物[もの]を買[か]います。
You're at the cake counter. | ケーキ売[う]り場[ば]にいます。
About four people. | 四人[よにん]ぐらいです。
About six people. | 六人[ろくにん]ぐらいです。
Fill in the order. | 注文書[ちゅうもんしょ]に書[か]きましょう。
That would be lovely. | ぜひお願[ねが]いしたいです。
For someone turning {}. | {1}歳[さい]になる人[ひと]のケーキです。
You want {}, on {} afternoon. You take a breath and call. | {2}の午後[ごご]に、{1}を予約[よやく]したいです。美容院[びよういん]に電話[でんわ]してみましょう。
Say why you're calling. | 用件[ようけん]を言[い]いましょう。
Sunday at ten works for you. | 日曜日[にちようび]の十時[じゅうじ]なら行[い]けます。
Write it in your calendar while you still remember. | 忘[わす]れないうちにカレンダーに書[か]きましょう。
And how do you hang up? | 電話[でんわ]の終[お]わりに何[なん]と言[い]いますか。
You want {} centimeters off, and no more. | 切[き]るのは{1}センチだけにしたいです。
Show it with your fingers. | 指[ゆび]で長[なが]さを見[み]せましょう。
Just above your eyebrows. | 眉毛[まゆげ]の少[すこ]し上[うえ]までがいいです。
You're not sure which is which in a mirror. | 鏡[かがみ]だと、どちらか分[わ]かりにくいです。
Your left ear itches terribly. | 左[ひだり]の耳[みみ]がとてもかゆいです。
They hold up a mirror. | 鏡[かがみ]を見[み]せてくれました。
You agree, and add a worry of your own. | 賛成[さんせい]して、自分[じぶん]の心配[しんぱい]も言[い]いましょう。
What did they just offer? | 今[いま]、何[なに]を勧[すす]められましたか。
Small talk. You'd honestly rather close your eyes. | 話[はな]しかけられました。でも、少[すこ]し眠[ねむ]りたいです。
{} is marrying their partner, {}, on the {}. {} | {3}日[にち]に友達[ともだち]が結婚[けっこん]します。とてもお似合[にあ]いの二人[ふたり]です。ケーキを注文[ちゅうもん]しましょう。
{} turns {} on the {}. You're ordering the cake. | {3}日[にち]が誕生日[たんじょうび]で、{2}歳[さい]になります。ケーキを注文[ちゅうもん]しましょう。
This is {}, in {}. | {1}です。
This is {}. | {1}です。
Get the bottle ready. | ボトルの準備[じゅんび]をしましょう。
Your neighbor is smiling at you. | 隣[となり]の人[ひと]がにこにこしています。
You don't, really. | 実[じつ]は、よく分[わ]かりません。
This bottle has two marks on it. Which line is about the bottle itself? | マークが二[ふた]つあります。ボトルそのもののマークはどれですか。
When will you put it out? | いつ出[だ]しますか。
Next morning. Your bag is out on time, and the net is over it. | 次[つぎ]の朝[あさ]です。時間[じかん]どおりに出[だ]して、ネットもかけました。
Next day, one bag is still there. It's yours, with a sticker on it. | 次[つぎ]の日[ひ]、袋[ふくろ]が一[ひと]つ残[のこ]っています。シールが貼[は]られた、自分[じぶん]の袋[ふくろ]です。
What does the sticker say went wrong? | シールには何[なん]と書[か]いてありますか。
Now {}. The same trash, with different rules. | 今度[こんど]は{1}です。同[おな]じごみでも、ルールが違[ちが]います。
Now {}, in {}. The same trash, with different rules. | 今度[こんど]は{1}です。同[おな]じごみでも、ルールが違[ちが]います。
So what about {} in {}? | この町[まち]では、これはどうしますか。
A new month, and a new calendar in your mailbox. | 新[あたら]しい月[つき]です。ごみのカレンダーが届[とど]きました。
Today is ringed. When's the next burnable day? | 丸[まる]が付[つ]いているのが今日[きょう]です。次[つぎ]に燃[も]えるごみを出[だ]せるのはいつですか。
Which day is that? | それは何曜日[なんようび]ですか。
That's kind. | 親切[しんせつ]ですね。
Read the sticker. Why was it left behind? | シールを読[よ]みましょう。どうして残[のこ]されましたか。
Explain what happened. | 何[なに]があったか話[はな]しましょう。
At the store. Which one is right for household trash? | 店[みせ]です。家[いえ]のごみにはどの袋[ふくろ]を使[つか]いますか。
Which number do you call? | どの番号[ばんごう]に電話[でんわ]しますか。
Today is ringed. When can the cans go out? | 丸[まる]が付[つ]いているのが今日[きょう]です。缶[かん]はいつ出[だ]せますか。
{}. Your old chair is 80 cm tall, and one leg is coming off. | 古[ふる]いいすの高[たか]さは80センチです。脚[あし]が一本[いっぽん]取[と]れそうです。
Is the chair too big for a normal trash day? Find the line that decides. | このいすは普通[ふつう]のごみに出[だ]せますか。大[おお]きさのルールを探[さが]しましょう。
Say what you need. | 用件[ようけん]を言[い]いましょう。
The chair is 80 cm tall. Measure it. | いすの高[たか]さは80センチです。測[はか]りましょう。
Which day are they coming? Today is ringed. | いつ取[と]りに来[き]ますか。丸[まる]が付[つ]いているのが今日[きょう]です。
Write down the booking number. | 受付番号[うけつけばんごう]を書[か]きましょう。
The fee is paid with a sticker, and this konbini sells them. | 料金[りょうきん]は、シールを買[か]って払[はら]います。このコンビニで売[う]っています。
Fill in the sticker. | シールに書[か]きましょう。
The {}, early in the morning. The sticker's on, where the crew can see it. | {1}日[にち]の朝早[あさはや]く、見[み]えるところにシールを貼[は]りました。
One leg wobbles. | 脚[あし]が一本[いっぽん]ぐらぐらしています。
{}. A truck is standing on the corner, and something smells burned. | 角[かど]にごみ収集車[しゅうしゅうしゃ]が止[と]まっています。焦[こ]げたにおいがします。
Everyone's fine, luckily. | 幸[さいわ]い、みんな無事[ぶじ]です。
Which of these has a rechargeable battery inside? | 充電[じゅうでん]できる電池[でんち]が入[はい]っているのはどれですか。
There's a spray can at home too. Get it ready. | 家[いえ]にスプレー缶[かん]もあります。準備[じゅんび]しましょう。
Fukuoka, seven in the morning. You're the only one on the street with a bag. | 福岡[ふくおか]の朝[あさ]七時[しちじ]です。ごみ袋[ぶくろ]を持[も]っているのは一人[ひとり]だけです。
At night? | 夜[よる]なんですか。
The sun sets at seven today. Set a time when you can put it out. | 今日[きょう]は七時[しちじ]に日[ひ]が沈[しず]みます。何時[なんじ]に出[だ]しますか。
That evening, at home. Every kind has a bag of its own. | その日[ひ]の夜[よる]、家[いえ]です。種類[しゅるい]ごとに袋[ふくろ]があります。
Nine in the evening. Bags sit in front of every home, and it's quiet. | 夜[よる]の九時[くじ]です。家[いえ]の前[まえ]に袋[ふくろ]が並[なら]んでいて、静[しず]かです。
It's late, so you speak softly. | もう遅[おそ]いので、小[ちい]さい声[こえ]で話[はな]します。
Kamikatsu, a small town in the mountains of Tokushima. Everything comes to one station. | 徳島[とくしま]の山[やま]の中[なか]の上勝町[かみかつちょう]です。ごみは全部[ぜんぶ]一[ひと]つの場所[ばしょ]に持[も]ってきます。
Forty-four! | 四十四[よんじゅうよん]も！
The spray can comes first. Kamikatsu does it differently. | 最初[さいしょ]はスプレー缶[かん]です。上勝町[かみかつちょう]のやり方[かた]は違[ちが]います。
Next door there's a shop where nothing has a price. {} | 隣[となり]に、値段[ねだん]のない店[みせ]があります。要[い]らない物[もの]を置[お]いて、ほしい物[もの]をもらいます。
There's a teapot with a fish on it. | 魚[さかな]の絵[え]のティーポットがあります。
Fukuoka, winter 2027. A letter from the city: something is about to change. | 2027年[ねん]の冬[ふゆ]、福岡[ふくおか]です。市[し]からルールが変[か]わるという手紙[てがみ]が来[き]ました。
Fukuoka, winter 2027. A letter from the city: the rule for plastic has changed. | 2027年[ねん]の冬[ふゆ]、福岡[ふくおか]です。市[し]からプラスチックのルールが変[か]わったという手紙[てがみ]が来[き]ました。
Old Mrs. Usagi is standing outside {} | うさぎのおばあさんが同[おな]じ手紙[てがみ]を持[も]って、読[よ]みにくそうにしています。
Put it in words that are easy to follow. | 分[わ]かりやすい言葉[ことば]で説明[せつめい]しましょう。
It won't come clean. | 洗[あら]っても汚[よご]れが落[お]ちません。
Help her sort it by the new rules. | 新[あたら]しいルールで一緒[いっしょ]に分[わ]けましょう。
February. Help her sort it by the new rules. | 二月[にがつ]です。新[あたら]しいルールで一緒[いっしょ]に分[わ]けましょう。
Until January 31, 2027, {} | 福岡市[ふくおかし]では、2027年[ねん]1月[がつ]31日[にち]まで、プラスチックは燃[も]えるごみです。2月[がつ]1日[ついたち]から、別[べつ]の袋[ふくろ]に入[い]れます。（2027年[ねん]1月[がつ]1日[ついたち]に市[し]のページで確認[かくにん]）
Since February 1, 2027, {} | 福岡市[ふくおかし]では、2027年[ねん]2月[がつ]1日[ついたち]から、プラスチックを別[べつ]の袋[ふくろ]に入[い]れます。その前[まえ]は燃[も]えるごみでした。（2027年[ねん]1月[がつ]1日[ついたち]に市[し]のページで確認[かくにん]）
What did your neighbor say? | 隣[となり]の人[ひと]は何[なん]と言[い]いましたか。
What can you say about it? | 何[なん]と言[い]えますか。
What would you tell a friend? | 友達[ともだち]に何[なん]と言[い]いますか。
What's the idea behind it all? | どうして分[わ]けるのですか。
Once more, together with your neighbor. | 隣[となり]の人[ひと]ともう一度[いちど]やってみましょう。
Take it home and sort it out. | 家[いえ]に持[も]って帰[かえ]って、分[わ]け直[なお]しましょう。
Seven things, and many boxes. Take your time. | 物[もの]は七[なな]つです。箱[はこ]がたくさんあるので、ゆっくりやりましょう。
Sort it the way they do in {}. | {1}のルールで分[わ]けましょう。
You have a file on your phone. | データはスマホに入[はい]っています。
You have a photo on your phone. | 写真[しゃしん]はスマホに入[はい]っています。
You have the card itself in your hand. | カードは手[て]に持[も]っています。
You want to eat it raw, as sashimi. | 刺身[さしみ]で食[た]べたいです。何[なん]と聞[き]きますか。
You want to know which fish was frozen before. | 一度[いちど]冷凍[れいとう]した魚[さかな]はどれですか。
You want something grown nearby. | 地元[じもと]でとれた物[もの]がほしいです。どれですか。
You want to know which fish was raised on a farm. | 養殖[ようしょく]の魚[さかな]はどれですか。
You want to grill it. | 焼[や]いて食[た]べたいです。何[なん]と聞[き]きますか。
Can the dress go in the dryer? | このワンピースは乾燥機[かんそうき]に入[い]れてもいいですか。
You want to iron the shirt. How hot? | シャツにアイロンをかけたいです。温度[おんど]はどのくらいですか。
The wool sweater: can it be washed at all? | ウールのセーターは洗[あら]えますか。
Mike is late. Can you get in line for both of you? | ミケが遅[おく]れています。二人分[ふたりぶん]並[なら]んでもいいですか。
You're two. Will you sit together? | 二人[ふたり]で来[き]ました。隣[となり]に座[すわ]れますか。
You have to step away for a minute. What should you do? | 少[すこ]し列[れつ]を離[はな]れたいです。どうすればいいですか。
Ordinary toast. Six slices. | 普通[ふつう]の厚[あつ]さがいいです。六枚切[ろくまいぎ]りにしましょう。
For sandwiches, so thin. Eight slices. | サンドイッチ用[よう]に薄[うす]いのがいいです。八枚切[はちまいぎ]りにしましょう。
You like thick toast. Five slices. | 厚[あつ]いトーストが好[す]きです。五枚切[ごまいぎ]りにしましょう。
You're growing it out, and it looks messy. Which request is yours? | 髪[かみ]を伸[の]ばしている途中[とちゅう]で、まとまりません。何[なん]と頼[たの]みますか。
You want something new, but it has to pass at work. Which request is yours? | 新[あたら]しい髪型[かみがた]にしたいですが、職場[しょくば]でも大丈夫[だいじょうぶ]なのがいいです。何[なん]と頼[たの]みますか。
You want it lighter and easier to dry, without losing length. Which request is yours? | 長[なが]さは変[か]えないで、軽[かる]くして、乾[かわ]きやすくしたいです。何[なん]と頼[たの]みますか。
You want a book about cats. | 猫[ねこ]の本[ほん]がほしいです。
You want a book about origami. | 折[お]り紙[がみ]の本[ほん]がほしいです。
You want a book about cooking. | 料理[りょうり]の本[ほん]がほしいです。
You want a book about trains. | 電車[でんしゃ]の本[ほん]がほしいです。
Which shelf? | どの棚[たな]ですか。
The card says {}. Which book is it? | カードの番号[ばんごう]は{1}です。どの本[ほん]ですか。
You'd like to take it home. | 借[か]りて帰[かえ]りたいです。
You'd like to join. | カードを作[つく]りたいです。
You live in the next city, but you work here. | 住[す]んでいるのは隣[となり]の市[し]ですが、仕事[しごと]はこの町[まち]です。
You live here. | この町[まち]に住[す]んでいます。
What do you take out of your bag? | かばんから何[なに]を出[だ]しますか。
When do the books have to be back? | 本[ほん]はいつまでに返[かえ]しますか。
You're trying to find out what stood on your street a hundred years ago. | 百年前[ひゃくねんまえ]、家[いえ]の前[まえ]の通[とお]りに何[なに]があったか調[しら]べています。
What do you ask at the reference desk? | 調[しら]べ物[もの]のカウンターで何[なん]と聞[き]きますか。
What are you agreeing to? | 何[なに]に同意[どうい]しますか。
You need a book they don't have. What can you do? | 読[よ]みたい本[ほん]がここにありません。どうすればいいですか。
You're holding a book that was due three weeks ago. | 三週間前[さんしゅうかんまえ]に返[かえ]すはずだった本[ほん]を持[も]っています。
What did they gently let you know? | やさしく何[なに]を伝[つた]えられましたか。
You want to read on. Someone's waiting, so what can you do? | まだ読[よ]みたいですが、待[ま]っている人[ひと]がいます。どうすればいいですか。
ドンドン、ピーヒャラ。 Lanterns, drums, and the smell of sauce. | ドンドン、ピーヒャラ。ちょうちんと太鼓[たいこ]と、ソースのにおいです。
Melon. | メロンがいいです。
Strawberry. | いちごがいいです。
Lemon. | レモンがいいです。
Scooping bouncy balls. The net is paper. Mike wants {}, and then it's wise to stop. | スーパーボールすくいです。紙[かみ]の網[あみ]は破[やぶ]れます。ミケは{1}個[こ]ほしいそうです。欲張[よくば]らないで止[や]めましょう。
Empty trays and sticks everywhere. What do you ask? | 空[から]のトレーや棒[ぼう]がたくさんあります。何[なん]と聞[き]きますか。
You're helping at the neighborhood festival tonight, with an armband and everything. | 今晩[こんばん]は腕章[わんしょう]を付[つ]けて、町内[ちょうない]のお祭[まつ]りを手伝[てつだ]います。
Someone very small is standing by your tent, trying very hard not to cry. | 小[ちい]さい子[こ]がテントのそばで、泣[な]くのを我慢[がまん]しています。
You crouch down. What do you say? | しゃがんで、何[なん]と言[い]いますか。
Fill in the lost child slip. | 迷子[まいご]の紙[かみ]に書[か]きましょう。
Now the announcement. How does it go? | 次[つぎ]は放送[ほうそう]です。何[なん]と言[い]いますか。
Two dads, out of breath, holding one balloon. | お父[とう]さんが二人[ふたり]、風船[ふうせん]を持[も]って、息[いき]を切[き]らして走[はし]ってきました。
A visitor asks you: will there be fireworks? | お客[きゃく]さんに、花火[はなび]はあるか聞[き]かれました。
A neighbor has lent you a yukata. {} | 近所[きんじょ]の人[ひと]が浴衣[ゆかた]を貸[か]してくれます。三枚[さんまい]あります。どれでも好[す]きなものを選[えら]べます。
Dark blue with trains, white with flowers, or green with waves? | 紺[こん]に電車[でんしゃ]、白[しろ]に花[はな]、緑[みどり]に波[なみ]。どれがいいですか。
Put it on in the right order. | 正[ただ]しい順番[じゅんばん]で着[き]ましょう。
Say something nice back. | うれしい言葉[ことば]を返[かえ]しましょう。
Your toes are already sore. What could you ask for? | もう足[あし]の指[ゆび]が痛[いた]いです。何[なに]を頼[たの]みますか。
You have a long plastic storage box. Which line do you check? | 長[なが]いプラスチックの箱[はこ]があります。どの行[ぎょう]を見[み]ますか。
Can you use the old bag for it? | 今[いま]までの袋[ふくろ]を使[つか]ってもいいですか。
When does it begin? | いつ始[はじ]まりますか。
What about a mayonnaise bottle that never comes clean? | 洗[あら]っても汚[よご]れが落[お]ちないマヨネーズの容器[ようき]はどうしますか。
You used the bag from the supermarket. | スーパーの袋[ふくろ]に入[い]れて出[だ]しました。
The same things again. Where do they go in {}? | 同[おな]じ物[もの]を、{1}のルールで分[わ]けましょう。
Yesterday was burnable day. Today's bag is full of cans. | 昨日[きのう]は燃[も]えるごみの日[ひ]でした。今日[きょう]の袋[ふくろ]は缶[かん]でいっぱいです。
Your old chair is still standing there, all alone, with a sticker on its back. | 古[ふる]いいすがまだ残[のこ]っています。シールが貼[は]ってあります。
You were in a hurry last night, and everything went in one bag. | 昨日[きのう]の夜[よる]は急[いそ]いでいて、全部[ぜんぶ]一[ひと]つの袋[ふくろ]に入[い]れてしまいました。
A sticker on your bag of bottles, and a brown puddle under it. | ボトルの袋[ふくろ]にシールが貼[は]ってあります。下[した]に茶色[ちゃいろ]い水[みず]がたまっています。
Find the potatoes. | じゃがいもを探[さが]しましょう。
Find the apples. | りんごを探[さが]しましょう。
Find the carrots. | にんじんを探[さが]しましょう。
ゴロゴロ… The drum goes around. Mike watches it like television. | ゴロゴロ…。洗濯機[せんたくき]が回[まわ]っています。ミケはテレビのように見[み]ています。
Thursday, please. | 木曜日[もくようび]をお願[ねが]いします。
Friday, please. | 金曜日[きんようび]をお願[ねが]いします。
Saturday, please. | 土曜日[どようび]をお願[ねが]いします。
It's so quiet that you can hear pages. | とても静[しず]かで、ページをめくる音[おと]が聞[き]こえます。
One, please. | 一人分[ひとりぶん]だけ買[か]いましょう。
Two, please. | ミケの分[ぶん]も買[か]いましょう。
ヒュ〜… ドーン！ The rain held off. Everyone says 「たまや〜！」, and so does the little one, from high up on a pair of shoulders. | ヒュ〜…ドーン！雨[あめ]は降[ふ]りませんでした。みんなで「たまや〜！」と言[い]います。
What do you say? | 何[なん]と言[い]いますか。
What would you like to do? | 何[なに]をしますか。
Surprise me | おまかせ
Next | 次[つぎ]へ
Continue | 次[つぎ]へ
I'm ready | 準備[じゅんび]できました
Your situation | 今[いま]の状況[じょうきょう]
Not quite | おしい！
That works, but… | それでもいいですが…
That's it. | そうです。
Done | できました
Ready | できました
That's right | これでいいです
Stop here | ここで止[と]めます
Pay | 払[はら]う
Check | 確認[かくにん]
Put the money on the tray. | トレーにお金[かね]を置[お]いてください。
Tap the money to pay | お金[かね]を選[えら]んでください
Drag it, or pick it and then pick a place. | 動[うご]かすか、物[もの]と場所[ばしょ]を順番[じゅんばん]に選[えら]んでください。
Not now | 今[いま]はやめておく
Level | レベル
Ahh | いただきます
Enjoy it | いただきます
Print it | 印刷[いんさつ]する
Take it with you | 持[も]って行[い]く
All clear | 片付[かたづ]きました
Next item | 次[つぎ]の物[もの]
Off we go | 出発[しゅっぱつ]
Eat | 食[た]べる
How do I look? | 似合[にあ]いますか
It's ready | 準備[じゅんび]できました
Effects | 効果音[こうかおん]
Have a look at it again. | もう一度[いちど]見[み]てください。
Start | 始[はじ]める
It's a little different every time. There are {} stamps to find, one for each ending. | 毎回[まいかい]少[すこ]し違[ちが]います。スタンプは{1}個[こ]あります。
It's a little different every time. You have found {} of {} stamps. | 毎回[まいかい]少[すこ]し違[ちが]います。スタンプは{2}個[こ]のうち{1}個[こ]見[み]つけました。
Rules belong to each city or ward, {} | ごみのルールは市[し]や区[く]によって違[ちが]い、変[か]わることもあります。ゲームのルールは2027年[ねん]1月[がつ]1日[ついたち]に公式[こうしき]ページで確認[かくにん]しました。住[す]んでいる町[まち]の案内[あんない]に従[したが]ってください。ゲームの収集日[しゅうしゅうび]は本物[ほんもの]ではありません。
Where the rules come from | ルールの出典[しゅってん]
New stamp! | 新[あたら]しいスタンプ！
You have this stamp already | もう持[も]っているスタンプです
You got {} of {} spot on. | {2}問[もん]のうち{1}問[もん]、ばっちりでした。
Go again | もう一回[いっかい]
Back to side quests | 一覧[いちらん]に戻[もど]る
Add {} new word to my reviews | 新[あたら]しい言葉[ことば]を復習[ふくしゅう]に入[い]れる
Add {} new words to my reviews | 新[あたら]しい言葉[ことば]{1}個[こ]を復習[ふくしゅう]に入[い]れる
Stamps: {} of {} | スタンプ：{1} / {2}
Not found yet | まだ見[み]つけていません
Have another go. | もう一度[いちど]どうぞ。
Try again. | もう一度[いちど]どうぞ。
One more, at your level. | 最後[さいご]に、もう一問[いちもん]。
One more, at your level: {} | 最後[さいご]に、もう一問[いちもん]。
That's {} yen. | {1}円[えん]です。
{}円 of {}円 | {1}円[えん] / {2}円[えん]
`;
const THINGS = { Sunday: '日曜日[にちようび]', Monday: '月曜日[げつようび]', Tuesday: '火曜日[かようび]', Wednesday: '水曜日[すいようび]', 'the aquarium': '水族館[すいぞくかん]', 'the art museum': '美術館[びじゅつかん]', 'the amusement park': '遊園地[ゆうえんち]', 'a haircut': 'カット', 'a cut and color': 'カットとカラー', 'a wash and cut': 'シャンプーとカット', 'rice flour': '米粉[こめこ]', sugar: '砂糖[さとう]', apples: 'りんご', carrots: 'にんじん', potatoes: 'じゃがいも', 'curry roux': 'カレールー', eggs: '卵[たまご]', seaweed: '海苔[のり]', tofu: '豆腐[とうふ]', fish: '魚[さかな]', vegetables: '野菜[やさい]', 'curry bun': 'カレーパン', 'custard bun': 'クリームパン', 'red bean bun': 'あんパン',
  cleaned: '内臓[ないぞう]を取[と]って', 'cut into pieces': '切[き]って', filleted: '三枚[さんまい]におろして', 'less oil': '少[すく]なめ', 'more oil': '多[おお]め', regular: '普通[ふつう]', 'pork bone': '豚骨[とんこつ]', curry: 'カレー', 'hot pot': '鍋[なべ]', Thursday: '木曜日[もくようび]', Friday: '金曜日[きんようび]', 'Tanaka': '田中[たなか]さんへの', 'Yamamoto': '山本[やまもと]さんへの', 'Nakamura': '中村[なかむら]さんへの', 'Kobayashi': '小林[こばやし]さんへの',
  black: '黒[くろ]い色[いろ]', red: '赤[あか]い色[いろ]', blue: '青[あお]い色[いろ]', white: '白[しろ]い色[いろ]', firm: '硬[かた]め', soft: 'やわらかめ', 'the usual amount of oil': '普通[ふつう]', 'extra oil': '多[おお]め', 'light oil': '少[すく]なめ', Saturday: '土曜日[どようび]', 'soy sauce': '醤油[しょうゆ]', miso: '味噌[みそ]', salt: '塩[しお]', pork: '豚骨[とんこつ]',
  egg: '卵[たまご]が', milk: '乳[にゅう]が', wheat: '小麦[こむぎ]が', shrimp: 'えびが', peanut: '落花生[らっかせい]が', buckwheat: 'そばが',
  Hiroshima: '広島市[ひろしまし]', Sapporo: '札幌市[さっぽろし]', Sendai: '仙台市[せんだいし]', Setagaya: '世田谷区[せたがやく]', Yokohama: '横浜市[よこはまし]', Nagoya: '名古屋市[なごやし]', Kyoto: '京都市[きょうとし]', Osaka: '大阪市[おおさかし]', Kobe: '神戸市[こうべし]', Naha: '那覇市[なはし]', Fukuoka: '福岡市[ふくおかし]', Kamikatsu: '上勝町[かみかつちょう]' };
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const exact = new Map(), loose = [];
for (const l of LINES.split('\n')) { const i = l.indexOf(' | '); if (i < 0) continue; const en = l.slice(0, i), ja = l.slice(i + 3); if (en.includes('{}')) loose.push([new RegExp('^' + en.split('{}').map(esc).join('(.+?)') + '$', 's'), ja, en.replaceAll('{}', '').length]); else exact.set(en, ja); }
loose.sort((a, b) => b[2] - a[2]);
export const PROMPTS = [...exact.values(), ...loose.map(x => x[1]), ...Object.values(THINGS)];
export const onlyJa = () => { try { return localStorage.getItem('kk-only-ja') === '1'; } catch { return false; } };
// What a prompt said that had no Japanese of its own. A test reads it.
export const lost = new Set();
// The Japanese for something the game says in English, or nothing.
export function inJa(text) {
  const t = text.trim(); if (exact.has(t)) return exact.get(t);
  // A very short pattern such as "It's {}." only counts when the missing part is something known.
  for (const [re, ja, size] of loose) { const m = re.exec(t); if (m && (size > 10 || m.slice(1).every(x => THINGS[x] || /\d/.test(x)))) return ja.replace(/\{(\d)\}/g, (_, n) => { const x = m[n]; return THINGS[x] || (/^[\d,:]+(st|nd|rd|th)?$/.test(x) ? x.replace(/\D+$/, '') : (lost.add(`${x} in: ${t}`), '')); }); }
  return null;
}
const ENGLISH = /[A-Za-z]{2,}/, FINE = /^(?:[\d\s.,:/%()（）・]*(?:IC|QR|ATM|PET|PDF|USB|LINE|cm|ml|kg|mm|km|ID|OK|CD|DVD|SMS|PIN|LL|NEW|N[1-5])[\d\s.,:/%()（）・]*)+$/;
// Goes through what has just been drawn. `all` hides English that has no Japanese. Without it only the prompts change, which is what N2 and N1 see.
export function turnJa(root, jp, all) {
  if (!root) return; const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), found = []; while (walk.nextNode()) found.push(walk.currentNode);
  // A prompt may be cut in pieces, so whole paragraphs come first.
  for (const el of root.querySelectorAll('.cue,.brief,.kicker,.dhint')) if (!el.dataset.ja && !el.querySelector('button')) { const own = [...el.childNodes].filter(n => !(n.nodeType === 1 && n.lang === 'ja')).map(n => n.textContent).join(''), ja = ENGLISH.test(own) && inJa(own); if (ja) { el.dataset.ja = '1'; el.lang = 'ja'; el.replaceChildren(jp(ja)); } }
  const bare = new Set();
  for (const n of found) {
    if (!n.isConnected || !ENGLISH.test(n.data) || FINE.test(n.data.trim())) continue; const el = n.parentElement; if (!el || el.closest('svg,[data-ja],rt,script,a[target]')) continue;
    if (el.closest('.more')) { n.data = 'つづき ↓'; continue; }
    const ja = inJa(n.data); if (ja) { const b = document.createElement('span'); b.lang = 'ja'; b.dataset.ja = '1'; b.append(jp(ja)); n.replaceWith(b); } else if (all && !el.closest('[lang=ja]')) { const b = document.createElement('span'); b.hidden = true; n.replaceWith(b); b.append(n); b.dataset.ja = '0'; bare.add(el); if (!el.matches('button:not(.btn.main),a,.scene,.talkbox') && [...el.childNodes].every(x => x === b || !x.textContent.trim() || x.dataset?.ja === '0')) { if (el.matches('.btn.main')) { const d = document.createElement('span'); d.lang = 'ja'; d.dataset.ja = '1'; d.append(jp('できました')); el.append(d); } else el.classList.add('jahide'); } }
  }
  for (const el of [...bare].reverse()) if (!el.matches('button,a,.scene,.talkbox') && ![...el.childNodes].some(x => x.dataset?.ja !== '0' && !x.classList?.contains('jahide') && /[\p{L}\p{N}]/u.test(x.textContent))) el.classList.add('jahide');
}
