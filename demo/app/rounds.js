// One round of syncing between this device and a server, and what each choice of copy does. No page is needed, so test/sync.test.js runs exactly this.
// local(path, body): this device's own routes. ask(path, body): the server's. Errors from ask have `status`, or `lost` when there was no answer. server/SYNCING.md has the rules.
const PAGES = 400, TRIES = 4, newId = () => [...crypto.getRandomValues(new Uint8Array(12))].map(b => b.toString(16).padStart(2, '0')).join('');
// Everything the server has, in pages.
export async function pull(ask, copy) { const pages = []; let since = 0; do { const a = await ask('sync', { copy, now: Date.now(), events: [], pull: { since, touched: [] } }); pages.push(a); since = a.seq; } while (pages.at(-1).more && pages.length < PAGES); return pages; }
// Puts the server's copy on this device. Anything saved here while it was on its way is never lost: before() runs again first.
// keep: 'backup', 'skip' for a repair, or 'wipe' after a reset, when no old copies should stay either.
async function fetchAll(local, ask, { copy, link, keep = 'backup', id, before, book }) {
  for (let n = 1; ; n++) {
    const { rev } = await local('sync'); if (before) copy = await before(n) || copy; const pages = await pull(ask, copy);
    try { return await local('sync/take', { rev, link, pages, keep, id, book }); } catch (e) { if (e.status !== 409 || n >= TRIES) throw e; }
  }
}
// The server's customized lessons, if it has any. Without them everything still syncs, so a failure here waits for next time.
async function lessons(local, ask, tag) { const { link } = await local('sync'); if (!link || (link.using || '') === (tag || '')) return false; try { const c = tag ? await ask('sync/course', { have: link.using || '' }) : { tag: '' }; if (c.same) return false; await local('sync/use', c); return true; } catch { return false; } }

// Pictures on the server owner's stamps. One that can't be had is left out until the app opens again, and nothing waits for it.
const lacking = new Set();
async function pictures(local, ask) { try { for (const id of (await local('sync/pictures')).want.filter(id => !lacking.has(id)).slice(0, 40)) try { await local('sync/picture', await ask('stamps/picture', { id })); } catch (e) { if (e.lost) return; lacking.add(id); } } catch {} }

// Sends what's waiting, and gets what's new. Gives back { changed, lessons, told }, where told says another copy was taken, or throws.
export async function round(local, ask) {
  let changed = false, r, told = null; const { link } = await local('sync'); if (!link || link.state === 'apart') return { changed };
  try {
    for (let n = 0; n < PAGES; n++) {
      const { body, full } = await local('sync/out', {}); if (!body) return { changed }; r = await local('sync/in', { answer: await ask('sync', body) }); changed ||= r.changed;
      if ((r.full || full) && !r.left) { r = await fetchAll(local, ask, { copy: body.copy, keep: 'skip', before: async n => { if (n > 1) await local('sync/in', { answer: await ask('sync', (await local('sync/out', {})).body) }); } }); changed = true; break; }
      if (!r.again) break;
    }
  } catch (e) {
    if (e.status !== 409 || !e.data?.reset) throw e; const { why, at, copy } = e.data;
    // Another copy took the place of the one this device knew. With nothing waiting, it just follows. Otherwise they decide, and nothing old is sent until then.
    if (why === 'restored' || (await local('sync')).waiting) { await local('sync/link', { link: { state: 'apart', why, at } }); return { changed, apart: why }; }
    r = await fetchAll(local, ask, { copy, keep: why === 'reset' ? 'wipe' : 'backup' }); changed = true; told = why;
  }
  const fresh = await lessons(local, ask, r.course); await pictures(local, ask); return { changed, lessons: fresh, told };
}

// how: 'combine', 'server' (keep the server's copy), 'device' (keep this device's copy, which needs key), or 'add' (the server's copy, and what this device hasn't synced).
// seen: the server's `copy` when they chose. If it was reset or replaced since, nothing is changed, and they look again.
// link: the server, when it's new. which: 'original' or 'server', for the lessons. Gives back { id }, which names the backup on each side.
export async function choose(local, ask, how, { key, link, id = newId(), which, file, seen } = {}) {
  // Every stamp stays, whichever copy is kept. But after a reset, taking the server's copy takes its book too, or the old stamps would be left here.
  const book = (await local('sync')).link?.why === 'reset'; let copy = seen ?? (await ask('join')).copy, r;
  if (how === 'add') {
    await local('sync/link', { link: { copy, since: 0, state: 'ok', why: null } });
    for (let n = 0; n < PAGES; n++) { const { body } = await local('sync/out', {}); if (!body.events.length) break; await local('sync/in', { answer: await ask('sync', { ...body, pull: null }) }); }
    r = await fetchAll(local, ask, { copy, id, book });
  } else r = await fetchAll(local, ask, { copy, link, id, book: book && how === 'server', before: async n => {
    if (how === 'server') { if (which === 'original') copy = (await ask('join', { id, how: 'combine', copy, lessons: which, file: file || EMPTY })).copy; return copy; }
    // A second try only adds what was saved meanwhile. The same id is used when the first answer got lost, so nothing is done twice.
    const at = n === 1 ? id : newId(); return copy = (await ask('join', { id: at, how: how === 'device' && n === 1 ? 'replace' : 'combine', copy, lessons: which, file: JSON.stringify(await local('export')), ...(key && { key }) })).copy;
  } });
  await lessons(local, ask, r.course); await pictures(local, ask); return { id };
}
// After a reset on the server that was asked for here: this device takes the empty copy, and keeps no backups of what was erased.
export async function follow(local, ask) { const { copy } = await ask('join'), r = await fetchAll(local, ask, { copy, keep: 'wipe' }); await lessons(local, ask, r.course); }
// Puts back what was there before a choice: on the server if it was changed (that needs key), and on this device. Syncing then waits for another choice.
export async function undo(local, ask, { id, how, key }) {
  if (how !== 'server') { const { kept } = await ask('join'); if (kept.some(k => k.id === id)) await ask('join', { id: newId(), how: 'undo', of: id, key }); }
  if ((await local('sync')).kept.some(k => k.id === id)) await local('sync/undo', { id }); await local('sync/link', { link: { state: 'apart', why: 'undone' } });
}
const EMPTY = JSON.stringify({ app: 'Kakueki', format: 1, settings: {}, cards: [], reviews: [], journeys: [], exams: [], scenes: {}, writing: [], wallet: [] });
