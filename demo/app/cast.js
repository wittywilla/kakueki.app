import { ABROAD_ROLE } from './abroad-words.js';
// Who speaks in which voice. The letter goes with each recorded line, and the number is the voice's style in VOICEVOX. All of these allow any use with a credit.
export const CAST = {
  n: [2, '四国めたん'], B: [11, '玄野武宏'], T: [8, '春日部つむぎ'], U: [52, '雀松朱司'], C: [53, '麒ヶ島宗麟'], G: [109, '東北イタコ'], P: [16, '九州そら'],
  R: [99, '離途'], K: [21, '剣崎雌雄'], S: [100, '黒沢冴白'], H: [12, '白上虎太郎'], J: [42, 'ちび式じい'], Y: [73, '満別花丸'], A: [94, '中部つるぎ'], D: [44, '櫻歌ミコ'], Q: [61, '中国うさぎ'],
  E: [108, '東北きりたん'], I: [14, '冥鳴ひまり'], L: [9, '波音リツ'], W: [23, 'WhiteCUL'], M: [43, '櫻歌ミコ'], O: [46, '小夜/SAYO'], V: [127, 'ブイブイ・コバコ'], Z: [107, '東北ずん子'], F: [10, '雨晴はう'],
};
// How each voice sounds: how high it is (the middle pitch of the same three sentences, in Hz, measured on 1 January 2027), whom it suits, and the ages it suits. docs/VOICES.md has the terms of each one.
const v = (pitch, suits, ...ages) => ({ pitch, suits, ages });
export const VOICES = {
  n: v(332, 'feminine', 'teen', 'adult'), B: v(139, 'masculine', 'teen', 'adult'), T: v(373, 'feminine', 'child', 'teen', 'adult'), U: v(122, 'masculine', 'adult'), C: v(180, 'masculine', 'adult', 'older'), G: v(257, 'feminine', 'adult', 'older'), P: v(256, 'feminine', 'teen', 'adult'),
  R: v(115, 'masculine', 'adult'), K: v(152, 'masculine', 'adult', 'older'), S: v(158, 'masculine', 'adult'), H: v(185, 'masculine', 'teen', 'adult'), J: v(128, 'masculine', 'older'), Y: v(216, 'either', 'child', 'teen'), A: v(217, 'either', 'teen', 'adult'), D: v(194, 'feminine', 'adult', 'older'), Q: v(243, 'feminine', 'adult', 'older'),
  E: v(246, 'either', 'child', 'teen'), I: v(256, 'feminine', 'adult'), L: v(264, 'feminine', 'adult'), W: v(277, 'feminine', 'teen', 'adult'), M: v(279, 'either', 'child'), O: v(318, 'feminine', 'teen', 'adult'), V: v(320, 'feminine', 'teen', 'adult'), Z: v(370, 'feminine', 'teen', 'adult'), F: v(410, 'either', 'child'),
};
// The voices that suit somebody, by how they look. A look that says "either" can have any voice of the right age.
export const voicesFor = (looks = 'either', age = 'adult') => Object.keys(VOICES).filter(k => VOICES[k].ages.includes(age === 'small' ? 'child' : age) && (looks === 'either' || VOICES[k].suits === 'either' || VOICES[k].suits === looks));
export const ROLE = { ...ABROAD_ROLE, ミケ: undefined, ペン田: 'C', ポンコツ3号: 'P', マイマイ: 'T', ミミ: 'G', くまだ: 'C', 店員: 'T', 配達員: 'T', 天気予報: 'P', 店長: 'U', 駅長: 'C', 作業員: 'T', 担当者: 'C', 冷蔵庫: 'P', 男: 'B', 金貸し: 'U', 駅員: 'B', 車掌: 'C', おばあさん: 'G', 子供: 'T', アナウンス: 'P', ハル: 'B', メイ: 'T', 部長: 'U', 編集者: 'C', 編集長: 'G', 獣医: 'U', 新人: 'I', 電話: 'P', お巡りさん: 'U', 郵便局員: 'T', 受付: 'T', 先生: 'G', 薬剤師: 'P', 店主: 'U', 佐藤: 'B', 鈴木: 'T', 隣の人: 'G', 救急隊員: 'B', 大家さん: 'C', ケン: 'U', 旅行者: 'U', おじいさん: 'C', 医者: 'U', 運転手: 'C', 美容師: 'P', 司書: 'P', 係の人: 'B', お客さん: 'G', お客様: 'C', 田中: 'P', 山本: 'I', 係員: 'P', 石像: 'C', 声: 'C', レジ: 'P', ロボット: 'P', 悪魔: 'C', 教授: 'U', お坊さん: 'C', 日直: 'T', コーチ: 'B', リナ: 'Q', ソウタ: 'S', ナオ: 'V', ダイ: 'R', アキ: 'O', ソウ: 'H', おばあちゃん: 'D' };
export const CREDITS = [...new Set(Object.values(CAST).map(([, name]) => 'VOICEVOX:' + name))].join(', ');
// One voice for each character, in every story, manga, anime and game. Keyed by the English name an anime cast list uses.
export const ALWAYS = { Mike: 'n', Haru: 'B', Mei: 'T', Ken: 'U', Grandma: 'G', Mimi: 'G', Maimai: 'T', Kumada: 'C', Penda: 'C', 'Ponkotsu No. 3': 'P' };
// The voices that suit each figure, by how it looks. A figure that isn't here can have any.
const HIGH = Object.keys(VOICES).filter(k => VOICES[k].suits === 'feminine'), LOW = Object.keys(VOICES).filter(k => VOICES[k].suits === 'masculine');
export const SUITS = { mei: HIGH, gran: voicesFor('feminine', 'older'), mimi: HIGH, attendant: HIGH, clerk: LOW, haru: LOW, ken: LOW, jii: voicesFor('masculine', 'older'), boss: LOW, kumada: LOW, penda: LOW, kid: [...voicesFor('either', 'child'), 'P'] };
// A ready-made person or animal (anime-people.js) has one voice, which comes with the look. Somebody built in a script can have any voice that suits them.
import { PEOPLE, ANIMALS, made } from './anime-people.js';
for (const [name, x] of Object.entries({ ...PEOPLE, ...ANIMALS })) SUITS[name] = [x.voice];
export const suits = figure => { if (Object.hasOwn(SUITS, figure)) return SUITS[figure]; const m = made(figure); return m ? voicesFor(m.looks, m.age) : Object.keys(CAST); };
