// Records everything the demo can say, with VOICEVOX running on this computer. Only new lines are recorded.
//   node tools/record-voice.mjs [--list] [--engine http://127.0.0.1:50021]
import { execFile } from 'node:child_process'; import { promisify } from 'node:util';
import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
import { parseTokens, plain } from '../demo/app/text.js'; import { QUESTS, GOODS } from '../demo/app/quests.js'; import { MANGA } from '../demo/app/manga-data.js'; import { conjugate, FORMS } from '../demo/app/conj.js'; import { LINES_ON_BOARD, nextStopText } from '../demo/app/announce.js'; import { voiceKey } from '../demo/voice-key.js';
const root = join(dirname(fileURLToPath(import.meta.url)), '..'), OUT = join(root, 'demo/voice'), J = f => JSON.parse(readFileSync(join(root, 'demo/app', f), 'utf8')), run = promisify(execFile);
const args = process.argv.slice(2), engine = args.includes('--engine') ? args[args.indexOf('--engine') + 1] : 'http://127.0.0.1:50021', VOICES = { n: 2, B: 11 }; // 四国めたん, 玄野武宏
const c = J('content.json'), exams = J('exams.json').N5, lines = new Map(), byWord = new Map(c.items.filter(i => i.word).map(i => [i.word, i])), ja = s => /[ぁ-ヶ一-龠]/.test(s || '');
// what: the text as spoken. read: how it should sound, where the course says. src: the same with readings marked.
const put = (text, { read, src, who = 'n', kana } = {}) => { if (!ja(text)) return; const k = voiceKey(text + (kana ? '|' + kana : ''), who); if (!lines.has(k)) lines.set(k, { text: text.trim(), read, src, who, kana }); };
const marked = (src, who) => { if (!ja(src)) return; src = src.replace(/[{}]/g, ''); const toks = parseTokens(src); put(plain(src), { src, who, read: toks.filter(t => !t.punct).map(t => t.segs.map(s => s.r ?? s.t).join('')).join('') }); for (const t of toks) if (!t.punct && ja(t.lemma)) { const i = byWord.get(t.lemma); put(t.lemma, { read: i?.kana || (t.lemma === t.surface ? t.segs.map(s => s.r ?? s.t).join('') : undefined) }); } };
for (const i of c.items) {
  if (i.kind === 'kana') put(i.char, { read: i.char }); else if (i.kind === 'kanji') { put(i.kun[0] || i.on[0], {}); }
  else if (i.kind === 'grammar') for (const e of i.examples) marked(e.jp); else put(i.word || i.phrase, { read: i.kana });
}
for (const j of c.journeys) for (const s of Object.values(j.scenes)) for (const l of s.steps) { if (l.jp) marked(l.jp); for (const o of l.choices || []) marked(o.jp); }
for (const m of MANGA) { const all = [...m.panels, ...(m.pick?.options || m.pick || []).flatMap?.(o => o.panels || []) || []]; for (const p of all) for (const l of p.say || []) marked(l[2]); for (const o of m.pick?.options || (Array.isArray(m.pick) ? m.pick : [])) if (o.jp) marked(o.jp); }
for (const q of Array.isArray(exams) ? exams : Object.values(exams).flat()) for (const l of q.script || []) put(l.text, { who: l.voice === 'B' ? 'B' : 'n' });
for (const q of (Array.isArray(exams) ? exams : Object.values(exams).flat()).filter(q => q.spokenOptions)) q.options.forEach((o, i) => put(`${['いち', 'に', 'さん', 'よん'][i]}。${o}`));
for (const [a] of [['赤い'], ['青い'], ['緑の'], ['黄色い'], ['白い'], ['黒い'], ['茶色の']]) put(`${a}電車に乗ってください。`);
for (const t of ['いってらっしゃい', '次は、各駅。各駅です。', 'こんにちは', 'あ', 'ちょうどですね。ありがとうございます。']) put(t);
for (const g of Object.values(GOODS)) marked(g[0]);
// Announcements and prices the games make up as they go
for (let h = 5; h <= 12; h++) for (const m of [0, 5, 10, 15, 20, 30, 40, 45, 50]) put(`次の電車は、${h}時${m === 30 ? '半' : m ? m + '分' : ''}です。`);
for (let p = 1; p <= 14; p++) put(`電車は${p}番線から出ます。`); for (let n = 12; n <= 98; n++) for (const x of [10, 100]) put(`${n * x}円になります。`);
for (let n = 10; n <= 2500; n += 10) put(`お会計は${n}円です。`); for (let n = 10; n <= 1000; n += 10) put(`${n}円のお返しです。`);
const toKata = s => s.replace(/[ぁ-ゖ]/g, x => String.fromCharCode(x.charCodeAt(0) + 96));
for (const p of c.pitch || []) { const b = [...toKata(p.kana + 'が')]; b.splice(p.accent || b.length, 0, "'"); put(p.word + 'が', { kana: b.join('') }); }
// Each quest is played many times by an imaginary visitor who answers at random, to hear every line in it.
const rnd = a => a[Math.random() * a.length | 0];
for (const q of QUESTS) for (let k = 0; k < 1500; k++) { const base = {
  pick: rnd, shuffle: a => [...a].sort(() => Math.random() - .5), chance: p => Math.random() < p, say: async (w, t) => marked(t), choose: async (p, o) => { const x = rnd(o); if (/[ぁ-ヶ]/.test(x.jp)) marked(x.jp); return x.value ?? x.v ?? x; },
  shop: async ({ list, shelf, sale }) => { const items = Math.random() < .5 ? [...list] : shelf.filter(() => Math.random() < .35); if (!items.length) items.push(shelf[0]); return { items, total: items.reduce((a, x) => a + GOODS[x][2] / (x === sale ? 2 : 1), 0), sale }; },
  pay: async () => rnd(['ic', 'exact', 'change']), board: async t => { const g = rnd(t); return g.track; }, blank: async (p, t, o, a) => { marked(t.replace('＿＿', a)); return Math.random() < .5; } };
  await q.play(new Proxy(base, { get: (o, n) => o[n] ?? (async () => undefined) })).catch(e => { if (!k) console.log(q.id, e.message); }); }
// Switch the track has its own sentences, written with the particle in braces.
const track = /^const P = (\[.*\]);$/m.exec(readFileSync(join(root, 'demo/app/games.js'), 'utf8')); if (!track) throw new Error('No sentences found for Switch the track'); for (const [t] of new Function('return ' + track[1])()) { const x = t.replace(/[{}]/g, ''); put(x, { read: x.replace(/ /g, '') }); }
for (let p = 1; p <= 14; p++) put(`${p}番線`);
const { STOPS } = await import('../src/page.mjs'); for (const [, jp] of STOPS) put(nextStopText(jp)); // the front page's stops
for (const [src] of LINES_ON_BOARD) marked(src); for (const st of c.stations) put(nextStopText(st.jp));
const BASIC = ['polite', 'politeNeg', 'te', 'past', 'neg', 'want', 'adjNeg', 'adjPast', 'adjTe', 'adjAdv']; // the forms the demo's verb workshop asks for
for (const v of c.items.filter(i => i.kind === 'vocab' && (['v1', 'v5', 'vk', 'adj-i', 'adj-na'].includes(i.pos) || (i.pos === 'vs' && i.kana.endsWith('する'))))) for (const [f, x] of Object.entries(conjugate(v.kana, v.pos))) if (BASIC.includes(f)) put(x, { read: x });
console.log(`${lines.size} lines`); const by = [...lines.values()]; console.log('sentences', by.filter(l => l.text.length > 8).length, 'letters', by.reduce((n, l) => n + l.text.length, 0));
if (args.includes('--list')) { writeFileSync(args[args.indexOf('--list') + 1] || '/dev/stdout', by.map(l => [l.who, l.text, l.read || '', l.kana || ''].join('\t')).join('\n')); process.exit(); }

// How the engine would say it against how the course says it is read, with spelling differences that sound the same ironed out.
const ROW = { ア: 'アカサタナハマヤラワガザダバパャァ', イ: 'イキシチニヒミリギジビピィ', ウ: 'ウクスツヌフムユルグズブプュゥ', エ: 'エケセテネヘメレゲゼデベペェ', オ: 'オコソトノホモヨロゴゾドボポョォ' }, vowel = ch => Object.keys(ROW).find(v => ROW[v].includes(ch));
const sound = s => { let o = ''; for (let ch of toKata(String(s)).replace(/ヲ/g, 'オ').replace(/ヅ/g, 'ズ').replace(/ヂ/g, 'ジ').replace(/ヘ/g, 'エ').replace(/ハ/g, 'ワ').replace(/[^ァ-ヶー]/g, '')) { const v = vowel(o.at(-1)); if (ch === 'ー' && v) ch = v; if (ch === 'ウ' && v === 'オ') ch = 'オ'; if (ch === 'イ' && v === 'エ') ch = 'エ'; o += ch; } return o; };
const post = async (path, q, body) => { const r = await fetch(engine + path + '?' + new URLSearchParams(q), { method: 'POST', ...(body && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }), signal: AbortSignal.timeout(90000) }); if (!r.ok) throw new Error(path + ' ' + r.status); return r; };
const ask = async (text, id) => (await post('/audio_query', { speaker: id, text })).json(), heard = q => sound(q.accent_phrases.flatMap(p => p.moras.map(m => m.text)).join(''));
const odd = [];
async function record(key, l) {
  const file = join(OUT, key.slice(0, 1), key + '.mp3'); if (existsSync(file)) return false; const id = VOICES[l.who]; let q = await ask(l.text, id);
  if (l.kana) q.accent_phrases = await (await post('/accent_phrases', { speaker: id, is_kana: 'true', text: l.kana })).json();
  else if (l.read && heard(q) !== sound(l.read)) {
    let best = null; // spell out as few words as it takes for the reading to come out right
    if (l.src) { const toks = parseTokens(l.src), say = (t, k) => k ? t.segs.map(s => s.r ?? s.t).join('') : t.surface, kanji = toks.map((t, i) => (!t.punct && t.segs.some(s => s.r) ? i : -1)).filter(i => i >= 0), spell = set => toks.map((t, i) => say(t, set.has(i))).join('');
      for (const i of kanji) { const x = await ask(spell(new Set([i])), id); if (heard(x) === sound(l.read)) { best = x; break; } } if (!best) { const x = await ask(spell(new Set(kanji)), id); if (heard(x) === sound(l.read)) best = x; } }
    else { const x = await ask(l.read, id); if (heard(x) === sound(l.read)) best = x; }
    if (best) q = best; else odd.push([l.text, l.read, heard(q)].join('  '));
  }
  const wav = Buffer.from(await (await post('/synthesis', { speaker: id }, q)).arrayBuffer()); mkdirSync(dirname(file), { recursive: true });
  const p = run('ffmpeg', ['-v', 'error', '-y', '-i', 'pipe:0', '-af', 'alimiter=limit=0.5:level=false', '-ar', '24000', '-ac', '1', '-b:a', '40k', '-map_metadata', '-1', file]); p.child.stdin.end(wav); await p; return true;
}
const jobs = [...lines], total = jobs.length; let made = 0, n = 0, failed = 0;
await Promise.all([0, 1, 2].map(async () => { for (let j; (j = jobs.shift());) { try { if (await record(...j)) made++; } catch (e) { failed++; console.log('failed', j[1].text, e.message); } if (!(++n % 500)) console.log(`${n} of ${total}`); } }));
let gone = 0; if (!failed) for (const d of readdirSync(OUT, { withFileTypes: true })) if (d.isDirectory()) for (const f of readdirSync(join(OUT, d.name))) if (!lines.has(f.replace('.mp3', ''))) { unlinkSync(join(OUT, d.name, f)); gone++; }
writeFileSync(join(OUT, 'README.md'), '# Voice\n\nMade with VOICEVOX by tools/record-voice.mjs. These recordings are **not** covered by the rest of the repository\'s licenses. Use them under the terms of [VOICEVOX and each voice](https://github.com/VOICEVOX/voicevox_vvm/blob/main/TERMS.txt), and credit them:\n\n- VOICEVOX:四国めたん\n- VOICEVOX:玄野武宏\n');
if (odd.length) console.log(`${odd.length} readings to check by hand:\n` + odd.join('\n')); console.log(`Recorded ${made}, already had ${total - made - failed}, removed ${gone}, failed ${failed}.`); process.exitCode = failed ? 1 : 0;
