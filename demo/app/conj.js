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
  if (pos === 'adj-i') { const s = kana === 'いい' ? 'よ' : kana.slice(0, -1); return { adjNeg: s + 'くない', adjPast: s + 'かった', adjPastNeg: s + 'くなかった', adjTe: s + 'くて', adjAdv: s + 'く', adjSugi: s + 'すぎる' }; }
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
