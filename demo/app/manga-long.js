// Short and long manga in plain text, from two panels to sixteen. manga-text.js reads it, and docs/CONTENT.md explains the format. All original.
export const LONG = `
# m-l-asa | N5 | 朝[あさ]ご飯[はん] | Breakfast
[room mid] Haru bows politely to an empty table. Mike sits beside it, looking up.
haru R happy; mike L happy; + table 96 180 96 back
ハル> おはようございます 。|Good morning.
[flash mid] Mike holds up an empty hand. Haru looks startled.
haru R shock; mike L proud up-r
ミケ> おはよう 。 朝[あさ]ご飯[はん] は ？|Morning. What about my breakfast?
? ミケ は 何[なに] が ほしい です か 。 | 朝[あさ]ご飯[はん] です 。 | 新[あたら]しい 本[ほん] です 。 | 晩[ばん]ご飯[はん] です 。
~ おはよう is for friends and family. Add ございます for everyone else. A question can stop at は: the rest is understood.

# m-l-nanji | N5 | 今[いま] 何時[なんじ] ？ | What time is it?
[nightroom wide] Haru is asleep in a futon. Mike taps them with a paw.
haru 110 sleepy pose=bed face=-1 g=188; mike 292 happy; + futon 126 188 115; zzz 90 122 100
ミケ> ハル 、 起[お]きて=起きる ください 。|Haru, wake up, please.
[shock mid] Haru sits up in a panic. Mike points at a clock that says three.
haru R shock cheek,cheek; mike 72 happy point; + clock@3:00 164 84 62 back
! ガーン
ハル> まだ 夜中[よなか] の 三時[さんじ] です よ ！|It's still three in the morning!
ミケ> はい 。 遊[あそ]びましょう=遊ぶ 。|Yes. Let's play.
? 今[いま] 、 何時[なんじ] です か 。 | 夜中[よなか] の 三時[さんじ] です 。 | 昼[ひる] の 三時[さんじ] です 。 | 夜[よる] の 九時[くじ] です 。
~ 夜中の三時 joins two nouns with の: three o'clock "of the middle of the night". For somebody who gets up that early, it's 朝の三時.

# m-l-memo | N5 | 買[か]い物[もの] の メモ | The shopping list
[room mid] Mei hands Haru a sheet of paper.
mei R happy hold,down hold=paper,l,60; haru L happy down,reach
メイ> 買[か]い物[もの] 、 お願[ねが]いします 。|Could you do the shopping, please?
ハル> はい 。 何[なに] を 買[か]います=買う か 。|Sure. What should I get?
[focus close] A close view of Haru reading the list out.
haru C! happy hold,down hold=paper,l,54
ハル> 牛乳[ぎゅうにゅう] と 、 卵[たまご] と 、 パン です ね 。|Milk, eggs and bread. Right.
[speed wide] Haru strides along, sure of everything.
haru 170 proud pose=walk face=-1
ハル> 牛乳[ぎゅうにゅう] 、 卵[たまご] 、 パン 。 大丈夫[だいじょうぶ] です 。|Milk, eggs, bread. No problem.
[shop mid] In the shop, Haru stops in front of the puddings. Everything else is forgotten.
haru L happy down,reach; attendant R happy; + counter 268 178 86; pudding 262 120 130
! キラキラ
店員> 今日[きょう] は 、 プリン が 安[やす]い です よ 。|Pudding is cheap today.
ハル> プリン ！|Pudding!
[room mid] Back home, Haru holds out two puddings. Mei looks at them in silence.
mei R puzzled hip,down; haru L happy hold,hold hold=pudding,l;pudding,r
! シーン
メイ> 牛乳[ぎゅうにゅう] は ？ 卵[たまご] は ？|What about the milk? And the eggs?
ハル> … プリン に 、 入[はい]って=入る います=いる 。|…They're in the pudding.
[flash mid] Mei bursts out laughing. Mike sits between them, already holding a spoon.
mei R happy; mike 170 happy hold hold=spoon,c,120; haru 60 sweat down,head
ミケ> そう です 。 いただきます 。|That's right. Let's eat.
? メイ は 何[なに] を 頼[たの]みました=頼む か 。 | 牛乳[ぎゅうにゅう] と 卵[たまご] と パン です 。 | プリン と お茶[ちゃ] です 。 | 肉[にく] と 魚[さかな] です 。
? ハル は 何[なに] を 買[か]いました=買う か 。 | プリン です 。 | 牛乳[ぎゅうにゅう] です 。 | 何[なに] も 買[か]いません=買う でした 。
~ と joins nouns in a complete list: milk and eggs and bread. プリンに入っています: it's true, puddings are made of milk and eggs.

# m-l-rusuban | N5 | ミケ の 一日[いちにち] | Mike's day
[room mid] Haru waves goodbye at the door. Mike waves back.
haru R happy down,wave; mike L happy up-r
ハル> 行[い]って きます 。|I'm heading out.
ミケ> 行[い]って らっしゃい 。|See you later.
[room wide] Mike sits alone in the middle of the quiet room.
mike 170 happy
! シーン
ミケ> 九時[くじ] です 。 静[しず]か です ね 。|Nine o'clock. It's quiet.
[room wide] Mike lies on a cushion in the sun.
mike 170 sleepy g=180; + cushion 170 192 120 back; zzz 210 100 90
! ポカポカ
box> 十時[じゅうじ] から 十二時[じゅうにじ] まで 、 寝[ね]ました=寝る 。|Slept from ten until twelve.
[pane close] It's the middle of the day. Mike, both paws on the glass, stares at a bird on the wire outside.
mike C! smug glass; + daypane 0 0 100 back
! ジー
ミケ> 鳥[とり] が います=いる 。|There's a bird.
[room wide] Mike eats a rice ball at the table, perfectly happy.
mike 170 cream; + table 170 184 70 back; onigiri 226 160 110
! モグモグ
box> 一時[いちじ] に 、 昼[ひる]ご飯[はん] を 食[た]べました=食べる 。|Had lunch at one.
[tone wide] Mike yawns an enormous yawn.
mike 170 yawn
box> 二時[にじ] から 五時[ごじ] まで 、 また 寝[ね]ました=寝る 。|Slept again from two until five.
[room mid] Haru comes home worn out. Mike is there to meet them.
haru R dizzy; mike L happy
box> 五時半[ごじはん]|Half past five
ハル> ただいま 。 今日[きょう] は 忙[いそが]しかった=忙しい です 。|I'm home. Today was busy.
ミケ> お帰[かえ]りなさい 。|Welcome home.
[flash mid] Mike wipes their brow with a tired look. Haru stares.
haru R puzzled; mike L sweat up-l
ミケ> 私[わたし] も 、 とても 忙[いそが]しかった=忙しい です 。|I was very busy, too.
? ミケ は 、 午前[ごぜん] 十時[じゅうじ] から 何[なに] を しました=する か 。 | 寝[ね]ました=寝る 。 | 出[で]かけました=出かける 。 | 掃除[そうじ] を しました=する 。
? ハル は いつ 帰[かえ]りました=帰る か 。 | 五時半[ごじはん] です 。 | 一時[いちじ] です 。 | 朝[あさ] です 。
~ から is "from" and まで is "until". いってきます and いってらっしゃい always come as a pair, as do ただいま and おかえりなさい.

# m-l-densha | N5 | 雨[あめ] の 電車[でんしゃ] | The rainy train
[rain wide] Haru stands in the rain under an umbrella, waiting for a train.
haru 170 happy down,umb hold=umbrella,r
! ザーザー
ハル> 今日[きょう] も 雨[あめ] です ね 。|It's raining again today.
[station wide] A train has come in. Haru steps toward it.
haru 250 happy pose=walk face=-1; + train 110 140 90 back
! プシュー
ハル> あ 、 電車[でんしゃ] が 来[き]ました=来る 。|Oh, here's the train.
[carriage wide] On the train, an old woman stands with a heavy bag. Haru, who has a seat, offers it to them.
haru 236 puzzled pose=sit out,down face=-1 g=152 k=.9; gran 96 sweat down,down hold=bag,r face=1
ハル> あの 、 どうぞ 座[すわ]って=座る ください 。|Um, please, take my seat.
[flash mid] The old woman smiles and bows.
gran R happy; haru L happy
おばあさん> ありがとう 。 優[やさ]しい です ね 。|Thank you. How kind.
ハル> いいえ 。|Not at all.
[tone close] Haru smiles to themselves, pleased.
haru C! happy
ハル> 今日[きょう] は いい 日[ひ] です 。|It's a good day today.
[station mid] From inside the train, the old woman holds out an umbrella between the closing doors. Haru is already out on the platform, walking away.
gran 94 shock down,hold; haru 282 happy pose=walk face=1; + trainside 0 0 100 back; trainleaves 0 0 100; umbrellashut 178 146 92 turn=80
おばあさん> 傘[かさ] ！ 傘[かさ] を 忘[わす]れて=忘れる います=いる よ ！|Your umbrella! You've forgotten it!
[rain wide] The train is gone. Haru stands soaked on the platform, still smiling faintly.
haru 170 sweat
! ザーザー
ハル> … 大丈夫[だいじょうぶ] です 。 いい 日[ひ] です 。|…It's fine. It's a good day.
[rain wide] Mike walks up holding two umbrellas.
haru R shock; mike L proud up hold=umbrella,l,60;umbrella,r,60
! パアア
ミケ> ほら 。 いい 日[ひ] です よ 。|See? It is a good day.
? ハル は おばあさん に 何[なに] を 言[い]いました=言う か 。 | 座[すわ]って=座る ください 。 | 傘[かさ] を ください 。 | 駅[えき] は どこ です か 。
? ハル は 何[なに] を 忘[わす]れました=忘れる か 。 | 傘[かさ] です 。 | かばん です 。 | 切符[きっぷ] です 。
~ どうぞ on its own offers something: a seat, a cup of tea, the way through a door. To say no to thanks, いいえ is enough.

# m-l-kagi | N5 | 鍵[かぎ] は どこ ？ | Where's the key?
[night wide] Haru stands outside their front door at night, patting every pocket.
haru 232 puzzled hip,belly; + frontdoor 104 168 92 back
ハル> あれ ？ 鍵[かぎ] が ありません 。|Huh? I don't have my key.
[shock close] Haru goes pale.
haru C! shock cheek,cheek
! ガーン
ハル> 家[いえ] に 入[はい]れません=入る ！|I can't get in!
[tone mid] Haru thinks back over the day.
haru C! puzzled down,chin
ハル> 朝[あさ] は 、 ありました=ある 。 それから 、 会社[かいしゃ] … 喫茶店[きっさてん] … 本屋[ほんや] …|I had it this morning. Then work… the café… the bookstore…
[office wide] In the empty office, Haru looks under a desk.
haru 250 puzzled pose=crouch face=-1; + desk 110 150 80 back
ハル> 机[つくえ] の 下[した] に も ありません 。|Not under the desk, either.
[cafe mid] At the café, the waiter shakes their head.
attendant R puzzled; haru L sweat; + table 170 190 60 back
ハル> すみません 、 鍵[かぎ] は ありません でした か 。|Excuse me, did you find a key?
店員> いいえ 、 ありません でした 。|No, I'm afraid not.
[speed wide] Haru runs through the streets.
haru 170 sweat pose=run face=-1; + puff 240 184 120
! ダダダ
ハル> 本屋[ほんや] は 、 九時[くじ] まで です ！|The bookstore closes at nine!
[night wide] The bookstore is closed. Haru sinks down in front of it.
haru 130 sad pose=crouch; + store 262 96 105 back
! ポツン
ハル> 閉[し]まって=閉まる います=いる …|It's closed…
[night mid] Haru calls Mei.
haru C! sad ear,down hold=phone,l
ハル> メイ さん 、 鍵[かぎ] を なくしました=なくす 。|Mei, I've lost my key.
メイ> え ？ 今[いま] 、 どこ です か 。|What? Where are you now?
[night wide] Mei arrives outside Haru's front door and waves. Haru is close to tears.
mei 292 happy down,wave; haru 206 sad; + frontdoor 92 168 92 back
メイ> 今日[きょう] は 、 私[わたし] の 家[いえ] に 来[き]て=来る ください 。|Come to my place tonight.
ハル> ありがとう ございます …|Thank you so much…
[night wide] The front door opens from the inside. Mike sticks their head out, yawning. Haru and Mei stare.
mike 110 yawn g=168 k=1.35; haru 220 shock; mei 296 shock; + frontajar 92 168 92 back; doorleaf 92 168 92
ミケ> うるさい です よ 。 何時[なんじ] です か 。|You're noisy. What time is it?
[flash mid] Haru stares at Mike. Mike holds up the key.
haru R shock; mike L smug up-r hold=key,r
! キラキラ
ハル> ミケ ！ それ 、 私[わたし] の 鍵[かぎ] です ！|Mike! That's my key!
ミケ> 朝[あさ] 、 ここ に ありました=ある よ 。|It was here this morning.
[room mid] Inside at last, everyone drinks tea.
mei R happy; mike 170 happy; haru 60 happy down,hold hold=yunomi,r,110
メイ> ハル さん は 、 朝[あさ] 、 鍵[かぎ] を 持[も]って=持つ いません=いる でした ね 。|So you never had the key this morning, Haru.
? ハル は 、 最初[さいしょ] に どこ を 探[さが]しました=探す か 。 | 会社[かいしゃ] です 。 | 本屋[ほんや] です 。 | メイ の 家[いえ] です 。
? 本屋[ほんや] は どう でした か 。 | 閉[し]まって=閉まる いました=いる 。 | 人[ひと] が 多[おお]かった=多い です 。 | 鍵[かぎ] が ありました=ある 。
? 鍵[かぎ] は どこ に ありました=ある か 。 | 家[いえ] の 中[なか] です 。 | 喫茶店[きっさてん] です 。 | 会社[かいしゃ] です 。
~ あります is for things and います for living things. なくしました is "I lost it", and ありませんでした "it wasn't there".

# m-l-tanjobi | N5 | 誕生日[たんじょうび] は いつ ？ | When's the birthday?
[room mid] Mike points at a calendar with a big circle on it.
mike 186 happy point; haru 70 puzzled down,chin; + calcircle 290 104 92 back
ミケ> 明日[あした] は 、 何[なん] の 日[ひ] です か 。|What day is tomorrow?
ハル> 明日[あした] ？ 木曜日[もくようび] です 。|Tomorrow? Thursday.
[tone close] Mike's ears droop.
mike C! sad
! ポツン
ミケ> … そう です か 。|…I see.
[cafe mid] At the café, Haru, looking worried, talks to Mei. Mei is horrified.
mei R shock cheek,down; haru L sad
ハル> ミケ は 、 今日[きょう] 元気[げんき] が ありません 。|Mike seems kind of down today.
メイ> 明日[あした] は 、 ミケ の 誕生日[たんじょうび] です よ ！|Tomorrow's Mike's birthday!
[shock close] Haru freezes.
haru C! shock head,head
! ガーン
ハル> あ ！|Oh no!
[shop mid] Haru and Mei pile things on the counter.
mei 50 happy; haru 136 happy; attendant 285 happy; + counter 258 178 92; cake 262 156 42; fish 318 164 60
メイ> ケーキ と 魚[さかな] を ください 。|A cake and some fish, please.
[nightroom mid] That night, Haru hides a box behind their back. Mike watches with narrowed eyes.
haru R sweat back,back; mike L smug; + gift 290 150 150 back
! ギクッ
ミケ> それ は 何[なん] です か 。|What's that?
ハル> 何[なん] でも ありません ！|It's nothing!
[nightroom wide] Mike lies awake in the dark.
mike 170 sad
ミケ> だれ も 、 知[し]りません=知る 。|Nobody knows.
[room wide] Morning. The room is empty.
mike 170 sad
box> 次[つぎ] の 日[ひ] の 朝[あさ]|The next morning
ミケ> ハル ？ … いません=いる 。|Haru? …Not here.
[room mid] Mike opens the door to the next room, just a little.
mike C! puzzled; + doorslit 0 0 100
ミケ> あれ ？ いい 匂[にお]い が します=する 。|Huh? Something smells good.
[flash wide] Haru, Mei and the old neighbour throw their arms up. A huge cake stands on the table.
haru 50 happy up,up; mei 126 happy up,up; gran 300 happy wave,down; + table 212 164 52; cake 212 126 92
! キラキラ
ハル> 誕生日[たんじょうび] 、 おめでとう ！|Happy birthday!
[focus close] Mike's eyes fill with tears.
mike C! sad
! パアア
ミケ> … 私[わたし] の ？|…For me?
[room mid] Mike, covered in cream, hugs a fish. Haru laughs.
mike L cream hold; haru R happy; + fish 92 158 76; stars 150 60 120
ハル> ミケ 、 何歳[なんさい] です か 。|How old are you, Mike?
ミケ> 秘密[ひみつ] です 。|That's a secret.
? ミケ の 誕生日[たんじょうび] は 何曜日[なんようび] です か 。 | 木曜日[もくようび] です 。 | 水曜日[すいようび] です 。 | 日曜日[にちようび] です 。
? だれ が ハル に 教[おし]えました=教える か 。 | メイ です 。 | ミケ です 。 | 店員[てんいん] です 。
? ミケ は どうして 元気[げんき] が ありません でした か 。 | ハル が 誕生日[たんじょうび] を 忘[わす]れました=忘れる 。 | 魚[さかな] が ありません でした 。 | 病気[びょうき] です 。
~ 何でもありません is "it's nothing". People say it most when it's definitely something.

# m-l-tokyo | N5 | 初[はじ]めて の 東京駅[とうきょうえき] | Lost in Tokyo Station
[station wide] Haru and Mike stand in the middle of a huge station. People rush past.
haru 200 happy up,down; mike 128 happy; takumi 46 plain pose=walk face=1 k=.9 g=174; shiori 296 plain pose=walk face=-1 k=.9 g=174
ハル> 東京駅[とうきょうえき] です ！ 大[おお]きい です ね 。|Tokyo Station! Isn't it big?
[station mid] Haru checks a ticket. Mike looks at the clock.
haru 262 happy hold,down hold=bill,l; mike 66 happy; + clocknine 158 74 62 back
ハル> 電車[でんしゃ] は 十時[じゅうじ] です 。 十五[じゅうご]番線[ばんせん] です 。|The train's at ten, from platform fifteen.
ミケ> 今[いま] 、 九時[くじ] です 。|It's nine now.
[tone close] Haru relaxes.
haru C! happy
ハル> 一時間[いちじかん] あります=ある 。 お弁当[べんとう] を 買[か]いましょう=買う 。|We've got an hour. Let's buy lunch.
[shop wide] The shop has rows and rows of boxed lunches. Haru's eyes shine.
haru 276 happy cheek,cheek; mike 54 happy; + lunchshelf 146 84 76 back
! キラキラ
ハル> お弁当[べんとう] が たくさん あります=ある ！|There are so many lunches!
[shop mid] Haru holds a boxed lunch in each hand, one meat and one fish, and can't decide.
haru C! puzzled hold,hold hold=bentomeat,l,58;bentofish,r,58
ハル> 肉[にく] … 魚[さかな] … 肉[にく] …|Meat… fish… meat…
[shock mid] Mike points at the clock. It's ten to ten.
mike 66 shock point; haru 268 shock; + clockninefifty 168 80 78 back
! ガーン
ミケ> ハル ！ 九時[くじ] 五十分[ごじゅっぷん] です ！|Haru! It's ten to ten!
[speed wide] Haru runs, with Mike running close behind.
haru 180 sweat pose=run face=-1; mike 275 shock pose=jump face=-1; + puff 320 184 90
! ダダダ
ハル> 十五[じゅうご]番線[ばんせん] は どこ です か ！|Where's platform fifteen?
[station wide] They come to a tall sign with arrows pointing every way.
haru 268 dizzy; mike 62 shock; + signwall 158 96 100 back
! グルグル
ハル> 右[みぎ] ？ 左[ひだり] ？|Right? Left?
[station mid] Haru runs up to the stationmaster, who wears a uniform and a peaked cap.
clerk R happy wear=uniform hat=rail; haru L sweat out,out
ハル> すみません ！ 十五[じゅうご]番線[ばんせん] は どこ です か 。|Excuse me! Where's platform fifteen?
駅長> あそこ の 階段[かいだん] を 上[あ]がって=上がる 、 左[ひだり] です 。|Go up those stairs, and it's on the left.
[flash mid] Haru bows deeply. The stationmaster points again.
clerk R happy point,down wear=uniform hat=rail; haru L happy
ハル> ありがとう ございます ！|Thank you!
駅長> 走[はし]らない=走る で ください 。|Please don't run.
[speed wide] Haru walks, as fast as anyone can walk.
haru 190 sweat pose=walk face=-1; mike 280 sweat pose=walk face=-1
ハル> 走[はし]って=走る いません=いる 。 歩[ある]いて=歩く います=いる 。|I'm not running. I'm walking.
[station wide] The train is there. Its doors are open.
haru 270 happy pose=walk face=-1; mike 315 happy k=.9; + trainstopped 110 140 90 back
! パアア
ハル> ありました=ある ！|There it is!
[carriage mid] On the train, they drop into their seats and sigh.
haru R happy pose=sit g=278 face=-1; mike L happy
! ホッ
ハル> 間[ま]に合[あ]いました=間に合う ね 。|We made it.
ミケ> よかった=いい です 。|Thank goodness.
[tone close] Mike asks an awkward question.
mike C! happy
ミケ> ハル 、 お弁当[べんとう] は ？|Haru, where's lunch?
[shock close] Haru looks at two empty hands.
haru C! shock hold,hold
! ガーン
ハル> 店[みせ] に 忘[わす]れました=忘れる …|I left it in the shop…
[carriage mid] An old woman in the next seat holds out two rice balls.
gran 262 happy hold,hold hold=onigiri,l,76;onigiri,r,76 g=298; haru 134 happy g=298; mike 44 happy k=1.2
おばあさん> 一緒[いっしょ] に 食[た]べましょう=食べる 。|Let's eat together.
ハル> … いい 旅行[りょこう] です ね 。|…This is a good trip.
? 電車[でんしゃ] は 何時[なんじ] です か 。 | 十時[じゅうじ] です 。 | 九時[くじ] です 。 | 十一時[じゅういちじ] です 。
? ハル は 、 店[みせ] で 何[なに] を 見[み]て=見る いました=いる か 。 | お弁当[べんとう] です 。 | 切符[きっぷ] です 。 | 地図[ちず] です 。
? 十五[じゅうご]番線[ばんせん] は どこ です か 。 | 階段[かいだん] を 上[あ]がって=上がる 、 左[ひだり] です 。 | 階段[かいだん] の 下[した] です 。 | 駅[えき] の 外[そと] です 。
? おばあさん は 何[なに] を 持[も]って=持つ いました=いる か 。 | おにぎり です 。 | お茶[ちゃ] です 。 | 切符[きっぷ] です 。
~ 〜ないでください is "please don't". You'll hear 走らないでください in every big station.

# m-l-samui | N4 | 窓[まど] を 閉[し]めて=閉める | Close the window
[room wide] Mei hugs their own arms. Haru stands by a wide-open window, with the curtain blowing into the room.
mei 276 sad belly,belly; haru 184 happy; + barewall 170 152 100 back; windowopen 74 92 92 back
メイ> ちょっと 寒[さむ]く=寒い ない ？|Isn't it a little cold?
ハル> そう ？ 私[わたし] は 平気[へいき] だ よ 。|Is it? I'm fine.
[shock mid] Mei glares. Mike has both paws on the window frame and is pulling it shut.
mei 276 angry hip,hip; mike 74 sweat pull; + windowpull 0 0 100 back
! ジー
ミケ> 「 窓[まど] を 閉[し]めて=閉める 」 と 言[い]って=言う いる ん です よ 。|That means "close the window," you know.
? メイ は 何[なに] を 言[い]いたかった=言う です か 。 | 窓[まど] を 閉[し]めて=閉める ほしい 。 | 外[そと] に 出[で]たい=出る 。 | 服[ふく] が ほしい 。
~ Asking 寒くない？ is a common way to ask for a window to be closed. The request is left for the listener to hear.

# m-l-kusuri | N4 | 飲[の]んだ=飲む ？ | Did you take it?
[room mid] Mike holds out a glass of water to Haru, who is in pajamas and looks unwell.
mike L happy hold hold=glass,c,130; haru R sad belly,down wear=pajamas
ミケ> 薬[くすり] を 飲[の]まなければ=飲む なりません=なる よ 。|You have to take your medicine.
ハル> もう 飲[の]んだ=飲む から 、 大丈夫[だいじょうぶ] 。|I've already had it, so I'm fine.
[focus close] Mike's stare fills the panel. In the corner, Haru's hand covers a packet of pills sticking out of a pajama pocket.
mike 132 smug cam=close; + pajamapocket 0 0 100
! ギクッ
ミケ> ポケット の 中[なか] は 、 何[なん] です か 。|And what's that in your pocket?
? ハル は 薬[くすり] を 飲[の]みました=飲む か 。 | たぶん 飲[の]んで=飲む いない=いる 。 | もう 飲[の]んだ=飲む 。 | ミケ が 飲[の]んだ=飲む 。
~ Medicine is 飲む, "drunk", even when it's a tablet. なければなりません is "must". In everyday talk, people say 飲まないと (いけません).

# m-l-diy | N4 | 簡単[かんたん] です | Easy to put together
[room mid] Haru proudly shows off a flat box. Mike peers at it.
haru R proud hold,up hold=box,l,50; mike L happy
ハル> 新[あたら]しい 椅子[いす] を 買[か]った=買う よ 。 自分[じぶん] で 作[つく]る んだ 。|I bought a new chair. You put it together yourself.
[focus close] Haru reads the sheet with confidence.
haru C! proud hold,down hold=paper,l,54
ハル> 「 十分[じゅっぷん]=:ten minutes で できます=できる 」 。 簡単[かんたん] だ ね 。|"Ready in ten minutes." Easy.
[room wide] An hour later. The seat, the back and three legs lie scattered on the floor. Haru kneels beside them, holding the fourth leg.
haru 254 dizzy pose=kneel out,down hold=chairleg,l,80,-10 face=-1; mike 40 sleepy; + chairbits 142 182 82
! グルグル
box> 一時間[いちじかん] 後[ご]|An hour later
ハル> この 脚[あし] は 、 どこ に つける の ？|Where does this leg go?
[tone mid] Three hours later. Haru wipes away sweat beside the finished chair. Mike holds one last screw.
haru 272 sweat head,down; mike 64 happy up-r hold=screw,r,80; + chair 180 142 108 back
box> 三時間[さんじかん] 後[ご]|Three hours later
ハル> できた=できる ！|Done!
ミケ> 一[ひと]つ 、 余[あま]って=余る います=いる よ 。|There's one left over.
[shock wide] Haru sits down, and the chair collapses.
haru 200 shock pose=fall face=-1; mike 50 shock; + puff 300 150 120; chairbits 216 192 60
! ドスン
ハル> うわ ！|Whoa!
[room wide] Haru sits on the floor. Mike sleeps happily in the box.
haru 240 sad pose=crouch face=-1; mike 100 sleepy g=180; + box 100 184 110
! ゴロゴロ
ミケ> この 箱[はこ] は 、 とても いい 椅子[いす] です 。|This box makes a very good chair.
? 椅子[いす] は 、 どのくらい で できる はず でした か 。 | 十分[じゅっぷん]=:ten minutes | 一時間[いちじかん] | 三時間[さんじかん]
? ハル が 座[すわ]る と 、 どう なりました=なる か 。 | 椅子[いす] が 壊[こわ]れた=壊れる 。 | 眠[ねむ]って=眠る しまった 。 | ミケ が 怒[おこ]った=怒る 。
~ できる means both "can do" and "be finished". 十分でできます: it can be done in ten minutes, says the sheet.

# m-l-shashin | N4 | 三枚[さんまい] 目[め] の 写真[しゃしん] | The third photo
[window mid] Haru, Mei and Mike stand by a window. Haru holds a camera.
mei 160 happy; mike 62 happy; haru 262 happy hold,hold hold=camera,c,40
ハル> みんな で 写真[しゃしん] を 撮[と]ろう=撮る よ 。|Let's take a photo of all of us.
[focus mid] Haru looks through the camera at the others.
mei R happy; mike L happy; + finder 170 110 90
ハル> もう 少[すこ]し 寄[よ]って=寄る 。 いい ね 。|Get a little closer. Good.
[flash mid] The flash goes. Mei has their eyes shut.
mei C! sleepy; + flash 290 40 130
ハル> あ 、 メイ 、 目[め] を 閉[と]じて=閉じる いる よ 。|Oh, Mei, your eyes are shut.
[flash mid] The second try. Mike is in the middle of a yawn.
mike C! yawn
ハル> 今度[こんど] は 、 ミケ が 口[くち] を 開[あ]けて=開ける いる 。|This time Mike's mouth is open.
[room wide] The third try. Haru races to get into the picture.
haru 240 sweat pose=run face=-1; mei 100 happy; mike 50 happy; + puff 300 184 110
! ダダダ
ハル> 十秒[じゅうびょう] しか ない から 、 急[いそ]がない=急ぐ と ！|I've only got ten seconds. Gotta hurry!
[shock wide] Haru trips. Mei and Mike turn around and burst out laughing.
haru 220 shock pose=fall face=-1; mei 90 laugh; mike 40 laugh; + flash 300 40 110
! ズコッ
ハル> あっ ！|Ah!
[tone mid] The three of them look at the third photo in silence. It shows Haru flat out in mid-air, with Mei and Mike laughing.
haru 264 puzzled mouth,mouth hold=photojump,both,54 face=1; mei 160 puzzled down,chin; mike 54 happy
! シーン
メイ> … これ 、 一番[いちばん] いい ね 。|…This is the best one.
[room wide] The photo hangs on the wall. It shows Haru in mid-air, and the other two laughing.
haru 292 happy head,down; mike 50 happy; + barewall 170 152 100 back; photojump 166 72 110 back
ハル> どうして これ を 飾[かざ]る の ？|Why are we putting this one up?
ミケ> 見[み]る と 、 笑[わら]って=笑う しまう から です 。|Because it makes me laugh every time I see it.
? 二枚[にまい] 目[め] の 写真[しゃしん] は 、 どう でした か 。 | ミケ が 口[くち] を 開[あ]けて=開ける いた=いる 。 | メイ が 目[め] を 閉[と]じて=閉じる いた=いる 。 | ハル が 転[ころ]んで=転ぶ いた=いる 。
? どうして 三枚[さんまい] 目[め] を 飾[かざ]りました=飾る か 。 | 見[み]る と 笑[わら]って=笑う しまう から 。 | みんな が きれい だ から 。 | ハル が 頼[たの]んだ=頼む から 。
~ しか〜ない is "only", with a feeling of "and that's not enough": 十秒しかない.

# m-l-inu | N4 | 迷子[まいご] | The lost child
[station wide] A small child stands alone in the station, crying.
kid 170 sad
! ポツン
子供> お母[かあ]さん … どこ ？|Mom… where are you?
[station wide] Haru and Mike notice.
kid 80 sad; haru 230 shock; mike 305 sad
ハル> どう した=する の ？ 迷子[まいご] に なった=なる の ？|What's the matter? Are you lost?
[tone mid] Haru crouches down and smiles. The child looks at the floor.
haru 240 happy pose=crouch face=-1 k=1.3 g=238; kid 100 sad
ハル> 名前[なまえ] を 教[おし]えて=教える くれる ？|Will you tell me your name?
子供> … 知[し]らない 人[ひと] と 話[はな]して=話す は いけない って 。|…I'm not allowed to talk to strangers.
[shock close] Haru doesn't know what to say.
haru C! sweat down,head
! ギクッ
ハル> そう だ よ ね 。 えらい ね 。|That's right. Good for you.
[focus mid] Mike steps forward.
mike R proud; kid 100 shock
ミケ> 私[わたし] は 人[ひと] で は ありません 。 猫[ねこ] です 。|I'm not a person. I'm a cat.
[flash mid] The child's face lights up.
kid 120 happy k=1.5 g=278; mike R happy
! パアア
子供> 猫[ねこ] なら 、 いい よ ！ ぼく 、 ソウタ 。|A cat's okay! I'm Sota.
[station wide] The three of them walk to the office, the child holding Mike's paw.
kid 110 happy pose=walk; mike 180 happy; haru 275 happy pose=walk face=-1
ミケ> では 、 ソウタ さん 、 一緒[いっしょ] に 駅長[えきちょう]さん の 所[ところ] へ 行[い]きましょう=行く 。|Let's go and see the stationmaster, then, Sota.
[station mid] The stationmaster, in uniform and a peaked cap, speaks into a microphone.
clerk R happy hold,down hold=mic,l,80 wear=uniform hat=rail; kid 90 happy
駅長> お母[かあ]さん を 呼[よ]びます=呼ぶ から 、 待[ま]って=待つ いて=いる ください ね 。|I'll page your mom, so just wait here.
アナウンス> ソウタ くん の お母様[かあさま] 、 駅長室[えきちょうしつ] まで お越[こ]し ください 。|Would Sota's mother please come to the stationmaster's office?
[speed wide] Mei comes running, out of breath.
mei 190 sweat pose=run face=-1; + puff 270 184 110
! ダダダ
メイ> ソウタ ！ よかった=いい ！|Sota! Thank goodness!
[flash mid] Haru stares. Mei hugs the child.
haru 50 shock k=1.2 g=256; mei R happy; kid 170 happy
ハル> え ！ メイ の 子供[こども] ？|What! Is this your child, Mei?
メイ> 違[ちが]う よ 。 姉[あね] の 子[こ] 。 姉[あね] も 探[さが]して=探す いる の 。|No! My sister's. She's looking, too.
? 子供[こども] は どうして 話[はな]しません=話す でした か 。 | 知[し]らない 人[ひと] だった から 。 | 眠[ねむ]かった=眠い から 。 | ハル が 怒[おこ]った=怒る から 。
? どうして ミケ と は 話[はな]しました=話す か 。 | 人[ひと] で は なく 、 猫[ねこ] だ から 。 | 前[まえ] に 会[あ]った=会う から 。 | 駅員[えきいん] だ から 。
~ 〜てはいけない is "must not". って at the end passes on what someone else said: "Mom says I can't".

# m-l-curry | N4 | 隠[かく]し味[あじ] | The secret ingredient
[room mid] Haru announces a plan. Mei and Mike look worried.
haru R proud hip,up; mei 150 sweat; mike 60 sweat
ハル> 今日[きょう] は 、 私[わたし] が カレー を 作[つく]る よ 。|I'm making curry today.
[focus mid] Haru, knife in hand, chops vegetables with great seriousness.
haru 190 proud hold,down hold=knife,l,64; + table 160 194 84; tomato 116 178 46
ハル> まず 、 野菜[やさい] を 切[き]って=切る …|First, chop the vegetables…
[room mid] Haru stirs a pot and tastes it with a spoon.
haru R puzzled down,mouth hold=spoon,r; mike L happy; + table 90 190 50; potcool 90 168 100
ハル> うーん 、 何[なに] か 足[た]りない=足りる ね 。|Hmm, something's missing.
ミケ> 隠[かく]し味[あじ] を 入[い]れる と いい です よ 。|You should add a secret ingredient.
[tone mid] Haru thinks. Chocolate, perhaps?
haru C! puzzled down,chin
ハル> チョコレート が いい と 聞[き]いた=聞く こと が ある 。|I've heard chocolate is good.
[flash mid] Mei pops in from one side with a jar.
mei R happy hold,down hold=jug,l,80; haru L puzzled
メイ> コーヒー を 入[い]れて=入れる も 、 おいしく=おいしい なる らしい よ 。|They say coffee makes it taste good, too.
[flash mid] Mike holds out a fish.
mike L proud hold; haru R puzzled; + fish 92 158 76
ミケ> 魚[さかな] を 入[い]れた=入れる ほう が いい です 。|You should put fish in.
[speed mid] Everything goes into the pot at once.
haru 250 happy up,up; mei 160 happy up,up; mike 60 happy up
! ビュン
ハル> 全部[ぜんぶ] 入[い]れて=入れる みよう ！|Let's try putting it all in!
[room mid] The pot bubbles. All three peer in, suddenly unsure.
haru R sweat; mei 160 sweat; mike 60 sweat; + pot 110 180 100; spiral 110 110 100
! グルグル
メイ> … 色[いろ] が 、 変[か]わって=変わる きた ね 。|…It's changing color.
[shock close] Haru takes a mouthful. Time stops.
haru C! shock down,mouth hold=spoon,r
! シーン
ハル> …|…
[shock wide] Haru falls backwards.
haru 200 dizzy pose=fall face=-1; mei 80 shock; mike 30 shock k=.9
! ドスン
メイ> ハル ！|Haru!
[night wide] Evening. Three figures walk toward a lit-up restaurant.
haru 60 sad pose=walk; mei 120 happy pose=walk; mike 175 happy; + store 272 90 100 back
メイ> 今日[きょう] は 、 外[そと] で 食[た]べよう=食べる か 。|Want to eat out today?
ハル> うん … カレー 以外[いがい] で 。|Yes… Anything but curry.
[room mid] The next morning. Mike licks an empty pot clean.
mike L cream; haru R shock point,down; + potcool 92 196 110
! ペロッ
ハル> 食[た]べた=食べる の ！？|You ate it?
ミケ> 一晩[ひとばん] 置[お]いた=置く カレー は 、 おいしい です 。|Curry's always better the next day.
? メイ は 何[なに] を 入[い]れれば=入れる いい と 言[い]いました=言う か 。 | コーヒー | 魚[さかな] | チョコレート
? みんな は 、 晩[ばん]ご飯[はん] を どう しました=する か 。 | 外[そと] で 食[た]べた=食べる 。 | カレー を 食[た]べた=食べる 。 | 食[た]べなかった=食べる 。
? 次[つぎ] の 朝[あさ] 、 カレー は どう なって いました=いる か 。 | ミケ が 全部[ぜんぶ] 食[た]べて=食べる いた=いる 。 | 捨[す]てられて=捨てる いた=いる 。 | 増[ふ]えて=増える いた=いる 。
~ 〜てみる is "try and see". Curry that has stood overnight, 一晩置いたカレー, really is said to taste better.

# m-l-hikkoshi | N4 | 引[ひ]っ越[こ]し=引っ越す の 日[ひ] | Moving day
[room mid] Mei stands among packed boxes. Haru has rolled up their sleeves.
mei R happy; haru L proud hip,up; + box 170 176 80
メイ> 手伝[てつだ]い=手伝う に 来[き]て=来る くれて=くれる 、 ありがとう 。|Thank you for coming to help.
ハル> 引[ひ]っ越[こ]し=引っ越す は 得意[とくい] だ から 、 任[まか]せて=任せる 。|I'm good at moving. Leave it to me.
[focus mid] Haru lifts one box with a mighty effort.
haru C sweat hold=box,both,84
ハル> 重[おも]い ！ 何[なに] が 入[はい]って=入る いる の ？|It's heavy! What's in it?
[room mid] Mei looks away.
mei R sweat cheek,down; haru L sweat
! ギクッ
メイ> … 漫画[まんが] 。 全部[ぜんぶ] で 、 三百冊[さんびゃくさつ] 。|…Manga. Three hundred of them.
[tone wide] Haru staggers down the stairs with a box.
haru 112 dizzy pose=walk hold=box,both,62 face=-1; + stairs 250 130 150 back
! グルグル
ハル> 階段[かいだん] 、 あと 何階[なんかい] ？|How many floors to go?
[room wide] Mike sits on top of a box, reading manga.
mike 110 happy hold g=160 hold=book,c,44; haru 260 angry hip,hip; + box 110 184 100 back
! ジー
ハル> ミケ も 手伝[てつだ]って=手伝う よ 。|You help too, Mike.
ミケ> 今[いま] 、 中身[なかみ] を 確認[かくにん] して います=いる 。|I'm checking the contents.
[tone mid] Haru opens a book to look, just for a moment.
haru C! happy hold,down hold=book,l,64
ハル> あ 、 これ 、 懐[なつ]かしい な 。 ちょっと だけ …|Oh, this takes me back. Just a quick look…
[tone wide] Two hours later. Haru and Mike are both reading.
haru 240 happy pose=floor hold=book,both,80 face=-1; mike 84 happy hold hold=book,c,44; + clock@3:00 170 60 60 back
! シーン
box> 二時間[にじかん] 後[ご]|Two hours later
[shock mid] Mei stands over them.
mei R angry hip,hip; haru 120 shock; mike 40 shock k=1.2
! ビクッ
メイ> まだ 一[ひと]つ しか 運[はこ]んで=運ぶ いない=いる の ？|You've only moved one box?
ハル> ごめん なさい ！|I'm sorry!
[speed wide] Everyone carries boxes at top speed.
haru 110 sweat pose=run hold=box,both,55; mei 205 sweat pose=run hold=box,both,55 face=1; mike 290 sweat pose=jump face=1; + puff 50 184 100
! ダダダ
メイ> トラック が 四時[よじ] に 来[く]る の ！|The truck's coming at four!
[flash wide] The last box goes out. They cheer.
haru 90 happy up,up; mei 180 happy up,up; mike 265 happy up; + stars 300 50 110
! パアア
ハル> 間[ま]に合[あ]った=間に合う ！|We made it!
[room wide] The empty apartment. Mei bows to it.
mei 190 sad pose=bow face=-1
メイ> 五年間[ごねんかん] 、 お世話[せわ] に なりました=なる 。|Thank you for these five years.
[tone close] Haru wipes away a tear.
haru C! sad cheek,down
ハル> 寂[さび]しく=寂しい なる ね 。|I'll miss you.
[room mid] Mei looks puzzled and points at the wall.
mei 232 puzzled down,point; haru 72 sad
メイ> え ？ 新[あたら]しい 部屋[へや] は 、 隣[となり] だ よ 。|What? My new apartment is right next door.
[shock close] Haru is speechless.
haru C! shock head,head
! ガーン
ハル> 隣[となり] ？ じゃあ 、 どうして 階段[かいだん] を 下[お]りた の ？|Next door? Then why did we go down the stairs?
[flash mid] Mei claps their hands to their head.
mei C! shock head,head
! ガーン
メイ> … そう いえば 、 そう だ ね 。|…Now you mention it.
[night wide] They carry every box back up. Mike rides on top of one.
haru 74 dizzy pose=walk hold=box,both,60; mei 200 dizzy pose=walk hold=box,both,60; mike 187 happy k=.46 g=114 top=1
! グルグル
ミケ> 引[ひ]っ越[こ]し=引っ越す は 、 いい 運動[うんどう] です ね 。|Moving is such good exercise.
? 箱[はこ] は どうして 重[おも]かった=重い です か 。 | 漫画[まんが] が 入[はい]って=入る いた=いる から 。 | ミケ が 入[はい]って=入る いた=いる から 。 | 服[ふく] が 多[おお]かった=多い から 。
? 二時間[にじかん] 、 ハル は 何[なに] を して いました=いる か 。 | 漫画[まんが] を 読[よ]んで=読む いた=いる 。 | 箱[はこ] を 運[はこ]んで=運ぶ いた=いる 。 | 昼寝[ひるね] を して いた=いる 。
? トラック は 何時[なんじ] に 来[き]ます=来る か 。 | 四時[よじ] | 二時[にじ] | 五時[ごじ]
? メイ の 新[あたら]しい 部屋[へや] は どこ です か 。 | 隣[となり] の 部屋[へや] | 遠[とお]い 町[まち] | ハル の 家[いえ]
~ お世話になりました thanks people, and places, that have looked after you. Say it when you leave a job, a home or a host.

# m-l-sugu | N3 | すぐ 行[い]く | On my way
[cafe mid] Mei waits at a café table, phone to one ear.
mei R puzzled ear,down hold=phone,l; + table 120 190 60
メイ> 今[いま] 、 どこ ？ もう 三十分[さんじゅっぷん] も 待[ま]ってる=待つ ん だ けど 。|Where are you? I've been waiting for half an hour.
ハル> ごめん 、 今[いま] 出[で]た=出る ところ ！|Sorry, I've just left!
[room wide] Haru is still at home in pajamas, hair sticking up, phone to one ear. The futon lies unmade behind them. Mike watches coldly.
haru 244 sweat ear,down hold=phone,l wear=pajamas hat=bedhair; mike 52 smug; + futon 166 176 84 back
! ギクッ
ミケ> 出[で]た=出る の は 、 布団[ふとん] から です よ ね 。|What you've just left is your bed, isn't it?
? ハル は 、 本当[ほんとう] は どこ に います=いる か 。 | まだ 家[いえ] に いる 。 | 電車[でんしゃ] の 中[なか] に いる 。 | 店[みせ] の 前[まえ] に いる 。
~ 〜たところ means "have only just". 出た doesn't say what Haru has just left, which is why it isn't quite a lie.

# m-l-sale | N3 | 七割引[ななわりび]き | Seventy percent off
[shop mid] Haru holds up a new bag in triumph. Mike looks doubtful.
haru R happy up,down hold=bag,l; mike L smug
ハル> これ 、 七割引[ななわりび]き だった ん だ 。 七千円[ななせんえん] も 得[とく] した=する よ 。|This was seventy percent off. I saved seven thousand yen!
ミケ> 買[か]わなければ=買う 、 一万円[いちまんえん] の 得[とく] でした 。|If you hadn't bought it, you'd have saved ten thousand.
[tone wide] Haru stands frozen, the bag hanging from one hand.
haru 232 shock down,down hold=bag,l; mike 84 smug
! シーン
ハル> … そういう 考[かんが]え方[かた] も ある ね 。|…That's one way to look at it.
? この バッグ は 、 もともと いくら でした か 。 | 一万円[いちまんえん] | 七千円[ななせんえん] | 三千円[さんぜんえん]
~ 〜割 counts tenths: 七割引き is seven tenths off. Haru paid 3,000 yen for a 10,000-yen bag.

# m-l-diet | N3 | 明日[あした] から | Starting tomorrow
[room mid] Haru makes an announcement with one fist up. Mike looks up from a cushion.
haru R proud up,hip; mike L happy; + cushion 92 192 110 back
ハル> 今日[きょう] から 、 甘[あま]い もの を やめる こと に した=する 。|I've decided to give up sweet things, starting today.
ミケ> 立派[りっぱ] です 。 応援[おうえん] します=する 。|Admirable. I'm behind you.
[office mid] At work, the boss holds out a box full of wrapped sweet buns.
boss R happy hold,hold hold=manjufull,both; haru L sweat stop,down wear=work
部長> 出張[しゅっちょう] の お土産[みやげ] だ 。 一[ひと]つ どう だ ？|I brought these back from my trip. Have one?
ハル> い 、 いえ … せっかく です が 。|N-no… It's kind of you, but…
[focus mid] Haru stares at a wrapped bun on the desk. It seems to shine.
haru 250 sweat cheek,cheek wear=work; + table 92 188 96; manju 92 160 150; spark 46 108 80; spark 146 96 60
! キラキラ
ハル> 断[ことわ]る の は 、 かえって 失礼[しつれい] かも しれない 。|Maybe it's actually ruder to refuse.
[flash mid] Haru eats the bun with pure joy.
haru C! eat hold,down hold=manjuopen,l wear=work
! モグモグ
ハル> 仕事[しごと] の ため なら 、 仕方[しかた] が ない 。|If it's for work, it can't be helped.
[nightroom mid] That night, Haru sits with a pudding. Mike looks on without a word.
haru R happy hold,hold hold=pudding,l;spoon,r; mike L smug
! ジー
ハル> 一[ひと]つ 食[た]べた=食べる なら 、 二[ふた]つ 食[た]べて=食べる も 同[おな]じ だ よ ね 。|If I've had one, I may as well have two.
[tone wide] The next day, a new announcement: tomorrow, this time. Mike holds up a calendar with thirty crosses on it.
haru 276 proud up,hip; mike 66 sleepy up-r k=1.3 hold=calendar30,r,78
ハル> 明日[あした] から 、 本当[ほんとう] に やめる ！|I really am giving up, from tomorrow!
ミケ> その 「 明日[あした] 」 、 三十回[さんじゅっかい] 目[め] です 。|That's the thirtieth "tomorrow".
? ハル は どうして まんじゅう を 食[た]べました=食べる か 。 | 断[ことわ]る の は 失礼[しつれい] だ と 考[かんが]えた=考える から 。 | 部長[ぶちょう] に 怒[おこ]られた=怒る から 。 | お昼[ひる] を 食[た]べなかった=食べる から 。
? ミケ の 最後[さいご] の 言葉[ことば] から 、 何[なに] が わかります か 。 | ハル は 何度[なんど] も 失敗[しっぱい] して いる 。 | ハル は 明日[あした] 成功[せいこう] する 。 | ミケ も 甘[あま]い もの を やめる 。
~ せっかくですが opens a polite refusal. かえって is "on the contrary": the opposite of what you'd expect.

# m-l-nimotsu | N3 | 謎[なぞ] の 箱[はこ] | The mystery package
[room mid] Haru holds a package. Mike sniffs at it.
haru R puzzled hold,hold hold=box,c,50; mike L happy
ハル> おかしい な 。 何[なに] も 注文[ちゅうもん] した=する 覚[おぼ]え=覚える が ない の に 。|That's odd. I don't remember ordering anything.
[focus mid] They put their ears to the box and listen.
haru R puzzled ear,down; mike L sweat; + box 170 176 90
! ゴロゴロ
ミケ> 中[なか] で 何[なに] か 転[ころ]がって いる よう です 。|Something seems to be rolling about in there.
[tone mid] Haru imagines something terrible.
haru C! shock head,head
ハル> まさか 、 危[あぶ]ない もの じゃ ない よ ね ？|It couldn't be something dangerous, could it?
[shock mid] Haru opens the box at arm's length, eyes shut. Mike shrinks back.
haru R sweat reach,down; mike L shock; + box 170 176 90
! ドキドキ
ハル> いち 、 に の … さん ！|One, two… three!
[flash mid] The box is heaped with mandarin oranges. Haru reads the letter that came with them.
haru 268 happy hold,down hold=letter,l,64; mike 46 happy; + mikanbox 140 174 78
ハル> みかん ！ お母[かあ]さん から だ 。「 風邪[かぜ] を ひかない ように 」 だって 。|Mandarin oranges! They're from my mom. "Don't catch a cold," she says.
[nightroom wide] Haru calls home beside the window at night, smiling softly. Mike eats a mandarin orange, with peel all over the floor.
haru 192 gentle ear,down hold=phone,l face=1; mike 84 eat hold hold=mikan,c; + mikanpeel 40 186 100; mikanpeel 128 190 90; mikanpeel 60 198 80; mikan 148 180 100
ハル> もしもし 、 お母[かあ]さん ？ … ううん 、 何[なん] でも ない 。 ただ 、 声[こえ] が 聞[き]きたくて=聞く 。|Hi, Mom? …No, nothing's wrong. I just wanted to hear your voice.
? 箱[はこ] は だれ が 送[おく]りました=送る か 。 | ハル の お母[かあ]さん 。 | 店[みせ] の 人[ひと] 。 | メイ 。
? ハル は どうして 電話[でんわ] を しました=する か 。 | お母[かあ]さん の 声[こえ] が 聞[き]きたかった=聞く から 。 | みかん の お礼[れい] を 言[い]いたかった=言う から 。 | 風邪[かぜ] を ひいた から 。
~ 〜覚えがない is "I have no memory of". だって after a quotation passes on what someone wrote or said.

# m-l-densetsu | N3 | 古[ふる]い 冷蔵庫[れいぞうこ] | The old fridge
[room mid] Haru listens to a fridge that is making a strange noise.
haru R sweat down,chin; + fridge 90 150 130
! ガタガタ
ハル> また 変[へん] な 音[おと] が する 。 もう 十五年[じゅうごねん] も 使[つか]って=使う いる から なあ 。|It's making that funny noise again. Well, it is fifteen years old.
[shop mid] At the shop, the clerk shows off a shiny new fridge.
attendant R happy out,down wear=happi hat=bare; haru 120 happy; + fridge 42 150 110 back
店員> こちら は 、 話[はな]しかける だけ で 開[あ]きます=開く 。|This one opens when you speak to it.
ハル> へえ 、 便利[べんり] な 時代[じだい] に なった=なる もの です ね 。|Wow. What convenient times we live in.
[room mid] The new fridge stands in the kitchen. Haru speaks to it proudly.
haru R proud out,hip; + fridge 90 150 130; spark 130 80 120
ハル> 開[あ]けて=開ける ！|Open up!
冷蔵庫> すみません 。 もう 一度[いちど] お願[ねが]いします 。|Sorry. Please say that again.
[shock mid] Haru shouts. The fridge doesn't move.
haru R angry hip,point; + fridge 90 150 130
ハル> 開[あ]けて=開ける ！ 開[あ]けろ=開ける ！ 開[ひら]け=開く 、 ゴマ ！|Open up! Open up, now! Open sesame!
冷蔵庫> 夜[よる] は 、 お静[しず]か に お願[ねが]いします 。|Please keep your voice down at night.
[nightroom mid] Mike walks up and says it softly.
mike R happy; + fridge 90 150 130
ミケ> すみません 、 開[あ]けて=開ける いただけます=いただく か 。|Excuse me, would you mind opening?
[flash mid] The fridge door swings open. Haru can't believe it.
haru R shock; mike 170 proud; + fridgeopen 70 150 120
! パアア
冷蔵庫> はい 、 喜[よろこ]んで=喜ぶ 。|Certainly, with pleasure.
[tone close] Haru looks defeated.
haru C! sad down,head
ハル> 機械[きかい] に まで 敬語[けいご] が 必要[ひつよう] なんて …|Having to be polite even to a machine…
[room mid] Haru bows deeply to the fridge. Mike eats fish beside it.
haru R sweat lean=18; mike 170 cream; + fridge 60 150 120
ハル> 恐[おそ]れ入[い]ります が 、 お茶[ちゃ] を いただけない=いただく でしょう か 。|I'm terribly sorry, but might I possibly have some tea?
? どうして 新[あたら]しい 冷蔵庫[れいぞうこ] を 買[か]いました=買う か 。 | 古[ふる]い の が 変[へん] な 音[おと] を 出[だ]した=出す から 。 | 店員[てんいん] が 安[やす]く=安い した=する から 。 | ミケ が 頼[たの]んだ=頼む から 。
? 冷蔵庫[れいぞうこ] は 、 どう 言[い]う と 開[あ]きました=開く か 。 | 丁寧[ていねい] に 頼[たの]む と 開[あ]いた=開く 。 | 大[おお]きい 声[こえ] で 言[い]う と 開[あ]いた=開く 。 | もう 一度[いちど] 同[おな]じ こと を 言[い]う と 開[あ]いた=開く 。
~ 開く has two readings. Fridges and doors あく, and 開ける is to open one. 開け、ゴマ uses ひらく, as in the old story. 〜ていただけますか asks gently, and 〜ていただけないでしょうか more gently still.

# m-l-yuki | N3 | 雪[ゆき] の 夜[よる] の 駅[えき] | Snowed in
[snowvillage wide] At night, among dark hills, a train has stopped in the snow. Haru and Mike stand beside it.
haru 250 puzzled; mike 315 happy; + train 110 140 90 back
アナウンス> 大雪[おおゆき] の ため 、 この 電車[でんしゃ] は 当駅[とうえき] で 運転[うんてん] を 見合[みあ]わせます=見合わせる 。|Because of heavy snow, this train will be held at this station.
[station mid] Haru talks to the stationmaster.
clerk R sweat wear=uniform hat=rail; haru L sweat
ハル> いつ 動[うご]き=動く そう です か 。|When do you think it'll move?
駅長> 明日[あした] の 朝[あさ] まで は 、 難[むずか]しい でしょう 。|Not before tomorrow morning, I'm afraid.
[snowvillage wide] A tiny village lies under the snow. Everything is dark except for one window in one house.
haru 110 sad; mike 50 sad; + houselit 256 112 86 back
! シーン
ハル> 泊[と]まる 所[ところ] なんて 、 あり=ある そう に ない ね 。|It doesn't look like there's anywhere to stay.
[snowvillage mid] An old woman comes out of the house with the light and waves them in.
gran R happy wave,down; haru L shock; + houselit 266 96 150 back
おばあさん> そんな 所[ところ] に いたら=いる 、 凍[こご]えて=凍える しまう よ 。 お入[はい]り 。|You'll freeze standing out there. Come in.
[room wide] Everyone sits around a warm kotatsu with three steaming cups on it.
gran 250 happy g=220 face=-1; haru 92 happy g=220 face=1; mike 172 happy g=170; + kotatsucups 170 176 130
! ホッ
ハル> 急[きゅう] に お邪魔[じゃま] して 、 すみません 。|I'm sorry to turn up out of nowhere.
おばあさん> いい の よ 。 一人[ひとり] だ と 、 広[ひろ]すぎる=広い 家[いえ] だ から 。|It's all right. This house is too big for one.
[room mid] The old woman shows them a framed photo of a young stationmaster in his cap.
gran R happy hold,down hold=photostation,l,72; haru L happy
おばあさん> 主人[しゅじん] は ね 、 あの 駅[えき] の 駅長[えきちょう] だった の 。|My husband used to be the stationmaster here.
[nightroom mid] The old woman looks out of the window at the station light.
gran C! sad
おばあさん> 雪[ゆき] で 電車[でんしゃ] が 止[と]まる たび に 、 お客[きゃく]さん を 連[つ]れて=連れる 帰[かえ]って=帰る きた もの よ 。|Every time snow stopped the trains, he used to bring passengers home with him.
[tone close] Haru understands.
haru C! sad
ハル> だから 、 今夜[こんや] も 、 明[あ]かり を …|So that's why, tonight as well, your light…
[nightroom wide] Night. Haru sleeps. Mike curls up next to the old woman, who is still awake.
haru 80 sleepy pose=bed face=-1 g=188; gran 302 happy; mike 244 sleepy k=.95; + futon 98 188 100
! ゴロゴロ
おばあさん> 久[ひさ]しぶり に 、 にぎやか な 夜[よる] だ ねえ 。|It's been a long time since we had such a lively night.
[flash wide] Morning. The sky is clear and the train is ready.
haru 230 happy up,down; mike 300 happy; + train 110 140 90 back
! パアア
アナウンス> まもなく 、 運転[うんてん] を 再開[さいかい] します=する 。|Trains will shortly be running again.
[station mid] On the platform, the old woman hands Haru a bundle of rice balls.
gran R happy hold,down hold=onigiri,l,130; haru L happy down,reach
おばあさん> 途中[とちゅう] で 食[た]べなさい=食べる 。|Eat these on the way.
ハル> 必[かなら]ず 、 また 来[き]ます=来る 。 雪[ゆき] が 降[ふ]って=降る いなくて=いる も 。|I'll definitely come again. Even when it isn't snowing.
[window mid] Months later. A postcard has come, and Haru reads the back of it. A suitcase stands ready, and Mike holds up both paws.
haru R happy hold,down hold=postcardback,l,78; mike 62 happy up; + suitcase 158 196 120
box> 五月[ごがつ]|May
ハル> 桜[さくら] は もう 散[ち]った=散る けど 、 行[い]こう=行く か 。|The cherry blossoms are over, but shall we go?
? 電車[でんしゃ] は どうして 止[と]まりました=止まる か 。 | 大雪[おおゆき] が 降[ふ]った=降る から 。 | 故障[こしょう] した=する から 。 | 終点[しゅうてん] に 着[つ]いた=着く から 。
? おばあさん の ご主人[しゅじん] は 、 どんな 人[ひと] でした か 。 | 客[きゃく] を 家[いえ] に 連[つ]れて=連れる くる 駅長[えきちょう] 。 | 電車[でんしゃ] の 運転士[うんてんし]=:train driver 。 | 写真[しゃしん] を 撮[と]る 仕事[しごと] の 人[ひと] 。
? 明[あ]かり が ついて いた=いる の は なぜ です か 。 | 困[こま]った=困る 客[きゃく] が 来[こ]られる=来る ように 。 | 消[け]す の を 忘[わす]れた=忘れる から 。 | 店[みせ] を 開[あ]けて=開ける いた=いる から 。
? 五月[ごがつ] に 、 ハル たち は 何[なに] を します=する か 。 | おばあさん に 会[あ]い=会う に 行[い]く 。 | もう 一度[いちど] 雪[ゆき] を 見[み]=見る に 行[い]く 。 | 駅[えき] で 働[はたら]く 。
~ 運転を見合わせます is the real announcement: trains are being held. 〜たびに is "every time", and 〜たものだ looks back on what somebody used to do. Mike and Haru are off to keep a promise.

# m-l-kentou | N2 | 前向[まえむ]き に 検討[けんとう] | Under consideration
[office mid] Haru beams at the boss, who nods gravely.
boss R smug chin,down; haru L happy wear=work
部長> 君[きみ] の 案[あん] は 、 前向[まえむ]き に 検討[けんとう] する よ 。|We'll give your proposal positive consideration.
ハル> 本当[ほんとう] です か ！|Really?
[tone mid] Haru celebrates. Mike, without looking up, explains.
haru R happy up,up wear=work; mike L smug
ミケ> 翻訳[ほんやく] します=する と 、「 やらない=やる 」 です 。|Translated, that's "no".
! ガーン
? ミケ に よる と 、 部長[ぶちょう] の 本心[ほんしん] は 何[なん] です か 。 | 案[あん] を 実行[じっこう] する つもり は ない 。 | 案[あん] を とても 気[き]に入[い]って いる 。 | もっと 詳[くわ]しい 説明[せつめい] が ほしい 。
~ 前向きに検討します can be sincere. With no date and no next step, though, it's usually a soft no.

# m-l-tsugide | N2 | ついで に | While you're up
[room wide] Mei lies on the sofa behind a book and doesn't look up. Haru has just started to get up from the floor.
mei 108 plain pose=lie face=-1 g=150 hold,hold hold=book,both,70; haru 268 happy pose=crouch face=1; + sofalong 120 184 104 back
メイ> 立[た]った=立つ ついで に 、 お茶[ちゃ] を お願[ねが]い 。 あ 、 窓[まど] も 閉[し]めて=閉める 。|While you're up, could you get some tea? Oh, and shut the window.
[shock mid] Haru stands with a cup in one hand and a book in the other. The errands keep coming.
haru C! dizzy hold,hold hold=cup,l,110;book,r,70
! グルグル
ハル> トイレ に 行[い]きたかった=行く だけ なの に …|I only wanted to go to the bathroom…
? ハル は どうして 立[た]ちました=立つ か 。 | トイレ に 行[い]こう=行く と した=する から 。 | お茶[ちゃ] を 飲[の]みたかった=飲む から 。 | 窓[まど] が 開[あ]いて いた=いる から 。
~ 〜ついでに adds a second errand to something you're doing anyway. It sounds small, which is how it multiplies.

# m-l-kaigi | N2 | 会議[かいぎ] を 減[へ]らす 会議[かいぎ] | The meeting about meetings
[office mid] The boss stands at the head of a table, looking stern.
boss R angry hip,up; haru L sweat wear=work; + table 170 190 110
部長> わが 社[しゃ] は 会議[かいぎ] が 多[おお]すぎる=多い 。 そこ で 、 対策[たいさく] 会議[かいぎ] を 開[ひら]く=開く 。|We have too many meetings. We shall therefore hold a meeting about it.
[office mid] Mei raises a hand. Haru takes notes at speed.
mei R happy up,down; haru L sweat keys,keys wear=work; + laptop 92 196 70
! カタカタ
メイ> まず 、 会議[かいぎ] の 数[かず] を 調[しら]べる べき で は ない でしょう か 。|Shouldn't we find out how many we have first?
部長> いい 意見[いけん] だ 。 その ため の 会議[かいぎ] を 、 来週[らいしゅう] 開[ひら]こう=開く 。|Good point. We'll hold a meeting on that next week.
[tone wide] Weeks pass. The pile of paper grows taller than Haru.
haru 220 dizzy wear=work; + paper 90 176 110; paper 96 130 110; paper 88 84 110
box> 一[いっ]か月[げつ] 後[ご]|One month later
ハル> 会議[かいぎ] を 減[へ]らす どころか 、 倍[ばい] に なって いる …|Far from having fewer meetings, we've got twice as many…
[focus close] Haru makes a decision.
haru C! proud wear=work
! キリッ
ハル> 部長[ぶちょう] 、 いっそ 全部[ぜんぶ] やめて みません か 。|What if we just stopped having them altogether?
[shock mid] The room goes silent. The boss's glasses flash.
boss R shock; haru L sweat wear=work
! シーン
部長> … 大胆[だいたん] な 提案[ていあん] だ 。 さっそく 議題[ぎだい] に しよう=する 。|…A bold proposal. Let's put it on the agenda at once.
[tone mid] Haru lies face down on the desk. Mike pats a pile of papers.
haru R dizzy low,low wear=work; mike L happy; + desk 220 176 70
ミケ> それ で 、 次[つぎ] の 会議[かいぎ] は いつ です か 。|So, when's the next meeting?
? 一[いっ]か月[げつ] 後[ご] 、 会議[かいぎ] は どう なりました=なる か 。 | 前[まえ] の 二倍[にばい] に 増[ふ]えた=増える 。 | 半分[はんぶん] に 減[へ]った=減る 。 | 全部[ぜんぶ] なくなった 。
? 部長[ぶちょう] は ハル の 提案[ていあん] を どう しました=する か 。 | また 会議[かいぎ] で 話[はな]し合[あ]う こと に した=する 。 | すぐ に 実行[じっこう] した=する 。 | はっきり 断[ことわ]った=断る 。
~ 〜どころか is "far from". わが社 is how a boss says "our company"; you'd say うちの会社 to a friend.

# m-l-shinise | N2 | 秘伝[ひでん] の たれ | The secret sauce
[shinise mid] An old restaurant, with a split curtain over the kitchen door. The owner, in work clothes and a round cap, keeps one hand on a sauce crock. Haru leans in.
boss 262 proud pat,hip wear=samue hat=wabou; haru 76 happy lean=8; + table 176 190 84; saucecrock 172 154 84
店主> 創業[そうぎょう] 百年[ひゃくねん] 、 たれ の 作[つく]り方[かた] だけ は 、 誰[だれ] に も 教[おし]えた=教える こと が ない 。|A hundred years in business, and we've never told a soul how the sauce is made.
[flash close] Haru takes one bite and the world stops.
haru C! eat down,mouth hold=fork,r
! パアア
ハル> うまい ！ 深[ふか]み=深い が ある と いう か 、 懐[なつ]かしい と いう か …|Delicious! It's got depth, or… it takes me back, or something…
[focus mid] The owner lowers their voice.
boss R smug stop,down wear=samue hat=wabou; haru L puzzled
店主> ここ だけ の 話[はなし] だ が 、 跡継[あとつ]ぎ が いない=いる 。 店[みせ] は 今年[ことし] 限[かぎ]り だ 。|Between you and me, I've no one to take over. We're closing at the end of the year.
[tone mid] Haru clenches both fists.
haru C! angry up,up
ハル> そんな 、 もったいない ！ 誰[だれ] か に 伝[つた]える べき です よ 。|But that would be such a waste! You have to pass it on to somebody.
[shinise mid] The owner brings out an old notebook, yellow with age.
boss R sad hold,down hold=book,l,90 wear=samue hat=wabou; haru L shock
店主> 実[じつ] は な 、 書[か]いて=書く は ある ん だ 。 ただ 、 見[み]せる の が 恥[は]ずかしくて=恥ずかしい な 。|The truth is, it's written down. I'm just embarrassed to show it.
[focus close] Haru reads the page. Their expression changes.
haru C! puzzled hold,down hold=book,l,64
ハル> しょうゆ 、 砂糖[さとう] 、 みりん=:a sweet seasoning for cooking … あと は 、「 適当[てきとう] 」 ？|Soy sauce, sugar, mirin… and the rest is "whatever feels right"?
[shock mid] The owner turns away, red-faced.
boss R sweat back,head wear=samue hat=wabou; haru L dizzy
! ギクッ
店主> 先代[せんだい] も 、 その 前[まえ] も 、 ずっと 勘[かん] で やって=やる きた ん だ 。|My father, and his father, always did it by feel.
[flash mid] A month later. Haru writes notes beside the owner, who ladles sauce from the crock. Mike tastes.
boss 286 happy pat,down wear=samue hat=wabou; haru 124 happy down,hold hold=paper,r,54; mike 40 cream; + table 220 190 70; saucecrock 218 156 80
! ペロッ
ミケ> あと 少[すこ]し 甘[あま]く=甘い 。… はい 、 その 「 適当[てきとう] 」 です 。|A little sweeter… There. That's the "whatever feels right".
? 店主[てんしゅ] が たれ の 作[つく]り方[かた] を 見[み]せたがらなかった の は なぜ です か 。 | 分量[ぶんりょう] が 勘[かん] に 頼[たよ]った=頼る もの だった から 。 | 他[ほか] の 店[みせ] に 売[う]って=売る しまった から 。 | ノート を なくして しまった から 。
? 店[みせ] は どんな 問題[もんだい] を 抱[かか]えて=抱える いました=いる か 。 | 跡[あと] を 継[つ]ぐ 人[ひと] が いない=いる 。 | 客[きゃく] が 減[へ]って=減る いる 。 | 味[あじ] が 変[か]わって=変わる しまった 。
? 最後[さいご] の 場面[ばめん] で 、 みんな は 何[なに] を して います=いる か 。 | 「 適当[てきとう] 」 の 味[あじ] を 記録[きろく] して いる 。 | 新[あたら]しい 店[みせ] を 探[さが]して=探す いる 。 | たれ を 捨[す]てて=捨てる いる 。
~ 適当 can mean "just right" or "slapdash", and here it's both. ここだけの話 opens a secret, and usually spreads one.

# m-l-nessie | N2 | 幻[まぼろし] の 最終電車[さいしゅうでんしゃ] | The phantom last train
[office mid] The boss points at Haru, eyes gleaming.
boss R smug point,down; haru L sweat wear=work
部長> 終電[しゅうでん] の 後[あと] に 、 もう 一本[いっぽん] 走[はし]る と いう 噂[うわさ] だ 。 取材[しゅざい] して こい 。|Rumor has it that one more train runs after the last one. Go and look into it.
[night wide] Midnight. Haru and Mike wait on a dark platform with a camera.
haru R sweat hold,hold hold=camera,c,40; mike L sleepy
! シーン
ハル> 幽霊[ゆうれい] 電車[でんしゃ] なんて 、 ある わけ が ない よ 。|There's no such thing as a ghost train.
[tone mid] The stationmaster appears behind them in the dark.
clerk R smug wear=uniform hat=rail; haru L shock
! ビクッ
駅長> お客[きゃく]様[さま] 、 本日[ほんじつ] の 営業[えいぎょう] は 終了[しゅうりょう] いたしました=いたす 。|We're closed for the day.
[night mid] The stationmaster lowers their voice. Haru leans in despite themselves.
clerk R puzzled stop,down wear=uniform hat=rail; haru L sweat
ハル> あの 、 噂[うわさ] の 電車[でんしゃ] って …|Um, about that train people talk about…
駅長> … 見[み]ない=見る ほう が 、 身[み] の ため です よ 。|…You'd be better off not seeing it.
[shock mid] A light appears in the dark. Haru clings to Mike.
haru R shock hold,hold; mike L shock up-r; + flash 170 30 160
! ビュー
ハル> き 、 来[き]た=来る ！|I-it's here!
[night wide] A dark train glides in. Nobody is in the windows.
haru 285 shock cheek,cheek; + train 120 140 100 back
! ガタガタ
ハル> 誰[だれ] も 乗[の]って=乗る いない=いる の に 、 動[うご]いて=動く いる …|It's moving, and there's nobody on board…
[focus close] The camera shakes in Haru's hands.
haru C! sweat cam,cam hold=camera,c,46
! ドキドキ
ハル> 撮[と]る ん だ … 仕事[しごと] なん だ から …|Take the picture… It's your job…
[flash mid] The door opens. A worker in a helmet and a reflective vest looks out, holding a hand lamp and a long hammer.
attendant R happy hold,hold hold=worklamp,l;testhammer,r wear=hivis hat=hardhat; haru L dizzy
! プシュー
作業員> あれ 、 まだ いらした ん です か 。 線路[せんろ] の 点検[てんけん] です よ 。|Oh, still here? We're just checking the track.
[office mid] The next day, the boss reads the report in silence.
boss R puzzled hold,down hold=paper,l,60; haru L proud wear=work
部長> 「 幽霊[ゆうれい] の 正体[しょうたい] は 、 夜[よる] も 働[はたら]く 人[ひと]たち だった 」 か 。 悪[わる]く=悪い ない 。|"The ghosts turned out to be people who work through the night." Not bad.
[nightroom mid] Haru looks at the photo. In one window sits a passenger in an old uniform, waving.
haru R shock hold,down hold=photoghost,l,78; mike 62 smug
! ガーン
ハル> ちょっと 待[ま]って=待つ 。 この 人[ひと] は … 誰[だれ] ？|Wait a second. Who's… this?
ミケ> 知[し]らない ほう が 、 身[み] の ため です 。|You're better off not knowing.
? 最終電車[さいしゅうでんしゃ] の 後[あと] の 電車[でんしゃ] は 、 何[なん] の ため の もの でした か 。 | 線路[せんろ] を 点検[てんけん] する ため 。 | 客[きゃく] を 家[いえ] に 送[おく]る ため 。 | 映画[えいが] を 撮[と]る ため 。
? ハル の 記事[きじ] は 、 何[なに] を 伝[つた]えて=伝える います=いる か 。 | 夜中[よなか] に 働[はたら]く 人[ひと] の 存在[そんざい] 。 | 駅[えき] が 危険[きけん] な こと 。 | 終電[しゅうでん] を 遅[おそ]く=遅い する 計画[けいかく] 。
? 最後[さいご] に ハル は なぜ 驚[おどろ]きました=驚く か 。 | 写真[しゃしん] に 見知[みし]らぬ 人[ひと] が 写[うつ]って=写る いた=いる から 。 | 写真[しゃしん] が 消[き]えて=消える いた=いる から 。 | ミケ が 電車[でんしゃ] に 乗[の]って=乗る いた=いる から 。
~ 〜わけがない is "there's no way that". 身のため is "for your own good", and always a little threatening.

# m-l-gyokan | N1 | 行間[ぎょうかん] を 読[よ]む | I'll come if I can
[cafe mid] Mei reads a message aloud. Haru listens with a smile.
mei R smug hold,down hold=phone,l; haru L happy; + table 170 190 60
メイ> 「 行[い]けたら=行く 行[い]く 」 だって 。|"I'll come if I can," it says.
ハル> よかった=いい 、 来[き]て=来る くれる ん だ 。|Oh good, they're coming.
[cafe mid] Mei raises a hand and explains. Haru is taken aback.
mei R smug up,down; haru L shock; + table 170 190 60
メイ> 来[く]る 気[き] が あれば=ある 、 「 行[い]く 」 と 言[い]う まで の こと よ 。|Anyone who means to come just says, "I'll be there."
[tone mid] Mei puts a hand on Haru's shoulder, with a small, pitying smile.
haru 110 puzzled; mei 216 gentle out,down
! シーン
メイ> その 素直[すなお]さ 、 どうか いつまで も 失[うしな]わず に いて=いる ね 。|Please never lose that innocence of yours.
? 「 行[い]けたら=行く 行[い]く 」 を 、 メイ は どう 受[う]け取[と]って=受け取る います=いる か 。 | 来[く]る 気[き] は ほとんど ない 。 | 予定[よてい] さえ 空[あ]けば=空く 、 必[かなら]ず 来[く]る 。 | 来[き]たい=来る の は 山々[やまやま] だ が 、 都合[つごう] が つかない=つく 。
~ 行けたら行く is famous as a soft no, above all in Kansai. Don't set a place for them. 〜までのことだ: that's all there is to it. Mei's last line is a compliment on the surface only.

# m-l-zange | N1 | 遺憾[いかん] の 意[い] | Deep regret
[flash mid] Haru bows behind a long table with a row of microphones, as at a press conference. Mike sits facing them, the only reporter there.
haru 236 sad lean=24 wear=work; mike 62 smug; + mn1mics 226 188 80
ハル> この 度[たび] は 、 プリン の 件[けん] で お騒[さわ]がせ し 、 誠[まこと] に 遺憾[いかん] に 存[ぞん]じます=存じる 。|I deeply regret the disturbance caused in the matter of the custard pudding.
[shock close] Mike is not satisfied.
mike C! smug
! ジー
ミケ> 「 遺憾[いかん] 」 は 謝罪[しゃざい] に あらず=ある 、 と 申[もう]します=申す 。 召[め]し上[あ]がった=召し上がる の です か 、 召[め]し上[あ]がって=召し上がる いない=いる の です か 。|"Regret," as they say, "is no apology." Did you eat it, or did you not?
? ミケ は 何[なに] を 批判[ひはん] して います=いる か 。 | 責任[せきにん] を 曖昧[あいまい] に する 言[い]い方[かた] 。 | 敬語[けいご] の 使[つか]い方[かた] の 誤[あやま]り 。 | 謝罪[しゃざい] の 言葉[ことば] が 長[なが]すぎる=長い こと 。
~ 遺憾に存じます says something is regrettable without saying whose fault it is. 〜にあらず is the old written form of ではない.

# m-l-ikebana | N1 | 引[ひ]き算[ざん] の 美[び] | The beauty of less
[room mid] An old teacher sits very straight. Haru has filled a pot with every flower there is.
gran R plain; haru L proud hip,down; + flowers 172 160 90
先生> ずいぶん と 、 にぎやか な お花[はな] です こと 。|My, how very lively it is.
ハル> ありがとう ございます ！|Thank you very much!
[tone mid] Mei whispers to Haru.
mei R sweat mouth,down; haru L puzzled
メイ> 今[いま] の は 、 褒[ほ]め言葉[ことば] じゃ ない から ね 。|That wasn't a compliment, you know.
[focus wide] The teacher holds one bare branch beside a low, empty vase on a small table. The flowers lie on the floor. Haru is shocked.
gran 238 plain hold,down hold=mn1branch,l,80; haru 70 shock; + table 158 148 38 back; mn1vase 158 128 78 back; mn1cutflowers 158 184 72
先生> 生[い]ける と は 、 すなわち 削[そ]ぐ こと 。 余白[よはく] あって こそ の 花[はな] で ございます 。|To arrange is to pare away. It is the empty space that makes the flower.
[nightroom mid] Haru, inspired, waves an arm around the room. Mike is alarmed.
haru R proud out,hip; mike L shock
! キリッ
ハル> わかった 。 部屋[へや] も 、 引[ひ]き算[ざん] で いこう 。|I see it now. Let's do the apartment by subtraction, too.
[tone wide] The apartment is completely empty. Haru crouches on the bare floor, smiling. Mike looks sad.
haru 250 happy pose=crouch face=-1; mike 100 sad
! ポツン
ミケ> 余白[よはく] しか ございません が 。|There is nothing here but empty space.
[room wide] A single dandelion stands in a drinking glass on the bare floor of the empty room. Haru, Mike and the teacher look at it.
gran 300 gentle front,front; haru 224 happy; mike 58 happy; + mn1oneflower 138 160 92
box> 後日[ごじつ] 。|Some days later.
先生> … これ は 、 これ は 。 一本[いっぽん] 取[と]られました=取る 。|…Well, well. You've got me there.
? 先生[せんせい] の 「 にぎやか 」 と いう 言葉[ことば] には 、 どんな 意味[いみ] が 込[こ]められて いました=いる か 。 | 花[はな] が 多[おお]すぎる=多い と いう 皮肉[ひにく] 。 | 華[はな]やか な 生[い]け方[かた] へ の 称賛[しょうさん] 。 | 花[はな] の 色[いろ] が 合[あ]って=合う いない=いる と いう 指摘[してき] 。
? 最後[さいご] に 先生[せんせい] は 、 どう 思[おも]った=思う の でしょう か 。 | ハル の 一輪[いちりん]=:a single flower に 感心[かんしん] した=する 。 | 花[はな] を 一本[いっぽん] 取[と]られて=取る 、 困[こま]った=困る 。 | まだ 削[けず]る 余地[よち] が ある と 考[かんが]えた=考える 。
~ 一本取られました comes from martial arts: you've scored a point against me. 〜あってこその is "only because of": no space, no flower.

# m-l-bunkazai | N1 | 残[のこ]す べき か | Worth keeping
[park wide] An old wooden station, with its name on a board over the door. Haru reads a notice beside it. Mike is there too.
haru 304 sad face=-1; mike 36 sad; + mn1oldstation 118 112 96 back; mn1notice 242 146 100 back
ハル> 老朽化[ろうきゅうか] に つき 、 解体[かいたい] … か 。|"Demolition, owing to age"… I see.
[office mid] At the public meeting, the official speaks without looking up.
boss R plain hold,down hold=paper,l,60; haru L puzzled wear=work
担当者> 維持[いじ] する に は 、 年間[ねんかん] 八百万円[はっぴゃくまんえん] を 要[よう] します=する 。 この まま で は 、 修繕[しゅうぜん] は おろか 、 維持[いじ] すら まま なりません=なる 。|Keeping it costs eight million yen a year. As things stand, we can't even maintain it, let alone repair it.
[tone mid] An old woman stands quite still, hands folded and eyes closed. Haru turns to look at her.
gran R solemn front,front; haru L sad wear=work
おばあさん> 出征[しゅっせい]=:leaving for war する 兄[あに] を 見送[みおく]った=見送る の も 、 あの 改札[かいさつ] です 。|That ticket gate is where I saw my brother off to the war.
[tone mid] The official has taken off their glasses, and holds them in one hand, eyes closed.
boss C! solemn stop,down specs=off hold=mn1glasses,l,72
! シーン
担当者> … お気持[きも]ち は 、 痛[いた]い ほど わかります 。 しかし ながら 、 数字[すうじ] は 数字[すうじ] です 。|…I understand how you feel, more than I can say. But figures are figures.
[nightroom mid] Haru works into the night. Papers everywhere.
haru R sweat keys,keys wear=work; mike L happy; + desk 220 178 72; laptop 232 164 64
! カタカタ
ハル> 情[じょう] か 、 数字[すうじ] か 。 二者択一[にしゃたくいつ] と は 限[かぎ]らない はず だ 。|Sentiment or figures. It can't be that we have to pick one.
[flash mid] Haru presents a plan. Everyone leans forward.
haru R proud hold,up hold=paper,l,60 wear=work; boss 110 puzzled; gran 30 happy k=1.2 g=256
ハル> 喫茶店[きっさてん] と して 貸[か]し出[だ]せば 、 維持費[いじひ] を 賄[まかな]える=賄う ばかり か 、 利益[りえき] さえ 見込[みこ]めます=見込む 。|Rent it out as a café and it won't just cover its upkeep, it'll even turn a profit.
[focus close] The official reads, and reads again.
boss C! puzzled hold,chin hold=paper,l,54
担当者> … 甘[あま]い 試算[しさん] だ 。 だが 、 検討[けんとう] に 値[あたい] しない=する と まで は 言[い]えない=言う 。|…These estimates are generous. But I can't go so far as to say they aren't worth a look.
[cafe mid] A year later. The old waiting room is a café. The official is there, in secret, with a cake.
boss R sweat down,hold hold=fork,r; mike L smug; + table 250 190 60; cake 236 168 50
! ギクッ
ミケ> 視察[しさつ] 、 今週[こんしゅう] 三度目[さんどめ] で ございます ね 。|Your third inspection this week, I believe.
? 担当者[たんとうしゃ] が 駅[えき] を 残[のこ]せない=残す と した=する 理由[りゆう] は 何[なん] です か 。 | 維持[いじ] する 費用[ひよう] を 賄[まかな]えない=賄う から 。 | 修繕[しゅうぜん] して も 危険[きけん] が 残[のこ]る から 。 | 住民[じゅうみん] の 思[おも]い=思う が 伝[つた]わって=伝わる いない=いる から 。
? ハル の 案[あん] は 、 どんな 点[てん] で 優[すぐ]れて=優れる いました=いる か 。 | 思[おも]い と 採算[さいさん] を 両立[りょうりつ] させた 点[てん] 。 | 採算[さいさん] より 思[おも]い を 優先[ゆうせん] した=する 点[てん] 。 | 維持費[いじひ] を 今[いま] より 減[へ]らした=減らす 点[てん] 。
? 最後[さいご] の 場面[ばめん] の 「 視察[しさつ] 」 は 、 実際[じっさい] は 何[なん] です か 。 | ケーキ を 食[た]べ=食べる に 来[き]て=来る いる だけ 。 | 建物[たてもの] の 安全[あんぜん] の 確認[かくにん] 。 | 店[みせ] の 採算[さいさん] が 取[と]れて=取れる いる か の 調査[ちょうさ] 。
~ 〜はおろか is "let alone", nearly always with a negative: 修繕はおろか維持すら. 〜ばかりか is "not only". 〜とは限らない is "not necessarily". 検討に値しないとまでは言えない is a double negative, and as near to a yes as some officials get.

# m-l-rakugo | N1 | 夜更[よふ]け の 一席[いっせき] | A tale for a sleepless night
[nightroom mid] Haru can't sleep. Mike sits up straight on a cushion with a folding fan's air.
haru 250 sad; mike L proud; + cushion 92 196 120 back
ハル> どう も 寝[ね]つけない 。 何[なに] か 話[はな]して=話す くれない=くれる ？|I just can't get to sleep. Would you tell me something?
ミケ> では 、 お耳[みみ] 汚[よご]し=汚す に 、 一席[いっせき] 。|Then, poor as my telling is, a tale.
[mn1oldnight mid] Long ago, under a plain night sky: a poor man in a kimono bows before a moneylender, in a kimono too.
haru R sad low,low lean=12 wear=kimono; boss L smug hip,chin wear=kimono specs=off
box> 昔[むかし] 、 ある 男[おとこ] が 、 金貸[かねか]し に 泣[な]きついた 。|Once, a man went in tears to a moneylender.
男> 大晦日[おおみそか] まで に は 、 きっと お返[かえ]し いたします=いたす 。|I swear you'll have it back by New Year's Eve.
[mn1rowhouse wide] New Year's Eve, in a wooden row house. The man crouches inside the closet, under the bedding. The moneylender stands in the doorway, a fist raised.
haru 30 sweat pose=crouch wear=kimono g=184; boss 262 angry up,hip wear=kimono specs=off; + mn1closet 90 112 104 back
! ドスン
金貸し> おい 、 いる の は わかって いる 。 金[かね] を 返[かえ]せ=返す 。|Hey, I know you're in there. Give me my money.
[shock close] The man answers from inside in a silly voice.
haru C! sweat mouth,mouth wear=kimono
男> あいにく 、 留守[るす] で ございます 。|I'm afraid there's no one at home.
[tone mid] The moneylender folds their arms.
boss C! puzzled down,chin wear=kimono specs=off
金貸し> ほう 。 では 、 返事[へんじ] を した=する の は 誰[だれ] だ 。|Oh? Then who was it that answered?
[focus close] A long silence. Then a small voice.
haru C! shock cheek,cheek wear=kimono
! シーン
男> … 猫[ねこ] で ございます 。|…The cat, sir.
[flash mid] The moneylender bursts out laughing in spite of themselves.
boss C! happy belly,head wear=kimono specs=off
金貸し> 猫[ねこ] が 口[くち] を きく か ！ … まあ いい 。 化[ば]け猫[ねこ] から は 取[と]り立[た]てられん 。|Since when do cats talk? …Oh, never mind. I can't collect from a monster cat.
[mn1oldnight mid] Outside, just as the moneylender turns to go, a real cat is sitting there.
boss R puzzled wear=kimono specs=off; mike L happy
ミケ> お待[ま]ち ください 。 先日[せんじつ] 私[わたくし] が お貸[か]し した=する 魚代[さかなだい] は 、 いつ いただけます=いただく ので ？|One moment. And when may I expect the money I lent you for that fish?
[mn1rowhouse wide] The moneylender is in the closet too now, crouching opposite the man. The cat waits at the door.
boss 158 shock pose=crouch face=-1 wear=kimono specs=off g=184; haru 20 shock pose=crouch face=1 wear=kimono g=184; mike 262 happy; + mn1closetopen 90 112 104 back
! ビュン
金貸し> る 、 留守[るす] だ ！|N-no one's at home!
[nightroom mid] Mike bows. Haru is already fast asleep.
mike R proud; haru 90 sleepy pose=bed face=-1 g=188 k=1.1; + futon 110 188 110; zzz 60 120 100
ミケ> お後[あと] が よろしい よう で 。… おや 。|And there my turn must end… Oh.
? 男[おとこ] は 、 取[と]り立[た]て を どう かわそう と しました=する か 。 | 居留守[いるす] を 使[つか]った=使う 。 | 金[かね] を 半分[はんぶん] だけ 返[かえ]した=返す 。 | 飼[か]い猫[ねこ] に 返事[へんじ] を させた=する 。
? 金貸[かねか]し は なぜ 取[と]り立[た]て を やめました=やめる か 。 | 返事[へんじ] の おかしさ=おかしい に 負[ま]けた=負ける から 。 | 本当[ほんとう] に 化[ば]け猫[ねこ] だ と 信[しん]じて=信じる 、 怖[こわ]く=怖い なった=なる から 。 | 男[おとこ] の 貧[まず]しい 暮[く]らし に 同情[どうじょう] した=する から 。
? 話[はなし] の 落[お]ち=落ちる は 何[なん] です か 。 | 金貸[かねか]し に も 借[か]り=借りる が あった こと 。 | 返事[へんじ] を した=する の が 、 本当[ほんとう] に 猫[ねこ] だった こと 。 | 猫[ねこ] が 男[おとこ] の 借金[しゃっきん] を 肩代[かたが]わり した=する こと 。
~ This is told in the manner of rakugo, comic tales performed sitting down. お後がよろしいようで is a traditional closing line: the next act seems to be ready.
`;
