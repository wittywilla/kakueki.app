// How stamps travel: in "Export my data", when someone joins or leaves a server, and when a backup comes back. The server and the phone app share it.
import { checkStamp, isOwnId, isStampId } from './stamp-format.js';
export const MOST_STAMPS = 20000, MOST_PICTURES = 300, PICTURE_BYTES = 125000;
const thing = v => !!v && typeof v === 'object' && !Array.isArray(v), when = v => Number.isFinite(v) && v >= 0 && v < 8.64e15;
// What's kept with every stamp someone has, so that it never depends on the course or the server it came from.
export const copyOf = (s, server) => { const { id, section, group, ja, kana, en, how, did, story, words, from, secret, earn, design } = s; return JSON.parse(JSON.stringify({ id, section, group, ja, kana, en, how: did || how, story, words, from, secret, earn, design, ...(server && { server }) })); };

// Reads the two fields of an export. Files from before stamps have neither, and that's fine. redraw(base64) checks a picture and gives { id, png }, or throws.
// known: our own list, by id. server: this server's number, whose own stamps are never taken from a file, because it already knows who has them.
export function readStamps(file, { known, server = null, redraw, fail }) {
  const { stamps = [], stampPictures = {} } = file; if (!Array.isArray(stamps) || stamps.length > MOST_STAMPS || !thing(stampPictures) || Object.keys(stampPictures).length > MOST_PICTURES) throw fail();
  const rows = new Map(), pictures = new Map(), names = new Map();
  for (const r of stamps) {
    if (!thing(r) || typeof r.id !== 'string' || !when(r.ts)) throw fail(); if (rows.has(r.id)) continue;
    if (!isOwnId(r.id)) { if (!isStampId(r.id)) throw fail(); let stamp = null; if (!known.has(r.id)) try { stamp = checkStamp(r.stamp, { ours: true }); if (stamp.id !== r.id) stamp = null; } catch {} rows.set(r.id, { id: r.id, ts: r.ts, ...(stamp && { stamp }) }); continue; } // one from an older or newer course stays too, and shows as soon as the course knows it
    if (server && r.id.split(':')[1] === server) continue; let stamp; try { stamp = checkStamp(r.stamp); } catch { continue; } if (stamp.id !== r.id) continue;
    const pic = stamp.design.picture?.id; if (pic) { if (!names.has(pic)) { let got = null; try { got = Object.hasOwn(stampPictures, pic) ? redraw(stampPictures[pic]) : null; } catch {} names.set(pic, got); if (got) { got.id ??= pic; pictures.set(got.id, got.png); } } const got = names.get(pic); if (got) stamp.design.picture.id = got.id; }
    rows.set(r.id, { id: r.id, ts: r.ts, stamp });
  }
  return { stamps: [...rows.values()], pictures };
}
// The phone app can't redraw a picture the way a server does, so it only takes what a server would have drawn: a small, plain PNG. It's only ever shown as an image.
export function plainPng(base64) {
  if (typeof base64 !== 'string' || base64.length > PICTURE_BYTES * 1.4 || !/^iVBORw0KGgoAAAANSUhEUgAA[\w+/]+=*$/.test(base64)) throw new Error('Not a picture from Kakueki.'); const b = atob(base64.slice(0, 40)), at = i => b.charCodeAt(i), size = i => at(i) * 16777216 + at(i + 1) * 65536 + at(i + 2) * 256 + at(i + 3);
  if (![size(16), size(20)].every(n => n > 0 && n <= 200) || at(24) !== 8 || at(25) !== 2) throw new Error('Not a picture from Kakueki.'); return { id: null, png: base64 };
}
// Stories and things to play that the course has renamed since. moves: old id -> new id.
export const renamed = (rows, moves) => (moves.size ? rows.map(r => { const at = r.id.indexOf(':', 2), a = at < 0 ? r.id : r.id.slice(0, at), b = /^[js]:/.test(r.id) && moves.get(a); return b && b !== '-' ? { ...r, id: b + r.id.slice(a.length) } : r; }) : rows);
// Both books together. Nothing is ever lost, and the earlier date stays.
export function combineStamps(mine, theirs) { const out = new Map(mine.map(r => [r.id, r])); for (const r of theirs) { const had = out.get(r.id); if (!had) out.set(r.id, r); else if (r.ts < had.ts) out.set(r.id, { ...had, ts: r.ts }); } return [...out.values()]; }
