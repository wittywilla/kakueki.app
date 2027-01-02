// The gentle heads-up before each lesson and each heavier story: what it's about, without giving the story away.
// To add one for a manga or an episode: its id, one or two calm sentences in both languages, its title, page and level.
const h = (note, title, en, to, level) => ({ note, ...(title && { title, en, to, level }) });
export const HEADS = {
  'h-feel': h(['うれしい 、 さびしい 、 つかれた 、 などの 気持[きも]ちを 話[はな]します 。', 'This one is about feelings, including being tired, low or lonely.']),
  'h-notok': h(['元気[げんき]では ない 人[ひと]が 、 それを 友達[ともだち]や 家族[かぞく]に 話[はな]します 。', 'Somebody who isn\'t okay tells a friend or relative.']),
  'h-listen': h(['つらい 人[ひと]の 話[はなし]を 聞[き]きます 。 家族[かぞく]を 亡[な]くした 人[ひと]の 話[はなし]も あります 。', 'You\'ll listen to people who are having a hard time. At N2, that includes losing a parent.']),
  'h-words': h(['心[こころ]の 病気[びょうき]に ついて 、 人[ひと]を 傷[きず]つける 言葉[ことば]も 出[で]て きます 。 どうして つらいのか 、 説明[せつめい]します 。', 'This one includes hurtful things people say about mental illness, and explains why they hurt.']),
  'h-tell': h(['体[からだ]や 心[こころ]が つらい 時[とき]に 、 先生[せんせい]や 上司[じょうし]に 話[はな]します 。', 'People who are worn out or unwell talk to a teacher or a boss.']),
  'h-visit': h(['心[こころ]の クリニックへ 行[い]く 話[はなし]です 。', 'This one is about going to a mental health clinic.']),
  'h-form': h(['ストレスチェックの 言葉[ことば]を 練習[れんしゅう]します 。 あなたの ことは 聞[き]きません 。 結果[けっか]も ありません 。', 'Practice the words on a stress check form. It never asks about you, and there are no results.']),
  'm-h-genki': h(['外国[がいこく]で 一人[ひとり]で 暮[く]らす 、 さびしさの 話[はなし]です 。', 'A story about being lonely after moving to another country.'], '「 元気[げんき]です 」', '"I\'m Fine"', '#/manga/m-h-genki', 'N5'),
  'm-h-kusuri': h(['不安[ふあん]の 病気[びょうき]と 、 毎日[まいにち]の 薬[くすり]の 話[はなし]が 、 少[すこ]し 出[で]て きます 。', 'A light story in which somebody mentions their anxiety and takes their daily medicine.'], '昼[ひる]の 薬[くすり]', 'After Lunch', '#/manga/m-h-kusuri', 'N4'),
  'm-h-curtain': h(['うつ病[びょう]で 休[やす]む 人[ひと]と 、 その 友達[ともだち]の 話[はなし]です 。', 'A story about somebody resting with depression, and a friend who wants to help.'], 'カーテンの 向[む]こう', 'Behind the Curtain', '#/manga/m-h-curtain', 'N3'),
  'a-n3-3': h(['大切[たいせつ]な 人[ひと]を 亡[な]くした 人[ひと]が 出[で]て きます 。', 'In this episode, somebody misses a person who has died.'], 'アンコール', 'Encore', '#/anime/a-n3-3', 'N3'),
  'a-heart-1': h(['大切[たいせつ]な 友達[ともだち]を 亡[な]くした 人[ひと]と 、 近所[きんじょ]の 若[わか]い 人[ひと]の 話[はなし]です 。', 'A story about somebody whose dear friend has died, and a young neighbor.'], '少[すこ]し おくれて', 'Half a Beat Late', '#/anime/a-heart-1', 'N4'),
  'a-heart-2': h(['心[こころ]の 不調[ふちょう]で 会社[かいしゃ]を 休[やす]んだ 人[ひと]が 、 仕事[しごと]に 戻[もど]る 日[ひ]の 話[はなし]です 。', 'A story about somebody\'s first day back at work after leave for burnout.'], '紙[かみ]づまり', 'Paper Jam', '#/anime/a-heart-2', 'N2'),
  'a-koko-4': h(['夫[おっと]を 亡[な]くした 人[ひと]が 出[で]て きます 。', 'In this episode, somebody misses her husband, who has died.'], 'よね', 'Yone', '#/anime/a-koko-4', 'N5'),
  'a-n1-8': h(['記憶[きおく]が 薄[うす]れて きた お年寄[としよ]りが 、 友達[ともだち]を 亡[な]くなった 奥[おく]さんと 間違[まちが]えます 。', 'In this episode, an old man who is losing his memory mistakes a friend for his wife, who has died.'], 'たい焼[や]き 三[みっ]つ', 'Three Taiyaki', '#/anime/a-n1-8', 'N1'),
  'a-n1-10': h(['お年寄[としよ]りが 、 昔[むかし] 置[お]いて きて しまった 人[ひと]の ことを 話[はな]します 。', 'In this episode, an old man talks about somebody he left behind long ago.'], '源[げん]さんが 二度[にど] 言[い]った こと', 'What Gen Said Twice', '#/anime/a-n1-10', 'N1'),
  'a-n1-12': h(['記憶[きおく]が 薄[うす]れて きた お年寄[としよ]りが 、 しばらく 行方[ゆくえ]が わからなく なりますが 、 無事[ぶじ]に 見[み]つかります 。', 'In this episode, an old man whose memory is failing goes missing for a while, and is found safe.'], '学校[がっこう]の 鐘[かね]', 'The School Bell', '#/anime/a-n1-12', 'N1'),
  'a-n1-13': h(['五十年前[ごじゅうねんまえ]に 別[わか]れた きりの 人[ひと]の ことと 、 自分[じぶん]を 責[せ]めて きた 気持[きも]ちを 話[はな]します 。', 'In this episode, people talk about somebody they haven\'t seen for fifty years, and about blaming themselves.'], '湖[みずうみ]の ほとりで', 'By the Lake', '#/anime/a-n1-13', 'N1'),
  'a-n3-13': h(['家[いえ]に 帰[かえ]って こなかった 親[おや]を 、 ずっと 待[ま]って いる 人[ひと]が 出[で]て きます 。', 'In this episode, somebody misses a parent who never came home.'], '砂糖[さとう] 二[ふた]つ', 'Two Sugars', '#/anime/a-n3-13', 'N3'),
  'a-koko-7': h(['亡[な]くなった 人[ひと]の 友達[ともだち]が 、 その 人[ひと]の ことを 話[はな]します 。', 'In this episode, a friend talks about somebody who has died.'], 'げん さん の 友達[ともだち]', 'Gen\'s Friend', '#/anime/a-koko-7', 'N5'),
  'a-koko-8': h(['亡[な]くなった 人[ひと]の 声[こえ]を 、 家族[かぞく]が 聞[き]きます 。', 'In this episode, a family hears the voice of somebody who has died.'], 'ここ 、 ここ', 'Here, Here', '#/anime/a-koko-8', 'N5'),
};
