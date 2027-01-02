// Hands-on steps for the "daily" side quests. scenes.js adds these to the ones every quest has.
// menu: what to do today. spot: move to another picture. readoff: find a line on a label or a notice. putin: put each thing where it goes. bench: get something ready.
// gauge: set an amount. gather: pick out exactly what someone asked for. dayof: find a day on a calendar.
// Everything works by dragging, by tapping and from the keyboard, and nothing has a clock.
import { h, fill, setting, sayBtn, toast, jp, S } from './core.js';
import { plain } from './text.js';
import { ROLE } from './cast.js';
import { sfx, ambience } from './sound.js';
import { picture } from './daily-art.js';
import { LEVELS, NAMES, helpOf } from './daily-levels.js';
import { onlyJa, turnJa } from './daily-only.js';
const WEEK = ['日', '月', '火', '水', '木', '金', '土'], DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function dailyTools({ s, g, set, panel, view, show, live, next, wait, judge, react, tell, voice, J, talking, mood, html, mode, english, count, id, title, help }) {
  // The level and the Japanese-only switch. Both are kept on this device.
  const kept = k => { try { return localStorage.getItem(k); } catch { return null; } }, keep = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const levelNow = () => { const k = kept('kk-daily-level'), mine = setting('level'); return LEVELS.includes(k) ? k : mine === 'N5' && S.cards.size < 30 ? 'NEW' : LEVELS.includes(mine) ? mine : 'N5'; };
  let level = levelNow(), only = false, prompts = false; const mine = id.startsWith('d-');
  const turn = () => { if (only || prompts) for (const x of [panel, g.foot]) turnJa(x, t => jp(t), only); };
  const apply = () => { level = levelNow(); only = onlyJa(); const o = helpOf(level); prompts = o.prompts; panel.toggleAttribute('data-bare', o.bare); const top = g.stage.parentNode?.querySelector('.gname'), fx = g.stage.parentNode?.querySelector('.tools button'); if (top) { top.dataset.en ||= top.textContent; fill(top, only ? jp(title) : top.dataset.en); top.lang = only ? 'ja' : 'en'; } if (fx) { fill(fx, only ? jp('効果音[こうかおん]') : 'Effects'); fx.lang = only ? 'ja' : 'en'; } help({ ...o, english: o.english && !only, quiet: o.quiet || only, only }); turn(); };
  const few = list => (helpOf(level).few && list.length > 4 ? list.slice(0, 4) : list);
  if (mine) { set.dataset.daily = ''; queueMicrotask(() => { if (g.live) apply(); }); new MutationObserver(turn).observe(panel, { childList: true, subtree: true, characterData: true }); new MutationObserver(turn).observe(g.foot, { childList: true, subtree: true }); }
  const picker = again => h('div.dlevels', h('div.dlvrow', { role: 'group', 'aria-label': only ? 'レベル' : 'Level' }, LEVELS.map(x => h('button', { type: 'button', 'aria-pressed': String(x === level), onclick: () => { keep('kk-daily-level', x); again(x); } }, h('b', { lang: 'ja' }, NAMES[x][0]), !only && h('small', NAMES[x][1])))),
    h('button.donly', { type: 'button', role: 'switch', 'aria-checked': String(only), onclick: () => { keep('kk-only-ja', only ? '0' : '1'); again('only'); } }, h('i', { 'aria-hidden': 'true' }), h('span', h('b', { lang: 'ja' }, jp('日本語[にほんご]だけ')), !only && h('small', 'Japanese only'))));
  s.ending = root => { if (mine && only) turnJa(root, t => jp(t), true); };
  const words = ja => J(ja, { tap: false }), small = en => h('small.tr.keep', { hidden: !english() }, en), pic = (k, o) => html('pic', picture(k, o));
  const near = (text, head = ' Not quite.') => { panel.querySelector('.nearnote')?.remove(); mood('think'); sfx('tap'); tell(h('p.nearnote', { role: 'status' }, h('strong', h('span', { lang: 'ja' }, 'おしい！'), head), ' ' + text)); };
  const clear = () => panel.querySelector('.nearnote')?.remove(), reveal = () => panel.querySelectorAll('.tr.keep').forEach(x => (x.hidden = false));
  const heard = line => line && [h('div.lrow', h('p.sentence', J(line[1])), sayBtn(plain(line[1]), 'Play audio', () => ({ el: panel.querySelector('.sentence'), mode, role: ROLE[line[0]] }))), h('p.tr', { hidden: !english() }, line[2])];
  const begin = (line, ...kids) => { count(); mood('think'); set.dataset.talk = ''; if (line) talking(line[0]); panel.dataset.hide = ''; fill(panel, ...kids); panel.scrollTop = 0; fill(g.foot); if (line) voice(plain(line[1]), { role: ROLE[line[0]] }); };
  const finish = async (ok, well, soft) => { if (ok) count(true); clear(); judge(ok ? 'good' : 'okay'); reveal(); tell(ok ? react('good', well) : h('div.react', { role: 'status' }, h('strong.good', soft || 'That\'s it.'), well && h('p', well))); await next('Continue'); return live(ok); };
  const draggable = (el, drop) => {
    let from = null, moved = false;
    el.addEventListener('pointerdown', e => { if (el.disabled || e.button) return; from = [e.clientX, e.clientY]; moved = false; try { el.setPointerCapture(e.pointerId); } catch {} });
    el.addEventListener('pointermove', e => { if (!from) return; const x = e.clientX - from[0], y = e.clientY - from[1]; if (!moved && Math.hypot(x, y) < 7) return; if (!moved) { moved = true; el.classList.add('held'); el.dispatchEvent(new CustomEvent('lifted')); } el.style.transform = `translate(${x}px,${y}px)`; });
    const end = e => { if (!from) return; from = null; el.classList.remove('held'); el.style.transform = ''; if (!moved || e.type === 'pointercancel') return; el.addEventListener('click', x => { x.stopImmediatePropagation(); x.preventDefault(); }, { capture: true, once: true }); setTimeout(() => el.dispatchEvent(new CustomEvent('settled')), 0); drop(document.elementsFromPoint(e.clientX, e.clientY)); };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  };
  const D = {
    // list: [{ v, k, ja, en, level }]. A link to one of them goes straight there. "Surprise me" deals them like a pack of cards.
    async menu({ key, prompt = 'What would you like to do?', list, note, links }) {
      set.dataset.daily = '';
      if (mine) apply(); s.level = level;
      if (list.some(x => x.v === s.theme)) return live(s.theme); mood('wave'); set.dataset.talk = ''; 
      const v = await new Promise(ok => { const draw = at => { fill(panel, h('p.cue', prompt), mine && picker(k => { sfx('tap'); apply(); s.level = level; draw(k); }), h('div.dmenu', list.map(x => h('button.dpick', { type: 'button', onclick: () => ok(x.v) }, pic(x.k), h('span', h('strong', words(x.ja)), h('small', x.en)), h('b.dlevel', { class: x.level === level || (level === 'NEW' && x.level === 'N5') ? 'mine' : '' }, x.level)))), note && h('p.muted.dnote', note), links && h('details.dlinks', h('summary', 'Where the rules come from'), h('ul', links.map(([name, urls]) => h('li', name + ': ', urls.map((u, i) => [i ? ', ' : '', h('a', { href: u, target: '_blank', rel: 'noopener' }, 'page ' + (i + 1))])))))); panel.scrollTop = 0; fill(g.foot, h('button.btn.wide', { onclick: () => ok(s.vary(key, list).v) }, 'Surprise me')); if (at) (at === 'only' ? panel.querySelector('.donly') : panel.querySelector('.dlvrow [aria-pressed=true]'))?.focus({ preventScroll: true }); }; draw(); });
      sfx('tap'); return live(v);
    },
    async spot(name, { cls = '', text, ja, fx, bed, ms = 400, face = 'happy', ...more } = {}) {
      fill(g.foot); set.dataset.talk = ''; Object.assign(view, more); show(name, cls); mood(face); if (bed !== undefined) ambience(bed); if (fx) sfx(fx);
      if (text) { fill(panel, h('p.cue', ja && h('span', { lang: 'ja' }, ja + ' '), text)); await next(); } else await wait(ms); return live();
    },
    // rows: [{ v, ja, en }]. Every line can be picked, and one of them says what you're looking for.
    readoff({ prompt, line, kind = 'notice', title, k, rows, answer, good, wrong = 'Look at each line again. Tap English for a hint.' }) {
      return s.solve(prompt, { line, answer, right: good, wrong, list: rows, box: bs => h('div.dpaper.' + kind, h('div.dhead', k && pic(k), h('strong', words(title[0])), small(title[1])), bs), draw: (b, o) => { b.className = 'dline'; b.append(h('span.dlab', words(o.ja))); if (o.val) { b.append(h('span.dval', words(o.val))); b.classList.add('two'); } b.append(small(o.en)); } });
    },
    // list: [{ v, k, en }]. Small pictures to choose from, such as the marks on a care label.
    picture({ prompt, line, list, answer, good, wrong }) { return s.solve(prompt, { line, answer, right: good, wrong, list, box: bs => h('div.dpics', bs), draw: (b, o) => { b.className = 'dpicture'; b.setAttribute('aria-label', o.en); b.append(pic(o.k)); } }); },
    // items: [{ k, o?, ja, en, to, why }], boxes: [{ v, ja, en, tone?, k? }]. `to` may be a list when more than one place is fine. Gives back how many went somewhere else first.
    async putin({ prompt, line, items, boxes, done: well = 'Everything\'s in the right place.', hint = 'Drag it, or pick it and then pick a place.' }) {
      if (!/\b(six|seven)\b/i.test(prompt)) items = few(items); let held = null, slips = 0; const missed = new Set(), left = new Set(items), say = h('p.dstatus', { role: 'status' }), ends = [];
      const hold = it => { held = it; tiles.forEach((b, x) => b.setAttribute('aria-pressed', String(x === it))); };
      const tiles = new Map(items.map(it => { const b = h('button.dthing', { type: 'button', 'aria-pressed': 'false', onclick: () => { hold(it); sfx('lift'); } }, pic(it.k, it.o), h('span', words(it.ja)), small(it.en)); b.addEventListener('lifted', () => { hold(it); sfx('lift'); }); draggable(b, els => { const at = bins.find(x => els.includes(x.el)); if (at) put(at); }); return [it, b]; }));
      const bins = boxes.map(o => { const inside = h('span.dheld'), el = h('button.dbox', { type: 'button', 'data-tone': o.tone, onclick: () => put(x) }, o.k && pic(o.k), h('b', words(o.ja)), h('small', o.en), inside), x = { o, el, inside }; return x; });
      function put(at) {
        if (!held) return; const it = held, b = tiles.get(it), want = [it.to].flat(); clear();
        if (!want.includes(at.o.v)) { if (!missed.has(it)) slips++; missed.add(it); b.classList.remove('back'); void b.offsetWidth; b.classList.add('back'); near(it.no?.[at.o.v] || it.why, ` ${it.en[0].toUpperCase() + it.en.slice(1)} ${it.many ? 'go' : 'goes'} somewhere else.`); say.textContent = ''; return; }
        sfx('drop'); mood('happy'); left.delete(it); b.remove(); tiles.delete(it); at.inside.append(pic(it.k, it.o)); say.textContent = it.why; const go = [...left][0]; if (go) { const had = at.el === document.activeElement; hold(go); if (!had) tiles.get(go).focus({ preventScroll: true }); } else ends.forEach(f => f());
      }
      begin(line, h('p.cue', prompt), heard(line), h('div.dtray', { role: 'group', 'aria-label': 'Things' }, [...tiles.values()]), say, h('p.muted.dhint', hint), h('div.dboxes', { role: 'group', 'aria-label': 'Places' }, bins.map(x => x.el))); hold(items[0]);
      await new Promise(ok => ends.push(ok)); panel.querySelector('.dtray').remove(); panel.querySelector('.dhint').remove(); bins.forEach(x => (x.el.disabled = true)); await finish(!slips, well, 'All done.'); return live(slips);
    },
    // jobs: [{ v, ja, en, need, note, after? }]. `after` names what has to be done first. look(done) draws it so far. Gives back how many slips there were.
    async bench({ prompt, name, look, jobs, ready = 'It\'s ready', forgot = 'There\'s still something to do.', done: well = 'Ready to go.' }) {
      const did = new Set(); let slips = 0; const face = html('dbig', look(did)), say = h('p.dstatus', { role: 'status' });
      const bs = jobs.map(o => { const b = h('button.opt.djob', { type: 'button', onclick: () => { clear(); if (!o.need) { slips++; b.disabled = true; return near(o.note, ' Not this time.'); } if (o.after && ![o.after].flat().every(x => did.has(x))) { slips++; return near(o.wait || o.note, ' Something comes before that.'); } did.add(o.v); b.disabled = true; b.classList.add('ok'); face.innerHTML = look(did); sfx(o.fx || 'drop'); mood('happy'); say.textContent = o.note; if (o.last) out(); } }, h('span', words(o.ja), small(o.en))); return b; });
      let out; begin(null, h('p.cue', prompt), h('div.dbench', h('div.dface', face, h('strong', words(name[0])), h('small', name[1])), h('div.opts', bs)), say);
      await new Promise(ok => { out = ok; if (jobs.some(o => o.last)) return; fill(g.foot, h('button.btn.main.wide', { onclick: () => { const miss = jobs.filter(o => o.need && !did.has(o.v)); if (!miss.length) return ok(); slips++; near(forgot, ' Almost.'); } }, ready)); });
      bs.forEach(b => (b.disabled = true)); await finish(!slips, well, 'All done.'); return live(slips);
    },
    // A slider with a button at each end. `slack` is how far off still counts.
    async gauge({ prompt, line, look, min, max, step = 1, start = min, answer, slack = 0, unit, name, done: well, low = 'A little more.', high = 'A little less.', label = 'That\'s right' }) {
      let v = start, tries = 0; const out = h('output.ddial'), face = look && html('dbig.wide', look(v)), range = h('input.drange', { type: 'range', min, max, step, value: start, 'aria-label': name, oninput: e => to(+e.target.value) });
      const to = x => { v = Math.min(max, Math.max(min, x)); range.value = v; fill(out, `${v}${unit[0]}`); range.setAttribute('aria-valuetext', `${v} ${unit[1]}`); if (face) face.innerHTML = look(v); }, nudge = (d, sign, say) => h('button.dnudge', { type: 'button', 'aria-label': say, onclick: () => { to(v + d * step); sfx('tap'); } }, sign);
      begin(line, h('p.cue', prompt), heard(line), h('div.dgauge', face, out, h('div.dslide', nudge(-1, '−', 'Less'), range, nudge(1, '+', 'More')))); to(start);
      const ok = await new Promise(done => fill(g.foot, h('button.btn.main.wide', { onclick: () => { clear(); if (Math.abs(v - answer) <= slack) return done(!tries); if (++tries > 2) { to(answer); return done(false); } near(v < answer ? low : high); } }, label)));
      range.disabled = true; panel.querySelectorAll('.dnudge').forEach(b => (b.disabled = true)); return finish(ok, well);
    },
    // shelf: [{ k, ja, en, price? }], want: { key: how many }. The list shows what you've picked, and a miss says what's still off.
    async gather({ prompt, line, shelf, want, label = 'Done', done: well, max = 6 }) {
      const got = Object.fromEntries(shelf.map(x => [x.k, 0])), outs = new Map(); let tries = 0; const set1 = (k, n) => { got[k] = Math.max(0, Math.min(max, n)); outs.get(k)(); };
      const row = x => { const n = h('output'), el = h('div.dcount', { role: 'group', 'aria-label': x.en }, pic(x.k), h('span.dname', words(x.ja), small(x.en), x.price && h('small', x.price + '円')), h('span.dstep', h('button.dnudge', { type: 'button', 'aria-label': `One fewer: ${x.en}`, onclick: () => { set1(x.k, got[x.k] - 1); sfx('lift'); } }, '−'), n, h('button.dnudge', { type: 'button', 'aria-label': `One more: ${x.en}`, onclick: () => { set1(x.k, got[x.k] + 1); sfx('drop'); } }, '+'))); outs.set(x.k, () => { n.textContent = got[x.k]; el.classList.toggle('on', got[x.k] > 0); }); outs.get(x.k)(); return el; };
      begin(line, h('p.cue', prompt), heard(line), h('div.dcounts', shelf.map(row)));
      const ok = await new Promise(done => fill(g.foot, h('button.btn.main.wide', { onclick: () => { clear(); const bad = shelf.filter(x => got[x.k] !== (want[x.k] || 0)); if (!Object.values(got).some(Boolean)) return toast('Pick something first.'); if (!bad.length) return done(!tries); if (++tries > 2) { shelf.forEach(x => set1(x.k, want[x.k] || 0)); return done(false); } near(tries > 1 ? `Check this one: ${bad[0].en}.` : bad.length > 1 ? `${bad.length} things are off. Go through it once more.` : 'One thing is off. Go through it once more.'); } }, label)));
      panel.querySelectorAll('.dnudge').forEach(b => (b.disabled = true)); return finish(ok, well);
    },
    // One month. marks: { day: [short Japanese, English] }, today: a day that's ringed.
    dayof({ prompt, line, title, first, days, marks = {}, today, answer, good, wrong = 'Check the heading over each column.' }) {
      const cells = Array.from({ length: days }, (_, i) => ({ v: i + 1, day: (first + i) % 7 }));
      return s.solve(prompt, { line, answer, right: good, wrong, list: cells, box: bs => h('div.dcal', h('strong.dcalname', words(title[0]), ' ', small(title[1])), h('div.dcalgrid', WEEK.map((w, i) => h('b.dw', { lang: 'ja', class: i === 0 ? 'sun' : i === 6 ? 'sat' : '' }, w)), Array.from({ length: first }, () => h('span')), bs)), draw: (b, o) => { const m = marks[o.v]; b.className = 'dday' + (o.v === today ? ' isnow' : ''); b.setAttribute('aria-label', `${DAYS[o.day]} the ${o.v}${m ? ': ' + m[1] : ''}${o.v === today ? ', today' : ''}`); b.append(h('span', String(o.v))); if (m) b.append(h('i', { lang: 'ja', class: 'm' + (m[2] || 1) }, m[0])); } });
    },
  };
  return D;
}
