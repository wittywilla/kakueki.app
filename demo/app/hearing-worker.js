// Runs the speech model away from the page, so nothing freezes while it listens. Recordings never leave the device.
import { env, InferenceSession, Tensor } from './ort.js';
import { chances, check } from './phones.js';
let model = null;
// Every recording is brought to about the same loudness first, and gets a little silence at each end.
function ready(pcm) {
  const size = 320, loud = []; for (let i = 0; i + size <= pcm.length; i += size) { let s = 0; for (let j = i; j < i + size; j++) s += pcm[j] * pcm[j]; loud.push(Math.sqrt(s / size)); }
  loud.sort((a, b) => b - a); const top = loud[loud.length >> 3] || 0, gain = top > 1e-4 ? Math.min(30, .12 / top) : 1, out = new Float32Array(pcm.length + 9600); for (let i = 0; i < pcm.length; i++) out[i + 4800] = Math.max(-1, Math.min(1, pcm[i] * gain)); return out;
}
self.onmessage = async ({ data: m }) => {
  try {
    if (m.runtime) {
      env.wasm.wasmBinary = m.runtime; env.wasm.numThreads = self.crossOriginIsolated ? Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1)) : 1; env.logLevel = 'error';
      model = await InferenceSession.create(new Uint8Array(m.model), { executionProviders: ['wasm'] }); return postMessage({ id: m.id, ok: true });
    }
    const x = ready(m.pcm), out = await model.run({ [model.inputNames[0]]: new Tensor('float32', x, [1, x.length]) }), t = out[model.outputNames[0]]; postMessage({ id: m.id, ok: true, result: check(chances(t.data), m.kana) });
  } catch (e) { postMessage({ id: m.id, error: String(e?.message || e) }); }
};
