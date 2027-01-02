// Sound-by-sound listening: fetching its files once, keeping them on this device, and asking the worker how a line went.
import { h, fill, api, S } from './core.js';
const BOX = 'kakueki-listening', where = f => `listening/${f.name}?v=${f.sha256.slice(0, 12)}`, mb = b => Math.round(b / 1e6) + ' MB';
let info = null, worker = null, waking = null, next = 1, broken = false; const waiting = new Map(), flag = on => { try { on === undefined || localStorage.setItem('kk-hearing', on ? '1' : '0'); return localStorage.getItem('kk-hearing'); } catch { return null; } };
// The model needs about half a gigabyte of memory while it runs, so the smallest phones keep the lighter check.
// The model also needs SIMD. This is the smallest piece of code that uses it. Some browsers with SIMD still can't start the model (iOS 17.0 is one), and only trying it shows which.
const simd = () => WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11]));
const inside = () => !!S.user?.inside, able = () => (inside() || 'caches' in self) && typeof Worker === 'function' && typeof WebAssembly === 'object' && simd() && !(navigator.deviceMemory < 3);
// A browser that couldn't start these files is remembered for a month, so it isn't made to load them again each time. An update to either means another try.
const NO = 'kk-hearing-no', files = () => info.files.map(f => f.sha256.slice(0, 8)).join() + navigator.userAgent;
const refused = on => { try { if (on) localStorage.setItem(NO, JSON.stringify([files(), Date.now()])); if (on === false) localStorage.removeItem(NO); const [what, when] = JSON.parse(localStorage.getItem(NO)) || []; return !!info && what === files() && Date.now() - when < 30 * 864e5; } catch { return false; } };
export const askListening = async () => (info = await api('listening'));
// The app that carries everything has the files beside it, so there's nothing to download and no second copy.
async function held() { if (!info?.files.length) return null; if (inside()) { const all = await Promise.all(info.files.map(f => fetch('/listening/' + f.name))); return all.every(r => r.ok) ? all : null; } const box = await caches.open(BOX), all = await Promise.all(info.files.map(f => box.match(where(f)))); return all.every(Boolean) ? all : null; }
export async function hearingState() { if (!able()) return 'unable'; if (broken) return 'broken'; try { await askListening(); } catch { return 'unknown'; } if (refused()) return 'broken'; if (inside()) return info.files.length ? 'here' : 'none'; if (await held()) return 'here'; return info.ready ? 'offered' : info.available && S.user?.owner ? 'owner' : 'none'; }
// Keeps the files. tell(done, total) follows along. Every byte is checked before anything is saved.
async function keep(tell, signal) {
  const box = await caches.open(BOX), total = info.files.reduce((n, f) => n + f.bytes, 0); let done = 0; navigator.storage?.persist?.().catch(() => {});
  const room = await navigator.storage?.estimate?.().catch(() => null); if (room?.quota && room.quota - room.usage < total * 1.1) throw new Error(`There isn't enough room on this device. It needs about ${mb(total)}.`);
  for (const f of info.files) {
    if (await box.match(where(f))) { done += f.bytes; continue; } const r = await fetch(where(f), { signal }); if (!r.ok || !r.body) throw new Error('The download stopped. Try again.');
    const bytes = new Uint8Array(f.bytes), from = r.body.getReader(); let n = 0; for (;;) { const { value, done: end } = await from.read(); if (end) break; if (n + value.length > f.bytes) throw new Error('The download is damaged. Try again.'); bytes.set(value, n); n += value.length; done += value.length; tell(done, total); }
    const sum = [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))].map(x => x.toString(16).padStart(2, '0')).join(''); if (n !== f.bytes || sum !== f.sha256) throw new Error('The download is damaged. Try again.');
    await box.put(where(f), new Response(bytes, { headers: { 'Content-Type': 'application/octet-stream' } }));
  }
  const good = new Set(info.files.map(f => new URL(where(f), location.href).href)); for (const k of await box.keys()) if (!good.has(k.url)) await box.delete(k); flag(true);
}
export async function forget() { worker?.terminate(); worker = waking = null; await caches.delete(BOX); flag(false); }
const ask = (m, move = []) => new Promise((ok, no) => { const id = next++; waiting.set(id, { ok, no }); worker.postMessage({ ...m, id }, move); });
// Starts the model if its files are here. Gives back false when they aren't, or when this device can't run it.
export function wake() {
  if (broken || !able() || (inside() ? flag() === '0' : flag() !== '1')) return Promise.resolve(false);
  return waking ??= (async () => {
    if (!info) await askListening().catch(() => {}); if (refused()) return false; const got = await held(); if (!got) return false; const parts = await Promise.all(got.map(r => r.arrayBuffer())), runtime = parts.pop(), model = parts.length > 1 ? await new Blob(parts).arrayBuffer() : parts[0]; // the runtime is always last, and a big model may come in pieces
    worker = new Worker(new URL('./hearing-worker.js', import.meta.url), { type: 'module' }); worker.onmessage = ({ data: m }) => { const w = waiting.get(m.id); waiting.delete(m.id); if (m.error) w?.no(new Error(m.error)); else w?.ok('result' in m ? m.result : true); };
    worker.onerror = e => { e.preventDefault?.(); broken = true; for (const w of waiting.values()) w.no(new Error('The listening model stopped.')); waiting.clear(); worker?.terminate(); worker = null; };
    // Running out of room can be a passing thing, so that isn't remembered.
    await ask({ runtime, model }, [runtime, model]).catch(e => { if (!/memory|alloc|abort|stopped/i.test(e.message)) refused(true); throw e; }); return true;
  })().catch(e => { console.warn('Sound-by-sound listening isn\'t available: ' + e.message); broken = true; worker?.terminate(); worker = null; return false; });
}
// How a recording (16 kHz) went, sound by sound, or null if this device has to rely on the lighter check.
export async function listenClosely(pcm, kana, patience = 20000) { if (!await wake()) return null; let t; try { return await Promise.race([ask({ pcm, kana }), new Promise(r => { t = setTimeout(r, patience, null); })]); } catch { return null; } finally { clearTimeout(t); } }

// The offer, its progress, and what's there. Used in Settings and the first time someone speaks. onReady runs when it can be used.
export function hearingBox({ onReady, short = false } = {}) {
  const box = h('div.getvoice.hearing', h('p.muted', 'Checking…')), bar = h('progress', { 'aria-label': 'Downloading' }), count = h('small'), live = h('p.vh', { role: 'status' }); let stop = null;
  const btn = (t, f, c = '.main') => h('button.btn' + c, { type: 'button', onclick: f }, t), size = () => mb(info.files.reduce((n, f) => n + f.bytes, 0)), put = (...x) => fill(box, ...x, live), progress = (d, t, what) => { bar.max = t; bar.value = d; count.textContent = `${what} ${mb(d)} of ${mb(t)}`; };
  async function get() {
    stop = new AbortController(); live.textContent = 'Downloading.'; put(h('p', h('strong', 'Downloading…'), ' You can carry on meanwhile.'), bar, count, btn('Cancel', () => stop.abort(), '.quiet')); progress(0, 1, '');
    try {
      if (!info.ready) { await api('admin/get-listening', {}); for (;;) { await new Promise(r => setTimeout(r, 1000)); if (stop.signal.aborted) throw new DOMException('', 'AbortError'); const s = await askListening(); if (s.error && !s.busy) throw new Error(s.error); if (s.ready) break; progress(s.done, s.bytes, 'To your server:'); } }
      await keep((d, t) => progress(d, t, 'To this device:'), stop.signal); broken = false; waking = null; refused(false); put(h('p', 'Getting it ready…')); if (!await wake()) throw new Error('This device couldn\'t run it, so Kakueki will keep using its simpler check.'); live.textContent = 'Ready.'; await show(); onReady?.();
    } catch (e) { const off = e.name === 'AbortError'; live.textContent = off ? 'Cancelled.' : ''; if (off) return show(); put(h('p.err', { role: 'alert' }, /[a-z]\./.test(e.message) ? e.message : 'The download stopped. Try again.'), btn('Try again', get)); }
  }
  async function show() {
    const s = await hearingState();
    if (s === 'here') { if (flag() === null) flag(true); const off = () => { worker?.terminate(); worker = waking = null; flag(false); show(); }; return flag() === '1' ? put(h('p', h('strong', 'Kakueki can hear every sound you make.'), ' It shows you which one to fix. Your voice never leaves this device.'), !short && (inside() ? btn('Turn it off', off, '.quiet') : btn(`Remove it (${size()})`, async () => { await forget(); show(); }, '.quiet'))) : put(btn('Turn it on', () => { flag(true); show(); })); }
    if (s === 'offered' || s === 'owner') return put(h('p', h('strong', 'Want Kakueki to hear every sound?'), ' It can then show you which one to fix. ', h('small', `One download of ${size()}, kept on this device. Your voice never leaves it.`)), btn(`Add it (${size()})`, get));
    if (short) return box.remove(); put(h('p.muted', s === 'none' && inside() ? 'This copy of Kakueki doesn\'t have sound-by-sound listening, so it uses a simpler check.' : s === 'none' ? 'Sound-by-sound listening isn\'t on this server yet. Its owner can add it.' : s === 'unknown' && !inside() ? 'This needs a connection to your server.' : 'This device can\'t run sound-by-sound listening, so Kakueki uses a simpler check.'));
  }
  setTimeout(show); return box;
}
