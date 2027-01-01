// Turns the plain-text manga in manga-long.js into the same shape as the strips in manga-data.js. The format is described in docs/CONTENT.md.
const WHO = { ハル: 'haru', ミケ: 'mike', メイ: 'mei', 店員: 'clerk', 駅長: 'clerk', 作業員: 'clerk', 部長: 'boss', 店主: 'boss', 担当者: 'boss', 金貸し: 'boss', 男: 'haru', おばあさん: 'gran', 先生: 'gran', 子供: 'kid', ケン: 'ken', 旅行者: 'ken', おじいさん: 'jii', 医者: 'boss', 編集者: 'boss', 美容師: 'mei', 司書: 'mei', 運転手: 'clerk', お巡りさん: 'clerk', 係の人: 'clerk', 係員: 'clerk' };
const SFX_AT = [[6, 9, -9, 1.9], [60, 10, 8, 1.9], [8, 12, -6, 2], [58, 8, 10, 2]];
const num = v => (/^-?[\d.]+$/.test(v) ? +v : v);
// name place mood [arms] [key=value …]. Place: R, L, C, C! (close up) or a number from 0 to 340.
function figure(src) {
  const [name, place, mood, ...rest] = src.trim().split(/\s+/), cat = name === 'mike', q = {}; let x = { R: 248, L: 92, C: 170, 'C!': 176 }[place] ?? +place;
  if (place === 'C!') Object.assign(q, cat ? { cam: 'close' } : { k: 1.8, g: 324 });
  for (const t of rest) {
    const [k, v] = t.split('=');
    if (v === undefined) q.a = t.replace(/,/g, ' ');
    else if (k === 'hold') { const all = v.split(';').map(s => s.split(',').map(num)); q.hold = all.length > 1 ? all : all[0]; }
    else q[k] = num(v);
  }
  if (!cat) { q.face ??= place === 'C' || place === 'C!' ? 1 : x < 170 ? 1 : -1; }
  return [name, x, mood, q];
}
const swapSide = s => ({ l: 'r', r: 'l' })[s] || s;
const mirror = ([name, x, mood, q]) => [name, 340 - x, mood, { ...q, ...(q.face && { face: -q.face }), ...(q.a && { a: name === 'mike' ? q.a.replace(/-(l|r)/g, (_, s) => '-' + swapSide(s)) : q.a.split(' ').reverse().join(' ') }), ...(q.hold && { hold: Array.isArray(q.hold[0]) ? q.hold.map(h => [h[0], swapSide(h[1]), ...h.slice(2)]) : [q.hold[0], swapSide(q.hold[1]), ...q.hold.slice(2)] }) }];
export function parseManga(src) {
  const out = []; let m, p;
  // Manga reads from right to left, so whoever speaks first has to stand on the right. Scenes drawn the other way round are flipped.
  const finish = () => {
    if (!p) return; const at = who => p.who.find(w => w[0] === WHO[who])?.[1], lines = p.say.filter(l => l[1]), xs = lines.map(l => at(l[1]));
    if (lines.length > 1 && xs[0] !== undefined && xs[1] !== undefined && xs[0] < xs[1]) { p.who = p.who.map(mirror); p.prop = p.prop.map(([n, x, ...r]) => [n, 340 - x, ...r]); }
    let n = 0; for (const l of lines) { const x = at(l[1]), side = lines.length > 1 ? (n++ ? 'l' : 'r') : x < 150 ? 'l' : 'r'; l[0] = side; if (x === undefined) l[4] = l[1] === 'メイ' ? 'talk.phone' : 'talk.off'; }
    if (!p.prop.length) delete p.prop; if (!p.who.length) delete p.who; p = null;
  };
  for (const raw of src.split('\n')) {
    const line = raw.trim(), body = line.slice(1).trim(); if (!line) continue;
    if (line[0] === '#') { finish(); const [id, level, title, en] = body.split('|').map(s => s.trim()); out.push(m = { id, level, title, en, long: 1, panels: [], asks: [] }); }
    else if (line[0] === '[') { finish(); const [, bg, cam, alt] = /^\[(\w+) (\w+)\] (.+)$/.exec(line); m.panels.push(p = { cam, bg, focus: 0, alt, who: [], prop: [], say: [] }); }
    else if (line[0] === '!') { const at = SFX_AT[(m.panels.length + m.id.length) % 4]; p.sfx = [body, ...at]; }
    else if (line[0] === '?') { finish(); const [q, ...o] = body.split('|').map(s => s.trim()), turn = (m.asks.length + m.id.length) % o.length; m.asks.push([q, [...o.slice(turn), ...o.slice(0, turn)], (o.length - turn) % o.length]); }
    else if (line[0] === '~') { finish(); m.note = body; }
    else if (/^[^|]+?> /.test(line)) { const i = line.indexOf('> '), who = line.slice(0, i), [jp, en] = line.slice(i + 2).split('|').map(s => s.trim()); p.say.push(who === 'box' ? ['box', '', jp, en] : ['r', who, jp, en, 'talk']); }
    else for (const part of line.split(';').reduce((a, s) => (/^\w+,/.test(s) ? [...a.slice(0, -1), a.at(-1) + ';' + s] : [...a, s]), [])) {
      const s = part.trim(); if (!s) continue;
      if (s[0] === '+' || p.props) { p.props = 1; const [n, x, y, size, ...f] = s.replace(/^\+\s*/, '').split(/\s+/); p.prop.push([n, +x, +y, +(size || 100), ...(f.includes('back') ? [{ back: 1 }] : [])]); }
      else p.who.push(figure(s));
    }
    if (p?.props && line[0] !== '[' && !line.includes('+')) delete p.props;
  }
  finish(); for (const x of out) for (const q of x.panels) delete q.props; return out;
}
