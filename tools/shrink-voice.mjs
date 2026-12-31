// Makes the demo's voice clips smaller for the web: 32 kbps, nothing trimmed. Lower than that, MP3 starts to lose the hiss in す, し, つ and ち.
// The full-quality clips for the app, the server and the desktop version live in the app's voice/clips folder. A clip is only made smaller once its original is there.
//   node tools/shrink-voice.mjs [demo clips folder] [full-quality folder]
import { execFile } from 'node:child_process'; import { promisify } from 'node:util'; import { existsSync, readFileSync, readdirSync, renameSync, statSync } from 'node:fs'; import { dirname, join, resolve } from 'node:path'; import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..'), dir = resolve(process.argv[2] || join(root, 'demo/voice')), full = resolve(process.argv[3] || join(root, '../voice/clips')), run = promisify(execFile), KBPS = 32;
// The bitrate written in the first MP3 frame, after any ID3 tag. These are all 24 kHz clips (MPEG-2, layer 3).
const RATES = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160];
export const kbps = b => { let i = b.toString('latin1', 0, 3) === 'ID3' ? 10 + (b[6] << 21 | b[7] << 14 | b[8] << 7 | b[9]) : 0; for (; i < b.length - 2; i++) if (b[i] === 255 && (b[i + 1] & 0xFE) === 0xF2) return RATES[b[i + 2] >> 4]; return 0; };
const clips = readdirSync(dir, { withFileTypes: true }).filter(d => d.isDirectory()).flatMap(d => readdirSync(join(dir, d.name)).filter(f => f.endsWith('.mp3')).map(f => join(d.name, f))), size = () => clips.reduce((n, c) => n + statSync(join(dir, c)).size, 0);
const before = size(), missing = [], todo = [...clips]; let made = 0, already = 0;
await Promise.all([0, 1, 2, 3].map(async () => { for (let c; (c = todo.shift());) {
  const small = join(dir, c), original = join(full, c); if (kbps(readFileSync(small)) <= KBPS) { already++; continue; } if (!existsSync(original)) { missing.push(c); continue; }
  await run('ffmpeg', ['-v', 'error', '-y', '-i', original, '-ac', '1', '-ar', '24000', '-b:a', KBPS + 'k', '-compression_level', '0', '-write_xing', '0', '-id3v2_version', '0', '-map_metadata', '-1', '-f', 'mp3', small + '.part']); renameSync(small + '.part', small); made++;
} }));
console.log(`${clips.length} clips: ${made} made smaller, ${already} already small, ${missing.length} left alone because their original isn't in ${full}. ${(before / 1e6).toFixed(1)} MB before, ${(size() / 1e6).toFixed(1)} MB now.`); if (missing.length) process.exitCode = 1;
