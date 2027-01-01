// Who speaks in which voice. The letter goes with each recorded line, and the number is the voice's style in VOICEVOX. All of these allow any use with a credit.
export const CAST = { n: [2, '四国めたん'], B: [11, '玄野武宏'], T: [8, '春日部つむぎ'], U: [52, '雀松朱司'], C: [53, '麒ヶ島宗麟'], G: [109, '東北イタコ'], P: [16, '九州そら'] };
export const ROLE = { ミケ: undefined, 店員: 'T', 店長: 'U', 駅長: 'C', 作業員: 'T', 担当者: 'C', 冷蔵庫: 'P', 男: 'B', 金貸し: 'U', 駅員: 'B', 車掌: 'C', おばあさん: 'G', 子供: 'T', アナウンス: 'P', ハル: 'B', メイ: 'T', 部長: 'U', 編集者: 'C', 電話: 'P', お巡りさん: 'U', 郵便局員: 'T', 受付: 'T', 先生: 'C', 薬剤師: 'P', 店主: 'U', 佐藤: 'B', 鈴木: 'T', 隣の人: 'G', 大家さん: 'C' };
export const CREDITS = Object.values(CAST).map(([, name]) => 'VOICEVOX:' + name).join(', ');
