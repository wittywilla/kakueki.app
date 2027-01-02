// Two outings: a karaoke place, and the drugstore and pharmacy. Each game is a side quest with a page of its own.
// Kept apart from the games, because the server reads this list to check what can be saved.
const q = (id, place, title, en, icon, endings, about) => ({ id, place, page: `#/${place}/${id.slice(2)}`, title, en, icon, level: 1, scene: place, endings, about: { ja: about[0], en: about[1] } });
export const OUTINGS = [
  q('k-desk', 'karaoke', '部屋[へや]に 入[はい]るまで', 'A room, please', '室', {
    friends: ['みんなで 出発[しゅっぱつ]', 'All aboard the song room', 'cheer', 'Everyone found the right door. Nobody sang to strangers.'],
    solo: ['ひとり、 満員[まんいん]', 'A full house of one', 'proud', 'No waiting, no requests, and the applause is excellent.'],
    booked: ['予約[よやく]どおり', 'Right on time', 'conductor', 'You called, you came, and the room was waiting.'],
  }, ['受付[うけつけ]から 部屋[へや]まで 、 一人[ひとり]で できますか 。', 'From the front desk to your room: how many, how long, and what to drink.']),
  q('k-remote', 'karaoke', 'リモコンを 使[つか]おう', 'Run the karaoke remote', '操', {
    queue: ['曲[きょく]が 入[はい]りました', 'Songs in the queue', 'happy', 'Every request went in, and everybody got a turn.'],
    captain: ['リモコン 係[がかり]', 'Keeper of the remote', 'proud', 'Not one wrong button. They\'ll hand it to you every time now.'],
    free: ['好[す]きに 押[お]しました', 'Pressed what you liked', 'cheer', 'Nobody was waiting, so you tried all of it.'],
  }, ['友[とも]だちの お願[ねが]いを 聞[き]いて 、 リモコンで 曲[きょく]を 入[い]れます 。', 'Friends call out, and you work the tablet: search, queue, key, echo and more.']),
  q('k-turn', 'karaoke', '次[つぎ]は だれの 番[ばん] ？', 'Your turn, not mine', '順', {
    chorus: ['みんなで 一曲[いっきょく]', 'One song, everybody', 'cheer', 'Nobody could tell who was off key. That\'s the beauty of it.'],
    clap: ['手拍子[てびょうし]の 名人[めいじん]', 'Master of clapping', 'love', 'You didn\'t sing a note, and the room was better with you in it.'],
  }, ['歌[うた]う 人[ひと]も 、 聞[き]く 人[ひと]も 、 楽[たの]しい 部屋[へや]に しましょう 。', 'Turns, requests and videos: keep it fun for singers and listeners alike.']),
  q('k-ten', 'karaoke', 'あと 十分[じゅっぷん]です', 'Ten minutes left', '十', {
    home: ['時間[じかん]ぴったり', 'Out on the dot', 'proud', 'Nothing left behind, and the bill came out even.'],
    extend: ['もう 少[すこ]しだけ', 'Just a little longer', 'happy', 'It\'s never just one more song. Everyone knew that.'],
  }, ['電話[でんわ]が 鳴[な]りました 。 帰[かえ]りますか 、 延長[えんちょう]しますか 。', 'The room phone rings. Stay or go, then pay and split the bill.']),
  q('k-sing', 'karaoke', '歌[うた]って みよう', 'Sing a line or two', '歌', {
    weather: ['おにぎり 予報[よほう]', 'Forecast: rice balls', 'happy', 'Rain or shine, lunch is certain.'],
    frog: ['カエルの 傘[かさ]', 'The frog\'s umbrella', 'love', 'It was for the snail all along.'],
    stairs: ['急[いそ]がない 階段[かいだん]', 'No rush on the stairs', 'cheer', 'The next train is smiling, and so are you.'],
    pudding: ['半分[はんぶん]の プリン', 'Half a pudding', 'proud', 'Half each tastes better than one alone.'],
    noodles: ['のびた そば', 'Noodles gone soft', 'think', 'The egg moon set an hour ago. The story isn\'t finished.'],
    eraser: ['丸[まる]い 消[け]しゴム', 'A round eraser', 'love', 'It\'s smaller now, and it has seen everything.'],
  }, ['オリジナルの 短[みじか]い 歌[うた]です 。 歌[うた]わなくても 大丈夫[だいじょうぶ] 。', 'Short original songs. The words light up as they go. Singing is optional.']),
  q('y-which', 'drugstore', 'どの 店[みせ]へ 行[い]く ？', 'Which door?', '店', {
    doors: ['三[みっ]つの ドア', 'Three doors', 'conductor', 'Shop, pharmacy, clinic: you know which one to knock on.'],
    packed: ['荷物[にもつ]の 確認[かくにん]', 'Checked before packing', 'proud', 'You looked it up before you flew. Customs will be a short chat.'],
  }, ['ドラッグストア 、 薬局[やっきょく] 、 病院[びょういん] 。 何[なに]が 違[ちが]いますか 。', 'Drugstore, pharmacy or clinic: what each one does, and when to call for help.']),
  q('y-shelf', 'drugstore', '棚[たな]で 見[み]つけよう', 'Find it on the shelf', '棚', {
    found: ['全部[ぜんぶ] 見[み]つけた', 'Found everything', 'cheer', 'You read the signs like a local.'],
    helped: ['聞[き]いて よかった', 'Glad you asked', 'happy', 'One question saved you ten minutes of shelves.'],
  }, ['買[か]い物[もの]の メモを 見[み]て 、 棚[たな]から 探[さが]します 。', 'A shopping list, the signs over the aisles, and shelves of everyday things.']),
  q('y-look', 'drugstore', '何[なに]を 探[さが]す ？', 'What to look for', '探', {
    ready: ['旅[たび]の 準備[じゅんび] 完了[かんりょう]', 'Ready for the road', 'proud', 'You know the signs, and you know when to walk past them to a doctor.'],
    pointed: ['少[すこ]しずつ 覚[おぼ]えた', 'Bit by bit', 'happy', 'A few wrong shelves, and now you know what\'s on them.'],
  }, ['頭痛[ずつう]や 水虫[みずむし] 。 旅行中[りょこうちゅう]に 困[こま]った 時[とき]の 言葉[ことば]です 。', 'Headaches, athlete\'s foot, an upset stomach: the signs and ingredient names to look for.']),
  q('y-label', 'drugstore', '箱[はこ]を 読[よ]もう', 'Read the label', '箱', {
    careful: ['最後[さいご]まで 読[よ]んだ', 'Read to the end', 'proud', 'Even the tiny letters. Especially the tiny letters.'],
    asked: ['買[か]う 前[まえ]に 聞[き]く', 'Ask, then buy', 'think', 'The box said to ask somebody, so you did.'],
  }, ['架空[かくう]の 薬[くすり]の 箱[はこ]です 。 いつ 、 どのくらい 飲[の]むか 、 読[よ]んで みましょう 。', 'Made-up medicine for made-up problems. When, how much, and what the warnings say.']),
  q('y-ask', 'drugstore', '薬剤師[やくざいし]に 話[はな]そう', 'Tell the pharmacist', '話', {
    talked: ['ちゃんと 伝[つた]わった', 'You were understood', 'happy', 'You said it, they got it, and nothing was left out.'],
    clinic: ['病院[びょういん]へ どうぞ', 'Off to the clinic', 'think', 'A good pharmacist knows when it isn\'t a job for the shop.'],
  }, ['どんな 症状[しょうじょう]か 伝[つた]えて 、 質問[しつもん]に 答[こた]えます 。', 'Say what\'s wrong, answer the questions, and leave the choosing to them.']),
  q('y-slip', 'drugstore', '処方[しょほう]せんを 出[だ]す', 'With a prescription', '処', {
    generic: ['ジェネリックで', 'Generic, please', 'proud', 'The same active ingredient in a plainer box.'],
    brand: ['いつもの 薬[くすり]で', 'The one you know', 'happy', 'You asked what it would cost first, and then you chose.'],
  }, ['薬局[やっきょく]で 処方[しょほう]せんを 渡[わた]して 、 薬[くすり]を もらいます 。', 'Hand in the slip, fill in the form, wait for your number and hear how to take it.']),
];
export const placeOf = place => OUTINGS.filter(x => x.place === place);
