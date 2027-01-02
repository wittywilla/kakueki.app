// Rule-based conjugation for every verb and adjective in the course.
const ROW = { う: 'わいうえお', く: 'かきくけこ', ぐ: 'がぎぐげご', す: 'さしすせそ', つ: 'たちつてと', ぬ: 'なにぬねの', ぶ: 'ばびぶべぼ', む: 'まみむめも', る: 'らりるれろ' };
const TE = { う: 'って', つ: 'って', る: 'って', む: 'んで', ぶ: 'んで', ぬ: 'んで', く: 'いて', ぐ: 'いで', す: 'して' };
const HONOR = /(いらっしゃ|おっしゃ|なさ|くださ)る$/;
const past = te => te.slice(0, -1) + (te.endsWith('で') ? 'だ' : 'た');
export const FORMS = {
  polite: 'polite (ます)', politeNeg: 'polite negative', te: 'て-form', past: 'plain past', neg: 'plain negative', pastNeg: 'plain past negative', want: '"want to" (たい)', can: '"can do" (potential)', let: '"let\'s" (volitional)', if: '"if" (ば)', chau: 'casual "end up" (ちゃう)',
  adjNeg: 'negative (plain)', adjPast: 'past (plain)', adjPastNeg: 'past negative (plain)', adjTe: 'て-form', adjAdv: 'adverb', adjSugi: '"too much" (すぎる)',
};
export function conjugate(kana, pos) {
  if (pos === 'adj-i') { const s = kana === 'いい' ? 'よ' : kana.slice(0, -1); return { adjNeg: s + 'くない', adjPast: s + 'かった', adjPastNeg: s + 'くなかった', adjTe: s + 'くて', adjAdv: s + 'く', adjSugi: kana === 'ない' ? 'なさすぎる' : s + 'すぎる' }; }
  if (pos === 'adj-na') return { adjNeg: kana + 'じゃない', adjPast: kana + 'だった', adjPastNeg: kana + 'じゃなかった', adjTe: kana + 'で', adjAdv: kana + 'に', adjSugi: kana + 'すぎる' };
  let i, a, te, can, vol, ba;
  if (pos === 'v1') { const s = kana.slice(0, -1); i = a = s; te = s + 'て'; can = s + 'られる'; vol = s + 'よう'; ba = s + 'れば'; }
  else if (pos === 'vs' && kana.endsWith('する')) { const s = kana.slice(0, -2); i = a = s + 'し'; te = s + 'して'; can = s + 'できる'; vol = s + 'しよう'; ba = s + 'すれば'; }
  else if (pos === 'vk') { const s = kana.slice(0, -2); i = s + 'き'; a = s + 'こ'; te = s + 'きて'; can = s + 'こられる'; vol = s + 'こよう'; ba = s + 'くれば'; }
  else if (pos === 'v5') {
    const s = kana.slice(0, -1), e = kana.at(-1), r = ROW[e]; if (!r) return null;
    i = HONOR.test(kana) ? s + 'い' : s + r[1]; a = s + r[0]; te = kana === 'いく' ? 'いって' : s + TE[e]; can = s + r[3] + 'る'; vol = s + r[4] + 'う'; ba = s + r[3] + 'ば';
  } else return null;
  const neg = kana === 'ある' ? '' : a;
  return { polite: i + 'ます', politeNeg: i + 'ません', te, past: past(te), neg: neg + 'ない', pastNeg: neg + 'なかった', want: i + 'たい', can, let: vol, if: ba, chau: te.slice(0, -1) + (te.endsWith('で') ? 'じゃう' : 'ちゃう') };
}
// What nobody says, though the rules can build it. Keyed by the word as it's written, since いる and 要る share a reading.
// "By itself" verbs and the weather can't be wished for, managed or suggested; 知れる, 分かれる and the like are other words.
const list = s => s.split(' ');
const SKIP = [
  ['can want let', `晴れる 消える 壊れる 落ちる 割れる 汚れる 足りる 増える 折れる 破れる 切れる 焼ける 冷える 見える 聞こえる 流れる 取れる 倒れる 生まれる 遅れる 疲れる できる くれる 過ぎる 乗り遅れる 食べ過ぎる 飲み過ぎる 働き過ぎる 間違える 似る 濡れる 揺れる 慌てる 飽きる 燃える 溶ける 外れる 現れる 覚める 冷める 焦げる 枯れる 吠える 通じる 売り切れる 崩れる 占める 優れる 衰える 栄える 滅びる 薄れる 錆びる 溢れる 尽きる 途切れる 乱れる 青ざめる 紛れる 怯える うぬぼれる 懲りる 惚れる 途絶える 廃れる 朽ちる 逸れる 見慣れる 見かける 憧れる ある 曇る 降る 吹く 開く 閉まる 分かる 始まる 終わる 要る 違う 咲く 間に合う 決まる 続く 困る 混む 空く 驚く 怒る 治る 直る 乾く 減る 見つかる 上がる 下がる 起こる 止む 付く 沸く 届く 育つ 伝わる 無くなる 建つ 写る 鳴る 済む 似合う 降り出す 落ち込む 思い込む 滑る 転ぶ 光る すれ違う 通りかかる 温まる 広がる 重なる 沈む 浮かぶ 縮む 固まる 焦る 苦しむ 腐る 散らかる 凍る 照る 散る 余る 効く 染み込む 引っかかる 食い違う 釣り合う 当てはまる 突き当たる 及ぶ 異なる 偏る 劣る 広まる 傾く 膨らむ 湿る 濁る 整う 深まる 弱まる 滞る 募る はかどる 和む 潤む いらだつ 漂う 翻る 揺らぐ よみがえる 迫る 差し掛かる 陥る 上回る 下回る 出来上がる 含む 口走る 口ごもる ひるむ 戸惑う 嫌がる 泣き出す 達する 死ぬ 亡くなる お亡くなりになる いらっしゃる おっしゃる なさる くださる 召し上がる ご覧になる お休みになる おいでになる お見えになる お召しになる 存じる 存じ上げる おる`],
  ['chau', 'ある 要る 足りる 異なる 劣る 優れる 占める 及ぶ 達する いらっしゃる おっしゃる なさる くださる 召し上がる ご覧になる お休みになる おいでになる お見えになる お召しになる お亡くなりになる 参る 申す いたす おる いただく 伺う お目にかかる 承る 賜る お目にかける 申し上げる 差し上げる 存じる 存じ上げる'],
  ['can', '知る 参る 申す いたす'],
  ['adjNeg adjPastNeg', 'ない とんでもない 主'], ['adjPast adjTe', '主'],
  ['adjAdv', '好き 大好き 嫌い 結構 大丈夫 同じ だめ 嫌 残念 大変 暇 必要 不要 苦手 得意 当然 ぺこぺこ まあまあ けち 退屈 不満 邪魔 失礼 危険 面倒 平気 臆病 欲張り 強情 多忙 温厚 貴重 最低 不景気 未経験 未完成 未解決 不可能 不可欠 皆無 博識 短気 無口'],
  ['adjSugi', '同じ 結構 大丈夫 十分 当然 色々 無事 わずか 主 まあまあ ぺこぺこ くたくた へとへと ぺらぺら ぴかぴか がらがら ばらばら びしょびしょ ぼろぼろ ぶかぶか ふわふわ べたべた 真っ赤 真っ青 真っ白 真っ黒 最低 最高 最適 未経験 未完成 未解決 不可能 不可欠 不要 皆無 無関係 垂直 水平 斜め 合法 非公式 均等 遺憾 必要 確か 明らか 適切 妥当 基本的 代表的 一時的 局地的 対照的 飛躍的 普遍的 相対的 包括的 よろしい とんでもない 等しい 望ましい 四角い おびただしい 甚だしい 著しい 疑わしい'],
];
export const skipped = new Map(); for (const [forms, words] of SKIP) for (const w of list(words)) skipped.set(w, new Set([...(skipped.get(w) || []), ...list(forms)]));
// The forms of a word in the course that people really use.
export const formsFor = v => Object.fromEntries(Object.entries(conjugate(v.kana, v.pos) || {}).filter(([k]) => !skipped.get(v.word)?.has(k)));
// A word about the form just asked for.
export function formNote(v, k) {
  if (v.pos === 'v5') {
    if (v.kana === 'いく' && (k === 'te' || k === 'past' || k === 'chau')) return '行く is the one exception: 行って, 行った.';
    if (v.kana === 'ある' && (k === 'neg' || k === 'pastNeg')) return 'ある is the odd one out: its plain negative is just ない.';
    const e = v.kana.at(-1), why = { te: 'う・つ・る → って; む・ぶ・ぬ → んで; く → いて; ぐ → いで; す → して.', past: 'う・つ・る → った; む・ぶ・ぬ → んだ; く → いた; ぐ → いだ; す → した.', chau: 'It follows the て-form: って → っちゃう, んで → んじゃう.', can: 'The last sound moves to the え row, then る.', if: 'The last sound moves to the え row, then ば.', let: 'The last sound moves to the お row, then う.' };
    if (HONOR.test(v.kana) && k.startsWith('polite')) return 'Respectful verbs like this one take い: ' + conjugate(v.kana, 'v5').polite + '.';
    if (k === 'neg' || k === 'pastNeg') return e === 'う' ? 'う-verb ending in う: it becomes わ, not あ.' : 'う-verb: the last sound moves to the あ row, then ない.';
    return 'う-verb: ' + (why[k] ? why[k][0].toLowerCase() + why[k].slice(1) : 'the last sound moves to the い row.');
  }
  if (k === 'can' && v.pos === 'v1') return `${v.kana.slice(0, -1)}れる is common in speech; write ${conjugate(v.kana, 'v1').can} in exams.`;
  if (k === 'can' && v.pos === 'vk') return `${v.kana.slice(0, -2)}これる is common in speech; write ${conjugate(v.kana, 'vk').can} in exams.`;
  return { v1: 'る-verb: drop る and add the ending.', vk: '来る is irregular.', vs: 'する is irregular.', 'adj-i': v.word === 'いい' ? 'いい changes as if it were still よい.' : 'い-adjective: the final い changes.', 'adj-na': 'な-adjective: it behaves like a noun.' }[v.pos];
}
// Other answers that are right too: ら抜き, では for じゃ, and なさすぎる for adjectives that end in ない.
export function alsoRight(v, k) {
  const ans = conjugate(v.kana, v.pos)[k];
  if (k === 'can') return v.pos === 'v1' ? [v.kana.slice(0, -1) + 'れる'] : v.pos === 'vk' ? [v.kana.slice(0, -2) + 'これる'] : [];
  if (v.pos === 'adj-na' && k.endsWith('eg')) return [ans.replace('じゃ', 'では')];
  if (k === 'adjSugi' && /.ない$/.test(v.kana) && !/(すく|あぶ|きた|せつ|はか)ない$/.test(v.kana)) return [v.kana.slice(0, -1) + 'さすぎる'];
  return [];
}
