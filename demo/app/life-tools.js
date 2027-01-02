// Hands-on pieces for the "life in Japan" side quests. scenes.js adds these to the ones every quest has.
// tapCard: hold the story card to a reader. paper: read something and answer. sort: put each thing where it goes. place: change the scene.
// order: tap the steps in order. walk: follow spoken directions. roadsigns and spaces: pick the right picture.
import { h, fill } from './core.js';
import { plainJa } from './japanese-only.js';
import { storyReader } from './story-card.js';
import { L } from './life-say.js';
import { PINS } from './life-art.js';
import { AT, bikeSpace, grid, roadSign } from './life-signs.js';
const html = (k, x) => { const e = h('span.' + k); e.innerHTML = x; return e; }, TURN = { l: 3, s: 0, r: 1 }, GO = [[0, -1], [1, 0], [0, 1], [-1, 0]];
export const lifeTools = (s, { purse, panel, g, J, tell, react, judge, next, live, mood, sfx, show, stand, set, drawing, english, count, talk, wait, hear, speaker, T, read, ask, japanese }) => ({
  place: (name, npc) => { if (npc) show.npc(npc); show(name); mood('happy'); },
  drawing,
  // Walk Mike to another spot in the drawing: [x, y, width].
  async stroll(at, ms = 900) { stand(at); await wait(ms); return live(); },
  // Hold the story's card to a reader. It shows `idle` first. Then `fare` comes off the card, and it shows `after`, or what's left.
  // ok: false is a tap that doesn't go through. Gives back whether it did.
  async tapCard({ prompt, idle = ['カード を タッチ して ください 。', 'Please tap your card.'], after, fare = 0, ok = true }) {
    mood(PINS[set.dataset.frame]?.point ? 'conductor' : 'happy'); talk(''); set.classList.remove('shut'); { const at = PINS[set.dataset.frame]; if (at?.past) stand(at.at); } const said = passed => after || (passed ? [`残高[ざんだか] ${purse.balance}円[えん]`, `${purse.balance} yen left`] : ['残高[ざんだか] が 足[た]りません 。', "There isn't enough on the card."]), two = ([ja, en], show) => h('span', h('span', J(ja, { tap: false })), h('small.tr', { hidden: !show }, en));
    const r = storyReader({ card: purse, idle: () => two(idle, english()), after: passed => two(said(passed), true), fare, ok, onBeep: passed => { sfx(passed ? 'tap' : 'already'); mood(passed ? 'conductor' : 'surprised'); const past = PINS[set.dataset.frame]?.past; if (past) { set.classList.toggle('shut', !passed); if (passed) stand(past); } } });
    fill(panel, h('p.cue', ask(prompt)), r.el); panel.scrollTop = 0; const b = h('button.btn.main.wide', { onclick: r.press }, T({ en: 'Tap the card', ja: 'タッチ する' })); fill(g.foot, b); b.focus({ preventScroll: true });
    const passed = await r.done; await wait(500); await next('Continue'); return live(passed);
  },
  // A notice, a slip or a contract, with one question about it.
  paper({ prompt, title, lines, options, answer, note, kind = 'notice' }) {
    const both = ([ja, en], tag) => h(tag, h('span', J(ja)), h('small.tr', { hidden: !english() }, en));
    return s.solve(prompt, { answer, right: note, wrong: { en: 'Read it once more. You can tap any word.', ja: 'もう 一度[いちど] 、 読[よ]んで みて ください 。' }, list: s.shuffle(options).map(([ja, en, v]) => ({ ja, en, v })), before: h('div.lifepaper.' + kind, both(title, 'h2'), lines.map(l => both(l, 'p'))), box: bs => h('div.opts', bs), draw: (b, o) => { b.className = 'opt'; b.append(h('span', J(o.ja, { tap: false })), h('small.tr.keep', { hidden: !english() }, o.en)); } });
  },
  // One thing at a time. A wrong place is explained and you try again. Gives back how many went wrong.
  async sort({ prompt, bins, items }) {
    count.asked(); mood('think'); talk(''); let wrong = 0; const held = new Map(bins.map(b => [b[2], h('span.held')])), now = h('div.sortnow', { role: 'status' }), why = h('p.sortwhy', { role: 'status' });
    await new Promise(done => {
      let i = 0, missed = false; const draw = () => { const [ja, en] = items[i]; fill(now, h('small', `${i + 1} / ${items.length}`), h('strong', J(ja, { tap: false })), h('small', { hidden: s.lv && !english() }, en)); };
      const bs = bins.map(([ja, en, v]) => h('button.bin', { type: 'button', onclick: () => { const [name, , to, reason] = items[i]; if (v !== to) { if (!missed) wrong++; missed = true; sfx('tap'); mood('think'); fill(why, h('strong', { lang: 'ja' }, 'おしい！'), ' ', read(reason)); return; } missed = false; sfx('drop'); mood('happy'); held.get(v).append(h('i', J(name, { tap: false }))); fill(why, h('strong.good', read({ en: 'Right.', ja: 'そう 。' })), ' ', read(reason)); if (++i < items.length) draw(); else { bs.forEach(b => (b.disabled = true)); done(); } } }, h('b', J(ja, { tap: false })), h('small', { hidden: s.lv && !english() }, en), held.get(v)));
      fill(panel, h('p.cue', ask(prompt)), now, why, h('div.bins', bs)); panel.scrollTop = 0; fill(g.foot); draw();
    });
    now.remove(); if (!wrong) count.right(); judge(wrong ? 'okay' : 'good'); tell(wrong ? h('div.react', { role: 'status' }, h('strong.good', read({ en: 'All sorted.', ja: '全部[ぜんぶ] できました 。' }))) : react('good', { en: 'All sorted, first time.', ja: '全部[ぜんぶ] 、 一回[いっかい] で できました 。' })); await next('Continue'); return live(wrong);
  },
  // Steps to do in order. A step tapped too early is explained by what has to come first.
  async order({ prompt, steps, note = '' }) {
    count.asked(); mood('think'); talk(''); let at = 0, slips = 0, missed = false; const done = h('ol.stepsdone'), why = h('p.sortwhy', { role: 'status' });
    await new Promise(end => {
      const bs = s.shuffle(steps.map((x, i) => [x, i])).map(([[ja, en, first], i]) => { const b = h('button.opt', { type: 'button', onclick: () => { if (i !== at) { if (!missed) slips++; missed = true; sfx('tap'); mood('think'); fill(why, h('strong', { lang: 'ja' }, 'おしい！'), ' ', read(steps[at][2] || { en: 'Something else comes first.', ja: '先[さき] に する こと が あります 。' })); return; } missed = false; sfx('drop'); mood('happy'); fill(why); b.remove(); done.append(h('li', h('span', J(ja)), !japanese() && h('small.tr', { hidden: !english() }, en))); if (++at === steps.length) end(); else box.querySelector('button')?.focus({ preventScroll: true }); } }, h('span', J(ja, { tap: false })), h('small.tr', { hidden: !english() }, en)); return b; }), box = h('div.opts', bs);
      fill(panel, h('p.cue', ask(prompt)), done, why, box); panel.scrollTop = 0; fill(g.foot);
    });
    why.remove(); if (!slips) count.right(); judge(slips ? 'okay' : 'good'); panel.querySelectorAll('.stepsdone .tr').forEach(x => (x.hidden = false)); tell(slips ? h('div.react', { role: 'status' }, h('strong.good', read({ en: 'All in order.', ja: '順番[じゅんばん] に できました 。' })), note && h('p', read(note))) : react('good', note || { en: 'In order, first time.', ja: '一回[いっかい] で できました 。' })); await next('Continue'); return live(slips);
  },
  // Do it with your own hands: press what comes next, and Mike does it too. Nothing is timed, and a wrong press only brings a hint.
  // pads: [{ k, ja, en, fx, face, cls, hint }]. seq: what to press, in order, as [k] or [k, who, ja, en] when somebody calls it out first.
  // hint is why it isn't time for that one yet. beats: true shows how far you are. Gives back how many slips there were.
  async doit({ prompt, pads, seq, good, hint, beats = true, fx }) {
    if (fx) sfx(fx);
    count.asked(); mood('happy'); let at = 0, slips = 0, missed = false; const by = new Map(pads.map(p => [p.k, p])), why = h('p.sortwhy', { role: 'status' }), dots = h('p.beats', { role: 'img' }), call = h('div.callout');
    const cat = set.querySelector('.cat'), pose = async p => { cat.classList.remove('bow', 'deep', 'up', 'sit', 'hop'); void cat.offsetWidth; mood(p.face || 'happy'); if (p.cls) { cat.classList.add(p.cls); } if (p.at) stand(p.at); if (p.fx) sfx(p.fx); };
    const draw = () => { dots.hidden = !beats; fill(dots, seq.map((x, i) => h('i', { class: i < at ? 'on' : i === at ? 'now' : '' }))); dots.setAttribute('aria-label', `${at} / ${seq.length}`); const [, who, ja, en] = seq[at] || []; if (ja) { fill(call, h('div.lrow', h('p.sentence', J(ja)), speaker(ja, who)), h('small.tr', { hidden: !english() }, en)); hear(ja, who); } else fill(call); };
    await new Promise(end => {
      const bs = pads.map(p => h('button.dopad', { type: 'button', onclick: () => { if (at >= seq.length) return; const want = seq[at][0]; if (p.k !== want) { if (!missed) slips++; missed = true; sfx('tap'); mood('surprised'); fill(why, h('strong', { lang: 'ja' }, 'おしい！'), ' ', read(p.hint || hint)); return; } missed = false; fill(why); pose(p); at++; draw(); if (at === seq.length) { bs.forEach(b => (b.disabled = true)); wait(600).then(end); } } }, h('b', J(p.ja, { tap: false })), h('small.tr', { hidden: !english() }, p.en)));
      fill(panel, h('p.cue', ask(prompt)), call, dots, why, h('div.dopads', bs)); panel.scrollTop = 0; fill(g.foot); draw();
    });
    talk(''); call.remove(); why.remove(); cat.classList.remove('bow', 'deep', 'up', 'hop'); if (!slips) count.right(); judge(slips ? 'okay' : 'good'); if (slips) mood('happy'); tell(slips ? h('div.react', { role: 'status' }, h('strong.good', read(L('You got there.', 'できました 。'))), ' ', h('p', read(good))) : react('good', good)); await next('Continue'); return live(slips);
  },
  // Pictures with one right answer. list: [{ v, pic, ja, en, note }].
  pics({ prompt, list, answer, right }) {
    return s.solve(prompt, { answer, right, wrong: L('Look again. What\'s written, and what shape is it?', 'もう 一度[いちど] 見[み]て ください 。'), list: s.shuffle(list), box: bs => h('div.picks', bs), draw: (b, o) => { b.className = 'pick'; b.append(html('pic', o.pic), h('span', J(o.ja, { tap: false })), h('small.tr', { hidden: !english() }, o.en)); } });
  },
  // Where the facts came from: links to each place's own site. list: [[name, English, address]].
  async official(list) {
    mood('happy'); talk(''); fill(panel, h('p.cue', read(L('Everything about these places came from their own websites, in our words.', 'この 話[はなし] は 、 それぞれ の 公式[こうしき] サイト を 読[よ]んで=読む 書[か]きました=書く 。'))), h('ul.official', list.map(([ja, en, url]) => h('li', h('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, h('span', { lang: 'ja' }, J(ja, { tap: false })), h('small.tr', { hidden: !english() }, en), h('small.site', new URL(url).hostname))))), h('p.muted', read(L('Read on January 1, 2027. Dates change, so check before you go. The pictures aren\'t of these places, and they have no connection with Kakueki.', '2027年[ねん] 一月一日[いちがつついたち] に 読[よ]みました=読む 。 日[ひ] は 変[か]わる こと が あります=ある 。 絵[え] は 、 本物[ほんもの] の 場所[ばしょ] で は ありません 。')))); panel.scrollTop = 0; await next('Continue'); return live();
  },
  // A walk through town by ear. turns is a list of l, s and r, and lines says each one. Gives back how many turns went wrong.
  async walk({ prompt, who, turns, lines }) {
    count.asked(); mood('think'); let wrong = 0, x = 1, y = 3, face = 0, spin = 0; const me = h('span.walker', { 'aria-hidden': 'true' }, '▲'), map = h('div.walkmap', html('smap', grid()), me), say = h('div.lrow'), tr = h('p.tr', { hidden: !english() }), why = h('p.sortwhy', { role: 'status' });
    const put = () => { const [dx, dy] = GO[face]; me.style.left = (AT.x[x] - dx * 27) / 3.22 + '%'; me.style.top = (AT.y[y] - dy * 16) / 2.46 + '%'; me.style.transform = `translate(-50%,-50%) rotate(${spin}deg)`; };
    const row = h('div.turns', { role: 'group', 'aria-label': plainJa(japanese(), L('Which way?', 'どちら です か')) }), names = [['l', '←', L('Left', '左[ひだり]')], ['s', '↑', L('Straight', 'まっすぐ')], ['r', '→', L('Right', '右[みぎ]')]]; fill(panel, h('p.cue', ask(prompt)), say, tr, map, row, why); panel.scrollTop = 0; fill(g.foot); put();
    for (const [i, turn] of turns.entries()) {
      const [ja, en] = lines[i]; fill(say, h('p.sentence', J(ja)), speaker(ja, who)); tr.textContent = en; hear(ja, who); let ok = true;
      await new Promise(done => fill(row, names.map(([v, mark, name]) => h('button.btn', { type: 'button', onclick: () => { if (v !== turn) { ok = false; sfx('tap'); mood('think'); fill(why, h('strong', { lang: 'ja' }, 'おしい！'), ' ', read({ en: 'Listen for 右 (right), 左 (left) or まっすぐ (straight on).', ja: '「 右[みぎ] 」 「 左[ひだり] 」 「 まっすぐ 」 を 聞[き]きましょう=聞く 。' })); return; } done(); } }, h('span', { 'aria-hidden': 'true' }, mark), ' ', T(name)))));
      if (!ok) wrong++; fill(why); face = (face + TURN[turn]) % 4; spin += turn === 'l' ? -90 : turn === 'r' ? 90 : 0; x += GO[face][0]; y += GO[face][1]; sfx('drop'); mood('happy'); put(); await wait(450);
    }
    row.remove(); say.remove(); tr.remove(); map.append(h('span.walkgoal', { style: { left: me.style.left, top: me.style.top }, 'aria-hidden': 'true' }, '★')); if (!wrong) count.right(); judge(wrong ? 'okay' : 'good'); tell(wrong ? h('div.react', { role: 'status' }, h('strong.good', read({ en: 'You got there.', ja: '着[つ]きました=着く 。' }))) : react('good', { en: 'Every turn right, first time.', ja: '一回[いっかい] で 着[つ]きました=着く 。' })); await next('Continue'); return live(wrong);
  },
  roadsigns({ prompt, signs, answer, note }) {
    return s.solve(prompt, { answer, right: note, wrong: L('Look at the shape and the colour first. Red says no, blue says this is allowed.', '形[かたち] と 色[いろ] を 見[み]ましょう=見る 。 赤[あか] は 「 だめ 」 、 青[あお] は 「 いい 」 です 。'), list: signs.map(([k, name]) => ({ k, name, v: k })), box: bs => h('div.signs.roadsigns', bs), draw: (b, o, i) => { b.className = 'signbox'; b.setAttribute('aria-label', plainJa(japanese(), o.name)); b.append(html('pic', roadSign(o.k)), h('small.tr.keep', { hidden: !english() }, T(o.name))); } });
  },
  spaces({ prompt, line, spots, answer, note, wrong = L('Read the board above each space.', '上[うえ] の 札[ふだ] を 読[よ]みましょう=読む 。') }) {
    return s.solve(prompt, { line, answer, right: note, wrong, list: spots.map(([k, name, up]) => ({ k, name, up, v: k + (up ? '-up' : '') })), box: bs => h('div.signs.spaces', bs), draw: (b, o) => { b.className = 'signbox'; b.setAttribute('aria-label', plainJa(japanese(), o.name)); b.append(html('pic', bikeSpace(o.k, o.up)), h('small.tr.keep', { hidden: !english() }, T(o.name))); } });
  },
});
