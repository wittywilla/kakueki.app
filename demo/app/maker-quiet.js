// The first thing the preview loads. It keeps everything a preview does to itself: nothing is stored, nothing is sent, and it never takes the cursor from the lesson being written.
const from = window.parent, kept = new Map(), get = k => { try { return from.localStorage.getItem(k); } catch { return null; } };
for (const k of ['kk-mute', 'kk-sfx', 'kk-voices', 'kk-keys', 'kk-ime']) { const v = get(k); if (v !== null) kept.set(k, v); }
Object.defineProperty(window, 'localStorage', { configurable: true, value: { getItem: k => (kept.has(k) ? kept.get(k) : null), setItem: (k, v) => void kept.set(k, String(v)), removeItem: k => void kept.delete(k), clear: () => kept.clear() } });
const ask = window.fetch.bind(window), reply = x => Promise.resolve(new Response(JSON.stringify(x), { status: 200, headers: { 'Content-Type': 'application/json' } }));
window.fetch = (url, o = {}) => { const u = String(url?.url || url); if ((o.method || 'GET') === 'GET' && !/^\/api\/(?!tts|voices)/.test(u)) return ask(url, o); const d = window.kkState || {}; return u.startsWith('/api/state') ? reply(d) : reply({ cards: [], progress: d.progress, wallet: d.wallet, scenes: {}, journeys: {}, ok: true }); };
// Typing beside the preview would be impossible if it took the focus with every change.
const focus = HTMLElement.prototype.focus; HTMLElement.prototype.focus = function (o) { if (window.kkLive || document.hasFocus()) focus.call(this, o); };
