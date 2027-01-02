// Which sounds a line is made of, and how well a recording fits them. Used by hearing.js, and kept free of the browser so it can be tested.
const ROWS = { a: 'あいうえお', k: 'かきくけこ', s: 'さ_すせそ', t: 'た__てと', n: 'なにぬねの', h: 'はひ_へほ', m: 'まみむめも', y: 'や_ゆ_よ', r: 'らりるれろ', w: 'わ____', g: 'がぎぐげご', z: 'ざ_ずぜぞ', d: 'だ__でど', b: 'ばびぶべぼ', p: 'ぱぴぷぺぽ' }, VOWELS = 'aiueo', KANA = {};
for (const c in ROWS) [...ROWS[c]].forEach((k, i) => { if (k !== '_') KANA[k] = c === 'a' ? [VOWELS[i]] : [c, VOWELS[i]]; });
Object.assign(KANA, { し: ['sh', 'i'], ち: ['ch', 'i'], つ: ['ts', 'u'], ふ: ['f', 'u'], じ: ['j', 'i'], ぢ: ['j', 'i'], づ: ['z', 'u'], を: ['o'], ん: ['N'], っ: ['cl'], ゔ: ['v', 'u'] });
const GLIDE = { き: 'ky', し: 'sh', ち: 'ch', に: 'ny', ひ: 'hy', み: 'my', り: 'ry', ぎ: 'gy', じ: 'j', ぢ: 'j', び: 'by', ぴ: 'py', て: 't', で: 'd', と: 't', ど: 'd', ふ: 'f', う: 'w', ゔ: 'v', つ: 'ts' }, SMALL = { ゃ: 'a', ゅ: 'u', ょ: 'o', ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o' };
// How a sound is written in kana, so feedback can show "し" rather than "shi".
const WRITTEN = new Map(Object.entries(KANA).filter(([k]) => !'をぢづ'.includes(k)).map(([k, v]) => [v.join(' '), k]));
for (const [k, g] of Object.entries(GLIDE)) for (const [s, v] of Object.entries(SMALL)) if (('きしちにひみりぎじびぴ'.includes(k) ? 'ゃゅょ' : 'ぁぃぅぇぉ').includes(s) && !WRITTEN.has(g + ' ' + v)) WRITTEN.set(g + ' ' + v, k + s);
for (const [g, s] of [['sh', 'しぇ'], ['ch', 'ちぇ'], ['j', 'じぇ']]) WRITTEN.set(g + ' e', s);
WRITTEN.set('t u', 'とぅ').set('d u', 'どぅ');
export const MODEL_SOUNDS = { PAD: 0, UNK: 1, SOS: 2, EOS: 3, a: 4, i: 5, u: 6, e: 7, o: 8, I: 9, U: 10, k: 11, g: 12, s: 13, z: 14, t: 15, d: 16, n: 17, h: 18, b: 19, p: 20, m: 21, y: 22, r: 23, w: 24, f: 25, j: 26, v: 27, N: 28, cl: 29, sh: 30, ch: 31, ts: 32, ky: 33, gy: 34, hy: 35, by: 36, py: 37, my: 38, ny: 39, ry: 40, fy: 41, dy: 42, kw: 43, gw: 44, pau: 45, sil: 46 };
const V = 47, NAMES = Object.fromEntries(Object.entries(MODEL_SOUNDS).map(([a, b]) => [b, a])), id = p => MODEL_SOUNDS[p], REAL = Object.keys(MODEL_SOUNDS).filter(p => !['EOS', 'SOS', 'UNK', 'PAD', 'pau', 'sil', 'I', 'U'].includes(p)).map(id);

// Kana to sounds: [{ p: the sound, at: which beat it belongs to }], with the beats as written. Null if there's anything that isn't kana.
export function phones(kana) {
  const beats = [], out = [], text = kana.replace(/[\s、。！？!?「」『』・…〜～（）()]/g, '');
  for (const ch of text) {
    const c = ch.replace(/[ァ-ヶ]/, x => String.fromCharCode(x.charCodeAt(0) - 96)), prev = beats.length - 1;
    if (SMALL[c]) { const last = beats[prev]?.replace(/[ァ-ヶ]/g, x => String.fromCharCode(x.charCodeAt(0) - 96)), g = GLIDE[last]; if (!g) return null; while (out.at(-1)?.at === prev) out.pop(); beats[prev] += ch; out.push({ p: g, at: prev }, { p: SMALL[c], at: prev }); continue; }
    if (c === 'ー') { if (!out.length) return null; beats.push(ch); out.push({ p: out.at(-1).p, at: prev + 1 }); continue; }
    if (!KANA[c]) return null; beats.push(ch); for (const p of KANA[c]) out.push({ p, at: prev + 1 });
  }
  return out.length ? { beats, sounds: out } : null;
}
const la = (a, b) => { if (a < b) [a, b] = [b, a]; return b < -1e8 ? a : a + Math.log1p(Math.exp(b - a)); };
// The model's raw output, as log chances. Whispered vowels count as the vowel, and every kind of silence counts as silence.
export function chances(raw) {
  const L = Float32Array.from(raw), T = L.length / V;
  for (let t = 0; t < T; t++) {
    const o = t * V; let m = -1e9, s = 0; for (let j = 0; j < V; j++) m = Math.max(m, L[o + j]); for (let j = 0; j < V; j++) s += Math.exp(L[o + j] - m); s = m + Math.log(s); for (let j = 0; j < V; j++) L[o + j] -= s;
    for (const [a, b] of [['u', 'U'], ['i', 'I']]) { L[o + id(a)] = la(L[o + id(a)], L[o + id(b)]); L[o + id(b)] = -1e9; }
    for (const p of ['EOS', 'SOS', 'UNK', 'pau', 'sil']) { L[o] = la(L[o], L[o + id(p)]); L[o + id(p)] = -1e9; }
  }
  return L;
}
// Forward and backward sums over every way the sounds can line up with the recording.
function table(L, ids) {
  const T = L.length / V, N = 2 * ids.length + 1, A = new Float64Array(T * N).fill(-1e9), B = new Float64Array(T * N).fill(-1e9), p = (t, s) => L[t * V + (s % 2 ? ids[s >> 1] : 0)], skip = s => s % 2 && s > 1 && ids[s >> 1] !== ids[(s >> 1) - 1];
  A[0] = p(0, 0); A[1] = p(0, 1); for (let t = 1; t < T; t++) for (let s = 0; s < N; s++) { let a = A[(t - 1) * N + s]; if (s) a = la(a, A[(t - 1) * N + s - 1]); if (skip(s)) a = la(a, A[(t - 1) * N + s - 2]); if (a > -1e8) A[t * N + s] = a + p(t, s); }
  const e = (T - 1) * N; B[e + N - 1] = p(T - 1, N - 1); B[e + N - 2] = p(T - 1, N - 2);
  for (let t = T - 2; t >= 0; t--) for (let s = 0; s < N; s++) { let b = B[(t + 1) * N + s]; if (s < N - 1) b = la(b, B[(t + 1) * N + s + 1]); if (s < N - 2 && skip(s + 2)) b = la(b, B[(t + 1) * N + s + 2]); if (b > -1e8) B[t * N + s] = b + p(t, s); }
  return { T, N, A, B, all: la(A[e + N - 1], A[e + N - 2]) };
}
const fit = (L, ids) => ids.length ? table(L, ids).all : Array.from({ length: L.length / V }, (_, t) => L[t * V]).reduce((a, b) => a + b, 0);
// The fit if the sound at place x had been r instead. Only that one sound is worked out again.
function swap(L, ids, { T, N, A, B }, x, r) {
  const s = 2 * x + 1, before = x && ids[x - 1] !== r, after = x < ids.length - 1 && ids[x + 1] !== r; let q = -1e9, sum = -1e9;
  for (let t = 0; t < T; t++) {
    let a = q; if (!t) { if (!x) a = 0; } else { a = la(a, A[(t - 1) * N + s - 1]); if (before) a = la(a, A[(t - 1) * N + s - 2]); } q = a < -1e8 ? -1e9 : a + L[t * V + r];
    if (q < -1e8) continue; if (t === T - 1) { if (x === ids.length - 1) sum = la(sum, q); } else { let b = B[(t + 1) * N + s + 1]; if (after) b = la(b, B[(t + 1) * N + s + 2]); if (b > -1e8) sum = la(sum, q + b); }
  }
  return sum;
}
function heardIn(L) { const o = []; let p = -1; for (let t = 0; t < L.length / V; t++) { let b = 0; for (let j = 1; j < V; j++) if (L[t * V + j] > L[t * V + b]) b = j; if (b !== p && b) o.push(b); p = b; } return o; }
const apart = (a, b) => { const r = Array.from({ length: b.length + 1 }, (_, j) => j); for (let i = 1; i <= a.length; i++) { let g = r[0]; r[0] = i; for (let j = 1; j <= b.length; j++) { const t = r[j]; r[j] = Math.min(r[j] + 1, r[j - 1] + 1, g + (a[i - 1] === b[j - 1] ? 0 : 1)); g = t; } } return r[b.length]; };
// Pass marks, set on one group of recordings and then checked on another.
export const MARKS = { alike: .93, doubt: 4, slight: 1.5, same: .6, close: .45 };
// L: chances(). Returns { grade: 'clear' | 'close' | 'part' | 'off' | 'quiet', alike, worst, off: [{ at, kind: 'swap' | 'missing' | 'extra', want, got }] }, or null if the line can't be checked this way.
export function check(L, kana) {
  const line = phones(kana); if (!line) return null; const { beats, sounds } = line, tries = [beats];
  beats.forEach((b, i) => { const to = { は: 'わ', へ: 'え' }[b]; if (i && to) tries.push(i); }); // は and へ may be particles
  if (L.length / V < 2 * sounds.length) return { grade: heardIn(L).length ? 'part' : 'quiet', alike: 0, worst: 0, off: [] }; // too short to have been the whole line
  let ids = sounds.map(s => id(s.p)), best = fit(L, ids); const keep = (x, v) => { const n = [...ids]; if (v === null) n.splice(x, 1, null); else n[x] = v; const clean = n.filter(y => y !== null), f = fit(L, clean); if (f > best) { best = f; ids = n; return true; } return false; };
  const live = () => ids.filter(y => y !== null);
  for (const i of tries.slice(1)) { const x = sounds.findIndex(s => s.at === i); if (beats[i] === 'は') keep(x, id('w')); else { const n = [...ids]; n[x] = null; const f = fit(L, n.filter(y => y !== null)); if (f > best) { best = f; ids = n; } } }
  // えい may be said "ee" or "ei", and おう "oo" or "ou". Both are right.
  sounds.forEach((s, x) => { const q = sounds[x - 1]; if (!q || sounds.filter(y => y.at === s.at).length > 1) return; if (q.p === 'e' && s.p === 'i') keep(x, id('e')); else if (q.p === 'o' && s.p === 'u') keep(x, id('o')); else if (q.p === 'e' && s.p === 'e') keep(x, id('i')); else if (q.p === 'o' && s.p === 'o' && /[うー]/.test(beats[s.at])) keep(x, id('u')); });
  const where = []; ids.forEach((y, x) => { if (y !== null) where.push(x); }); const say = live(), heard = heardIn(L), alike = 1 - apart(say, heard) / Math.max(say.length, heard.length, 1);
  if (!heard.length) return { grade: 'quiet', alike: 0, worst: 0, off: [] };
  const exact = heard.length === say.length && heard.every((y, x) => y === say[x]), faults = [];
  if (!exact && alike >= MARKS.close) {
    const t = table(L, say);
    say.forEach((p, x) => {
      let top = -1e9, kind = '', got = ''; const look = (f, k, g) => { if (f - t.all > top) { top = f - t.all; kind = k; got = g; } };
      for (const r of REAL) if (r !== p) look(swap(L, say, t, x, r), 'swap', NAMES[r]);
      if (say.length > 1) look(fit(L, say.filter((_, y) => y !== x)), 'missing', ''); if (p < 9 || p === id('cl')) look(fit(L, [...say.slice(0, x), p, ...say.slice(x)]), 'extra', NAMES[p]);
      faults.push({ x, score: top, kind, got });
    });
  }
  const worst = faults.length ? Math.max(...faults.map(f => f.score)) : 0, M = MARKS, grade = exact || (alike >= M.alike && worst <= M.doubt) || (alike >= M.same && worst <= M.slight) ? 'clear' : alike < M.close ? 'off' : heard.length < say.length * .7 ? 'part' : 'close';
  const off = grade !== 'close' ? [] : faults.sort((a, b) => b.score - a.score).filter((f, i) => i === 0 || (i === 1 && f.score > 2.5)).map(f => {
    const s = sounds[where[f.x]], mine = sounds.map((y, x) => ({ ...y, n: ids[x] })).filter(y => y.at === s.at && y.n !== null), want = beats[s.at], row = mine.map(y => NAMES[y.n]), x = mine.findIndex(y => y.p === s.p); let got = null;
    if (f.kind === 'swap') { row[x] = f.got; got = WRITTEN.get(row.join(' ')) || null; }
    return { at: s.at, kind: f.kind, want, got, sound: NAMES[say[f.x]], long: x === 0 && mine.length === 1 && s.at > 0 && VOWELS.includes(s.p) && sounds[where[f.x] - 1]?.p === s.p };
  });
  return { grade, alike, worst, off, beats, heard: heard.map(y => NAMES[y]).join(' ') };
}
