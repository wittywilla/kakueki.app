// Plays the animated side quests: a small stage, choices, blanks to fill, a basket, a till and many endings.
import { h, fill, go, S, api, card, record, known, pick, shuffle, jp, speak, hush, sheet, sayBtn, toast, dayId, muted, lookup, helpAt } from './core.js';
import { arena } from './games.js';
import { plain, parseTokens } from './text.js';
import { mike } from './mascot.js';
import { QUESTS, GOODS, yen } from './quests.js';
import { icon, frame } from './art.js';
import { sfx, ambience, effectsOn, setEffects } from './sound.js';
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(r => setTimeout(r, calm() ? Math.min(ms, 250) : ms));
const seen = id => S.data.scenes?.[id] || {};
const html = (cls, code) => { const el = h('div.' + cls); el.innerHTML = code; return el; }; // Only ever given our own drawings.
const PITCH = { ミケ: 1.35, 店員: 1.1, 駅員: .9, おばあさん: 1.2, 車掌: .85, アナウンス: 1.05 };
const EN = { ミケ: 'Mike', 店員: 'Clerk', 駅員: 'Station staff', おばあさん: 'Grandmother', 車掌: 'Conductor', アナウンス: 'Announcement' };

export const questTiles = () => QUESTS.map(q => { const n = Object.keys(seen(q.id)).length, all = Object.keys(q.endings).length; return h('a.tile.scene-tile', { href: '#/play/' + q.id }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, q.icon), h('span', h('strong', { lang: 'ja' }, plain(q.title)), h('span', q.en), h('small', n ? `You've found ${n} of ${all} endings` : `${all} endings to find`))); });

export function playQuest(id) {
  const q = QUESTS.find(x => x.id === id); if (!q) return void go('#/library/quests');
  const g = arena(q.en, '#/library/quests'), stop = () => ambience(null); g.off(stop);
  // Repeat trips give less help: words light up, then only the line, then nothing, and choices lose their English.
  const trips = Object.values(seen(id)).reduce((a, b) => a + b, 0), mode = helpAt(trips, 6), regular = trips >= 4;
  let right = 0, asked = 0, en = false; const view = { weather: 'sun' }, words = new Map(), where = q.scene;
  const set = h('div.set'), panel = h('div.panel.talkbox'), root = h('div.scene', set, panel); g.stage.classList.add('sceneplay');
  const cat = h('div.cat'), art = html('art', ''), sky = h('div.weather'); fill(set, art, cat, sky);
  const mood = m => fill(cat, mike(m, 92));
  const show = (name, cls = '') => { art.innerHTML = frame(name, view); set.className = 'set ' + cls; set.dataset.frame = name; };
  const live = v => (g.live ? v : new Promise(() => {})); // Leaving the quest simply stops the script here.
  const note = src => { for (const k of parseTokens(src)) if (!k.punct && !k.gloss) { const v = S.byWord.get(k.lemma); if (v) words.set(v.id, v); } };
  const tap = info => { const i = info.item, c = i && card(i.id), close = sheet(info.word, h('div.big', { lang: 'ja' }, info.word, info.kana !== info.word && h('span.reading', info.kana)), h('p.cue', info.en), sayBtn(info.word), i && !c && h('button.btn.main.wide', { onclick: () => { record([{ item: i.id, skill: 'recognise', rating: 1, source: 'story' }]); toast(`${info.word} is now in your reviews.`); close(); } }, 'Add to my reviews')); speak(info.word); };
  const voice = (text, o = {}) => speak(text, { el: panel.querySelector('.sentence'), mode, ...o });
  const J = (src, o = {}) => { note(src); return jp(src, { tap: o.tap === false ? undefined : tap }); };
  const next = (label = 'Next') => new Promise(ok => { const b = h('button.btn.main.wide', { onclick: () => ok() }, label); fill(g.foot, b); b.focus({ preventScroll: true }); });
  const talking = who => { set.dataset.talk = who === 'ミケ' ? 'mike' : who === 'アナウンス' ? 'air' : 'npc'; };
  const react = (tone, text) => h('div.react', { role: 'status' }, h('div', h('strong', { class: tone === 'good' ? 'good' : tone === 'oops' ? 'bad' : '' }, tone === 'good' ? 'ばっちり！' : tone === 'okay' ? 'That works, but…' : 'Not quite'), text && h('p', text)));
  const tell = el => { panel.append(el); requestAnimationFrame(() => el.scrollIntoView({ block: 'end', behavior: calm() ? 'auto' : 'smooth' })); };
  const judge = tone => { sfx(tone === 'good' ? 'good' : tone === 'oops' ? 'oops' : 'tap'); mood(tone === 'good' ? 'cheer' : tone === 'okay' ? 'think' : 'oops'); };
  const s = {
    pick, shuffle, chance: p => Math.random() < p,
    weather: w => { view.weather = w; sky.dataset.weather = w; show(where === 'station' ? 'station-gate' : where + '-out'); mood('wave'); ambience(where === 'station' ? 'platform' : 'evening'); },
    async say(who, text, english, { hideEn } = {}) {
      talking(who); if (who === 'ミケ') mood('happy');
      fill(panel, h('p.who', h('span', { lang: 'ja' }, who), ' ', h('small', EN[who] || '')), h('div.lrow', h('p.sentence', J(text)), sayBtn(plain(text), 'Play audio', () => ({ el: panel.querySelector('.sentence'), mode }))), h('p.tr', { hidden: !en || hideEn }, english)); panel.dataset.hide = hideEn ? '1' : '';
      voice(plain(text), { pitch: PITCH[who] || 1 }); await next(); return live();
    },
    async choose(prompt, options) {
      const judged = options.some(o => o.tone !== 'good'); if (judged) asked++; set.dataset.talk = 'mike'; mood('think');
      const got = await new Promise(ok => { const bs = shuffle(options).map(o => { const b = h('button.opt', { onclick: () => { bs.forEach(x => (x.disabled = true)); b.classList.add(o.tone === 'oops' ? 'no' : 'ok'); ok(o); } }, h('span', J(o.jp, { tap: false }), h('span.tr.keep', { hidden: regular }, o.en))); return b; }); fill(panel, h('p.cue', prompt), h('div.opts', bs)); fill(g.foot); });
      if (judged && got.tone === 'good') right++; judge(got.tone); panel.querySelectorAll('.tr.keep').forEach(x => (x.hidden = false)); if (/[ぁ-ヶ]/.test(got.jp)) voice(plain(got.jp), { pitch: PITCH.ミケ, el: panel.querySelector('.opt.ok,.opt.no') });
      if (judged || got.note) tell(react(got.tone, got.note)); await next('Continue'); return live(got.v);
    },
    async blank(prompt, text, options, answer, after) {
      asked++; const [english, why] = after.split('|'), slot = h('span.slot', { lang: 'ja' }, '　'), [a, b] = text.split('＿＿'); mood('think');
      let again = false; const ok = await new Promise(done => { const bs = shuffle(options).map(o => { const x = h('button.opt', { onclick: () => { if (o !== answer && !again && bs.length > 2) { again = true; x.disabled = true; x.classList.add('near'); x.append(h('span.mark', { 'aria-hidden': 'true' }, '△')); mood('think'); tell(h('p.nearnote', { role: 'status' }, h('strong', h('span', { lang: 'ja' }, 'おしい！'), ' Not quite right.'), ' Have another go.')); return; } panel.querySelector('.nearnote')?.remove(); bs.forEach(y => { y.el.disabled = true; if (y.o === answer) y.el.classList.add('ok'); }); if (o !== answer) x.classList.add('no'); fill(slot, jp(answer)); slot.classList.add('filled'); done(o === answer); } }, h('span', J(o, { tap: false }))); return { el: x, o }; }); fill(panel, h('p.cue', prompt), h('p.sentence', a.trim() && J(a), slot, b.trim() && J(b)), h('div.opts.three', bs.map(x => x.el))); fill(g.foot); });
      if (ok) right++; judge(ok ? 'good' : 'oops'); voice(plain(text.replace('＿＿', answer))); tell(react(ok ? 'good' : 'oops', [english, why].filter(Boolean).join(' '))); await next('Continue'); return live(ok);
    },
    async act(name) {
      fill(g.foot); set.dataset.talk = '';
      const A = {
        door: async () => { sfx('door'); set.classList.add('open'); mood('happy'); await wait(900); ambience(where); set.classList.add('walk'); await wait(700); show(where + '-in'); },
        counter: async () => { show(where + '-till'); mood('happy'); await wait(300); },
        microwave: async () => { fill(panel, h('p.cue', 'ピピピ… It\'s heating up.')); set.classList.add('hot'); sfx('steam'); await wait(1900); },
        sale: async () => { show(where + '-in', 'bellring'); sfx('sale'); mood('surprised'); await wait(700); },
        leave: async () => { sfx('door'); show(where + '-out', 'open'); mood('wave'); ambience('evening'); await wait(1100); },
        gate: async () => { sfx('tap'); set.classList.add('open'); fill(panel, h('p.cue', 'You tap your NyaPass. ピッ！')); mood('conductor'); await wait(1100); show('station-platform'); mood('happy'); },
        train: async () => { fill(panel, h('p.cue', 'The train is coming in.')); show('station-platform', 'coming'); sfx('arrive'); await wait(2300); sfx('doors'); set.classList.add('open'); await wait(700); sfx('melody'); await wait(500); },
        ride: async () => { sfx('doors'); set.classList.remove('open'); await wait(650); show('train-in', 'moving'); ambience('train'); mood('happy'); await wait(500); },
        granny: async () => { view.who = 'rabbit'; show('train-in', 'moving'); mood('surprised'); await wait(400); },
        sleepy: async () => { mood('sleepy'); await wait(400); }, nap: async () => { set.classList.add('dark'); sfx('snooze'); fill(panel, h('p.cue', 'すや… すや…')); await wait(2300); ambience('platform'); view.who = 'tanuki'; show('train-in'); mood('surprised'); },
        arrive: async () => { ambience('platform'); show('station-arrive', 'going'); sfx('doors'); mood('cheer'); await wait(900); },
      }; await A[name](); return live();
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
      for (const k of b.items) { if (!g.live) return live(); if (belt) belt.innerHTML = `<svg class="scanned" width="44" height="44" viewBox="0 0 48 48">${icon(k).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`; sfx('beep'); line.append(h('li', J(GOODS[k][0], { tap: false }), h('span', `${k === b.sale ? GOODS[k][2] / 2 : GOODS[k][2]}円`))); await wait(480); }
      if (belt) belt.innerHTML = ''; await next(); return live();
    },
    async pay(total) {
      const reading = yen(total), line = `お会計[かいけい]=:the bill は ${total}円[えん] です 。`; talking('店員');
      fill(panel, h('p.who', h('span', { lang: 'ja' }, '店員'), ' ', h('small', 'Clerk')), h('div.lrow', h('p.sentence', J(line)), sayBtn(plain(line))), h('p.muted', { lang: 'ja' }, reading)); voice(plain(line), { pitch: PITCH.店員 });
      const how = await new Promise(ok => fill(g.foot, h('div.row', h('button.btn', { onclick: () => ok('cash') }, h('span', { lang: 'ja' }, '現金で'), ' Cash'), h('button.btn.main', { onclick: () => ok('ic') }, h('span', { lang: 'ja' }, 'ICカードで'), ' NyaPass'))));
      await live(); if (how === 'ic') { sfx('tap'); mood('conductor'); fill(panel, h('p.cue', 'ピッ！ Paid with your NyaPass.'), h('p.muted', 'It\'s only pretend money, so your points are safe.')); await next(); return live('ic'); }
      const tray = [], sum = h('strong'), coins = h('div.tray', { 'aria-label': 'Coin tray' }), got = () => tray.reduce((a, b) => a + b, 0), pay = h('button.btn.main.wide', 'Pay');
      const money = (v, on, label) => h('button.money', { 'data-v': v, 'aria-label': label, onclick: on }, String(v));
      const draw = () => { fill(coins, tray.length ? tray.map((v, i) => money(v, () => { tray.splice(i, 1); sfx('lift'); draw(); }, `Take back ${v} yen`)) : h('span.muted', 'Tap the money to pay')); sum.textContent = `${got()}円 of ${total}円`; pay.disabled = got() < total; };
      fill(panel, h('p.cue', 'Put the money on the tray.'), h('p.muted', { lang: 'ja' }, reading), coins, h('p', sum), h('div.purse', [1000, 500, 100, 50, 10, 5, 1].map(v => money(v, () => { if (tray.length >= 24) return; tray.push(v); sfx('coin'); draw(); }, `${v} yen`)))); fill(g.foot, pay); draw();
      await new Promise(ok => pay.addEventListener('click', ok)); sfx('till'); const back = got() - total, exact = !back;
      if (exact) { mood('proud'); fill(panel, h('p.who', h('span', { lang: 'ja' }, '店員')), h('div.lrow', h('p.sentence', J('ちょうど=:exactly です ね 。 ありがとうございます 。')), sayBtn('ちょうどですね。ありがとうございます。')), h('p.muted', 'The exact amount!')); }
      else { mood('happy'); const l = `${back}円[えん] の お返[かえ]し=:change (said by the shop) です 。`; fill(panel, h('p.who', h('span', { lang: 'ja' }, '店員')), h('div.lrow', h('p.sentence', J(l)), sayBtn(plain(l))), h('p.muted', { lang: 'ja' }, yen(back)), h('p.tr', { hidden: !en }, `Here's your change: ${back} yen.`)); voice(plain(l), { pitch: PITCH.店員 }); }
      await next(); return live(exact ? 'exact' : 'change');
    },
    async board(trains, prompt) {
      asked++; mood('think'); let m = 5 + (Math.random() * 20 | 0); const hour = 9 + (Math.random() * 3 | 0), rows = trains.map(t => ({ ...t, time: `${hour}:${String(m += 3 + (Math.random() * 5 | 0)).padStart(2, '0')}` }));
      const got = await new Promise(ok => { fill(panel, h('p.cue', prompt), h('div.led', h('div.ledhead', h('span', 'Platform'), h('span', 'Time'), h('span', 'For')), shuffle(rows).sort((a, b) => a.track - b.track).map(t => h('button', { onclick: () => ok(t) }, h('b', `${t.track}`), h('span', t.time), h('span', { lang: 'ja' }, jp(t.to), '行き'))))); fill(g.foot); });
      if (got.right) right++; view.dest = plain(got.to); sfx('tap'); show('station-platform'); mood('happy');
      fill(panel, h('p.cue', `Platform ${got.track}, the ${got.time}.`), h('p.sentence', J(`${got.track}番線[ばんせん]=:platform number で 待[ま]ちます=待つ 。`))); await next(); return live(got.track);
    },
  };
  const fly = (from, to, k) => { if (calm() || !from?.animate) return; const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), el = html('flying', icon(k)); el.style.cssText = `left:${a.left + a.width / 2 - 24}px;top:${a.top + 8}px`; document.body.append(el); el.animate([{ transform: 'none' }, { transform: `translate(${(b.left - a.left) / 2}px,${(b.top - a.top) / 2 - 60}px) scale(1.15)`, offset: .45 }, { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top - a.top}px) scale(.5)` }], { duration: 460, easing: 'ease-in' }).onfinish = () => el.remove(); };
  const fxBtn = h('button.btn.quiet', { 'aria-pressed': String(effectsOn()), onclick: e => { if (muted()) return toast('Sound is off for the whole app. You can turn it on in Settings.'); const on = !effectsOn(); setEffects(on); e.currentTarget.setAttribute('aria-pressed', String(on)); if (on) { sfx('tap'); toast('Sound effects on.'); } else toast('Sound effects off.'); } }, 'Effects');
  const enBtn = h('button.btn.quiet', { 'aria-pressed': 'false', onclick: e => { en = !en; e.currentTarget.setAttribute('aria-pressed', String(en)); panel.querySelectorAll('.tr:not(.keep)').forEach(x => { x.hidden = !en || (panel.dataset.hide === '1'); }); } }, 'English');
  g.stage.parentNode.querySelector('.score').replaceWith(h('div.row.tools', fxBtn, enBtn));
  fill(g.stage, root);
  (async () => {
    // First press starts everything, so nothing makes a sound before the learner is ready.
    show(where === 'station' ? 'station-gate' : where + '-out'); mood('wave'); const n = Object.keys(seen(id)).length;
    fill(panel, h('h1.qtitle', { lang: 'ja' }, jp(q.title)), h('p', q.en, '. ', h('span.muted', q.place)), h('p.muted', `It's a little different every time. ${n ? `You have found ${n} of ${Object.keys(q.endings).length} endings.` : `There are ${Object.keys(q.endings).length} endings to find.`}`), regular && h('p.muted', 'You\'re a regular here now, so you won\'t see the English until you\'ve answered.'), effectsOn() && h('p.muted', 'This one has sound effects and some background noise. Tap Effects to turn them off.'));
    await next('Start'); await live(); const ending = await q.play(s); await live(); finish(ending);
  })();
  async function finish(end) {
    const [title, sub, face, text] = q.endings[end], first = !seen(id)[end]; g.quit(); ambience(null); sfx('win');
    S.data.scenes = { ...S.data.scenes, [id]: { ...seen(id), [end]: (seen(id)[end] || 0) + 1 } };
    try { const r = await api('scenes', { id, ending: end, day: dayId() }); S.data.scenes = r.scenes; S.data.wallet = r.wallet; } catch { toast('You finished, but we couldn\'t reach the server to save it.'); }
    const got = seen(id), fresh = [...words.values()].filter(v => !known(v.id) && !card(v.id)).slice(0, 10);
    fill(document.getElementById('app'), h('main.page.finish.ending', mike(face, 150), h('p.kicker', first ? 'New ending' : 'Ending'), h('h1', { lang: 'ja' }, title), h('p.lead', sub), h('p', text), asked > 0 && h('p.muted', `You got ${right} of ${asked} spot on.`),
      h('div.stack', h('button.btn.main.wide', { onclick: () => playQuest(id) }, 'Go again'), fresh.length > 0 && h('button.btn.wide', { onclick: e => { record(fresh.map(v => ({ item: v.id, skill: 'recognise', rating: 1, source: 'story' }))); e.currentTarget.replaceWith(h('p.muted', `${fresh.length} words added to your reviews.`)); } }, `Add ${fresh.length} new word${fresh.length === 1 ? '' : 's'} to my reviews`), h('a.btn.wide', { href: '#/library/quests' }, 'Back to side quests')),
      h('section', h('h2', `Endings: ${Object.keys(got).length} of ${Object.keys(q.endings).length}`), h('ul.endings', Object.entries(q.endings).map(([k, v]) => h('li', { class: got[k] ? 'got' : '' }, got[k] ? [h('strong', { lang: 'ja' }, v[0]), h('small', v[1])] : [h('strong', '？？？'), h('small', 'Not found yet')])))))); scrollTo(0, 0);
  }
}
