// Three manga about ordinary people having a hard time: moving abroad alone, medicine after lunch, and a closed curtain. All original.
// Nobody is fixed by a friend, and nobody's illness is the joke. heart-heads.js gives a gentle heads-up before each one.
export const HEART_MANGA = `
# m-h-genki | N5 | 「 元気[げんき] です 」 | "I'm Fine"
@ cast リナ priya Q Rina
@ cast ソウタ takumi S Sota
@ cast お母[かあ]さん - - Rina's mother
[room mid] Rina sits by a cardboard box in a new room, talking happily on the phone.
priya L happy down,ear hold=phone,r; + box 252 176 120
電話> 日本[にほん] は どう ？|How's Japan?
リナ> 元気[げんき] です ！ 友達[ともだち] も います=いる 。|I'm fine! I even have a friend!
[room mid] The call is over. Beside Rina, on a table, there's one small flower in a pot.
priya 126 plain; + desk 248 190 90; h1flower 248 168 84
! シーン
リナ> トモダチ 、 水[みず] です よ 。|Here's your water, Friend.
[office mid] At work, Sota waves. Rina waves back with a big smile.
priya L happy down,wave wear=work; takumi R happy down,wave wear=work
ソウタ> おはよう ございます 。 リナ さん は 、 いつも 元気[げんき] です ね 。|Good morning. You're always so cheerful, Rina.
リナ> はい 、 元気[げんき] です ！|Yes, I'm fine!
[nightroom mid] At night, Rina sits with their chin in their hand. The flower has drooped.
priya 126 tired down,chin; + desk 258 190 90; h1droop 258 168 84
リナ> トモダチ 、 元気[げんき] が ない です ね 。 … わたし も です 。|You don't look well, Friend. ...Neither do I.
[office mid] The next morning. Sota waves, then looks again. Rina doesn't smile this time.
takumi R plain down,wave wear=work; priya L plain wear=work
ソウタ> おはよう ございます 。 … 今日[きょう] は 、 元気[げんき] が ない です ね 。|Good morning. ...You don't seem yourself today.
リナ> … はい 。 少[すこ]し さびしい です 。|...No, I'm not. I'm a little lonely.
[flash mid] Sota gives a big thumbs-up at once. Rina looks down.
takumi R proud hip,up wear=work; priya L sad wear=work
ソウタ> 大丈夫[だいじょうぶ] です よ ！ すぐ 元気[げんき] に なります=なる ！|It'll be all right! You'll be fine in no time!
リナ> … そう です ね 。|...I suppose so.
[tone mid] Sota stops walking, scratches their head and turns back to Rina.
takumi R sweat head,down wear=work; priya L puzzled wear=work
ソウタ> すみません 。 今[いま] の は 、 よくなかった=いい です 。 リナ さん の 話[はなし] を 、 聞[き]いて=聞く も いい です か 。|Sorry. That wasn't good. May I hear about it?
[park mid] On a bench at lunch, Rina talks. Sota just listens.
priya 96 plain pose=sit wear=work; takumi 238 plain pose=sit face=-1 wear=work; + bench 170 186 190 back
リナ> 昼[ひる] は 大丈夫[だいじょうぶ] です 。 でも 、 夜[よる] は とても 静[しず]か です 。|The days are all right. But the nights are so quiet.
ソウタ> そう です か 。 夜[よる] は 静[しず]か です ね 。|I see. Nights are quiet.
[nightroom mid] On the phone that night, Rina tells the truth. The flower is standing up again.
priya L plain down,ear hold=phone,r; + desk 248 190 90; h1flower 248 168 84
リナ> 今日[きょう] は 、 少[すこ]し さびしい です 。|I'm a little lonely today.
電話> そう 。 ありがとう 。 わたし も 、 少[すこ]し さびしい よ 。|I see. Thank you. I'm a little lonely, too.
[room mid] On Sunday, Sota holds out a second flower in a pot. Rina laughs.
takumi R happy hold,hold hold=h1flower,both; priya L laugh
ソウタ> トモダチ の 友達[ともだち] です 。|A friend for Friend.
[nightroom mid] Night again. Rina sits with the two flowers. It's as quiet as before.
priya 126 plain down,chin; + desk 258 190 90; h1flower 236 169 76; h1flower 284 169 76
リナ> 夜[よる] は 、 まだ 静[しず]か です 。 … でも 、 明日[あした] 、 ソウタ さん と 話[はな]します=話す 。|The nights are still quiet. ...But I'll talk with Sota tomorrow.
? 「 トモダチ 」 は 何[なん] です か 。 | 小[ちい]さい 花[はな] です 。 | 会社[かいしゃ] の 人[ひと] です 。 | リナ の 猫[ねこ] です 。
? ソウタ は 、 どうして 「 すみません 」 と 言[い]いました=言う か 。 | リナ の 話[はなし] を 聞[き]かなかった=聞く から です 。 | 名前[なまえ] が わかりません=わかる から です 。 | リナ が とても 元気[げんき] だ から です 。
~ 元気がないですね is "you don't seem yourself", said by somebody who noticed. 元気ですか isn't an everyday hello in Japan: people ask it after some time apart, or when they really want to know, so an honest answer is fine. And そうですか, said gently and followed by silence, tells somebody you're listening.

# m-h-kusuri | N4 | 昼[ひる] の 薬[くすり] | After Lunch
@ cast ナオ botan V Nao
@ cast ダイ goro R Dai
[cafe mid] Nao and Dai have just finished lunch at a cafe. Nao's phone is ringing.
botan L happy; goro R happy; + table 170 190 110; h1phonering 170 160 90
ナオ> あ 、 時間[じかん] だ 。|Oh, it's time.
ダイ> 何[なん] の ？|Time for what?
[cafe mid] Nao holds a glass of water and a sheet of tablets, as if it were nothing special.
goro L plain; botan R plain hold,hold hold=h2meds,l;glass,r; + table 170 190 110
ナオ> 薬[くすり] 。 不安[ふあん] が 強[つよ]く なる 病気[びょうき] で ね 。 毎日[まいにち] 飲[の]んで=飲む いる ん だ 。|My medicine. I have an illness that makes me very anxious, so I take it every day.
[focus close] Dai opens their mouth, closes it again, and thinks hard.
goro C! sweat chin,down
ダイ> そう か 。 … 何[なに] を 言[い]えば=言う いい の か 、 考[かんが]えて=考える いる 。|I see. ...I'm trying to think of the right thing to say.
[cafe mid] Nao laughs. Dai relaxes.
botan L laugh; goro R happy head,down; + table 170 190 110
ナオ> 「 そう か 」 で いい よ 。|"I see" is fine.
ダイ> そう か 。|I see.
[cafe mid] A waiter puts one pudding on the table. Nao and Dai both stare at it.
goro 60 shock; botan 284 shock; attendant 172 sweat wear=apron; + table 172 186 126; pudding 116 156 120
店員> すみません 、 プリン は 、 これ が 最後[さいご] です 。|I'm sorry, that's our last pudding.
ナオ> … これ は 、 大変[たいへん] だ 。|...Now this is serious.
? ナオ は 、 いつ 薬[くすり] を 飲[の]みます=飲む か 。 | 毎日[まいにち] 、 昼[ひる]ご飯[はん] の 後[あと] です 。 | 友達[ともだち] に 会[あ]う 日[ひ] だけ です 。 | プリン を 食[た]べた=食べる 後[あと] です 。
~ 何の？ asks "what kind of?" or "for what?". 〜ば いい asks for advice: 何を言えばいい, "what should I say?" Often そうか is enough.

# m-h-curtain | N3 | カーテン の 向[む]こう | Behind the Curtain
@ cast アキ emi O Aki
@ cast ソウ hayato H So
@ cast おばあちゃん fumi D Aki's grandma
[street mid] Aki stands in the street, looking at their phone. A guitar leans on the wall beside them.
emi C puzzled down,hold hold=phone,r; + guitar 268 142 120 turn=-82 back
アキ> ソウ が 練習[れんしゅう] に 来[こ]なく=来る なって=なる 、 もう 一[いっ]か月[げつ] だ 。|It's been a month since So stopped coming to practice.
[speed close] Aki types with a big smile.
emi C! happy hold,hold hold=phone,r
アキ> 「 頑張[がんば]って=頑張る ！ みんな 待[ま]って=待つ る よ ！ 」 送信[そうしん] 。|"Hang in there! Everybody's waiting for you!" Send.
[nightroom mid] So is in a dark room with the curtains shut, looking at the phone.
hayato 126 tired down,hold hold=phone,r; + h3shut 266 80 124 back; futon 270 194 84 back
ソウ> … 頑張[がんば]って=頑張る る ん だ けど な 。|...I am trying, though.
[kitchen mid] Aki's grandma listens to them over tea. She walks with a cane.
emi L sad; fumi R plain; + table 170 190 110; tea 170 162 70
アキ> 励[はげ]ました=励ます の に 、 返事[へんじ] が ない ん だ 。|I tried to cheer So up, but there's no reply.
おばあちゃん> 走[はし]って=走る いる 人[ひと] に は 「 頑張[がんば]れ=頑張る 」 。 転[ころ]んで=転ぶ いる 人[ひと] に は 、 まず 「 痛[いた]い ？ 」 だ よ 。|If somebody's running, shout "Go!" If they've fallen over, first ask, "Does it hurt?"
[tone mid] Aki leaves a paper bag outside a door, and writes again.
emi 126 plain down,hold hold=phone,r; + door 274 140 170 back; bag 212 184 70
アキ> 「 返事[へんじ] は いらない=いる よ 。 ゼリー 、 置[お]いて=置く おく ね 。 猫[ねこ] の 絵[え] は 、 おまけ 。 」|"You don't have to answer. I've left you some jello. The picture of a cat is extra."
[room mid] So holds up a sheet of paper and looks at it. The curtains are still shut, with daylight at the edges.
hayato 126 smug hold,hold hold=paper,both; + h3shutday 266 80 124 back
ソウ> … これ 、 猫[ねこ] な の ？|...This is meant to be a cat?
[nightroom mid] Some days later, in Aki's room. So's voice comes from the phone. Aki listens without a word.
emi 150 plain down,ear hold=phone,r
電話> 病院[びょういん] に 行[い]った=行く ん だ 。 うつ病[びょう] だって 。 しばらく 、 休[やす]む 。|I went to see a doctor. They say it's depression. I'm going to rest for a while.
アキ> そっか 。 話[はな]して=話す くれて=くれる 、 ありがとう 。|I see. Thank you for telling me.
[tone mid] So stands by a calendar with a glass of water. Some days on it are marked and some aren't.
hayato 126 plain hold,down hold=glass,l; + h3calendar 266 100 110
ソウ> 薬[くすり] を 飲[の]んで=飲む 、 寝[ね]て=寝る 、 起[お]きて=起きる 。 いい 日[ひ] も 、 だめ な 日[ひ] も ある 。|Take my medicine, sleep, get up. There are good days, and days that are no good.
[park mid] So and Aki sit on a bench in the park, far apart and comfortable.
hayato 90 plain pose=sit; emi 244 happy pose=sit face=-1; + bench 170 186 190 back
ソウ> 今日[きょう] は 、 十分[じゅっぷん] だけ 。|Just ten minutes today.
アキ> 十分[じゅっぷん] も ある の ？ やった 。|A whole ten minutes? Great.
[room mid] Morning. So stands by a window. The curtain is half open.
hayato 128 plain down,reach; + h3curtain 272 94 134 back
ソウ> 全部[ぜんぶ] は 、 まぶしい 。 … 今日[きょう] は 、 半分[はんぶん] で いい 。|All of it's too bright. ...Half is fine for today.
? おばあちゃん は 、 何[なに] を 教[おし]えました=教える か 。 | 励[はげ]ます 前[まえ] に 、 様子[ようす] を 聞[き]く こと です 。 | 転[ころ]んだら=転ぶ 、 すぐ 走[はし]る こと です 。 | 毎日[まいにち] 返事[へんじ] を 書[か]く こと です 。
? 最後[さいご] の ソウ は 、 どんな 様子[ようす] です か 。 | 少[すこ]し ずつ 、 自分[じぶん] の ペース で 過[す]ごして=過ごす います=いる 。 | もう すっかり 治[なお]りました=治る 。 | アキ と けんか を して=する います=いる 。
~ 頑張って is warm to somebody at the start line, and heavy for somebody who's already worn out. 返事はいらないよ takes the pressure off a message. 〜だけ is "only ten minutes". 〜も is "a whole ten minutes": the same ten, seen by a friend.
`;
// What words in these stories mean when the course doesn't teach them.
export const HEART_MANGA_WORDS = {
  リナ: 'Rina, a name', トモダチ: 'Friend: what Rina calls the flower', ソウタ: 'Sota, a name', さびしい: 'lonely', ナオ: 'Nao, a name', ダイ: 'Dai, a name', 強く: 'strongly (from 強い)', アキ: 'Aki, a name', ソウ: 'So, a name', ゼリー: 'jello, a soft fruit dessert in a cup', おまけ: 'a little extra, thrown in', うつ病: 'depression, the illness', やった: 'yay, great', まぶしい: 'too bright, dazzling', ペース: 'pace',
};
