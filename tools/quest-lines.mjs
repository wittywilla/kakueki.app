// Copied from the app by sync-app.mjs. Change it there.
import { dailyPlayer } from './daily-player.js';
import { LEVELS } from '../client/daily-levels.js';
// Every line the trips can say, by playing each one many times with an imaginary visitor who answers at random. Used here and by the website's recorder.
export async function questLines({ QUESTS, FARES, GOODS, ROLE, put, marked: mark, rounds = 6000 }) {
  // The same lines come up again and again. Each only needs working out once.
  const done = new Map(), marked = (t, w) => { let said = done.get(w); if (!said) done.set(w, said = new Set()); if (!said.has(t)) { said.add(t); mark(t, w); } };
  const rnd = a => a[Math.random() * a.length | 0], bills = new Map(), by = w => ROLE[w];
  const bill = (w, n) => { if (!bills.has(w)) bills.set(w, new Set()); bills.get(w).add(n); };
  const player = () => ({
    ...dailyPlayer({ line: (t, w) => marked(t, by(w)) }),
    pick: rnd, shuffle: a => [...a].sort(() => Math.random() - .5), chance: p => Math.random() < p, vary: (k, l) => rnd(l), say: async (w, t) => marked(t, by(w)),
    choose: async (p, os) => { for (const o of os) if (/[ぁ-ヶ]/.test(o.jp)) marked(o.jp); return rnd(os).v; },
    blank: async (p, t, os, a) => { marked(t.replace('＿＿', a)); return Math.random() < .5; },
    shop: async ({ list, shelf, sale }) => { const items = Math.random() < .5 ? [...list] : shelf.filter(() => Math.random() < .35); if (!items.length) items.push(shelf[0]); return { items, total: items.reduce((a, x) => a + GOODS[x][2] / (x === sale ? 2 : 1), 0), sale }; },
    pay: async (n, { who = '店員' } = {}) => { bill(who, n); return rnd(['ic', 'exact', 'change']); }, board: async t => rnd(t).track, ticket: async ({ fare, stops }) => rnd([fare, ...stops.map(x => x.fare)]),
    ...Object.fromEntries(['screen', 'street', 'find', 'number'].map(k => [k, async o => { marked(o.line[1], by(o.line[0])); return Math.random() < .5; }])), form: async () => Math.random() < .5, walk: async ({ who, lines }) => { for (const [ja] of lines) marked(ja, by(who)); return rnd([0, 1, 3]); }, spaces: async o => { if (o.line) marked(o.line[1], by(o.line[0])); return Math.random() < .5; }, signs: async () => Math.random() < .5, phone: async () => Math.random() < .5, coins: async n => n,
    stopcall: async o => { if (o.how !== 'screen') marked(o.line, by(o.who)); return Math.random() < .5; }, tap: async () => Math.random() < .5, fareboard: async () => Math.random() < .5, notice: async () => Math.random() < .5,
    doit: async o => { for (const [, w, ja] of o.seq) if (ja) marked(ja, by(w)); return rnd([0, 1, 3]); }, pics: async () => Math.random() < .5, drawing: () => '',
    trains: async ({ end, endEn, reach }) => { const k = rnd([0, 1, 2]); for (const [ja, en] of [['各駅停車[かくえきていしゃ]', 'local'], ['準急[じゅんきゅう]', 'semi-express'], ['急行[きゅうこう]', 'express']]) marked(`${ja}=:${en} 、 ${end}=:${endEn} 行[い]き=:bound for です 。`, by('アナウンス')); return { type: ['local', 'semi', 'express'][k], stops: k < reach }; },
  });
  // Quests made of parts play each part on its own. Forms, letters and steps are read, so only their words can be heard.
  const words = (...a) => { for (const t of a.flat()) for (const w of (typeof t === 'string' ? t : '').split(' ')) if (/[ぁ-ヶ一-龠]/.test(w)) marked(w); };
  const reader = { form: async o => { for (const [ja, , os] of o.rows) words(ja, os); return true; }, letter: async o => { words(o.from?.[0], o.title[0], o.lines.flatMap(l => (l.length > 2 ? [l[0], l[2]] : [l[0]])), o.asks.flatMap(a => a[1].map(x => x[0]))); return true; }, steps: async o => { words(o.steps.map(x => x[0])); return true; } };
  // Everybody who plays is the same visitor with a level and answers of their own, so only those are made each time.
  const visitor = player(), play = (q, more) => q.play(new Proxy(Object.assign(Object.create(visitor), { lv: rnd(['NEW', 'N5', 'N4', 'N3', 'N2', 'N1']), level: rnd(LEVELS) }, more), { get: (o, n) => (n in o ? o[n] : async () => undefined) }));
  for (const q of QUESTS.filter(q => q.parts)) for (const theme of Object.keys(q.parts)) for (let k = 0; k < 40; k++) await play(q, { ...reader, theme });
  for (const q of QUESTS.filter(q => q.play && !q.parts)) for (const theme of [undefined, ...THEMES]) for (let k = 0; k < (theme ? rounds / 20 : rounds); k++) await play(q, { theme });
  // A ticket for one fare used to go further leaves any of these to pay at the other end.
  for (const a of FARES) for (const b of FARES) if (a > b) { bill('駅員', a - b); marked(`あと ${a - b}円[えん] です 。 精算[せいさん]=:fare adjustment を お願[ねが]いします 。`, by('駅員')); }
  // Baskets add up to anything in steps of 5, so the shops get every total up to the largest. The station only has its fares.
  for (const [w, set] of bills) { if (!TOP[w]) for (const n of set) put(`お会計は${n}円です。`, { who: by(w) }); else for (let n = 5; n <= Math.max(TOP[w] || 0, ...set); n += 5) put(`お会計は${n}円です。`, { who: by(w) }); for (let n = 5; n < 1000; n += 5) put(`${n}円のお返しです。`, { who: by(w) }); put('ちょうどですね。ありがとうございます。', { who: by(w) }); for (const t of ['すみません 、 現金[げんきん] だけ です 。', 'すみません 、 この レジ は 現金[げんきん] が 使[つか]えません=使える 。', '残高[ざんだか]=:balance が 足[た]りません=足りる 。', '1000円[えん] チャージ しました=する 。']) marked(t, by(w)); }
  { const { LOW } = await import('../client/ride-rules.js'); marked(LOW.say[0], by('運転手')); for (const o of LOW.replies) marked(o.jp); }
  for (const t of ['現金[げんきん] で 。', 'IC カード で 。', 'クレジットカード で 。', 'QR コード で 。', 'チャージ を お願[ねが]いします 。']) marked(t);
  for (const t of ['チャージ する 金額[きんがく] を 選[えら]んでください=選ぶ 。', ...[1000, 2000, 3000].map(n => `${n}円[えん] チャージ しました=する 。`)]) marked(t, by('アナウンス'));
}
// The side quests about daily life have themes of their own.
const LIFE_THEMES = ['low', 'refund', 'family', 'locker', 'away', 'battery', 'route', 'signs', 'address', 'cross', 'rail', 'crash', 'buy', 'rules', 'park', 'pass', 'towed', 'shared', 'drive', 'exam', 'events', 'language', 'pack', 'lunch', 'clubs', 'letter', 'classes', 'seminar', 'circle', 'work', 'hunt', 'office', 'castle', 'temple', 'sea', 'torii', 'village', 'shake', 'fire', 'bag', 'shelter', 'bath', 'ask', 'private', 'again', 'box', 'window', 'air', 'washer', 'rice', 'tub', 'toilet', 'january', 'february', 'holiday', 'summer', 'autumn', 'december', 'wedding', 'funeral', 'omiyage', 'thanks'];
const THEMES = ['count', 'where', 'time', 'order', 'sale', 'describe', 'types', 'send', 'taste', 'ticket', 'change', 'polite', 'delay', 'charge', 'staff', 'lost', 'way', 'print', 'send', 'card', 'sick', 'checkup', 'trash', 'library', 'machine', 'late', 'phone', 'cowork', 'boss', 'drinks', 'first', 'leave', 'plans', 'gift', 'fun', 'help', 'news', 'food', 'visit', 'small', 'sorry', 'train', 'table', 'street', ...LIFE_THEMES];
const TOP = { 店員: 4600, 店長: 5200 }; // everything on the shelf at once, and a little over
