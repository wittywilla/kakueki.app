// What a stamp is. Ours, the anime’s and the owners' all pass through here, and so does anything that arrives in a file. docs/STAMPS.md explains it in words.
// A stamp is only ever data: no markup, no addresses outside the app and no code. Anything not listed here is dropped.
import { PARTS, MOODS, HOLDS } from './stamp-parts.js';
import { drawnArt } from './stamps.js';

export const SHAPES = { round: 'Round', square: 'Square', soft: 'Cushion', wavy: 'Wavy', scallop: 'Scalloped', flower: 'Flower', clover: 'Clover', hexagon: 'Hexagon', octagon: 'Octagon', ticket: 'Postage stamp', plum: 'Plum blossom', shield: 'Shield', sun: 'Sunburst', drop: 'Petal' };
export const BORDERS = { double: 'Double line', single: 'Single line', thick: 'Thick line', dotted: 'Dots', dashed: 'Dashes', rails: 'Rails', beads: 'Beads', stars: 'Stars', lace: 'Lace', none: 'No border' };
// Special inks, from special to rarest. They’re for stamps that took real work, and for the secret ones. Never for luck, and never for a day that can be missed for good.
export const FINISHES = { silver: 'Silver ink', gold: 'Gold ink', shimmer: 'Shimmering ink', foil: 'Rainbow foil' };
export const OUR_FINISHES = ['foil']; // only for a whole anime series, so nothing else ever looks like it
export const SECTIONS = ['lines', 'quests', 'talks', 'stories', 'radio', 'news', 'manga', 'anime', 'station', 'places', 'tests', 'express', 'daily', 'days', 'own'];
export const INKS = { '#B3352B': 'Vermilion', '#C2410C': 'Persimmon', '#8A5A00': 'Mustard', '#1F7A4A': 'Pine', '#4D7C0F': 'Matcha', '#0F6E6E': 'Teal', '#0B6291': 'Sea blue', '#2B4A9B': 'Indigo', '#6B4A9E': 'Wisteria', '#B02F63': 'Plum', '#7A5212': 'Chestnut', '#34495E': 'Slate' };
export const MOST = { parts: 12, ja: 40, kana: 120, en: 60, how: 120, story: 300, words: 8, group: 40, top: 14, bottom: 22, big: 4, held: 3, name: 40, bytes: 6000 };
export const PAPER = '#FFFBF0';

const thing = v => !!v && typeof v === 'object' && !Array.isArray(v), len = s => [...s].length;
// Hidden letters that change which way text runs, and broken halves of letters.
const HIDDEN = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff\ufff9-\uffff\ud800-\udfff]/;
export const clean = s => typeof s === 'string' && !HIDDEN.test(s.replace(/[\ud800-\udbff][\udc00-\udfff]/g, ''));
const light = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => (c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4)).reduce((a, c, i) => a + c * [.2126, .7152, .0722][i], 0);
export const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
export const goodInk = s => typeof s === 'string' && /^#[0-9a-f]{6}$/i.test(s) && contrast(s, PAPER) >= 3;
export const bare = ja => ja.replace(/\[[^\]]*\]/g, '').replace(/([^\x21-\x7e]) +(?=[^\x21-\x7e])/g, '$1').replace(/([^\x21-\x7e]) +(?=[^\x21-\x7e])/g, '$1').trim();
export const isOwnId = s => /^own:[a-z0-9]{8}:[a-z0-9]{6}$/.test(s), pictureId = s => /^[0-9a-f]{32}$/.test(s);
const ID = /^(s|j|stop|line|days|day|words|write|exam|graded|news|place|own):[\p{L}\p{M}\p{N}_:.'-]{1,110}$/u, LINK = /^#\/[\w/.%'-]{0,150}$/;

export const isStampId = s => typeof s === 'string' && ID.test(s);

// The design alone. Gives back a tidy copy, or throws with words an owner can act on.
export function checkDesign(d, { ours = false } = {}) {
  const no = m => { throw new Error(m); }, out = {}; if (!thing(d)) no('The stamp has no design.');
  const finish = Object.hasOwn(FINISHES, d.finish ?? '') && (ours || !OUR_FINISHES.includes(d.finish)) ? { finish: d.finish } : {};
  if (ours && d.drawn !== undefined) { if (!drawnArt(d.drawn)) no(`There’s no picture called "${d.drawn}".`); return { drawn: d.drawn, ...finish }; }
  Object.assign(out, finish);
  if (!Object.hasOwn(SHAPES, d.shape)) no('Choose one of the shapes.'); out.shape = d.shape; if (!Object.hasOwn(BORDERS, d.border)) no('Choose one of the borders.'); out.border = d.border;
  if (!goodInk(d.ink)) no('That ink is too pale to read on paper. Choose a darker one.'); out.ink = d.ink.toUpperCase(); if (d.ink2 !== undefined && d.ink2 !== null) { if (!goodInk(d.ink2)) no('The second ink is too pale to read on paper. Choose a darker one.'); out.ink2 = d.ink2.toUpperCase(); }
  const num = (v, lo, hi, or) => { if (v === undefined) return or; if (!Number.isFinite(v) || v < lo || v > hi) no('A picture part is too big, too small or outside the stamp.'); return Math.round(v * 10) / 10; }, text = (v, most, what) => { if (!clean(v)) no(`${what} has letters that can’t be used.`); v = v.trim(); if (len(v) > most) no(`${what} can have up to ${most} letters.`); return v; };
  const parts = d.parts ?? []; if (!Array.isArray(parts)) no('The stamp has no design.'); if (parts.length > MOST.parts) no(`A stamp can have up to ${MOST.parts} picture parts.`);
  out.parts = parts.map(p => {
    if (!thing(p) || !Object.hasOwn(PARTS, p.part)) no('One of the picture parts isn’t known here.');
    const q = { part: p.part, x: num(p.x, 0, 100, 50), y: num(p.y, 0, 100, 50), size: num(p.size, 30, 300, 100) }, turn = num(p.turn, -180, 180, 0); if (turn) q.turn = turn; if (p.ink === 2) q.ink = 2; if (Object.hasOwn(MOODS, p.mood ?? '')) q.mood = p.mood;
    if (p.text !== undefined && HOLDS.includes(p.part)) { const t = text(p.text, MOST.held, 'The writing on a picture part'); if (t) q.text = t; } return q;
  });
  if (d.picture !== undefined && d.picture !== null) { if (!thing(d.picture) || !pictureId(d.picture.id)) no('The uploaded picture is missing.'); out.picture = { id: d.picture.id, look: d.picture.look === 'color' ? 'color' : 'ink', size: num(d.picture.size, 30, 200, 100) }; }
  for (const [k, what] of [['top', 'The words at the top'], ['bottom', 'The words at the bottom'], ['big', 'The big letters']]) if (d[k]) { const t = text(d[k], MOST[k], what); if (t) out[k] = t; }
  if (!out.parts.length && !out.picture && !out.big && !out.top && !out.bottom) no('Add a picture or some words first.'); return out;
}

// How a stamp is earned.
const LEVEL = /^N[1-5]$/, day = s => { const m = /^(?:(\d{4})-)?(\d\d)-(\d\d)$/.exec(s ?? ''); if (!m) return false; const t = new Date(Date.UTC(+(m[1] || 2024), m[2] - 1, +m[3])); return t.getUTCMonth() === m[2] - 1 && t.getUTCDate() === +m[3]; }, name = s => typeof s === 'string' && s.length > 0 && s.length <= 80 && clean(s), count = n => Number.isInteger(n) && n > 0 && n <= 100000;
const WAYS = {
  scene: e => name(e.id) && (e.ending === undefined || name(e.ending)) && { id: e.id, ...(e.ending !== undefined && { ending: e.ending }) }, any: e => Array.isArray(e.of) && e.of.length > 0 && e.of.length <= 200 && e.of.every(name) && { of: [...e.of] }, all: e => WAYS.any(e), season: e => WAYS.any(e) && count(e.n) && e.n <= 200 && e.of.length <= e.n && { of: [...e.of], n: e.n }, met: e => WAYS.any(e), story: e => name(e.id) && { id: e.id }, stop: e => name(e.id) && { id: e.id }, line: e => name(e.id) && { id: e.id },
  days: e => count(e.n) && { n: e.n }, words: e => count(e.n) && { n: e.n }, date: e => day(e.on) && { on: e.on }, writing: e => ['hiragana', 'katakana'].includes(e.set) && { set: e.set },
  exam: e => LEVEL.test(e.level) && ['done', 'pass'].includes(e.result) && { level: e.level, result: e.result }, graded: e => name(e.level) && ['finish', 'pass', 'top'].includes(e.stamp) && { level: e.level, stamp: e.stamp }, hand: () => ({}),
};
export const OWN_WAYS = ['stop', 'story', 'scene', 'days', 'date', 'hand'];
export function checkEarn(e, ways = Object.keys(WAYS)) { const got = thing(e) && ways.includes(e.when) && Object.hasOwn(WAYS, e.when) && WAYS[e.when](e); if (!got) throw new Error('Choose what earns this stamp.'); return { when: e.when, ...got }; }

// A whole stamp. ours: one that comes with Kakueki. Everyone else’s goes in the "own" section, under the name of its server.
export function checkStamp(s, { ours = false } = {}) {
  const no = m => { throw new Error(m); }; if (!thing(s)) no('That isn’t a stamp.'); if (JSON.stringify(s).length > MOST.bytes) no('That stamp has too much in it.');
  const text = (k, what, need, most = MOST[k]) => { const v = s[k]; if (v === undefined || v === null || v === '') { if (need) no(`${what} is missing.`); return undefined; } if (!clean(v)) no(`${what} has letters that can’t be used.`); const t = v.trim(); if (!t && need) no(`${what} is missing.`); if (len(k === 'ja' ? bare(t) : t) > most || len(t) > MOST.kana * 3) no(`${what} can have up to ${most} letters.`); return t || undefined; };
  const out = { id: s.id, section: ours ? s.section : 'own' }; if (typeof s.id !== 'string' || !ID.test(s.id) || isOwnId(s.id) === ours) no('The stamp has no proper number.'); if (!SECTIONS.includes(out.section)) no('The stamp isn’t in a section.');
  out.en = text('en', 'The name', true); const ja = text('ja', 'The Japanese name', ours); if (ja) out.ja = ja; if (ours && s.kana) out.kana = text('kana', 'The reading', false, MOST.kana); for (const [k, what] of [['how', 'How to earn it'], ['story', 'The story'], ['group', 'The heading']]) { const t = text(k, what, false); if (t) out[k] = t; }
  if (!ours) { const t = text('server', 'The server’s name', false, MOST.name); if (t) out.server = t; }
  if (s.words !== undefined) { if (!Array.isArray(s.words) || s.words.length > MOST.words || !s.words.every(w => Array.isArray(w) && w.length === 2 && w.every(x => clean(x) && x.trim() && len(x) <= 60))) no(`A stamp can have up to ${MOST.words} words, each with its meaning.`); if (s.words.length) out.words = s.words.map(w => w.map(x => x.trim())); }
  if (s.from !== undefined && s.from !== null) { if (typeof s.from !== 'string' || !LINK.test(s.from)) no('The link can only go to a page in Kakueki.'); out.from = s.from; } if (s.secret === true) out.secret = true;
  out.earn = checkEarn(s.earn, ours ? undefined : OWN_WAYS); out.design = checkDesign(s.design, { ours }); return out;
}
