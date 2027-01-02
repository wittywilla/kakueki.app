// Plans a lesson: a goal, new things met one or two at a time, then finding, remembering and using them, and something worth saying at the end.
// Steps are decided as they come up, so what someone gets wrong or right changes what they're asked next.
import { S, h, card, shuffle, pick, setting, jp, sayBtn, face } from './core.js';
import { parseTokens, plain, hasKanji } from './text.js';
import { sayable, sayStep, canTalk, beatsOf } from './speak.js';
import { mike } from './mascot.js';
import { M, buildQ, kanjiWords } from './learn.js';
import { lessonLines, pickForm, odd, match, halves, reply, scene, situation, D, gloss, strength, typedWhy, kanaWord, low, tight } from './drills.js';
import { bare, setMates, unknown, met, itemOf, rankOf } from './sentences.js';

const CAP = { N5: 14, N4: 17, N3: 21, N2: 24, N1: 26 }, tokens = src => parseTokens(bare(src)).filter(t => !t.punct), wordy = i => i.kind === 'vocab' || i.kind === 'phrase';
const kanaOf = src => tokens(src).map(t => t.kana).join('');
// The sentence a lesson works towards: short, made of its own words, and something a person might say.
export function goalLine(items) {
  const own = new Set(items.map(i => i.id)), list = lessonLines(items.filter(i => i.kind === 'vocab' || i.kind === 'grammar')).map(e => {
    const t = tokens(e.jp), mine = new Set(t.map(x => itemOf(x)?.id).filter(id => own.has(id))).size + (e.item.kind === 'grammar' ? 1 : 0), beats = beatsOf(kanaOf(e.jp)).length;
    return { ...e, n: t.length, beats, score: mine * 3 - unknown(e.jp) * 2 + (e.item.examples ? 1.5 : 0) - (/^(彼|彼女|この川)/.test(plain(e.jp)) ? 1 : 0) + (/(か|ね|よ|ください|たい|ましょう)。?$/.test(plain(e.jp)) ? 1 : 0) + Math.random() };
  }).filter(e => e.n >= 3 && e.n <= 10 && e.beats >= 4 && e.beats <= (CAP[e.item.level] || 20)); return list.sort((a, b) => b.score - a.score)[0] || null;
}
const list = a => (a.length < 2 ? a[0] : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`), q = t => `“${t.replace(/"([^"]*)"/g, '‘$1’')}”`;
// "After this you can…", worked out from what's in the lesson.
export function goalsOf(items, line) {
  const of = k => items.filter(i => i.kind === k), v = of('vocab'), k = of('kanji'), g = of('grammar'), p = of('phrase'), kana = of('kana'), out = [], fresh = items.some(i => !card(i.id));
  if (line) out.push(['say ', q(line.en.replace(/\.$/, ''))]);
  if (kana.length) { out.push(['read ', h('span', { lang: 'ja' }, kana.map(i => i.char).join(' '))]); const w = kanaWord(pick(kana)); if (w) out.push(['read and spell real words, like ', h('span', { lang: 'ja' }, w.shown), ` (${gloss(w.item.en)})`]); }
  for (const i of g.slice(0, 2)) out.push(['use ', h('span', { lang: 'ja' }, i.title), `: ${low(i.en)}`]);
  if (v.length) out.push([`${fresh ? 'use' : 'remember'} the ${v.length > 1 ? 'words' : 'word'} for `, v.length > 4 ? `${v.slice(0, 3).map(i => q(gloss(i.en))).join(', ')} and ${v.length - 3} more` : list(v.map(i => q(gloss(i.en))))]);
  if (p.length) out.push(p[0].level === 'EK' ? ['follow what people say around the station, like ', q(p[0].en)] : ['VI', 'LV'].includes(p[0].level) ? ['say or follow ', q(p[0].en)] : ['say ', q(p[0].en), ' the way people in Tokyo do']);
  if (k.length) out.push(['read ', h('span', { lang: 'ja' }, k.map(i => i.char).join(' ')), ' inside real words']);
  return out.slice(0, 4);
}
export const goalCard = (goals, again) => h('div.goal', mike('conductor', 104), h('p.kicker', h('span', { lang: 'ja' }, '出発進行！'), ' And we\'re off!'), h('h1', again ? 'Keep these fresh. You\'ll be able to…' : 'After this you can…'), h('ul', goals.map(g => h('li', h('span', g)))));
export const canNow = line => line && h('section.panel.cannow', h('h2', 'Now you can say'), h('div.example', h('p', jp(bare(line.jp))), h('p.muted', line.en), sayBtn(plain(line.jp), 'Play the sentence')));

const lazy = (item, stage, type) => ({ item, type, make: ctx => pickForm(item, stage, ctx, type) });
// Puts b between the members of a, as evenly as it can.
const weave = (a, b) => { const out = [...a]; b.forEach((x, i) => out.splice(Math.round((i + 1) * a.length / (b.length + 1)) + i, 0, x)); return out; };

export function plan(items, { talk = canTalk() } = {}) {
  setMates(items); const ctx = { recent: [], miss: new Map(), right: new Map(), used: new Map() }, typing = setting('typing') !== 'never', again = items.every(i => card(i.id)), kanaLesson = items.every(i => i.kind === 'kana'), line = kanaLesson ? null : goalLine(items), steps = [{ goal: goalCard(goalsOf(items, line), again) }];
  if (line) ctx.goal = plain(line.jp);
  // A kanji comes straight after a word it's used in.
  const order = items.filter(i => i.kind !== 'kanji' && i.kind !== 'grammar'); for (const k of items.filter(i => i.kind === 'kanji')) { const at = order.findLastIndex(i => i.word?.includes(k.char)); at < 0 ? order.push(k) : order.splice(at + 1, 0, k); } order.push(...items.filter(i => i.kind === 'grammar'));
  const words = order.filter(wordy), meets = order.filter(i => !card(i.id) || strength(i) === 0), paired = words.length >= 4 ? words.slice(Math.max(words.length - 4, 2)).filter(i => face(i).length < (tight() ? 7 : 11)).filter((i, n, a) => a.findIndex(x => gloss(x.en) === gloss(i.en)) === n) : [], inPair = new Set(paired.length > 2 ? paired.slice(-Math.max(2, paired.length - 1)).map(i => i.id) : []), lastWord = words.at(-1);
  const waiting = [], flush = n => { while (waiting.length > n) steps.push(lazy(waiting.shift(), 'check')); };
  for (const i of order) {
    if (meets.includes(i)) steps.push({ teach: i }); if (!inPair.has(i.id)) waiting.push(i); flush(meets.length ? 1 : 0);
    if (i === lastWord && inPair.size) { flush(0); steps.push(match(shuffle(paired))); }
  } flush(0);
  // Everything once more from memory, with the exercises about the whole lesson in between.
  const recall = shuffle(order.filter(i => i.kind !== 'kanji' || order.length < 7 || !words.length)), keep = typing && pick(recall.filter(i => i.kind === 'vocab' || i.kind === 'kana' || i.kind === 'grammar' || (i.kind === 'phrase' && i.kana.length <= 8)).filter(i => i.kind !== 'grammar' || recall.every(x => x.kind === 'grammar'))), typed = new Set(keep ? [keep.id] : []);
  if (typing && kanaLesson) recall.filter(i => i !== keep).slice(0, 1).forEach(i => typed.add(i.id));
  const lines = lessonLines(items), extras = [], phrases = items.every(i => i.kind === 'phrase');
  const offer = (...fns) => { for (const fn of shuffle(fns)) { const x = fn(); if (x) return extras.push(x); } };
  offer(() => D.particle(items[0], ctx, lines) && { item: null, kind: 'particle', make: c => { const x = D.particle(items[0], { ...c, used: new Map() }, lines); return { ...x, kind: 'particle' }; } }, () => odd(items), ...(phrases ? [() => situation(items)] : []));
  const chat = [() => halves(items, ctx), () => reply(items, ctx), () => scene(items, ctx)]; if (items.length > 4 && !kanaLesson) offer(...chat.filter(f => f !== chat[0] || !inPair.size || items.length > 6));
  // What has to be typed is spread out.
  const slots = recall.filter(i => !typed.has(i.id)); [...typed].forEach((id, n) => slots.splice(n ? Math.ceil(slots.length / 2) + 1 : 0, 0, S.items.get(id)));
  const body = weave(slots.map(i => lazy(i, 'recall', typed.has(i.id) ? true : undefined)), extras);
  const mid = talk && items.length > 5 ? sayable(items, 3).find(x => x.speak.text !== (line && plain(line.jp))) : null; if (mid) body.splice(Math.ceil(body.length / 2), 0, mid); steps.push(...body);
  // The goal: built from tiles, typed out once the level asks for it, then said aloud.
  let said = null;
  if (line) {
    const e = { jp: line.jp, en: line.en }, level = line.item.level, tiles = { ...buildQ(bare(e.jp), e.en), kind: 'sentence', title: 'Put it together', fixed: true }; tiles.want = tiles.tiles.map(t => t.t); tiles.why = D.sentenceWhy(tiles);
    if (typing && rankOf(level) >= 2 && line.beats <= 20) { steps.splice(steps.length - 2, 0, tiles); steps.push({ ...M.typeSentence({ ...line.item, examples: [{ ...e, jp: bare(e.jp) }] }), hint: null, kind: 'typeSentence', why: typedWhy(bare(e.jp)), fixed: true }); } else steps.push(tiles);
    said = { text: plain(e.jp), src: bare(e.jp), kana: kanaOf(e.jp), en: e.en };
  } else if (!kanaLesson) { const r = reply(items, ctx); if (r) steps.push(r); } else steps.push(lazy(pick(items), 'recall'));
  if (talk) { const last = said ? sayStep(said) : sayable(items, 2).find(x => x.speak.text !== mid?.speak.text); if (last) steps.push(last); }
  return { steps: apart(steps), ctx, line, again };
}
// Two fixed exercises of one kind never stand side by side.
function apart(steps) { const like = s => s?.kind && (s.kind === 'halves' ? 'match' : s.kind); for (let i = 1; i < steps.length - 1; i++) if (like(steps[i]) && like(steps[i]) === like(steps[i - 1])) [steps[i], steps[i - 1 > 1 ? i - 2 : i + 1]] = [steps[i - 1 > 1 ? i - 2 : i + 1], steps[i]]; return steps; }
// One step, ready to show. It keeps clear of what comes after it, when that's already decided.
export function ready(step, ctx, after) { if (!step.make) return step; ctx.ahead = after?.type ? 'write' : after?.kind; const x = step.make(ctx); return x && { ...x, plan: step }; }
// Told about every shown exercise and every first answer.
export const shown = (ctx, x) => { if (x.kind) { ctx.recent.push(x.kind); if (ctx.recent.length > 4) ctx.recent.shift(); } else if (x.speak || x.teach) ctx.recent.push('-'); };
export const answered = (ctx, item, ok) => { if (!item) return; const m = ok ? ctx.right : ctx.miss; m.set(item.id, (m.get(item.id) || 0) + 1); if (ok) ctx.miss.delete(item.id); };
