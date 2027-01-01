// Records how each character's name is said, and the line each of them says, for the bios on the home page. Needs VOICEVOX running on this computer, and ffmpeg.
//   node tools/names.mjs [http://127.0.0.1:50021]
import { execFileSync } from 'node:child_process'; import { mkdirSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
import { CAST } from '../demo/app/cast.js';
const engine = process.argv[2] || 'http://127.0.0.1:50021', out = fileURLToPath(new URL('../sounds/names/', import.meta.url)); mkdirSync(out, { recursive: true });
// The mark after a sound is where the pitch drops.
const NAMES = { mike: ['n', "ミ'ケ"], ponkotsu: ['P', "ポンコツ'/サ'ンゴオ"], mimi: ['T', "ミ'ミ"], penda: ['C', "ペンダカカリ'チョオ"], kumada: ['U', "クマダブ'チョオ"], maimai: ['G', "マイマイ'"] };
// What each one says, as it's written in FRIENDS (src/page.mjs). `quote-` goes in front of these files' names.
const LINES = { mike: 'いっしょに行こう！ゆっくりでいいよ。', ponkotsu: 'カードは持っていません。でも、口からきっぷが出ます。', mimi: '電車の音が大好きです。', penda: 'カードのペンギンじゃないです。事務のペンギンです。', kumada: 'はちみつは、仕事のあとで食べます。', maimai: '急いで来ました。三日かかりました。' };
// Where the engine puts the pitch in the wrong place.
const FIX = { penda: "カ'アドノ/ペンギンジャナ'イデ_ス、ジ'ムノ/ペンギンデ'_ス" };
const post = async (path, q, body) => { const r = await fetch(`${engine}${path}?${new URLSearchParams(q)}`, { method: 'POST', ...(body && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }) }); if (!r.ok) throw new Error(`${path}: ${r.status} ${await r.text()}`); return r; };
async function record(file, who, { kana, text }) {
  const speaker = CAST[who][0], q = await (await post('/audio_query', { speaker, text: text || 'あ' })).json(); if (kana) q.accent_phrases = await (await post('/accent_phrases', { speaker, is_kana: 'true', text: kana })).json(); q.speedScale = .9; for (const p of q.accent_phrases) if (p.pause_mora) p.pause_mora.vowel_length = Math.min(p.pause_mora.vowel_length, .5); // some voices stop for a whole second
  const wav = Buffer.from(await (await post('/synthesis', { speaker }, q)).arrayBuffer());
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', 'pipe:0', '-af', 'volume=6dB,alimiter=limit=0.7:level=false', '-ar', '24000', '-ac', '1', '-b:a', '40k', '-map_metadata', '-1', '-f', 'mp3', out + file + '.mp3'], { input: wav }); console.log(file, CAST[who][1], kana || q.kana);
}
for (const [id, [who, kana]] of Object.entries(NAMES)) { await record(id, who, { kana }); await record('quote-' + id, who, { text: LINES[id], kana: FIX[id] }); }
