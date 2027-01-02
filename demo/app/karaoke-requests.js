// What friends ask for at the karaoke tablet, by level. `start` is the machine as it is when they ask, and `want` is checked by met() in karaoke-remote.js.
import { j, loose } from './outing-talk.js';
const r = (who, ja, en, tipJa, tipEn, want, start = {}, more = {}) => ({ who, ja: loose(ja), en, tip: [j(tipJa), tipEn], want, start, ...more });
const at = (id, who, more) => ({ id, who, key: 0, tempo: 0, ...more }), T = '「曲名[きょくめい]」で 最初[さいしょ]の 文字[もじ]を 入[い]れます。', E = 'Under Title, type the first few letters.';
const SOUND = '「音[おと]の 設定[せってい]」を 開[ひら]きます。', SOUNDEN = 'Open Sound at the top of the tablet.', QUEUE = '「予約[よやく] 一覧[いちらん]」を 開[ひら]きます。', QUEUEEN = 'Open Queue at the top of the tablet.';
export const REQUESTS = {
  NEW: [
    r('ミケ', '英語[えいご]の 画面[がめん]も あります。', 'There\'s an English screen too. Try switching to it. You can switch back at any time.', '右上[みぎうえ]の ボタンです。', 'It\'s the button at the top right.', { lang: 'en' }, {}, { lang: true }),
    r('ハル', '「傘[かさ]を さす カエル」、お願[ねが]いします。', 'The Frog with an Umbrella, please.', T + 'か、さ。', E + ' か, then さ.', { has: ['frog'] }),
    r('メイ', '「おにぎり 二号[にごう]」、お願[ねが]いします。', 'Rice Ball Number Two, please.', T + 'お、に。', E + ' お, then に.', { has: ['onigiri'] }, { playing: at('frog', 'ハル') }),
    r('ハル', '音[おと]が 大[おお]きいです。', 'The music is loud.', SOUND + '音楽[おんがく]の 音量[おんりょう]を 下[さ]げます。', SOUNDEN + ' Turn the music down.', { music: [0, 5] }, { playing: at('frog', 'ハル'), sound: { music: 9, mic: 6, echo: 4 } }),
  ],
  N5: [
    r('ハル', '「終電[しゅうでん]の プリン」を 入[い]れて ください。', 'Please put in The Last-Train Pudding.', T + 'し、ゆ、う。', E + ' Small kana don\'t matter, so し, ゆ, う is fine.', { has: ['pudding'] }),
    r('メイ', 'わたしは「しずく トリオ」の 歌[うた]が いいです。「くじらの 昼寝[ひるね]」です。', 'I\'d like one by Trio Droplet: The Whale\'s Nap.', '曲名[きょくめい]でも、歌手名[かしゅめい]でも 探[さが]せます。', 'You can look under Title or under Singer.', { has: ['whale'] }, { playing: at('pudding', 'ハル') }),
    r('メイ', 'すみません、キーが 高[たか]いです。二[ふた]つ 下[さ]げて ください。', 'Sorry, the key is too high. Please bring it down two.', SOUND + 'キーの ♭を 二回[にかい] 押[お]します。', SOUNDEN + ' Press ♭ twice next to Key.', { key: -2 }, { playing: at('whale', 'メイ') }),
    r('ハル', '「おにぎり 二号[にごう]」は 歌[うた]いません。取[と]り消[け]して ください。', 'I won\'t sing Rice Ball Number Two. Please cancel it.', QUEUE, QUEUEEN, { gone: 'onigiri', has: ['gate'] }, { playing: at('whale', 'メイ'), queue: [at('onigiri', 'ハル'), at('gate', 'メイ')] }, { mine: ['ハル'] }),
  ],
  N4: [
    r('ケロ', '曲名[きょくめい]を 忘[わす]れました。「メールは 明日[あした] 読[よ]みます」で 始[はじ]まる 歌[うた]です。', 'I forgot the title. It\'s the song that starts "I\'ll read my mail tomorrow".', '「歌[うた]い出[だ]し」で 探[さが]します。', 'Search under First line.', { has: ['holiday'] }),
    r('メイ', 'エコーが 強[つよ]すぎて、よく 聞[き]こえません。少[すこ]し 弱[よわ]く して もらえますか。', 'The echo is so strong I can\'t hear myself. Could you turn it down a bit?', SOUND + 'エコーは 三[さん]か 四[よん]ぐらいで いいです。', SOUNDEN + ' Three or four is plenty of echo.', { echo: [1, 5] }, { playing: at('gate', 'メイ'), sound: { music: 6, mic: 6, echo: 10 } }),
    r('ハル', 'この 歌[うた]は 速[はや]いですね。テンポを 一[ひと]つ 下[さ]げて ください。', 'This one\'s fast, isn\'t it? Take the tempo down one, please.', SOUND + 'テンポの 「−」を 一回[いっかい] 押[お]します。', SOUNDEN + ' Press − once next to Tempo.', { tempo: -1 }, { playing: at('stairs', 'ハル') }),
    r('メイ', 'わたしの 歌[うた]は、ケロさんの 後[あと]に して もらえますか。', 'Could you put my song after Kero\'s?', QUEUE + '▼で 下[した]へ 動[うご]かします。', QUEUEEN + ' ▼ moves a song down.', { order: ['weather', 'ruler'] }, { playing: at('stairs', 'ハル'), queue: [at('ruler', 'メイ'), at('weather', 'ケロ')] }, { mine: ['メイ'] }),
  ],
  N3: [
    r('ハル', 'あの 歌[うた]、何[なん]だっけ。おかわり 楽団[がくだん]の、湯気[ゆげ]が どうとか いう やつ。', 'What was that song? The one by The Second Helpings, something about steam.', '歌手名[かしゅめい]で 探[さが]すと、全部[ぜんぶ] 出[で]て きます。', 'Search by singer and all their songs come up.', { has: ['ramen'] }),
    r('ケロ', 'うーん、低[ひく]くて 声[こえ]が 出[で]ないや。三[みっ]つぐらい 上[あ]げて くれる？', 'Hmm, it\'s too low for me. Could you take it up three or so?', SOUND + 'キーの ♯を 押[お]します。', SOUNDEN + ' Press ♯ next to Key.', { key: 3 }, { playing: at('noodles', 'ケロ') }),
    r('メイ', '採点[さいてん]、切[き]って おいて もらって いい？ 緊張[きんちょう]するから。', 'Could you turn the scoring off? It makes me nervous.', SOUND, SOUNDEN, { score: false }, { playing: at('laundry', 'メイ'), score: true }),
    r('ケロ', 'あ、ぼくの 歌[うた]が 二曲[にきょく] 続[つづ]いて る。メイさんのを 間[あいだ]に 入[い]れて あげて。', 'Oh, I\'ve got two songs in a row. Put Mei\'s in between.', QUEUE + 'メイさんの 歌[うた]を 一[ひと]つ 上[うえ]へ 動[うご]かします。', QUEUEEN + ' Move Mei\'s song up one.', { order: ['shelter', 'gate', 'whale'] }, { playing: at('ramen', 'ハル'), queue: [at('shelter', 'ケロ'), at('whale', 'ケロ'), at('gate', 'メイ')] }, { mine: ['ケロ', 'メイ'] }),
  ],
  N2: [
    r('メイ', '知[し]らない 人[ひと]と 並[なら]んで 雨[あめ]が やむのを 待[ま]つ 歌[うた]、あったよね。短[みじか]い やつ。', 'There was a song about waiting for the rain to stop next to a stranger, wasn\'t there? A short one.', '「雨宿[あまやど]り」から 始[はじ]まる 曲名[きょくめい]です。', 'The title starts with 雨宿り, sheltering from the rain.', { has: ['shelter'] }),
    r('ハル', 'うわ、マイクが キーンって 鳴[な]った！ 音量[おんりょう]、絞[しぼ]って もらえる？', 'Ow, the mic just squealed! Can you turn it down?', SOUND + 'マイクを スピーカーから 離[はな]すのも 大事[だいじ]です。', SOUNDEN + ' Keeping the mic away from the speakers helps too.', { mic: [1, 6] }, { playing: at('gate', 'ハル'), sound: { music: 6, mic: 10, echo: 5 } }),
    r('ケロ', 'ごめん、さっき うっかり 割[わ]り込[こ]んじゃった。ぼくの、最後[さいご]に 回[まわ]して くれる？', 'Sorry, I cut in line by accident just now. Could you move mine to the end?', QUEUE, QUEUEEN, { order: ['laundry', 'ruler', 'weather'] }, { playing: at('gate', 'ハル'), queue: [at('weather', 'ケロ'), at('laundry', 'メイ'), at('ruler', 'ハル')] }, { mine: ['ケロ'] }),
    r('メイ', 'あれ、いつの間[ま]にか 英語[えいご]に なって る。元[もと]に 戻[もど]せる？', 'Huh, it\'s turned into English at some point. Can you change it back?', '右上[みぎうえ]の ボタンです。', 'It\'s the button at the top right.', { lang: 'ja' }, { lang: 'en' }, { lang: true }),
    r('ハル', 'これ、もう 一[ひと]つ 下[さ]げた ほうが 歌[うた]いやすいかも。今[いま]、マイナス 二[に]だよね。', 'It might be easier to sing one lower. It\'s on minus two now, right?', SOUND + 'マイナス 三[さん]に します。', SOUNDEN + ' You want minus three.', { key: -3 }, { playing: at('gate', 'ハル', { key: -2 }) }),
  ],
  N1: [
    r('ケロ', '使[つか]うほどに 角[かど]が 取[と]れて いく、例[れい]の 文房具[ぶんぼうぐ]の 歌[うた]、入[い]れといて。', 'Put in that stationery song, you know, the one that loses its corners the more it\'s used.', '消[け]しゴムの 歌[うた]です。曲名[きょくめい]は 「また」で 始[はじ]まります。', 'It\'s the eraser song. Its title starts with また.', { has: ['eraser'] }),
    r('メイ', '音程[おんてい]が 取[と]りづらいから、主旋律[しゅせんりつ]を なぞって くれる やつ、入[い]れて もらって いい？', 'I can\'t hold the pitch. Could you put on the thing that plays along with the tune?', 'ガイド メロディーの ことです。', 'That\'s the guide melody.', { guide: true }, { playing: at('ruler', 'メイ'), guide: false }),
    r('ハル', '伴奏[ばんそう]に 声[こえ]が 埋[う]もれちゃって。音楽[おんがく]を 少[すこ]し 絞[しぼ]って、その分[ぶん] マイクを 上[あ]げて もらえると 助[たす]かる。', 'The backing is burying my voice. It\'d help if you brought the music down a bit and the mic up to match.', SOUND + '二[ふた]つ 動[うご]かします。', SOUNDEN + ' There are two to change.', { music: [1, 6], mic: [6, 8] }, { playing: at('noodles', 'ハル'), sound: { music: 9, mic: 4, echo: 4 } }),
    r('ケロ', '原曲[げんきょく]の ままだと 喉[のど]に くるから、四[よっ]つほど 落[お]として もらえる？', 'In the original key it\'s hard on my throat. Could you drop it by about four?', SOUND + 'キーを マイナス 四[よん]に します。', SOUNDEN + ' You want the key on minus four.', { key: -4 }, { playing: at('eraser', 'ケロ') }),
    r('ハル', '時間的[じかんてき]に あと 三曲[さんきょく]か。トリは メイさんに 譲[ゆず]るよ。', 'Time for three more, then. I\'ll let Mei have the last one.', '「トリ」は 最後[さいご]に 歌[うた]う 人[ひと]の ことです。', 'The トリ is whoever sings last.', { order: ['shelter', 'pudding', 'whale'] }, { playing: at('eraser', 'ケロ'), queue: [at('shelter', 'ケロ'), at('whale', 'メイ'), at('pudding', 'ハル')] }, { mine: ['メイ', 'ハル'] }),
  ],
};
