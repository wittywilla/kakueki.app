// Finds sentences that use a word, tells how hard each one is for this learner, and explains particles.
// A word's own examples come first. Until it has some, sentences from grammar points and stories stand in.
import { S, h, card, jp, PARTICLES } from './core.js';
import { parseTokens, plain, hasKanji } from './text.js';

export const ORDER = ['N5', 'N4', 'N3', 'N2', 'N1'];
export const rankOf = level => ({ KANA: 0, EK: 1, TK: 2 })[level] ?? Math.max(0, ORDER.indexOf(level));
// Words in the lesson being played count as met, even before they have a card.
let mates = new Set(); export const setMates = items => { mates = new Set(items.map(i => i.id)); };
export const met = id => mates.has(id) || !!card(id);
export const isMate = id => mates.has(id);

// ---- which word is this? ----
const ROW = { う: 'わいうおっ', く: 'かきくこい', ぐ: 'がぎぐごい', す: 'さしすそ', つ: 'たちつとっ', ぬ: 'なにぬのん', ぶ: 'ばびぶぼん', む: 'まみむもん', る: 'らりるろっ' };
const FUNCTION = /^(です|でした|ます|だ|だった|で|する|します|しました|しません|しましょう|して|した|しない|いる|います|いました|いません|いて|いた|ある|あります|ありました|ありません|あって|あった|ない|なかった|なくて|いい|よく|この|その|あの|どの|こと|もの|ん|って|て|ください|でも|ば|たら|なら|など|だけ|しか|くらい|ぐらい|さん|なる|なりました|なります|なった|ので|のに|けど|し|でしょう|そう|よう|みたい|おります|お|ご|え|た|う|れ|す)$/;
function fits(i, t) {
  const w = i.word, s = t.surface; if (t.lemma === w && s !== w) return true;
  if (s === w) return !hasKanji(w) || t.kana === i.kana; if (hasKanji(w) !== hasKanji(s)) return false;
  const stem = w.slice(0, -1), next = s[stem.length]; if (!stem || !next || !s.startsWith(stem) || !t.kana.startsWith(i.kana.slice(0, -1)) || (!hasKanji(stem) && stem.length < 2)) return false;
  return i.pos === 'v1' ? 'またてならよるれさず'.includes(next) : i.pos === 'v5' ? (ROW[w.at(-1)] || '').includes(next) : i.pos === 'adj-i' ? 'いくかさ'.includes(next) : false;
}
let index = null, source = null; const found = new Map();
function build() {
  if (index && source === S.content) return; source = S.content; found.clear(); index = { first: new Map(), by: new Map() };
  for (const i of S.content.items) if (i.kind === 'vocab') { const k = i.word[0]; if (!index.first.has(k)) index.first.set(k, []); index.first.get(k).push(i); }
  const put = (src, en, level) => { const toks = parseTokens(src); toks.forEach((t, n) => { const i = itemOf(t); if (i) { const l = index.by.get(i.id) || index.by.set(i.id, []).get(i.id); if (l.length < 24 && !l.some(x => x.src === src)) l.push({ src, n, en, level }); } }); };
  for (const g of S.content.items) if (g.kind === 'grammar') for (const e of g.examples) put(e.jp.replace(/[{}]/g, ''), e.en, rankOf(g.level));
  // Lines from stories only make sense alone if they are whole sentences without words from outside the course.
  for (const j of S.content.journeys || []) for (const s of Object.values(j.scenes)) for (const l of s.steps) if (l.who !== undefined && l.en && l.jp.length < 90 && !l.jp.includes('=:') && !/…/.test(l.jp) && parseTokens(l.jp).length >= 5) put(l.jp, l.en, j.level - 1);
}
export function itemOf(t) {
  if (t.punct || t.gloss) return null; build(); const k = t.surface + '|' + t.kana + '|' + t.lemma; if (found.has(k)) return found.get(k);
  const near = index.first.get(t.surface[0]) || [], lemma = index.first.get(t.lemma[0]) || [], i = near.find(x => x.word === t.surface && fits(x, t)) || lemma.find(x => x.word === t.lemma && t.lemma !== t.surface) || near.find(x => fits(x, t)) || null; found.set(k, i); return i;
}
export const bare = src => src.replace(/[{}]/g, '');
// How many words in a sentence this learner hasn't met. Names and endings count for a little.
export function unknown(src) { let n = 0; for (const t of parseTokens(bare(src))) { if (t.punct || PARTICLES.has(t.surface) || FUNCTION.test(t.surface)) continue; const i = itemOf(t); n += i ? (met(i.id) ? 0 : 1) : .4; } return n; }
// Sentences for a word, each with the word in braces. Easiest first.
export function sentencesFor(item) {
  if (item.kind === 'grammar') return item.examples.map(e => ({ jp: e.jp, en: e.en, wrong: e.wrong, own: true }));
  if (item.kind !== 'vocab') return []; if (item.examples?.length) return item.examples.filter(e => /\{[^}]+\}/.test(e.jp)).map(e => ({ jp: e.jp, en: e.en, own: true }));
  build(); const r = rankOf(item.level), list = (index.by.get(item.id) || []).filter(x => x.level <= r).map(x => { const raw = x.src.trim().match(/(\S+?)=:([\x20-\x7E]*?)(?= [^\x20-\x7E]|$)|\S+/g); return { jp: raw.map((t, n) => n === x.n ? `{${t}}` : t).join(' '), en: x.en, hard: unknown(x.src) }; });
  return list.sort((a, b) => a.hard - b.hard).slice(0, 6);
}
export const split = src => { const m = /^([^{]*)\{([^}]+)\}([^{]*)$/.exec(src); return m ? [m[1].trim(), m[2].trim(), m[3].trim()] : null; };
// A sentence with the word being taught picked out.
export const lit = src => { const p = split(src); return p ? h('span', { lang: 'ja' }, p[0] && jp(p[0]), h('mark.hit', jp(p[1])), p[2] && jp(p[2])) : jp(bare(src)); };
// A gap with the rest of the sentence after it. A closing bracket or full stop stays on the gap's line.
export function gapThen(rest, gap = h('span.gap', h('span.vh', { lang: 'en' }, ' blank '))) { const m = /^\s*([」』。、？！]+)(.*)$/s.exec(rest || ''); return m ? [h('span.nobr', gap, jp(m[1])), m[2].trim() && jp(m[2])] : [gap, rest?.trim() && jp(rest)]; }
export const gapped = src => { const p = split(src); return h('p.sentence', p[0] && jp(p[0]), gapThen(p[2])); };

// ---- particles ----
const MOVES = /^(行|来|帰|着|入[りっる]|乗)/, BEING = /^(います|いました|いません|いる|いた|あります|ありました|ありません|ある|あった|住)/, PEOPLE = /^(会|電話|あげ|教え)/, LIKES = /^(好き|嫌い|大好き|上手|下手|分か|欲し|でき|得意|苦手)/;
const WHEN = /(時|半|分|曜日|月|年|日|朝)$/, TOOLS = /^(電車|バス|車|自転車|地下鉄|飛行機|タクシー|船|ペン|鉛筆|箸|お箸|手|日本語|英語|カード|スマホ|ナイフ|フォーク)$/, PLACE = /(駅|店|館|園|校|屋|室|場|所|家|外|部屋|町|会社|レストラン|カフェ|海|うち|スーパー|コンビニ|銀行|大学|病院|日本)$/, WHO = /^(友達|母|父|妹|弟|姉|兄|お母さん|お父さん|家族|子供|先生|彼|彼女|犬|猫)$/;
// Why this particle, and which others would really be wrong here. null when there's no clear answer to give.
export function particleAt(toks, n, en = '') {
  const p = toks[n]?.surface, prev = toks[n - 1], after = []; if (!prev || prev.punct) return null;
  for (let k = n + 1; k < toks.length && !toks[k].punct; k++) after.push(toks[k].surface); if (!after.length) return null;
  const i = itemOf(prev), w = prev.surface, noun = i ? ['n', 'pn', 'num', 'ctr', 'vs'].includes(i.pos) : /^[\u3400-\u9FFFァ-ヶー々]+$/.test(w); if (!noun) return null;
  const any = re => after.find(x => re.test(x)), first = after[0], act = toks.slice(n + 1).find(t => BEING.test(t.surface) || MOVES.test(t.surface) || /^v[1-5k]/.test(itemOf(t)?.pos || ''))?.surface || ''; // the verb this particle belongs to
  if (p === 'を') return any(/^(歩|散歩|通|渡|出|降|曲|走|飛|登|離|過)/) ? null : { why: `を goes after the thing the action is done to. Here, that's ${w}.`, wrong: ['に', 'で', 'と'] };
  if (p === 'に') {
    if (/^(先|次|一緒|特|本当)$/.test(w) || /^[一二三四五六七八九十何](度|回|日|時間|冊|本|つ)/.test(first)) return null;
    if (WHEN.test(w)) return { why: `に pins down when something happens: ${w}に.`, wrong: ['で', 'を', 'が'] };
    if (BEING.test(act)) return { why: 'に says where something is. You\'d only need で for doing something there.', wrong: ['で', 'を', 'と'] };
    if (MOVES.test(first) || /^登/.test(first)) return { why: 'に marks where the movement ends up.', wrong: ['で', 'を', 'が'] };
    return PEOPLE.test(first) ? { why: `The person on the receiving end takes に: ${w}に.`, wrong: ['を', 'で', 'が'] } : null;
  }
  if (p === 'で') return TOOLS.test(w) ? { why: `で shows what you use to do it: ${w}で.`, wrong: ['を', 'に', 'が'] } : PLACE.test(w) && act && !BEING.test(act) && !MOVES.test(act) && !any(/^(です|だ|一番)/) ? { why: 'で marks the place where you do something. に is for just being there.', wrong: ['に', 'を', 'が'] } : null;
  if (p === 'が') { if (/^(誰|何|どれ|どちら|どこ)$/.test(w)) return { why: 'A question word takes が, never は.', wrong: ['は', 'を', 'に'] }; const l = LIKES.exec(first); return l ? { why: `${l[0]} goes with が, where English would just have an object.`, wrong: ['を', 'に', 'で'] } : BEING.test(first) && !/住/.test(first) ? { why: 'が points out what there is.', wrong: ['を', 'で', 'へ'] } : null; }
  if (p === 'は') return n < 3 && (after.includes('が') || after.includes('を') || /^(です|でした|だ)$/.test(after.at(-1))) ? { why: `は sets the topic: “as for ${w}…”. Then you say something about it.`, wrong: [act || after.includes('が') ? 'と' : 'を', 'に', 'で'] } : null;
  if (p === 'も') return /\b(too|also|as well|either|neither|so )/i.test(en) ? { why: 'も means "too". It takes the place of は, が or を.', wrong: ['に', 'で', 'と'] } : null;
  if (p === 'と') return WHO.test(w) && any(/^(行|来|食|見|話|結婚|遊|住|出かけ)/) ? { why: 'After a person, と means "with".', wrong: ['を', 'で', 'へ'] } : null;
  return null;
}
