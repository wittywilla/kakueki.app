// The rules of My Room, with no drawing and no screen: where things can stand, what hides what, and what's been earned.
// The server, the phone app and the page all use it, so it only imports plain data.
//
// The room is 1400 units across and 640 down. A thing stands on the middle of its bottom edge, or hangs from the middle of its top edge.
// Every place where something can go is a rail: a line at a fixed height, with a left end and a right end. Things slide along it in steps, so nothing floats and nothing sinks.
// A table or a chest brings a rail of its own, called on:<its id>, and whatever stands there moves along with it.
import { THINGS, thingOf } from './things.js';

export const WIDE = 1400, TALL = 640, STEP = 10, MOST = 300, LOOKS = ['mats', 'walls', 'doors', 'garden', 'view'];
// in: which room of the house. tall: how high something can be there.
export const RAILS = [
  { id: 'scroll', kind: 'scroll', name: 'the alcove wall', y: 142, x0: 30, x1: 300, hang: true, tall: 226 },
  { id: 'toko', kind: 'toko', name: 'the alcove', y: 378, x0: 34, x1: 296, tall: 230 },
  { id: 'shelf1', kind: 'shelf', name: 'the upper shelf', y: 224, x0: 412, x1: 518, tall: 74 },
  { id: 'shelf2', kind: 'shelf', name: 'the lower shelf', y: 268, x0: 322, x1: 434, tall: 112 },
  { id: 'shelf3', kind: 'shelf', name: 'the cabinet', y: 346, x0: 322, x1: 518, tall: 76 },
  { id: 'eave', kind: 'eave', name: 'the eaves', y: 102, x0: 634, x1: 1032, hang: true },
  { id: 'garden2', kind: 'garden', name: 'the back of the garden', y: 322, x0: 634, x1: 1032 },
  { id: 'garden', kind: 'garden', name: 'the front of the garden', y: 360, x0: 634, x1: 1032 },
  { id: 'veranda', kind: 'veranda', name: 'the veranda', y: 389, x0: 634, x1: 1032 },
  { id: 'wall', kind: 'wall', name: 'the wall', y: 128, x0: 1152, x1: 1378, hang: true },
  { id: 'back', kind: 'floor', name: 'the back of the room', y: 432, x0: 12, x1: 1388 },
  { id: 'mid', kind: 'floor', name: 'the middle of the room', y: 522, x0: 12, x1: 1388 },
  { id: 'front', kind: 'floor', name: 'the front of the room', y: 616, x0: 12, x1: 1388 },
  { in: 'genkan', id: 'g-wall', kind: 'wall', name: 'the wall', y: 72, x0: 84, x1: 466, hang: true, tall: 176 },
  { in: 'genkan', id: 'g-top', kind: 'shelf', name: 'the shoe cupboard', y: 252, x0: 84, x1: 466, tall: 190 },
  { in: 'genkan', id: 'g-step', kind: 'step', name: 'the entrance floor', y: 460, x0: 724, x1: 1388 },
  { in: 'genkan', id: 'g-hall', kind: 'floor', name: 'the hallway', y: 590, x0: 12, x1: 560 },
  { in: 'genkan', id: 'g-hall2', kind: 'floor', name: 'the end of the hallway', y: 626, x0: 600, x1: 1388 },
  { in: 'bedroom', id: 'n-wall', kind: 'wall', name: 'the wall', y: 132, x0: 990, x1: 1098, hang: true, tall: 150 },
  { in: 'bedroom', id: 'n-night', kind: 'table', name: 'the bedside table', y: 350, x0: 682, x1: 740, tall: 90, front: 440 },
  { in: 'bedroom', id: 'n-window', kind: 'floor', name: 'the floor by the window', y: 438, x0: 410, x1: 604, tall: 100 },
  { in: 'bedroom', id: 'n-left', kind: 'floor', name: 'the left side of the bedroom', y: 628, x0: 12, x1: 590, tall: 64 },
  { in: 'bedroom', id: 'n-right', kind: 'floor', name: 'the right side of the bedroom', y: 606, x0: 710, x1: 1388, tall: 150 },
  { in: 'kitchen', id: 'k-wall', kind: 'wall', name: 'the wall', y: 76, x0: 890, x1: 1120, hang: true, tall: 230 },
  { in: 'kitchen', id: 'k-sill', kind: 'shelf', name: 'the windowsill', y: 232, x0: 322, x1: 592, tall: 126 },
  { in: 'kitchen', id: 'k-counter', kind: 'table', name: 'the counter', y: 294, x0: 530, x1: 676, tall: 62 },
  { in: 'kitchen', id: 'k-table', kind: 'table', name: 'the dining table', y: 494, x0: 830, x1: 930, front: 598 },
  { in: 'kitchen', id: 'k-left', kind: 'floor', name: 'the left side of the kitchen', y: 600, x0: 12, x1: 540 },
  { in: 'kitchen', id: 'k-right', kind: 'floor', name: 'the right side of the kitchen', y: 600, x0: 960, x1: 1388 },
  { in: 'bath', id: 'b-shelf', kind: 'shelf', name: 'the washroom shelf', y: 196, x0: 328, x1: 478, tall: 140 },
  { in: 'bath', id: 'b-sill', kind: 'shelf', name: 'the windowsill', y: 192, x0: 992, x1: 1198, tall: 130 },
  { in: 'bath', id: 'b-rim', kind: 'shelf', name: 'the edge of the bath', y: 412, x0: 962, x1: 1090, tall: 90, front: 563 },
  { in: 'bath', id: 'b-floor', kind: 'floor', name: 'the washroom floor', y: 600, x0: 12, x1: 610 },
  { in: 'toilet', id: 't-sill', kind: 'shelf', name: 'the windowsill', y: 162, x0: 642, x1: 758, tall: 100 },
  { in: 'toilet', id: 't-wall', kind: 'wall', name: 'the wall', y: 70, x0: 800, x1: 1028, hang: true, tall: 120 },
  { in: 'toilet', id: 't-floor', kind: 'floor', name: 'the floor', y: 620, x0: 374, x1: 1026 },
  { in: 'balcony', id: 'v-pole', kind: 'eave', name: 'the laundry pole', y: 98, x0: 1080, x1: 1236, hang: true },
  { in: 'balcony', id: 'v-back', kind: 'veranda', name: 'the back of the balcony', y: 424, x0: 300, x1: 1080 },
  { in: 'balcony', id: 'v-left', kind: 'veranda', name: 'the left side of the balcony', y: 600, x0: 12, x1: 530 },
  { in: 'balcony', id: 'v-right', kind: 'veranda', name: 'the right side of the balcony', y: 600, x0: 670, x1: 1388 },
].map(r => ({ in: 'tatami', ...r }));
const FIXED = new Map(RAILS.map(r => [r.id, r]));

// things: [[id, rail, x], …]. Gives the rail, or null if it isn't there (its table has been put away).
export function railOf(id, things) {
  if (!id.startsWith('on:')) return FIXED.get(id) || null;
  const t = thingOf(id.slice(3)), at = t?.top && things.find(x => x[0] === t.id), base = at && !at[1].startsWith('on:') && FIXED.get(at[1]); if (!base) return null;
  return { id, kind: t.top.kind || 'table', name: 'the ' + t.name.toLowerCase(), y: base.y - t.top.y, x0: at[2] - t.top.half, x1: at[2] + t.top.half, under: t.id, front: base.y, in: base.in };
}
// The rails something suits, in one room or, without one, in the whole house.
export const railsFor = (t, things, room) => [...RAILS, ...things.filter(([id]) => thingOf(id)?.top && id !== t.id).map(([id]) => railOf('on:' + id, things)).filter(Boolean)].filter(r => t.at.includes(r.kind) && (!room || r.in === room) && !(r.tall < t.h));
// What's in one room.
export const inRoom = (things, room) => things.filter(s => railOf(s[1], things)?.in === room);
// The rectangle something covers.
export function boxOf([id, rail, x], things) { const t = thingOf(id), r = railOf(rail, things); return { x0: x - t.w / 2, x1: x + t.w / 2, y0: r.hang ? r.y : r.y - t.h, y1: r.hang ? r.y + t.h : r.y, z: depth(r), r }; }
export const depth = r => (r.front ? r.front + .5 : r.y) + (r.id === 'scroll' || r.id === 'wall' ? -40 : 0);
// How much of b is out of sight behind a, from 0 to 1.
const hidden = (a, b) => { const w = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), h = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0); return w > 0 && h > 0 ? w * h / ((b.x1 - b.x0) * (b.y1 - b.y0)) : 0; };
const HIDES = .34;

// Can it go exactly here? Gives null when it can, or the reason when it can't.
export function wrong(spot, things) {
  const [id, rail, x] = spot, t = thingOf(id), rest = things.filter(s => s[0] !== id), r = railOf(rail, rest); if (!t || !r) return 'place';
  if (!t.at.includes(r.kind)) return 'kind'; if (r.tall < t.h) return 'tall'; if (t.top && rail.startsWith('on:')) return 'kind';
  const all = [...rest, spot], me = boxOf(spot, all); if (me.x0 < r.x0 - .5 || me.x1 > r.x1 + .5) return 'edge';
  for (const s of rest) {
    if (railOf(s[1], all)?.in !== r.in) continue; const o = boxOf(s, all), side = Math.min(me.x1, o.x1) - Math.max(me.x0, o.x0);
    if (s[1] === rail) { if (side > 1) return 'taken'; continue; }
    if (o.r.under === id || r.under === s[0]) continue; // a table and what's on it
    if (me.z > o.z ? hidden(me, o) > HIDES : hidden(o, me) > HIDES) return 'hidden';
  }
  return null;
}
// The nearest free place on a rail, or null if the rail is full.
export function nearest(id, rail, x, things) {
  const t = thingOf(id), r = railOf(rail, things.filter(s => s[0] !== id)); if (!r) return null; const lo = r.x0 + t.w / 2, hi = r.x1 - t.w / 2; if (lo > hi + .5) return null;
  const mid = Math.min(hi, Math.max(lo, Math.round(x / STEP) * STEP)); for (let d = 0; d <= r.x1 - r.x0 + STEP; d += STEP) for (const q of d ? [mid - d, mid + d] : [mid]) { const y = Math.min(hi, Math.max(lo, q)); if (Math.abs(y - q) < STEP && !wrong([id, rail, y], things)) return y; }
  return null;
}
// Puts something where there's room, starting with the places it suits best.
export function findRoom(id, things, room) { const t = thingOf(id); for (const k of t.at) for (const r of railsFor(t, things, room).filter(r => r.kind === k)) { const x = nearest(id, r.id, t.likes ?? (r.x0 + r.x1) / 2, things); if (x !== null) return [id, r.id, x]; } return null; }
// Moving a table takes along what's on it. Gives the new list, or null when it can't go there.
export function move(things, spot) {
  const from = things.find(s => s[0] === spot[0]), rest = things.filter(s => s[0] !== spot[0]), on = 'on:' + spot[0], dx = from ? spot[2] - from[2] : 0, riders = rest.filter(s => s[1] === on).map(([a, b, x]) => [a, b, x + dx]), base = rest.filter(s => s[1] !== on);
  if (wrong(spot, base)) return null; const out = [...base, spot]; for (const r of riders) { if (wrong(r, out)) return null; out.push(r); } return out;
}
// Putting a table away puts away what's on it too. Everything stays owned.
export const putAway = (things, id) => things.filter(s => s[0] !== id && s[1] !== 'on:' + id);
// A saved room may come from another version, or from before something changed size. Whatever still fits stays put, and the rest moves to the nearest free place or back into the cupboard.
export function repair(things, owns = () => true) {
  const out = []; for (const s of [...things].sort((a, b) => a[1].startsWith('on:') - b[1].startsWith('on:'))) {
    if (!Array.isArray(s) || !thingOf(s[0])?.at || !owns(s[0]) || out.some(o => o[0] === s[0])) continue; if (!wrong(s, out)) { out.push([...s]); continue; }
    const r = railOf(s[1], out), x = r && thingOf(s[0]).at.includes(r.kind) ? nearest(s[0], s[1], s[2], out) : null, spot = x !== null ? [s[0], s[1], x] : findRoom(s[0], out); if (spot) out.push(spot);
  } return out;
}

// ---- saving ----
// What the server keeps of an arrangement: only things this person owns, each once, and only the right shapes. Where exactly things fit is the page's business.
const whole = n => Number.isInteger(n) && n > -5000 && n < 5000, PLACE = /^(room(:[1-6])?|station)$/, RAIL = /^(on:)?[a-z0-9-]{1,40}$/;
export function tidyRoom(body, owns) {
  if (!PLACE.test(body?.place)) return null; const seen = new Set(), look = {}, station = body.place === 'station';
  for (const k of LOOKS) { const t = !station && thingOf(body.look?.[k]); if (t && t.type === k && owns(t.id)) look[k] = t.id; }
  const things = (Array.isArray(body.things) ? body.things : []).filter(s => Array.isArray(s) && typeof s[0] === 'string' && thingOf(s[0])?.type === (station ? 'station' : 'room') && owns(s[0]) && typeof s[1] === 'string' && RAIL.test(s[1]) && whole(s[2]) && !seen.has(s[0]) && seen.add(s[0])).slice(0, MOST).map(s => s.slice(0, 3));
  return { place: body.place, name: String(body.name || '').replace(/\s+/g, ' ').trim().slice(0, 40), look, things };
}
// Someone who has never decorated starts with a few things that everybody has.
export const START = { place: 'room', name: '', look: {}, things: [['kakejiku', 'scroll', 160], ['chabudai', 'mid', 640], ['zabuton', 'mid', 870]], ts: 0 };

// ---- earning ----
// tally: { words, kanji, kana, grammar, days, answers, stories, quests, endings, talks, exams, writing, people, stops: { N5: [done, all], … } }
const AMOUNT = { stops: (y, of) => (of ? y.stops?.[of]?.[0] : Object.values(y.stops || {}).reduce((n, [d]) => n + d, 0)) || 0, line: (y, of) => { const [d, all] = y.stops?.[of] || [0, 0]; return all && d >= all ? 1 : 0; } };
export const reached = (earn, y) => Math.min(earn.n || 1, AMOUNT[earn.what]?.(y, earn.of) ?? (y[earn.what] || 0));
export const earnedBy = y => THINGS.filter(t => t.earn && reached(t.earn, y) >= (t.earn.n || 1)).map(t => t.id);
// Counts what's been done, from the saved rows. course: { byId, stations, journeys, quests, talks }, where quests and talks are sets of ids.
export function tallyOf({ cards, journeys, scenes, exams, writing, days, answers }, course) {
  const met = new Set(), y = { words: 0, kanji: 0, kana: 0, grammar: 0, days, answers, stories: 0, quests: 0, endings: 0, talks: 0, exams, writing, people: 0, stops: {} }, kind = { vocab: 'words', phrase: 'words', kanji: 'kanji', kana: 'kana', grammar: 'grammar' };
  for (const c of cards) if (c.skill === 'recognise') { met.add(c.item); const k = kind[course.byId.get(c.item)?.kind]; if (k) y[k]++; }
  const tale = new Map(course.journeys.map(j => [j.id, j.kind])), ended = new Set(); for (const id of journeys) if (tale.has(id)) y[tale.get(id) === 'quest' ? 'quests' : 'stories']++;
  for (const { id, ending } of scenes) { if (course.quests.has(id)) { y.endings++; if (!ended.has(id)) { ended.add(id); y.quests++; } } else if (course.talks.has(id)) y.talks++; else if (id === 'st-hello') y.people = Math.max(y.people, 1); else if (id === 'st-everyone') y.people = 12; }
  for (const s of course.stations) { const n = y.stops[s.line] ??= [0, 0]; n[1]++; if (s.items.length && s.items.every(i => met.has(i))) n[0]++; } return y;
}
const LINE = { KANA: 'Kana Line', EK: 'Ekimae line', TK: 'Tokyo Line' }, lineName = l => LINE[l] || l + ' Line';
const SAY = {
  words: n => `Learn ${n} words`, kanji: n => `Learn ${n} kanji`, kana: n => `Learn ${n} kana`, grammar: n => `Learn ${n} grammar points`, days: n => `Study on ${n} days, in your own time`, answers: n => `Answer ${n.toLocaleString('en')} questions, right or wrong`,
  stories: n => (n === 1 ? 'Finish a story' : `Finish ${n} stories`), quests: n => (n === 1 ? 'Finish a side quest' : `Finish ${n} side quests`), endings: n => `Find ${n} different endings in the side quests`, talks: n => (n === 1 ? 'Listen to a conversation' : `Listen to ${n} conversations or radio shows`),
  exams: n => (n === 1 ? 'Try a JLPT practice test' : `Take ${n} JLPT practice tests`), writing: n => `Practice writing ${n} characters`, people: n => (n === 1 ? 'Talk to somebody at My Station' : `Meet ${n} people at My Station`),
  stops: (n, of) => `Finish ${n === 1 ? 'a stop' : n + ' stops'}${of ? ` on the ${lineName(of)}` : ''}`, line: (n, of) => `Finish the whole ${lineName(of)}`,
};
export const howEarned = e => SAY[e.what](e.n || 1, e.of);
