// Cuts the app's speech model into pieces for demo/listening/, because GitHub turns away files over 100 MB.
//   node tools/listening.mjs <path to a Kakueki checkout> <folder with sounds.onnx and runtime.wasm>
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const [from, dir] = process.argv.slice(2), out = join(dirname(fileURLToPath(import.meta.url)), '../demo/listening'), PIECE = 45e6, sum = b => createHash('sha256').update(b).digest('hex'), spec = JSON.parse(readFileSync(join(from, 'server/listening.json'), 'utf8')), files = [];
rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
for (const f of spec.files) {
  const whole = readFileSync(join(dir, f.name)); if (whole.length !== f.bytes || sum(whole) !== f.sha256) throw new Error(f.name + ' isn\'t the file the app expects.');
  for (let i = 0; i * PIECE < whole.length; i++) { const b = whole.subarray(i * PIECE, (i + 1) * PIECE), name = whole.length > PIECE ? f.name.replace('.', `-${i + 1}.`) : f.name; writeFileSync(join(out, name), b); files.push({ name, bytes: b.length, sha256: sum(b) }); }
}
writeFileSync(join(out, 'list.json'), JSON.stringify({ ready: true, available: true, busy: false, version: spec.version, files }, null, 2) + '\n'); console.log(`${files.length} files, ${Math.round(files.reduce((n, f) => n + f.bytes, 0) / 1e6)} MB`);
