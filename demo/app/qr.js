// Draws a QR code. Short links only (84 characters), with medium error correction, following ISO/IEC 18004.
const SPEC = [[16, 10, 1], [28, 16, 1], [44, 26, 1], [32, 18, 2], [43, 24, 2]]; // for each size: data bytes in a block, check bytes in a block, blocks
const EXP = [], LOG = []; for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x > 255) x ^= 0x11d; } const mul = (a, b) => (a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0);
function checks(data, n) { let g = [1]; for (let i = 0; i < n; i++) { const next = [...g, 0]; g.forEach((c, j) => { next[j + 1] ^= mul(c, EXP[i]); }); g = next; } const r = [...data, ...Array(n).fill(0)]; for (let i = 0; i < data.length; i++) { const f = r[i]; if (f) g.forEach((c, j) => { r[i + j] ^= mul(c, f); }); } return r.slice(data.length); }
const MASKS = [(r, c) => (r + c) % 2, r => r % 2, (r, c) => c % 3, (r, c) => (r + c) % 3, (r, c) => ((r >> 1) + Math.floor(c / 3)) % 2, (r, c) => r * c % 2 + r * c % 3, (r, c) => (r * c % 2 + r * c % 3) % 2, (r, c) => ((r + c) % 2 + r * c % 3) % 2];
// Rows of true (dark) and false (light), or null if the text is too long.
export function qr(text) {
  const bytes = [...new TextEncoder().encode(text)], v = SPEC.findIndex(([d, , b]) => bytes.length + 2 <= d * b) + 1; if (!v) return null;
  const [size, ec, blocks] = SPEC[v - 1], room = size * blocks, n = 17 + 4 * v; let bits = '0100' + bytes.length.toString(2).padStart(8, '0') + bytes.map(b => b.toString(2).padStart(8, '0')).join('') + '0000';
  const data = bits.match(/.{8}/g).map(b => parseInt(b, 2)); for (let i = 0; data.length < room; i++) data.push(i % 2 ? 0x11 : 0xec);
  const parts = Array.from({ length: blocks }, (_, i) => data.slice(i * size, (i + 1) * size)), extra = parts.map(p => checks(p, ec)), out = [];
  for (let i = 0; i < size; i++) for (const p of parts) out.push(p[i]); for (let i = 0; i < ec; i++) for (const p of extra) out.push(p[i]);
  const m = Array.from({ length: n }, () => Array(n).fill(null)), put = (r, c, d) => { if (r >= 0 && c >= 0 && r < n && c < n) m[r][c] = !!d; };
  for (const [y, x] of [[0, 0], [0, n - 7], [n - 7, 0]]) for (let r = -1; r < 8; r++) for (let c = -1; c < 8; c++) { const d = Math.max(Math.abs(r - 3), Math.abs(c - 3)); put(y + r, x + c, d !== 2 && d < 4); }
  if (v > 1) for (let r = -2; r < 3; r++) for (let c = -2; c < 3; c++) put(n - 7 + r, n - 7 + c, Math.max(Math.abs(r), Math.abs(c)) !== 1);
  for (let i = 8; i < n - 8; i++) { m[6][i] = i % 2 === 0; m[i][6] = i % 2 === 0; }
  const format = mask => { let f = mask << 10; for (let i = 14; i > 9; i--) if (f >> i & 1) f ^= 0x537 << (i - 10); f = (mask << 10 | f) ^ 0x5412; const bit = i => f >> i & 1; for (let i = 0; i < 15; i++) { const d = bit(i); put(i < 6 ? i : i < 8 ? i + 1 : n - 15 + i, 8, d); put(8, i < 8 ? n - 1 - i : i < 9 ? 7 : 14 - i, d); } put(n - 8, 8, 1); };
  format(0); const free = m.map(r => r.map(c => c === null)); bits = out.map(b => b.toString(2).padStart(8, '0')).join(''); let k = 0;
  for (let c = n - 1, up = true; c > 0; c -= 2, up = !up) { if (c === 6) c--; for (let i = 0; i < n; i++) for (const x of [c, c - 1]) { const r = up ? n - 1 - i : i; if (free[r][x]) m[r][x] = bits[k++] === '1'; } }
  const score = g => { let s = 0; for (const lines of [g, g[0].map((_, i) => g.map(r => r[i]))]) for (const l of lines) { const t = l.map(Number).join(''); for (const x of t.match(/0{5,}|1{5,}/g) || []) s += x.length - 2; for (let i = 0; i < n - 10; i++) if (/^(00001011101|10111010000)/.test(t.slice(i))) s += 40; } for (let r = 1; r < n; r++) for (let c = 1; c < n; c++) if (g[r][c] === g[r - 1][c] && g[r][c] === g[r][c - 1] && g[r][c] === g[r - 1][c - 1]) s += 3; return s + 10 * Math.floor(Math.abs(g.flat().filter(Boolean).length / n / n - .5) * 20); };
  let best = null, low = Infinity; const plain = m.map(r => [...r]);
  for (let i = 0; i < 8; i++) { for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) m[r][c] = free[r][c] ? plain[r][c] !== (MASKS[i](r, c) === 0) : m[r][c]; format(i); const s = score(m); if (s < low) { low = s; best = m.map(r => [...r]); } }
  return best;
}
// The same as an <svg>, always dark on white with the empty edge that cameras need.
export function qrPicture(text, title) {
  const g = qr(text); if (!g) return null; const el = (t, a) => { const e = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in a) e.setAttribute(k, a[k]); return e; }, n = g.length + 8;
  const svg = el('svg', { viewBox: `0 0 ${n} ${n}`, role: 'img', 'aria-label': title, class: 'qr', 'shape-rendering': 'crispEdges' }); svg.append(el('rect', { width: n, height: n, fill: '#fff' }), el('path', { fill: '#000', d: g.flatMap((r, y) => r.map((d, x) => (d ? `M${x + 4} ${y + 4}h1v1h-1z` : ''))).join('') })); return svg;
}
