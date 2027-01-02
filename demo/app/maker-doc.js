// A lesson file as a list of things to edit. The text itself is always the truth: changing one part rewrites only those letters,
// so comments, spacing and everything else stay exactly as they were.
import { parseTokens } from './text.js';

// What each kind of line holds. A mark at the start says which it is, and the names are its parts in order. "more" parts repeat.
const SAY = ['who', 'jp', 'en'], LINE = {
  vocab: [['stop', '#', ['name', 'jp', 'romaji'], 0], ['word', '', ['word', 'kana', 'pos', 'en'], 1]],
  kanji: [['level', '#', ['level'], 0], ['kanji', '', ['char', 'on', 'kun', 'en', 'strokes'], 1]],
  grammar: [['level', '# ', ['level'], 0], ['point', '@ ', ['title', 'en'], 1], ['gap', '- ', ['jp', 'en', 'wrong'], 2], ['body', '', ['text'], 2]],
  phrases: [['stop', '# ', ['name', 'jp', 'romaji'], 0], ['phrase', '', ['phrase', 'kana', 'plain', 'en', 'register', 'note'], 1]],
  pitch: [['pitch', '', ['word', 'kana', 'accent', 'en'], 0]],
  moves: [['move', '', ['from', 'to'], 0]],
  examples: [['entry', '@ ', ['word', 'kana'], 0], ['ex', '- ', ['jp', 'en'], 1], ['note', '! ', ['text'], 1]],
  journeys: [['story', '@ ', ['id', 'kind', 'title', 'kana', 'en', 'level', 'place', 'next'], 0], ['part', ':', ['name'], 1], ['go', '-> ', ['to'], 2], ['ask', '? ', ['text'], 2], ['reply', '* ', ['jp', 'en', 'go', 'grade', 'note'], 3], ['say', '>', SAY, 2]],
  talks: [['talk', '@', ['id', 'stop', 'title', 'en', 'goal', 'scene'], 0], ['role', '&', ['who', 'en'], 1], ['quiz', '?', ['q', 'right', 'wrong'], 1, 'more'], ['also', '=', ['to', 'jp', 'en'], 1], ['about', '~', ['text'], 1], ['wrong', '-', ['jp', 'en', 'why'], 2], ['or', '+', ['jp'], 2], ['key', '!', ['jp', 'en'], 2], ['say', '>', SAY, 1]],
  radio: [['talk', '@', ['id', 'level', 'title', 'en', 'about'], 0], ['role', '&', ['who', 'en'], 1], ['quiz', '?', ['q', 'right', 'wrong'], 1, 'more'], ['about', '~', ['text'], 1], ['say', '>', SAY, 1]],
  news: [['story', '@', ['id', 'level', 'topic', 'section', 'title', 'en', 'scene', 'by'], 0], ['chart', '%%', ['jp', 'en', 'unit'], 1], ['bar', '%', ['jp', 'en', 'n'], 2], ['head', '#', ['jp', 'en'], 1], ['quiz', '?', ['q', 'right', 'wrong'], 1, 'more'], ['topic', '*', ['jp', 'en'], 1], ['answer', '+', ['jp', 'en'], 2], ['about', '~', ['text'], 1], ['line', '', ['jp', 'en'], 1]],
  briefs: [['brief', '@', ['stop'], 0], ['line', '', ['jp', 'en'], 1]],
  people: [['person', '', ['name', 'en', 'voice', 'face'], 0]],
  words: [['gloss', '', ['word', 'en'], 0]],
  lesson: [['set', '', ['key', 'a', 'b', 'c'], 1]],
};
// The parts of one of the owner's own lessons, in the order they're written.
export const PARTS = [['lesson', 'lesson'], ['words', 'vocab'], ['examples', 'examples'], ['grammar', 'grammar'], ['talk', 'talks'], ['story', 'journeys']];
const SECTION = Object.fromEntries(PARTS), HEADS = ['story', 'talk'];
export const isOwn = f => /^own-[a-z0-9]{6}\.txt$/.test(f);
// The files of things people say, and the line each belongs to.
export const LINE_OF = { e: 'EK', t: 'TK', v: 'VI', l: 'LV' };
export const kindOf = f => (isOwn(f) ? 'own' : f.startsWith('vocab') ? 'vocab' : f.startsWith('kanji') ? 'kanji' : f.startsWith('grammar') ? 'grammar' : /^(ekimae|tokyo|visiting|living)/.test(f) ? 'phrases' : f.startsWith('pitch') ? 'pitch' : f.startsWith('moves') ? 'moves' : f.startsWith('examples') ? 'examples' : f.startsWith('journeys') ? 'journeys' : f.startsWith('talks-') ? 'talks' : f.startsWith('radio') ? 'radio' : f.startsWith('news-n') ? 'news' : f.startsWith('briefs') ? 'briefs' : f === 'talk-people.txt' ? 'people' : 'words');

export const remark = (kind, l, own) => !l || (own ? /^(\/\/|#)/.test(l) : kind === 'vocab' || kind === 'kanji' ? false : kind === 'pitch' || kind === 'examples' ? l[0] === '#' : kind === 'grammar' ? false : kind === 'phrases' ? l.startsWith('# ') && l.split('|').length !== 3 || /^# *phrase *\|/.test(l) : l.startsWith('//'));
// Pulls a line apart into the letters around each value and the value itself, so that joined together they're the line again.
function bits(raw, [type, mark, names, , more], kind) {
  const lead = /^\s*/.exec(raw)[0], out = []; let rest = raw.slice(lead.length), pre = lead;
  if (mark === '>') { const m = /^([^>|]*)>/.exec(rest); if (!m) return null; push(m[1]); pre += '>'; rest = rest.slice(m[0].length); names = names.slice(1); } else { pre += mark; rest = rest.slice(mark.length); }
  function push(s) { const a = /^\s*/.exec(s)[0], core = s.slice(a.length).trimEnd(); out.push([pre + a, core]); pre = s.slice(a.length + core.length); }
  const parts = kind === 'moves' ? rest.split(' -> ') : type === 'body' || type === 'about' || type === 'note' || (type === 'ask') ? [rest] : rest.split('|'), sep = kind === 'moves' ? ' -> ' : '|';
  parts.forEach((p, i) => { if (i) pre += sep; push(p); }); if (!more && parts.length > names.length && kind !== 'lesson') return null;
  return { out, tail: pre };
}
export function kindOfLine(kind, l) { for (const d of LINE[kind]) { const m = d[1]; if (m === '>' ? /^[^>|]*>/.test(l) : l.startsWith(m) || (m.endsWith(' ') && l === m.trim())) return d; } return null; }

// An explanation has no mark of its own, so an empty one would be a blank line and get lost. It's kept as three dots until there are words.
const BLANK = '…';
export class Doc {
  constructor(kind, text) { this.kind = kind; this.load(text); }
  get text() { return this.lines.join('\n'); }
  load(text) { this.lines = text.split('\n'); this.read(); return this; }
  read() {
    const own = this.kind === 'own', top = { type: 'file', depth: -2, kids: [], at: 0, end: this.lines.length }; const self = this, open = [top]; let kind = own ? null : this.kind; this.all = []; this.odd = []; this.top = top;
    this.lines.forEach((raw, i) => {
      const l = raw.trim(), head = own && /^== *(\S+)$/.exec(l); if (head) { kind = SECTION[head[1]] || null; put({ type: 'section', name: head[1], kind, depth: -1 }, i); return; }
      if (!kind || remark(kind, l, own)) { if (!kind && l && !/^(\/\/|#)/.test(l)) this.odd.push(i); return; }
      const d = kindOfLine(kind, l), b = d && bits(raw, d, kind); if (!b) return void this.odd.push(i);
      put({ type: d[0], kind, depth: d[3], def: d, bits: b.out, tail: b.tail }, i);
    });
    function put(n, i) { n.kids = []; while (open.at(-1).depth >= n.depth) open.pop(); n.at = i; n.end = i + 1; n.up = open.at(-1); n.up.kids.push(n); for (const o of open) if (o !== top) o.end = i + 1; open.push(n); self.all.push(n); }
  }
  names(n) { return n.def[2]; }
  get(n, name) { const i = n.def[2].indexOf(name), b = n.bits[i]; return b ? n.type === 'body' && b[1] === BLANK ? '' : (n.def[4] && i === n.def[2].length - 1 ? n.bits.slice(i).map(x => x[1]).join('|') : b[1]) : ''; }
  // Several values in one: the wrong answers of a question.
  list(n, name) { const s = this.get(n, name); return s ? s.split(n.def[4] ? '|' : ',').map(x => x.trim()) : []; }
  set(n, name, v) {
    const i = n.def[2].indexOf(name), rep = n.def[4] && i === n.def[2].length - 1, sep = n.kind === 'moves' ? ' -> ' : '|', gap = n.bits.length > 1 && /\s$/.test(n.bits[1][0]) ? [' ', ' '] : ['', ''];
    const val = rep ? null : clean(v, n, i) || (n.type === 'body' ? BLANK : ''); if (rep) { const vs = (Array.isArray(v) ? v : [v]).map(x => clean(x, n, i)); if (vs.join('|') === this.get(n, name)) return this; n.bits.length = Math.min(n.bits.length, i); vs.forEach(x => n.bits.push([gap[0] + sep + gap[1], x])); }
    else { if (val === n.bits[i]?.[1] || (!val && !this.get(n, name))) return this; while (n.bits.length <= i) n.bits.push([gap[0] + sep + gap[1], '']); n.bits[i][1] = val; }
    // A mark needs a space after it when there was none because the line was empty.
    this.lines[n.at] = n.bits.map(b => b.join('')).join('') + n.tail; return this;
  }
  setList(n, name, vs) { return this.set(n, name, n.def[4] ? vs : vs.map(x => String(x).replace(/,/g, '、')).join(',')); }
  // Adds a line, and gives back what it became.
  add(at, line) { this.lines.splice(at, 0, ...[line].flat()); this.read(); return this.all.find(n => n.at === at); }
  // The end of a thing, where its next line goes.
  under(n, line) { return this.add(n.end, line); }
  drop(n) { this.lines.splice(n.at, n.end - n.at); this.read(); }
  swap(a, b) { if (a.at > b.at) [a, b] = [b, a]; const l = this.lines; this.lines = [...l.slice(0, a.at), ...l.slice(b.at, b.end), ...l.slice(a.end, b.at), ...l.slice(a.at, a.end), ...l.slice(b.end)]; this.read(); }
  // One place up or down among things of its own kind. Gives back where it went, or null at the end.
  move(n, by) { const list = mates(n), to = list[list.indexOf(n) + by]; if (!to) return null; const gap = Math.max(n.at, to.at) - Math.min(n.end, to.end), at = by < 0 ? to.at : n.at + (to.end - to.at) + gap; this.swap(n, to); return this.all.find(x => x.at === at); }
  // A part of an own lesson, made when it's first needed.
  part(name, make = false) {
    let s = this.top.kids.find(x => x.name === name); if (s || !make) return s; const order = PARTS.map(p => p[0]), next = this.top.kids.find(x => order.indexOf(x.name) > order.indexOf(name)); let at = next ? next.at : this.lines.length;
    if (!next) while (at > 0 && !this.lines[at - 1].trim()) at--; const gap = at && this.lines[at - 1].trim() ? [''] : []; this.lines.splice(at, 0, ...gap, '== ' + name, ...(next ? [''] : [])); if (at + gap.length === this.lines.length - 1) this.lines.push(''); this.read(); return this.part(name);
  }
  // The lesson's own facts: its level, stop and so on.
  head(key) { const s = this.part('lesson')?.kids.find(k => this.get(k, 'key') === key); return s ? s.bits.slice(1).map(b => b[1]) : []; }
  setHead(key, ...v) { const sec = this.part('lesson', true), s = sec.kids.find(k => this.get(k, 'key') === key), line = [key, ...v.map(x => clean(x))].join(' | '); if (v.every(x => !x)) { if (s) this.drop(s); return this; } if (!s) { this.under(sec, line); return this; } if (s.bits.slice(1).map(b => b[1]).join('|') !== v.map(x => clean(x)).join('|')) { this.lines[s.at] = line; this.read(); } return this; }
}
export const mates = n => n.up.kids.filter(k => k.type === n.type || (n.depth > 0 && k.depth === n.depth && ['say', 'ask', 'go'].includes(n.type) && ['say', 'ask', 'go'].includes(k.type)));
// Anything that would be read as part of the format is taken out of what someone types or pastes.
export function clean(v, n, i) {
  let s = String(v ?? '').replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/g, ' ').replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, '').replace(/\|/g, '/').replace(/<(?=[a-z!/?])/gi, '‹').trim(); if (!n) return s;
  if (n.def[1] === '>' && i === 0) s = s.replace(/[>@&?=~+!:*/#%-]/g, '').trim(); if (i === 0 && n.def[1] === '') s = s.replace(/^(\/\/|->|==|[-@#!?*+~%&:=/])+\s*/, ''); if (n.type === 'part' || n.type === 'go') s = s.replace(/[^\p{L}\p{N}_-]/gu, ''); return s;
}
// Writes a new line of a kind, from what it should hold.
export function write(kind, type, v = {}) {
  const d = LINE[kind].find(x => x[0] === type), spaced = HEADS.includes(type) && kind !== 'news' || kind === 'people' || type === 'quiz' || type === 'also' || kind === 'lesson', sep = kind === 'moves' ? ' -> ' : spaced ? ' | ' : '|'; let names = d[2], mark = d[1];
  const val = k => [v[k] ?? ''].flat(), tidy = (s, k) => clean(s, { def: d, type, kind }, d[2].indexOf(k)); if (mark === '>') { mark = tidy(val('who')[0], 'who') + '> '; names = names.slice(1); } else if (mark && !/[\s:]$/.test(mark)) mark += ' '; else if (kind === 'vocab' && type === 'stop') mark = '# ';
  return type === 'body' && !tidy(val('text')[0], 'text') ? BLANK : mark + names.flatMap((k, i) => (Array.isArray(v[k]) && !d[4] ? [v[k].map(x => tidy(x, k).replace(/,/g, '、')).join(',')] : val(k).map(s => tidy(s, k)))).join(sep);
}

// ---- sentences ----
// 食[た]べました=食べる is one word: its letters, how the kanji are read, and sometimes its dictionary form. { } goes around the part being taught.
const TOKEN = /(\S+?)=:([\x20-\x7E]*?)(?= [^\x20-\x7E]|$)|\S+/g;
export function words(src) {
  const out = []; let end = 0; for (const m of src.matchAll(TOKEN)) { let raw = m[0]; const open = raw.indexOf('{'); if (open >= 0) raw = raw.slice(0, open) + raw.slice(open + 1); const shut = raw.indexOf('}'); if (shut >= 0) raw = raw.slice(0, shut) + raw.slice(shut + 1); out.push({ gap: src.slice(end, m.index), raw, open, shut }); end = m.index + m[0].length; }
  out.tail = src.slice(end); return out;
}
export const join = ws => ws.map(w => { let r = w.raw; if (w.shut >= 0) r = r.slice(0, w.shut) + '}' + r.slice(w.shut); if (w.open >= 0) r = r.slice(0, w.open) + '{' + r.slice(w.open); return w.gap + r; }).join('') + (ws.tail || '');
export const look = raw => parseTokens(raw)[0] || { segs: [], surface: '', kana: '', punct: true };
// Which words are inside the { }.
export function inGap(ws) { let on = false; return ws.map(w => { if (w.open >= 0) on = true; const r = on; if (w.shut >= 0) on = false; return r; }); }
export function setGap(ws, from, to) { const out = ws.map((w, i) => ({ ...w, open: i === from ? 0 : -1, shut: i === to ? w.raw.length : -1 })); out.tail = ws.tail; return out; }
// The same words for different countries, marked the way Kakueki reads them. American and British are always there, and the others only when they're given.
export const markOf = v => `[[${['us', 'uk', 'ca', 'au', 'nz', 'ie'].filter(k => (v[k] || '').trim() || k === 'us' || k === 'uk').map(k => `${k}: ${(v[k] || '').trim()}`).join('; ')}]]`;
