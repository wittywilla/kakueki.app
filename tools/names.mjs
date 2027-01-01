// Records how each character's name is said, for the bios on the home page. Needs VOICEVOX running on this computer, and ffmpeg.
//   node tools/names.mjs [http://127.0.0.1:50021]
import { execFileSync } from 'node:child_process'; import { mkdirSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
import { CAST } from '../demo/app/cast.js';
const engine = process.argv[2] || 'http://127.0.0.1:50021', out = fileURLToPath(new URL('../sounds/names/', import.meta.url)); mkdirSync(out, { recursive: true });
// The mark after a sound is where the pitch drops.
const NAMES = { mike: ['n', "ミ'ケ"], ponkotsu: ['P', "ポンコツ'/サ'ンゴオ"], mimi: ['T', "ミ'ミ"], penda: ['C', "ペンダカカリ'チョオ"], kumada: ['U', "クマダブ'チョオ"], maimai: ['G', "マイマイ'"] };
const post = async (path, q, body) => { const r = await fetch(`${engine}${path}?${new URLSearchParams(q)}`, { method: 'POST', ...(body && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }) }); if (!r.ok) throw new Error(`${path}: ${r.status} ${await r.text()}`); return r; };
for (const [id, [who, kana]] of Object.entries(NAMES)) {
  const speaker = CAST[who][0], q = await (await post('/audio_query', { speaker, text: 'あ' })).json(); q.accent_phrases = await (await post('/accent_phrases', { speaker, is_kana: 'true', text: kana })).json(); q.speedScale = .9;
  const wav = Buffer.from(await (await post('/synthesis', { speaker }, q)).arrayBuffer());
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', 'pipe:0', '-af', 'volume=6dB,alimiter=limit=0.7:level=false', '-ar', '24000', '-ac', '1', '-b:a', '40k', '-map_metadata', '-1', '-f', 'mp3', out + id + '.mp3'], { input: wav }); console.log(id, CAST[who][1], kana);
}
