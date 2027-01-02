// Short exchanges between two people, in sets of three whose answers can't be mixed up. Lessons use them for replies, matching and "where are they?".
// where | first line | English | reply | English. Same markup as the rest of the course.
const T = `
# N5
Out and about|すみません 、 駅[えき] は どこ です か 。|Excuse me, where's the station?|あの 銀行[ぎんこう] の 前[まえ] です 。|It's in front of that bank.
In a restaurant|何[なに] を 飲[の]みます か 。|What would you like to drink?|お茶[ちゃ] を お願[ねが]いします 。|Tea, please.
Meeting someone|お仕事[しごと] は 何[なん] です か 。|What do you do?|学生[がくせい] です 。|I'm a student.
In a shop|これ は いくら です か 。|How much is this?|五百円[ごひゃくえん] です 。|It's 500 yen.
Making plans|何時[なんじ] に 会[あ]います か 。|What time should we meet?|七時[しちじ] に 駅[えき] で 会[あ]いましょう 。|Let's meet at the station at seven.
Talking about family|兄弟[きょうだい] は います か 。|Do you have any brothers or sisters?|はい 、 妹[いもうと] が 一人[ひとり] います 。|Yes, one younger sister.
With your host family|今晩[こんばん] 、 何[なに] を 食[た]べます か 。|What are we having tonight?|カレー を 作[つく]ります 。|I'm making curry.
Talking about work|どうやって 会社[かいしゃ] に 行[い]きます か 。|How do you get to work?|毎日[まいにち] 電車[でんしゃ] で 行[い]きます 。|I go by train every day.
At the doctor's|どう しました か 。|What seems to be the problem?|昨日[きのう] から 頭[あたま] が 痛[いた]い です 。|I've had a headache since yesterday.
In class|宿題[しゅくだい] は もう しました か 。|Have you done your homework yet?|いいえ 、 まだ です 。|No, not yet.
Talking about the weekend|日曜日[にちようび] に 何[なに] を しました か 。|What did you do on Sunday?|友達[ともだち] と 映画[えいが] を 見[み]ました 。|I saw a movie with a friend.
Talking about the weather|外[そと] は 寒[さむ]い です か 。|Is it cold out?|はい 、 雪[ゆき] が 降[ふ]って います 。|Yes, it's snowing.
With your host family|猫[ねこ] は どこ に います か 。|Where's the cat?|椅子[いす] の 下[した] に います 。|Under the chair.
In a restaurant|この 料理[りょうり] は どう です か 。|How's the food?|とても おいしい です 。|It's delicious.
Making plans|一緒[いっしょ] に 行[い]きません か 。|Do you want to come along?|いい です ね 。 行[い]きましょう 。|Sounds good. Let's go.
At a station|この 電車[でんしゃ] は 新宿[しんじゅく] に 行[い]きます か 。|Does this train go to Shinjuku?|いいえ 、 次[つぎ] の 電車[でんしゃ] です 。|No, it's the next one.
In a shop|どの かばん が いい です か 。|Which bag would you like?|あの 赤[あか]い かばん が いい です 。|That red one.
Meeting someone|どこ から 来[き]ました か 。|Where are you from?|カナダ から 来[き]ました 。|I'm from Canada.
# N4
On the phone|今[いま] 、 話[はな]して も いい です か 。|Is now a good time to talk?|すみません 、 今[いま] 電車[でんしゃ] に 乗[の]って います 。|Sorry, I'm on the train right now.
At home|どうして 窓[まど] が 開[あ]いて いる の 。|Why's the window open?|部屋[へや] が 暑[あつ]かった から 。|Because the room was hot.
In a shop|この 靴[くつ] を 履[は]いて みて も いい です か 。|May I try these shoes on?|はい 、 こちら の 椅子[いす] を お使[つか]い ください 。|Of course. Please use this chair.
At work|会議[かいぎ] の 準備[じゅんび] は できました か 。|Is everything ready for the meeting?|はい 、 資料[しりょう] を コピー して おきました 。|Yes, I've already copied the handouts.
Making plans|明日[あした] 雨[あめ] が 降[ふ]ったら どう します か 。|What'll we do if it rains tomorrow?|家[いえ] で 映画[えいが] を 見[み]ましょう 。|Let's watch a movie at home.
At the doctor's|先生[せんせい] 、 この 薬[くすり] は いつ 飲[の]め ば いい です か 。|Doctor, when should I take this medicine?|食事[しょくじ] の 後[あと] に 飲[の]んで ください 。|Take it after meals.
In class|日本[にほん] に 行[い]った こと が あります か 。|Have you ever been to Japan?|いいえ 、 来年[らいねん] 行[い]く つもり です 。|No, but I'm planning to go next year.
Out and about|道[みち] に 迷[まよ]って しまいました 。|I'm lost.|地図[ちず] を 見[み]せて ください 。|Let me see your map.
At home|晩[ばん]ご飯[はん] を 作[つく]りましょう か 。|Should I make dinner?|ありがとう 。 わたし も 手伝[てつだ]う よ 。|Thanks. I'll help, too.
At a station|電車[でんしゃ] が 遅[おく]れて いる そう です 。|Apparently the train's running late.|では 、 バス で 行[い]った ほう が いい です ね 。|Then we'd better take the bus.
With friends|新[あたら]しい 仕事[しごと] は どう ？|How's the new job?|忙[いそが]しい けど 、 楽[たの]しい よ 。|Busy, but fun.
In a restaurant|ご注文[ちゅうもん] は お決[き]まり です か 。|Are you ready to order?|私[わたし] は この ランチ に します 。|I'll have this lunch set.
On the phone|田中[たなか]さん は いらっしゃいます か 。|May I speak to Tanaka-san?|田中[たなか] は 今[いま] 出[で]かけて おります 。|I'm afraid Tanaka is out at the moment.
With friends|漢字[かんじ] が 上手[じょうず] に なった ね 。|Your kanji have really improved.|毎日[まいにち] 書[か]く よう に して いる よ 。|I try to write some every day.
Out and about|ここ で 写真[しゃしん] を 撮[と]って も いい です か 。|Is it OK to take photos here?|いいえ 、 ここ で は 撮[と]れません 。|No, you can't take them here.
# N3
At work|急[きゅう] に 予定[よてい] が 変[か]わった そう です ね 。|I hear the schedule suddenly changed.|ええ 、 その せい で 残業[ざんぎょう] に なりました 。|Yes, and I had to work late because of it.
With friends|最近[さいきん] 、 元気[げんき] が ない ね 。|You've seemed a bit down lately.|心配[しんぱい] して くれて ありがとう 。|Thanks for worrying about me.
In a shop|もう 少[すこ]し 大[おお]きい サイズ は あります か 。|Do you have this in a slightly bigger size?|申[もう]し訳[わけ] ございません が 、 こちら しか ございません 。|I'm sorry, this is the only one we have.
On the phone|予約[よやく] の 時間[じかん] を 変[か]えて いただけます か 。|Could you change the time of my reservation?|かしこまりました 。 何時[なんじ] が よろしい でしょう か 。|Certainly. What time would work for you?
At home|また 傘[かさ] を 忘[わす]れて きた の 。|Did you leave your umbrella behind again?|電車[でんしゃ] に 置[お]いて きて しまった みたい 。|I think I left it on the train.
In class|どう すれ ば 会話[かいわ] が 上手[じょうず] に なります か 。|How can I get better at conversation?|間違[まちが]い を 気[き] に せず に 話[はな]す こと です 。|Speak without worrying about mistakes.
Making plans|週末[しゅうまつ] 、 山[やま] に 登[のぼ]らない ？|Want to climb a mountain this weekend?|行[い]きたい けど 、 体力[たいりょく] に 自信[じしん] が ない な 。|I'd like to, but I'm not sure I'm in good enough shape.
At the doctor's|いつ 頃[ごろ] から 熱[ねつ] が あります か 。|How long have you had a fever?|おととい の 夜[よる] から です 。|Since the night before last.
At work|この 仕事[しごと] は 今日中[きょうじゅう] に 終[お]わり そう です か 。|Do you think this'll be finished today?|半分[はんぶん] しか 終[お]わって いない ので 、 難[むずか]しい です 。|I'm only halfway through, so that'll be hard.
With friends|彼[かれ] 、 約束[やくそく] の 時間[じかん] に なって も 来[こ]ない ね 。|It's past the time we agreed on, and he's still not here.|遅[おく]れる なら 、 連絡[れんらく] して くれれ ば いい のに 。|If he's going to be late, he could at least let us know.
In a restaurant|辛[から]い もの は 大丈夫[だいじょうぶ] です か 。|Are you okay with spicy food?|苦手[にがて] な ので 、 辛[から]く しない で ください 。|I'm not good with it, so please don't make it spicy.
Out and about|この 辺[へん] は 昔[むかし] と ずいぶん 変[か]わりました ね 。|This area's changed a lot, hasn't it?|ええ 、 新[あたら]しい ビル が 増[ふ]えました 。|Yes, there are a lot more new buildings.
# N2
At work|新[あたら]しい 企画[きかく] は 順調[じゅんちょう] に 進[すす]んで います か 。|Is the new project going smoothly?|予算[よさん] の 問題[もんだい] を 除[のぞ]け ば 、 順調[じゅんちょう] です 。|Apart from the budget, yes.
On the phone|ご連絡[れんらく] が 遅[おく]れて 、 申[もう]し訳[わけ] ございません 。|I'm sorry for not getting back to you sooner.|いいえ 、 お忙[いそが]しい 中[なか] ありがとう ございます 。|Not at all. Thank you for making the time.
At home|引[ひ]っ越[こ]し の 準備[じゅんび] 、 進[すす]んで いる ？|How's the packing going?|進[すす]む どころ か 、 まだ 何[なに] も して いない よ 。|Going? I haven't even started.
In an interview|なぜ 前[まえ] の 会社[かいしゃ] を 辞[や]めた の です か 。|Why did you leave your last job?|専門[せんもん] を 生[い]かせる 仕事[しごと] が したかった から です 。|I wanted a job where I could use my expertise.
With neighbors|駅前[えきまえ] に 大[おお]きな スーパー が できる そう です よ 。|I hear a big supermarket's opening by the station.|便利[べんり] に なる 反面[はんめん] 、 小[ちい]さい 店[みせ] が 心配[しんぱい] です 。|It'll be handy, but I worry about the small shops.
At work|明日[あした] まで に 報告書[ほうこくしょ] を 出[だ]せます か 。|Can you hand in the report by tomorrow?|確認[かくにん] が 済[す]み 次第[しだい] 、 お送[おく]りします 。|I'll send it as soon as it's been checked.
In a meeting|この 案[あん] に 反対[はんたい] する 理由[りゆう] は 何[なん] です か 。|Why are you against this proposal?|費用[ひよう] が かかり すぎる から です 。|Because it costs too much.
Making plans|今度[こんど] の 旅行[りょこう] 、 どう する ？|What should we do about the trip?|天気[てんき] 次第[しだい] だ けど 、 海[うみ] に 行[い]きたい な 。|It depends on the weather, but I'd like to go to the beach.
With friends|試験[しけん] 、 だめ だった ん だって ？|I hear the exam didn't go well?|落[お]ち込[こ]んで も 仕方[しかた] が ない から 、 また 頑張[がんば]る よ 。|There's no use moping. I'll just try again.
At the ward office|手続[てつづ]き に は 何[なに] が 必要[ひつよう] です か 。|What do I need for the paperwork?|身分[みぶん] を 証明[しょうめい] できる もの を お持[も]ち ください 。|Please bring something that proves who you are.
At work|田中[たなか]さん に 頼[たの]んで も いい です か 。|Is it all right to ask Tanaka-san?|忙[いそが]し そう だ から 、 やめて おいた ほう が いい です よ 。|They look busy, so I'd avoid it.
In a shop|昨日[きのう] 買[か]った 時計[とけい] が 動[うご]かない ん です が 。|The watch I bought yesterday doesn't work.|すぐ に 新[あたら]しい 品[しな] と お取[と]り替[か]え いたします 。|We'll exchange it for a new one right away.
# N1
In a meeting|この 方針[ほうしん] に ついて 、 ご意見[いけん] を 伺[うかが]えます か 。|Could we have your view on this policy?|趣旨[しゅし] に は 賛成[さんせい] です が 、 根拠[こんきょ] が 不十分[ふじゅうぶん] です 。|I agree with the aim, but the evidence isn't strong enough.
On the phone|先日[せんじつ] の 件[けん] 、 その後[ご] いかが でしょう か 。|Has there been any progress on the matter we discussed?|社内[しゃない] で 検討[けんとう] して おります ので 、 今[いま] しばらく お待[ま]ち ください 。|We're still discussing it internally, so please give us a little longer.
With friends|あの 映画[えいが] 、 評判[ひょうばん] どおり だった ？|Was that movie as good as everyone says?|期待[きたい] して いた だけ に 、 がっかり した よ 。|I'd been looking forward to it, so it was all the more of a letdown.
At work|彼女[かのじょ] に この 役目[やくめ] が 務[つと]まります か 。|Is she up to this role?|彼女[かのじょ] を おいて 、 ほか に 適任[てきにん] は いません 。|There's nobody better suited to it than her.
In an interview|失敗[しっぱい] から 何[なに] を 学[まな]びました か 。|What did you learn from your failures?|準備[じゅんび] なくして 成功[せいこう] は ない と いう こと です 。|That there's no success without preparation.
With neighbors|会長[かいちょう] を 引[ひ]き受[う]けた そう です ね 。|I hear you've agreed to be chair.|頼[たの]まれて 、 断[ことわ]る に 断[ことわ]れません でした 。|They asked me, and there was no way I could turn them down.
Talking about the news|首相[しゅしょう] の 発言[はつげん] が 波紋[はもん] を 呼[よ]んで います ね 。|The prime minister's remark is causing quite a stir.|誤解[ごかい] を 招[まね]き かねない 言[い]い方[かた] でした から ね 。|Well, it was worded in a way that could easily be misunderstood.
At work|先日[せんじつ] の 報告書[ほうこくしょ] に 、 数字[すうじ] の 誤[あやま]り が ありました 。|There were some wrong figures in the report the other day.|ご指摘[してき] を 踏[ふ]まえ 、 早急[さっきゅう] に 見直[みなお]す 所存[しょぞん] です 。|Thank you for pointing that out. We intend to go over it again right away.
At home|部屋[へや] を 片付[かたづ]けた ばかり な のに 。|But I'd only just tidied this room.|片付[かたづ]ける そば から 、 子供[こども] が 散[ち]らかす ね 。|As fast as we tidy, the children make a mess.
With friends|転職[てんしょく] する か どう か 、 まだ 迷[まよ]って いる の 。|Are you still undecided about changing jobs?|悩[なや]んだ 末[すえ] に 、 今[いま] の 会社[かいしゃ] に 残[のこ]る こと に した 。|After a lot of agonizing, I've decided to stay where I am.
In a meeting|予算[よさん] を 増[ふ]やす 余地[よち] は あります か 。|Is there any room to increase the budget?|現状[げんじょう] で は 、 節約[せつやく] を 余儀[よぎ]なく されて います 。|As things stand, we're being forced to cut back.
At a ceremony|本日[ほんじつ] は お忙[いそが]しい 中[なか] 、 ありがとう ございます 。|Thank you for coming today when you're so busy.|お招[まね]き いただき 、 光栄[こうえい] に 存[ぞん]じます 。|I'm honored to have been invited.`;
export const TALKS = (() => { const out = []; let level, n = 0; for (const l of T.trim().split('\n')) { if (l.startsWith('# ')) { level = l.slice(2); n = 0; continue; } const [where, a, aEn, b, bEn] = l.split('|'); out.push({ level, set: level + '-' + Math.floor(n++ / 3), where, a, aEn, b, bEn }); } return out; })();
// Places you can tell from what's said there.
export const PLACES = ['In a restaurant', 'At the doctor\'s', 'In a shop', 'At a station', 'In an interview'];
