// Announcements on the cat train. Our own words and our own jingle, in the spirit of a local train and not copied from a real railway.
// [Japanese in the course format, English, the words someone should have met before they hear it]
export const LINES_ON_BOARD = [
  ['車掌[しゃしょう]=:conductor の ミケ=:Mike です 。 ありがとうございます 。', "This is Mike, your conductor. Thank you.", []],
  ['まもなく=:soon 、 電車[でんしゃ] が 来[き]ます=来る 。', 'A train is coming soon.', ['電車', '来る']],
  ['ドア が 閉[し]まります=閉まる 。', 'The doors are closing.', ['ドア', '閉まる']],
  ['右[みぎ] の ドア が 開[あ]きます=開く 。', 'The doors on the right will open.', ['右', 'ドア', '開く']],
  ['今日[きょう] は いい 天気[てんき] です ね 。', "Lovely weather today, isn't it?", ['今日', 'いい', '天気']],
  ['次[つぎ] の 駅[えき] で 、 友達[ともだち] が 待[ま]って=待つ います 。', 'A friend is waiting at the next station.', ['次', '駅', '友達', '待つ']],
  ['傘[かさ] を 忘[わす]れないで=忘れる ください 。', "Please don't forget your umbrella.", ['傘', '忘れる']],
  ['この 電車[でんしゃ] に は 、 猫[ねこ] が 乗[の]って=乗る います 。', "There's a cat on this train.", ['電車', '猫', '乗る']],
  ['お茶[ちゃ] を 飲[の]んで=飲む 、 ゆっくり 休[やす]んで=休む ください 。', 'Have some tea and take a good rest.', ['お茶', '飲む', 'ゆっくり', '休む']],
  ['お腹[なか] が 空[す]きました=空く ね 。 次[つぎ] は 、 ご飯[はん] です 。', 'Getting hungry? Next stop, food.', ['お腹', '次', 'ご飯']],
  ['電車[でんしゃ] の 中[なか] で は 、 静[しず]か に お願[ねが]いします=:please 。', 'Please keep it quiet on the train.', ['電車', '中', '静か']],
];
export const nextStopText = jp => { const name = jp.replace(/\s+/g, '').replace(/・/g, '、'); return `次は、${name}。${name}です。`; };
// The Departures game. What's said at each step. Up to N5 it's a plain sentence; from N4 it's what a station really says. scripts/voice-lines.js lists the same lines for recording.
export const MINUTES = [0, 1, 3, 4, 5, 6, 8, 10, 13, 15, 20, 30, 40, 45, 50];
export const CALLS = {
  time: [(h, m) => `次の電車は、${h}時${m === 30 ? '半' : m ? m + '分' : ''}です。`, (h, m) => `次の電車は、${h}時${m ? m + '分' : ''}発です。`],
  platform: [n => `電車は${n}番線から出ます。`, n => `まもなく、${n}番線に電車がまいります。`, n => `${n}番線から発車します。`],
  price: [n => `${n}円になります。`],
};
