// More N5 manga in plain text. docs/CONTENT.md explains the format. All original.
export const N5 = `
# m-n5-kutsushita | N5 | 右[みぎ] と 左[ひだり] | Odd socks
[room wide] Haru stands by the door, ready to leave, in one white sock and one black sock. Mike looks down at Haru's feet.
haru 236 proud hip,down; mike 96 puzzled; + door 296 73 100 back; sock 226 180 50; sockblack 247 180 50
ハル> きれい な シャツ 、 きれい な 靴下[くつした] ！|Clean shirt, clean socks!
ミケ> 靴下[くつした] … ？|Socks…?
[focus wide] Haru looks down. One sock is white and the other is black.
haru 268 shock cheek,cheek; + sock 70 112 140; sockblack 150 112 140
! ガーン
ハル> 右[みぎ] は 白[しろ] 、 左[ひだり] は 黒[くろ] です 。|The right one's white, and the left one's black.
[room mid] Haru holds up one more sock from the washing basket and sighs. Mike thinks hard.
haru R sad hold,down hold=sock,l; mike L plain; + basket 170 172 136
ハル> 同[おな]じ 靴下[くつした] は 、 ありません か 。|Isn't there one that matches?
ミケ> あります=ある よ 。 ちょっと 待[ま]って=待つ ください 。|There is. Just a moment.
[flash mid] Mike wears the other white sock and the other black sock on their front paws, very pleased. Haru holds their head.
haru R shock head,head; mike L love up hold=sock,l;sockblack,r
ミケ> ここ です 。 とても 暖[あたた]かい です 。|Here they are. They're lovely and warm.
? ハル の 右[みぎ] の 靴下[くつした] は 何色[なにいろ] です か 。 | 白[しろ] です 。 | 黒[くろ] です 。 | 赤[あか] です 。
? 同[おな]じ 靴下[くつした] は 、 どこ に ありました=ある か 。 | ミケ の 手[て] です 。 | 箱[はこ] の 中[なか] です 。 | テーブル の 上[うえ] です 。
~ 右 is right and 左 is left. ありませんか asks politely whether something is there: "isn't there…?"

# m-n5-nankai | N5 | 何階[なんかい] です か | Which floor?
[lift wide] Haru stands by the buttons in a lift. An old woman gets in with a shopping bag.
haru 262 happy down,reach face=-1; gran 110 happy down,down hold=bag,r face=1
ハル> 何階[なんかい] です か 。|Which floor?
おばあさん> 五階[ごかい] 、 お願[ねが]いします 。|Fifth, please.
[lift mid] The doors open again. A boy comes in, holding up a ball.
haru R happy down,reach; kid L happy up,down hold=ball,l face=1
ハル> 何階[なんかい] です か 。|Which floor?
子供> 三階[さんがい] です ！|The third!
[lift wide] Mike steps in and looks up at the buttons, which are far too high.
haru 262 happy down,reach face=-1; mike 120 plain
ハル> 何階[なんかい] です か 。|Which floor?
ミケ> 二階[にかい] 、 お願[ねが]いします 。|Second, please.
[shock close] Haru suddenly looks worried.
haru C! shock cheek,down
! ギクッ
ハル> あれ ？ わたし は 何階[なんかい] です か 。|Huh? Which floor am I?
[liftopen wide] The doors open on the ground floor. Haru hasn't moved. Mike looks back at them.
haru 262 sweat down,head face=-1; mike 130 smug
ミケ> ここ は 一階[いっかい] です よ 。|This is the ground floor.
? おばあさん は 何階[なんかい] へ 行[い]きます=行く か 。 | 五階[ごかい] です 。 | 三階[さんがい] です 。 | 二階[にかい] です 。
? 三階[さんがい] へ 行[い]く の は だれ です か 。 | 子供[こども] です 。 | おばあさん です 。 | ミケ です 。
~ 階 counts floors: 一階, 二階, 三階 (often said さんがい). In Japan the ground floor is 一階, so the first floor up is 二階.

# m-n5-obake | N5 | 夜[よる] の お化[ば]け | The ghost at night
[nightroom wide] Haru sits up in bed in the dark and points. Mike is asleep on the quilt.
haru 84 shock pose=floor point face=1 g=184; mike 214 sleepy pose=curl g=170; + futon 170 186 100
ハル> ミケ 、 あそこ に 何[なに] か います=いる ！|Mike, there's something over there!
[night wide] Outside the window, something white is moving in the wind.
+ washing 36 96 150
! ビュー
ハル> 白[しろ]い です 。 大[おお]きい です 。|It's white. And it's big.
[nightroom mid] Mike hides behind Haru. Haru holds up a mop, shaking.
mike 150 cry; haru 222 sweat hold,hold hold=mop,r face=1
! ガタガタ
ハル> だれ です か ！|Who's there?
ミケ> 名前[なまえ] は 何[なん] です か ！|What's your name?
[night wide] Haru looks outside. It's only a shirt and a sheet on the washing line.
haru 285 puzzled down,chin face=-1; + washing 140 100 100
ハル> … わたし の シャツ です 。|…It's my shirt.
[room mid] Mei, in the morning, laughs until they cry. Haru looks at the floor.
mei R laugh mouth,down; haru L tired down,head
メイ> シャツ に 「 だれ です か 」 と 言[い]いました=言う か 。|You said "Who's there?" to a shirt?
ハル> 名前[なまえ] も 聞[き]きました=聞く 。|We asked its name, too.
? 白[しろ]い もの は 何[なん] でした か 。 | ハル の シャツ です 。 | お化[ば]け です 。 | メイ の 帽子[ぼうし] です 。
? ミケ は 何[なに] を 聞[き]きました=聞く か 。 | 名前[なまえ] です 。 | 時間[じかん] です 。 | 電話番号[でんわばんごう] です 。
~ います is for living things and あります for everything else. Haru says 何かいます because it might be alive.

# m-n5-ramen | N5 | 大[おお]きい の を ください | A big one, please
[cafe mid] Haru comes up to the counter of a ramen shop and raises a hand to order.
clerk R happy; haru L happy down,wave; + counter 268 178 86
店員> いらっしゃいませ 。 大[おお]きい の と 小[ちい]さい の が あります=ある 。|Welcome. We have large and small.
ハル> 大[おお]きい の を ください 。|A large one, please.
[focus wide] The bowl that arrives is as big as a bath.
haru 284 shock up,up; + ramen 120 112 200
! ドスン
店員> はい 、 どうぞ ！|Here you are!
[cafe mid] Haru eats and eats from the enormous bowl.
haru 105 eat down,bite face=1; + table 170 181 136; ramen 225 131 100
! モグモグ
ハル> おいしい です 。 でも … 多[おお]い です 。|It's delicious. But… there's a lot.
[cafe mid] An old man at the next seat has a small bowl of his own, and smiles.
jii R happy; haru 80 dizzy belly,belly; + table 170 181 136; ramen 262 157 48; ramen 168 131 100
おじいさん> 小[ちい]さい の も 、 大[おお]きい です よ 。|The small one's big as well, you know.
ハル> 明日[あした] は 、 小[ちい]さい の を 食[た]べます=食べる 。|I'll have the small one tomorrow.
? ハル は どんな ラーメン を 頼[たの]みました=頼む か 。 | 大[おお]きい の です 。 | 小[ちい]さい の です 。 | 辛[から]い の です 。
? ラーメン は どう でした か 。 | おいしい です が 、 多[おお]い です 。 | まずい です 。 | 少[すく]ない です 。
~ 大きいの means "the big one". の stands in for a noun you both already know. 〜をください is how to order almost anything.

# m-n5-onaka | N5 | どこ が 痛[いた]い です か | Where does it hurt?
[clinic wide] Haru sits facing a doctor, holding their stomach.
boss 236 happy pose=sit wear=coat face=-1; haru 104 sad pose=sit belly,belly face=1; + chair 240 167 42 back; chair 100 167 42 back
医者> どう しました=する か 。|What seems to be the trouble?
ハル> おなか が 痛[いた]い です 。|My stomach hurts.
[clinic mid] The doctor writes it down.
boss R plain hold,hold hold=paper,l;pen,r wear=coat; haru L sad belly,belly
医者> 昨日[きのう] 、 何[なに] を 食[た]べました=食べる か 。|What did you eat yesterday?
ハル> アイス を 食[た]べました=食べる 。|I had ice cream.
[focus close] The doctor's pen stops.
boss C! puzzled down,hold hold=pen,r wear=coat
医者> いくつ 食[た]べました=食べる か 。|How many?
[tone mid] Haru looks away and counts on their fingers: five, and three more.
haru 244 sweat hold,stop face=1; + hand5 54 100 115; hand3 126 100 115
! シーン
ハル> … 八[やっ]つ です 。|…Eight.
[flash mid] The doctor leans in, suddenly very interested.
boss R love down,chin wear=coat lean=8; haru L puzzled
医者> 何[なに] が 一番[いちばん] おいしかった=おいしい です か 。|Which was the tastiest?
ハル> … 先生[せんせい] ？|…Doctor?
? ハル は どこ が 痛[いた]い です か 。 | おなか です 。 | 頭[あたま] です 。 | 足[あし] です 。
? ハル は アイス を いくつ 食[た]べました=食べる か 。 | 八[やっ]つ です 。 | 四[よっ]つ です 。 | 一[ひと]つ です 。
~ To tell a doctor where it hurts, say the place, then が痛いです: 頭が痛いです, 足が痛いです. いくつ asks how many, and the answer uses 一つ, 二つ, 三つ.

# m-n5-yukidaruma | N5 | 寒[さむ]く=寒い ない です か | Aren't you cold?
[snow wide] A small snowman stands alone in the snow. Haru, with a hat in one hand, looks at it kindly.
haru 240 sad down,down hold=hat,l wear=scarf face=-1; + snowman 100 143 85
ハル> 寒[さむ]く=寒い ない です か 。|Aren't you cold?
[snow wide] Haru puts the hat on the snowman.
haru 180 happy reach,down wear=scarf face=-1; + snowman 100 143 85; hat 100 97 46
ハル> 帽子[ぼうし] を どうぞ 。|Here, have my hat.
[snow wide] Haru holds out a hot drink as well. Haru is shivering now.
haru 190 tired out,down hold=tea,l wear=scarf face=-1; + snowman 100 143 85; hat 100 97 46
! ガタガタ
ハル> お茶[ちゃ] も どうぞ 。 熱[あつ]い です よ 。|Have some tea, too. It's hot.
[shock wide] The snowman has melted. Only the hat is left, on a puddle.
haru 240 shock cheek,cheek wear=scarf face=-1; + puddle 100 184 100; hat 100 176 44
! ガーン
ハル> あ … 。|Oh…
[room wide] At home, Haru sits on the sofa wrapped in a blanket, holding a hot drink. Mike looks up at them.
mike 262 puzzled; haru 120 cry pose=sit front,front hold=tea,both wear=blanket face=1; + sofa 128 158 100 back
ミケ> ハル は 寒[さむ]く=寒い ない です か 。|Aren't you cold, Haru?
ハル> 寒[さむ]い です 。 そして 、 寂[さび]しい です 。|I am. And I'm lonely.
? ハル は はじめ に 、 何[なに] を あげました=あげる か 。 | 帽子[ぼうし] です 。 | お茶[ちゃ] です 。 | 傘[かさ] です 。
? どうして 雪[ゆき]だるま は なくなりました か 。 | お茶[ちゃ] が 熱[あつ]かった=熱い から です 。 | 風[かぜ] が 強[つよ]かった=強い から です 。 | ミケ が 食[た]べた=食べる から です 。
~ 寒い becomes 寒くない, "not cold". 寒くないですか asks gently whether someone is cold. どうぞ goes with anything you offer.

# m-n5-basu | N5 | この バス は 駅[えき] へ 行[い]きます=行く か | Does this bus go to the station?
[street wide] Haru runs up to a bus at its stop, waving.
haru 296 sweat pose=run wave,down face=-1; + bus 100 122 100 back
! ダダダ
ハル> すみません 。 この バス は 、 駅[えき] へ 行[い]きます=行く か 。|Excuse me. Does this bus go to the station?
[street mid] The driver, in a cap, leans out of the bus window and holds up a hand kindly.
clerk 250 happy stop,down g=250; haru 70 sad; + buswin 236 100 100
運転手> いいえ 、 行[い]きません=行く 。|No, it doesn't.
ハル> では 、 どの バス です か 。|Which bus is it, then?
[street mid] The driver waves a hand back the way Haru came.
clerk 258 happy wave,down g=250; haru 70 puzzled down,chin; + buswin 236 100 100
運転手> バス で は ありません 。 後[うし]ろ を 見[み]て=見る ください 。|It isn't a bus. Look behind you.
[gate mid] Haru turns round. The station is right there.
haru C shock cheek,cheek
! ガーン
ハル> … 駅[えき] です 。|…It's the station.
[gate wide] Mike comes out of the station with a bag, and waves.
mike 236 happy up-l; haru 96 sweat head,down face=1; + bag 270 167 80
ミケ> あ 、 ハル 。 早[はや]い です ね 。|Oh, Haru. You're early.
ハル> ええ 、 まあ … 。|Well, yes…
? バス は 駅[えき] へ 行[い]きます=行く か 。 | いいえ 、 行[い]きません=行く 。 | はい 、 行[い]きます=行く 。 | はい 、 十時[じゅうじ] に 行[い]きます=行く 。
? 駅[えき] は どこ に ありました=ある か 。 | ハル の 後[うし]ろ です 。 | バス の 中[なか] です 。 | とても 遠[とお]い 所[ところ] です 。
~ この〜は…へ行きますか is the question to ask before you get on anything. You say this to the driver, so start with すみません.

# m-n5-robotto | N5 | 新[あたら]しい 友達[ともだち] | A new friend
[room wide] Mei crouches and puts a round robot cleaner on the floor. Mike stares at it.
mei 262 happy pose=crouch face=-1; mike 80 shock; + roomba 196 181 100
メイ> これ は ロボット です 。 部屋[へや] を きれい に します=する 。|This is a robot. It cleans the room.
[room mid] The robot moves towards Mike. Mike's fur stands on end.
mike 105 angry; + roomba 236 167 120
! ガタガタ
ミケ> 来[こ]ないで=来る ください ！|Please don't come any closer!
[speed wide] Mike runs. The robot follows.
mike 240 sweat pose=jump; + roomba 90 181 100
! ビュン
ミケ> メイ 、 助[たす]けて=助ける ください ！|Mei, help me!
[tone mid] The robot stops in front of Mike. It's stuck on a sock.
mike 92 puzzled; + sock 262 158 57; roomba 226 167 120
! シーン
ミケ> … どう しました=する か 。|…What's the matter?
[room wide] Mike takes the sock away. The robot moves again.
mike 110 proud up-r hold=sock,r; + roomba 240 181 100
ミケ> もう 大丈夫[だいじょうぶ] です よ 。|You're all right now.
[flash wide] Mei comes home. Mike is riding round the room on top of the robot.
mei 276 laugh mouth,down face=-1; mike 110 love g=170; + door 296 73 100 back; roomba 110 178 130
! グルグル
ミケ> 友達[ともだち] です 。 一緒[いっしょ]に 掃除[そうじ] を して います=いる 。|This is my friend. We're cleaning together.
? ロボット は 何[なに] を します=する か 。 | 掃除[そうじ] です 。 | 料理[りょうり] です 。 | 買[か]い物[もの] です 。
? ロボット は どうして 止[と]まりました=止まる か 。 | 靴下[くつした] が ありました=ある から 。 | ミケ が 怒[おこ]りました=怒る から 。 | メイ が 帰[かえ]りました=帰る から 。
~ 〜ないでください asks someone not to do something: 来ないでください, 食べないでください. Mike says it very politely for someone so frightened.

# m-n5-tenki | N5 | 今日[きょう] の 天気[てんき] | Today's weather
[room wide] Haru sits on the sofa, watching the weather on television.
haru 244 happy pose=sit face=-1; + sofa 236 158 100 back; tv 70 140 100
アナウンス> 今日[きょう] は 、 いい 天気[てんき] です 。|It will be a fine day.
ハル> では 、 洗濯[せんたく] を します=する 。|I'll do the washing, then.
[window mid] Mike sits by the window and washes behind one ear.
mike C happy up-r
ミケ> 雨[あめ] が 降[ふ]ります よ 。|It's going to rain.
[room mid] Haru laughs and carries out a basket of washing.
haru R laugh hold,hold hold=basket,both; mike L plain
ハル> テレビ は 、 いい 天気[てんき] と 言[い]いました=言う よ 。|The television said it'd be fine.
[rain wide] The rain pours down. Haru runs to bring in the washing.
haru 262 cry pose=run face=-1; + washing 120 100 100 back
! ザーザー
ハル> 雨[あめ] です ！|It's raining!
[room mid] Haru stands there, dripping. Mike doesn't even look round.
haru R tired; mike L smug; + drips 248 100 100
ハル> ミケ 、 明日[あした] の 天気[てんき] は どう です か 。|Mike, what will tomorrow's weather be like?
ミケ> 魚[さかな] を ください 。|A fish first, please.
? テレビ は 何[なん] と 言[い]いました=言う か 。 | いい 天気[てんき] です 。 | 雨[あめ] です 。 | 雪[ゆき] です 。
? ミケ は 何[なに] が ほしい です か 。 | 魚[さかな] です 。 | テレビ です 。 | 傘[かさ] です 。
~ There's an old saying that when a cat washes its face, it will rain. 〜と言いました reports what someone said.

# m-n5-kotatsu | N5 | 出[で]たく ない です | I don't want to get out
[room wide] Haru and Mike sit at a kotatsu, a low table with a warm quilt. There's a bowl of mandarins on it.
haru 268 happy pose=seiza face=-1; mike 84 love pose=loaf; + kotatsu 175 160 100; mikan 175 138 40
! ポカポカ
ハル> 暖[あたた]かい です ね 。|It's so warm.
ミケ> 暖[あたた]かい です 。|It is.
[focus wide] The mandarin bowl on the table is empty.
+ kotatsu 170 150 170; bowl 170 104 110
ミケ> 果物[くだもの] が もう ありません 。|There's no fruit left.
ハル> 台所[だいどころ] に あります=ある よ 。|There's some in the kitchen.
[tone wide] Nobody moves.
mike 262 plain pose=loaf; haru 80 plain pose=seiza face=1; + kotatsu 170 160 100; bowl 170 141 40
! シーン
ミケ> ハル が 行[い]きます=行く か 。|Are you going, Haru?
ハル> 出[で]たく ない です 。|I don't want to get out.
[flash wide] Haru stretches an arm towards the kitchen door without getting out of the kotatsu. Mike cheers.
mike 232 happy up; haru 90 sweat down,out g=226; + door 304 73 100 back; kotatsu 126 172 108
ミケ> がんばって ください 。|You can do it.
[room wide] Mei stands in the doorway with a bowl of mandarins. Haru and Mike both hold up their hands.
mei 292 puzzled front,down hold=mikan,l; mike 222 happy up; haru 90 happy up,up g=226; + door 296 73 100 back; kotatsu 126 172 108
メイ> 二人[ふたり] は 、 何時[なんじ] から ここ に います=いる か 。|How long have you two been here?
ハル> 昨日[きのう] から です 。|Since yesterday.
? 果物[くだもの] は どこ に あります=ある か 。 | 台所[だいどころ] です 。 | テーブル の 上[うえ] です 。 | 庭[にわ] です 。
? ハル は どうして 行[い]きません=行く か 。 | 出[で]たく ない から です 。 | 果物[くだもの] が 嫌[きら]い だ から です 。 | 忙[いそが]しい から です 。
~ 〜たい says what you want to do, and 〜たくない what you don't: 出たい, 出たくない. Use it about yourself.

# m-n5-denwa | N5 | もしもし | Hello?
[room wide] The telephone rings. Haru is singing in the bath, so Mike answers.
mike 262 proud up-l hold=phone,l; haru 84 happy pose=floor face=1 g=182; + bathtub 90 160 100; puff 84 40 70 back
! プルルル
ミケ> もしもし 。 ミケ です 。|Hello. Mike speaking.
[tone mid] An old woman is on the other end.
gran R happy down,ear hold=phone,r
おばあさん> ハル は いますか 。|Is Haru there?
[focus close] Mike thinks carefully about how to say it.
mike C! plain up-l hold=phone,l
ミケ> います=いる 。 でも 、 今[いま] 、 服[ふく] が ありません 。|Yes. But they have no clothes at the moment.
[shock close] The old woman is horrified.
gran C! shock cheek,ear hold=phone,r
! ガーン
おばあさん> 服[ふく] が ない ？|No clothes?
[flash wide] The next day, a delivery driver brings a huge box of clothes. Haru has no idea why.
clerk 282 happy out,down face=-1; haru 70 puzzled down,chin face=1; + box 176 139 165
店員> おばあさん から です 。 シャツ が 二十枚[にじゅうまい] あります=ある 。|It's from your grandmother. There are twenty shirts.
ハル> どうして … ？|Why…?
? 電話[でんわ] の とき 、 ハル は どこ に いました=いる か 。 | お風呂[ふろ] です 。 | 学校[がっこう] です 。 | 店[みせ] です 。
? 箱[はこ] の 中[なか] に 、 何[なに] が あります=ある か 。 | シャツ です 。 | 靴[くつ] です 。 | 本[ほん] です 。
~ もしもし is hello on the phone only. To say someone is busy, 今、ちょっと… is enough. 枚 counts flat things, and shirts are flat.

# m-n5-jitensha | N5 | 上手[じょうず] です ね | You're very good
[park wide] Ken has brought a bicycle. Haru claps.
ken 262 proud hip,down face=-1; haru 70 happy pray,pray face=1; + bike 180 152 100
ケン> 自転車[じてんしゃ] は 好[す]き です か 。|Do you like cycling?
ハル> 好[す]き です 。 でも 、 上手[じょうず] で は ありません 。|I do. But I'm not good at it.
[park wide] Haru wobbles along on the bicycle. Ken runs behind.
haru 225 sweat pose=ride face=1; ken 80 happy pose=run face=1; + bike 225 152 100
! ガタガタ
ケン> 大丈夫[だいじょうぶ] です 。 上手[じょうず] です よ ！|You're fine. You're doing well!
[speed wide] Haru goes faster and faster, smiling now.
haru 170 laugh pose=ride face=1; + bike 170 152 100
ハル> ケン さん 、 見[み]て=見る ください ！|Ken, look at me!
[park wide] An old man passes Haru, riding with no hands and drinking tea.
jii 105 happy pose=ride back,out hold=tea,r face=1; haru 262 shock pose=ride face=1; + bike 105 152 100; bike 262 152 100
! ビュン
おじいさん> こんにちは 。 いい 天気[てんき] です ね 。|Hello. Lovely weather.
[park wide] Haru stops and Ken catches up. They watch the old man ride off into the distance, still drinking his tea.
haru 158 plain pose=ride face=1; ken 48 plain pose=walk face=1; jii 250 happy pose=ride back,out hold=tea,r face=1 k=.4 g=146; + bike 158 152 100; bike 250 132 36 back
! シーン
ハル> … とても 上手[じょうず] です ね 。|…He's very good.
ケン> ええ 。 とても 。|Yes. Very.
? ハル は 自転車[じてんしゃ] が 好[す]き です か 。 | はい 、 好[す]き です 。 | いいえ 、 嫌[きら]い です 。 | いいえ 、 好[す]き で は ありません 。
? 一番[いちばん] 上手[じょうず] な 人[ひと] は だれ です か 。 | おじいさん です 。 | ハル です 。 | ケン です 。
~ 好き and 上手 take が, not を: 自転車が好きです. Say 上手 about other people. About yourself, it sounds like boasting.

# m-n5-kazoku | N5 | この 人[ひと] は だれ です か | Who's this?
[room wide] An old woman, sitting on the sofa, shows Haru a photograph.
gran 236 happy pose=sit hold,down hold=oldphoto,l face=-1; haru 96 happy face=1 lean=8; + sofa 228 158 100 back
おばあさん> わたし の 家族[かぞく] です 。|This is my family.
ハル> きれい な 人[ひと] です ね 。 だれ です か 。|What a beautiful person. Who is it?
[tone close] The old woman smiles.
gran C! happy
おばあさん> わたし です 。 二十歳[はたち] でした 。|That's me. I was twenty.
[room mid] Haru points at the photograph again.
haru 256 happy point,down; gran 84 happy down,hold hold=oldphoto,r,36
ハル> この 人[ひと] は 、 お兄[にい]さん です か 。|Is this your older brother?
おばあさん> いいえ 、 わたし の 父[ちち] です 。|No, that's my father.
[focus mid] Haru stares at the old photograph. There's a cat in the corner.
haru R puzzled down,chin; + oldphoto 100 105 100
! ジー
ハル> この 猫[ねこ] は … ？|And this cat…?
[flash mid] The cat in the photograph looks exactly like Mike. Mike looks the other way.
haru 260 shock hold,down hold=oldphoto,l,42; mike 58 sweat
! ギクッ
ミケ> … いい 写真[しゃしん] です ね 。|…It's a nice photograph.
? 写真[しゃしん] の きれい な 人[ひと] は だれ です か 。 | おばあさん です 。 | メイ です 。 | お姉[ねえ]さん です 。
? 写真[しゃしん] に 、 何[なに] が いました=いる か 。 | 猫[ねこ] です 。 | 犬[いぬ] です 。 | 鳥[とり] です 。
~ For your own family, say 父, 母, 兄 and 姉. For someone else's, say お父さん, お母さん, お兄さん and お姉さん.

# m-n5-eigo | N5 | 手紙[てがみ] を 書[か]きます=書く | Writing a letter
[room wide] Mike sits at the table with a pen and a sheet of paper. Haru looks on.
haru 296 happy face=-1; mike 118 proud up-r hold=pen,r g=166; + chair 112 167 42 back; table 160 150 100; paper 176 133 36
ハル> だれ に 書[か]いて=書く います=いる か 。|Who are you writing to?
ミケ> 魚屋[さかなや] さん です 。|The fishmonger.
[focus mid] Mike writes with great care.
mike 100 happy up-r hold=pen,r; + paper 236 105 170
ミケ> 「 魚屋[さかなや] さん へ 。 いつも ありがとう ございます 。 」|"Dear Fishmonger, thank you, as always."
[room mid] Mike holds up the letter. Haru reads it and is moved.
haru R love pray,pray; mike L proud up-l hold=paper,l
ハル> いい 手紙[てがみ] です ね 。|What a lovely letter.
ミケ> まだ 終[お]わりません=終わる 。|It isn't finished yet.
[focus close] Mike writes the rest.
mike C! smug
ミケ> 「 明日[あした] 、 大[おお]きい 魚[さかな] を 三匹[さんびき] ください 。 お金[かね] は ハル です 。 」|"Tomorrow, three big fish, please. Haru will pay."
[shock mid] Haru grabs for the letter. Mike has already put it in an envelope.
haru R shock reach,down; mike L smug up-l hold=letter,l
! ガーン
ハル> 待[ま]って=待つ ください ！|Wait, please!
? ミケ は だれ に 手紙[てがみ] を 書[か]きました=書く か 。 | 魚屋[さかなや] さん です 。 | 先生[せんせい] です 。 | ハル です 。
? ミケ は 魚[さかな] を 何匹[なんびき] 頼[たの]みました=頼む か 。 | 三匹[さんびき] です 。 | 二匹[にひき] です 。 | 一匹[いっぴき] です 。
~ A letter starts with the person's name and へ. 匹 counts small animals and fish: 一匹, 二匹, 三匹. The sound changes each time.
`;
