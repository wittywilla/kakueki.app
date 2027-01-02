// Reports on their way. Each one is kept on this device until it has arrived, and nothing is ever dropped without saying so. It touches no page, so it can be tested by itself.
// state: draft (a note made during a test, to finish later), waiting (goes by itself), parent (a grown-up has to send it), open (GitHub's page was opened, and nobody has said that it was posted), failed (needs a person), sent.
import { MOST, titleOf } from './reporting.js';
const WAIT = [20000, 60000, 300000, 900000, 3600000], KEPT = 60;

// store: { get(), set(list) → false if there was no room }. post(entry) sends one, and throws { status, data } or an error without a status when nothing could be reached.
// where(): { owner, dev, child } says what's possible now. owner is a name for the server in use, or null.
export function createOutbox({ store, post, where, now = () => Date.now(), changed = () => {} }) {
  let busy = null; const list = () => store.get() || [], save = l => { const ok = store.set(l) !== false; changed(); return ok; }, put = (id, more) => save(list().map(e => (e.id === id ? { ...e, ...more } : e)));
  const open = l => l.filter(e => e.state !== 'sent'), find = id => list().find(e => e.id === id);
  // Old ones that arrived make room first. One that hasn't arrived is never thrown away to make room.
  function add(r, { to, state = 'waiting' }) {
    const w = where(); if (w.child && to === 'dev' && state === 'waiting') state = 'parent'; let l = list().filter(e => e.id !== r.id); if (open(l).length >= MOST.waiting) return { ok: false, why: 'full' };
    const e = { id: r.id, to, server: to === 'owner' ? w.owner : null, state, tries: 0, next: 0, why: '', made: r.made, title: titleOf(r), r }; const done = l.filter(x => x.state === 'sent').slice(-KEPT + 1); l = l.filter(x => x.state !== 'sent' || done.includes(x));
    if (save([...l, e])) return { ok: true, e }; if (r.picture && save([...l, { ...e, r: { ...r, picture: null } }])) return { ok: true, e, lost: 'picture' }; if (save([...l.filter(x => x.state !== 'sent'), { ...e, r: { ...r, picture: null } }])) return { ok: true, e, lost: r.picture ? 'picture' : null }; return { ok: false, why: 'room' };
  }
  async function send(e) {
    const w = where();
    if (e.to === 'owner' && e.server !== w.owner) return put(e.id, { state: 'failed', why: 'moved' });
    if (e.to === 'dev' && !w.dev) return put(e.id, { state: 'failed', why: 'norelay' }); // the relay was taken away. GitHub's own page still works
    try { const got = (await post(e)) || {}; put(e.id, { state: 'sent', at: now(), why: '', issue: /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/issues\/\d+$/.test(got.issue) ? got.issue : null, r: { ...e.r, picture: null, tech: {} } }); }
    catch (x) {
      const s = x?.status, more = { tries: e.tries + 1, next: now() + WAIT[Math.min(e.tries, WAIT.length - 1)] };
      if (s === 423) put(e.id, { state: 'parent' }); else if (s === 422) put(e.id, { state: 'failed', why: 'rules' }); else if (s === 413) put(e.id, e.r.picture ? { r: { ...e.r, picture: null }, lost: 'picture', next: 0, tries: e.tries + 1 } : { state: 'failed', why: 'big' });
      else if (s === 429) put(e.id, { ...more, why: 'many', next: now() + 3600000 }); else if (s === 401) put(e.id, { ...more, why: 'signin' }); else if (s >= 400 && s < 500 && s !== 408) put(e.id, { state: 'failed', why: s === 404 ? 'old' : 'refused', says: String(x.message || '').slice(0, 200) }); else put(e.id, { ...more, why: s ? 'server' : 'offline' });
      return s;
    }
  }
  // Everything that can go now, oldest first. Nothing that needs a grown-up, or a press, goes from here. force: someone pressed the button, so waits don't count.
  const flush = (force = false) => (busy ??= (async () => { await null; try { for (const e of list().filter(x => x.state === 'waiting' && (force || x.next <= now()))) { const s = await send(find(e.id) || e); if (find(e.id)?.state === 'waiting' && s === undefined) break; } } finally { busy = null; } })());
  return {
    list, find, add, flush, put, drop: id => save(list().filter(e => e.id !== id)), sendNow: async id => { await busy; put(id, { state: 'waiting', next: 0 }); const e = find(id); if (e) await send(e); return find(id); }, waiting: () => open(list()),
    // When the next try is due, in milliseconds, or null if nothing goes by itself.
    due: () => { const n = list().filter(e => e.state === 'waiting').map(e => e.next); return n.length ? Math.max(0, Math.min(...n) - now()) : null; },
    // What the server says about reports that arrived: when they were read or fixed, and what the owner wrote.
    heard: rows => { const by = new Map(rows.map(x => [x.id, x])); let fresh = 0; const l = list().map(e => { const x = by.get(e.id); if (!x || e.state !== 'sent') return e; by.delete(e.id); const news = JSON.stringify([!!x.read, x.status, x.reply || '']); if (news === e.news) return e; if (x.reply || x.status === 'done') fresh++; return { ...e, news, read: x.read, status: x.status, reply: x.reply || '', issue: x.issue || e.issue, unseen: !!(x.reply || x.status === 'done') }; }); if (JSON.stringify(l) !== JSON.stringify(list())) save(l); return fresh; },
    seen: () => { if (list().some(e => e.unseen)) save(list().map(e => ({ ...e, unseen: false }))); }, news: () => list().filter(e => e.unseen).length,
  };
}
