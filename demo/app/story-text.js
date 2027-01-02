// Reads the plain-text script behind every manga and anime. docs/STORIES.md describes the format line by line.
// A script is data, never code: each name must be on a list in story-names.js, each number has a range, and words are only ever shown as text.
// Works in the browser and in Node, and needs no page. Problems come back as a list of { line, message } instead of stopping at the first.
import { CAST, suits } from './cast.js'; import { parseTokens } from './text.js';
import { PEOPLE, ANIMALS, lookOf, made, topOf } from './anime-people.js';
import { LEVELS, FIGURES, MOODS, POSES, ARMS, WEAR, HATS, VIEWS, BACKGROUNDS, TIMES, WEATHER, CUTS, SOUNDS, NOISES, CAMERA, WAYS, PATHS, HOW, REACTIONS, STAMP_SHAPES, STAMP_BORDERS, WHO, PROPS, HELD, CLOCK, MAX } from './story-names.js';
const ID = /^(?!constructor$)[a-z0-9][a-z0-9-]{0,47}$/, NUM = /^-?(\d+\.?\d*|\.\d+)$/, KANJI = /[\u3400-\u9FFF々〆〇]/, KANA = /^[ぁ-ゖァ-ヺーゝゞヽヾ・ー]+$/, SHORT = /^[\p{L}\p{N}！？!?…★♥♪ー〜]{1,4}$/u;
const PLACE = { R: 248, L: 92, C: 170, 'C!': 176 }, OFF = { offL: 'left', offR: 'right' }, SFX_AT = [[6, 9, -9, 1.9], [60, 10, 8, 1.9], [8, 12, -6, 2], [58, 8, 10, 2]];
const sets = Object.fromEntries(Object.entries({ LEVELS, FIGURES, MOODS, POSES, ARMS, WEAR, HATS, VIEWS, BACKGROUNDS, TIMES, WEATHER, CUTS, SOUNDS, NOISES, CAMERA, WAYS, PATHS, HOW, REACTIONS, STAMP_SHAPES, STAMP_BORDERS, PROPS, HELD }).map(([k, v]) => [k, new Set(v)]));
// The closest name on a list, for "Did you mean…?".
function near(word, list) {
  const far = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => i); for (let j = 1; j <= b.length; j++) { let was = d[0]; d[0] = j; for (let i = 1; i <= a.length; i++) { const t = d[i]; d[i] = Math.min(d[i] + 1, d[i - 1] + 1, was + (a[i - 1] !== b[j - 1])); was = t; } } return d[a.length]; };
  let best = null; if (word.length < 24) for (const x of list) { const q = far(word.toLowerCase(), x.toLowerCase()); if (q <= Math.max(1, Math.floor(x.length / 3)) && (!best || q < best[0])) best = [q, x]; } return best ? ` Did you mean "${best[1]}"?` : '';
}
class Oops extends Error {}
const no = m => { throw new Oops(m); };
const from = (set, what, v) => (sets[set].has(v) || (set === 'PROPS' && CLOCK.test(v)) ? v : set === 'PROPS' && v.startsWith('clock@') ? no(`"${v.slice(0, 40)}" should have a time after the @, such as clock@6:30.`) : no(`"${v.slice(0, 40)}" isn't a ${what} we know.${near(v, sets[set])}`));
// People a script builds for itself, for the story being read. Each name stands for a whole look, which is what the drawings understand.
let built = {};
const who_ = v => (Object.hasOwn(built, v) ? built[v] : from('FIGURES', 'character', v)), called = f => Object.keys(built).find(k => built[k] === f) || f;
const number = (v, what, lo, hi) => { if (!NUM.test(v)) no(`${what} should be a number, but it says "${String(v).slice(0, 30)}".`); const n = +v; if (n < lo || n > hi) no(`${what} should be between ${lo} and ${hi}, but it's ${v}.`); return n; };
// The English of a spoken line, with the parts that go with a Japanese word marked: "{帽子 My hat} {ありません is gone}." They light up together while the line is spoken.
// Two words are joined with +, and 駅#2 is the second 駅 in the line. Comes back as the plain English, and the same in pieces, each with the places of its words.
export const paired = (s, jp, max) => {
  const src = (s || '').trim(); if (!/[{}]/.test(src)) return { en: text(src, 'The English', max) };
  const words = parseTokens(jp).map(t => t.surface), at = []; let last = 0; const put = t => { if (/[{}]/.test(t)) no('Each { in the English needs its own }, like {帽子 My hat}.'); if (t) at.push([t]); };
  for (const m of src.matchAll(/\{([^{}]*)\}/g)) {
    put(src.slice(last, m.index)); last = m.index + m[0].length; const i = m[1].indexOf(' '), en = m[1].slice(i + 1).trim(); if (i < 1 || !en) no(`"${m[0].slice(0, 40)}" needs a Japanese word, a space and the English that goes with it, like {帽子 My hat}.`);
    at.push([en, m[1].slice(0, i).split('+').map(w => { const [word, n = 1] = w.split('#'), found = words.flatMap((x, k) => (x === word ? [k] : []))[n - 1]; if (found === undefined) no(`"${w.slice(0, 20)}" isn't a word in this line. Write it just as it is in the Japanese, without its reading: ${words.filter(x => /[\p{L}\p{N}]/u.test(x)).join(' ').slice(0, 120)}`); return found; })]);
  }
  put(src.slice(last)); return { en: text(at.map(x => x[0]).join(''), 'The English', max), at };
};
// What lights up together while a line is spoken. words: [{ n, beats, word, kana, punct, phrase }], at: the pieces from paired(). isName(word) knows the people of this story.
// A marked word lights alone, so です lights "is" and not the word before it. A particle nobody marked stays with its word. A name stays lit until さん, くん or 部長 has been said, and both light everything that either of them means.
const AFTER_NAME = /^(さん|ちゃん|さま|くん|うじ|し|どの|たん|たち|がた)$/, CALLED = /^(さん|ちゃん|様|さま|くん|君|氏|殿|たち|達|方|方々)$/, JOB = /^(先生|先輩|後輩|部長|課長|係長|社長|副社長|店長|駅長|会長|主任|室長|局長|校長|園長|村長|町長|市長|館長|工場長|隊長|船長|教授|博士|医師|選手|監督|コーチ|記者|刑事|巡査|専務|常務|支店長|管理人|親方|師匠|おばさん|おじさん|お姉さん|お兄さん|おばあさん|おじいさん)$/;
export function litTogether(words, at = [], isName = () => false) {
  const marked = n => at.some(([, of]) => of?.includes(n)), out = []; let before = null;
  for (const w of words) {
    const u = out.at(-1), address = before && !before.punct && (CALLED.test(w.word) && AFTER_NAME.test(w.kana) && !/^(は|が|を|に|で|へ|と|も|の|や|か)$/.test(before.word) || JOB.test(w.word) && isName(before.word));
    if (u && (w.punct ? u.phrase === w.phrase : address || !marked(w.n) && u.phrase === w.phrase)) { u.ns.push(w.n); u.beats += w.beats; u.words.push(w); u.phrase = w.phrase; } else out.push({ phrase: w.phrase, ns: [w.n], beats: w.beats, words: [w] });
    if (!w.punct || !/^[「『（]/.test(w.word)) before = w;
  }
  return out;
}
const text = (s, what, max) => { s = (s || '').trim(); if (!s) no(`${what} is missing.`); if (s.length > max) no(`${what} is too long: ${s.length} characters, and the most is ${max}.`); return s; };
// Japanese, with a reading on every kanji: 駅[えき] へ 行[い]きます=行く 。
function japanese(s, what, max = MAX.text) {
  s = text(s, what, max); const bare = s.replace(/=:[\x20-\x7E]*?(?= [^\x20-\x7E]|$)/g, '').replace(/=\S+/g, '');
  const left = bare.replace(/[\u3400-\u9FFF々〆〇ヶ]+\[([^\]]*)\]/g, (all, r) => (KANA.test(r) ? '' : no(`The reading in ${all} should be in kana.`))), k = /[\u3400-\u9FFF々〆〇]+/.exec(left);
  if (k) no(`${k[0]} needs its reading in square brackets, like 駅[えき].`); if (/[[\]]/.test(left)) no('There\'s a square bracket without its partner, or one that isn\'t right after a kanji.'); return s;
}
const either = (s, what, max) => (/[\u3040-\u30FF\u3400-\u9FFF]/.test(s || '') ? japanese(s, what, max) : text(s, what, max));
const fields = s => s.split('|').map(x => x.trim()), pairs = list => list.map(t => { const i = t.indexOf('='); return i < 0 ? [t] : [t.slice(0, i), t.slice(i + 1)]; });
const secs = (v, what) => number(v.replace(/s$/, ''), what, 0, MAX.wait);
const grip = (v, moving) => { const all = v.split(';').map(s => { const [n, hand = 'r', size, turn, ...more] = s.split(','); if (more.length) no(`hold=${s} has too many parts. It's thing,hand,size,turn.`); from('PROPS', 'thing', n); if (!['l', 'r', 'both', 'c'].includes(hand)) no(`In hold=${s}, the hand should be l, r or both.`); return [n, hand, ...(size !== undefined ? [number(size, 'The size of something held', 5, 400)] : []), ...(turn !== undefined ? [number(turn, 'The turn of something held', -360, 360)] : [])]; }); if (all.length > 2) no('Nobody can hold more than two things.'); return all.length > 1 ? all : all[0]; };
const KEYS = { under: v => number(v, 'under', 0, 1), ears: v => (['down', 'up'].includes(v) ? v : no('ears can be down or up, for somebody with long ears.')), hat: v => from('HATS', 'hat', v), back: v => number(v, 'back', 0, 1), specs: v => (['up', 'off'].includes(v) ? v : no('specs can be up, for glasses pushed up on the head, or off.')), feet: v => (['slippers', 'socks'].includes(v) ? v : no('feet can be slippers or socks.')), gloves: v => (v === '1' ? 1 : ['l', 'r'].includes(v) ? v : no('gloves is 1 for both hands, or l or r for one.')), pose: v => from('POSES', 'pose', v), wear: v => from('WEAR', 'way to dress', v), cam: v => from('VIEWS', 'view', v), face: v => (['1', '-1', '0'].includes(v) ? +v : no('face is 1 to look right, -1 to look left, or 0 to look straight ahead.')), k: v => number(v, 'k (the size)', .1, 6), g: v => number(v, 'g (where the feet are)', -200, 800), lean: v => number(v, 'lean', -90, 90), tilt: v => number(v, 'tilt', -90, 90), seat: v => number(v, 'seat', 0, 80), top: v => number(v, 'top', 0, 1), stain: v => number(v, 'stain', 0, 1), tail: v => number(v, 'tail', 0, 1), empty: v => number(v, 'empty', 0, 1), ticket: v => number(v, 'ticket', 0, 1), close: v => number(v, 'close', 0, 1), sign: v => (SHORT.test(v) ? v : no('sign can show up to four letters or kana.')), lcd: v => (SHORT.test(v) ? v : no('lcd can show up to four letters or kana.')) };
const arm = v => { for (const a of v.includes(',') && v.split(',').every(x => NUM.test(x)) && v.split(',').length === 4 ? [] : v.split(',')) if (!sets.ARMS.has(a) && !NUM.test(a)) no(`"${a.slice(0, 30)}" isn't something an arm can do.${near(a, ARMS)}`); return v.replace(/,/g, ' '); };
// Somebody small still fills a close-up, and long ears stay in it.
const near1 = name => { const size = made(name)?.size ?? 1; if (size >= 1) return { k: 1.8, g: 324 }; const k = 1.8 * Math.max(size, .85); return { k: Math.round(k / size * 1000) / 1000, g: Math.round(Math.max(101, topOf(name, {}) * k + 8) + 124 * k) }; };
// name place mood [arms] [key=value …]. In an anime everything after the name is optional once somebody is on the stage.
function figure(src, anime) {
  const [word, ...rest] = src.trim().split(/\s+/), q = {}, out = { move: {} }, name = who_(word), cat = name === 'mike'; let place, mood;
  if (rest[0] in OFF && anime) { out.move.off = OFF[rest.shift()]; }
  else if (rest.length && (rest[0] in PLACE || NUM.test(rest[0]))) place = rest.shift(); else if (!anime) no(`Where is ${word}? After the name comes R, L, C, C! or a number from 0 to 340.`);
  if (rest.length && !rest[0].includes('=') && (!anime || sets.MOODS.has(rest[0]))) mood = from('MOODS', 'mood', rest.shift()); else if (!anime) no(`How does ${word} feel? After the place comes a mood, such as happy.`);
  const x = place === undefined ? undefined : PLACE[place] ?? number(place, 'The place', -200, 540);
  if (place === 'C!') Object.assign(q, cat || ['penda', 'ponkotsu', 'maimai', 'shoe'].includes(name) ? { cam: 'close' } : near1(name));
  for (const [k, v] of pairs(rest)) {
    if (v === undefined) { if (anime && !/,/.test(k) && !sets.ARMS.has(k)) no(`"${k.slice(0, 30)}" isn't a mood or something an arm can do.${near(k, [...MOODS, ...ARMS])}`); q.a = arm(k); }
    else if (k === 'hold') q.hold = anime && v === 'none' ? null : grip(v);
    else if (anime && k === 'pose' && v === 'none') q.pose = 'stand'; else if (anime && k === 'wear' && v === 'none') q.wear = null; else if (anime && k === 'hat' && v === 'none') q.hat = null; else if (anime && k === 'gloves' && v === 'none') q.gloves = null;
    else if (anime && k === 'from') out.move.from = ['left', 'right', 'here'].includes(v) ? v : no('from is left, right or here.'); else if (anime && k === 'by') out.move.by = from('WAYS', 'way to move', v);
    else if (anime && k === 'in') out.move.in = secs(v, 'in'); else if (anime && k === 'wait') out.move.wait = v === 'no' ? 0 : v === 'yes' ? 1 : no('wait is yes or no.');
    else if (Object.hasOwn(KEYS, k)) q[k] = KEYS[k](v); else no(`"${k.slice(0, 30)}=" isn't something a character can have.${near(k, [...Object.keys(KEYS), 'hold', 'from', 'by', 'in', 'wait'])}`);
  }
  if (!cat && x !== undefined && !(anime && !mood)) q.face ??= place === 'C' || place === 'C!' ? 1 : x < 170 ? 1 : -1;
  return { ...out, name, x, mood, q };
}
function prop(src) {
  const [n, x, y, size, ...f] = src.trim().split(/\s+/), o = {}; from('PROPS', 'thing', n); if (y === undefined) no(`${n} needs a place: two numbers, across and down.`); let s = 100;
  const more = size === undefined ? [] : NUM.test(size) ? (s = number(size, 'The size', 1, 1200), f) : [size, ...f];
  for (const [k, v] of pairs(more)) if (k === 'back' && v === undefined) o.back = 1; else if (k === 'turn') o.turn = number(v ?? '', 'turn', -360, 360); else if (k === 'id' && ID.test(v || '')) o.id = v; else no(`"${k.slice(0, 30)}" isn't something a thing can have. After the size you can write back, turn= or id=.`);
  return [n, number(x, 'How far across', -900, 1240), number(y, 'How far down', -500, 700), s, ...(Object.keys(o).length ? [o] : [])];
}
// @ stamp round rails #B3352B #0B6291 | 駅[えき] | STATION | mike 50 46 90 mood=love; rails 50 82 90 ink=2
function stamp(val) {
  const [look, top, bottom, list] = fields(val), [shape, border, ink, ink2, finish] = (look || '').split(/\s+/), color = v => (/^#[0-9A-F]{6}$/i.test(v || '') ? v.toUpperCase() : no('A stamp needs two inks, such as #B3352B.')), o = { shape: from('STAMP_SHAPES', 'stamp shape', shape || ''), border: from('STAMP_BORDERS', 'stamp border', border || ''), ink: color(ink), ink2: color(ink2) };
  if (finish) o.finish = ['silver', 'gold', 'shimmer'].includes(finish) ? finish : no('The last word of a stamp\'s look is silver, gold or shimmer.');
  o.parts = (list || '').split(';').map(s => s.trim()).filter(Boolean).map(s => { const [part, x, y, size, ...more] = s.split(/\s+/), p = { part: /^[a-z][a-z0-9-]{0,24}$/i.test(part) ? part : no('A picture on a stamp starts with its name.'), x: number(x ?? '', 'How far across', 0, 100), y: number(y ?? '', 'How far down', 0, 100), size: number(size ?? '', 'The size', 30, 300) }; for (const [k, v = ''] of pairs(more)) if (k === 'turn') p.turn = number(v, 'turn', -180, 180); else if (k === 'ink') p.ink = number(v, 'ink', 1, 2); else if (k === 'mood') p.mood = /^[a-z]{1,16}$/.test(v) ? v : no('mood is one word.'); else if (k === 'text') p.text = SHORT.test(v) && v.length < 4 ? v : no('text is up to three letters.'); else no(`"${k.slice(0, 20)}=" isn't something a picture on a stamp can have.`); return p; });
  if (!o.parts.length || o.parts.length > 12) no('A stamp has between 1 and 12 pictures, with ; between them.'); if (top) o.top = text(top, 'The top of the stamp', 14); if (bottom) o.bottom = text(bottom, 'The bottom of the stamp', 22); return o;
}
// * camera in to=haru zoom=1.4 in=2
function action(src) {
  const [what, ...rest] = src.trim().split(/\s+/), flags = rest.filter(t => !t.includes('=')), q = Object.fromEntries(pairs(rest.filter(t => t.includes('=')))), only = (...ks) => { for (const k of Object.keys(q)) if (!ks.includes(k)) no(`* ${what} doesn't use "${k.slice(0, 20)}=".`); }, count = n => { if (flags.length > n) no(`* ${what} has too many parts.`); }, one = () => { count(1); return flags[0] ?? no(`* ${what} needs one more word after it.`); };
  const time = o => ({ ...o, ...(q.in !== undefined && { in: secs(q.in, 'in') }), ...(q.wait !== undefined && { wait: q.wait === 'yes' ? 1 : q.wait === 'no' ? 0 : no('wait is yes or no.') }) });
  switch (what) {
    case 'wait': only(); return { t: 'wait', s: secs(one(), 'How long to wait') };
    case 'sound': only(); return { t: 'sound', name: from('SOUNDS', 'sound', one()) };
    case 'noise': only(); return { t: 'noise', name: from('NOISES', 'background noise', one()) };
    case 'light': only('in'); return time({ t: 'light', time: from('TIMES', 'time of day', one()) });
    case 'weather': only(); return { t: 'weather', name: from('WEATHER', 'kind of weather', one()) };
    case 'mark': only(); return { t: 'mark', id: ID.test(one()) ? flags[0] : no('A mark is a short name in small letters, such as lost-ticket.') };
    case 'react': only(); count(2); return { t: 'react', who: who_(flags[0] || ''), name: from('REACTIONS', 'reaction', flags[1] || '') };
    case 'camera': { only('to', 'zoom', 'by', 'in', 'wait'); const move = from('CAMERA', 'camera move', one()); if (q.to !== undefined && Object.hasOwn(built, q.to)) q.to = built[q.to]; else if (q.to !== undefined && !sets.FIGURES.has(q.to) && !NUM.test(q.to)) no(`The camera can go to a character or a number, not "${q.to.slice(0, 30)}".`); return time({ t: 'camera', move, ...(q.to !== undefined && { to: NUM.test(q.to) ? number(q.to, 'to', -100, 440) : q.to }), ...(q.zoom !== undefined && { zoom: number(q.zoom, 'zoom', 1, 4) }), ...(q.by !== undefined && { by: number(q.by, 'by', 0, 200) }) }); }
    case 'move': { only('in', 'by', 'turn', 'wait'); count(4); const [id, x, y, size] = flags; if (!ID.test(id || '') || y === undefined) no('* move needs the name of a thing, then across and down.'); return time({ t: 'move', id, x: number(x, 'How far across', -900, 1240), y: number(y, 'How far down', -500, 700), ...(size && { size: number(size, 'The size', 1, 1200) }), ...(q.turn !== undefined && { turn: number(q.turn, 'turn', -1080, 1080) }), ...(q.by && { by: from('PATHS', 'way for a thing to move', q.by) }) }); }
    case 'titles': only(); count(0); return { t: 'titles' };
    case 'clock': only(); return { t: 'clock', time: /^(none|([01]?\d|2[0-4]):[0-5]\d)$/.test(one()) ? flags[0] : no('* clock shows a time such as 23:55, or none to take it away.') };
    case 'hide': only('in'); return time({ t: 'hide', id: ID.test(one()) ? flags[0] : no('* hide needs the name of a thing.') });
    default: return no(`"* ${what.slice(0, 30)}" isn't something we can do.${near(what, ['wait', 'sound', 'noise', 'light', 'weather', 'mark', 'react', 'camera', 'move', 'hide', 'titles', 'clock'])}`);
  }
}
const swapSide = s => ({ l: 'r', r: 'l' })[s] || s;
const mirror = ([name, x, mood, q]) => [name, 340 - x, mood, { ...q, ...(q.face && { face: -q.face }), ...(q.a && { a: name === 'mike' ? q.a.replace(/-(l|r)/g, (_, s) => '-' + swapSide(s)) : q.a.split(' ').reverse().join(' ') }), ...(q.hold && { hold: Array.isArray(q.hold[0]) ? q.hold.map(h => [h[0], swapSide(h[1]), ...h.slice(2)]) : [q.hold[0], swapSide(q.hold[1]), ...q.hold.slice(2)] }) }];
// Which ending somebody gets, from { question: true or false }. If the oops ending names its question (for=2), only that one counts. Otherwise any answer left wrong does.
export const endingOf = (m, answers) => { if (!m.endings) return 'done'; const n = m.endings.find(e => e.end === 'oops')?.for; return (n ? answers[n] === false : Object.values(answers).includes(false)) ? 'oops' : 'good'; };
// The question to go back to for the other ending: the one it names, or else the first one left wrong, or else the first one that can be.
export const deciderOf = (m, answers) => { const talks = (m.scenes || []).flatMap(x => x.steps.filter(t => t.t === 'talk')); return m.endings?.find(e => e.end === 'oops')?.for || (talks.find(t => answers[t.n] === false) || talks.find(t => t.options.some(o => o.kind === 'wrong')) || talks[0])?.n; };
export function parseStories(src) {
  const stories = [], series = [], problems = [], warnings = [], ids = new Set(); let m = null, p = null, at = 0, chapter = null, prop_ = false, ask = null, branch = null, aside = null, talk = null, return_ = 0; const talks = [], afters = [];
  const say = (line, message) => { if (problems.length < MAX.problems) problems.push({ line, message }); };
  if (typeof src !== 'string') return { stories, series, problems: [{ line: 0, message: 'This isn\'t a text file.' }], warnings };
  if (src.length > MAX.file) return { stories, series, problems: [{ line: 0, message: `This file is too big: ${src.length} characters, and the most is ${MAX.file}. Try splitting it into two.` }], warnings };
  const who = n => m.cast?.[n]?.figure ?? (Object.hasOwn(WHO, n) ? WHO[n] : undefined), anime = () => m.kind === 'anime' || m.kind === 'series';
  // A finished manga panel. Manga reads from right to left, so whoever speaks first has to stand on the right. Scenes drawn the other way round are flipped.
  const close = () => {
    if (!p) return; const q = p; p = null; prop_ = false;
    if (anime()) { if (!q.who.length) delete q.who; if (!q.prop.length) delete q.prop; return; }
    const spot = n => q.who.find(w => w[0] === who(n))?.[1], lines = q.say.filter(l => l[1]), xs = lines.map(l => spot(l[1]));
    if (lines.length > 1 && xs[0] !== undefined && xs[1] !== undefined && xs[0] < xs[1]) { q.who = q.who.map(mirror); q.prop = q.prop.map(([n, x, ...r]) => [n, 340 - x, ...r]); }
    let n = 0; for (const l of lines) { const x = spot(l[1]), side = lines.length > 1 ? (n++ ? 'l' : 'r') : x < 150 ? 'l' : 'r', how = l[4]; l[0] = side; l[4] = how !== 'talk' ? how : x === undefined ? (l[1] === 'メイ' ? 'talk.phone' : 'talk.off') : 'talk'; }
    if (!q.prop.length) delete q.prop; if (!q.who.length) delete q.who; if (!q.say.length) say(q.line ?? at, 'This panel has nobody speaking and no caption. Add a line, such as ハル> or box>.'); delete q.line;
  };
  const wrap = () => { // the end of a whole story
    close(); if (!m) return; const s = m, line = s.line; m = null; ask = branch = null; delete s.line;
    if (s.kind === 'series') { if (!s.scenes.length) delete s.scenes; delete s.kind; return; }
    const scenes = s.scenes || s.panels; if (!scenes.length) say(line, `${s.id} has no scenes yet. A scene starts with a line such as [room wide].`);
    if (s.pick && s.pick.options.length < 2) say(line, `${s.id} has a choice with only one answer. Add another line that starts with &.`);
    if (chapter) { say(line, 'The last chapter has no scene after it.'); chapter = null; } for (const k of ['before', 'always', 'next']) if (s[k] && !s[k].scenes.length) say(line, `"&= ${k}" in ${s.id} has no scenes.`);
    const oops = s.endings?.find(e => e.end === 'oops'), risky = talks.filter(([, t]) => t.options.some(o => o.kind === 'wrong')); if (oops && risky.length > 1 && !oops.for && !oops.scenes.some(x => x.missed || x.got)) warnings.push({ line: oops.line, message: `${risky.length} questions can go wrong here, and the oops ending doesn't say which one it's about. Name it, such as "&= oops for=${risky.at(-1)[1].n}", or give each question its own scenes with missed=.` }); for (const e of s.endings || []) delete e.line;
    for (const [n, t] of talks.splice(0)) { if (t.options.filter(o => o.kind === 'right').length !== 1) say(n, 'This question needs exactly one answer marked right.'); else if (t.options.length < 2) say(n, 'This question needs at least one more answer, marked near or wrong.'); if (t.options.some(o => o.kind === 'wrong') && !s.endings) say(n, 'A wrong answer can change how the story ends, so the story needs endings: lines that start with &= good and &= oops.'); }
    if (s.endings && s.endings.length !== 2) say(line, `${s.id} needs both endings, good and oops.`); for (const e of s.endings || []) if (!e.scenes.length) say(line, `The ${e.end} ending of ${s.id} has no scenes.`);
    const marks = new Set([...(s.scenes || []), ...(s.always?.scenes || [])].flatMap(x => x.steps.filter(t => t.t === 'mark').map(t => t.id))); for (const a of s.scenes ? s.asks : []) { if (a.mark && !marks.has(a.mark)) say(a.line, `There's no "* mark ${a.mark}" in this story, so there's nothing to play again.`); delete a.line; }
    if (s.kind === 'manga') { delete s.kind; if (!s.pick && !s.asks.length) say(line, `${s.id} needs a question at the end: a line that starts with ?.`); else if (s.pick) delete s.asks; }
  };
  const step = s => { const n = (p.steps ||= []); if (n.length >= MAX.steps) no(`A scene can have up to ${MAX.steps} things happen in it. Start a new one.`); n.push(s); };
  const need = what => { if (!m) no(`${what} has to come after a title. A story starts with a line like: # my-story | N5 | 雨[あめ] | Rain`); }, scene = what => { need(what); if (!p) no(`${what} has to be inside a scene. Start one with a line such as [room wide] Haru comes in.`); };
  const head = (body, kind) => {
    wrap(); built = {}; const f = fields(body); if (f.length !== 4) no(`A title has four parts with | between them: name, level, Japanese title, English title. This one has ${f.length}.`); const [id, level, title, en] = f;
    if (!ID.test(id)) no(`"${id.slice(0, 50)}" can't be the name of a story. Use small letters, numbers and hyphens, such as rainy-day.`); if (ids.has(id)) no(`There are two stories called "${id}". Each one needs its own name.`); if (stories.length + series.length >= MAX.stories) no(`A file can have up to ${MAX.stories} stories.`);
    from('LEVELS', 'level', level); japanese(title, 'The Japanese title', MAX.title); text(en, 'The English title', MAX.title); ids.add(id);
    if (kind === 'series') series.push(m = { id, level, title, en, kind, scenes: [], line: at }); else stories.push(m = { id, level, title, en, kind: 'manga', long: 1, panels: [], asks: [], line: at });
  };
  const setting = body => {
    need('A line that starts with @'); close(); const i = body.search(/\s/), key = i < 0 ? body : body.slice(0, i), val = i < 0 ? '' : body.slice(i + 1).trim(), shown = m.kind === 'series';
    if ((m.scenes || m.panels).length && key !== 'word') no('Lines that start with @ go under the title, before the first scene.');
    const both = (k, a, b) => { const [x, y] = fields(val); m[k] = { jp: japanese(x, a, MAX.title), en: text(y, b, MAX.title) }; };
    if (key === 'kind' && !shown) { if (val !== 'anime' && val !== 'manga') no('@ kind is manga or anime.'); m.kind = val; if (val === 'anime') { m.scenes = []; delete m.panels; delete m.long; } }
    else if (key === 'series' && !shown) { const [id, n] = val.split(/\s+/); if (!ID.test(id || '')) no('@ series needs the name of the series, then the episode number.'); m.series = id; m.number = number(n ?? '', 'The episode number', 0, 999); }
    else if (key === 'cast') { const [n, fig, voice, ...en] = val.split(/\s+/); if (!n || !fig || !voice || !en.length) no('@ cast needs four things: the name used in the script, a character, a voice and the English name.'); if (Object.keys(m.cast ||= {}).length >= MAX.cast) no(`A story can have up to ${MAX.cast} people.`); if (n.length > 20 || /[>|<&"]/.test(n) || ['__proto__', 'constructor', 'box'].includes(n)) no(`"${n.slice(0, 30)}" can't be used as a name.`); if (voice !== '-' && !Object.hasOwn(CAST, voice)) no(`A voice is one of ${Object.keys(CAST).join(', ')}, or - for nobody. docs/VOICES.md says how each one sounds.`); const figure = fig === '-' ? undefined : who_(fig), fits = figure && suits(figure); if (voice !== '-' && figure && (Object.hasOwn(PEOPLE, figure) || Object.hasOwn(ANIMALS, figure) || figure !== fig) && !fits.includes(voice)) no(fits.length === 1 ? `${fig} always has the voice ${fits[0]}.` : `The voice ${voice} doesn't suit how ${fig} looks. Try ${fits.join(', ')}.`); m.cast[n] = { ...(figure && { figure }), voice, en: text(en.join(' '), 'The English name', 40) }; }
    else if (key === 'person') { const [n, ...parts] = val.split(/\s+/); if (!/^[a-z][a-z0-9]{1,19}$/.test(n)) no('@ person starts with a short name in small letters, such as: @ person yui hair=bob,brown skin=2 looks=feminine'); if (sets.FIGURES.has(n)) no(`There's already a character called ${n}. Pick another name.`); if (Object.hasOwn(built, n)) no(`${n} is here twice.`); if (Object.keys(built).length >= MAX.cast) no(`A story can have up to ${MAX.cast} people.`); let f; try { f = lookOf(parts); } catch (e) { no(e.message); } if (Object.values(built).includes(f)) no(`${n} looks exactly like somebody else in this story. Change something, such as the hair or the clothes.`); built[n] = f; }
    else if (key === 'word') { const [w, e] = fields(val), g = /^(\S+)$/.exec(w || ''); if (!g) no('@ word needs one Japanese word with its reading, then | and what it means.'); japanese(w, 'The word', 40); if (Object.keys(m.words ||= {}).length >= MAX.words) no(`A story can explain up to ${MAX.words} words.`); const s = w.replace(/\[[^\]]*\]/g, ''); if (s !== '__proto__') m.words[s] = text(e, 'The meaning', 120); }
    else if (key === 'subtitles' && !shown) m.subtitles = ['on', 'first', 'off'].includes(val) ? val : no('@ subtitles is on, first or off.');
    else if (key === 'stamp' && !shown) m.stamp = stamp(val);
    else if (key === 'season' && shown) { const [a, jp, en, st] = fields(val), [n, count] = a.split(/\s+/); (m.seasons ||= []).push({ n: number(n || '', 'The season', 1, 99), count: number(count || '', 'How many episodes it has', 1, 99), jp: japanese(jp, 'The name of the season', MAX.title), en: text(en, 'The English name', MAX.title) }); if (st) no('@ season has three parts.'); }
    else if (key === 'watch' && shown) { if (!['in order', 'any order'].includes(val)) no('@ watch is "in order" or "any order".'); m.watch = val; }
    else if (key === 'after' && shown) { if (!ID.test(val)) no('@ after needs the name of the series to watch first, such as: @ after my-first-series'); if (val === m.id) no('A series can\'t come after itself.'); m.after = val; afters.push([at, m]); }
    else if (key === 'about') m.about = text(val, 'The description', MAX.english); else if (key === 'by') m.by = text(val, 'The name', 80);
    else if (key === 'studio' && shown) both('studio', 'The studio\'s Japanese name', 'The studio\'s English name'); else if (key === 'theme' && shown) m.theme = ID.test(val) ? val : no('@ theme is the name of a song, in small letters, such as my-first-theme.');
    else no(`"@ ${key.slice(0, 30)}" isn't a setting for a ${shown ? 'series' : 'story'}.${near(key, shown ? ['studio', 'theme', 'season', 'watch', 'after', 'about', 'cast', 'by', 'word'] : ['kind', 'series', 'person', 'cast', 'word', 'subtitles', 'stamp', 'about', 'by'])}`);
  };
  const start = line => {
    need('A scene'); close(); ask = null; const g = /^\[([^\]]*)\]\s*(.*)$/.exec(line); if (!g) no('A scene looks like this: [room wide] Haru comes in.'); const [bg, cam, ...rest] = g[1].trim().split(/\s+/), o = {};
    from('BACKGROUNDS', 'background', bg); if (!cam) no(`How close is the camera? After ${bg} comes wide, mid or close.`); from('VIEWS', 'view', cam); const alt = text(g[2], 'A description of the picture, for people who can\'t see it,', MAX.note);
    for (const [k, v = ''] of pairs(rest)) { if (!anime()) no(`In a manga, a scene only has a background and a view. "${k.slice(0, 20)}" is for anime.`); if (k === 'time') o.time = from('TIMES', 'time of day', v); else if (k === 'weather') o.weather = from('WEATHER', 'kind of weather', v); else if (k === 'cut') o.cut = from('CUTS', 'kind of cut', v); else if (k === 'missed' || k === 'got') { o[k] = number(v, k, 1, talks.length); if (v % 1) no(`${k} is the number of a question, counting from 1.`); } else no(`"${k.slice(0, 20)}" isn't something a scene can have. Try time=, weather=, cut=, missed= or got=.`); }
    const list = branch ? branch[anime() ? 'scenes' : 'panels'] : m.scenes || m.panels; if (list.length >= MAX.scenes) no(`A story can have up to ${MAX.scenes} scenes.`);
    list.push(p = anime() ? { bg, cam, alt, ...o, who: [], prop: [], steps: [], ...(chapter && { chapter }) } : { cam, bg, focus: 0, alt, who: [], prop: [], say: [], line: at }); chapter = null;
  };
  const lines = src.split(/\r\n|\r|\n/); let spoken = 0;
  for (const raw of lines) {
    at++; const line = raw.trim(), body = line.slice(1).trim(); if (!line || line.startsWith('//')) continue;
    try {
      if (raw.length > MAX.line) no(`This line is too long: ${raw.length} characters, and the most is ${MAX.line}.`); if (/[\u0000-\u0008\u000B-\u001F\u007F\u202A-\u202E\u2066-\u2069]/.test(line)) no('There\'s an invisible character in this line that could cause trouble. Type the line again.');
      if (line.startsWith('##')) { spoken = 0; head(line.slice(2).trim(), 'series'); } else if (line[0] === '#') { spoken = 0; head(body); }
      else if (line[0] === '@') setting(body);
      else if (line[0] === '[') start(line);
      else if (line[0] === '%') { need('A chapter'); if (!anime()) no('Chapters are for anime.'); close(); const [jp, en] = fields(body); chapter = { jp: japanese(jp, 'The name of the chapter', MAX.title), en: text(en, 'The English name', MAX.title) }; }
      else if (line[0] === '!') { scene('A sound word'); const [word, side, ...more] = fields(body), t = text(word, 'The sound word', 12); if (more.length || side !== undefined && !['left', 'right'].includes(side)) no('After the sound word, you can say which side it goes on: left or right.'); if (anime()) step({ t: 'sfx', text: t }); else { const pos = side ? SFX_AT[side === 'left' ? 0 : 1] : SFX_AT[(m.panels.length + m.id.length) % 4]; p.sfx = [t, ...pos]; } }
      else if (line[0] === '*') { scene('A line that starts with *'); if (!anime()) no('Lines that start with * are for anime. Add "@ kind anime" under the title to use them.'); step(action(body)); }
      else if (line.startsWith('?>')) { scene('A question to answer'); if (!anime()) no('Answering for a character (?>) is for anime.'); const [name, jp, en, as, how] = fields(line.slice(2)); if (!name || name.length > 20) no('After ?> comes who is asking, then | and the Japanese, the English and who answers.'); if (++spoken > MAX.lines) no(`A story can have up to ${MAX.lines} spoken lines.`); step(talk = { t: 'talk', who: name, ...(who(name) && { figure: who(name) }), jp: japanese(jp, 'The Japanese'), ...paired(en, jp, MAX.english), ...(as && { as, ...(who(as) && { asFigure: who(as) }) }), ...(how && { asHow: from('HOW', 'way to say something', how) }), options: [], n: talks.length + 1 }); talks.push([at, talk]); return_ = 1; }
      else if (line.startsWith('- ')) {
        if (!talk) no('An answer that starts with - goes straight under a question that starts with ?>.'); if (talk.options.length >= MAX.options) no(`A question can have up to ${MAX.options} answers.`); const [kind, jp, en, back, backEn] = fields(line.slice(1)); if (!['right', 'near', 'wrong'].includes(kind)) no(`An answer is right, near or wrong, not "${kind.slice(0, 20)}".${near(kind, ['right', 'near', 'wrong'])}`);
        if (kind !== 'right' && !back) no(`What does ${talk.who} say to that? A ${kind} answer needs a reply: the Japanese, then | and the English.`); if (++spoken > MAX.lines) no(`A story can have up to ${MAX.lines} spoken lines.`);
        talk.options.push({ kind, jp: japanese(jp, 'The answer'), ...paired(en, jp, MAX.english), ...(back && { back: { jp: japanese(back, 'The reply'), ...paired(backEn, back, MAX.english) } }) }); return_ = 1;
      }
      else if (line.startsWith('&=')) {
        need('An ending'); close(); if (!anime()) no('Endings that start with &= are for anime. In a manga, use &? and &.'); const [what, jp, en, note] = fields(line.slice(2)), [end, ...more] = what.split(/\s+/); let about;
        for (const [k, v = ''] of pairs(more)) { if (k !== 'for' || end !== 'oops') no(`"${k.slice(0, 20)}" can't go here. Only the oops ending can have something after it: for=, with the number of the question that leads to it.`); about = number(v, 'for', 1, talks.length); if (v % 1) no('for is the number of a question, counting from 1.'); if (!talks[about - 1][1].options.some(o => o.kind === 'wrong')) no(`Question ${about} has no answer marked wrong, so nobody could reach this ending.`); }
        if (['before', 'always', 'next'].includes(end)) { if (m[end]) no(`This story already has "&= ${end}".`); m[end] = branch = { ...(end === 'next' && { jp: japanese(jp, 'The title of the next episode', MAX.title), en: text(en, 'The English title', MAX.title) }), scenes: [] }; continue; }
        if (end !== 'good' && end !== 'oops') no('After &= comes good or oops for an ending, always for what follows both, before for a recap, or next for a preview.'); if (m.endings?.some(e => e.end === end)) no(`This story already has its ${end} ending.`);
        (m.endings ||= []).push(branch = { end, line: at, ...(about && { for: about }), jp: japanese(jp, 'The name of the ending', MAX.title), en: text(en, 'The English name', MAX.title), note: text(note, 'The note', MAX.note), scenes: [] }); aside = branch;
      }
      else if (line.startsWith('&?')) { need('A choice'); close(); if (m.pick) no('A story can have one choice.'); m.pick = { q: either(line.slice(2), 'The question', MAX.english), options: [] }; }
      else if (line[0] === '&') { need('A choice'); close(); if (!m.pick) no('Before the first & comes the question, in a line that starts with &?.'); if (m.pick.options.length >= MAX.choices) no(`A choice can have up to ${MAX.choices} answers.`); const [jp, en, end, note] = fields(body); if (!ID.test(end || '') || m.pick.options.some(o => o.end === end)) no('A choice has four parts: Japanese, English, a short name for this ending, and a note. Each ending needs its own name.'); m.pick.options.push(branch = { end, jp: japanese(jp, 'The choice'), en: text(en, 'The English', MAX.english), note: text(note, 'The note', MAX.note), [anime() ? 'scenes' : 'panels']: [] }); }
      else if (line[0] === '?') {
        need('A question'); const now = line[1] === '?'; if (now && !anime()) no('Questions in the middle (??) are for anime. Use one ? in a manga.'); if (now) scene('A question in the middle'); else close(); const [q, ...o] = fields(line.slice(now ? 2 : 1)); if (m.kind === 'series') no('A series can\'t have questions. Put them in an episode.');
        if (o.length < 2 || o.length > MAX.options) no(`A question needs the right answer first, then one to ${MAX.options - 1} wrong ones, with | between them.`); if (m.asks.length >= MAX.asks) no(`A story can have up to ${MAX.asks} questions.`); either(q, 'The question', MAX.english); o.forEach(x => either(x, 'An answer', MAX.english)); if (new Set(o).size < o.length) no('Two of the answers are the same.');
        if (anime()) { ask = { q, o, right: 0, line: at }; if (now) { ask.now = 1; step({ t: 'ask', n: m.asks.length }); } m.asks.push(ask); } else { const turn = (m.asks.length + m.id.length) % o.length; m.asks.push([q, [...o.slice(turn), ...o.slice(0, turn)], (o.length - turn) % o.length]); }
      }
      else if (line[0] === '=') { if (!ask) no('A line that starts with = goes straight under a question in an anime.'); const [mark, why, en, ...each] = fields(body); if (mark) ask.mark = ID.test(mark) ? mark : no('The first part is the name of a mark in the story.'); ask.why = text(why, 'The explanation', MAX.note); aside = ask; if (en) ask.en = text(en, 'The question in English', MAX.english); if (each.length) { if (each.length !== ask.o.length) no('If one answer is in English here, they all should be, in the same order as in the question.'); ask.oEn = each.map(x => text(x, 'The answer in English', MAX.english)); } }
      else if (line[0] === '~') { need('A note'); close(); m.note = text(body, 'The note', MAX.note); aside = m; }
      // The note just above, in Japanese, for anyone who has turned English off.
      else if (line[0] === '^') { if (!aside) no('A line that starts with ^ goes under a line with a note in it, and says the same in Japanese.'); aside[aside === ask ? 'whyJa' : 'noteJa'] = japanese(body, 'The note in Japanese', MAX.note); aside = null; }
      else if (/^[^|;]+?> /.test(line) || /^[^\s|;]+>$/.test(line)) {
        scene('A spoken line'); const i = line.indexOf('>'), name = line.slice(0, i).trim(), f = fields(line.slice(i + 1)), how = f[2] ? from('HOW', 'way to say something', f[2]) : 'talk'; if (f.length > 3) no('A spoken line has the Japanese, then | and the English. There\'s one | too many here.'); const jp = japanese(f[0], 'The Japanese'), { en, at: pieces } = anime() ? paired(f[1], f[0], MAX.english) : { en: text(f[1], 'The English', MAX.english) }; if (name.length > 20) no('That name is too long.');
        if (++spoken > MAX.lines) no(`A story can have up to ${MAX.lines} spoken lines.`); if (anime()) step({ t: 'say', who: name === 'box' ? '' : name, ...(name !== 'box' && who(name) && { figure: who(name) }), jp, en, ...(pieces && { at: pieces }), ...(how !== 'talk' && { how }) }); else p.say.push(name === 'box' ? ['box', '', jp, en] : ['r', name, jp, en, how]);
      }
      else {
        scene('This line'); const began = p.steps?.length > 0; let things = prop_ && !anime();
        for (const part of line.split(';').reduce((a, s) => (/^\w+,/.test(s) ? [...a.slice(0, -1), a.at(-1) + ';' + s] : [...a, s]), [])) {
          const s = part.trim(); if (!s) continue;
          if (s[0] === '+' || things) { things = true; const v = prop(s.replace(/^\+\s*/, '')); if (p.prop.length >= MAX.props) no(`A scene can have up to ${MAX.props} things in it.`); if (began) step({ t: 'prop', prop: v }); else p.prop.push(v); }
          else { const f = figure(s, anime()); if (!anime()) { if (p.who.length >= MAX.figures) no(`A panel can have up to ${MAX.figures} characters.`); p.who.push([f.name, f.x, f.mood, f.q]); } else { const here = p.who.some(v => v[0] === f.name) || p.steps.some(v => v.t === 'fig' && v.name === f.name); if (!here && (f.x === undefined || !f.mood)) no(`${called(f.name)} isn't in this scene yet, so say where they are and how they feel, such as: ${f.name} R happy`); if (!began && !f.move.from && !here) { if (p.who.length >= MAX.figures) no(`A scene can have up to ${MAX.figures} characters.`); p.who.push([f.name, f.x, f.mood, f.q]); } else step({ t: 'fig', name: f.name, ...(f.x !== undefined && { x: f.x }), ...(f.mood && { mood: f.mood }), q: f.q, ...f.move }); } }
        }
        prop_ = things;
      }
      if (return_) return_ = 0; else talk = null; // answers have to follow their question
      if (prop_ && (line[0] === '!' || /^[^|;]+?> /.test(line))) prop_ = false;
    } catch (e) { if (!(e instanceof Oops)) throw e; say(at, e.message); }
  }
  at = lines.length; wrap();
  // A series can come after one that's further down, so this is checked at the end.
  for (const [line, s] of afters) {
    if (!series.some(x => x.id === s.after)) { say(line, `There's no series called "${s.after}" in this file.${near(s.after, series.map(x => x.id).filter(x => x !== s.id))}`); delete s.after; continue; }
    const met = new Set([s.id]); for (let x = s; x?.after; x = series.find(y => y.id === x.after)) { if (x.after === s.id) { say(line, `${s.id} and ${x.id} each wait for the other, so nobody could tell which to watch first.`); delete s.after; break; } if (met.has(x.after)) break; met.add(x.after); }
  }
  return { stories, series, problems, warnings };
}
// Our own stories are checked by the tests, so here a problem is a mistake in the app.
export const parseManga = src => { const r = parseStories(src); if (r.problems.length) throw new Error('Line ' + r.problems[0].line + ': ' + r.problems[0].message); return r.stories; };
