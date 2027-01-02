// Kana tables and a small romaji-to-kana input converter. Used by client and server.
const ROWS = [
  ['a', 'あ:a い:i う:u え:e お:o'], ['ka', 'か:ka き:ki く:ku け:ke こ:ko'],
  ['sa', 'さ:sa し:shi す:su せ:se そ:so'], ['ta', 'た:ta ち:chi つ:tsu て:te と:to'],
  ['na', 'な:na に:ni ぬ:nu ね:ne の:no'], ['ha', 'は:ha ひ:hi ふ:fu へ:he ほ:ho'],
  ['ma', 'ま:ma み:mi む:mu め:me も:mo'], ['ya', 'や:ya ゆ:yu よ:yo'],
  ['ra', 'ら:ra り:ri る:ru れ:re ろ:ro'], ['wa', 'わ:wa を:wo ん:n'],
  ['ga', 'が:ga ぎ:gi ぐ:gu げ:ge ご:go'], ['za', 'ざ:za じ:ji ず:zu ぜ:ze ぞ:zo'],
  ['da', 'だ:da ぢ:ji づ:zu で:de ど:do'], ['ba', 'ば:ba び:bi ぶ:bu べ:be ぼ:bo'],
  ['pa', 'ぱ:pa ぴ:pi ぷ:pu ぺ:pe ぽ:po'],
  ['kya', 'きゃ:kya きゅ:kyu きょ:kyo しゃ:sha しゅ:shu しょ:sho'],
  ['cha', 'ちゃ:cha ちゅ:chu ちょ:cho にゃ:nya にゅ:nyu にょ:nyo'],
  ['hya', 'ひゃ:hya ひゅ:hyu ひょ:hyo みゃ:mya みゅ:myu みょ:myo りゃ:rya りゅ:ryu りょ:ryo'],
  ['gya', 'ぎゃ:gya ぎゅ:gyu ぎょ:gyo じゃ:ja じゅ:ju じょ:jo びゃ:bya びゅ:byu びょ:byo ぴゃ:pya ぴゅ:pyu ぴょ:pyo'],
];
export const toKata = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 96));
export const toHira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96));
export const KANA = [];
for (const [row, cells] of ROWS)
  for (const script of ['hiragana', 'katakana'])
    for (const c of cells.split(' ')) {
      const [k, r] = c.split(':');
      const char = script === 'hiragana' ? k : toKata(k);
      KANA.push({ id: 'c:' + char, kind: 'kana', level: 'KANA', script, row, char, romaji: r });
    }
export const KANA_ROWS = ROWS.map(r => r[0]);

const MAP = {};
for (const k of KANA) if (k.script === 'hiragana') MAP[k.romaji] ??= k.char;
Object.assign(MAP, {
  si: 'し', ti: 'ち', tu: 'つ', hu: 'ふ', zi: 'じ', di: 'ぢ', du: 'づ', dzu: 'づ',
  sya: 'しゃ', syu: 'しゅ', syo: 'しょ', tya: 'ちゃ', tyu: 'ちゅ', tyo: 'ちょ', zya: 'じゃ', zyu: 'じゅ', zyo: 'じょ',
  jya: 'じゃ', jyu: 'じゅ', jyo: 'じょ', she: 'しぇ', che: 'ちぇ', je: 'じぇ', fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ',
  thi: 'てぃ', dhi: 'でぃ', twu: 'とぅ', dwu: 'どぅ', va: 'ゔぁ', vi: 'ゔぃ', vu: 'ゔ', ve: 'ゔぇ', vo: 'ゔぉ', wi: 'うぃ', we: 'うぇ',
  xa: 'ぁ', xi: 'ぃ', xu: 'ぅ', xe: 'ぇ', xo: 'ぉ', xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ', xtu: 'っ', xtsu: 'っ', '-': 'ー',
});
delete MAP.n;
// final=false keeps a trailing "n" as typed, because it may become な, に…
export function toKana(input, final = true) {
  const s = input.toLowerCase().replace(/[Ａ-Ｚａ-ｚ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
  let out = '', i = 0;
  while (i < s.length) {
    let hit = false;
    for (let n = 4; n > 0; n--) {
      const part = s.slice(i, i + n);
      if (part.length === n && MAP[part]) { out += MAP[part]; i += n; hit = true; break; }
    }
    if (hit) continue;
    const c = s[i], d = s[i + 1];
    if (c === 'n' && d === "'") { out += 'ん'; i += 2; continue; }
    if (c === 'n' && d === 'n') { const vowelAfter = /[aiueoy]/.test(s[i + 2] || ''); out += 'ん'; i += vowelAfter || final ? 1 : 2; if (!vowelAfter && final) i++; continue; }
    if (c === 'n' && (d ? !/[aiueoy]/.test(d) : final)) { out += 'ん'; i++; continue; }
    if (/[bcdfghjkmpqrstvwxyz]/.test(c) && (c === d || (c === 't' && d === 'c'))) { out += 'っ'; i++; continue; }
    out += s[i++];
  }
  return out;
}
export const normKana = s => toHira(toKana(String(s).trim())).replace(/[\s。、！？!?.,・「」…～~]/g, '');
const BACK = Object.fromEntries(KANA.filter(k => k.script === 'hiragana').map(k => [k.char, k.romaji]));
export function toRomaji(text) {
  const s = toHira(text); let out = '';
  for (let i = 0; i < s.length; i++) {
    const two = s.slice(i, i + 2);
    if (BACK[two]) { out += BACK[two]; i++; }
    else if (s[i] === 'っ') { const n = BACK[s.slice(i + 1, i + 3)] || BACK[s[i + 1]] || ''; out += n.startsWith('ch') ? 't' : n[0] || ''; }
    else if (s[i] === 'ー') out += out.at(-1) || '';
    else out += BACK[s[i]] ?? s[i];
  }
  return out;
}
