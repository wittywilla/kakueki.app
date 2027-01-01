// Listens to a learner's recording and compares it with Kakueki's own voice saying the same line. It all happens on the device: nothing is sent anywhere.
// Both recordings become a row of sound shapes, 100 a second. They're lined up in time, and what's left is how different they sound.
const RATE = 16000, SIZE = 512, WIN = 400, HOP = 160, MELS = 26, CEPS = 12;
const ham = Float32Array.from({ length: WIN }, (_, i) => .54 - .46 * Math.cos(2 * Math.PI * i / (WIN - 1))), mel = f => 2595 * Math.log10(1 + f / 700), hz = m => 700 * (10 ** (m / 2595) - 1);
// Longer and shorter throats shift every sound up or down. Trying a few shifts lets anyone's voice be compared with Kakueki's.
const SHIFTS = [.8, .87, .94, 1, 1.07, 1.15, 1.24], BANKS = new Map(), bank = by => BANKS.get(by) || BANKS.set(by, (() => { const lo = mel(100), hi = mel(7000), at = Array.from({ length: MELS + 2 }, (_, i) => hz(lo + (hi - lo) * i / (MELS + 1)) * by * SIZE / RATE); return Array.from({ length: MELS }, (_, m) => { const w = []; for (let k = Math.ceil(at[m]); k <= at[m + 2]; k++) { const x = k < at[m + 1] ? (k - at[m]) / (at[m + 1] - at[m]) : (at[m + 2] - k) / (at[m + 2] - at[m + 1]); if (x > 0) w.push([k, x]); } return w; }); })()).get(by);
const DCT = Array.from({ length: CEPS }, (_, c) => Float32Array.from({ length: MELS }, (_, m) => Math.cos(Math.PI * (c + 1) * (m + .5) / MELS) * (1 + 11 * Math.sin(Math.PI * (c + 1) / 22)) / MELS));
function fft(re, im) {
  const n = re.length; for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
  for (let len = 2; len <= n; len <<= 1) { const a = -2 * Math.PI / len, half = len / 2; for (let k = 0; k < half; k++) { const c = Math.cos(a * k), s = Math.sin(a * k); for (let i = k; i < n; i += len) { const j = i + half, x = re[j] * c - im[j] * s, y = re[j] * s + im[j] * c; re[j] = re[i] - x; im[j] = im[i] - y; re[i] += x; im[i] += y; } } }
}
// The melody of one frame: how high the voice is, or 0 where there's no clear note.
function note(pcm, at) {
  const n = 800; if (at + n + 270 > pcm.length) return 0; let best = 0, lag = 0, e0 = 1e-9; for (let i = 0; i < n; i += 2) e0 += pcm[at + i] ** 2;
  for (let l = 40; l < 230; l++) { let s = 0, e = 1e-9; for (let i = 0; i < n; i += 2) { s += pcm[at + i] * pcm[at + i + l]; e += pcm[at + i + l] ** 2; } const r = s / Math.sqrt(e0 * e); if (r > best + .015) { best = r; lag = l; } } return best > .6 ? RATE / lag : 0;
}
// Takes out what belongs to the speaker and the microphone, and keeps what belongs to the words. Then adds how each sound is changing.
function tidy(rows) {
  for (let d = 0; d <= CEPS; d++) { let m = 0, v = 0; for (const r of rows) m += r[d]; m /= rows.length; for (const r of rows) v += (r[d] - m) ** 2; v = Math.sqrt(v / rows.length) || 1; for (const r of rows) r[d] = (r[d] - m) / v; }
  const at = i => rows[Math.max(0, Math.min(rows.length - 1, i))]; return rows.map((r, i) => Float32Array.from([...r, ...r.map((_, d) => (at(i + 2)[d] - at(i - 2)[d]) * .5)]));
}
// pcm: 16 kHz mono. Returns null if there's nothing to hear.
export function shape(pcm, shifts = [1]) {
  const n = Math.floor((pcm.length - WIN) / HOP); if (n < 12) return null; const loud = new Float32Array(n); let prev = 0;
  for (let f = 0; f < n; f++) { let s = 0; for (let i = 0; i < WIN; i++) s += pcm[f * HOP + i] ** 2; loud[f] = 10 * Math.log10(s / WIN + 1e-10); }
  const order = [...loud].sort((a, b) => a - b), top = order[Math.floor(n * .95)], floor = order[Math.floor(n * .1)];
  // Some microphones are very quiet. That's fine as long as the voice stands out from the room, so it's turned up first.
  if (top < -72 || (top < -50 && top - floor < 12)) return null; if (top < -35) { const up = -25 - top, by = 10 ** (up / 20), r = shape(pcm.map(x => x * by), shifts); return r && { ...r, loud: top }; }
  const gate = Math.max(top - 32, Math.min(floor + 8, top - 12)), on = f => loud[f] > gate && loud[Math.min(n - 1, f + 2)] > gate; let a = 0, b = n - 1; while (a < n && !on(a)) a++; while (b > a && !(loud[b] > gate && loud[Math.max(0, b - 2)] > gate)) b--; if (b - a < 12) return null;
  const power = [], notes = [], re = new Float32Array(SIZE), im = new Float32Array(SIZE);
  for (let f = a; f <= b; f++) {
    re.fill(0); im.fill(0); for (let i = 0; i < WIN; i++) { const x = pcm[f * HOP + i]; re[i] = (x - .97 * prev) * ham[i]; prev = x; } prev = pcm[f * HOP + HOP - 1] || 0; fft(re, im);
    power.push(Float32Array.from({ length: SIZE / 2 + 1 }, (_, k) => re[k] ** 2 + im[k] ** 2)); notes.push(note(pcm, f * HOP));
  }
  const rows = shifts.map(by => { const B = bank(by); return tidy(power.map((w, i) => { const e = B.map(m => { let s = 0; for (const [k, x] of m) s += x * (w[k] || 0); return Math.log(s + 1e-7); }); return [...DCT.map(d => { let s = 0; for (let m = 0; m < MELS; m++) s += d[m] * e[m]; return s; }), (loud[a + i] - top) / 20]; })); });
  const sung = notes.filter(Boolean).sort((x, y) => x - y), mid = sung[sung.length >> 1]; return { rows, notes: notes.map(x => (x ? 12 * Math.log2(x / mid) : null)), secs: (b - a) / 100, loud: top, noise: top - floor };
}
// Lines two shapes up. cost: how different they sound where they meet. path: which frame goes with which.
export function align(a, b) {
  const n = a.length, m = b.length, D = new Float32Array((n + 1) * (m + 1)).fill(Infinity), from = new Uint8Array((n + 1) * (m + 1)), w = m + 1, dist = (x, y) => { let s = 0; for (let d = 0; d < x.length; d++) s += (x[d] - y[d]) ** 2; return Math.sqrt(s / x.length); }; D[0] = 0;
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) { const c = dist(a[i - 1], b[j - 1]), d = D[(i - 1) * w + j - 1] + 2 * c, u = D[(i - 1) * w + j] + 1.15 * c, l = D[i * w + j - 1] + 1.15 * c, k = i * w + j; D[k] = Math.min(d, u, l); from[k] = d <= u && d <= l ? 0 : u <= l ? 1 : 2; }
  const path = []; for (let i = n, j = m; i > 0 && j > 0;) { path.push([i - 1, j - 1]); const f = from[i * w + j]; if (f !== 2) i--; if (f !== 1) j--; } return { cost: D[n * w + m] / (n + m), path: path.reverse() };
}
// ref: our voice saying the line. others: our voice saying about 24 different lines of a similar length. Any speech sounds a bit like any line, so what counts is how far the try stands out from the others.
// Gives { grade: 'clear' | 'close' | 'off' | 'part' | 'quiet', near, pace, melody }. near is in standard deviations: lower is better.
// Measured with five computer voices on lines the numbers weren't chosen from. See test/speak.test.js for what must always hold.
export const CUT = { clear: -1.8, close: -.95, part: .58, slow: 2.3, never: 2.8 };
export async function grade(pcm, ref, others, pause = () => {}) {
  const me = shape(pcm, SHIFTS); if (!me) return { grade: 'quiet' }; const pace = me.secs / ref.secs, best = b => { let low = null; for (const rows of me.rows) { const x = align(rows, b.rows[0]); if (!low || x.cost < low.cost) low = x; } return low; };
  const mine = best(ref), costs = []; for (const o of others) { costs.push(best(o).cost); if (costs.length % 4 === 0) await pause(); }
  const mean = costs.reduce((a, b) => a + b, 0) / costs.length, near = (mine.cost - mean) / (Math.sqrt(costs.reduce((a, b) => a + (b - mean) ** 2, 0) / costs.length) || 1), melody = []; for (const [i, j] of mine.path) if (!melody.length || melody.at(-1)[0] !== j) melody.push([j, me.notes[i], ref.notes[j]]);
  const grade = pace > CUT.never || near > CUT.close ? 'off' : pace < CUT.part ? 'part' : near < CUT.clear && pace < CUT.slow ? 'clear' : 'close'; return { grade, near, pace, melody, secs: ref.secs };
}
