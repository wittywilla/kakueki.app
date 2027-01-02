// The drinks, all made up for Kakueki. Each has its own label: nothing copies a real drink, name or can.
// name: Japanese with readings, and English. is: what the games can say about it.
const D = (ja, en, price, kind, look, mark, is = '') => ({ name: [ja, en], price, kind, look, mark, is: is.split(' ') });
export const DRINKS = {
  mizu: D('水[みず]', 'Water', 110, 'pet', ['#CFEAF5', '#3C93C2', '#fff'], ['水', 'drop'], 'plain nosugar nocaf'),
  ocha: D('緑茶[りょくちゃ]', 'Green tea', 140, 'pet', ['#A9C76B', '#3F7D3C', '#fff'], ['緑茶', 'leaf'], 'tea nosugar caf'),
  mugicha: D('麦茶[むぎちゃ]', 'Barley tea', 140, 'pet', ['#C98F4E', '#F3E3BE', '#6B4320'], ['麦茶', 'grain'], 'tea nosugar nocaf'),
  houji: D('ほうじ茶[ちゃ]', 'Roasted green tea', 140, 'small', ['#A8693A', '#F6EBD6', '#6B3E1E'], ['ほうじ', 'leaf'], 'tea nosugar caf'),
  oolong: D('ウーロン茶[ちゃ]', 'Oolong tea', 140, 'pet', ['#B5713A', '#7C2F22', '#fff'], ['烏龍', 'leaf'], 'tea nosugar caf'),
  milktea: D('ミルクティー', 'Milk tea', 150, 'small', ['#E3C39C', '#F8F0E2', '#7A4B2A'], ['ミルクティー', 'cup'], 'tea sweet milk caf'),
  lemontea: D('レモンティー', 'Lemon tea', 150, 'pet', ['#D99447', '#FFE27A', '#6B3E1E'], ['レモンティー', 'lemon'], 'tea sweet caf'),
  black: D('ブラックコーヒー', 'Black coffee', 130, 'can', ['#2B2624', '#E9DFC9', '#2B2624'], ['ブラック', 'bean'], 'coffee nosugar caf'),
  bito: D('微糖[びとう] コーヒー', 'Lightly sweetened coffee', 130, 'can', ['#8A5A33', '#F2DDAE', '#4A2C17'], ['微糖', 'bean'], 'coffee little milk caf'),
  cafeole: D('カフェオレ', 'Café au lait', 130, 'can', ['#D2A679', '#FFF6E8', '#6B4320'], ['カフェオレ', 'bean'], 'coffee sweet milk caf'),
  decaf: D('カフェインレス コーヒー', 'Decaf coffee', 150, 'small', ['#6A4630', '#CFE3D8', '#2C4B3C'], ['デカフェ', 'bean'], 'coffee nosugar decaf'),
  cocoa: D('ココア', 'Cocoa', 130, 'can', ['#7A3F2E', '#F7D9C4', '#5A2A1C'], ['ココア', 'cup'], 'sweet milk'),
  corn: D('コーンスープ', 'Corn soup', 140, 'can', ['#F0BE3C', '#FFF7DA', '#7A5200'], ['コーン', 'corn'], 'soup shake nocaf'),
  shiruko: D('おしるこ', 'Sweet red bean soup', 140, 'can', ['#7C2D3C', '#F8E3E0', '#6B1F2D'], ['しるこ', 'bowl'], 'soup sweet shake nocaf'),
  miso: D('みそ汁[しる]', 'Miso soup', 140, 'can', ['#B98A4E', '#FFF7E6', '#5E3F16'], ['みそ汁', 'bowl'], 'soup shake nocaf'),
  orange: D('オレンジ ジュース', 'Orange juice', 140, 'small', ['#F39A33', '#FFF3D9', '#9A4A00'], ['オレンジ', 'orange'], 'juice sweet nocaf fruit'),
  apple: D('りんご ジュース', 'Apple juice', 140, 'small', ['#E9CB6B', '#D2493C', '#fff'], ['りんご', 'apple'], 'juice sweet nocaf fruit'),
  grape: D('ぶどう ソーダ', 'Grape soda', 140, 'slim', ['#7B5AA6', '#F0E6FA', '#4C2F75'], ['ぶどう', 'grape'], 'sweet fizzy nocaf'),
  cider: D('サイダー', 'Clear soda', 140, 'slim', ['#BFE6EE', '#2A8FA8', '#fff'], ['サイダー', 'fizz'], 'sweet fizzy nocaf'),
  cola: D('コーラ', 'Cola', 140, 'slim', ['#4B2A3A', '#F4C9B0', '#4B2A3A'], ['コーラ', 'fizz'], 'sweet fizzy caf'),
  zero: D('ゼロ サイダー', 'Zero-sugar soda', 140, 'slim', ['#E5ECEF', '#35424A', '#fff'], ['ゼロ', 'fizz'], 'fizzy nosugar nocaf'),
  tansan: D('炭酸水[たんさんすい]', 'Sparkling water', 120, 'pet', ['#DDF1F4', '#5E7FA8', '#fff'], ['炭酸水', 'fizz'], 'plain fizzy nosugar nocaf'),
  lemon: D('はちみつ レモン', 'Honey lemon', 140, 'small', ['#FFD84D', '#FFFBE6', '#8A6200'], ['はちみつ', 'lemon'], 'sweet nocaf fruit'),
  sports: D('スポーツ ドリンク', 'Sports drink', 150, 'pet', ['#DCE9F2', '#2F62AE', '#fff'], ['スポーツ', 'wave'], 'sweet nocaf salt'),
  berrymilk: D('いちご ミルク', 'Strawberry milk', 140, 'can', ['#F3A4B5', '#FFF4F5', '#A33B53'], ['いちご', 'berry'], 'sweet milk nocaf'),
  jelly: D('ゼリー ソーダ', 'Shakeable gelatin soda', 140, 'can', ['#7CCBB2', '#F2FFF9', '#1E6650'], ['ゼリー', 'wobble'], 'sweet shake nocaf'),
  yasai: D('野菜[やさい] ジュース', 'Vegetable juice', 130, 'small', ['#D5643A', '#E5F0CF', '#3D6B2A'], ['野菜', 'carrot'], 'juice nocaf'),
};
const r = (x, y, w, h, f, rx = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${rx}" ${more}/>`, c = (x, y, q, f, more = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${more}/>`, e = (x, y, a, b, f, more = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${more}/>`, p = (d, f, more = '') => `<path d="${d}" fill="${f}" ${more}/>`, ln = (d, s, w = 1.4) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// Little pictures for the labels, about 12 across and centred on 0, 0.
const MARK = {
  drop: q => p('M0-7q6 7 6 9a6 5 0 0 1-12 0q0-2 6-9z', q), leaf: q => p('M-6 5q-2-11 12-11q1 13-12 11z', q) + ln('M-7 7L3-3', '#ffffffb0', 1), grain: q => ln('M0 5V-4', q) + [[-3, -2], [3, -2], [-3, 2], [3, 2], [0, -6]].map(([x, y]) => e(x, y, 1.9, 2.9, q)).join(''),
  cup: q => p('M-6-3h10v4q0 5-5 5t-5-5z', q) + ln('M4-1q4 0 3 3t-3 2M-3-5q-1-1 0-3M1-5q-1-1 0-3', q, 1.3), lemon: () => p('M-8 0q2-1 3-3q5-4 10 0q1 2 3 3q-2 1-3 3q-5 4-10 0q-1-2-3-3z', '#F7C21E', 'stroke="#B98500" stroke-width="1"') + p('M-1-5q2-5 6-4q-1 4-6 4z', '#4E9A45'), bean: q => `<g transform="rotate(28)">${e(0, 0, 4.6, 6.6, q) + ln('M0-6q-3 3 0 6t0 6', '#ffffffc0', 1.3)}</g>`,
  corn: q => e(0, 0, 4, 7, '#F2B51F') + [-4, -1, 2].map(y => c(-1.5, y, .9, '#C98A00') + c(1.6, y + 1, .9, '#C98A00')).join('') + p('M-1 8q-7-2-6-9q5 3 6 9zM1 8q7-2 6-9q-5 3-6 9z', '#5C9A45'), bowl: q => p('M-7-1h14q0 7-7 7t-7-7z', q) + ln('M-3-3q-1-2 0-4M2-3q-1-2 0-4', q, 1.3),
  orange: () => c(0, 1, 6, '#F08A1D') + p('M0-5q4-4 6-1q-3 3-6 1z', '#4E9A45'), apple: () => p('M0-3q-6-3-6 3q0 6 4 6q1 0 2-.5q1 .5 2 .5q4 0 4-6q0-6-6-3z', '#fff') + ln('M0-3q0-3 2-4', '#fff', 1.4), grape: q => [[-3, -3], [0, -3], [3, -3], [-1.5, 0], [1.5, 0], [0, 3]].map(([x, y]) => c(x, y, 2.1, q)).join(''),
  fizz: q => [[-3, 3, 2.4], [3, 1, 3], [-1, -3, 2], [3.500, -5, 1.3]].map(([x, y, a]) => c(x, y, a, 'none', `stroke="${q}" stroke-width="1.3"`)).join(''), wave: q => ln('M-7-2q3.500-4 7 0t7 0M-7 3q3.500-4 7 0t7 0', q, 2), berry: () => p('M-5-2q5-4 10 0q0 7-5 9q-5-2-5-9z', '#D93A55') + p('M-4-3l4-3l4 3l-4 2z', '#4E9A45') + [[-2, 1], [2, 1], [0, 4]].map(([x, y]) => c(x, y, .6, '#FFE9A8')).join(''),
  wobble: q => p('M-6 5q0-10 2-10h8q2 0 2 10z', q, 'opacity=".75"') + ln('M-3-2h4', '#fff', 1.4), carrot: () => p('M-3-3h6l-3 10z', '#E8772E') + p('M0-3q-4-3-3-5q3 1 3 5q0-4 3-5q1 2-3 5z', '#4E9A45'),
};
const SIZE = { can: [27, 46], slim: [25, 54], small: [27, 50], pet: [27, 61] };
const words = (s, x, top, room, f) => { const a = [...s], z = Math.min(10.5, room / a.length); return a.map((k, i) => { const y = top + z * (i + .86); return k === 'ー' ? `<text x="${x}" y="${y}" font-size="${z}" font-weight="800" text-anchor="middle" fill="${f}" transform="rotate(90 ${x} ${y - z * .36})" font-family="Hiragino Sans,Noto Sans JP,Noto Sans CJK JP,Yu Gothic UI,Meiryo,sans-serif">ー</text>` : `<text x="${x + (/[ァィゥェォッャュョ]/.test(k) ? z * .12 : 0)}" y="${y - (/[ァィゥェォッャュョ]/.test(k) ? z * .1 : 0)}" font-size="${z}" font-weight="800" text-anchor="middle" fill="${f}" font-family="Hiragino Sans,Noto Sans JP,Noto Sans CJK JP,Yu Gothic UI,Meiryo,sans-serif">${k}</text>`; }).join(''); };
// The mystery can. Every one is the same plain silver can, so neither its color nor its shape gives the drink away.
const SILVER = { kind: 'can', look: ['#C3CCD1', '#E6EBED', '#26343B'], mark: ['？', 'drop'], is: [] };
// Stands on 0, 0. o: blank draws the mystery can instead, hot gives a bottle its orange cap.
export function drinkArt(id, k = 1, o = {}) {
  const { kind, look: [body, band, ink], mark: [name, pic], is } = o.blank ? SILVER : DRINKS[id], [w, hh] = SIZE[kind], a = w / 2, line = 'stroke="#26343B" stroke-width="1.1" stroke-linejoin="round"', label = name;
  const shape = kind === 'can' || kind === 'slim'
    ? p(`M${-a} ${-hh + 6}l3-4h${w - 6}l3 4v${hh - 10}l-3 4h${6 - w}l-3-4z`, body, line) + e(0, -hh + 2.2, a - 3, 1.9, '#D5DCDF', line) + r(-a + .6, -hh + 11, w - 1.2, hh - 18, band) + r(-a + 2.4, -hh + 7, 2.6, hh - 12, '#fff', 1.3, 'opacity=".4"')
    : p(`M-5 ${-hh + 6}h10v4q0 3 ${a - 7} 7q2 2 2 5v${hh - 26}q0 4-4 4h${8 - w}q-4 0-4-4v${26 - hh}q0-3 2-5q${a - 7}-4 ${a - 7}-7z`, body, line) + r(-5.5, -hh, 11, 6.5, o.hot || is.includes('hotcap') ? '#F08A24' : '#F4F7F8', 1.5, line) + r(-a + .6, -hh + 20, w - 1.2, hh - 29, band) + r(-a + 2.4, -hh + 20, 2.4, hh - 26, '#fff', 1.2, 'opacity=".4"');
  const top = kind === 'can' || kind === 'slim' ? -hh + 11 : -hh + 20, tall = kind === 'can' || kind === 'slim' ? hh - 18 : hh - 29, one = [...label].length < 3 && tall > 27 && !o.blank;
  const inner = o.blank ? words('？', 0, top + tall / 2 - 6, 12, ink) : one ? `<g transform="translate(0 ${top + 8}) scale(.82)">${MARK[pic](ink)}</g>` + words(label, 0, top + 14.5, tall - 16, ink) : `<g transform="translate(-5.500 ${top + tall / 2}) scale(.72)">${MARK[pic](ink)}</g>` + words(label, 6, top + 1.5, tall - 3, ink);
  return `<g transform="scale(${k})">${shape + inner}</g>`;
}
export const drinkSvg = (id, o = {}) => `<svg viewBox="-20 -66 40 70" lang="ja" aria-hidden="true">${drinkArt(id, 1, o)}</svg>`;
