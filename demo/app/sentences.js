// Finds sentences that use a word, tells how hard each one is for this learner, and explains particles.
// A word's own examples come first. Until it has some, sentences from grammar points and stories stand in.
import { S, h, card, jp, PARTICLES } from './core.js';
import { parseTokens, plain, hasKanji } from './text.js';

export const ORDER = ['N5', 'N4', 'N3', 'N2', 'N1'];
export const rankOf = level => ({ KANA: 0, EK: 1, TK: 2, VI: 1, LV: 2 })[level] ?? Math.max(0, ORDER.indexOf(level));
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
export function gapThen(rest, gap = h('span.gap', h('span.vh', { lang: 'en' }, ' blank '))) { const m = /^\s*([」』。、？！]+)(.*)$/s.exec(rest || ''); return m ? [h('span.nobr', gap, h('span.jp', { lang: 'ja' }, m[1])), m[2].trim() && jp(m[2])] : [gap, rest?.trim() && jp(rest)]; }
export const gapped = src => { const p = split(src); return h('p.sentence', p[0] && jp(p[0]), gapThen(p[2])); };

// ---- particles ----
const MOVES = /^(行(?!き違)|来(?!月|年|週)|帰|着(?!工|手|替)|入[りっるら]|乗(?!り遅))/, BEING = /^(います|いました|いません|いる|いた(?![しだ])|あります|ありました|ありません|ある|あった|住(?![所宅民]))/, PEOPLE = /^(会(?![議社場])|電話(?!番)|あげ|教え)/, LIKES = /^(好き|嫌い|大好き|上手|下手|分か(?!れ)|欲し|でき(?=る$|ま(す|せん)$|な[いく])|得意|苦手)/;
// Words that name a moment. A length of time (三年, 半年), a share (半分) and 自分 only look like one.
const WHEN = /^(?!今|本|昨|明|毎|余分|自分|半分|気分|多分|後半|前半|大半)((?:.*[^時])?(時|時半|曜日|誕生日|前日|朝)|[^年か]*[一二三四五六七八九十何\\d]+(月|日|分)|日|夜中|お正月|.{3,}[〇一二三四五六七八九\\d]年)$/, TURNS = /^(な[るりっ]|入|比べ|わた|かけ|至|限|向け|する|します|し[てたま]|決|変|より|よる|よっ|よれ|は$|も$)/;
const RIDES = /^(電車|満員電車|バス|夜行バス|車|自転車|地下鉄|飛行機|タクシー|船)$/, TOOLS = /^(ペン|鉛筆|箸|お箸|手|日本語|英語|カード|スマホ|ナイフ|フォーク)$/, ERRAND = /^(旅行|海外旅行|買い物|食事|スキー|散歩|挨拶|お見舞い|取材|選挙|見学|留学|応援)$/, IDIOM = /^(気|頭|軌道|本題|梅雨|保険|近代|別々|季節|傘下|見|手|泥棒|嫁|後半|前半|今月|今年|.*月|.*時間前)$/;
const SPOT = /(上|中|下|前|横|隅|池|(?:^|[^時])間|左|右|奥|底|そば|近く|隣|表|裏|周り|川|森|教室|引き出し|冷蔵庫|ポケット|階|ここ|そこ|どこ|あちら|こちら|東京|大阪|京都|北海道|フランス|国|クラス|アパート|住宅街|駅前|公園|海|家|駅|町|部屋|島|日本)$/, PLACE = /(駅|店|館|園|校|屋|室|場|所|家|外|部屋|町|会社|レストラン|カフェ|海|うち|スーパー|コンビニ|銀行|大学|病院|日本)$/, WHO = /^(友達|母|父|妹|弟|姉|兄|お母さん|お父さん|家族|子供|先生|彼|彼女|犬|猫)$/;
// Why this particle, and which others would really be wrong here. null when there's no clear answer to give.
export function particleAt(toks, n, en = '') {
  const p = toks[n]?.surface, prev = toks[n - 1], after = []; if (!prev || prev.punct) return null;
  for (let k = n + 1; k < toks.length && !toks[k].punct; k++) after.push(toks[k].surface); if (!after.length) return null;
  const i = itemOf(prev), w = prev.surface, noun = i ? ['n', 'pn', 'num', 'ctr', 'vs'].includes(i.pos) : /^[\u3400-\u9FFFァ-ヶー々]+$/.test(w); if (!noun) return null;
  const any = re => after.find(x => re.test(x)), first = after[0], act = toks.slice(n + 1).find(t => BEING.test(t.surface) || MOVES.test(t.surface) || /^v[1-5k]/.test(itemOf(t)?.pos || ''))?.surface || ''; // the verb this particle belongs to
  if ((p === 'に' || p === 'で') && /^[はも]$/.test(first)) return null; // には and では can often both be said
  const person = WHO.test(w) || /^(私|僕|俺|彼ら|祖父|祖母|夫|妻|息子|娘|両親|人|部長|社長|店員|客|弟子|審判|駅員|恩師|男|容疑者)$/.test(w);
  // A path, or a set phrase such as 〜を中心に, isn't a thing that gets something done to it.
  if (p === 'を') return any(/^(歩|散歩|通[るりっ]|渡[るりっ]|出|降|曲|走|飛|登|離|過|回っ|旅|うろうろ|泳|横切|横断|遡|越え|国内|さまよ|迂回|転々|一周|右|左)/) || /^(行[くきっ]|中心|はじめ|初め|契機|皮切|きっかけ|問わ|もと|めぐ|経て|限り|通じ|よそ|除[いく]|余儀|お?いて|後|まっすぐ|ありがとう|たよ|頼り|口実|根拠|相手)/.test(first) ? null : { why: `を goes after the thing the action is done to. Here, that's ${w}.`, wrong: person ? ['で', 'や', 'の'] : /語$|^(スマホ|パソコン|テレビ|電話|手)$/.test(w) ? ['に', 'と', 'へ'] : ['に', 'で', 'と'] }; // 友達に紹介する and 日本語で話す are right too
  if (p === 'に') {
    if (/^(先|次|一緒|特|本当)$/.test(w) || /^[一二三四五六七八九十何](度|回|日|時間|冊|本|つ)/.test(first)) return null;
    if (TURNS.test(first) && !MOVES.test(first)) return null;
    if (WHEN.test(w) && !TURNS.test(first)) return { why: `に pins down when something happens: ${w}に.`, wrong: [any(/^(閉|終|おわ)/) ? 'と' : 'で', 'を', 'が'] }; // 三時で閉まる is fine too
    const at = after.findIndex(x => BEING.test(x)), between = after.slice(0, Math.max(0, at)); // what stands between に and "is": a verb there means the "is" belongs to something else
    if (at >= 0 && (SPOT.test(w) || /^住/.test(after[at])) && !between.some((x, k) => /[てで]$/.test(x) && x.length > 1 || /^v[1-5k]/.test(itemOf(toks[n + 1 + k])?.pos || '') || BEING.test(x))) return { why: /^住/.test(after[at]) ? '住む takes に for the place you live in.' : 'に says where something is. You\'d only need で for doing something there.', wrong: ['で', 'を', 'と'] };
    if (IDIOM.test(w)) return null;
    if (ERRAND.test(w) && /^[行来]/.test(first)) return { why: `に can also say what you go or come for: ${w}に.`, wrong: ['で', 'を', 'が'] };
    if (/^乗(?!り遅)/.test(first)) return { why: '乗る takes に for the thing you get on.', wrong: ['で', 'を', 'が'] };
    if (/^登(?!録)/.test(first)) return { why: 'に marks where the climb takes you. を works with 登る too.', wrong: ['で', 'と', 'が'] };
    if (MOVES.test(first)) return { why: 'に marks where the movement ends up.', wrong: ['で', /^入/.test(first) ? 'と' : 'を', 'が'] };
    return PEOPLE.test(first) && !any(/もら|いただ/) ? { why: `Whoever is on the receiving end takes に: ${w}に.`, wrong: ['を', 'で', 'の'] } : null;
  }
  if (p === 'で') {
    if (any(/^(です|だ|一番|よろし|いい|降|払い込)/)) return null; // カードがいい, 駅を降りる and 銀行に払い込む are right too
    const ride = RIDES.test(w), goes = any(/^(行|来|帰|通勤|通学|送|迎え|横断|お越し|旅行)/);
    if (TOOLS.test(w) || (ride && goes)) return { why: `で shows what you use to do it: ${w}で.`, wrong: /語$/.test(w) || (w === '手' && any(/^洗/)) ? ['に', 'へ', 'が'] : ['を', 'に', 'が'] }; // 日本語を話す and 手を洗う are right too
    return ride && act || PLACE.test(w) && act && !BEING.test(act) && !MOVES.test(act) ? { why: 'で marks the place where something happens or gets done. に is for just being there.', wrong: ['に', 'を', 'が'] } : null;
  }
  if (p === 'が') { if (/^(誰|何|どれ|どちら|どこ)$/.test(w)) return { why: 'When a question word is the subject, it takes が, never は.', wrong: ['は', 'を', w === '誰' ? 'で' : 'に'] }; const l = LIKES.exec(first); return l ? { why: `${/^でき/.test(first) ? 'できる' : /^分か/.test(first) ? '分かる' : /^欲し/.test(first) ? '欲しい' : l[0]} goes with が, where English would just have an object.`, wrong: ['を', 'に', 'で'] } : BEING.test(first) && !/住/.test(first) && !/\b(needs?|takes?|requires?)\b/i.test(en) ? { why: 'が points out what there is, or what somebody has.', wrong: ['を', 'で', 'へ'] } : null; }
  const moment = WHEN.test(w) || /^(春|夏|冬|秋|朝|昼|夜|午後|午前|週末|平日|正月|今|昔|普段|将来|当日|年末|梅雨|[一-龯]{2}時代|昼休み|夏休み|冬休み|[一-龯]+中)$/.test(w), simple = !act && !after.includes('が') && !after.includes('を') && /^(です|でした|だ)$/.test(after.at(-1)) && !any(/べき/);
  if (p === 'は') {
    if (!(n < 3 && (after.includes('が') || after.includes('を') || /^(です|でした|だ)$/.test(after.at(-1)))) || (moment && !simple) || /^(二人|実|理論上|.*(大丈夫|けっこう|結構).*)$/.test(w) || any(/^(大丈夫|結構)/)) return null;
    // 夏に, 二人で and 京都に can stand here as well, so those never share the choices with は.
    return { why: `は sets the topic: “as for ${w}…”. Then you say something about it.`, wrong: PLACE.test(w) || SPOT.test(w) ? ['を', 'と', 'へ'] : person ? ['を', 'で', 'へ'] : [simple ? 'を' : 'と', any(/^(ある|あり|あっ|多い|かかる)/) ? 'へ' : 'に', 'で'] };
  }
  // Only when it means "too": 三回も is "as many as", and 夜に and 中国語で would be right as well.
  if (p === 'も') return /\btoo(?=[,.!?;]|$)|\b(also|as well|either|neither)\b/i.test(en) && !moment && !/^([一二三四五六七八九十百千何半\d]|.*語$|今)/.test(w) ? { why: 'も means "too". It takes the place of は, が or を.', wrong: ['に', 'で', 'と'] } : null;
  if (p === 'と') return WHO.test(w) && any(/^(行|来|食|見|話|結婚|遊|住|出かけ)/) ? { why: 'After a person, と means "with".', wrong: ['を', 'で', 'へ'] } : null;
  return null;
}
