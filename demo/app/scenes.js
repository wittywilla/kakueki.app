// Plays the animated side quests: a small stage, choices, blanks to fill, a basket, a till and many endings.
import { stampArt, stampsOf, howEarned } from './stamps.js';
import { h, fill, go, S, api, card, record, known, pick, shuffle, jp, speak, hush, sheet, sayBtn, toast, dayId, muted, lookup, helpAt } from './core.js';
import { arena } from './games.js';
import { plain, parseTokens } from './text.js';
import { mike } from './mascot.js';
import { ROLE } from './cast.js';
import { QUESTS, GOODS, TRAIN_TYPES, yen } from './quests.js';
import { icon, frame, thing, streets, STAFF_KINDS } from './art.js';
import { wordHelp } from './quest-words.js';
import { MANGA_WORDS } from './manga-words.js';
import { sfx, ambience, effectsOn, setEffects } from './sound.js';
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(r => setTimeout(r, calm() ? Math.min(ms, 250) : ms));
const seen = id => S.data.scenes?.[id] || {};
const html = (cls, code) => { const el = h('div.' + cls); el.innerHTML = code; return el; }; // Only ever given our own drawings.
const EN = { ミケ: 'Mike', 店員: 'Clerk', 店長: 'Manager', 駅員: 'Station staff', おばあさん: 'Grandmother', 子供: 'Lost child', 車掌: 'Conductor', アナウンス: 'Announcement', お巡りさん: 'Police officer', 郵便局員: 'Post office clerk', 受付: 'Reception', 先生: 'Doctor', 薬剤師: 'Pharmacist', 店主: 'Owner', 部長: 'Your boss', 佐藤: 'Satō, a coworker', 鈴木: 'Suzuki, a coworker', ハル: 'Haru, your friend', メイ: 'Mei, your friend', 隣の人: 'Your neighbour', 大家さん: 'Your landlord', 電話: 'On the phone' };
// Conversations and errands happen in a room. Shops have an outside, and stations have gates.
const START = { konbini: 'konbini-out', supa: 'supa-out', station: 'station-gate' }, frameOf = where => START[where] || where + '-room';

export const stampPic = (quest, key, got = true) => html('print' + (got ? '' : '.none'), stampArt(quest, key, got));
// The animated quests' part of the stamp book. Tap a stamp to see it large, with what you did to earn it.
export const stampTotals = () => [QUESTS.reduce((a, q) => a + Object.keys(seen(q.id)).filter(k => q.endings[k]).length, 0), QUESTS.reduce((a, q) => a + Object.keys(q.endings).length, 0)];
const showStamp = (q, k) => { const [ja, en, , text] = q.endings[k]; sheet(en, h('div.bigstamp', stampPic(q.id, k)), h('p.stampname', { lang: 'ja' }, ja), h('p', h('strong', 'How you earned it: '), howEarned(q.id, k) + '.'), h('p.muted', text), h('a.btn.main.wide', { href: '#/play/' + q.id }, 'Play this quest')); };
export const stampBook = () => QUESTS.map(q => { const got = seen(q.id), keys = Object.keys(q.endings); return h('section.stampset', h('h2', q.en, ' ', h('small', `${keys.filter(k => got[k]).length} of ${keys.length}`)), h('ul.stamps', keys.map(k => h('li', got[k] ? h('button.stamp.got', { onclick: () => showStamp(q, k), 'aria-label': `${q.endings[k][1]}. ${howEarned(q.id, k)}.` }, stampPic(q.id, k), h('b', { lang: 'ja' }, q.endings[k][0]), h('span', q.endings[k][1])) : h('div.stamp', stampPic(q.id, k, false), h('span', 'Not found yet')))))); });
export const questTiles = () => QUESTS.map(q => { const n = Object.keys(seen(q.id)).length, all = Object.keys(q.endings).length; return h('a.tile.scene-tile', { href: '#/play/' + q.id }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, q.icon), h('span', h('strong', { lang: 'ja' }, plain(q.title)), h('span', q.en), h('small', n ? `You've found ${n} of ${all} stamps` : `${all} stamps to find`))); });

// Deals from a shuffled pack that's remembered on this device, so every version turns up before one comes round again.
function deal(key, list) {
  let all = {}; try { all = JSON.parse(localStorage.getItem('kk-deck')) || {}; } catch {}
  let [left, last] = Array.isArray(all[key]) ? all[key] : [[], -1]; left = (left || []).filter(i => i < list.length);
  if (!left.length) { left = shuffle(list.map((_, i) => i)); if (left.length > 1 && left[0] === last) left.push(left.shift()); }
  const i = left.shift(); all[key] = [left, i]; try { localStorage.setItem('kk-deck', JSON.stringify(all)); } catch {} return list[i];
}
// Ways to pay at a till. "cash" and "cashless" tills only take some of them.
const PAY = [['cash', '現金[げんきん] で 。', 'Cash'], ['ic', 'IC カード で 。', 'NyaPass'], ['card', 'クレジットカード で 。', 'Credit card'], ['code', 'QR コード で 。', 'Code on your phone']];
const COINS = [1000, 500, 100, 50, 10, 5];

export function playQuest(id, theme) {
  const q = QUESTS.find(x => x.id === id); if (!q) return void go('#/library/quests');
  const g = arena(q.en, '#/library/quests'), stop = () => ambience(null); g.off(stop);
  // Repeat trips give less help: words light up, then only the line, then nothing, and choices lose their English.
  const trips = Object.values(seen(id)).reduce((a, b) => a + b, 0), mode = helpAt(trips, 6), regular = trips >= 4;
  let right = 0, asked = 0, en = false, crew = null; const view = { weather: 'sun', place: {}, staff: pick(STAFF_KINDS) }, words = new Map(), where = q.scene;
  const set = h('div.set'), panel = h('div.panel.talkbox'), root = h('div.scene', set, panel); g.stage.classList.add('sceneplay');
  const cat = h('div.cat'), art = html('art', ''), sky = h('div.weather'); fill(set, art, cat, sky);
  const mood = m => fill(cat, mike(m, 92));
  const show = (name, cls = '') => { art.innerHTML = frame(name, view); set.className = 'set ' + cls; set.dataset.frame = name; };
  const live = v => (g.live ? v : new Promise(() => {})); // Leaving the quest simply stops the script here.
  const note = src => { for (const k of parseTokens(src)) if (!k.punct && !k.gloss) { const v = S.byWord.get(k.lemma); if (v) words.set(v.id, v); } };
  const tap = info => { const i = info.item, c = i && card(i.id), close = sheet(info.word, h('div.big', { lang: 'ja' }, info.word, info.kana !== info.word && h('span.reading', info.kana)), h('p.cue', info.en), sayBtn(info.word), i && !c && h('button.btn.main.wide', { onclick: () => { record([{ item: i.id, skill: 'recognise', rating: 1, source: 'story' }]); toast(`${info.word} is now in your reviews.`); close(); } }, 'Add to my reviews')); speak(info.word); };
  const voice = (text, o = {}) => speak(text, { el: panel.querySelector('.sentence'), mode, ...o });
  const J = (src, o = {}) => { note(src); return jp(src, { tap: o.tap === false ? undefined : tap, more: t => { const en = wordHelp(t.surface) || MANGA_WORDS[t.surface]; return en && { word: t.surface, kana: t.kana, en }; } }); };
  const next = (label = 'Next') => new Promise(ok => { const b = h('button.btn.main.wide', { onclick: () => ok() }, label); fill(g.foot, b); b.focus({ preventScroll: true }); });
  const who = (w, kids) => [h('p.who', h('span', { lang: 'ja' }, w), ' ', h('small', EN[w] || '')), ...kids];
  const talking = who => { set.dataset.talk = who === 'ミケ' ? 'mike' : ['アナウンス', '電話'].includes(who) ? 'air' : 'npc'; };
  const react = (tone, text) => h('div.react', { role: 'status' }, h('div', h('strong', { class: tone === 'good' ? 'good' : tone === 'oops' ? 'bad' : '' }, tone === 'good' ? 'ばっちり！' : tone === 'okay' ? 'That works, but…' : 'Not quite'), text && h('p', text)));
  const tell = el => { panel.append(el); requestAnimationFrame(() => el.scrollIntoView({ block: 'end', behavior: calm() ? 'auto' : 'smooth' })); };
  const judge = tone => { sfx(tone === 'good' ? 'good' : tone === 'oops' ? 'oops' : 'tap'); mood(tone === 'good' ? 'cheer' : tone === 'okay' ? 'think' : 'oops'); };
  const s = {
    pick, shuffle, theme, chance: p => Math.random() < p, vary: (key, list) => deal(key, list), at: place => { view.place = place; }, staff: m => { view.staff = m.id; crew = m; },
    weather: w => { view.weather = w; sky.dataset.weather = w; show(frameOf(where)); mood('wave'); ambience(where === 'station' ? 'platform' : 'evening'); },
    async say(who, text, english, { hideEn } = {}) {
      talking(who); if (who === 'ミケ') mood('happy');
      const me = who === '駅員' && crew; fill(panel, h('p.who', h('span', { lang: 'ja' }, me ? me.name : who), ' ', h('small', me ? `${me.en}, station staff` : EN[who] || '')), h('div.lrow', h('p.sentence', J(text)), sayBtn(plain(text), 'Play audio', () => ({ el: panel.querySelector('.sentence'), mode, role: ROLE[who] }))), h('p.tr', { hidden: !en || hideEn }, english)); panel.dataset.hide = hideEn ? '1' : '';
      voice(plain(text), { role: ROLE[who] }); await next(); return live();
    },
    async choose(prompt, options) {
      const judged = options.some(o => o.tone !== 'good'); if (judged) asked++; set.dataset.talk = 'mike'; mood('think');
      const got = await new Promise(ok => { const bs = shuffle(options).map(o => { const b = h('button.opt', { onclick: () => { bs.forEach(x => (x.disabled = true)); b.classList.add(o.tone === 'oops' ? 'no' : 'ok'); ok(o); } }, h('span', J(o.jp, { tap: false }), h('span.tr.keep', { hidden: regular }, o.en))); return b; }); fill(panel, h('p.cue', prompt), h('div.opts', bs)); fill(g.foot); });
      if (judged && got.tone === 'good') right++; judge(got.tone); panel.querySelectorAll('.tr.keep').forEach(x => (x.hidden = false)); if (/[ぁ-ヶ]/.test(got.jp)) voice(plain(got.jp), { el: panel.querySelector('.opt.ok,.opt.no') });
      if (judged || got.note) tell(react(got.tone, got.note)); await next('Continue'); return live(got.v);
    },
    async blank(prompt, text, options, answer, after) {
      asked++; const [english, why] = after.split('|'), slot = h('span.slot', { lang: 'ja' }, '　'), [a, b] = text.split('＿＿'); mood('think');
      let again = false; const ok = await new Promise(done => { const bs = shuffle(options).map(o => { const x = h('button.opt', { onclick: () => { if (o !== answer && !again && bs.length > 2) { again = true; x.disabled = true; x.classList.add('near'); x.append(h('span.mark', { 'aria-hidden': 'true' }, '△')); mood('think'); tell(h('p.nearnote', { role: 'status' }, h('strong', h('span', { lang: 'ja' }, 'おしい！'), ' Not quite right.'), ' Have another go.')); return; } panel.querySelector('.nearnote')?.remove(); bs.forEach(y => { y.el.disabled = true; if (y.o === answer) y.el.classList.add('ok'); }); if (o !== answer) x.classList.add('no'); fill(slot, jp(answer)); slot.classList.add('filled'); done(o === answer); } }, h('span', J(o, { tap: false }))); return { el: x, o }; }); fill(panel, h('p.cue', prompt), h('p.sentence', a.trim() && J(a), slot, b.trim() && J(b)), h('div.opts.three', bs.map(x => x.el))); fill(g.foot); });
      if (ok) right++; judge(ok ? 'good' : 'oops'); voice(plain(text.replace('＿＿', answer))); tell(react(ok ? 'good' : 'oops', [english, why].filter(Boolean).join(' '))); await next('Continue'); return live(ok);
    },
    async act(name, detail) {
      fill(g.foot); set.dataset.talk = '';
      const A = {
        door: async () => { sfx('door'); set.classList.add('open'); mood('happy'); await wait(900); ambience(where); set.classList.add('walk'); await wait(700); show(where + '-in'); },
        counter: async () => { show(where + '-till'); mood('happy'); await wait(300); },
        microwave: async () => { fill(panel, h('p.cue', 'ブーン… It\'s heating up.')); set.classList.add('hot'); sfx('steam'); await wait(2100); set.classList.replace('hot', 'warm'); for (let i = 0; i < 3; i++) { sfx('beep'); await wait(260); } fill(panel, h('p.cue', 'ピピピ！ Nice and warm.')); await wait(900); },
        sale: async () => { show(where + '-in', 'bellring'); sfx('sale'); mood('surprised'); await wait(700); },
        lost: async () => { view.hat = ''; show('supa-lost'); mood('surprised'); fill(panel, h('p.cue', h('span', { lang: 'ja' }, 'えーん！'), ' Someone is crying between the shelves.')); await wait(1500); },
        helper: async () => { show('supa-help'); mood('think'); fill(panel, h('p.cue', 'The manager hurries over to help.')); await wait(1300); },
        hat: async () => { view.hat = detail; show('supa-help'); mood('happy'); await wait(300); },
        reunite: async () => { sfx('sale'); mood('happy'); fill(panel, h('p.cue', 'The manager calls for her over the speakers…')); await wait(1700); show('supa-found'); sfx('win'); mood('love'); fill(panel, h('p.cue', h('strong', 'Found her!'), ' The little one runs straight into her arms.')); await next('Continue'); show('supa-in'); },
        aisle: async () => { fill(panel, h('p.cue', 'The manager is looking after the child now.')); await wait(1500); show('supa-in'); mood('happy'); },
        leave: async () => { sfx('door'); show(where + '-out', 'open'); mood('wave'); ambience('evening'); await wait(1100); },
        gate: async () => { sfx('tap'); set.classList.remove('shut'); set.classList.add('open'); fill(panel, h('p.cue', 'You tap your NyaPass. ピッ！')); mood('conductor'); await wait(1100); show('station-platform'); mood('happy'); },
        stop: async () => { fill(panel, h('p.cue', h('span', { lang: 'ja' }, 'ピンポーン！'), ' The gate shuts.')); set.classList.add('shut'); sfx('already'); mood('surprised'); await wait(1000); },
        slot: async () => { set.classList.remove('shut'); fill(panel, h('p.cue', 'You put your ticket in the slot.')); set.classList.add('ticketed'); sfx('lift'); await wait(700); sfx('beep'); set.classList.add('open'); mood('conductor'); await wait(900); },
        platform: async () => { show('station-platform'); mood('happy'); await wait(300); },
        kiosk: async () => { show('station-till'); mood('love'); await wait(300); },
        exit: async () => { show('station-exit'); ambience('platform'); mood('happy'); await wait(500); },
        train: async () => { fill(panel, h('p.cue', 'The train is coming in.')); show('station-platform', 'coming'); sfx('arrive'); await wait(2300); sfx('doors'); set.classList.add('open'); await wait(700); sfx('melody'); await wait(500); },
        ride: async () => { sfx('doors'); set.classList.remove('open'); view.who = ''; await wait(650); show('train-in', 'moving'); ambience('train'); mood('happy'); await wait(500); },
        granny: async () => { view.who = 'rabbit'; show('train-in', 'moving'); mood('surprised'); await wait(400); },
        sleepy: async () => { mood('sleepy'); await wait(400); }, nap: async () => { set.classList.add('dark'); sfx('snooze'); fill(panel, h('p.cue', 'すや… すや…')); await wait(2300); ambience('platform'); view.who = 'tanuki'; show('train-in'); mood('surprised'); },
        clerk: async () => { show('konbini-till'); mood('happy'); await wait(300); },
        print: async () => { fill(panel, h('p.cue', 'ウィーン… The machine gets to work.')); set.classList.add('printing'); sfx('scan'); await wait(1900); sfx('beep'); },
        pharmacy: async () => { fill(panel, h('p.cue', 'You take the prescription to the pharmacy next door.')); sfx('door'); show('pharmacy-room'); mood('happy'); await wait(1100); },
        meal: async () => { view.meal = true; show('diner-room'); sfx('steam'); mood('love'); await wait(800); },
        missed: async () => { show('station-platform', 'standing'); fill(panel, h('p.cue', 'You run down the stairs, and the doors close.')); sfx('doors'); mood('surprised'); await wait(900); sfx('leave'); set.className = 'set gone'; await wait(1300); },
        street: async () => { ambience(null); show('street-room'); mood('happy'); await wait(300); }, diner: async () => { show('diner-room'); await wait(200); }, shrine: async () => { show('shrine-room'); await wait(200); },
        aboard: async () => { show('train-in', 'moving'); ambience('train'); await wait(200); },
        arrive: async () => { ambience('platform'); show('station-arrive', 'going'); sfx('doors'); mood('cheer'); await wait(900); },
      }; await A[name](); return live();
    },
    going: name => { view.dest = view.stop = plain(name); },
    async brief(text, npc) { view.npc = npc; show(frameOf(where)); mood('think'); set.dataset.talk = ''; fill(panel, h('p.kicker', 'Your situation'), h('p.brief', text)); await next('I\'m ready'); return live(); },
    // Buttons with one right answer. A miss is crossed out and explained, and you go on until you find it. Gives back whether the first try was right.
    async solve(prompt, { line, before, box, list, draw, answer, right: well = '', wrong = '' }) {
      asked++; mood('think'); set.dataset.talk = ''; if (line) talking(line[0]); let ok = true;
      await new Promise(done => {
        const bs = list.map((o, i) => { const b = h('button', { type: 'button', onclick: () => { panel.querySelector('.nearnote')?.remove(); if (o.v !== answer) { ok = false; b.disabled = true; b.classList.add('near'); b.append(h('span.mark', { 'aria-hidden': 'true' }, '△')); mood('think'); sfx('tap'); tell(h('p.nearnote', { role: 'status' }, h('strong', h('span', { lang: 'ja' }, 'おしい！'), ' Not that one.'), ' ' + wrong)); return; } bs.forEach(x => (x.disabled = true)); b.classList.add('ok'); done(); } }); draw(b, o, i); return b; });
        fill(panel, h('p.cue', prompt), line && h('div.lrow', h('p.sentence', J(line[1])), sayBtn(plain(line[1]), 'Play audio', () => ({ el: panel.querySelector('.sentence'), mode, role: ROLE[line[0]] }))), line && h('p.tr', { hidden: !en }, line[2]), before, box(bs)); panel.scrollTop = 0; fill(g.foot); if (line) voice(plain(line[1]), { role: ROLE[line[0]] });
      });
      if (ok) right++; judge(ok ? 'good' : 'okay'); panel.querySelectorAll('.tr.keep').forEach(x => (x.hidden = false)); tell(ok ? react('good', well) : h('div.react', { role: 'status' }, h('strong.good', 'That\'s it.'), well && h('p', well))); await next('Continue'); return live(ok);
    },
    // A machine's touchscreen.
    screen({ goal, line, keys, answer, price }) {
      return s.solve(goal, { line, answer, list: keys.map(([ja, english, v]) => ({ ja, english, v })), wrong: 'Tap English if you\'d like a hint.', box: bs => h('div.touch', h('div.touchtop', { 'aria-hidden': 'true' }, h('i'), h('i'), h('i')), h('div.keys', bs)), draw: (b, o) => { b.className = 'tkey'; b.append(h('span', J(o.ja, { tap: false })), h('small.tr.keep', { hidden: !en }, o.english)); if (price) b.append(h('b', `${price[o.v]}円`)); } });
    },
    // Lost property: pick the thing that was described.
    find({ prompt, line, things, answer }) {
      return s.solve(prompt, { line, answer: answer[2], list: things.map(([k, q, name]) => ({ k, q, name, v: name })), box: bs => h('div.shelf.lostshelf', bs), draw: (b, o) => { b.className = 'goods'; b.setAttribute('aria-label', o.name); b.append(html('pic', thing(o.k, o.q))); } });
    },
    // Directions on a small map. The answer is the corner and the side, such as 2l: second corner, left.
    street({ prompt, line, answer, lights }) {
      const spots = [['1l', 'First corner, on the left'], ['1r', 'First corner, on the right'], ['2l', 'Second corner, on the left'], ['2r', 'Second corner, on the right']];
      return s.solve(prompt, { line, answer, list: spots.map(([v, name]) => ({ v, name })), wrong: 'You start at the bottom, facing up.', box: bs => h('div.streets', html('smap', streets(lights)), bs), draw: (b, o, i) => { b.className = 'pin at' + o.v; b.setAttribute('aria-label', o.name); b.append(h('span', 'ABCD'[i])); } });
    },
    // Street and station signs.
    signs({ prompt, signs, answer }) {
      return s.solve(prompt, { answer, list: signs.map(([kind, ja, english, v]) => ({ kind, ja, english, v })), box: bs => h('div.signs', bs), draw: (b, o) => { b.className = 'signbox'; b.append(h('span.rsign.' + o.kind, J(o.ja, { tap: false })), h('small.tr.keep', { hidden: !en }, o.english)); } });
    },
    // Mike Maps, our own pretend maps app. The switch at the top changes it between Japanese and English.
    phone({ title, prompt, rows, answer, clock, note, dots }) {
      const both = [], say = (ja, english) => { const a = h('span', J(ja, { tap: false })), b = h('span', english); both.push([a, b]); return [a, b]; }; let inJa = true; const flip = h('button.flip', { type: 'button', onclick: () => { inJa = !inJa; draw(); } }), draw = () => { both.forEach(([a, b]) => { a.hidden = !inJa; b.hidden = inJa; }); fill(flip, inJa ? 'English' : h('span', { lang: 'ja' }, '日本語')); flip.setAttribute('aria-label', inJa ? 'Show the app in English' : 'Show the app in Japanese'); };
      const head = h('div.appbar', h('div.status', h('span', clock), h('span', 'Mike Maps')), h('div.lrow', h('strong', say(...title)), flip)), track = dots && h('div.dots', { role: 'img', 'aria-label': `${8 - dots} of 8 stops done` }, Array.from({ length: 8 }, (_, i) => h(i < 8 - dots ? 'i.on' : 'i')));
      return s.solve(prompt, { answer, list: rows, right: note, wrong: 'The switch changes the language.', box: bs => { draw(); return h('div.mphone', head, track, h('div.rows', bs)); }, draw: (b, o) => { b.className = 'mrow'; b.append(h('strong', say(o.jp, o.en))); if (o.tags) b.append(h('span.tags', o.tags.map(t => h('span', say(...t))))); } });
    },
    // A number read out loud, typed on a keypad. The second miss shows the answer.
    async number({ prompt, line, answer }) {
      asked++; mood('think'); talking(line[0]); let typed = '', tries = 0; const out = h('output.digits'), play = () => voice(plain(line[1]), { role: ROLE[line[0]] }), draw = () => { out.textContent = typed || '–'; };
      const ok = await new Promise(done => {
        const check = h('button.btn.main.wide', { onclick: () => { if (!typed) return toast('Type the number first.'); if (+typed === answer) return done(!tries); if (++tries > 1) return done(false); typed = ''; draw(); mood('think'); sfx('tap'); panel.querySelector('.nearnote')?.remove(); tell(h('p.nearnote', { role: 'status' }, h('strong', h('span', { lang: 'ja' }, 'おしい！'), ' Not quite right.'), ' Listen once more.')); play(); } }, 'Check'), key = d => h('button', { type: 'button', onclick: () => { if (typed.length < 4) typed += d; sfx('tap'); draw(); } }, String(d));
        fill(panel, h('p.cue', prompt), h('div.lrow', h('p.sentence', J(line[1])), sayBtn(plain(line[1]), 'Play audio', () => ({ el: panel.querySelector('.sentence'), mode, role: ROLE[line[0]] }))), out, h('div.pad10', { role: 'group', 'aria-label': 'Keypad' }, [1, 2, 3, 4, 5, 6, 7, 8, 9].map(key), h('span'), key(0), h('button', { type: 'button', 'aria-label': 'Delete', onclick: () => { typed = typed.slice(0, -1); draw(); } }, '⌫'))); panel.scrollTop = 0; fill(g.foot, check); draw(); play();
      });
      if (ok) right++; typed = String(answer); draw(); judge(ok ? 'good' : 'okay'); panel.querySelector('.pad10').remove(); panel.querySelector('.nearnote')?.remove(); tell(ok ? react('good', line[2]) : h('div.react', { role: 'status' }, h('strong', `It was ${answer}.`), h('p', line[2]))); await next('Continue'); return live(ok);
    },
    // A paper form. The facts are in English, the form is in Japanese, and mistakes can be put right once.
    async form({ prompt, facts, rows }) {
      asked++; mood('think'); set.dataset.talk = 'mike'; const got = rows.map(() => null), lines = rows.map(([ja, english, opts], i) => { const bs = opts.map(o => h('button', { type: 'button', role: 'radio', 'aria-checked': 'false', onclick: () => { got[i] = o; bs.forEach((b, k) => b.setAttribute('aria-checked', String(opts[k] === o))); el.classList.remove('off'); sfx('tap'); check.disabled = got.includes(null); } }, J(o, { tap: false }))), el = h('div.qfield', { role: 'radiogroup', 'aria-label': english }, h('div.flabel', h('span', J(ja)), h('small.tr', { hidden: !en }, english)), h('div.fopts', bs)); return { el, bs }; });
      const check = h('button.btn.main.wide', { disabled: true }, 'Hand it in'); fill(panel, h('p.cue', prompt), h('ul.qfacts', facts.map(f => h('li', f))), h('div.form-paper', lines.map(l => l.el))); panel.scrollTop = 0; fill(g.foot, check);
      let first = true; await new Promise(done => { check.onclick = () => { const bad = rows.map((r, i) => (got[i] === r[3] ? -1 : i)).filter(i => i >= 0); panel.querySelector('.nearnote')?.remove(); if (!bad.length) return done(); if (!first) { rows.forEach((r, i) => lines[i].bs.forEach((b, k) => b.setAttribute('aria-checked', String(r[2][k] === r[3])))); return done(); } first = false; bad.forEach(i => lines[i].el.classList.add('off')); mood('think'); sfx('tap'); tell(h('p.nearnote', { role: 'status' }, h('strong', h('span', { lang: 'ja' }, 'おしい！'), bad.length > 1 ? ` ${bad.length} lines need another look.` : ' One line needs another look.'))); }; });
      lines.forEach(l => { l.el.classList.remove('off'); l.bs.forEach(b => (b.disabled = true)); }); if (first) right++; judge(first ? 'good' : 'okay'); panel.querySelectorAll('.qfield .tr').forEach(x => (x.hidden = false)); tell(first ? react('good', 'All filled in, first time.') : h('div.react', { role: 'status' }, h('strong.good', 'All filled in.'))); await next('Continue'); return live(first);
    },
    async shop({ list, shelf, budget, sale }) {
      mood('happy'); const items = [], price = k => (k === sale ? GOODS[k][2] / 2 : GOODS[k][2]), order = shuffle(shelf), total = () => items.reduce((a, k) => a + price(k), 0);
      const basket = h('div.basket', { 'aria-label': 'Basket' }), sum = h('strong'), notes = new Map(list.map(k => [k, h('li', J(GOODS[k][0], { tap: false }), h('small.tr.keep2', { hidden: !en }, GOODS[k][1]))])), cards = new Map();
      const draw = () => { fill(basket, items.length ? items.map(k => h('button', { 'aria-label': `Put back ${GOODS[k][1]}`, onclick: () => toggle(k) }, html('pic', icon(k)))) : h('span.muted', 'Your basket is empty')); sum.textContent = `${total()}円`; sum.className = budget && total() > budget ? 'bad' : ''; cards.forEach((el, k) => el.setAttribute('aria-pressed', String(items.includes(k)))); notes.forEach((el, k) => el.classList.toggle('done', items.includes(k))); };
      const toggle = k => { const i = items.indexOf(k); if (i >= 0) { items.splice(i, 1); sfx('lift'); } else { items.push(k); sfx('drop'); fly(cards.get(k), basket, k); speak(plain(GOODS[k][0])); } draw(); };
      for (const k of order) cards.set(k, h('button.goods', { onclick: () => toggle(k) }, k === sale && h('span.sticker', { lang: 'ja' }, '半額'), html('pic', icon(k)), h('span', J(GOODS[k][0], { tap: false })), h('small', `${price(k)}円`)));
      fill(panel, h('div.memo', h('strong', { lang: 'ja' }, '買い物リスト'), ' ', h('small', 'Shopping list'), h('ul', [...notes.values()])), h('div.shelf', [...cards.values()])); panel.scrollTop = 0; draw();
      await new Promise(ok => fill(g.foot, h('div.till', basket, h('div.sum', h('small', budget ? `Budget ${budget}円` : 'Total'), sum)), h('button.btn.main.wide', { onclick: () => { if (!items.length) return toast('Put something in the basket first.'); ok(); } }, 'Go to the till')));
      return live({ items: [...items], total: total(), sale });
    },
    async scan(b) {
      const belt = art.querySelector('.belt'), line = h('ul.receipt'); fill(panel, h('p.cue', 'ピッ、ピッ…'), line); fill(g.foot); set.dataset.talk = 'npc';
      for (const k of b.items) { if (!g.live) return live(); if (belt) belt.innerHTML = `<svg class="scanned" width="44" height="44" viewBox="0 0 48 48">${icon(k).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`; sfx('beep'); line.append(h('li', html('pic', icon(k)), J(GOODS[k][0], { tap: false }), h('b', `${k === b.sale ? GOODS[k][2] / 2 : GOODS[k][2]}円`))); await wait(480); }
      if (belt) belt.innerHTML = ''; await next(); return live();
    },
    // Someone says a price or amount, with its reading underneath.
    async bill(w, line, reading, english) { talking(w); fill(panel, who(w, [h('div.lrow', h('p.sentence', J(line)), sayBtn(plain(line), 'Play audio', () => ({ role: ROLE[w] }))), reading && h('p.muted', { lang: 'ja' }, reading), english && h('p.tr', { hidden: !en }, english)])); voice(plain(line), { role: ROLE[w] }); },
    // Coins on a tray, until there's enough. Gives back how much was put in.
    async coins(total, prompt, { extra, label = 'Pay' } = {}) {
      const tray = [], sum = h('strong'), coins = h('div.tray', { 'aria-label': 'Coin tray' }), got = () => tray.reduce((a, b) => a + b, 0), pay = h('button.btn.main.wide', label), money = (v, on, name) => h('button.money', { 'data-v': v, 'aria-label': name, onclick: on }, String(v));
      const draw = () => { fill(coins, tray.length ? tray.map((v, i) => money(v, () => { tray.splice(i, 1); sfx('lift'); draw(); }, `Take back ${v} yen`)) : h('span.muted', 'Tap the money to pay')); sum.textContent = `${got()}円 of ${total}円`; pay.disabled = got() < total; };
      fill(panel, h('p.cue', prompt), extra, coins, h('p', sum), h('div.purse', COINS.map(v => money(v, () => { if (tray.length >= 24) return; if (got() >= total) return toast('That\'s enough. You can pay now.'); tray.push(v); sfx('coin'); draw(); }, `${v} yen`)))); fill(g.foot, pay); draw();
      await new Promise(ok => pay.addEventListener('click', ok)); return live(got());
    },
    // only: 'cash' or 'cashless'. low: the NyaPass turns out to be empty.
    async pay(total, { only, low, who: w = '店員' } = {}) {
      const reading = yen(total), sign = only === 'cash' ? ['現金のみ', 'Cash only'] : only === 'cashless' ? ['キャッシュレス専用', 'No cash at this till'] : null; await s.bill(w, `お会計[かいけい]=:the bill は ${total}円[えん] です 。`, reading); if (sign) panel.prepend(h('p.tillsign', h('b', { lang: 'ja' }, sign[0]), h('span.tr', { hidden: !en }, sign[1])));
      let how, empty = low;
      for (;;) {
        how = await new Promise(ok => fill(g.foot, h('div.ways', PAY.map(([k, ja, label]) => h('button.btn', { onclick: () => ok(k) }, h('span', { lang: 'ja' }, plain(ja).replace('。', '')), h('small', label)))))); await live();
        fill(g.foot); set.dataset.talk = 'mike'; await Promise.race([voice(plain(PAY.find(x => x[0] === how)[1])), wait(2600)]); await live();
        const no = only === 'cash' && how !== 'cash' ? ['すみません 、 現金[げんきん] だけ です 。', 'Sorry, cash only.'] : only === 'cashless' && how === 'cash' ? ['すみません 、 この レジ は 現金[げんきん] が 使[つか]えません=使える 。', "Sorry, you can't use cash at this till."] : empty && how === 'ic' ? ['残高[ざんだか]=:balance が 足[た]りません=足りる 。', "There isn't enough on your card."] : null;
        if (!no) break; if (how === 'ic') empty = false; sfx('already'); mood('surprised'); await s.bill(w, no[0], '', no[1]);
        if (low && how === 'ic' && !only) { const top = await new Promise(ok => fill(g.foot, h('div.row', h('button.btn', { onclick: () => ok(false) }, 'Pay another way'), h('button.btn.main', { onclick: () => ok(true) }, 'Top up here')))); await live(); if (top) { await s.say('ミケ', 'チャージ を お願[ねが]いします 。', "I'd like to top up, please."); sfx('coin'); await s.bill(w, '1000円[えん] チャージ しました=する 。', '', "I've added 1000 yen."); await next(); await live(); how = 'ic'; break; } empty = true; }
      }
      if (how !== 'cash') { sfx('tap'); mood('conductor'); fill(panel, h('p.cue', how === 'ic' ? 'ピッ！ Paid with your NyaPass.' : how === 'card' ? 'ピピッ！ You hold your card to the reader.' : 'ピロン！ The clerk scans the code on your phone.'), h('p.muted', 'It\'s only pretend money, so your points are safe.')); await next(); return live('ic'); }
      const back = await s.coins(total, 'Put the money on the tray.', { extra: h('p.muted', { lang: 'ja' }, reading) }) - total; sfx('till');
      if (!back) { mood('proud'); await s.bill(w, 'ちょうど=:exactly です ね 。 ありがとうございます 。', '', 'Exactly right. Thank you.'); tell(h('p.muted', 'The exact amount!')); }
      else { mood('happy'); await s.bill(w, `${back}円[えん] の お返[かえ]し=:change (said by the shop) です 。`, yen(back), `Here's your change: ${back} yen.`); }
      await next(); return live(back ? 'change' : 'exact');
    },
    // The ticket machine: find the fare on the map above it, press it, and pay in coins. Gives back the fare that was bought.
    async ticket({ to, en: name, fare, stops }) {
      asked++; mood('think'); const all = shuffle([{ st: to, en: name, fare }, ...stops]), rows = [...all].sort((a, b) => a.fare - b.fare);
      const map = h('ul.farebox', all.map(x => h('li', h('span', J(x.st)), h('small.tr', { hidden: !en }, x.en), h('b', `${x.fare}円`))));
      const got = await new Promise(ok => { fill(panel, h('p.cue', `Find ${name} on the fare map, then press the right fare.`), map, h('div.fares', { role: 'group', 'aria-label': 'Fares' }, rows.map(x => h('button.btn', { onclick: () => ok(x.fare) }, `${x.fare}円`)))); panel.scrollTop = 0; fill(g.foot); }); await live();
      if (got === fare) right++; judge(got === fare ? 'good' : 'okay'); const paid = await s.coins(got, `Put ${got} yen in the machine.`, { label: 'Buy the ticket' }); sfx('coin'); await wait(300);
      fill(panel, h('div.stub', h('small', { lang: 'ja' }, '東京から'), h('strong', { lang: 'ja' }, `${got}円区間`), h('small', { lang: 'ja' }, '当日限り有効')), h('p.cue', 'The machine prints your ticket.'), paid > got && h('p.muted', `Your change drops into the tray: ${paid - got} yen.`));
      if (got < fare) tell(react('okay', `${name} costs ${fare} yen, so you'll pay the rest when you get out.`)); else if (got > fare) tell(react('okay', `${name} only costs ${fare} yen. This ticket works, but you paid ${got - fare} yen too much.`)); await next(); return live(got);
    },
    // Tops up the NyaPass. Most machines only take cash for this.
    async charge() {
      mood('think'); const n = await new Promise(ok => { fill(panel, h('p.cue', 'How much would you like to add?'), h('div.lrow', h('p.sentence', J('チャージ する 金額[きんがく]=:amount を 選[えら]んでください=選ぶ 。')), sayBtn('チャージする金額を選んでください。', 'Play audio', () => ({ role: ROLE.アナウンス }))), h('p.tr', { hidden: !en }, 'Please choose the amount to add.'), h('div.fares', [1000, 2000, 3000].map(v => h('button.btn', { onclick: () => ok(v) }, `${v}円`)))); fill(g.foot); voice('チャージする金額を選んでください。', { role: ROLE.アナウンス }); }); await live();
      sfx('till'); mood('happy'); await s.bill('アナウンス', `${n}円[えん] チャージ しました=する 。`, yen(n), `${n} yen has been added.`); await next(); return live(n);
    },
    // One track, three kinds of train. Read the stopping chart, then the sign on each train as it comes in, and get on one that stops.
    async trains({ to, en: name, end, endEn, reach }) {
      asked++; mood('think'); const kinds = ['local', 'semi', 'express'], stopsAt = k => kinds.indexOf(k) < reach, names = shuffle([['中野[なかの]', 'Nakano'], ['三鷹[みたか]', 'Mitaka'], ['立川[たちかわ]', 'Tachikawa'], ['目黒[めぐろ]', 'Meguro'], ['千葉[ちば]', 'Chiba']].filter(x => ![to, end].includes(x[0])));
      // Five stops along the line. A faster train never stops somewhere a slower one doesn't.
      const line = [[...names[0], 1], [...names[1], 3], [...names[2], 1], [to, name, reach], [end, endEn, 3]], key = k => h(`b.kind.${k}`, { lang: 'ja' }, TRAIN_TYPES[k][2]);
      const chart = h('div.chartwrap', { tabindex: 0, role: 'group', 'aria-label': 'Which trains stop where' }, h('table.stopchart', h('thead', h('tr', h('td'), line.map(x => h('th', { scope: 'col', class: x[0] === to ? 'goal' : '' }, h('span', { lang: 'ja' }, jp(x[0])), h('small', x[1]))))), h('tbody', kinds.map(k => h('tr', { class: 'on-' + k }, h('th', { scope: 'row' }, key(k), h('small', TRAIN_TYPES[k][1])), line.map(x => h('td', { class: x[0] === to ? 'goal' : '' }, h(kinds.indexOf(k) < x[2] ? 'i.dot' : 'i.pass', { role: 'img', 'aria-label': kinds.indexOf(k) < x[2] ? 'Stops' : 'Passes' }))))))));
      const rule = h('p.muted', 'A dot means it stops. A line means it goes straight past.');
      fill(panel, h('p.cue', `Not every train stops at ${name}. Check the chart, then watch the sign on each train.`), chart, rule); panel.scrollTop = 0; await next('I\'m ready'); await live();
      for (let turn = shuffle(kinds), i = 0; ; i++) {
        const k = turn[i % 3], [ja, english] = TRAIN_TYPES[k]; view.dest = plain(end); view.kind = k; fill(g.foot); fill(panel, h('p.cue', 'A train is coming in.')); show('station-platform', 'coming'); sfx('arrive'); await wait(2300); await live(); set.classList.add('open'); sfx('doors'); talking('アナウンス');
        const l = `${ja}=:${english} 、 ${end}=:${endEn} 行[い]き=:bound for です 。`; if (i < 3) voice(plain(l), { role: ROLE.アナウンス });
        const on = await new Promise(ok => { fill(panel, h('p.cue', `Does this one stop at ${name}?`), h('div.lrow', h('p.sentence', J(l)), sayBtn(plain(l), 'Play audio', () => ({ role: ROLE.アナウンス }))), h('details.again', h('summary', 'Show the chart again'), chart)); fill(g.foot, h('div.row', h('button.btn', { onclick: () => ok(false) }, h('span', { lang: 'ja' }, '待ちます'), ' Wait'), h('button.btn.main', { onclick: () => ok(true) }, h('span', { lang: 'ja' }, '乗ります'), ' Get on'))); }); await live();
        if (on) { const stops = stopsAt(k); if (stops) right++; view.stop = plain(to); judge(stops ? 'good' : 'okay'); if (stops) { tell(react('good', `The ${english} stops at ${name}.`)); await next(); } return live({ type: k, stops }); }
        hush(); sfx('leave'); set.classList.remove('open'); set.className = 'set gone'; await wait(1100); await live();
      }
    },
    async board(trains, prompt) {
      asked++; mood('think'); let m = 5 + (Math.random() * 20 | 0); const hour = 9 + (Math.random() * 3 | 0), rows = trains.map(t => ({ ...t, time: `${hour}:${String(m += 3 + (Math.random() * 5 | 0)).padStart(2, '0')}` }));
      const got = await new Promise(ok => { fill(panel, h('p.cue', prompt), h('div.led', h('div.ledhead', h('span', 'Platform'), h('span', 'Time'), h('span', 'For')), shuffle(rows).sort((a, b) => a.track - b.track).map(t => h('button', { onclick: () => ok(t) }, h('b', `${t.track}`), h('span', t.time), h('span', { lang: 'ja' }, jp(t.to), '行き'))))); fill(g.foot); });
      if (got.right) right++; view.dest = view.stop = plain(got.to); view.kind = ''; sfx('tap'); show('station-platform'); mood('happy');
      fill(panel, h('p.cue', `Platform ${got.track}, the ${got.time}.`), h('p.sentence', J(`${got.track}番線[ばんせん]=:platform number で 待[ま]ちます=待つ 。`))); voice(`${got.track}番線で待ちます。`); await next(); return live(got.track);
    },
  };
  const fly = (from, to, k) => { if (calm() || !from?.animate) return; const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), el = html('flying', icon(k)); el.style.cssText = `left:${a.left + a.width / 2 - 24}px;top:${a.top + 8}px`; document.body.append(el); el.animate([{ transform: 'none' }, { transform: `translate(${(b.left - a.left) / 2}px,${(b.top - a.top) / 2 - 60}px) scale(1.15)`, offset: .45 }, { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top - a.top}px) scale(.5)` }], { duration: 460, easing: 'ease-in' }).onfinish = () => el.remove(); };
  const fxBtn = h('button.btn.quiet', { 'aria-pressed': String(effectsOn()), onclick: e => { if (muted()) return toast('Sound is off for the whole app. You can turn it on in Settings.'); const on = !effectsOn(); setEffects(on); e.currentTarget.setAttribute('aria-pressed', String(on)); if (on) { sfx('tap'); toast('Sound effects on.'); } else toast('Sound effects off.'); } }, 'Effects');
  const enBtn = h('button.btn.quiet', { 'aria-pressed': 'false', onclick: e => { en = !en; e.currentTarget.setAttribute('aria-pressed', String(en)); panel.querySelectorAll('.tr:not(.keep)').forEach(x => { x.hidden = !en || (panel.dataset.hide === '1'); }); } }, 'English');
  g.stage.parentNode.querySelector('.score').replaceWith(h('div.row.tools', fxBtn, enBtn));
  fill(g.stage, root);
  (async () => {
    // First press starts everything, so nothing makes a sound before the learner is ready.
    show(frameOf(where)); mood('wave'); const n = Object.keys(seen(id)).length;
    fill(panel, h('h1.qtitle', { lang: 'ja' }, jp(q.title)), h('p', q.en, /[?!]$/.test(q.en) ? ' ' : '. ', h('span.muted', q.place)), h('p.muted', `It's a little different every time. ${n ? `You have found ${n} of ${Object.keys(q.endings).length} stamps.` : `There are ${Object.keys(q.endings).length} stamps to find, one for each ending.`}`), regular && h('p.muted', 'You\'re a regular here now, so you won\'t see the English until you\'ve answered.'), effectsOn() && h('p.muted', 'This one has sound effects and some background noise. Tap Effects to turn them off.'));
    await next('Start'); await live(); const ending = await q.play(s); await live(); finish(ending);
  })();
  async function finish(end) {
    const [title, sub, face, text] = q.endings[end], first = !seen(id)[end]; g.quit(); ambience(null); sfx('win');
    S.data.scenes = { ...S.data.scenes, [id]: { ...seen(id), [end]: (seen(id)[end] || 0) + 1 } };
    try { const r = await api('scenes', { id, ending: end, day: dayId() }); S.data.scenes = r.scenes; S.data.wallet = r.wallet; } catch { toast('You finished, but we couldn\'t reach the server to save it.'); }
    const got = seen(id), fresh = [...words.values()].filter(v => !known(v.id) && !card(v.id)).slice(0, 10);
    fill(document.getElementById('app'), h('main.page.finish.ending', h('div.stamped', mike(face, 130), h('div.slam', stampPic(id, end))), h('p.kicker', first ? 'New stamp!' : 'You have this stamp already'), h('h1', { lang: 'ja' }, title), h('p.lead', sub), h('p', h('strong', 'How you earned it: '), howEarned(id, end) + '.'), h('p', text), asked > 0 && h('p.muted', `You got ${right} of ${asked} spot on.`),
      h('div.stack', h('button.btn.main.wide', { onclick: () => playQuest(id, theme) }, 'Go again'), fresh.length > 0 && h('button.btn.wide', { onclick: e => { record(fresh.map(v => ({ item: v.id, skill: 'recognise', rating: 1, source: 'story' }))); e.currentTarget.replaceWith(h('p.muted', `${fresh.length} words added to your reviews.`)); } }, `Add ${fresh.length} new word${fresh.length === 1 ? '' : 's'} to my reviews`), h('a.btn.wide', { href: '#/library/quests' }, 'Back to side quests')),
      h('section', h('h2', `Stamps: ${Object.keys(got).length} of ${Object.keys(q.endings).length}`), h('ul.endings', Object.entries(q.endings).map(([k, v]) => h('li', { class: got[k] ? 'got' : '' }, stampPic(id, k, !!got[k]), got[k] ? [h('strong', { lang: 'ja' }, v[0]), h('small', v[1])] : [h('strong', '？？？'), h('small', 'Not found yet')])))))); scrollTo(0, 0);
  }
}
