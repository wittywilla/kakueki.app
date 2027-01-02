// The rules of parental controls, shared by the page, the server and the app that carries everything, so all three always agree.
// server/PARENTAL.md describes them exactly, and the Rust apps follow the same page.
export const ALWAYS = ['controls', 'reset', 'delete', 'server', 'restore', 'account', 'import', 'links'];
export const CHOICES = ['level', 'study', 'sound', 'speaking', 'reminders', 'reports'];
// What's ticked to begin with, and what "a child's account" means on a server.
export const USUAL = ['level', 'speaking', 'reminders', 'reports'], CHILD = ['level', 'study', 'speaking', 'reminders', 'reports'];
// The saved settings each lock covers. Sound and reminders are mostly kept on the device, so there the page does the locking.
export const KEYS = { level: ['level', 'start', 'course', 'lessons'], study: ['furigana', 'follow', 'kanjiKana', 'romaji', 'typing', 'retention', 'goal'], sound: ['vox'], speaking: ['speaking'], reports: ['expressBoard'] };
const free = (k, v) => k === 'expressBoard' && v === false; // coming off the leaderboard never needs anybody
export const LEVELS = ['N5', 'N4', 'N3', 'N2']; // the hardest level of reading that's shown. Nothing chosen means all of them.
// Topics a parent can choose to show. While controls are on they're hidden until then, and so is any that's added later. Each one needs its words in parental.js and docs/PARENTS.md.
// This is for things that are only for adults. Who people are or love is never one of them: LGBTQ+ people are part of everyday life here, and nothing may hide them.
export const TOPICS = ['smoking-alcohol'];
// view: what GET /api/controls says. Until that's known, the answer is no, so nothing shows for a moment and then goes.
export const showsTopic = (view, topic) => { if (!TOPICS.includes(topic)) throw new Error('There\'s no topic called ' + topic); return !!view && (!view.on || !!view.topics?.includes(topic)); };
export const OPEN = 5 * 60000, PIN = /^\d{4,8}$/, FREE = 4;

// The lists in one fixed order, with anything unknown left out.
export const tidy = ({ locks, most, topics } = {}) => ({ locks: CHOICES.filter(k => Array.isArray(locks) && locks.includes(k)), most: LEVELS.includes(most) ? most : null, topics: TOPICS.filter(k => Array.isArray(topics) && topics.includes(k)) });
// Two sets of choices met: everything that's locked in either, the easier of the two levels, and the topics that both show. A side that says nothing about topics is from before there were any, so it has no say in them.
export const stricter = (a, b) => { const x = tidy(a), y = tidy(b), most = [x.most, y.most].filter(Boolean).sort((p, q) => LEVELS.indexOf(p) - LEVELS.indexOf(q))[0] || null; return { locks: tidy({ locks: [...x.locks, ...y.locks] }).locks, most, topics: !b?.topics ? x.topics : !a?.topics ? y.topics : x.topics.filter(k => y.topics.includes(k)) }; };
export const isLocked = (c, lock) => !!c && (ALWAYS.includes(lock) || c.locks.includes(lock));
// The first lock a change of settings would need opening, or null. Sending back what's there already changes nothing.
export const settingLock = (c, was, patch) => (c && c.locks.find(l => KEYS[l]?.some(k => Object.hasOwn(patch, k) && patch[k] !== was[k] && !free(k, patch[k])))) || null;
// Settings that came from somewhere else, such as a copy from another device, never change what's locked.
export function keepLocked(c, was, next) { if (!c) return next; const out = { ...next }; for (const l of c.locks) for (const k of KEYS[l] || []) if (free(k, out[k])) continue; else if (Object.hasOwn(was, k)) out[k] = was[k]; else delete out[k]; return out; }
// Settings a device gets from its server. guards: what the server locks itself. Those came past the same PIN there, so they're taken as they are.
export const fromServer = (c, guards, was, next) => keepLocked(c && { ...c, locks: c.locks.filter(l => !guards.includes(l)) }, was, next);

// What a device keeps after its server told it about the account's controls: { on, salt, locks, most, topics, since }. Its own controls can only get stricter.
// If it had none, it borrows the server's. Borrowed ones have no PIN of their own, so the server checks it the first time. Only borrowed ones change or go when the server's do.
export const borrowed = c => !!c && !c.pin;
export function met(c, told) {
  if (!told || typeof told !== 'object') return c; if (!told.on) return borrowed(c) ? null : c; const t = tidy(told), own = c && !borrowed(c) ? stricter({ ...c, topics: c.topics || [] }, told) : t, next = own === t ? { salt: String(told.salt), pin: '', code: null, ...t, by: 'server', since: +told.since || 0, wrong: 0, until: 0 } : { ...c, ...own };
  return c && ['salt', 'most'].every(k => c[k] === next[k]) && c.locks.join() === next.locks.join() && (c.topics || []).join() === next.topics.join() ? c : next;
}
// Joining, leaving or changing the server, or turning syncing off. Everything else about a link is only bookkeeping.
export const leaves = (was, link) => (link === null ? !!was : !!link && (['url', 'user'].some(k => link[k] !== undefined && link[k] !== was?.[k]) || (!!was?.auto && link.auto === false)));

// Four wrong PINs are free. After that each one costs a wait: 1, 5, 15, then 60 minutes every time.
export const waitAfter = wrong => (wrong <= FREE ? 0 : [1, 5, 15, 60][Math.min(wrong - FREE - 1, 3)] * 60000);
// Every guess is counted before it's looked at, so many at once don't get past the limit. wait is in seconds.
// A clock that was put back can't make the wait longer than it ever was.
export function guess(c, now) {
  const left = Math.min(Math.max(0, c.until - now), waitAfter(c.wrong)); if (left > 0) return { wait: Math.ceil(left / 1000), next: { wrong: c.wrong, until: now + left } };
  const wrong = c.wrong + 1; return { wait: 0, next: { wrong, until: waitAfter(wrong) ? now + waitAfter(wrong) : 0 } };
}
export const waitLeft = (c, now) => Math.ceil(Math.min(Math.max(0, c.until - now), waitAfter(c.wrong)) / 1000);
const mins = s => (s < 91 ? 'a minute' : `${Math.ceil(s / 60)} minutes`);
export const SAY = {
  need: 'This is one for a grown-up. It needs their PIN.', wrong: n => (n > 1 ? 'That isn\'t the PIN. Have another go.' : 'That isn\'t the PIN. One more try before there\'s a short wait.'),
  wait: s => `That's enough tries for now. You can try again in ${mins(s)}.`, missing: 'Something was missing from that. Reload the page, then try again.', on: 'Parental controls are on already.', ask: 'This device needs to reach your server once to check the PIN.', off: 'Parental controls are off.', code: 'That isn\'t the recovery code. Check each letter and number.',
};
// What anyone using this account may know about its controls. Never the PIN, its hash, or the code.
export const show = (c, open, now) => (c ? { on: true, by: c.by, locks: c.locks, most: c.most, topics: c.topics || [], since: c.since, code: !!c.code, open: Math.max(0, Math.ceil(open / 1000)), wait: waitLeft(c, now), ...(borrowed(c) && { borrowed: true }) } : { on: false });
