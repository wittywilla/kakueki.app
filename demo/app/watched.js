// Which anime episodes someone has watched, and where they stopped. It belongs to the account. A change shows at once, waits on the device while there's no connection, and is sent later.
// Nothing here ever touches stamps, points or answers.
import { S, api, now } from './core.js';
import { ANIME } from './anime-list.js';
import { AT_ONCE } from './watched-rules.js';
const key = () => 'kk-watched-' + (S.user?.name || '').toLowerCase(), era = () => S.data?.era || '';
const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, write = (k, v) => { try { if (v) localStorage.setItem(k, JSON.stringify(v)); else localStorage.removeItem(k); } catch { spare.set(k, v); } }, spare = new Map(); // for browsers that won't keep anything
// Held by 'id what': { id, what, v, ts, era, sent }. sent: the server has it, but the copy of the account on this device is older than that. It goes once a newer copy comes.
let held = null, whose = null, sending = null, tell = null;
function rows() {
  if (!S.data) return {}; if (held && whose === S.data) return held; whose = S.data;
  held = Object.fromEntries(Object.entries(spare.get(key()) || read(key()) || {}).filter(([, r]) => (r.era || '') === era() && !(r.sent && r.sent <= S.data.now))); older(); return held;
}
// Places used to be kept on one device only, for whoever used it. They move to the account the first time.
function older() { const all = read('kk-anime'); if (!all) return; write('kk-anime'); for (const [id, p] of Object.entries(all)) if (p?.answers && !S.data.watched?.[id]?.place) hold({ id, what: 'place', v: { pct: 0, ...p }, ts: now() }); save(); }
const hold = r => { held[r.id + ' ' + r.what] = { ...r, era: era() }; }, save = () => write(key(), held && Object.keys(held).length ? held : null);
const newest = (id, what) => { const a = S.data?.watched?.[id]?.[what], b = rows()[id + ' ' + what]; return b && (!a || b.ts >= a[1]) ? [b.v, b.ts] : a; };
const finished = id => Object.keys(S.data?.scenes?.[id] || {}).length > 0;
// Someone's own choice comes first. Without one, an episode they've finished counts as watched.
export const isWatched = id => newest(id, 'seen')?.[0] ?? finished(id);
export const placeIn = id => newest(id, 'place')?.[0] || null;
// 'watched', 'part' or 'new'.
export const stateOf = id => (isWatched(id) ? 'watched' : placeIn(id) ? 'part' : 'new');
export const lastTouched = id => Math.max(0, ...['seen', 'place'].map(w => { const x = newest(id, w); return x && x[0] ? x[1] : 0; }));
// Saves some choices. It answers straight away: sending happens by itself.
export function choose(list, { later = false } = {}) { rows(); const ts = now(); for (const r of list) hold({ ts, ...r }); save(); if (later) tell ??= setTimeout(sendNow, 20000); else sendNow(); dispatchEvent(new Event('kk-watched')); }
export const putPlace = (id, v, soon) => choose([{ id, what: 'place', v }], { later: !soon });
// Marks episodes by hand, and gives back a function that puts everything as it was.
export function mark(ids, on) {
  const was = ids.flatMap(id => [{ id, what: 'seen', v: isWatched(id) }, { id, what: 'place', v: placeIn(id) }]);
  choose(ids.flatMap(id => [{ id, what: 'seen', v: on }, { id, what: 'place', v: null }])); return () => choose(was);
}
export function sendNow() {
  clearTimeout(tell); tell = null; if (!S.user) return Promise.resolve();
  return sending ??= (async () => {
    await null; const mine = S.data;
    try {
      for (;;) {
        const list = Object.values(rows()).filter(r => !r.sent).slice(0, AT_ONCE); if (!list.length) break;
        const got = await api('watched', { rows: list.map(({ id, what, v, ts }) => ({ id, what, v, ts })) }); if (S.data !== mine) return void setTimeout(sendNow); // the account was loaded again meanwhile
        // What comes back is what the account has now: this choice, or a newer one from another device.
        S.data.watched ??= {}; for (const [id, x] of Object.entries(got.watched)) S.data.watched[id] = { ...S.data.watched[id], ...x };
        for (const r of list) { const k = r.id + ' ' + r.what, h = held[k]; if (h && h.ts === r.ts) { const x = S.data.watched[r.id]?.[r.what]; held[k] = { ...r, ...(x && { v: x[0], ts: x[1] }), sent: got.now }; } } save();
      }
    } catch (e) { if (e.status >= 400 && e.status < 500 && ![401, 423, 429].includes(e.status)) console.warn('Watched marks weren\'t saved: ' + e.message); } finally { sending = null; }
  })();
}
if (typeof document !== 'undefined') { addEventListener('online', () => S.user && sendNow()); addEventListener('pagehide', () => tell && sendNow()); document.addEventListener('visibilitychange', () => document.hidden && tell && sendNow()); }

// ---------- What to watch next ----------
const inOrder = (a, b) => a.n - b.n;
export const episodesOf = (series, list = ANIME) => list.filter(a => a.series === series).sort(inOrder);
// The next one in the same series that hasn't been watched, or null. Gaps in the numbers are fine.
export const nextIn = (a, list = ANIME) => episodesOf(a.series, list).find(x => x.n > a.n && !isWatched(x.id)) || null;
