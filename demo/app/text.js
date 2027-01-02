// Parses the course text format: 食[た]べました=食べる  熊[くま]=:bear
const TOKEN = /(\S+?)=:([\x20-\x7E]*?)(?= [^\x20-\x7E]|$)|\S+/g;
// 〇 is the zero in numbers such as 二〇三, and takes a reading like any kanji. The circle that means "right" is another character, ○.
// Emergency numbers are read in their own way, so they can have a reading too: １１９番[ひゃくじゅうきゅうばん].
const RUBY = /(１１[０８９]番?|１７１|＃[０-９]{4}|[\u3400-\u9FFF々〆〇ヶ]+)\[([^\]]+)\]/g;
export const hasJapanese = s => /[\u3040-\u30FF\u3400-\u9FFF〇]/.test(s);
export const hasKanji = s => /[\u3400-\u9FFF〇]/.test(s);
export function segments(src) {
  const segs = []; let last = 0;
  for (const m of src.matchAll(RUBY)) {
    if (m.index > last) segs.push({ t: src.slice(last, m.index) });
    segs.push({ t: m[1], r: m[2] }); last = m.index + m[0].length;
  }
  if (last < src.length) segs.push({ t: src.slice(last) });
  return segs;
}
export function parseTokens(text) {
  return [...text.trim().matchAll(TOKEN)].map(m => {
    let src = m[0], gloss, lemma;
    if (m[1] !== undefined) { src = m[1]; gloss = m[2].trim(); }
    else if (src.includes('=') && src !== '=') [src, lemma] = src.split('=');
    const segs = segments(src), surface = segs.map(s => s.t).join('');
    return { segs, surface, kana: segs.map(s => s.r ?? s.t).join(''), lemma: lemma || surface, gloss, punct: !/[\p{L}\p{N}]/u.test(surface) };
  });
}
export const plain = text => parseTokens(text.replace(/[{}]/g, '')).map(t => t.surface).join('');
// A kana as a letter of its own. は and へ alone are read as the particles wa and e, so their letter sounds are asked for in katakana.
export const letter = c => ({ は: 'ハ', へ: 'ヘ' })[c] || c;
