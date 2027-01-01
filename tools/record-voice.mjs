// Records everything the demo can say, with VOICEVOX running on this computer. Only new lines are recorded. --redo records again the lines beat.js puts right.
// The demo's clips are 32 kbps to keep the website small. Full-quality ones come from the app's scripts/record-voice.js.
//   node tools/record-voice.mjs [--list] [--redo] [--engine http://127.0.0.1:50021]
import { execFile } from 'node:child_process'; import { promisify } from 'node:util';
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, unlinkSync, writeFileSync } from 'node:fs'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
import { fixed, oneBeat, plan, spelled } from './beat.mjs'; import { letter, parseTokens, plain } from '../demo/app/text.js'; import { QUESTS, FARES, GOODS } from '../demo/app/quests.js'; import { MANGA } from '../demo/app/manga-data.js'; import { conjugate, FORMS } from '../demo/app/conj.js'; import { LINES_ON_BOARD, nextStopText } from '../demo/app/announce.js'; import { voiceKey } from '../demo/voice-key.js'; import { CAST, ROLE } from '../demo/app/cast.js'; import { TALKS } from '../demo/app/exchanges.js'; import { questLines } from './quest-lines.mjs';
const root = join(dirname(fileURLToPath(import.meta.url)), '..'), OUT = join(root, 'demo/voice'), J = f => JSON.parse(readFileSync(join(root, 'demo/app', f), 'utf8')), run = promisify(execFile);
const args = process.argv.slice(2), engine = args.includes('--engine') ? args[args.indexOf('--engine') + 1] : 'http://127.0.0.1:50021', VOICES = Object.fromEntries(Object.entries(CAST).map(([k, [id]]) => [k, id]));
const c = J('content.json'), exams = J('exams.json').N5, lines = new Map(), byWord = new Map(c.items.filter(i => i.word).map(i => [i.word, i])), ja = s => /[ぁ-ヶ一-龠]/.test(s || '');
// what: the text as spoken. read: how it should sound, where the course says. src: the same with readings marked.
const put = (text, { read, src, who = 'n', kana } = {}) => { if (!ja(text)) return; const k = voiceKey(text + (kana ? '|' + kana : ''), who); if (!lines.has(k)) lines.set(k, { text: text.trim(), read, src, who, kana }); };
const marked = (src, who) => { if (!ja(src)) return; src = src.replace(/[{}]/g, ''); const toks = parseTokens(src); put(plain(src), { src, who, read: toks.filter(t => !t.punct).map(t => t.segs.map(s => s.r ?? s.t).join('')).join('') }); for (const t of toks) if (!t.punct && ja(t.lemma)) { const i = byWord.get(t.lemma); put(t.lemma, { read: i?.kana || (t.lemma === t.surface ? t.segs.map(s => s.r ?? s.t).join('') : undefined) }); } };
for (const i of c.items) {
  if (i.kind === 'kana') { put(i.char, { read: i.char }); put(letter(i.char)); } else if (i.kind === 'kanji') { put(i.kun[0] || i.on[0], {}); }
  else if (i.kind === 'grammar') for (const e of i.examples) marked(e.jp); else { put(i.word || i.phrase, { read: i.kana }); for (const e of i.examples || []) marked(e.jp); }
}
for (const j of c.journeys) for (const s of Object.values(j.scenes)) for (const l of s.steps) { if (l.jp) marked(l.jp); for (const o of l.choices || []) marked(o.jp); }
// Conversations, radio and the newspaper, in each speaker's own voice, and the short exchanges in lessons.
const voiceOf = who => c.spoken.people[who].voice, tapped = t => { if (!t.punct && ja(t.lemma)) put(t.lemma, { read: byWord.get(t.lemma)?.kana || (t.lemma === t.surface ? t.kana : undefined) }); };
for (const t of [...c.spoken.talks, ...c.spoken.radio]) { for (const l of t.lines) marked(l.jp, voiceOf(l.who)); for (const a of t.also || []) marked(a.jp); for (const a of t.ask) for (const x of [a.q, a.right, ...a.wrong]) if (ja(x) && !/[a-z]{2}/i.test(x)) for (const k of parseTokens(x)) tapped(k); }
for (const t of c.spoken.news) { for (const l of t.lines) marked(l.jp, voiceOf(t.by)); for (const x of [t.talk, ...t.talk.say]) marked(x.jp); for (const x of [t.title, ...t.heads.map(x => x.jp), ...(t.chart ? [t.chart.jp, ...t.chart.rows.map(r => r.jp)] : []), ...t.ask.flatMap(a => [a.q, a.right, ...a.wrong])]) for (const k of parseTokens(x)) tapped(k); }
for (const t of TALKS.filter(t => t.level === 'N5')) { marked(t.a); marked(t.b); }
for (const m of MANGA) { const all = [...m.panels, ...(m.pick?.options || m.pick || []).flatMap?.(o => o.panels || []) || []]; for (const p of all) for (const l of p.say || []) marked(l[2], ROLE[l[1]]); for (const o of m.pick?.options || (Array.isArray(m.pick) ? m.pick : [])) if (o.jp) marked(o.jp); }
for (const q of Array.isArray(exams) ? exams : Object.values(exams).flat()) for (const l of q.script || []) put(l.text, { who: l.voice === 'B' ? 'B' : 'n' });
for (const q of (Array.isArray(exams) ? exams : Object.values(exams).flat()).filter(q => q.spokenOptions)) q.options.forEach((o, i) => put(`${['いち', 'に', 'さん', 'よん'][i]}。${o}`));
for (const [a] of [['赤い'], ['青い'], ['緑の'], ['黄色い'], ['白い'], ['黒い'], ['茶色の']]) put(`${a}電車に乗ってください。`);
for (const t of ['いってらっしゃい', '次は、各駅。各駅です。', 'こんにちは', 'あ']) put(t);
for (const g of Object.values(GOODS)) marked(g[0]);
// Announcements and prices the games make up as they go
for (let h = 5; h <= 12; h++) for (const m of [0, 5, 10, 15, 20, 30, 40, 45, 50]) put(`次の電車は、${h}時${m === 30 ? '半' : m ? m + '分' : ''}です。`);
for (let p = 1; p <= 14; p++) put(`電車は${p}番線から出ます。`); for (let n = 12; n <= 98; n++) for (const x of [10, 100]) put(`${n * x}円になります。`);
const toKata = s => s.replace(/[ぁ-ゖ]/g, x => String.fromCharCode(x.charCodeAt(0) + 96));
for (const p of c.pitch || []) { const b = [...toKata(p.kana + 'が')]; b.splice(p.accent || b.length, 0, "'"); put(p.word + 'が', { kana: b.join('') }); }
await questLines({ QUESTS, FARES, GOODS, ROLE, put, marked });
// Switch the track has its own sentences, written with the particle in braces.
const track = /^const P = (\[.*\]);$/m.exec(readFileSync(join(root, 'demo/app/games.js'), 'utf8')); if (!track) throw new Error('No sentences found for Switch the track'); for (const [t] of new Function('return ' + track[1])()) { const x = t.replace(/[{}]/g, ''); put(x, { read: x.replace(/ /g, '') }); }
for (let p = 1; p <= 14; p++) { put(`${p}番線`); put(`${p}番線で待ちます。`); }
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
const ask = (text, id) => plan(post, id, text), heard = q => sound(q.accent_phrases.flatMap(p => p.moras.map(m => m.text)).join(''));
const odd = [];
async function record(key, l) {
  const file = join(OUT, key.slice(0, 1), key + '.mp3'), again = args.includes('--redo') && !l.kana && ((l.read || l.text).length < 3 || spelled(l.text) !== l.text || spelled(l.read || '') !== (l.read || '')); if (existsSync(file) && !again) return false; const id = VOICES[l.who]; let q = await ask(l.text, id);
  if (l.kana) q.accent_phrases = await (await post('/accent_phrases', { speaker: id, is_kana: 'true', text: l.kana })).json();
  else if (l.read && heard(q) !== sound(l.read)) {
    let best = null; // spell out as few words as it takes for the reading to come out right
    if (l.src) { const toks = parseTokens(l.src), say = (t, k) => k ? t.segs.map(s => s.r ?? s.t).join('') : t.surface, kanji = toks.map((t, i) => (!t.punct && t.segs.some(s => s.r) ? i : -1)).filter(i => i >= 0), spell = set => toks.map((t, i) => say(t, set.has(i))).join('');
      for (const i of kanji) { const x = await ask(spell(new Set([i])), id); if (heard(x) === sound(l.read)) { best = x; break; } } if (!best) { const x = await ask(spell(new Set(kanji)), id); if (heard(x) === sound(l.read)) best = x; } }
    else { const x = await ask(l.read.replace(/(?<=^ひと)は(?=こ)/, 'ハ'), id); if (heard(x) === sound(l.read)) best = x; }
    if (best) q = best; else odd.push([l.text, l.read, heard(q)].join('  '));
  }
  const short = l.kana ? null : await oneBeat(post, id, l.text, q); if (again && !short && !fixed.has(q) && existsSync(file)) return false;
  const wav = short || Buffer.from(await (await post('/synthesis', { speaker: id }, q)).arrayBuffer()); mkdirSync(dirname(file), { recursive: true });
  const p = run('ffmpeg', ['-v', 'error', '-y', '-i', 'pipe:0', '-af', 'volume=6dB,alimiter=limit=0.7:level=false', '-ar', '24000', '-ac', '1', '-b:a', '32k', '-write_xing', '0', '-id3v2_version', '0', '-map_metadata', '-1', '-f', 'mp3', file + '.part']); p.child.stdin.end(wav); await p; renameSync(file + '.part', file); return true;
}
const jobs = [...lines], total = jobs.length; let made = 0, n = 0, failed = 0;
await Promise.all([0, 1, 2].map(async () => { for (let j; (j = jobs.shift());) { try { if (await record(...j)) made++; } catch (e) { failed++; console.log('failed', j[1].text, e.message); } if (!(++n % 500)) console.log(`${n} of ${total}`); } }));
let gone = 0; if (!failed) for (const d of readdirSync(OUT, { withFileTypes: true })) if (d.isDirectory()) for (const f of readdirSync(join(OUT, d.name))) if (!lines.has(f.replace('.mp3', ''))) { unlinkSync(join(OUT, d.name, f)); gone++; }
writeFileSync(join(OUT, 'README.md'), '# Voice\n\nMade with VOICEVOX by tools/record-voice.mjs. These recordings are **not** covered by the rest of the repository\'s licenses. Use them under the terms of [VOICEVOX and each voice](https://github.com/VOICEVOX/voicevox_vvm/blob/main/TERMS.txt), and credit them:\n\n' + Object.values(CAST).map(([, n]) => `- VOICEVOX:${n}\n`).join(''));
if (odd.length) console.log(`${odd.length} readings to check by hand:\n` + odd.join('\n')); console.log(`Recorded ${made}, already had ${total - made - failed}, removed ${gone}, failed ${failed}.`); process.exitCode = failed ? 1 : 0;
